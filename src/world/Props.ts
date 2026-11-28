import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Engine } from '../core/Engine';
import { settings } from '../core/Settings';
import { fbm, hash2, mulberry32 } from './noise';
import type { World } from './World';
import { villageClearings } from './Village';

/**
 * Trees and rocks: positions are generated once per location from terrain
 * rules (tree line, slope, runs, lift lines, glade noise), registered as
 * colliders, and drawn with two instanced LODs streamed around the camera.
 */

type Kind = 'fir' | 'birch';

function colorize(g: THREE.BufferGeometry, fn: (x: number, y: number, z: number, ny: number) => [number, number, number]) {
  const p = g.attributes.position, n = g.attributes.normal;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const [r, gg, b] = fn(p.getX(i), p.getY(i), p.getZ(i), n.getY(i));
    c[i * 3] = r; c[i * 3 + 1] = gg; c[i * 3 + 2] = b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

function jitter(g: THREE.BufferGeometry, amt: number, seed: number) {
  const r = mulberry32(seed), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + (r() - 0.5) * amt, p.getY(i) + (r() - 0.5) * amt * 0.5, p.getZ(i) + (r() - 0.5) * amt);
  return g;
}

/** Snow-laden fir, ~1 unit tall (scaled per instance). */
function makeFir(detail: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(0.018, 0.03, 0.25, detail ? 6 : 4).translate(0, 0.12, 0);
  parts.push(colorize(trunk.toNonIndexed(), () => [0.23, 0.16, 0.11]));
  // Fewer, chunkier tiers read as a cute storybook pine.
  const tiers = detail ? 5 : 2;
  const rand = mulberry32(7);
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const r = 0.32 - t * 0.27;
    const h = detail ? 0.3 : 0.6;
    const y = 0.14 + t * (detail ? 0.8 : 0.4) + h / 2;
    const segs = detail ? 14 : 6;
    let cone: THREE.BufferGeometry = new THREE.ConeGeometry(r, h, segs, detail ? 2 : 1, true).translate(0, y, 0);
    if (detail) {
      // Droop the outer ring, scallop the hem into branch tips, jitter (indexed, so no cracks).
      const p = cone.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const px = p.getX(k), py = p.getY(k), pz = p.getZ(k);
        const rr = Math.hypot(px, pz);
        if (rr < 1e-4) continue;
        const a = Math.atan2(pz, px);
        const tip = 1 + 0.12 * Math.max(0, Math.cos(a * (segs / 2) + i));
        const f = rr / r;
        p.setXYZ(k, px * tip * (1 + (rand() - 0.5) * 0.08), py - f * f * 0.05 + (rand() - 0.5) * 0.02, pz * tip * (1 + (rand() - 0.5) * 0.08));
      }
      cone.rotateY(rand() * Math.PI);
    }
    cone.computeVertexNormals();
    cone = cone.toNonIndexed();
    parts.push(colorize(cone, (x, yy, z, ny) => {
      // Dusty teal needles with a clean, soft-edged cap of snow on each tier.
      const local = (yy - (y - h / 2)) / h;
      const snow = Math.min(1, THREE.MathUtils.smoothstep(local, 0.45, 0.62) * 0.8 + (ny > 0.65 ? 0.2 : 0));
      const g0: [number, number, number] = [0.06, 0.15 + 0.01 * Math.sin(x * 40 + z * 30), 0.19];
      return [g0[0] + (0.86 - g0[0]) * snow, g0[1] + (0.91 - g0[1]) * snow, g0[2] + (1.0 - g0[2]) * snow];
    }));
  }
  return mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }))!;
}

/** Hokkaido birch: pale trunk, sparse dark crown. */
function makeBirch(detail: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(0.012, 0.025, 0.9, detail ? 7 : 4).translate(0, 0.45, 0).toNonIndexed();
  parts.push(colorize(trunk, (_x, y) => (Math.sin(y * 60) > 0.75 ? [0.15, 0.14, 0.13] : [0.86, 0.84, 0.8])));
  const n = detail ? 7 : 2;
  const r = mulberry32(5);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, y = 0.45 + r() * 0.45;
    const br = new THREE.CylinderGeometry(0.004, 0.008, 0.35, 3).translate(0, 0.17, 0).rotateZ(0.7 + r() * 0.4).rotateY(a).translate(0, y, 0).toNonIndexed();
    parts.push(colorize(br, () => [0.35, 0.3, 0.28]));
  }
  if (!detail) {
    const crown = new THREE.ConeGeometry(0.2, 0.6, 5, 1, true).translate(0, 0.65, 0).toNonIndexed();
    parts.push(colorize(crown, () => [0.38, 0.34, 0.32]));
  }
  return mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }))!;
}

