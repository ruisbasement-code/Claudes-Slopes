import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { TerrainQuery, ObstacleQuery } from '../../world/WorldAPI';
import { carrierFor, towerGeometry, ropeGeometry, safetyBarGeometry, BAR_PIVOT, BAR_UP, type CarrierInfo } from './carrierGeometry';

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const tmpM2 = new THREE.Matrix4();
const BAR_UP_M = new THREE.Matrix4().makeTranslation(BAR_PIVOT.x, BAR_PIVOT.y, BAR_PIVOT.z).multiply(new THREE.Matrix4().makeRotationX(BAR_UP));
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeSignTexture, makeTextTexture, makeBoardTexture } from '../textures';

type AddFn = <T extends THREE.Object3D>(m: T, x?: number, y?: number, z?: number) => T;
type MeshFn = (geo: THREE.BufferGeometry, mat: THREE.Material) => THREE.Mesh;
type StationMats = Record<'stone' | 'snow' | 'deck' | 'go' | 'glass' | 'frame' | 'accent' | 'light' | 'rubber' | 'wood' | 'logs' | 'glow' | 'flagA' | 'flagB', THREE.MeshStandardMaterial>;

const FRAME_COLOR = 0x6b7894;
/** Length of a terminal from its centre to the bullwheel (m). */
export const STATION_LEN = 14;
/** Station decks sit almost flush with the (flattened) snow. */
const DECK_TOP = 0.08;
/** Nudge a lift's colour toward a pastel so it sits in the soft winter palette. */
export function softAccent(c: number) { return new THREE.Color(c).lerp(new THREE.Color(0xfff4ec), 0.22).getHex(); }

export type LiftKind = 'chair' | 'gondola' | 'tbar' | 'tram';

/** Everything the runtime needs about one lift (OSM line + curated extras). */
export interface LiftSpec {
  id: string;
  name: string;
  kind: LiftKind;
  seats: number;
  /** Line speed m/s. */
  speed: number;
  detachable: boolean;
  color: number;
  /** World X/Z from bottom to top. */
  path: Array<[number, number]>;
}

interface LoopSample { x: number; y: number; z: number; s: number; }

/** Where along the loop a rider can get on / off. */
export interface Stop {
  s: number;
  /** Ground point where the rider waits. */
  wait: THREE.Vector3;
  /** Where the rider is put after getting off here (on the snow, past the ramp). */
  exit: THREE.Vector3;
  exitHeading: number;
  /** Height of the station deck the rider gets off onto. */
  deckY: number;
  /** 'up' boards at the bottom; 'down' boards at the top (gondolas only). */
  dir: 'up' | 'down';
}

const tmpM = new THREE.Matrix4();
const tmpQ = new THREE.Quaternion();
const tmpE = new THREE.Euler(0, 0, 0, 'YXZ');
const tmpV = new THREE.Vector3();
const ONE = new THREE.Vector3(1, 1, 1);

/**
 * A complete aerial lift: terminals, adaptive towers following the real terrain,
 * sagging haul rope, and carriers driven around the loop. Detachable lifts slow
 * the carriers to walking pace in the terminals (bunching up like the real
 * thing); fixed-grip chairs load at line speed.
 */
export class LiftLine {
  readonly group = new THREE.Group();
  readonly spec: LiftSpec;
  readonly carrier: CarrierInfo;
  readonly length: number;
  /** Total loop length. */
  loopLen = 0;
  /** Seconds a carrier needs to go round the loop once. */
  loopTime = 0;
  readonly stops: Stop[] = [];
  readonly bottom: THREE.Vector3;
  readonly top: THREE.Vector3;
  /** Upward travel direction (unit XZ) at the bottom terminal. */
  readonly upDir: THREE.Vector2;
  private loop: LoopSample[] = [];
  /** travel time to reach loop sample i */
  private tau: number[] = [];
  private mesh!: THREE.InstancedMesh;
  private glassMesh: THREE.InstancedMesh | null = null;
  private labelMesh: THREE.InstancedMesh | null = null;
  private barMesh: THREE.InstancedMesh | null = null;
  /** Carrier whose instanced safety bar is hidden (the rider animates their own). */
  riddenCarrier = -1;
  private count = 0;
  /** Phase in seconds; carriers sit at phase + k * loopTime / count. */
  phase = Math.random() * 1000;
  private gauge: number;
  private cableH: number;
  private lowSpeed: number;
  private terminalLen = STATION_LEN;
  private upEndS = 0;
  private downStartS = 0;
  private downEndS = 0;
  private bExitS = 0;
  private tExitS = 0;
  private towers: { x: number; z: number; ground: number; top: number }[] = [];
  private swing = new Float32Array(0);
  /** Width of the terminal structure across the line. */
  private stationW: number;
  /** Bullwheels spin at rope speed. */
  private wheels: THREE.Object3D[] = [];

  constructor(spec: LiftSpec, private terrain: TerrainQuery, obstacles: ObstacleQuery) {
    this.spec = spec;
    this.carrier = carrierFor({ kind: spec.kind === 'tram' ? 'gondola' : spec.kind, seats: spec.kind === 'tram' ? 30 : spec.seats, color: softAccent(spec.color) } as any);
    const gondola = spec.kind === 'gondola' || spec.kind === 'tram';
    this.gauge = spec.kind === 'tbar' ? 3 : gondola ? (spec.seats > 12 ? 11 : 6.5) : 5 + spec.seats * 0.2;
    // Rope height in the stations: chairs come round at knee height so you can
    // just sit back onto the cushion; cabins roll in with the floor at the deck.
    this.cableH = spec.kind === 'tbar' ? 5.2
      : gondola ? this.carrier.drop + 0.12
      : -this.carrier.seats[0].y + 0.6;
    this.stationW = this.gauge + this.carrier.width + 1.6;
    this.lowSpeed = spec.detachable ? 1.1 : spec.speed;
    this.group.name = `lift:${spec.id}`;

    const path = spec.path.slice();
    if (terrain.heightAt(path[0][0], path[0][1]) > terrain.heightAt(path[path.length - 1][0], path[path.length - 1][1])) path.reverse();
    const [bx, bz] = path[0], [tx, tz] = path[path.length - 1];
    this.bottom = new THREE.Vector3(bx, terrain.heightAt(bx, bz), bz);
    this.top = new THREE.Vector3(tx, terrain.heightAt(tx, tz), tz);
    this.upDir = new THREE.Vector2(path[1][0] - bx, path[1][1] - bz).normalize();
    let len = 0;
    for (let i = 1; i < path.length; i++) len += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
    this.length = len;

    const center = this.buildProfile(path);
    this.buildLoop(center);
    this.buildMeshes(center, obstacles);
  }

