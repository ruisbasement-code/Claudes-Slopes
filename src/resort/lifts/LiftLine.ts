import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { TerrainQuery, ObstacleQuery } from '../../world/WorldAPI';
import { carrierFor, towerGeometry, type CarrierInfo } from './carrierGeometry';
import { makeSignTexture } from '../textures';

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
  private count = 0;
  /** Phase in seconds; carriers sit at phase + k * loopTime / count. */
  phase = Math.random() * 1000;
  private gauge: number;
  private cableH: number;
  private lowSpeed: number;
  private terminalLen = 14;
  private upEndS = 0;
  private downStartS = 0;
  private downEndS = 0;
  private bExitS = 0;
  private tExitS = 0;
  private towers: { x: number; z: number; ground: number; top: number }[] = [];
  private swing = new Float32Array(0);

  constructor(spec: LiftSpec, private terrain: TerrainQuery, obstacles: ObstacleQuery) {
    this.spec = spec;
    this.carrier = carrierFor({ kind: spec.kind === 'tram' ? 'gondola' : spec.kind, seats: spec.kind === 'tram' ? 30 : spec.seats, color: spec.color } as any);
    const gondola = spec.kind === 'gondola' || spec.kind === 'tram';
    this.gauge = spec.kind === 'tbar' ? 3 : gondola ? (spec.seats > 12 ? 11 : 6.5) : 5 + spec.seats * 0.2;
    this.cableH = spec.kind === 'tbar' ? 5.2 : this.carrier.drop + 1.8;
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
    const topHeading = Math.atan2(-dirN.x, -dirN.y);
    this.stops.push({
      s: loadUpS, dir: 'up',
      wait: exitAt(b0, dir0, -TL * 0.6, half),
      exit: exitAt(bN, dirN, TL + 10, half + 3),
      exitHeading: topHeading,
    });
    if (this.spec.kind === 'gondola' || this.spec.kind === 'tram') {
      this.stops.push({
        s: this.loop[downStart + 2].s, dir: 'down',
        wait: exitAt(bN, dirN, TL * 0.6, -half),
        exit: exitAt(b0, dir0, -TL - 10, -half - 3),
        exitHeading: upHeading + Math.PI,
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
      const g = towerGeometry(t.top - t.ground + 1.5, this.gauge, gondola);
      g.rotateY(yaw);
      g.translate(t.x, t.ground - 1.5, t.z);
      towerParts.push(g);
      obstacles.add({ kind: 'pylon', x: t.x, y: t.ground, z: t.z, radius: gondola ? 1.0 : 0.7, height: t.top - t.ground });
    }
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.45 });
    if (towerParts.length) {
      const tm = new THREE.Mesh(mergeGeometries(towerParts)!, mat);
      tm.castShadow = true; tm.receiveShadow = true;
      this.group.add(tm);
    }
    // Terminals
    this.group.add(this.terminal(this.bottom, this.upDir, true, obstacles));
    const dirN = new THREE.Vector2(center[center.length - 1].x - center[center.length - 2].x, center[center.length - 1].z - center[center.length - 2].z).normalize();
    this.group.add(this.terminal(this.top, dirN, false, obstacles));
    // Haul rope
    const pos: number[] = [];
    for (const p of this.loop) pos.push(p.x, p.y + 0.05, p.z);
    pos.push(this.loop[0].x, this.loop[0].y + 0.05, this.loop[0].z);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const rope = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0.85 }));
    rope.frustumCulled = false;
    this.group.add(rope);
    // Carriers
    const interval = gondola ? (this.spec.seats > 12 ? 60 : 11) : this.spec.kind === 'tbar' ? 7 : this.spec.detachable ? 9 : 7;
    this.count = Math.max(2, Math.floor(this.loopTime / interval));
    if (this.spec.kind === 'tbar') this.count = Math.max(2, Math.floor(this.loopLen / 18));
    const cmat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.5 });
    this.mesh = new THREE.InstancedMesh(this.carrier.geometry, cmat, this.count);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.swing = new Float32Array(this.count).map(() => Math.random() * Math.PI * 2);
    this.group.add(this.mesh);
    this.update(0);
  }

  private terminal(at: THREE.Vector3, dir: THREE.Vector2, isBottom: boolean, obstacles: ObstacleQuery) {
    const g = new THREE.Group();
    const yaw = Math.atan2(dir.x, dir.y);
    g.position.copy(at);
    g.rotation.y = yaw;
    const gondola = this.spec.kind === 'gondola' || this.spec.kind === 'tram';
    const TL = this.terminalLen;
    const W = this.gauge + 3.2;
    const off = isBottom ? -TL * 0.55 : TL * 0.55;
    const concrete = new THREE.MeshStandardMaterial({ color: 0x9c9c96, roughness: 0.9 });
    const accent = new THREE.MeshStandardMaterial({ color: this.spec.color, roughness: 0.45, metalness: 0.3 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x6f767d, roughness: 0.4, metalness: 0.7 });
    const add = (m: THREE.Mesh) => { m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    // foundation reaching into the slope
    add(new THREE.Mesh(new THREE.BoxGeometry(W + 2, 6, TL * 1.6), concrete)).position.set(0, -2.6, off);
    // columns
    for (const sx of [-1, 1]) for (const sz of [-0.3, 0.3])
      add(new THREE.Mesh(new THREE.BoxGeometry(0.6, this.cableH, 0.6), steel)).position.set(sx * (W / 2 - 0.4), this.cableH / 2, off + sz * TL);
    if (this.spec.detachable || gondola) {
      // terminal housing
      const house = add(new THREE.Mesh(new THREE.BoxGeometry(W, 2.4, TL * 1.5), accent));
      house.position.set(0, this.cableH + 1.5, off);
      const cap = add(new THREE.Mesh(new THREE.CylinderGeometry(W / 2, W / 2, 2.4, 24, 1, false, 0, Math.PI), accent));
      cap.position.set(0, this.cableH + 1.5, off + (isBottom ? -1 : 1) * TL * 0.75);
      cap.rotation.y = isBottom ? Math.PI / 2 : -Math.PI / 2;
      // roof canopy over the loading area
      const roof = add(new THREE.Mesh(new THREE.BoxGeometry(W + 3, 0.3, TL * 1.9), new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.8 })));
      roof.position.set(0, this.cableH + 3.0, off);
      if (gondola) {
        // walls of a gondola barn with big windows
        const glass = new THREE.MeshStandardMaterial({ color: 0x223344, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.6 });
        for (const sx of [-1, 1]) add(new THREE.Mesh(new THREE.BoxGeometry(0.2, this.cableH + 2.8, TL * 1.8), glass)).position.set(sx * (W / 2 + 1.4), (this.cableH + 2.8) / 2, off);
      }
    } else {
      const wheel = add(new THREE.Mesh(new THREE.TorusGeometry(this.gauge / 2, 0.18, 8, 32), steel));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(0, this.cableH, isBottom ? -TL : TL);
      add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 2.2), accent)).position.set(0, this.cableH + 0.9, isBottom ? -TL : TL);
    }
    // loading / unloading platform
    const deck = add(new THREE.Mesh(new THREE.BoxGeometry(W + 1, 0.35, TL * 1.4), new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.95 })));
    deck.position.set(0, 0.05, off);
    if (!isBottom && !gondola) {
      // unload ramp sloping away
      const ramp = add(new THREE.Mesh(new THREE.BoxGeometry(W + 1, 0.35, 10), deck.material as THREE.Material));
      ramp.position.set(0, -0.6, TL + 5);
      ramp.rotation.x = 0.12;
    }
    // name sign
    const tex = makeSignTexture(this.spec.name, this.spec.color);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    sign.position.set(0, this.cableH + 4.4, off + (isBottom ? -TL * 0.95 : TL * 0.95));
    sign.rotation.y = isBottom ? Math.PI : 0;
    g.add(sign);
    // collider (one per side so you can still ski through the middle)
    const wx = Math.cos(yaw), wz = -Math.sin(yaw);
    for (const sx of [-1, 1]) {
      const fwd = off;
      obstacles.add({ kind: 'building', x: at.x + wx * sx * (W / 2) + dir.x * fwd, y: at.y, z: at.z + wz * sx * (W / 2) + dir.y * fwd, radius: 1.6, height: this.cableH + 3 });
    }
    return g;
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

  update(dt: number) {
    this.phase += dt;
    if (!this.mesh) return;
    const time = performance.now() / 1000;
    for (let k = 0; k < this.count; k++) {
      this.carrierMatrix(k, tmpM, time);
      this.mesh.setMatrixAt(k, tmpM);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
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