function makeRock(): THREE.BufferGeometry {
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 0.75 + 0.5 * hash2(Math.round(x * 10), Math.round(y * 10) + Math.round(z * 10) * 7, 3);
    p.setXYZ(i, x * k * 1.2, y * k * 0.7, z * k);
  }
  g = g.toNonIndexed();
  g.computeVertexNormals();
  colorize(g, (_x, _y, _z, ny) => (ny > 0.6 ? [0.92, 0.94, 0.97] : [0.36, 0.34, 0.32]));
  g.deleteAttribute('uv');
  return g;
}

interface Inst { x: number; y: number; z: number; s: number; r: number; kind: 0 | 1 } // kind 0 tree, 1 rock

const CELL = 128;

export class Props {
  private items: Inst[] = [];
  private grid = new Map<number, Inst[]>();
  private nearTrees!: THREE.InstancedMesh;
  private farTrees!: THREE.InstancedMesh;
  private rocks!: THREE.InstancedMesh;
  private kind: Kind = 'fir';
  private lastCam = new THREE.Vector3(1e9, 0, 0);
  private mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
  private dummy = new THREE.Object3D();

  constructor(private engine: Engine, private world: World) {}

  async build(onProgress: (p: number) => void) {
    const loc = this.world.location, t = this.world.terrain;
    this.items = [];
    this.grid.clear();
    this.kind = loc.id === 'niseko' ? 'birch' : 'fir';
    this.lastCam.set(1e9, 0, 0);

    // Lift lines (extended 30 m past both terminals) and lodges we should keep clear.
    const lifts = loc.lifts.map((l) => {
      const p = l.path.map((q) => [q[0], q[1]] as [number, number]);
      if (p.length >= 2) {
        const ext = (a: [number, number], b: [number, number]) => {
          const dx = a[0] - b[0], dz = a[1] - b[1], d = Math.hypot(dx, dz) || 1;
          return [a[0] + (dx / d) * 30, a[1] + (dz / d) * 30] as [number, number];
        };
        p[0] = ext(p[0], p[1]);
        p[p.length - 1] = ext(p[p.length - 1], p[p.length - 2]);
      }
      return p;
    });
    const lodges = loc.lodges;
    const villages = villageClearings(loc);
    const nearLift = (x: number, z: number) => {
      for (const path of lifts) for (let i = 0; i < path.length - 1; i++) {
        if (segDist(x, z, path[i][0], path[i][1], path[i + 1][0], path[i + 1][1]) < 18) return true;
      }
      for (const l of lodges) if (Math.hypot(x - l.x, z - l.z) < 25) return true;
      for (const v of villages) for (let i = 0; i < v.path.length - 1; i++) {
        if (segDist(x, z, v.path[i][0], v.path[i][1], v.path[i + 1][0], v.path[i + 1][1]) < v.r) return true;
      }
      return false;
    };

    const dens = settings.graphics.vegetationDensity;
    const step = 11;
    const half = t.size / 2 - 20;
    const rand = mulberry32(loc.id.length * 7919 + 13);
    let rows = 0;
    const totalRows = Math.ceil((half * 2) / step);
    for (let z = -half; z < half; z += step) {
      for (let x = -half; x < half; x += step) {
        const jx = x + (rand() - 0.5) * step, jz = z + (rand() - 0.5) * step;
        const h = t.baseHeight(jx, jz);
        const r = rand();
        // Trees: below the tree line, thinning near it, clustered by noise into forests and glades.
        if (h < loc.treeLine) {
          const nearLine = 1 - THREE.MathUtils.smoothstep(h, loc.treeLine - 300, loc.treeLine);
          const forest = THREE.MathUtils.smoothstep(fbm(jx * 0.0018, jz * 0.0018, 3, 11), -0.15, 0.25);
          const p = forest * nearLine * 0.55 * dens;
          if (r < p) {
            const slope = this.slope(jx, jz);
            if (slope < 40 && !t.runAt(jx, jz) && !nearLift(jx, jz) && !this.nearRun(jx, jz, 6)) {
              const s = (this.kind === 'birch' ? 11 : 13) + rand() * 12 * (0.5 + nearLine * 0.5);
              this.add({ x: jx, y: t.heightAt(jx, jz) - 0.3, z: jz, s, r: rand() * Math.PI * 2, kind: 0 });
            }
          }
        } else if (r < 0.012 * dens) {
          // Scattered boulders on moderately steep ground above the tree line.
          const slope = this.slope(jx, jz);
          if (slope > 18 && slope < 45 && !t.runAt(jx, jz)) {
            const s = 0.8 + rand() * rand() * 4;
            this.add({ x: jx, y: t.heightAt(jx, jz) - s * 0.3, z: jz, s, r: rand() * Math.PI * 2, kind: 1 });
          }
        }
      }
      if (++rows % 60 === 0) { onProgress(rows / totalRows * 0.9); await new Promise((r) => setTimeout(r)); }
    }

    // Colliders.
    for (const it of this.items) {
      if (it.kind === 0) this.world.obstacles.add({ kind: 'tree', x: it.x, y: it.y, z: it.z, radius: Math.max(0.25, it.s * 0.022), height: it.s });
      else this.world.obstacles.add({ kind: 'rock', x: it.x, y: it.y, z: it.z, radius: it.s * 0.95, height: it.s * 0.8 });
    }

    this.makeMeshes();
    onProgress(1);
  }

