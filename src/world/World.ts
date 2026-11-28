import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import { bus } from '../core/EventBus';
import { state } from '../core/GameState';
import { saves } from '../core/SaveService';
import type { LiftDef, LodgeDef, RunDef } from '../core/types';
import { project } from './geo';
import { LOCATIONS, getLocation } from './locations';
import { Terrain, proceduralHeights } from './Terrain';
import type { LocationDef, Obstacle, ObstacleQuery, WorldAPI } from './WorldAPI';
import { TerrainRenderer } from './TerrainRenderer';
import { Environment } from './Environment';
import { Props } from './Props';

/** Baked sidecar written by tools/fetch-terrain.mjs. */
interface BakedMeta {
  id: string; res: number; size: number; minH: number; maxH: number;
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
  location!: LocationDef;
  readonly locations = LOCATIONS;
  readonly obstacles = new ObstacleGrid();
  readonly groups = { terrain: new THREE.Group(), props: new THREE.Group(), resort: new THREE.Group(), persistent: new THREE.Group() };
  readonly sunDirection = new THREE.Vector3(0.4, 0.6, 0.3).normalize();
  readonly env: Environment;
  private terrainRenderer: TerrainRenderer;
  private props: Props;

  constructor(private engine: Engine) {
    for (const [name, g] of Object.entries(this.groups)) { g.name = `world.${name}`; engine.scene.add(g); }
    this.env = new Environment(engine, this);
    this.terrainRenderer = new TerrainRenderer(engine, this);
    this.props = new Props(engine, this);
    engine.addSystem({ name: 'world', order: 200, update: (dt) => this.update(dt) });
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
    prog(0.35);
    if (!data) data = proceduralHeights(loc, res);

    // Runs, lifts, lodges from baked OSM data.
    if (meta) {
      const P = (ll: [number, number]) => project(ll[0], ll[1], loc.lat, loc.lon);
      loc.runs = (meta.runs ?? []).map((r) => ({ id: r.id, name: r.name, difficulty: r.difficulty, path: r.ll.map(P), width: r.width ?? 22, groomed: r.groomed }));
      if (!loc.lifts.length) loc.lifts = (meta.lifts ?? []).map((l) => ({ id: l.id, name: l.name, type: l.type, path: l.ll.map(P) }));
      if (!loc.lodges.length) loc.lodges = (meta.lodges ?? []).map((l): LodgeDef => { const [x, z] = P([l.lat, l.lon]); return { id: l.id, name: l.name, x, z }; });
    }

    // Tear down previous location.
    this.groups.terrain.clear();
    this.groups.props.clear();
    this.groups.resort.clear();
    this.obstacles.clear();

    this.location = loc;
    this.terrain = new Terrain(loc.size, res, data, loc);
    state.locationId = id;
    saves.clearForLocation();
    this.env.setLocation(loc);
    prog(0.5);
    await this.terrainRenderer.build((p) => prog(0.5 + p * 0.3));
    await this.props.build((p) => prog(0.8 + p * 0.19));
    prog(1);
    bus.emit('location:loaded', { id });
  }

  spawnPosition(spawnId?: string) {
    const s = this.location.spawns.find((p) => p.id === spawnId) ?? this.location.spawns[0];
    const x = s?.x ?? 0, z = s?.z ?? 0;
    return { x, y: this.terrain.heightAt(x, z), z, heading: s?.heading ?? this.downhillHeading(x, z) };
  }

  /** Heading (yaw) pointing down the fall line. */
  downhillHeading(x: number, z: number) {
    const n = this.terrain.normalAt(x, z);
    return Math.atan2(-n.x, -n.z);
  }

  private update(dt: number) {
    this.env.update(dt);
    this.terrainRenderer.update(dt);
    this.props.update(dt);
  }
}
