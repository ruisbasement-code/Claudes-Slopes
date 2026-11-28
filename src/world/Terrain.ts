import * as THREE from 'three';
import type { Difficulty, RunDef, SurfaceType } from '../core/types';
import type { LocationDef, TerrainQuery } from './WorldAPI';
import { fbm, noise2, ridged } from './noise';

/**
 * Heightfield terrain. `data` is a res x res grid covering [-size/2, size/2]
 * on X and Z. Heights are absolute metres. A little procedural micro detail is
 * layered on top so close-up snow is not perfectly smooth; the mesh and the
 * physics query use the same function, so they agree.
 */
export class Terrain implements TerrainQuery {
  readonly size: number;
  readonly res: number;
  readonly data: Float32Array;
  readonly minHeight: number;
  readonly maxHeight: number;
  private half: number;
  private cell: number;
  private runs: RunDef[] = [];
  private runGrid = new Map<number, Array<{ run: RunDef; i: number }>>();
  private runCell = 64;
  private snowLine: number;
  detail = 1;
  private pads: Array<TerrainPad & { y: number; ux: number; uz: number; r2: number }> = [];
  /** Areas kept free of bumps/moguls/drops (village streets, lodges, lift ends, spawns). */
  private quiet = new Map<number, Array<{ ax: number; az: number; bx: number; bz: number; r: number }>>();
  private quietCell = 64;
  /** Per-node cache of the feature layer (lattice index -> metres). */
  private featCache = new Map<number, number>();
  private treeLine: number;