  private slope(x: number, z: number) {
    const t = this.world.terrain, e = 4;
    const dx = t.baseHeight(x + e, z) - t.baseHeight(x - e, z), dz = t.baseHeight(x, z + e) - t.baseHeight(x, z - e);
    return THREE.MathUtils.radToDeg(Math.atan(Math.hypot(dx, dz) / (2 * e)));
  }

  private nearRun(x: number, z: number, pad: number) {
    const t = this.world.terrain;
    return !!(t.runAt(x + pad, z) || t.runAt(x - pad, z) || t.runAt(x, z + pad) || t.runAt(x, z - pad));
  }

  private add(it: Inst) {
    this.items.push(it);
    const k = (Math.floor(it.x / CELL) + 1000) * 4096 + Math.floor(it.z / CELL) + 1000;
    let a = this.grid.get(k);
    if (!a) this.grid.set(k, (a = []));
    a.push(it);
  }

  private makeMeshes() {
    const g = this.world.groups.props;
    g.clear();
    this.nearTrees?.geometry.dispose();
    this.farTrees?.geometry.dispose();
    const near = this.kind === 'birch' ? makeBirch(true) : makeFir(true);
    const far = this.kind === 'birch' ? makeBirch(false) : makeFir(false);
    this.nearTrees = new THREE.InstancedMesh(near, this.mat, 7000);
    this.farTrees = new THREE.InstancedMesh(far, this.mat, 40000);
    this.rocks = new THREE.InstancedMesh(makeRock(), this.mat, 6000);
    this.nearTrees.castShadow = true;
    this.rocks.castShadow = true;
    this.nearTrees.receiveShadow = this.rocks.receiveShadow = true;
    for (const m of [this.nearTrees, this.farTrees, this.rocks]) { m.count = 0; m.frustumCulled = false; g.add(m); }
  }

  update(_dt: number) {
    if (!this.nearTrees) return;
    const cam = this.engine.camera.position;
    if (cam.distanceToSquared(this.lastCam) < 30 * 30) return;
    this.lastCam.copy(cam);
    const q = settings.graphics.quality;
    const nearR = q === 'ultra' ? 650 : q === 'high' ? 450 : q === 'medium' ? 300 : 180;
    const farR = (q === 'low' ? 1800 : 3500) * settings.graphics.viewDistance;
    let nn = 0, nf = 0, nr = 0;
    const d = this.dummy;
    const c0x = Math.floor((cam.x - farR) / CELL), c1x = Math.floor((cam.x + farR) / CELL);
    const c0z = Math.floor((cam.z - farR) / CELL), c1z = Math.floor((cam.z + farR) / CELL);
    for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
      const a = this.grid.get((cx + 1000) * 4096 + cz + 1000);
      if (!a) continue;
      for (const it of a) {
        const dx = it.x - cam.x, dz = it.z - cam.z;
        const dd = dx * dx + dz * dz;
        if (dd > farR * farR) continue;
        d.position.set(it.x, it.y, it.z);
        d.rotation.set(0, it.r, 0);
        d.scale.setScalar(it.s);
        d.updateMatrix();
        if (it.kind === 1) {
          if (dd < farR * farR * 0.25 && nr < this.rocks.instanceMatrix.count) this.rocks.setMatrixAt(nr++, d.matrix);
        } else if (dd < nearR * nearR) {
          if (nn < this.nearTrees.instanceMatrix.count) this.nearTrees.setMatrixAt(nn++, d.matrix);
        } else if (nf < this.farTrees.instanceMatrix.count) this.farTrees.setMatrixAt(nf++, d.matrix);
      }
    }
    this.nearTrees.count = nn; this.farTrees.count = nf; this.rocks.count = nr;
    this.nearTrees.instanceMatrix.needsUpdate = true;
    this.farTrees.instanceMatrix.needsUpdate = true;
    this.rocks.instanceMatrix.needsUpdate = true;
  }

  /** Force an instance refresh (after teleport). */
  refresh() { this.lastCam.set(1e9, 0, 0); }
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
  return Math.hypot(ax + dx * t - px, az + dz * t - pz);
}
