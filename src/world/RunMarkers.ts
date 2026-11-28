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

function signTexture(run: RunDef): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f4f1ea';
  g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#2a2a2a';
  g.fillRect(0, 0, 512, 10); g.fillRect(0, 246, 512, 10);
  drawDifficultySymbol(g, run.difficulty, 100, 128, 130);
  g.fillStyle = '#1b1b1b';
  g.font = 'bold 46px system-ui, sans-serif';
  g.textBaseline = 'middle';
  const name = run.name.length > 14 ? run.name.slice(0, 13) + '…' : run.name;
  g.fillText(name, 200, 105);
  g.font = '28px system-ui, sans-serif';
  g.fillStyle = '#555';
  g.fillText(DIFFICULTY_LABEL[run.difficulty], 200, 165);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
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

  // Signs at the top of each run.
  const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8).translate(0, 1.3, 0);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x3b2f25, roughness: 0.8 });
  const boardGeo = new THREE.BoxGeometry(1.6, 0.8, 0.06);
  for (const run of runs) {
    if (run.path.length < 2) continue;
    const [x0, z0] = run.path[0], [x1, z1] = run.path[1];
    const len = Math.hypot(x1 - x0, z1 - z0) || 1;
    const dx = (x1 - x0) / len, dz = (z1 - z0) / len;
    // Stand at the run's edge, a few metres in, facing uphill riders.
    const sx = x0 + dx * 6 - dz * (run.width + 2), sz = z0 + dz * 6 + dx * (run.width + 2);
    if (!t.inBounds(sx, sz, 5)) continue;
    const sy = t.heightAt(sx, sz);
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(sx, sy - 0.3, sz);
    const face = new THREE.MeshStandardMaterial({ map: signTexture(run), roughness: 0.7 });
    const side = new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.7 });
    const board = new THREE.Mesh(boardGeo, [side, side, side, side, face, face]);
    board.position.set(0, 2.1, 0.05);
    post.add(board);
    post.rotation.y = Math.atan2(-dx, -dz) + Math.PI;
    post.castShadow = board.castShadow = true;
    group.add(post);
    world.obstacles.add({ kind: 'building', x: sx, y: sy, z: sz, radius: 0.3, height: 2.6 });
  }
  return group;
}