  constructor(size: number, res: number, data: Float32Array, loc: LocationDef) {
    this.size = size;
    this.res = res;
    this.data = data;
    this.half = size / 2;
    this.cell = size / (res - 1);
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < data.length; i++) { const v = data[i]; if (v < mn) mn = v; if (v > mx) mx = v; }
    this.minHeight = mn;
    this.maxHeight = mx;
    this.snowLine = loc.snowLine;
    this.treeLine = loc.treeLine;
    this.setRuns(loc.runs);
  }

  /** Raw bilinear sample of the grid (no micro detail). */
  baseHeight(x: number, z: number): number {
    const r = this.res;
    let gx = (x + this.half) / this.cell, gz = (z + this.half) / this.cell;
    gx = Math.min(Math.max(gx, 0), r - 1.0001);
    gz = Math.min(Math.max(gz, 0), r - 1.0001);
    const ix = gx | 0, iz = gz | 0, fx = gx - ix, fz = gz - iz;
    const d = this.data, i = iz * r + ix;
    const a = d[i], b = d[i + 1], c = d[i + r], e = d[i + r + 1];
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + e) * fx * fz;
  }

  /**
   * Flatten oriented rectangles (lift stations, building plots) to the ground
   * height at their centre, blending smoothly back to the natural slope over
   * `blend` metres. Writes into the DEM grid too, so baked normals, props and
   * the coarse LODs agree. Call before the terrain mesh is built.
   */
  addPads(pads: TerrainPad[]) {
    const r = this.res, c = this.cell;
    for (const p of pads) {
      const l = Math.hypot(p.dirX, p.dirZ) || 1;
      const pad = { ...p, y: p.y ?? this.baseHeight(p.x, p.z), ux: p.dirX / l, uz: p.dirZ / l, r2: (Math.hypot(p.halfLength, p.halfWidth) + p.blend) ** 2 };
      const R = Math.sqrt(pad.r2);
      const i0 = Math.max(0, Math.floor((p.x - R + this.half) / c)), i1 = Math.min(r - 1, Math.ceil((p.x + R + this.half) / c));
      const j0 = Math.max(0, Math.floor((p.z - R + this.half) / c)), j1 = Math.min(r - 1, Math.ceil((p.z + R + this.half) / c));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const w = padWeight(pad, i * c - this.half, j * c - this.half);
        if (w > 0) this.data[j * r + i] += (pad.y - this.data[j * r + i]) * w;
      }
      this.pads.push(pad);
    }
  }

  heightAt(x: number, z: number): number {
    return this.padded(x, z, this.rawHeightAt(x, z) + this.featuresAt(x, z));
  }

  /**
   * Height without the small terrain features (moguls, bumps, drops). Used for
   * the coarse far-away LODs, where those features would alias, and for cheap
   * fall-line queries.
   */
  smoothHeightAt(x: number, z: number): number {
    return this.padded(x, z, this.rawHeightAt(x, z));
  }

  private padded(x: number, z: number, h: number): number {
    for (let k = 0; k < this.pads.length; k++) {
      const p = this.pads[k];
      const dx = x - p.x, dz = z - p.z;
      if (dx * dx + dz * dz > p.r2) continue;
      const w = padWeight(p, x, z);
      if (w > 0) h += (p.y - h) * w;
    }
    return h;
  }

  private rawHeightAt(x: number, z: number): number {
    let h = this.baseHeight(x, z);
    if (this.detail > 0) {
      // Soft rolls + small bumps. Smoothed out on groomed runs.
      const groom = this.groomFactor(x, z);
      const m = (1 - 0.8 * groom) * this.detail;
      // Smallest feature ~25 m so the 2 m LOD-0 mesh reproduces it within ~2 cm.
      h += (fbm(x * 0.012, z * 0.012, 2, 7) * 2.2 + noise2(x * 0.04, z * 0.04, 3) * 0.4) * m;
      // Crags: on steep ground, ridged noise sharpens the smooth DEM into rock ribs and gullies.
      const s = this.coarseSlope(x, z);
      if (s > 0.6) {
        const k = Math.min(1, (s - 0.6) / 0.6) * (1 - groom);
        const r = ridged(x * 0.03, z * 0.03, 2, 5);
        h += (r * r - 0.4) * 5 * k;
      }
    }
    return h;
  }

  // ---- small terrain features ----------------------------------------------
  //
  // Mogul fields, rollers, small bumps, wind lips and little drops. Evaluated on
  // the same 2 m lattice as the LOD-0 terrain mesh and bilinearly interpolated,
  // so what you see is exactly what the skis ride on. Groomed runs keep only
  // gentle rollers; moguls grow on ungroomed runs, run edges and off-piste.

  /** Keep features out of these capsules (segment a-b, radius r). */
  addQuietZone(ax: number, az: number, bx: number, bz: number, r: number) {
    const c = this.quietCell, z = { ax, az, bx, bz, r };
    const x0 = Math.floor((Math.min(ax, bx) - r) / c), x1 = Math.floor((Math.max(ax, bx) + r) / c);
    const z0 = Math.floor((Math.min(az, bz) - r) / c), z1 = Math.floor((Math.max(az, bz) + r) / c);
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) {
      const k = key(i, j);
      let a = this.quiet.get(k);
      if (!a) this.quiet.set(k, (a = []));
      a.push(z);
    }
    this.featCache.clear();
  }

  /** 1 inside a quiet zone, fading to 0 over 15 m outside it. */
  private quietness(x: number, z: number): number {
    const a = this.quiet.get(key(Math.floor(x / this.quietCell), Math.floor(z / this.quietCell)));
    if (!a) return 0;
    let q = 0;
    for (const o of a) {
      const d = segDist(x, z, o.ax, o.az, o.bx, o.bz) - o.r;
      if (d < 15) q = Math.max(q, d <= 0 ? 1 : 1 - d / 15);
    }
    return q;
  }

  private featuresAt(x: number, z: number): number {
    if (this.detail <= 0) return 0;
    const L = FEATURE_STEP;
    const gx = (x + this.half) / L, gz = (z + this.half) / L;
    const ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
    const a = this.featureNode(ix, iz);
    if (fx < 1e-6 && fz < 1e-6) return a; // mesh vertices sit exactly on nodes
    const b = this.featureNode(ix + 1, iz), c = this.featureNode(ix, iz + 1), d = this.featureNode(ix + 1, iz + 1);
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
  }

  private featureNode(ix: number, iz: number): number {
    const k = ix * 65536 + iz;
    const hit = this.featCache.get(k);
    if (hit !== undefined) return hit;
    if (this.featCache.size > 400000) this.featCache.clear();
    const v = this.computeFeature(ix * FEATURE_STEP - this.half, iz * FEATURE_STEP - this.half);
    this.featCache.set(k, v);
    return v;
  }

  private computeFeature(x: number, z: number): number {
    const quiet = this.quietness(x, z);
    if (quiet >= 1) return 0;
    const ri = this.runInfo(x, z);
    const d = ri ? ri.d : 9;
    const groomed = !!ri && ri.run.groomed !== false;
    // g: 1 on groomed corduroy, 0 at/after the edge. off: 0 on any run, 1 well clear of it.
    const g = groomed ? 1 - THREE.MathUtils.smoothstep(d, 0.6, 1) : 0;
    const off = THREE.MathUtils.smoothstep(d, 1.0, 1.5);
    const s = this.coarseSlope(x, z);
    let h = 0;
    // Rollers: long gentle swells, softened on groomed runs.
    h += noise2(x * 0.022, z * 0.022, 41) * 0.8 * (1 - 0.5 * g);
    // Small bumps everywhere off the groomed corduroy.
    h += noise2(x * 0.085, z * 0.085, 43) * 0.32 * (1 - 0.85 * g);

    // Mogul fields: patches off-piste, whole ungroomed runs, edges of groomed blacks.
    const wild = THREE.MathUtils.smoothstep(noise2(x * 0.005, z * 0.005, 47), 0.05, 0.35);
    let mm = wild * off;
    if (ri) {
      const r = ri.run, inside = 1 - off;
      if (r.groomed === false) mm = Math.max(mm, 0.95 * inside);
      else if (r.difficulty === 'black' || r.difficulty === 'double-black') mm = Math.max(mm, 0.85 * THREE.MathUtils.smoothstep(d, 0.55, 0.85) * inside);
    }
    mm *= (1 - g) * THREE.MathUtils.smoothstep(s, 0.2, 0.34) * (1 - THREE.MathUtils.smoothstep(s, 0.95, 1.2));
    if (mm > 0.01) {
      // Bumps on a warped, slightly irregular lattice so the field looks skied-in
      // rather than machine-made; each bump gets its own size.
      const wx = x + noise2(x * 0.06, z * 0.06, 49) * 2.2, wz = z + noise2(x * 0.06, z * 0.06, 50) * 2.2;
      const ca = 0.83, sa = 0.56;
      const u = (wx * ca - wz * sa) * 0.85, v = (wx * sa + wz * ca) * 0.95 + u * 0.15;
      const m = (0.5 + 0.5 * Math.sin(u)) * (0.5 + 0.5 * Math.sin(v));
      const size = 0.75 + 0.5 * (noise2(Math.floor(u / 6.283) * 1.7, Math.floor(v / 6.283) * 1.3, 51) * 0.5 + 0.5);
      h += (m - 0.25) * 1.6 * mm * size;
    }

    // Wind lips and little drops off-piste: a sawtooth on a noise field gives
    // gentle ramps that end in a ~1.2 m step (a lip one way, a drop the other).
    // Zero-mean and faded in from run edges so nothing steps at a boundary.
    const dm = off * THREE.MathUtils.smoothstep(noise2(x * 0.004, z * 0.004, 53), 0.1, 0.4)
      * THREE.MathUtils.smoothstep(s, 0.25, 0.4) * (1 - THREE.MathUtils.smoothstep(s, 0.8, 1.0));
    if (dm > 0.01) {
      const q = (noise2(x * 0.011, z * 0.011, 59) * 0.5 + 0.5) * 7;
      const f = q - Math.floor(q);
      h += (THREE.MathUtils.smoothstep(f, 0.84, 1) - f + 0.42) * 1.3 * dm;
    }
    return h * (1 - quiet);
  }

  /**
   * 0..1 how icy the snow is here: scraped patches on the steeper parts of
   * groomed runs, wind-polished patches off-piste above the trees, and blue
   * ice on steep high faces. Above 0.5 the surface counts as 'ice'.
   */
  iceAt(x: number, z: number): number {
    const s = this.coarseSlope(x, z);
    const nr = this.nearestRun(x, z);
    let ice = 0;
    if (nr && nr.run.groomed !== false) {
      ice = THREE.MathUtils.smoothstep(noise2(x * 0.016, z * 0.016, 61), 0.3, 0.5) * THREE.MathUtils.smoothstep(s, 0.22, 0.38);
    } else if (!nr) {
      const h = this.baseHeight(x, z);
      ice = THREE.MathUtils.smoothstep(noise2(x * 0.009, z * 0.009, 67), 0.35, 0.55)
        * THREE.MathUtils.smoothstep(s, 0.3, 0.5) * THREE.MathUtils.smoothstep(h, this.treeLine - 100, this.treeLine + 150);
      const steepHigh = THREE.MathUtils.smoothstep(this.terrainSlopeAt(x, z), 34, 40) * THREE.MathUtils.smoothstep(h, this.snowLine + 500, this.snowLine + 700);
      ice = Math.max(ice, steepHigh);
    }
    return ice * (1 - this.quietness(x, z));
  }

  normalAt(x: number, z: number, out = new THREE.Vector3()): THREE.Vector3 {
    const e = 1.0;
    const hl = this.heightAt(x - e, z), hr = this.heightAt(x + e, z);
    const hd = this.heightAt(x, z - e), hu = this.heightAt(x, z + e);
    return out.set(hl - hr, 2 * e, hd - hu).normalize();
  }

  slopeAt(x: number, z: number): number {
    const n = this.normalAt(x, z, _n);
    return THREE.MathUtils.radToDeg(Math.acos(Math.min(1, n.y)));
  }

  /** Gradient magnitude (rise/run) of the raw grid, bilinearly interpolated from node gradients (continuous). */
  private coarseSlope(x: number, z: number): number {
    const r = this.res, c = this.cell;
    const gx = Math.min(Math.max((x + this.half) / c, 1), r - 3), gz = Math.min(Math.max((z + this.half) / c, 1), r - 3);
    const ix = gx | 0, iz = gz | 0, fx = gx - ix, fz = gz - iz, d = this.data;
    const node = (i: number, j: number) => {
      const k = j * r + i;
      const sx = d[k + 1] - d[k - 1], sz = d[k + r] - d[k - r];
      return Math.sqrt(sx * sx + sz * sz) / (2 * c);
    };
    const a = node(ix, iz), b = node(ix + 1, iz), cc = node(ix, iz + 1), e = node(ix + 1, iz + 1);
    return a + (b - a) * fx + (cc - a) * fz + (a - b - cc + e) * fx * fz;
  }

  /** Slope of the underlying mountain over ~16 m, ignoring small bumps. */
  terrainSlopeAt(x: number, z: number): number {
    const e = 8;
    const dx = this.baseHeight(x + e, z) - this.baseHeight(x - e, z), dz = this.baseHeight(x, z + e) - this.baseHeight(x, z - e);
    return THREE.MathUtils.radToDeg(Math.atan(Math.hypot(dx, dz) / (2 * e)));
  }

  surfaceAt(x: number, z: number): SurfaceType {
    const run = this.runAt(x, z);
    if (run) return this.iceAt(x, z) > 0.5 ? 'ice' : run.groomed === false ? 'packed' : 'groomed';
    const s = this.terrainSlopeAt(x, z);
    if (s > 48) return 'rock';
    if (this.iceAt(x, z) > 0.5) return 'ice';
    return 'powder';
  }

  difficultyAt(x: number, z: number): Difficulty {
    const run = this.runAt(x, z);
    if (run) return run.difficulty;
    return slopeToDifficulty(this.terrainSlopeAt(x, z));
  }

  inBounds(x: number, z: number, margin = 0): boolean {
    const h = this.half - margin;
    return x > -h && x < h && z > -h && z < h;
  }

  raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist = 5000): number | null {
    let step = 2, t = 0;
    let prev = origin.y - this.heightAt(origin.x, origin.z);
    if (prev < 0) return 0;
    while (t < maxDist) {
      const nt = t + step;
      const y = origin.y + dir.y * nt, x = origin.x + dir.x * nt, z = origin.z + dir.z * nt;
      const d = y - this.heightAt(x, z);
      if (d < 0) {
        let lo = t, hi = nt;
        for (let i = 0; i < 12; i++) {
          const m = (lo + hi) / 2;
          const dm = origin.y + dir.y * m - this.heightAt(origin.x + dir.x * m, origin.z + dir.z * m);
          if (dm < 0) hi = m; else lo = m;
        }
        return (lo + hi) / 2;
      }
      prev = d; t = nt;
      step = Math.min(50, Math.max(1, d * 0.5));
    }
    return null;
  }

  // ---- runs ---------------------------------------------------------------
  setRuns(runs: RunDef[]) {
    this.runs = runs;
    this.runGrid.clear();
    for (const run of runs) {
      for (let i = 0; i < run.path.length - 1; i++) {
        const [x0, z0] = run.path[i], [x1, z1] = run.path[i + 1];
        // Index a margin past the edge so features can fade in smoothly (runInfo).
        const pad = run.width * 1.6;
        const cx0 = Math.floor((Math.min(x0, x1) - pad) / this.runCell), cx1 = Math.floor((Math.max(x0, x1) + pad) / this.runCell);
        const cz0 = Math.floor((Math.min(z0, z1) - pad) / this.runCell), cz1 = Math.floor((Math.max(z0, z1) + pad) / this.runCell);
        for (let cz = cz0; cz <= cz1; cz++) for (let cx = cx0; cx <= cx1; cx++) {
          const k = key(cx, cz);
          let arr = this.runGrid.get(k);
          if (!arr) this.runGrid.set(k, (arr = []));
          arr.push({ run, i });
        }
      }
    }
  }

  /** Distance (m) to the nearest run centre line and that run, within its width. */
  private nearestRun(x: number, z: number): { run: RunDef; d: number } | null {
    const arr = this.runGrid.get(key(Math.floor(x / this.runCell), Math.floor(z / this.runCell)));
    if (!arr) return null;
    let best: RunDef | null = null, bd = Infinity;
    for (const { run, i } of arr) {
      const [x0, z0] = run.path[i], [x1, z1] = run.path[i + 1];
      const d = segDist(x, z, x0, z0, x1, z1);
      if (d < run.width && d / run.width < bd) { bd = d / run.width; best = run; }
    }
    return best ? { run: best, d: bd } : null;
  }

  /** Nearest run within 1.5x its half width; d is distance / half width. */
  private runInfo(x: number, z: number): { run: RunDef; d: number } | null {
    const arr = this.runGrid.get(key(Math.floor(x / this.runCell), Math.floor(z / this.runCell)));
    if (!arr) return null;
    let best: RunDef | null = null, bd = Infinity;
    for (const { run, i } of arr) {
      const [x0, z0] = run.path[i], [x1, z1] = run.path[i + 1];
      const d = segDist(x, z, x0, z0, x1, z1) / run.width;
      if (d < 1.5 && d < bd) { bd = d; best = run; }
    }
    return best ? { run: best, d: bd } : null;
  }

  runAt(x: number, z: number): RunDef | null { return this.nearestRun(x, z)?.run ?? null; }

  /** 0..1: how "groomed" this point is (1 at run centre). Used by shading + micro detail. */
  groomFactor(x: number, z: number): number {
    const r = this.nearestRun(x, z);
    if (!r || r.run.groomed === false) return 0;
    return 1 - THREE.MathUtils.smoothstep(r.d, 0.6, 1);
  }

  get allRuns() { return this.runs; }
}

