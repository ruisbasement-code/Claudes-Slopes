import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import { bus } from '../core/EventBus';
import { state } from '../core/GameState';
import { saves } from '../core/SaveService';
import type { LiftDef, LodgeDef, RunDef } from '../core/types';
import { project } from './geo';
import { LOCATIONS, getLocation } from './locations';
import { Terrain, proceduralHeights, type TerrainPad } from './Terrain';
import type { LocationDef, Obstacle, ObstacleQuery, WorldAPI } from './WorldAPI';
import { TerrainRenderer } from './TerrainRenderer';
import { Environment } from './Environment';
import { Props } from './Props';
import { PostFX } from './PostFX';
import { buildRunMarkers } from './RunMarkers';
import { SnowSpray } from './SnowSpray';
import { SkierTracks } from './SkierTracks';
import { buildVillages, villageClearings } from './Village';

/** Supplies runs/lifts/lodges for a location (world-space). Registered by other modules, e.g. src/resort. */
/** Supplies flattened pads (lift stations etc.) once runs/lifts/lodges are final, before the terrain mesh is built. */
export type TerrainPadProvider = (loc: LocationDef) => TerrainPad[] | null | undefined;
export type LocationDataProvider = (loc: LocationDef) => Partial<Pick<LocationDef, 'runs' | 'lifts' | 'lodges'>> | null | undefined;

/** Baked sidecar written by tools/fetch-terrain.mjs. */
interface BakedMeta {
  id: string; res: number; size: number; minH: number; maxH: number;
  far?: { res: number; size: number; minH: number; maxH: number };
  runs?: Array<{ id: string; name: string; difficulty: RunDef['difficulty']; ll: Array<[number, number]>; width?: number; groomed?: boolean }>;
  lifts?: Array<{ id: string; name: string; type: LiftDef['type']; ll: Array<[number, number]> }>;
  lodges?: Array<{ id: string; name: string; lat: number; lon: number }>;
}

class ObstacleGrid implements ObstacleQuery {
  private cell = 32;
  private grid = new Map<number, Obstacle[]>();
  private k(cx: number, cz: number) { return (cx + 32768) * 65536 + (cz + 32768); }
  clear() { this.grid.clear(); }
  add(o: Obstacle) {
    const k = this.k(Math.floor(o.x / this.cell), Math.floor(o.z / this.cell));
    let a = this.grid.get(k);
    if (!a) this.grid.set(k, (a = []));
    a.push(o);
  }
  nearby(x: number, z: number, r: number, out: Obstacle[] = []): Obstacle[] {
    out.length = 0;
    const c = this.cell;
    const x0 = Math.floor((x - r) / c), x1 = Math.floor((x + r) / c);
    const z0 = Math.floor((z - r) / c), z1 = Math.floor((z + r) / c);
    const r2 = r * r;
    for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) {
      const a = this.grid.get(this.k(cx, cz));
      if (!a) continue;
      for (const o of a) { const dx = o.x - x, dz = o.z - z; if (dx * dx + dz * dz <= r2) out.push(o); }
    }
    return out;
  }
}

export class World implements WorldAPI {
  terrain!: Terrain;
  /** Low-res real surroundings (5x the area) for the horizon; null if not baked. */
  far: { res: number; size: number; data: Float32Array } | null = null;
  location!: LocationDef;
  readonly locations = LOCATIONS;
  readonly obstacles = new ObstacleGrid();
  readonly groups = { terrain: new THREE.Group(), props: new THREE.Group(), resort: new THREE.Group(), persistent: new THREE.Group() };
  readonly sunDirection = new THREE.Vector3(0.4, 0.6, 0.3).normalize();
  readonly env: Environment;
  private terrainRenderer: TerrainRenderer;
  private props: Props;
  private spray: SnowSpray;
  private skierTracks: SkierTracks;
  private providers: LocationDataProvider[] = [];
  private padProviders: TerrainPadProvider[] = [];
  private lastZone: string | null | undefined = undefined;
  private zoneTimer = 0;

  constructor(private engine: Engine) {
    for (const [name, g] of Object.entries(this.groups)) { g.name = `world.${name}`; engine.scene.add(g); }
    this.env = new Environment(engine, this);
    this.terrainRenderer = new TerrainRenderer(engine, this);
    this.props = new Props(engine, this);
    this.spray = new SnowSpray(engine, this);
    this.skierTracks = new SkierTracks(this);
    engine.pipeline = new PostFX(engine);
    engine.resize();
    engine.addSystem({ name: 'world', order: 200, update: (dt) => this.update(dt) });
    bus.on('player:teleport', (e) => this.warmup(e.x, e.z));
    bus.on('checkpoint:teleport', (e) => this.warmup(e.position[0], e.position[2]));
  }

