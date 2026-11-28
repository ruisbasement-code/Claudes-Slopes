// Traces Whistler Blackcomb's named runs along the baked heightmap and writes
// src/resort/data/whistlerRuns.ts.
//
// OpenStreetMap piste data could not be fetched for this build, so every run in
// tools/whistler-runs.mjs is a real run name and rating with a few hand-placed
// waypoints (lift tops, bowls, lift bottoms). Between waypoints this tool finds
// the cheapest skiable line over public/terrain/whistler.bin: it heads downhill,
// avoids climbing, and steers around slopes steeper than the run's rating allows
// (so greens stay on gentle benches and cat tracks, blacks can take the fall line).
//
// Usage: node tools/trace-runs.mjs            (rewrites whistlerRuns.ts)
//        node tools/trace-runs.mjs --json out  (also dumps lat/lon paths as JSON)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RUNS, ANCHORS } from './whistler-runs.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const meta = JSON.parse(fs.readFileSync(path.join(root, 'public/terrain/whistler.json'), 'utf8'));
const LAT0 = 50.088, LON0 = -122.91; // keep in sync with src/world/locations/index.ts
const R = meta.res, SIZE = meta.size, HALF = SIZE / 2, CELL = SIZE / (R - 1);
const M_LAT = 110574, M_LON = 111320 * Math.cos((LAT0 * Math.PI) / 180);
const u16 = new Uint16Array(fs.readFileSync(path.join(root, 'public/terrain/whistler.bin')).buffer.slice(0));
const H = new Float32Array(R * R);
for (let i = 0; i < H.length; i++) H[i] = meta.minH + (u16[i] / 65535) * (meta.maxH - meta.minH);

const proj = (lat, lon) => [(lon - LON0) * M_LON, -(lat - LAT0) * M_LAT];
const unproj = (x, z) => [LAT0 - z / M_LAT, LON0 + x / M_LON];
const toCell = (x, z) => [Math.round((x + HALF) / CELL), Math.round((z + HALF) / CELL)];
const cellXZ = (i, j) => [-HALF + i * CELL, -HALF + j * CELL];
const h = (i, j) => H[Math.min(R - 1, Math.max(0, j)) * R + Math.min(R - 1, Math.max(0, i))];
function heightAt(x, z) {
  const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
  const i = Math.min(R - 2, Math.max(0, Math.floor(gx))), j = Math.min(R - 2, Math.max(0, Math.floor(gz)));
  const fx = gx - i, fz = gz - j;
  return h(i, j) * (1 - fx) * (1 - fz) + h(i + 1, j) * fx * (1 - fz) + h(i, j + 1) * (1 - fx) * fz + h(i + 1, j + 1) * fx * fz;
}
// Slope in degrees per cell (central differences).
const SLOPE = new Float32Array(R * R);
for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) {
  const dx = (h(i + 1, j) - h(i - 1, j)) / (2 * CELL), dz = (h(i, j + 1) - h(i, j - 1)) / (2 * CELL);
  SLOPE[j * R + i] = (Math.atan(Math.hypot(dx, dz)) * 180) / Math.PI;
}

/** Steepest comfortable pitch (deg) per rating. */
const MAX_SLOPE = { green: 15, blue: 24, black: 34, 'double-black': 48, 'terrain-park': 18 };

class Heap {
  constructor() { this.k = []; this.v = []; }
  push(key, val) {
    const k = this.k, v = this.v; let n = k.length; k.push(key); v.push(val);
    while (n > 0) { const p = (n - 1) >> 1; if (k[p] <= key) break; k[n] = k[p]; v[n] = v[p]; n = p; }
    k[n] = key; v[n] = val;
  }
  pop() {
    const k = this.k, v = this.v, top = v[0], lk = k.pop(), lv = v.pop(), N = k.length;
    if (N) {
      let n = 0;
      for (;;) { let c = 2 * n + 1; if (c >= N) break; if (c + 1 < N && k[c + 1] < k[c]) c++; if (k[c] >= lk) break; k[n] = k[c]; v[n] = v[c]; n = c; }
      k[n] = lk; v[n] = lv;
    }
    return top;
  }
  get size() { return this.k.length; }
}

