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
  const face = new THREE.MeshStandardMaterial({ map: signTexture(run, compact), roughness: 0.8 });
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
  const mat = new THREE.MeshStandardMaterial({ map: plankTexture(run), roughness: 0.8 });
  const label = new THREE.PlaneGeometry(L - 0.12, H - 0.06);
  const front = new THREE.Mesh(label, mat);
  front.position.set(L / 2 + 0.02, 0, T / 2 + 0.003);
  const back = new THREE.Mesh(label, mat);
  back.position.set(L / 2 + 0.02, 0, -T / 2 - 0.003);
  back.rotation.y = Math.PI;
  g.add(front, back);
  return g;
}

export function buildRunMarkers(world: World): THREE.Group {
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
  const addSign = (run: RunDef, x: number, z: number, yaw: number, scale: number, compact: boolean) => {
    if (!t.inBounds(x, z, 5)) return;
    const y = t.heightAt(x, z);
    group.add(boardSign(run, x, y, z, yaw, scale, compact));
    world.obstacles.add({ kind: 'building', x, y, z, radius: 0.6 * scale, height: 2.6 });
  };

  for (const run of runs) {
    if (run.path.length < 2) continue;
    // Big sign at the top of the run, at its edge, facing riders arriving.
    {
      const [x0, z0] = run.path[0], [x1, z1] = run.path[1];
      const len = Math.hypot(x1 - x0, z1 - z0) || 1;
      const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
      addSign(run, x0 + dx * 6 - dz * (run.width + 2), z0 + dz * 6 + dx * (run.width + 2), yawFacing(dx, dz), 1.15, false);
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

  // Fingerposts at the top of each lift pointing to the runs that start nearby.
  for (const lift of world.location.lifts) {
    if (lift.path.length < 2) continue;
    const [tx, tz] = lift.path[lift.path.length - 1];
    const [bx, bz] = lift.path[lift.path.length - 2];
    const ll = Math.hypot(tx - bx, tz - bz) || 1;
    // Stand a little past the top terminal, off to the side, clear of the unload ramp.
    const fx = (tx - bx) / ll, fz = (tz - bz) / ll;
    const sx = tx + fx * 28 - fz * 10, sz = tz + fz * 28 + fx * 10;
    if (!t.inBounds(sx, sz, 5)) continue;
    const near = runs
      .map((r) => ({ r, d: Math.hypot(r.path[0][0] - sx, r.path[0][1] - sz) }))
      .filter((o) => o.d < 350 && o.r.path.length > 1)
      .sort((a, b) => a.d - b.d)
      .slice(0, 5);
    if (!near.length) continue;
    const sy = t.heightAt(sx, sz);
    const post = new THREE.Group();
    post.position.set(sx, sy - 0.2, sz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.2 + near.length * 0.1, 8), woodMat);
    pole.position.y = (3.2 + near.length * 0.1) / 2;
    pole.castShadow = true;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.18, 8), snowCapMat);
    cap.position.y = 3.2 + near.length * 0.1 + 0.05;
    post.add(pole, cap);
    near.forEach(({ r }, i) => {
      // Aim at a point a little way down the run.
      const k = Math.min(r.path.length - 1, 1);
      const ax = r.path[0][0] * 0.5 + r.path[k][0] * 0.5, az = r.path[0][1] * 0.5 + r.path[k][1] * 0.5;
      const p = plank(r);
      p.position.y = 2.9 - i * 0.36 + near.length * 0.1;
      p.rotation.y = Math.atan2(-(az - sz), ax - sx);
      post.add(p);
    });
    group.add(post);
    world.obstacles.add({ kind: 'building', x: sx, y: sy, z: sz, radius: 0.3, height: 3 });
  }
  return group;
}
