import * as THREE from 'three';
import type { Difficulty, RunDef } from '../core/types';
import type { World } from './World';

/**
 * Real-life run furniture: coloured marker poles down both edges of every
 * named run and a sign at the top with the run's name and difficulty symbol.
 */
export const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  green: '#1f9d55',
  blue: '#1f63d1',
  black: '#111111',
  'double-black': '#111111',
  'terrain-park': '#f07a1a',
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  green: 'Easier',
  blue: 'More difficult',
  black: 'Most difficult',
  'double-black': 'Experts only',
  'terrain-park': 'Terrain park',
};

/** Draws the North American trail symbol for a difficulty into a 2D context. */
export function drawDifficultySymbol(g: CanvasRenderingContext2D, d: Difficulty, cx: number, cy: number, s: number) {
  g.save();
  g.fillStyle = DIFFICULTY_COLOR[d];
  g.strokeStyle = '#fff';
  g.lineWidth = s * 0.08;
  const diamond = (x: number) => {
    g.beginPath();
    g.moveTo(x, cy - s / 2); g.lineTo(x + s / 2.6, cy); g.lineTo(x, cy + s / 2); g.lineTo(x - s / 2.6, cy); g.closePath();
    g.fill(); g.stroke();
  };
  if (d === 'green') { g.beginPath(); g.arc(cx, cy, s / 2.3, 0, Math.PI * 2); g.fill(); g.stroke(); }
  else if (d === 'blue') { g.fillRect(cx - s / 2.5, cy - s / 2.5, s / 1.25, s / 1.25); g.strokeRect(cx - s / 2.5, cy - s / 2.5, s / 1.25, s / 1.25); }
  else if (d === 'black') diamond(cx);
  else if (d === 'double-black') { diamond(cx - s * 0.36); diamond(cx + s * 0.36); }
  else { g.beginPath(); g.roundRect(cx - s / 2, cy - s / 3, s, s / 1.5, s * 0.12); g.fill(); g.stroke(); }
  g.restore();
}

const WOOD = '#7a5233', WOOD_DARK = '#4e3322', CREAM = '#f7efdf', INK = '#2d2320';

/** Cozy wooden trail board: cream panel in a wood frame, symbol, name, rating. */
function signTexture(run: RunDef, compact = false): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = WOOD; g.fillRect(0, 0, 512, 256);
  g.fillStyle = WOOD_DARK;
  for (let y = 6; y < 256; y += 22) g.fillRect(0, y, 512, 2); // wood grain
  g.fillStyle = CREAM;
  g.beginPath(); g.roundRect(18, 18, 476, 220, 22); g.fill();
  drawDifficultySymbol(g, run.difficulty, 96, 128, 120);
  g.fillStyle = INK;
  g.textBaseline = 'middle';
  let size = 50;
  g.font = `bold ${size}px system-ui, sans-serif`;
  while (g.measureText(run.name).width > 290 && size > 26) { size -= 2; g.font = `bold ${size}px system-ui, sans-serif`; }
  g.fillText(run.name, 178, compact ? 128 : 108);
  if (!compact) {
    g.font = '28px system-ui, sans-serif';
    g.fillStyle = '#6d5d52';
    g.fillText(DIFFICULTY_LABEL[run.difficulty], 178, 168);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Plank text for a fingerpost: symbol + name, no frame. */
function plankTexture(run: RunDef): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 112;
  const g = c.getContext('2d')!;
  g.fillStyle = CREAM; g.fillRect(0, 0, 512, 112);
  drawDifficultySymbol(g, run.difficulty, 56, 56, 64);
  g.fillStyle = INK;
  g.textBaseline = 'middle';
  let size = 46;
  g.font = `bold ${size}px system-ui, sans-serif`;
  while (g.measureText(run.name).width > 400 && size > 22) { size -= 2; g.font = `bold ${size}px system-ui, sans-serif`; }
  g.fillText(run.name, 100, 58);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const woodMat = new THREE.MeshStandardMaterial({ color: 0x6e4a2f, roughness: 0.85 });

/** One canvas texture per run and sign style, shared by every sign of that run (90+ runs). */
const matCache = new Map<string, THREE.MeshStandardMaterial>();
function cachedMat(key: string, make: () => THREE.Texture) {
  let m = matCache.get(key);
  if (!m) matCache.set(key, (m = new THREE.MeshStandardMaterial({ map: make(), roughness: 0.8 })));
  return m;
}
function clearMatCache() {
  for (const m of matCache.values()) { m.map?.dispose(); m.dispose(); }
  matCache.clear();
}
const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f6fb, roughness: 0.9 });

