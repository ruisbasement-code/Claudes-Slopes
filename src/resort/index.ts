import type { GameContext } from '../core/Context';
import type { LiftDef, LodgeDef, RunDef } from '../core/types';
import { project } from '../world/geo';
import { RESORTS, type MenuItem, type ResortDef } from './data';
import { LiftLine, STATION_LEN, type LiftSpec } from './lifts/LiftLine';
import type { TerrainPad } from '../world/Terrain';
import { LiftRider } from './lifts/LiftRider';
import { Lodge, type LodgeSpec } from './lodges/Lodge';
import { LodgeVisit } from './lodges/LodgeVisit';
import { ResortUI } from './ResortUI';

export { CURATED_RUNS, RESORTS } from './data';

/**
 * RESORT MODULE: ridable lifts (chairs, gondolas, T-bars) built from
 * ctx.world.location.lifts (OpenStreetMap) enriched with curated real-world
 * specs, and enterable lodges with walkable interiors and meals.
 *
 * Keys: E board a lift / enter a lodge / order / sit; Tab time-lapse on a lift,
 * hold Tab to skip to the top.
 */

const DEFAULT_MENU: MenuItem[] = [
  { name: 'Lodge Burger', price: 19, eatTime: 9, dish: 'burger' },
  { name: 'Beef & Bean Chili', price: 14, eatTime: 8, dish: 'chili' },
  { name: 'Tomato Soup', price: 11, eatTime: 7, dish: 'soup' },
  { name: 'Hot Chocolate', price: 5, eatTime: 5, dish: 'cocoa' },
];

const PALETTE = [0xe46a6a, 0x5b8fd9, 0x4fae8a, 0xf2b84b, 0x9a7fd1, 0x3d4a6b];

/** Public read access for other modules (e.g. tree placement keeping lift lines clear). */
export const resortAPI = {
  lifts: [] as LiftLine[],
  lodges: [] as Lodge[],
  /** Runtime controllers (debugging from the console: game.resort.rider / .visit). */
  rider: null as LiftRider | null,
  visit: null as LodgeVisit | null,
  /** True when (x,z) is within `r` m of a lift line or lodge, i.e. keep trees/rocks out. */
  blocked(x: number, z: number, r = 12): boolean {
    for (const l of resortAPI.lifts) if (l.nearLine(x, z, r)) return true;
    for (const d of resortAPI.lodges) if (Math.hypot(d.spec.x - x, d.spec.z - z) < r + 16) return true;
    return false;
  },
};

