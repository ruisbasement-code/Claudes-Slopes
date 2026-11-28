// Bakes real-world elevation for each location into public/terrain/<id>.bin (+ .json).
// Source: AWS Terrain Tiles (terrarium encoding). Usage: node tools/fetch-terrain.mjs [id ...]
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cacheDir = path.join(root, 'tools/.cache');
const outDir = path.join(root, 'public/terrain');
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

// Keep in sync with src/world/locations/index.ts (id, lat, lon, size).
const LOCS = JSON.parse(fs.readFileSync(path.join(root, 'tools/locations.json'), 'utf8'));
const RES = 1025;
const M_LAT = 110574;
const mLon = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);

const lon2x = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const lat2y = (lat, z) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z; };

async function tile(z, x, y) {
  const f = path.join(cacheDir, `${z}-${x}-${y}.png`);
  if (!fs.existsSync(f)) {
    const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
    for (let attempt = 0; ; attempt++) {
      try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`${r.status} ${url}`);
        fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
        break;
      } catch (e) { if (attempt > 3) throw e; await new Promise((s) => setTimeout(s, 1000 * (attempt + 1))); }
    }
  }
  const png = PNG.sync.read(fs.readFileSync(f));
  const h = new Float32Array(256 * 256);
  for (let i = 0; i < 256 * 256; i++) {
    const d = png.data;
    h[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
  }
  return h;
}

// Fill DEM voids (sudden pits) and smooth tile seams / striping a little.
function cleanup(d, RES) {
  const R = RES, bad = new Uint8Array(R * R);
  const tmp = [];
  for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) {
    tmp.length = 0;
    for (let b = -3; b <= 3; b += 3) for (let a = -3; a <= 3; a += 3) {
      const x = Math.min(R - 1, Math.max(0, i + a)), y = Math.min(R - 1, Math.max(0, j + b));
      tmp.push(d[y * R + x]);
    }
    tmp.sort((p, q) => p - q);
    if (d[j * R + i] < tmp[4] - 250 || d[j * R + i] < -100) bad[j * R + i] = 1;
  }
  // grow mask by 2 cells, then diffuse fill
  for (let g = 0; g < 2; g++) {
    const m = bad.slice();
    for (let j = 1; j < R - 1; j++) for (let i = 1; i < R - 1; i++) if (m[j * R + i]) { bad[j * R + i - 1] = bad[j * R + i + 1] = bad[(j - 1) * R + i] = bad[(j + 1) * R + i] = 1; }
  }
  let nbad = 0; for (const b of bad) nbad += b;
  if (nbad) {
    for (let it = 0; it < 400; it++) {
      for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) {
        const k = j * R + i; if (!bad[k]) continue;
        let s = 0, n = 0;
        if (i > 0) { s += d[k - 1]; n++; } if (i < R - 1) { s += d[k + 1]; n++; }
        if (j > 0) { s += d[k - R]; n++; } if (j < R - 1) { s += d[k + R]; n++; }
        d[k] = s / n;
      }
    }
  }
  console.log(`  filled ${nbad} void cells`);
  // 3x3 binomial blur, only around filled voids (keeps real ridges sharp elsewhere)
  for (let g = 0; g < 4; g++) {
    const m = bad.slice();
    for (let j = 1; j < R - 1; j++) for (let i = 1; i < R - 1; i++) if (m[j * R + i]) { bad[j * R + i - 1] = bad[j * R + i + 1] = bad[(j - 1) * R + i] = bad[(j + 1) * R + i] = 1; }
  }
  const src = d.slice();
  for (let j = 1; j < R - 1; j++) for (let i = 1; i < R - 1; i++) {
    const k = j * R + i;
    if (!bad[k]) continue;
    d[k] = (4 * src[k] + 2 * (src[k - 1] + src[k + 1] + src[k - R] + src[k + R]) + src[k - R - 1] + src[k - R + 1] + src[k + R - 1] + src[k + R + 1]) / 16;
  }
}