const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [1, 2], [-2, 1], [-1, 2], [2, -1], [1, -2], [-2, -1], [-1, -2]];

/** Cheapest skiable grid path from a to b (cells). */
function route([ai, aj], [bi, bj], diff) {
  const maxS = MAX_SLOPE[diff];
  const pad = 60;
  const i0 = Math.max(1, Math.min(ai, bi) - pad), i1 = Math.min(R - 2, Math.max(ai, bi) + pad);
  const j0 = Math.max(1, Math.min(aj, bj) - pad), j1 = Math.min(R - 2, Math.max(aj, bj) + pad);
  const W = i1 - i0 + 1, N = W * (j1 - j0 + 1);
  const g = new Float64Array(N).fill(Infinity), from = new Int32Array(N).fill(-1);
  const idx = (i, j) => (j - j0) * W + (i - i0);
  const heur = (i, j) => Math.hypot(i - bi, j - bj) * CELL;
  const heap = new Heap();
  g[idx(ai, aj)] = 0; heap.push(heur(ai, aj), idx(ai, aj));
  const goal = idx(bi, bj);
  while (heap.size) {
    const c = heap.pop();
    if (c === goal) break;
    const ci = (c % W) + i0, cj = ((c / W) | 0) + j0, gc = g[c], hc = h(ci, cj);
    for (const [di, dj] of NB) {
      const ni = ci + di, nj = cj + dj;
      if (ni < i0 || ni > i1 || nj < j0 || nj > j1) continue;
      const L = Math.hypot(di, dj) * CELL;
      const drop = hc - h(ni, nj); // + downhill
      const grade = drop / L;
      let cost = L;
      if (grade < -0.03) cost += L * 80 * (-grade - 0.03); // climbing is very expensive
      // Pitch along the line: what the rider actually feels.
      const pitch = (Math.atan(Math.max(0, grade)) * 180) / Math.PI;
      if (pitch > maxS) { const e = (pitch - maxS) / 3; cost += L * e * e * 3; }
      // Side slope: cat tracks can cut across steep ground, but not cliffs.
      let s = SLOPE[nj * R + ni];
      // Long knight moves must not skip over steep cells.
      if (Math.abs(di) + Math.abs(dj) === 3) s = Math.max(s, SLOPE[(cj + Math.round(dj / 2)) * R + (ci + Math.round(di / 2))]);
      if (s > maxS + 8) { const e = (s - maxS - 8) / 4; cost += L * e * e * 2; }
      const n = idx(ni, nj), gn = gc + cost;
      if (gn < g[n]) { g[n] = gn; from[n] = c; heap.push(gn + heur(ni, nj), n); }
    }
  }
  const out = [];
  for (let c = goal; c !== -1; c = from[c]) out.push([(c % W) + i0, ((c / W) | 0) + j0]);
  return out.reverse();
}

/** Ramer–Douglas–Peucker on [x,z] points. */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, az] = pts[a], [bx, bz] = pts[b];
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
    let best = -1, bd = tol;
    for (let k = a + 1; k < b; k++) {
      const d = Math.abs((pts[k][0] - ax) * dz - (pts[k][1] - az) * dx) / L;
      if (d > bd) { bd = d; best = k; }
    }
    if (best >= 0) { keep[best] = 1; stack.push([a, best], [best, b]); }
  }
  return pts.filter((_, k) => keep[k]);
}

/** Chaikin corner cutting, keeping the end points. */
function smooth(pts, iters = 2) {
  for (let it = 0; it < iters; it++) {
    const out = [pts[0]];
    for (let k = 0; k < pts.length - 1; k++) {
      const [ax, az] = pts[k], [bx, bz] = pts[k + 1];
      if (k > 0) out.push([ax * 0.75 + bx * 0.25, az * 0.75 + bz * 0.25]);
      if (k < pts.length - 2) out.push([ax * 0.25 + bx * 0.75, az * 0.25 + bz * 0.75]);
    }
    out.push(pts[pts.length - 1]);
    pts = out;
  }
  return pts;
}