export function install(ctx: GameContext): void {
  const ui = new ResortUI(ctx.uiRoot);
  let lifts: LiftLine[] = [];
  let lodges: Lodge[] = [];
  const rider = new LiftRider(ctx, ui, () => lifts);
  const visit = new LodgeVisit(ctx, ui);
  resortAPI.rider = rider;
  resortAPI.visit = visit;
  (window as any).resort = resortAPI;
  let ackTimer = 0;
  const fallbackCam = { yaw: 0, pitch: 0, active: false };
  let frame = 0;

  const teardown = () => {
    rider.reset();
    visit.reset();
    for (const l of lifts) { l.group.removeFromParent(); l.dispose(); }
    for (const d of lodges) { d.exterior.removeFromParent(); d.interior.removeFromParent(); d.dispose(); }
    lifts = []; lodges = [];
    resortAPI.lifts = lifts; resortAPI.lodges = lodges;
    ui.prompt(null);
    ctx.engine.timeScale = 1;
  };

  const build = () => {
    teardown();
    const loc = ctx.world.location;
    const curated = RESORTS[loc.id];
    const T = ctx.world.terrain;
    const group = ctx.world.groups.resort;

    // ---- lifts (curated data was handed to the world by the provider below, before trees were placed)
    const defs: LiftDef[] = loc.lifts ?? [];
    const half = T.size / 2 - 50;
    for (const d of defs) {
      if (!d.path || d.path.length < 2) continue;
      if (d.path.some(([x, z]) => Math.abs(x) > half || Math.abs(z) > half)) continue;
      let len = 0;
      for (let i = 1; i < d.path.length; i++) len += Math.hypot(d.path[i][0] - d.path[i - 1][0], d.path[i][1] - d.path[i - 1][1]);
      if (len < 40) continue;
      try {
        const line = new LiftLine(specFor(d, curated, lifts.length), T, ctx.world.obstacles);
        group.add(line.group);
        lifts.push(line);
      } catch (e) { console.warn('[resort] lift failed', d.name, e); }
    }

    // ---- lodges
    const ldefs: LodgeDef[] = loc.lodges ?? [];
    const interiorY = T.minHeight - 320;
    for (const d of ldefs.filter((l) => l.name).slice(0, 10)) {
      if (!T.inBounds(d.x, d.z, 60)) continue;
      const c = curated && matchByName(curated.lodges, d.name);
      const n = T.normalAt(d.x, d.z);
      const spec: LodgeSpec = {
        id: d.id, name: d.name, x: d.x, z: d.z,
        heading: d.heading ?? c?.facing ?? Math.atan2(-n.x, -n.z),
        style: c?.style ?? (d.name.toLowerCase().includes('hut') ? 'hut' : 'alpine'),
        menu: c?.menu ?? DEFAULT_MENU,
      };
      const lodge = new Lodge(spec, T, ctx.world.obstacles, interiorY - lodges.length * 20);
      group.add(lodge.exterior);
      group.add(lodge.interior);
      lodges.push(lodge);
    }
    resortAPI.lifts = lifts; resortAPI.lodges = lodges;
    console.info(`[resort] ${loc.id}: ${lifts.length} lifts, ${lodges.length} lodges`);
  };

  // Curated runs/lifts/lodges go to the world before terrain shading and tree placement.
  ctx.world.addLocationDataProvider((loc) => {
    const r = RESORTS[loc.id];
    if (!r) return null;
    const P = (lat: number, lon: number) => project(lat, lon, loc.lat, loc.lon);
    const out: { runs?: RunDef[]; lifts?: LiftDef[]; lodges?: LodgeDef[] } = {};
    if (!loc.runs.length) out.runs = r.runs.map((run) => ({
      id: run.id, name: run.name, difficulty: run.difficulty, groomed: run.groomed,
      width: run.width / 2, path: run.path.map((p) => P(p.lat, p.lon)),
    }));
    if (!loc.lifts.length) out.lifts = r.lifts.map((l) => ({
      id: l.id, name: l.name, type: l.kind === 'carpet' ? 'tbar' : l.kind,
      path: [l.bottom, ...(l.via ?? []), l.top].map((p) => P(p.lat, p.lon)),
      seats: l.seats, speed: l.speed,
    }));
    if (!loc.lodges.length) out.lodges = r.lodges.map((l) => { const [x, z] = P(l.at.lat, l.at.lon); return { id: l.id, name: l.name, x, z, heading: l.facing }; });
    return out;
  });

  // Flatten the snow around every lift station so the decks sit flush with the
  // ground: you can skate straight on and off, nothing to sink into.
  ctx.world.addTerrainPadProvider((loc) => {
    const half = loc.size / 2 - 50;
    const pads: TerrainPad[] = [];
    for (const d of loc.lifts ?? []) {
      if (!d.path || d.path.length < 2) continue;
      if (d.path.some(([x, z]) => Math.abs(x) > half || Math.abs(z) > half)) continue;
      const n = d.path.length;
      for (const [e, inner] of [[d.path[0], d.path[1]], [d.path[n - 1], d.path[n - 2]]] as const) {
        const ux = inner[0] - e[0], uz = inner[1] - e[1], l = Math.hypot(ux, uz) || 1;
        // the station body extends outward from the end of the line
        const back = STATION_LEN * 0.45;
        pads.push({ x: e[0] - (ux / l) * back, z: e[1] - (uz / l) * back, dirX: ux, dirZ: uz, halfLength: STATION_LEN * 1.05, halfWidth: 13, blend: 24 });
      }
    }
    return pads;
  });

  ctx.bus.on('location:loading', (p) => { if (p.progress < 0.05) teardown(); });
  ctx.bus.on('location:loaded', () => build());
  // Fast travel / reset while on a lift or indoors: let go of the player first.
  const letGo = () => { if (rider.active) rider.reset(); if (visit.inside) { visit.reset(); ctx.state.setMode('playing'); } };
  ctx.bus.on('player:teleport', letGo);
  ctx.bus.on('checkpoint:teleport', letGo);
  ctx.bus.on('player:reset', letGo);

  // Lifts and the rider's anchor update BEFORE the player (order 150) reads
  // state.anchor, so the rider is drawn on the seat of the chair drawn this
  // frame (a one-frame lag put them a metre or more off the chair in time-lapse).
  ctx.engine.addSystem({
    name: 'resort-lifts', order: 140,
    update: (dt) => {
      const st = ctx.state;
      if (st.mode === 'loading' || st.mode === 'boot' || st.mode === 'menu') return;
      const realDt = dt / Math.max(1e-3, ctx.engine.timeScale);
      frame++;
      if (st.mode !== 'paused') {
        const cam = ctx.engine.camera.position;
        const riding = rider.phase.kind !== 'idle' ? rider.phase.lift : null;
        for (let i = 0; i < lifts.length; i++) {
          const l = lifts[i];
          l.advance(dt);
          const far = l !== riding && Math.hypot(l.bottom.x - cam.x, l.bottom.z - cam.z) > 3500 && Math.hypot(l.top.x - cam.x, l.top.z - cam.z) > 3500;
          if (!far || (frame + i) % 6 === 0) l.redraw();
        }
      }
      rider.update(dt, realDt);
    },
  });

  ctx.engine.addSystem({
    name: 'resort', order: 300,
    update: (dt, time) => {
      const st = ctx.state;
      const realDt = dt / Math.max(1e-3, ctx.engine.timeScale);
      if (st.mode === 'loading' || st.mode === 'boot' || st.mode === 'menu') { ui.prompt(null); return; }
      visit.update(dt, realDt, time);

      // Prompts and interactions while free-roaming
      if (st.mode === 'playing' && !st.anchor) {
        const liftPrompt = rider.idlePrompt();
        const p = st.player.position;
        let door: Lodge | null = null;
        for (const d of lodges) if (Math.hypot(d.doorOutside.x - p.x, d.doorOutside.z - p.z) < 4.5 && Math.abs(d.doorOutside.y - p.y) < 4) door = d;
        if (door && st.player.speedKmh < 15) {
          ui.prompt(`Go inside ${door.spec.name}`);
          if (ctx.input.justPressed('interact')) void visit.enter(door);
        } else if (liftPrompt) {
          ui.prompt(liftPrompt);
          if (ctx.input.justPressed('interact')) {
            const n = rider.nearestStop();
            if (n) rider.board(n.lift, n.stop);
            ui.prompt(null);
          }
        } else ui.prompt(null);
      } else if (st.mode === 'lift') ui.prompt(null);

      // Fallback camera if the player module hasn't acknowledged the anchor.
      const a = st.anchor;
      if (a && st.player.mode !== a.kind) {
        ackTimer += realDt;
        if (ackTimer > 0.4) driveFallbackCam(ctx, a, fallbackCam);
      } else { ackTimer = 0; fallbackCam.active = false; }
    },
  });
}