const _n = new THREE.Vector3();
/** Spacing of the feature lattice; matches the LOD-0 mesh (256 m chunks / 128 segments). */
const FEATURE_STEP = 2;
const key = (cx: number, cz: number) => (cx + 32768) * 65536 + (cz + 32768);

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  let t = ((px - ax) * dx + (pz - az) * dz) / l2;
  t = Math.max(0, Math.min(1, t));
  const qx = ax + dx * t - px, qz = az + dz * t - pz;
  return Math.sqrt(qx * qx + qz * qz);
}

export function slopeToDifficulty(deg: number): Difficulty {
  if (deg < 14) return 'green';
  if (deg < 24) return 'blue';
  if (deg < 34) return 'black';
  return 'double-black';
}

/** Fallback procedural heightfield used when no baked DEM exists. */
export function proceduralHeights(loc: LocationDef, res: number): Float32Array {
  const p = loc.procedural ?? { seed: 1, base: 1000, amplitude: 1200, peaks: [] };
  const out = new Float32Array(res * res);
  const half = loc.size / 2, cell = loc.size / (res - 1);
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const x = -half + i * cell, z = -half + j * cell;
    let h = p.base + ridged(x / 3000, z / 3000, 6, p.seed) * p.amplitude * 0.6 + fbm(x / 6000, z / 6000, 4, p.seed + 9) * p.amplitude * 0.4;
    for (const [px, pz, ph] of p.peaks) {
      const d = Math.hypot(x - px, z - pz);
      h += ph * Math.exp(-(d * d) / (2 * 1800 * 1800));
    }
    out[j * res + i] = h;
  }
  return out;
}

/** A flattened, oriented rectangle of terrain (see Terrain.addPads). */
export interface TerrainPad {
  x: number; z: number;
  /** Long axis direction (XZ). */
  dirX: number; dirZ: number;
  halfLength: number; halfWidth: number;
  /** Metres over which the pad blends back into the slope. */
  blend: number;
  /** Pad height; defaults to the ground height at the centre. */
  y?: number;
}

function padWeight(p: TerrainPad & { ux: number; uz: number }, x: number, z: number) {
  const dx = x - p.x, dz = z - p.z;
  const a = Math.abs(dx * p.ux + dz * p.uz) - p.halfLength;
  const b = Math.abs(-dx * p.uz + dz * p.ux) - p.halfWidth;
  const d = Math.hypot(Math.max(0, a), Math.max(0, b));
  if (d >= p.blend) return 0;
  const t = 1 - d / p.blend;
  return t * t * (3 - 2 * t);
}