  /**
   * Register curated runs/lifts/lodges. Called during loadLocation() before
   * terrain and trees are built (trees avoid runs and lift lines). Data from a
   * provider replaces baked data for the fields it returns.
   */
  addLocationDataProvider(fn: LocationDataProvider) { this.providers.push(fn); }

  /** Register flattened terrain pads (e.g. lift stations) applied before the terrain mesh is built. */
  addTerrainPadProvider(fn: TerrainPadProvider) { this.padProviders.push(fn); }

  /** Build full-detail terrain + trees around a point immediately (teleports). */
  warmup(x: number, z: number) {
    if (!this.terrain) return;
    this.terrainRenderer.warmup(x, z);
    this.props.refresh();
  }

  async loadLocation(id: string, onProgress?: (p: number) => void) {
    const loc = getLocation(id);
    if (!loc) throw new Error(`Unknown location ${id}`);
    const prog = (p: number) => { onProgress?.(p); bus.emit('location:loading', { id, progress: p }); };
    state.setMode('loading');
    prog(0.02);
    const base = import.meta.env.BASE_URL;
    let res = 513, data: Float32Array | null = null;
    let meta: BakedMeta | null = null;
    try {
      const [mr, br] = await Promise.all([fetch(`${base}terrain/${id}.json`), fetch(`${base}terrain/${id}.bin`)]);
      if (mr.ok && br.ok) {
        meta = await mr.json();
        const buf = await br.arrayBuffer();
        const u16 = new Uint16Array(buf);
        res = meta!.res;
        data = new Float32Array(u16.length);
        const span = meta!.maxH - meta!.minH;
        for (let i = 0; i < u16.length; i++) data[i] = meta!.minH + (u16[i] / 65535) * span;
      }
    } catch (e) { console.warn('[world] baked terrain missing, using procedural', e); }
    this.far = null;
    if (meta?.far) {
      try {
        const fr = await fetch(`${base}terrain/${id}.far.bin`);
        if (fr.ok) {
          const u = new Uint16Array(await fr.arrayBuffer());
          const f = meta.far, fd = new Float32Array(u.length), span = f.maxH - f.minH;
          for (let i = 0; i < u.length; i++) fd[i] = f.minH + (u[i] / 65535) * span;
          this.far = { res: f.res, size: f.size, data: fd };
        }
      } catch { /* optional */ }
    }
    prog(0.35);
    if (!data) data = proceduralHeights(loc, res);

    // Runs, lifts, lodges from baked OSM data.
    if (meta) {
      const P = (ll: [number, number]) => project(ll[0], ll[1], loc.lat, loc.lon);
      loc.runs = (meta.runs ?? []).map((r) => ({ id: r.id, name: r.name, difficulty: r.difficulty, path: r.ll.map(P), width: r.width ?? 22, groomed: r.groomed }));
      if (!loc.lifts.length) loc.lifts = (meta.lifts ?? []).map((l) => ({ id: l.id, name: l.name, type: l.type, path: l.ll.map(P) }));
      if (!loc.lodges.length) loc.lodges = (meta.lodges ?? []).map((l): LodgeDef => { const [x, z] = P([l.lat, l.lon]); return { id: l.id, name: l.name, x, z }; });
    }

    for (const fn of this.providers) {
      try {
        const d = fn(loc);
        if (d?.runs?.length) loc.runs = d.runs;
        if (d?.lifts?.length) loc.lifts = d.lifts;
        if (d?.lodges?.length) loc.lodges = d.lodges;
      } catch (e) { console.error('[world] location data provider failed', e); }
    }

    // Tear down previous location.
    this.groups.terrain.clear();
    this.groups.props.clear();
    this.groups.resort.clear();
    this.obstacles.clear();

    this.location = loc;
    this.terrain = new Terrain(loc.size, res, data, loc);
    for (const fn of this.padProviders) {
      try { const pads = fn(loc); if (pads?.length) this.terrain.addPads(pads); }
      catch (e) { console.error('[world] terrain pad provider failed', e); }
    }
    // Keep moguls, bumps and drops away from streets, buildings, lift ends and spawns.
    for (const v of villageClearings(loc)) for (let i = 0; i < v.path.length - 1; i++) {
      this.terrain.addQuietZone(v.path[i][0], v.path[i][1], v.path[i + 1][0], v.path[i + 1][1], 40);
    }
    for (const l of loc.lodges) this.terrain.addQuietZone(l.x, l.z, l.x, l.z, 35);
    for (const l of loc.lifts) for (const [x, z] of [l.path[0], l.path[l.path.length - 1]]) this.terrain.addQuietZone(x, z, x, z, 35);
    for (const s of loc.spawns) this.terrain.addQuietZone(s.x, s.z, s.x, s.z, 20);
    state.locationId = id;
    saves.clearForLocation();
    this.env.setLocation(loc);
    prog(0.5);
    await this.terrainRenderer.build((p) => prog(0.5 + p * 0.3));
    await this.props.build((p) => prog(0.8 + p * 0.19));
    this.groups.props.add(buildRunMarkers(this));
    this.groups.props.add(buildVillages(this));
    this.skierTracks.build();
    const sp = this.spawnPosition();
    this.warmup(sp.x, sp.z);
    this.lastZone = undefined;
    prog(1);
    bus.emit('location:loaded', { id });
  }