  // ---------------------------------------------------------------- geometry

  /**
   * Dense centre-line samples (every ~4 m) with ground height, then greedy
   * tower placement: each span is as long as possible while the loaded rope
   * keeps clearance over the snow.
   */
  private buildProfile(path: Array<[number, number]>) {
    const T = this.terrain;
    const step = 4;
    const pts: { x: number; z: number; g: number; d: number }[] = [];
    let d = 0;
    for (let i = 1; i < path.length; i++) {
      const [ax, az] = path[i - 1], [bx, bz] = path[i];
      const segLen = Math.hypot(bx - ax, bz - az);
      const n = Math.max(1, Math.ceil(segLen / step));
      for (let k = i === 1 ? 0 : 1; k <= n; k++) {
        const t = k / n;
        const x = ax + (bx - ax) * t, z = az + (bz - az) * t;
        pts.push({ x, z, g: T.heightAt(x, z), d: d + segLen * t });
      }
      d += segLen;
    }
    const gondola = this.spec.kind === 'gondola' || this.spec.kind === 'tram';
    const tbar = this.spec.kind === 'tbar';
    const towerH = tbar ? 6.5 : gondola ? 16 : 11;
    const maxSpan = tbar ? 90 : gondola ? (this.spec.seats > 12 ? 3100 : 420) : 160;
    const minClear = tbar ? 4.6 : this.carrier.drop + (gondola ? 6 : 3.5);
    const sagK = tbar ? 0.006 : 0.022;
    // Supports: index into pts and cable height
    const sup: { i: number; y: number }[] = [{ i: 0, y: pts[0].g + this.cableH }];
    const last = pts.length - 1;
    const endY = pts[last].g + this.cableH;
    let cur = 0;
    const clearOK = (a: number, ya: number, b: number, yb: number) => {
      const span = pts[b].d - pts[a].d;
      for (let k = a + 1; k < b; k++) {
        const t = (pts[k].d - pts[a].d) / span;
        const y = ya + (yb - ya) * t - 4 * sagK * span * t * (1 - t);
        if (y - pts[k].g < minClear) return false;
      }
      return true;
    };
    while (cur < last) {
      const ya = sup[sup.length - 1].y;
      if (pts[last].d - pts[cur].d <= maxSpan && clearOK(cur, ya, last, endY)) { cur = last; break; }
      let best = cur + 1;
      for (let j = cur + 2; j < last && pts[j].d - pts[cur].d <= maxSpan; j++) {
        if (clearOK(cur, ya, j, pts[j].g + towerH)) best = j;
      }
      // Avoid towers right next to a terminal.
      if (pts[best].d < 18) best = Math.min(last - 1, cur + Math.ceil(18 / step));
      const h = Math.max(towerH, minClear + 1.5);
      sup.push({ i: best, y: pts[best].g + h });
      this.towers.push({ x: pts[best].x, z: pts[best].z, ground: pts[best].g, top: pts[best].g + h });
      cur = best;
    }
    sup.push({ i: last, y: endY });
    // Cable centre line with catenary-ish sag between supports.
    const center: { x: number; y: number; z: number; d: number }[] = [];
    for (let s = 1; s < sup.length; s++) {
      const a = sup[s - 1], b = sup[s];
      const span = pts[b.i].d - pts[a.i].d;
      for (let k = s === 1 ? a.i : a.i + 1; k <= b.i; k++) {
        const t = span > 0 ? (pts[k].d - pts[a.i].d) / span : 0;
        center.push({ x: pts[k].x, z: pts[k].z, d: pts[k].d, y: a.y + (b.y - a.y) * t - 4 * sagK * span * t * (1 - t) });
      }
    }
    return center;
  }