/** A two-post wooden sign facing `yaw`, with a little snow on top. */
function boardSign(run: RunDef, x: number, y: number, z: number, yaw: number, scale: number, compact: boolean): THREE.Group {
  const g = new THREE.Group();
  const w = 1.9 * scale, h = 0.95 * scale, top = 1.4 + h;
  const post = new THREE.CylinderGeometry(0.07, 0.08, top + 0.4, 7);
  for (const sx of [-w * 0.42, w * 0.42]) {
    const p = new THREE.Mesh(post, woodMat);
    p.position.set(sx, (top + 0.4) / 2 - 0.4, -0.06);
    p.castShadow = true;
    g.add(p);
  }
  const face = cachedMat(`${run.id}:${compact ? 'c' : 'f'}`, () => signTexture(run, compact));
  const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), [woodMat, woodMat, woodMat, woodMat, face, face]);
  board.position.set(0, 1.4 + h / 2, 0);
  board.castShadow = true;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.08, 0.16).translate(0, 0.04, 0), snowCapMat);
  cap.position.set(0, 1.4 + h, 0);
  g.add(board, cap);
  g.position.set(x, y - 0.15, z);
  g.rotation.y = yaw;
  return g;
}

/** Arrow-shaped plank pointing along local +X, with the label on both faces. */
function plank(run: RunDef): THREE.Group {
  const L = 1.5, H = 0.3, T = 0.06;
  const shape = new THREE.Shape();
  shape.moveTo(0, -H / 2); shape.lineTo(L, -H / 2); shape.lineTo(L + 0.22, 0); shape.lineTo(L, H / 2); shape.lineTo(0, H / 2); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false }).translate(0, 0, -T / 2);
  const g = new THREE.Group();
  const body = new THREE.Mesh(geo, woodMat);
  body.castShadow = true;
  g.add(body);
  const mat = cachedMat(`${run.id}:p`, () => plankTexture(run));
  const label = new THREE.PlaneGeometry(L - 0.12, H - 0.06);
  const front = new THREE.Mesh(label, mat);
  front.position.set(L / 2 + 0.02, 0, T / 2 + 0.003);
  const back = new THREE.Mesh(label, mat);
  back.position.set(L / 2 + 0.02, 0, -T / 2 - 0.003);
  back.rotation.y = Math.PI;
  g.add(front, back);
  return g;
}

/**
 * Wraps a sign in a THREE.LOD that hides it past `range` metres: with ~90 runs
 * there are hundreds of signs, and only the nearby ones are readable anyway.
 */
function nearOnly(obj: THREE.Object3D, x: number, y: number, z: number, range: number): THREE.LOD {
  const lod = new THREE.LOD();
  lod.position.set(x, y, z);
  obj.position.sub(lod.position);
  lod.addLevel(obj, 0);
  lod.addLevel(new THREE.Object3D(), range);
  return lod;
}

