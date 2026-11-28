import * as THREE from 'three';
import type { RunDef } from '../core/types';
import { createTrackMaterial } from './TrackMaterial';
import type { World } from './World';

/**
 * Tracks left by "other skiers" earlier in the day: on every run a few
 * imaginary riders carve S-turns (two narrow lines), skid their turns (lines
 * that smear wide at each turn) or ride a snowboard (one wider line), and
 * freeriders leave fall-line tracks through the powder all over the mountain
 * (most of them dropping in near lift tops). The
 * paths are generated once per location; meshes are built lazily in 128 m
 * cells around the camera so the cost stays small.
 */

const CELL = 128;
const MAX_BUILDS = 8;      // cells built per update tick (spreads the cost)
const STEP = 2;            // metres between samples along a track
const NEAR = 560;          // build cells within this distance of the camera
const FAR = 760;           // drop cells beyond this
const STRIDE = 7;          // x, z, dirX, dirZ, skid, depth, board

type Style = 'carver' | 'skidder' | 'board';

function mulberry32(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hashStr(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

/** Centre line resampled every STEP metres with a smooth (Catmull-Rom) curve. */
function resample(path: Array<[number, number]>): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  if (path.length < 2) return out;
  const P = (i: number) => path[Math.max(0, Math.min(path.length - 1, i))];
  for (let i = 0; i < path.length - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const n = Math.max(1, Math.ceil(len / STEP));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(path[path.length - 1]);
  return out;
}

export class SkierTracks {
  private tracks: Float32Array[] = [];
  private cells = new Map<string, Array<[number, number]>>();   // key -> [track, sample]
  private built = new Map<string, THREE.Mesh>();
  private mat = createTrackMaterial({ life: 1, far: 520, widen: true });
  private group = new THREE.Group();
  private timer = 0;

  constructor(private world: World) {
    this.group.name = 'skier-tracks';
  }

  /** Generate the paths for the current location. Call after terrain + runs are ready. */
  build() {
    this.clear();
    this.world.groups.props.add(this.group);
    for (const run of this.world.location.runs) this.addRun(run);
    this.addFreeride();
    for (let t = 0; t < this.tracks.length; t++) {
      const a = this.tracks[t];
      for (let i = 0; i + STRIDE < a.length; i += STRIDE) {
        const k = `${Math.floor(a[i] / CELL)},${Math.floor(a[i + 1] / CELL)}`;
        let c = this.cells.get(k);
        if (!c) this.cells.set(k, (c = []));
        c.push([t, i]);
      }
    }
  }

  private clear() {
    for (const m of this.built.values()) { m.geometry.dispose(); m.removeFromParent(); }
    this.built.clear(); this.cells.clear(); this.tracks = [];
  }

  private addRun(run: RunDef) {
    const line = resample(run.path);
    if (line.length < 10) return;
    const rand = mulberry32(hashStr(run.id));
    const len = line.length * STEP;
    const riders = Math.max(3, Math.min(9, Math.round(len / 350) + 3));
    const depth0 = run.groomed === false ? 0.9 : 0.75;
    for (let r = 0; r < riders; r++) this.addRider(line, run.width, depth0, rand, true);
  }

  /**
   * Off-piste lines: riders who dropped in from ridges and lift tops and
   * followed the fall line down through the powder, so the whole mountain
   * looks skied, not just the named runs.
   */
  private addFreeride() {
    const T = this.world.terrain, loc = this.world.location;
    const rand = mulberry32(hashStr(loc.id + ':freeride'));
    const half = T.size / 2 - 60;
    // Start points: around lift tops (where people really drop in) and scattered.
    const starts: Array<[number, number]> = [];
    for (const l of loc.lifts) {
      const [tx, tz] = l.path[l.path.length - 1];
      for (let i = 0; i < 24; i++) {
        const a = rand() * Math.PI * 2, r = 30 + rand() * 500;
        starts.push([tx + Math.cos(a) * r, tz + Math.sin(a) * r]);
      }
    }
    for (const s of loc.spawns) for (let i = 0; i < 8; i++) {
      const a = rand() * Math.PI * 2, r = 20 + rand() * 300;
      starts.push([s.x + Math.cos(a) * r, s.z + Math.sin(a) * r]);
    }
    for (let i = 0; i < 600; i++) starts.push([(rand() * 2 - 1) * half, (rand() * 2 - 1) * half]);

    const n = new THREE.Vector3();
    for (const [sx, sz] of starts) {
      if (!T.inBounds(sx, sz, 80)) continue;
      const surf = T.surfaceAt(sx, sz);
      if (surf === 'rock' || surf === 'ice') continue;
      // Walk down the fall line, smoothing the direction so the line flows.
      let line: Array<[number, number]> = [];
      let x = sx, z = sz, dx = 0, dz = 0;
      const maxSteps = Math.floor((250 + rand() * 650) / STEP);
      for (let k = 0; k < maxSteps; k++) {
        // Fall line of the smooth mountain (ignores moguls and bumps).
        const e = 3;
        n.set(T.smoothHeightAt(x - e, z) - T.smoothHeightAt(x + e, z), 2 * e, T.smoothHeightAt(x, z - e) - T.smoothHeightAt(x, z + e)).normalize();
        const flat = Math.hypot(n.x, n.z);
        const slope = Math.asin(Math.min(1, flat)) * 57.3;
        // Lift tops and ridges are flat: let riders skate a few metres before the drop.
        if ((slope < 6 && k > 20) || slope > 50 || !T.inBounds(x, z, 60)) break;
        if (flat < 1e-4) break;
        const gx = n.x / flat, gz = n.z / flat;
        dx = dx * 0.93 + gx * 0.07; dz = dz * 0.93 + gz * 0.07;
        if (k === 0) { dx = gx; dz = gz; }
        const dl = Math.hypot(dx, dz) || 1;
        x += (dx / dl) * STEP; z += (dz / dl) * STEP;
        line.push([x, z]);
      }
      if (line.length < 30) continue;
      // Smooth the centre line so the riders' turns flow instead of zigzagging.
      for (let pass = 0; pass < 3; pass++) {
        line = line.map((p, i) => {
          if (i === 0 || i === line.length - 1) return p;
          const a = line[i - 1], b = line[i + 1];
          return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4];
        });
      }
      this.addRider(line, 6 + rand() * 10, 0.95, rand, false);
    }
  }

  /** One rider down a centre line (already sampled every STEP m). */
  private addRider(line: Array<[number, number]>, half: number, depth0: number, rand: () => number, partial: boolean) {
    const u = rand();
    const style: Style = u < 0.42 ? 'carver' : u < 0.82 ? 'skidder' : 'board';
    const i0 = partial ? Math.floor(rand() * line.length * 0.35) : 0;
    const i1 = partial ? Math.floor(line.length * (0.6 + rand() * 0.4)) : line.length;
    const lambda = style === 'skidder' ? 14 + rand() * 12 : 20 + rand() * 22;
    const centre = (rand() - 0.5) * half * 0.6;
    // Keep turns round: a wide swing on a short wavelength makes sharp zigzags,
    // and a swing past the run edge gets clamped into a corner.
    const amp = Math.min(half * (0.25 + rand() * 0.45), lambda * 0.22, half * 0.88 - Math.abs(centre));
    const phase = rand() * Math.PI * 2;
    const out: number[] = [];
    let px = NaN, pz = NaN;
    for (let i = i0; i < i1; i++) {
      const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
      let tx = b[0] - a[0], tz = b[1] - a[1];
      const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
      const s = i * STEP;
      const w = Math.sin((s / lambda) * Math.PI * 2 + phase);
      const off = Math.max(-half * 0.9, Math.min(half * 0.9, centre + amp * w));
      const x = line[i][0] - tz * off, z = line[i][1] + tx * off;
      // Skidders smear the end of each turn (where the offset peaks).
      const skid = style === 'skidder' ? Math.pow(Math.abs(w), 6) * 0.85 : 0;
      // Fade in/out at the ends so tracks don't start abruptly.
      const edge = Math.min(1, (i - i0) / 6, (i1 - i) / 6);
      if (!Number.isNaN(px)) {
        let dx = x - px, dz = z - pz;
        const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
        out.push(x, z, dx, dz, skid, depth0 * edge * (0.8 + rand() * 0.2), style === 'board' ? 1 : 0);
      }
      px = x; pz = z;
    }
    if (out.length > STRIDE * 4) this.tracks.push(new Float32Array(out));
  }

  private buildCell(key: string): THREE.Mesh | null {
    const list = this.cells.get(key);
    if (!list) return null;
    const T = this.world.terrain;
    const pos: number[] = [], across: number[] = [], side: number[] = [], depth: number[] = [], skid: number[] = [], idx: number[] = [];
    const quad = (ax: number, az: number, bx: number, bz: number, ra: [number, number], rb: [number, number], wa: number, wb: number, da: number, db: number, ka: number, kb: number) => {
      const v = pos.length / 3;
      const pts: Array<[number, number]> = [
        [ax - ra[0] * wa, az - ra[1] * wa], [ax + ra[0] * wa, az + ra[1] * wa],
        [bx - rb[0] * wb, bz - rb[1] * wb], [bx + rb[0] * wb, bz + rb[1] * wb],
      ];
      for (const [x, z] of pts) pos.push(x, T.heightAt(x, z) + 0.03, z);
      side.push(0, 1, 0, 1);
      across.push(-ra[0], wa, -ra[1], ra[0], wa, ra[1], -rb[0], wb, -rb[1], rb[0], wb, rb[1]);
      depth.push(da, da, db, db);
      skid.push(ka, ka, kb, kb);
      idx.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
    };
    for (const [t, i] of list) {
      const a = this.tracks[t];
      const j = i + STRIDE;
      if (j + STRIDE > a.length) continue;
      const ax = a[i], az = a[i + 1], bx = a[j], bz = a[j + 1];
      const ra: [number, number] = [-a[i + 3], a[i + 2]], rb: [number, number] = [-a[j + 3], a[j + 2]];
      const ka = a[i + 4], kb = a[j + 4], da = a[i + 5] * (1 - 0.35 * ka), db = a[j + 5] * (1 - 0.35 * kb);
      if (a[i + 6] > 0.5) {
        quad(ax, az, bx, bz, ra, rb, 0.15 + ka * 0.45, 0.15 + kb * 0.45, da, db, ka, kb);
      } else {
        const wa = (0.1 + ka * 0.85) / 2, wb = (0.1 + kb * 0.85) / 2;
        for (const o of [-0.12, 0.12]) {
          quad(ax + ra[0] * o, az + ra[1] * o, bx + rb[0] * o, bz + rb[1] * o, ra, rb, wa, wb, da, db, ka, kb);
        }
      }
    }
    if (!pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
    g.setAttribute('aAcross', new THREE.Float32BufferAttribute(across, 3));
    g.setAttribute('aDepth', new THREE.Float32BufferAttribute(depth, 1));
    g.setAttribute('aSkid', new THREE.Float32BufferAttribute(skid, 1));
    // Never fades: born far in the future.
    g.setAttribute('aBorn', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3).fill(1e9), 1));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.mat);
    m.renderOrder = 1;
    return m;
  }

  update(dt: number, camera: THREE.PerspectiveCamera, viewHeight: number) {
    if (!this.cells.size) return;
    // World size of one pixel at 1 m, for widening far tracks.
    this.mat.uniforms.uPix.value = (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) / Math.max(1, viewHeight);
    const cam = camera.position;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.4;
    const cx = Math.floor(cam.x / CELL), cz = Math.floor(cam.z / CELL);
    const r = Math.ceil(NEAR / CELL);
    let builds = 0;
    for (let dz = -r; dz <= r && builds < MAX_BUILDS; dz++) for (let dx = -r; dx <= r && builds < MAX_BUILDS; dx++) {
      const k = `${cx + dx},${cz + dz}`;
      if (this.built.has(k) || !this.cells.has(k)) continue;
      const mx = (cx + dx + 0.5) * CELL - cam.x, mz = (cz + dz + 0.5) * CELL - cam.z;
      if (Math.hypot(mx, mz) > NEAR) continue;
      const m = this.buildCell(k);
      if (m) { this.built.set(k, m); this.group.add(m); builds++; }
    }
    for (const [k, m] of this.built) {
      const [x, z] = k.split(',').map(Number);
      if (Math.hypot((x + 0.5) * CELL - cam.x, (z + 0.5) * CELL - cam.z) > FAR) {
        m.geometry.dispose(); m.removeFromParent(); this.built.delete(k);
      }
    }
  }
}