  /** Up line (right of travel), top bullwheel, down line, bottom bullwheel; plus terminal straights. */
  private buildLoop(center: { x: number; y: number; z: number; d: number }[]) {
    const half = this.gauge / 2;
    const n = center.length;
    const side = (i: number, sgn: number) => {
      const a = center[Math.max(0, i - 1)], b = center[Math.min(n - 1, i + 1)];
      const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1;
      // right-hand normal of travel direction (x east, z south): (-dz, dx)
      return { x: center[i].x + (-dz / l) * half * sgn, z: center[i].z + (dx / l) * half * sgn, y: center[i].y };
    };
    const TL = this.terminalLen;
    const raw: { x: number; y: number; z: number }[] = [];
    const dir0 = this.upDir;
    const dirN = new THREE.Vector2(center[n - 1].x - center[n - 2].x, center[n - 1].z - center[n - 2].z).normalize();
    const b0 = center[0], bN = center[n - 1];
    const rn0 = { x: -dir0.y, z: dir0.x }, rnN = { x: -dirN.y, z: dirN.x };
    // bottom terminal straight on the up side (backwards from station centre)
    for (let k = 0; k <= 4; k++) {
      const t = -TL * (1 - k / 4);
      raw.push({ x: b0.x + dir0.x * t + rn0.x * half, y: b0.y, z: b0.z + dir0.y * t + rn0.z * half });
    }
    for (let i = 1; i < n; i++) raw.push(side(i, 1));
    const upEnd = raw.length;
    for (let k = 1; k <= 4; k++) {
      const t = (TL * k) / 4;
      raw.push({ x: bN.x + dirN.x * t + rnN.x * half, y: bN.y, z: bN.z + dirN.y * t + rnN.z * half });
    }
    // top bullwheel (centre TL past the top station)
    const wcx = bN.x + dirN.x * TL, wcz = bN.z + dirN.y * TL;
    const a0 = Math.atan2(rnN.z, rnN.x);
    for (let k = 1; k < 12; k++) {
      const ang = a0 - (Math.PI * k) / 12; // sweep right side -> far end -> left side
      raw.push({ x: wcx + Math.cos(ang) * half, y: bN.y, z: wcz + Math.sin(ang) * half });
    }
    const downStart = raw.length;
    for (let k = 0; k <= 4; k++) {
      const t = TL * (1 - k / 4);
      raw.push({ x: bN.x + dirN.x * t - rnN.x * half, y: bN.y, z: bN.z + dirN.y * t - rnN.z * half });
    }
    for (let i = n - 2; i >= 1; i--) raw.push(side(i, -1));
    const downEnd = raw.length;
    for (let k = 0; k <= 4; k++) {
      const t = -TL * (k / 4);
      raw.push({ x: b0.x + dir0.x * t - rn0.x * half, y: b0.y, z: b0.z + dir0.y * t - rn0.z * half });
    }
    const wbx = b0.x - dir0.x * TL, wbz = b0.z - dir0.y * TL;
    const a1 = Math.atan2(-rn0.z, -rn0.x);
    for (let k = 1; k < 12; k++) {
      const ang = a1 - (Math.PI * k) / 12;
      raw.push({ x: wbx + Math.cos(ang) * half, y: b0.y, z: wbz + Math.sin(ang) * half });
    }
    // arc lengths + travel time
    let s = 0;
    this.loop = raw.map((p, i) => {
      if (i > 0) s += Math.hypot(p.x - raw[i - 1].x, p.y - raw[i - 1].y, p.z - raw[i - 1].z);
      return { ...p, s };
    });
    s += Math.hypot(raw[0].x - raw[raw.length - 1].x, raw[0].z - raw[raw.length - 1].z);
    this.loopLen = s;
    this.upEndS = this.loop[upEnd].s;
    this.downStartS = this.loop[downStart].s;
    this.downEndS = this.loop[downEnd].s;
    this.bExitS = this.loop[4].s;
    this.tExitS = this.loop[downStart + 4].s;
    const loadUpS = this.loop[3].s; // a few metres before the terminal exit
    // speed profile: slow inside terminals for detachables
    let t = 0;
    this.tau = this.loop.map((p, i) => {
      if (i > 0) {
        const ds = p.s - this.loop[i - 1].s;
        t += ds / this.speedAt(p.s);
      }
      return t;
    });
    const closing = s - this.loop[this.loop.length - 1].s;
    this.loopTime = t + closing / this.lowSpeed;

    // stops
    const exitAt = (base: { x: number; z: number }, dir: THREE.Vector2, dist: number, lateral: number) => {
      const x = base.x + dir.x * dist + -dir.y * lateral, z = base.z + dir.y * dist + dir.x * lateral;
      return new THREE.Vector3(x, this.terrain.heightAt(x, z), z);
    };
    const upHeading = Math.atan2(-dir0.x, -dir0.y);
    const gondola = this.spec.kind === 'gondola' || this.spec.kind === 'tram';
    // Off to the outside of the up line, clear of the deck, before the bullwheel.
    const sideOut = this.stationW / 2 + 2.5;
    const veer = (d: THREE.Vector2, sgn: number) => new THREE.Vector2(d.x + -d.y * sgn * 0.8, d.y + d.x * sgn * 0.8).normalize();
    const vUp = veer(dirN, 1);
    const deckB = this.bottom.y + DECK_TOP, deckT = this.top.y + DECK_TOP;
    const lift = (v: THREE.Vector3, deck: number) => { v.y = Math.max(v.y, deck); return v; };
    this.stops.push({
      s: loadUpS, dir: 'up',
      wait: lift(exitAt(b0, dir0, -TL * 0.25, half), deckB),
      exit: exitAt(bN, dirN, TL * (gondola ? 0.3 : 0.55), sideOut),
      exitHeading: Math.atan2(-vUp.x, -vUp.y),
      deckY: deckT,
    });
    if (gondola) {
      this.stops.push({
        s: this.loop[downStart + 2].s, dir: 'down',
        wait: lift(exitAt(bN, dirN, TL * 0.5, -half), deckT),
        exit: exitAt(b0, dir0, -TL * 0.3, -sideOut),
        exitHeading: upHeading + Math.PI,
        deckY: deckB,
      });
    }
  }

  /** Where riders leave the carrier, by direction. */
  unloadS(dir: 'up' | 'down') { return dir === 'up' ? this.upEndS : this.downEndS; }

  private speedAt(s: number) {
    if (!this.spec.detachable) return this.spec.speed;
    // Terminals (and bullwheels) run at walking pace; 10 m accel/decel ramps outside.
    if (s < this.bExitS || s > this.downEndS || (s > this.upEndS && s < this.tExitS)) return this.lowSpeed;
    const d = s <= this.upEndS ? Math.min(s - this.bExitS, this.upEndS - s) : Math.min(s - this.tExitS, this.downEndS - s);
    const f = Math.max(0, Math.min(1, d / 10));
    return this.lowSpeed + (this.spec.speed - this.lowSpeed) * f;
  }