async function bake(loc, RES = 1025, suffix = '', doClean = true) {
  const cell = loc.size / (RES - 1);
  // Pick zoom with pixel size <= ~1.2x the grid cell (max z14).
  let z = 10;
  while (z < 14 && (40075016 * Math.cos((loc.lat * Math.PI) / 180)) / (256 * 2 ** z) > cell * 1.2) z++;
  const half = loc.size / 2;
  const latN = loc.lat + half / M_LAT, latS = loc.lat - half / M_LAT;
  const lonW = loc.lon - half / mLon(loc.lat), lonE = loc.lon + half / mLon(loc.lat);
  const tx0 = Math.floor(lon2x(lonW, z)), tx1 = Math.floor(lon2x(lonE, z));
  const ty0 = Math.floor(lat2y(latN, z)), ty1 = Math.floor(lat2y(latS, z));
  const tiles = new Map();
  const jobs = [];
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) jobs.push([tx, ty]);
  console.log(`${loc.id}: z${z}, ${jobs.length} tiles`);
  for (let i = 0; i < jobs.length; i += 8) {
    await Promise.all(jobs.slice(i, i + 8).map(async ([tx, ty]) => tiles.set(`${tx},${ty}`, await tile(z, tx, ty))));
  }
  const sample = (px, py) => {
    const tx = Math.floor(px / 256), ty = Math.floor(py / 256);
    const t = tiles.get(`${tx},${ty}`);
    if (!t) return 0;
    const ix = Math.min(255, Math.max(0, Math.floor(px - tx * 256))), iy = Math.min(255, Math.max(0, Math.floor(py - ty * 256)));
    return t[iy * 256 + ix];
  };
  const bil = (px, py) => {
    px -= 0.5; py -= 0.5;
    const x0 = Math.floor(px), y0 = Math.floor(py), fx = px - x0, fy = py - y0;
    const a = sample(x0, y0), b = sample(x0 + 1, y0), c = sample(x0, y0 + 1), d = sample(x0 + 1, y0 + 1);
    return a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy;
  };
  const data = new Float32Array(RES * RES);
  let mn = Infinity, mx = -Infinity;
  for (let j = 0; j < RES; j++) {
    const zW = -half + j * cell;
    const lat = loc.lat - zW / M_LAT;
    for (let i = 0; i < RES; i++) {
      const xW = -half + i * cell;
      const lon = loc.lon + xW / mLon(loc.lat);
      const v = bil(lon2x(lon, z) * 256, lat2y(lat, z) * 256);
      data[j * RES + i] = v;
      if (v < mn) mn = v; if (v > mx) mx = v;
    }
  }
  if (doClean) cleanup(data, RES);
  mn = Infinity; mx = -Infinity;
  for (const v of data) { if (v < mn) mn = v; if (v > mx) mx = v; }
  const u16 = new Uint16Array(RES * RES);
  for (let i = 0; i < data.length; i++) u16[i] = Math.round(((data[i] - mn) / (mx - mn)) * 65535);
  fs.writeFileSync(path.join(outDir, `${loc.id}${suffix}.bin`), Buffer.from(u16.buffer));
  const metaPath = path.join(outDir, `${loc.id}.json`);
  const prev = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
  const fields = suffix ? { far: { res: RES, size: loc.size, minH: mn, maxH: mx, zoom: z } } : { res: RES, size: loc.size, minH: mn, maxH: mx, zoom: z };
  fs.writeFileSync(metaPath, JSON.stringify({ ...prev, id: loc.id, ...fields }, null, 1));
  console.log(`  ${mn.toFixed(0)}..${mx.toFixed(0)} m`);
}

const want = process.argv.slice(2);
for (const loc of LOCS) if (!want.length || want.includes(loc.id)) {
  await bake(loc);
  // Surroundings for the horizon: 5x the area at ~100 m resolution.
  await bake({ ...loc, size: loc.size * 5 }, 513, '.far', true);
}