  spawnPosition(spawnId?: string) {
    const s = this.location.spawns.find((p) => p.id === spawnId) ?? this.location.spawns[0];
    const { x, z } = this.safeSpot(s?.x ?? 0, s?.z ?? 0);
    return { x, y: this.terrain.heightAt(x, z), z, heading: s?.heading ?? this.downhillHeading(x, z) };
  }

  /**
   * Nearest spot to (x, z) where a rider can safely appear: on a groomed run or
   * gentle snow, not on a cliff, and clear of trees, rocks, buildings and pylons.
   * Searches outwards in rings up to `maxRadius` m; falls back to the gentlest
   * spot seen.
   */
  safeSpot(x: number, z: number, maxRadius = 220): { x: number; z: number } {
    const t = this.terrain;
    if (!t) return { x, z };
    const near: Obstacle[] = [];
    let best = { x, z }, bestScore = Infinity;
    for (let r = 0; r <= maxRadius; r += r < 20 ? 4 : 8) {
      const n = r === 0 ? 1 : Math.max(8, Math.round((2 * Math.PI * r) / 8));
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        if (!t.inBounds(px, pz, 30)) continue;
        // Use the steepest of a few nearby samples so we don't land on a lip.
        let slope = t.slopeAt(px, pz);
        for (const [ox, oz] of [[6, 0], [-6, 0], [0, 6], [0, -6]]) slope = Math.max(slope, t.slopeAt(px + ox, pz + oz));
        const groomed = t.groomFactor(px, pz);
        const limit = groomed > 0.35 ? 26 : 17;
        let blocked = false;
        for (const o of this.obstacles.nearby(px, pz, 8, near)) {
          if (Math.hypot(o.x - px, o.z - pz) < o.radius + 3) { blocked = true; break; }
        }
        if (!blocked && slope <= limit) return { x: px, z: pz };
        const score = slope + (blocked ? 100 : 0) + r * 0.05;
        if (score < bestScore) { bestScore = score; best = { x: px, z: pz }; }
      }
    }
    return best;
  }

  /** Heading (yaw) pointing down the fall line. */
  downhillHeading(x: number, z: number) {
    const n = this.terrain.normalAt(x, z);
    return Math.atan2(-n.x, -n.z);
  }

  private update(dt: number) {
    if (!this.terrain) return;
    // Zone tracking for the HUD (run name + difficulty), throttled.
    this.zoneTimer -= dt;
    if (this.zoneTimer <= 0 && (state.mode === 'playing')) {
      this.zoneTimer = 0.25;
      const p = state.player.position;
      const run = this.terrain.runAt(p.x, p.z);
      const diff = this.terrain.difficultyAt(p.x, p.z);
      const key = run ? run.id : `off:${diff}`;
      if (key !== this.lastZone) {
        this.lastZone = key;
        bus.emit('zone:entered', { runId: run?.id ?? null, difficulty: diff, name: run?.name ?? null });
      }
    }
    this.env.update(dt);
    this.terrainRenderer.update(dt);
    this.props.update(dt);
    this.spray.update(dt);
    this.skierTracks.update(dt, this.engine.camera, this.engine.renderer.domElement.height);
  }
}