function driveFallbackCam(ctx: GameContext, a: NonNullable<GameContext['state']['anchor']>, fc: { yaw: number; pitch: number; active: boolean }) {
  const cam = ctx.engine.camera;
  if (!fc.active) { fc.active = true; fc.yaw = a.heading; fc.pitch = -0.15; }
  const sens = 0.0022 * (ctx.settings.data.controls.mouseSensitivity ?? 1);
  fc.yaw -= ctx.input.mouseDX * sens;
  fc.pitch -= ctx.input.mouseDY * sens * (ctx.settings.data.controls.invertY ? -1 : 1);
  fc.pitch = Math.max(-1.45, Math.min(1.3, fc.pitch));
  const eye = a.pose === 'sit' || a.pose === 'eat' ? 0.72 : a.pose === 'tbar' ? 1.45 : 1.62;
  cam.position.set(a.position.x, a.position.y + eye, a.position.z);
  cam.rotation.set(fc.pitch, fc.yaw, 0, 'YXZ');
  cam.updateMatrixWorld();
  ctx.state.player.position.copy(a.position);
}

function norm(s: string) {
  return s.toLowerCase().replace(/peak 2 peak/g, 'peak2peak').replace(/\b(express|chair|chairlift|lift|gondola|the|quad|six|6|t-bar|tbar)\b/g, '').replace(/[^a-z0-9]/g, '');
}

function matchByName<T extends { name: string }>(list: T[], name: string): T | undefined {
  const n = norm(name);
  if (!n) return undefined;
  return list.find((l) => norm(l.name) === n) ?? list.find((l) => { const m = norm(l.name); return m.length > 3 && (m.includes(n) || n.includes(m)); });
}

function specFor(d: LiftDef, curated: ResortDef | undefined, i: number): LiftSpec {
  const c = curated && matchByName(curated.lifts, d.name || '');
  const type = d.type === 'tram' ? 'tram' : d.type;
  const lname = (d.name || '').toLowerCase();
  const detachable = c?.detachable ?? (type === 'gondola' || type === 'tram' || /express|high.?speed|detach|6/.test(lname));
  const seats = c?.seats ?? d.seats ?? (type === 'gondola' ? 8 : type === 'tram' ? 30 : type === 'tbar' ? 2 : detachable ? 4 : 3);
  const speed = c?.speed ?? d.speed ?? (type === 'gondola' ? 6 : type === 'tram' ? 8 : type === 'tbar' ? 3 : detachable ? 5 : 2.3);
  return {
    id: d.id, name: c?.name ?? d.name ?? 'Chairlift', kind: type, seats: Math.min(seats, type === 'chair' ? 8 : 40), speed, detachable,
    color: c?.color ?? PALETTE[i % PALETTE.length],
    path: d.path,
  };
}