  private buildMeshes(center: { x: number; y: number; z: number; d: number }[], obstacles: ObstacleQuery) {
    const gondola = this.spec.kind === 'gondola' || this.spec.kind === 'tram';
    // Towers
    const towerParts: THREE.BufferGeometry[] = [];
    for (let i = 0; i < this.towers.length; i++) {
      const t = this.towers[i];
      const c = center.reduce((best, p) => (Math.hypot(p.x - t.x, p.z - t.z) < Math.hypot(best.x - t.x, best.z - t.z) ? p : best), center[0]);
      const ci = center.indexOf(c);
      const a = center[Math.max(0, ci - 1)], b = center[Math.min(center.length - 1, ci + 1)];
      const yaw = Math.atan2(b.x - a.x, b.z - a.z);
      // Footing sinks into the slope on the downhill side so it never floats.
      const sink = 1.5 + Math.min(3, Math.abs(this.terrain.heightAt(t.x + 1.5, t.z) - this.terrain.heightAt(t.x - 1.5, t.z)) + Math.abs(this.terrain.heightAt(t.x, t.z + 1.5) - this.terrain.heightAt(t.x, t.z - 1.5)));
      const g = towerGeometry(t.top - t.ground + sink, this.gauge, gondola, softAccent(this.spec.color));
      g.rotateY(yaw);
      g.translate(t.x, t.ground - sink, t.z);
      towerParts.push(g);
      obstacles.add({ kind: 'pylon', x: t.x, y: t.ground, z: t.z, radius: gondola ? 1.0 : 0.7, height: t.top - t.ground });
    }
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 0.75 });
    if (towerParts.length) {
      const tm = new THREE.Mesh(mergeGeometries(towerParts)!, mat);
      tm.castShadow = true; tm.receiveShadow = true;
      this.group.add(tm);
    }
    // Terminals
    this.group.add(this.terminal(this.bottom, this.upDir, true, obstacles));
    const dirN = new THREE.Vector2(center[center.length - 1].x - center[center.length - 2].x, center[center.length - 1].z - center[center.length - 2].z).normalize();
    this.group.add(this.terminal(this.top, dirN, false, obstacles));
    // Haul rope: a real (thin) tube up close, plus a 1px line that keeps it
    // visible from far away where the tube is thinner than a pixel.
    const ropePts = this.loop.map((p) => new THREE.Vector3(p.x, p.y + 0.04, p.z));
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0x4a5068, roughness: 0.7, metalness: 0 });
    const tube = new THREE.Mesh(ropeGeometry(ropePts, gondola ? 0.06 : 0.045, true), tubeMat);
    tube.frustumCulled = false;
    this.group.add(tube);
    const pos: number[] = [];
    for (const p of ropePts) pos.push(p.x, p.y, p.z);
    pos.push(ropePts[0].x, ropePts[0].y, ropePts[0].z);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const rope = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x4a5068, transparent: true, opacity: 0.5 }));
    rope.frustumCulled = false;
    this.group.add(rope);
    // Carriers
    const interval = gondola ? (this.spec.seats > 12 ? 60 : 11) : this.spec.kind === 'tbar' ? 7 : this.spec.detachable ? 9 : 7;
    this.count = Math.max(2, Math.floor(this.loopTime / interval));
    if (this.spec.kind === 'tbar') this.count = Math.max(2, Math.floor(this.loopLen / 18));
    // Cabins are open shells (walls + floor) so the inside faces must draw too.
    const cmat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 0.7, side: gondola ? THREE.DoubleSide : THREE.FrontSide });
    this.mesh = new THREE.InstancedMesh(this.carrier.geometry, cmat, this.count);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.swing = new Float32Array(this.count).map(() => Math.random() * Math.PI * 2);
    this.group.add(this.mesh);
    const extra = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow: boolean) => {
      const m = new THREE.InstancedMesh(geo, mat, this.count);
      m.castShadow = shadow;
      m.frustumCulled = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.group.add(m);
      return m;
    };
    if (this.carrier.glass) {
      const glassMat = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0, depthWrite: false, side: THREE.DoubleSide });
      this.glassMesh = extra(this.carrier.glass, glassMat, false);
      this.glassMesh.renderOrder = 2;
    }
    if (this.carrier.label) {
      const L = this.carrier.label;
      const planes: THREE.BufferGeometry[] = [];
      for (const sx of [-1, 1]) {
        const pg = new THREE.PlaneGeometry(L.w, L.h);
        pg.rotateY(sx * Math.PI / 2);
        pg.translate(sx * (L.halfWidth + 0.02), L.y, 0);
        planes.push(pg);
      }
      const labelMat = new THREE.MeshBasicMaterial({ map: makeSignTexture(this.spec.name, this.spec.color), transparent: true });
      this.labelMesh = extra(mergeGeometries(planes)!, labelMat, false);
    }
    if (this.spec.kind === 'chair') {
      const barMat = new THREE.MeshStandardMaterial({ color: FRAME_COLOR, roughness: 0.7, metalness: 0 });
      this.barMesh = extra(safetyBarGeometry(this.spec.seats), barMat, true);
    }
    this.update(0);
  }

  /**
   * A cozy little lift station: snowy deck, painted bullwheel you can watch
   * spin, a rounded bonnet in the lift's colour (detachables and gondolas),
   * a snow-capped timber canopy, the liftie's hut with a warm window, a rope
   * maze at the bottom and an unload ramp off to the side at the top.
   * Local frame: +z = up the line, -x = the up (loading) side.
   */
  private terminal(at: THREE.Vector3, dir: THREE.Vector2, isBottom: boolean, obstacles: ObstacleQuery) {
    const g = new THREE.Group();
    const yaw = Math.atan2(dir.x, dir.y);
    g.position.copy(at);
    g.rotation.y = yaw;
    const gondola = this.spec.kind === 'gondola' || this.spec.kind === 'tram';
    const tbar = this.spec.kind === 'tbar';
    const TL = this.terminalLen;
    const W = this.stationW;
    const half = this.gauge / 2;
    const H = this.cableH;
    const end = isBottom ? -1 : 1;
    const off = end * TL * 0.55;
    const M = this.materials();
    const add = <T extends THREE.Object3D>(m: T, x = 0, y = 0, z = 0) => {
      m.position.set(x, y, z);
      m.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
      g.add(m); return m;
    };
    const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material) => new THREE.Mesh(geo, mat);

    // packed-snow deck, flush with the flattened ground around the station
    add(mesh(new RoundedBoxGeometry(W + 1, 0.4, TL * 1.5, 2, 0.15), M.deck), 0, DECK_TOP - 0.2, off);

    // central spine: two columns between the lines, out of the riders' way
    for (const sz of [-0.32, 0.32]) {
      add(mesh(new THREE.CylinderGeometry(0.32, 0.4, H, 12), M.frame), 0, H / 2, off + sz * TL);
      add(mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.5, 12), M.accent), 0, H * 0.35, off + sz * TL);
    }
    add(mesh(new RoundedBoxGeometry(1.0, 0.5, TL * 0.9, 2, 0.15), M.frame), 0, H + 0.05, off);

    // bullwheel (spins in update())
    const wheel = new THREE.Group();
    const rim = mesh(new THREE.TorusGeometry(half, 0.16, 8, 40), M.frame);
    rim.rotation.x = Math.PI / 2;
    wheel.add(rim);
    const tyre = mesh(new THREE.TorusGeometry(half + 0.02, 0.09, 6, 40), M.rubber);
    tyre.rotation.x = Math.PI / 2;
    wheel.add(tyre);
    for (let k = 0; k < 6; k++) {
      const spoke = mesh(new THREE.BoxGeometry(this.gauge, 0.12, 0.18), M.accent);
      spoke.rotation.y = (k / 6) * Math.PI;
      wheel.add(spoke);
    }
    wheel.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.5, 16), M.light));
    add(wheel, 0, H, end * TL);
    this.wheels.push(wheel);
    // wheel post
    add(mesh(new THREE.CylinderGeometry(0.28, 0.34, H, 10), M.frame), 0, H / 2, end * TL);

    if (gondola) {
      // the station building (gondolaBarn) houses the drive
    } else if (this.spec.detachable) {
      // rounded bonnet over the terminal in the lift's colour, white stripe
      const len = TL * 1.5;
      const bonnetY = H + 1.6;
      const body = add(mesh(new RoundedBoxGeometry(W - 1.2, 2.3, len, 3, 0.6), M.accent), 0, bonnetY, off);
      void body;
      add(mesh(new RoundedBoxGeometry(W - 1.1, 0.25, len + 0.1, 2, 0.1), M.light), 0, bonnetY - 0.55, off);
      // rounded nose round the bullwheel
      const nose = add(mesh(new THREE.CylinderGeometry((W - 1.2) / 2, (W - 1.2) / 2, 2.3, 28, 1, false, 0, Math.PI), M.accent), 0, bonnetY, off + end * len / 2);
      nose.rotation.y = isBottom ? Math.PI / 2 : -Math.PI / 2;
      const noseStripe = add(mesh(new THREE.CylinderGeometry((W - 1.1) / 2, (W - 1.1) / 2, 0.25, 28, 1, false, 0, Math.PI), M.light), 0, bonnetY - 0.55, off + end * len / 2);
      noseStripe.rotation.y = nose.rotation.y;
    } else {
      // fixed-grip: drive housing on top of the wheel post
      add(mesh(new RoundedBoxGeometry(2.4, 1.6, 2.4, 2, 0.35), M.accent), 0, H + 1.0, end * TL);
      add(mesh(new RoundedBoxGeometry(2.5, 0.2, 2.5, 2, 0.08), M.light), 0, H + 0.45, end * TL);
    }

    if (gondola) {
      this.gondolaBarn(g, add, mesh, M, W, H, off, end, at, yaw, obstacles);
    } else if (!tbar) {
      // timber canopy over the loading area with snow on the roof
      const roofY = H + (this.spec.detachable || gondola ? 3.6 : 2.6);
      const roofLen = TL * 1.25, roofW = W + 2.4;
      for (const s of [-1, 1]) {
        const slab = add(mesh(new THREE.BoxGeometry(roofW / 2 + 0.4, 0.22, roofLen), M.wood), s * roofW / 4, roofY, off);
        slab.rotation.z = -s * 0.32;
        const snow = add(mesh(new RoundedBoxGeometry(roofW / 2 + 0.5, 0.28, roofLen + 0.2, 2, 0.12), M.snow), s * roofW / 4, roofY + 0.22, off);
        snow.rotation.z = -s * 0.32;
      }
      for (const sx of [-1, 1]) for (const sz of [-0.45, 0.45])
        add(mesh(new THREE.CylinderGeometry(0.16, 0.18, roofY - 0.3, 8), M.wood), sx * (roofW / 2 - 0.6), (roofY - 0.3) / 2, off + sz * roofLen);
    }

    // the liftie's hut on the down side: logs, warm window, snowy roof, chimney
    const hut = new THREE.Group();
    const put = (o: THREE.Object3D, x: number, y: number, z: number) => { o.position.set(x, y, z); hut.add(o); return o; };
    // walls run a metre below ground so the hut never floats on a slope
    put(mesh(new THREE.BoxGeometry(2.6, 3.3, 2.4), M.logs), 0, 0.65, 0);
    // fat snowy gable roof (triangular prism along z) over a thin wooden eave
    const gable = (w: number, h: number, d: number) => {
      const sh = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
      geo.translate(0, 0, -d / 2);
      return geo;
    };
    put(mesh(gable(3.3, 1.25, 2.9), M.wood), 0, 2.25, 0);
    put(mesh(gable(3.2, 1.3, 3.0), M.snow), 0, 2.38, 0);
    put(mesh(new THREE.BoxGeometry(0.4, 1.0, 0.4), M.stone), 0.7, 3.2, -0.6);
    put(mesh(new THREE.BoxGeometry(0.46, 0.12, 0.46), M.snow), 0.7, 3.74, -0.6);
    // warm window facing the loading area + a little sill
    const win = mesh(new THREE.PlaneGeometry(1.1, 0.75), M.glow);
    win.rotation.y = -Math.PI / 2;
    put(win, -1.32, 1.45, 0);
    put(mesh(new THREE.BoxGeometry(0.14, 0.1, 1.3), M.snow), -1.36, 1.03, 0);
    put(mesh(new THREE.BoxGeometry(0.06, 0.8, 0.06), M.wood), -1.33, 1.45, 0);
    const hutX = W / 2 + 2.2, hutZ = off - end * TL * 0.15;
    if (!gondola) {
      const hw = this.localToWorld(at, yaw, hutX, hutZ);
      add(hut, hutX, Math.max(0, this.terrain.heightAt(hw.x, hw.z) - at.y) - 0.15, hutZ);
      obstacles.add({ kind: 'building', ...hw, y: at.y, radius: 1.8, height: 3.2 });
    }

    if (isBottom) {
      // rope maze along the outside of the loading lane, little flags on top
      const mx = -(half + this.carrier.width / 2 + 0.9);
      const z0 = -TL * 0.2, z1 = -TL * 1.35;
      const n = 6;
      for (let i = 0; i <= n; i++) {
        const z = z0 + (z1 - z0) * (i / n);
        add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.1, 6), M.light), mx, 0.75, z);
        const flag = add(mesh(new THREE.PlaneGeometry(0.35, 0.22), i % 2 ? M.flagA : M.flagB), mx + 0.18, 1.2, z);
        flag.rotation.y = Math.PI / 2;
      }
      add(mesh(new THREE.BoxGeometry(0.03, 0.03, Math.abs(z1 - z0)), M.flagB), mx, 1.05, (z0 + z1) / 2);
      // load here line across the lane, wait-here dots before it
      if (!tbar) {
        add(mesh(new THREE.BoxGeometry(this.carrier.width + 0.6, 0.02, 0.3), M.flagB), -half, DECK_TOP + 0.01, -TL * 0.25 - 0.25);
        add(mesh(new THREE.BoxGeometry(this.carrier.width + 0.6, 0.02, 0.18), M.flagA), -half, DECK_TOP + 0.01, -TL * 0.25 - 2.2);
      }
      // ticket gates at the head of the maze (green lights: you're good to go)
      const gz = -TL * 1.35;
      for (const gx of [-0.9, 0.9]) {
        add(mesh(new RoundedBoxGeometry(0.35, 1.1, 0.6, 2, 0.08), M.light), -half + gx * 1.2, 0.55, gz);
        add(mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), M.go), -half + gx * 1.2, 1.15, gz);
      }
      // lift board at the entrance: name, kind and seats
      const board = this.liftBoard();
      board.rotation.y = Math.PI;
      add(board, mx - 1.4, 0, -TL * 1.45);
    } else {
      // unload zone: blue stripe where riders stand up, arrow sign pointing off to the side
      add(mesh(new THREE.BoxGeometry(this.carrier.width + 0.6, 0.02, 0.3), M.flagB), -half, DECK_TOP + 0.01, TL * 0.25 + 0.6);
      const tex = makeTextTexture(gondola ? 'EXIT  ⟶' : 'UNLOAD  ⟶', 0x7fa6e0);
      const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
      sgn.position.set(-(W / 2 + 0.6), 2.4, TL * 0.6);
      sgn.rotation.y = Math.PI;
      g.add(sgn);
      add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), M.frame), -(W / 2 + 0.6) - 1.0, 1.2, TL * 0.6 + 0.02);
      add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), M.frame), -(W / 2 + 0.6) + 1.0, 1.2, TL * 0.6 + 0.02);
    }

    // name sign hung under the canopy edge, facing arriving riders
    const tex = makeSignTexture(this.spec.name, this.spec.color);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    const signY = tbar ? H + 2.4 : H + (this.spec.detachable || gondola ? 3.0 : 2.0);
    sign.position.set(0, signY, off + end * TL * 0.66);
    sign.rotation.y = isBottom ? Math.PI : 0;
    g.add(sign);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    back.position.copy(sign.position); back.position.z -= end * 0.02;
    back.rotation.y = sign.rotation.y + Math.PI;
    g.add(back);
    // colliders: the central spine and the wheel post (you can ski round the sides)
    for (const z of [off - 0.32 * TL, off + 0.32 * TL, end * TL]) {
      obstacles.add({ kind: 'building', ...this.localToWorld(at, yaw, 0, z), y: at.y, radius: 0.8, height: H + 3 });
    }
    return g;
  }

  /**
   * Gondola stations get a proper building: cream plinth, slate walls with a
   * row of warm windows, doorways on both sides of the platform, a big
   * snow-loaded gable roof, and an open end where the cabins come and go.
   */
  private gondolaBarn(g: THREE.Group, add: AddFn, mesh: MeshFn, M: StationMats, W: number, H: number, off: number, end: number, at: THREE.Vector3, yaw: number, obstacles: ObstacleQuery) {
    void g;
    const TL = this.terminalLen;
    const BW = W + 4, L = TL * 1.8, WH = H + 4.2;
    const z0 = off - L / 2, z1 = off + L / 2;
    const door = end * TL * 0.28, dw = 1.9;
    const wallSeg = (x: number, za: number, zb: number) => {
      if (zb - za < 0.2) return;
      const zc = (za + zb) / 2, len = zb - za;
      add(mesh(new THREE.BoxGeometry(0.3, 1.2, len), M.light), x, 0.6, zc);
      add(mesh(new THREE.BoxGeometry(0.3, WH - 1.2, len), M.logs), x, 1.2 + (WH - 1.2) / 2, zc);
      // warm windows along the upper wall
      const nWin = Math.floor(len / 2.6);
      for (let i = 0; i < nWin; i++) {
        const z = za + (len / nWin) * (i + 0.5);
        const pane = mesh(new THREE.PlaneGeometry(1.5, 1.0), M.glow);
        pane.rotation.y = x < 0 ? -Math.PI / 2 : Math.PI / 2;
        add(pane, x + Math.sign(x) * 0.16, WH - 1.6, z);
      }
      for (let zz = za + 1.2; zz < zb - 0.6; zz += 2.4) {
        const w = this.localToWorld(at, yaw, x, zz);
        obstacles.add({ kind: 'building', x: w.x, y: at.y, z: w.z, radius: 1.2, height: WH });
      }
    };
    for (const sx of [-1, 1]) {
      const x = sx * BW / 2;
      wallSeg(x, z0, door - dw);
      wallSeg(x, door + dw, z1);
      // header over the doorway + a lantern
      add(mesh(new THREE.BoxGeometry(0.3, WH - 2.6, dw * 2), M.logs), x, 2.6 + (WH - 2.6) / 2, door);
      add(mesh(new THREE.BoxGeometry(0.34, 0.14, dw * 2 + 0.3), M.wood), x, 2.55, door);
      add(mesh(new THREE.SphereGeometry(0.16, 10, 8), M.glow), x + sx * 0.35, 2.85, door - dw - 0.3);
    }
    // closed end behind the bullwheel, open end towards the line
    const back = end > 0 ? z1 : z0;
    add(mesh(new THREE.BoxGeometry(BW, 1.2, 0.3), M.light), 0, 0.6, back);
    add(mesh(new THREE.BoxGeometry(BW, WH - 1.2, 0.3), M.logs), 0, 1.2 + (WH - 1.2) / 2, back);
    const front = end > 0 ? z0 : z1;
    add(mesh(new THREE.BoxGeometry(BW, 1.4, 0.3), M.logs), 0, WH - 0.7, front);
    // big gable roof with a thick snow quilt and a stubby chimney
    const gable = (w: number, h: number, d: number) => {
      const sh = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2 });
      geo.translate(0, 0, -d / 2);
      return geo;
    };
    add(mesh(gable(BW + 1.6, 3.4, L + 1.2), M.wood), 0, WH, off);
    add(mesh(gable(BW + 1.4, 3.5, L + 1.3), M.snow), 0, WH + 0.2, off);
    add(mesh(new THREE.BoxGeometry(0.8, 2.2, 0.8), M.stone), BW / 4, WH + 2.2, off + end * L * 0.25);
    add(mesh(new THREE.BoxGeometry(0.9, 0.2, 0.9), M.snow), BW / 4, WH + 3.35, off + end * L * 0.25);
    // big name board on the open end, facing the line
    const tex = makeSignTexture(this.spec.name, this.spec.color);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(BW - 1, 9), Math.min(BW - 1, 9) / 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    sign.position.set(0, WH - 0.7, front + end * -0.18);
    sign.rotation.y = end > 0 ? Math.PI : 0;
    g.add(sign);
  }

  /** Trail-map style board by the maze: lift name, type and capacity. */
  private liftBoard() {
    const g = new THREE.Group();
    const M = this.materials();
    const kind = this.spec.kind === 'tbar' ? 'T-Bar' : this.spec.kind === 'gondola' || this.spec.kind === 'tram' ? 'Gondola' : `${this.spec.seats}-seat ${this.spec.detachable ? 'express ' : ''}chair`;
    const mins = Math.max(1, Math.round(this.length / Math.max(0.5, this.spec.speed) / 60));
    const tex = makeBoardTexture(this.spec.name, `${kind} · ${Math.round(this.length)} m · ~${mins} min`, this.spec.color);
    const face = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1.6, 0.12, 2, 0.06), [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), M.wood]);
    face.position.y = 1.9;
    face.castShadow = true;
    g.add(face);
    for (const x of [-1.1, 1.1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.6, 8), M.wood);
      post.position.set(x, 1.3, -0.08);
      g.add(post);
    }
    const cap = new THREE.Mesh(new RoundedBoxGeometry(2.9, 0.16, 0.4, 2, 0.06), M.snow);
    cap.position.y = 2.8;
    g.add(cap);
    return g;
  }

  private localToWorld(at: THREE.Vector3, yaw: number, lx: number, lz: number) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return { x: at.x + lx * c + lz * s, z: at.z - lx * s + lz * c };
  }

  private mats: StationMats | null = null;
  /** Flat, pastel materials (matte, no chrome) to sit in the cozy art style. */
  private materials(): StationMats {
    if (this.mats) return this.mats;
    const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
    this.mats = {
      stone: std({ color: 0xb4b8d2 }),            // soft lavender-grey
      snow: std({ color: 0xf6f8fd, roughness: 0.95 }),
      deck: std({ color: 0xe9edf7, roughness: 0.95 }),
      go: std({ color: 0x7be0a0, emissive: 0x3fd27a, emissiveIntensity: 1.2 }),
      glass: std({ color: 0xbfdcf0, emissive: 0xffc98a, emissiveIntensity: 0.25, roughness: 0.2, transparent: true, opacity: 0.55 }),
      frame: std({ color: FRAME_COLOR, roughness: 0.7 }),
      accent: std({ color: softAccent(this.spec.color), roughness: 0.6 }),
      light: std({ color: 0xf3f1ec, roughness: 0.7 }),
      rubber: std({ color: 0x3a3f52 }),
      wood: std({ color: 0x8a6a55 }),
      logs: std({ color: 0x3d4a6b }),             // slate-navy cabin walls
      glow: std({ color: 0xffd58a, emissive: 0xffb54d, emissiveIntensity: 1.5, roughness: 0.5 }),
      flagA: std({ color: 0xf59a7a }),
      flagB: std({ color: 0x7fa6e0 }),
    };
    return this.mats;
  }

  // ---------------------------------------------------------------- runtime

  get carrierCount() { return this.count; }
  get towersCount() { return this.towers.length; }

  /** Loop arc length of carrier k at the current phase. */
  carrierS(k: number) { return this.sAtTime(this.phase + (k * this.loopTime) / this.count); }

  private sAtTime(t: number) {
    t = ((t % this.loopTime) + this.loopTime) % this.loopTime;
    const tau = this.tau;
    const lastT = tau[tau.length - 1];
    if (t >= lastT) {
      const lastS = this.loop[this.loop.length - 1].s;
      return lastS + (t - lastT) * this.lowSpeed;
    }
    let lo = 0, hi = tau.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (tau[m] <= t) lo = m; else hi = m; }
    const f = (t - tau[lo]) / (tau[hi] - tau[lo] || 1);
    return this.loop[lo].s + (this.loop[hi].s - this.loop[lo].s) * f;
  }

  /** Travel time (phase units) of loop position s. */
  timeAtS(s: number) {
    const L = this.loop;
    if (s >= L[L.length - 1].s) return this.tau[this.tau.length - 1] + (s - L[L.length - 1].s) / this.lowSpeed;
    let lo = 0, hi = L.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m].s <= s) lo = m; else hi = m; }
    const f = (s - L[lo].s) / (L[hi].s - L[lo].s || 1);
    return this.tau[lo] + (this.tau[hi] - this.tau[lo]) * f;
  }

  /** Index of the carrier that will reach loop position s soonest, and the wait in seconds. */
  nextCarrierAt(s: number) {
    const target = this.timeAtS(s);
    let best = 0, bestWait = Infinity;
    for (let k = 0; k < this.count; k++) {
      const tk = this.phase + (k * this.loopTime) / this.count;
      let wait = (target - tk) % this.loopTime;
      if (wait < 0) wait += this.loopTime;
      if (wait < bestWait) { bestWait = wait; best = k; }
    }
    return { index: best, wait: bestWait };
  }

  /** Position on the rope at loop arc length s (+ unit tangent). */
  sample(s: number, out: THREE.Vector3, tangent?: THREE.Vector3) {
    const L = this.loop;
    s = ((s % this.loopLen) + this.loopLen) % this.loopLen;
    let a: LoopSample, b: LoopSample, f: number;
    if (s >= L[L.length - 1].s) {
      a = L[L.length - 1]; b = L[0];
      f = (s - a.s) / (this.loopLen - a.s || 1);
    } else {
      let lo = 0, hi = L.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m].s <= s) lo = m; else hi = m; }
      a = L[lo]; b = L[hi];
      f = (s - a.s) / (b.s - a.s || 1);
    }
    out.set(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f);
    if (tangent) tangent.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize();
    return out;
  }

  /** World transform of carrier k (grip position, yaw along travel, gentle swing). */
  carrierMatrix(k: number, out: THREE.Matrix4, time = performance.now() / 1000) {
    const s = this.carrierS(k);
    const p = this.sample(s, tmpV, tan);
    const yaw = Math.atan2(tan.x, tan.z);
    const v = this.speedAt(s);
    const sw = this.swing[k] ?? 0;
    const amp = this.spec.kind === 'tbar' ? 0.02 : (0.012 + 0.01 * (v / this.spec.speed));
    tmpE.set(Math.sin(time * 0.9 + sw) * amp, yaw, Math.sin(time * 0.7 + sw * 1.7) * amp * 0.6);
    tmpQ.setFromEuler(tmpE);
    return out.compose(p, tmpQ, ONE);
  }

  /** Forward speed of carrier k in m/s (for HUD). */
  carrierSpeed(k: number) { return this.speedAt(this.carrierS(k)); }

  update(dt: number) { this.advance(dt); this.redraw(); }

  /** Move the rope on (cheap; every frame for every lift). */
  advance(dt: number) {
    this.phase += dt;
    const spin = (this.spec.speed / Math.max(0.5, this.gauge / 2)) * dt;
    for (const w of this.wheels) w.rotation.y += spin;
  }

  /** Write carrier transforms for the current phase. */
  redraw() {
    if (!this.mesh) return;
    const time = performance.now() / 1000;
    for (let k = 0; k < this.count; k++) {
      this.carrierMatrix(k, tmpM, time);
      this.mesh.setMatrixAt(k, tmpM);
      this.glassMesh?.setMatrixAt(k, tmpM);
      this.labelMesh?.setMatrixAt(k, tmpM);
      if (this.barMesh) {
        if (k === this.riddenCarrier) this.barMesh.setMatrixAt(k, ZERO);
        else this.barMesh.setMatrixAt(k, tmpM2.copy(tmpM).multiply(BAR_UP_M));
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    for (const m of [this.glassMesh, this.labelMesh, this.barMesh]) if (m) m.instanceMatrix.needsUpdate = true;
  }

  /** Is (x,z) within r metres of the lift line? Used to keep trees off the lift line. */
  nearLine(x: number, z: number, r: number) {
    const ax = this.bottom.x, az = this.bottom.z, bx = this.top.x, bz = this.top.z;
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
    return Math.hypot(x - (ax + dx * t), z - (az + dz * t)) < r + this.gauge / 2;
  }

  dispose() {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      for (const mt of mats) { (mt as any).map?.dispose?.(); mt.dispose(); }
    });
  }
}

const tan = new THREE.Vector3();