const resolve = (p) => (typeof p === 'string' ? (ANCHORS[p] ?? (() => { throw new Error(`unknown anchor ${p}`); })()) : p);

const results = [];
const problems = [];
for (const run of RUNS) {
  const wps = run.via.map(resolve).map(([lat, lon]) => proj(lat, lon));
  let cells = [];
  for (let k = 0; k < wps.length - 1; k++) {
    const seg = route(toCell(...wps[k]), toCell(...wps[k + 1]), run.d);
    cells = cells.concat(k ? seg.slice(1) : seg);
  }
  let pts = cells.map(([i, j]) => cellXZ(i, j));
  pts[0] = wps[0]; pts[pts.length - 1] = wps[wps.length - 1];
  pts = smooth(simplify(pts, CELL * 2), 2);
  pts = simplify(pts, 4);
  // Stats.
  let len = 0, climb = 0, steepest = 0;
  for (let k = 1; k < pts.length; k++) {
    const L = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    len += L;
  }
  // Biggest continuous climb (sampled every ~10 m), i.e. where a rider would stall.
  {
    let lo = Infinity;
    for (let k = 0; k < pts.length - 1; k++) {
      const L = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]), n = Math.max(1, Math.round(L / 10));
      for (let q = 0; q <= n; q++) {
        const y = heightAt(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * (q / n), pts[k][1] + (pts[k + 1][1] - pts[k][1]) * (q / n));
        lo = Math.min(lo, y); climb = Math.max(climb, y - lo);
        if (y < lo + climb * 0) lo = Math.min(lo, y);
      }
    }
  }
  // Steepest pitch along the line, averaged over ~30 m.
  for (let k = 0; k < pts.length - 1; k++) {
    const L = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]), n = Math.max(1, Math.round(L / 30));
    for (let q = 0; q < n; q++) {
      const t0 = q / n, t1 = (q + 1) / n;
      const p0 = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t0, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t0];
      const p1 = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t1, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t1];
      const d = heightAt(...p0) - heightAt(...p1);
      steepest = Math.max(steepest, (Math.atan(d / (L / n)) * 180) / Math.PI);
    }
  }
  const top = heightAt(...pts[0]), bottom = heightAt(...pts[pts.length - 1]);
  if (climb > 12) problems.push(`${run.name}: climbs ${climb.toFixed(0)} m`);
  if (steepest > MAX_SLOPE[run.d] + 8) problems.push(`${run.name}: ${steepest.toFixed(0)} deg (rated ${run.d})`);
  results.push({ run, pts, stats: { len, top, bottom, climb, steepest } });
}

const f5 = (n) => n.toFixed(5);
let ts = `// Generated by tools/trace-runs.mjs from tools/whistler-runs.mjs. Do not edit by hand.
import type { RunDef } from './types';
import { g } from './geo';

/** Real Whistler Blackcomb runs (names + ratings), traced along the terrain. */
export const WHISTLER_RUNS: RunDef[] = [
`;
for (const { run, pts } of results) {
  const ll = pts.map(([x, z]) => { const [la, lo] = unproj(x, z); return `g(${f5(la)}, ${f5(lo)})`; });
  ts += `  { id: '${run.id}', name: ${JSON.stringify(run.name)}, difficulty: '${run.d}', width: ${run.w}, groomed: ${run.groomed !== false},\n    path: [${ll.join(', ')}] },\n`;
}
ts += '];\n';
fs.writeFileSync(path.join(root, 'src/resort/data/whistlerRuns.ts'), ts);

const ji = process.argv.indexOf('--json');
if (ji > 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify(results.map(({ run, pts, stats }) => ({
  id: run.id, n: run.name, d: run.d, g: run.groomed !== false, w: run.w, stats, pts: pts.map(([x, z]) => unproj(x, z)),
}))));
const total = results.reduce((s, r) => s + r.stats.len, 0);
console.log(`${results.length} runs, ${(total / 1000).toFixed(1)} km`);
for (const p of problems) console.log('  ! ' + p);