export function buildRunMarkers(world: World): THREE.Group {
  clearMatCache();
  const group = new THREE.Group();
  group.name = 'run-markers';
  const t = world.terrain;
  const runs = world.location.runs;
  if (!runs.length) return group;

  // Poles.
  const poles: Array<{ x: number; y: number; z: number; color: THREE.Color }> = [];
  for (const run of runs) {
    const col = new THREE.Color(run.difficulty === 'double-black' ? '#111' : DIFFICULTY_COLOR[run.difficulty]);
    let carry = 0;
    for (let i = 0; i < run.path.length - 1; i++) {
      const [x0, z0] = run.path[i], [x1, z1] = run.path[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0);
      if (len < 1) continue;
      const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
      for (let s = carry; s < len; s += 45) {
        const px = x0 + dx * s, pz = z0 + dz * s;
        for (const side of [-1, 1]) {
          const x = px - dz * run.width * side, z = pz + dx * run.width * side;
          if (!t.inBounds(x, z, 5)) continue;
          poles.push({ x, y: t.heightAt(x, z), z, color: col });
        }
        carry = s + 45 - len;
      }
    }
  }
  if (poles.length) {
    const geo = new THREE.CylinderGeometry(0.035, 0.035, 1.8, 6).translate(0, 0.9, 0);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.5 });
    const mesh = new THREE.InstancedMesh(geo, mat, poles.length);
    const m = new THREE.Matrix4();
    poles.forEach((p, i) => { m.makeTranslation(p.x, p.y - 0.2, p.z); mesh.setMatrixAt(i, m); mesh.setColorAt(i, p.color); });
    mesh.castShadow = true;
    group.add(mesh);
  }

  const yawFacing = (dx: number, dz: number) => Math.atan2(-dx, -dz) + Math.PI; // board faces riders coming along (dx,dz)
  const placed: Array<[number, number]> = [];
  const crowded = (x: number, z: number, r = 4) => placed.some(([px, pz]) => Math.hypot(px - x, pz - z) < r);
  const addSign = (run: RunDef, x: number, z: number, yaw: number, scale: number, compact: boolean) => {
    if (!t.inBounds(x, z, 5)) return;
    placed.push([x, z]);
    const y = t.heightAt(x, z);
    group.add(nearOnly(boardSign(run, x, y, z, yaw, scale, compact), x, y, z, compact ? 260 : 420));
    world.obstacles.add({ kind: 'building', x, y, z, radius: 0.6 * scale, height: 2.6 });
  };

  for (const run of runs) {
    if (run.path.length < 2) continue;
    // Big sign at the top of the run, at its edge, facing riders arriving. Several
    // runs often start at the same lift, so slide down the run until there's room.
    {
      const [x0, z0] = run.path[0], [x1, z1] = run.path[1];
      const len = Math.hypot(x1 - x0, z1 - z0) || 1;
      const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
      const off = run.width + 2;
      let along = Math.min(18, len * 0.5);
      let sx = x0 + dx * along - dz * off, sz = z0 + dz * along + dx * off;
      for (let k = 0; k < 6 && crowded(sx, sz); k++) {
        along = Math.min(len, along + 9);
        const side = k % 2 ? -1 : 1;
        sx = x0 + dx * along - dz * off * side; sz = z0 + dz * along + dx * off * side;
      }
      addSign(run, sx, sz, yawFacing(dx, dz), 1.15, false);
    }
    // Smaller "you are on" signs every ~350 m down the run, alternating sides.
    let walked = 0, next = 350, sideFlip = 1;
    for (let i = 0; i < run.path.length - 1; i++) {
      const [x0, z0] = run.path[i], [x1, z1] = run.path[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0);
      if (len < 1) continue;
      const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
      while (walked + len >= next) {
        const s = next - walked;
        const px = x0 + dx * s, pz = z0 + dz * s;
        const off = (run.width + 1.5) * sideFlip;
        addSign(run, px - dz * off, pz + dx * off, yawFacing(dx, dz), 0.75, true);
        sideFlip = -sideFlip;
        next += 350;
      }
      walked += len;
    }
  }

  // Fingerposts at the top of each lift pointing to every run that starts nearby,
  // plus one at every other spot where runs begin (mid-stations, junctions).
  const MAX_PLANKS = 10;
  const signed = new Set<RunDef>();
  const fingerpost = (sx: number, sz: number, list: RunDef[]) => {
    if (!list.length || !t.inBounds(sx, sz, 5)) return;
    // More than fit on one pole: add a second pole beside it.
    for (let start = 0; start < list.length; start += MAX_PLANKS) {
      const chunk = list.slice(start, start + MAX_PLANKS);
      const px = sx + (start / MAX_PLANKS) * 1.4, pz = sz;
      const sy = t.heightAt(px, pz);
      const n = chunk.length, H = 1.75 + n * 0.36;
      const post = new THREE.Group();
      post.position.set(px, sy - 0.2, pz);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, H, 8), woodMat);
      pole.position.y = H / 2;
      pole.castShadow = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.18, 8), snowCapMat);
      cap.position.y = H + 0.05;
      post.add(pole, cap);
      chunk.forEach((r, i) => {
        // Aim at a point a little way down the run.
        const k = Math.min(r.path.length - 1, 2);
        const ax = r.path[k][0], az = r.path[k][1];
        const p = plank(r);
        p.position.y = H - 0.25 - i * 0.36;
        p.rotation.y = Math.atan2(-(az - pz), ax - px);
        post.add(p);
      });
      group.add(nearOnly(post, px, sy, pz, 420));
      world.obstacles.add({ kind: 'building', x: px, y: sy, z: pz, radius: 0.3, height: H });
    }
    for (const r of list) signed.add(r);
  };
  const byDistance = (sx: number, sz: number, r: number) => runs
    .map((run) => ({ run, d: Math.hypot(run.path[0][0] - sx, run.path[0][1] - sz) }))
    .filter((o) => o.d < r && o.run.path.length > 1)
    .sort((a, b) => a.d - b.d)
    .map((o) => o.run);
  for (const lift of world.location.lifts) {
    if (lift.path.length < 2) continue;
    const [tx, tz] = lift.path[lift.path.length - 1];
    const [bx, bz] = lift.path[lift.path.length - 2];
    const ll = Math.hypot(tx - bx, tz - bz) || 1;
    // Stand a little past the top terminal, off to the side, clear of the unload ramp.
    const fx = (tx - bx) / ll, fz = (tz - bz) / ll;
    const sx = tx + fx * 28 - fz * 10, sz = tz + fz * 28 + fx * 10;
    fingerpost(sx, sz, byDistance(sx, sz, 350));
  }
  for (const run of runs) {
    if (signed.has(run) || run.path.length < 2) continue;
    // Junction post beside the run's start, listing everything that starts there.
    const [x0, z0] = run.path[0], [x1, z1] = run.path[1];
    const len = Math.hypot(x1 - x0, z1 - z0) || 1;
    const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
    const off = -(run.width + 4);
    fingerpost(x0 + dx * 4 - dz * off, z0 + dz * 4 + dx * off, byDistance(x0, z0, 150).filter((r) => !signed.has(r)));
  }
  return group;
}
