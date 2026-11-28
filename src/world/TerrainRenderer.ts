import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import { settings } from '../core/Settings';
import { state } from '../core/GameState';
import { createTerrainMaterial, type TerrainUniforms } from './TerrainMaterial';
import type { World } from './World';

const CHUNK = 256;          // metres per chunk side
const MAX_SEG = 128;        // segments at LOD 0 (2 m spacing: matches Terrain.heightAt within ~2 cm)
const LODS = 6;             // 128, 64, 32, 16, 8, 4 segments

interface Chunk {
  cx: number; cz: number;
  x0: number; z0: number;
  lod: number;            // current built LOD (-1 = none)
  want: number;
  mesh: THREE.Mesh | null;
  minY: number; maxY: number;
}

/** Index buffers (grid + skirts) shared by every chunk at a given LOD. */
function buildIndex(seg: number): THREE.BufferAttribute {
  const n = seg + 1;
  const idx: number[] = [];
  for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) {
    const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
    // Alternate diagonals for a less directional look.
    if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b);
  }
  // Skirts: 4 edges, each with n extra vertices appended after the grid.
  const base = n * n;
  const edges: number[][] = [
    Array.from({ length: n }, (_, i) => i),                    // top (z0)
    Array.from({ length: n }, (_, i) => (n - 1) * n + i),      // bottom
    Array.from({ length: n }, (_, j) => j * n),                // left
    Array.from({ length: n }, (_, j) => j * n + n - 1),        // right
  ];
  edges.forEach((edge, e) => {
    const s0 = base + e * n;
    for (let k = 0; k < seg; k++) {
      const a = edge[k], b = edge[k + 1], c = s0 + k, d = s0 + k + 1;
      // Double-sided so winding never matters.
      idx.push(a, c, b, b, c, d, a, b, c, b, d, c);
    }
  });
  const arr = n * n + 4 * n > 65535 ? new Uint32Array(idx) : new Uint16Array(idx);
  return new THREE.BufferAttribute(arr, 1);
}

export class TerrainRenderer {
  private chunks: Chunk[] = [];
  private material: THREE.MeshStandardMaterial;
  readonly uniforms: TerrainUniforms;
  private indices: THREE.BufferAttribute[] = [];
  private group = new THREE.Group();
  private far: THREE.Mesh | null = null;
  private budgetMs = 6;

  constructor(private engine: Engine, private world: World) {
    const { material, uniforms } = createTerrainMaterial();
    this.material = material;
    this.uniforms = uniforms;
    for (let l = 0; l < LODS; l++) this.indices.push(buildIndex(MAX_SEG >> l));
    this.group.name = 'terrain-chunks';
  }

  async build(onProgress: (p: number) => void) {
    this.dispose();
    const t = this.world.terrain;
    const loc = this.world.location;
    this.uniforms.uSnowLine.value = loc.snowLine;
    this.uniforms.uTreeLine.value = loc.treeLine;
    const n = Math.ceil(t.size / CHUNK);
    const start = -t.size / 2;
    for (let cz = 0; cz < n; cz++) for (let cx = 0; cx < n; cx++) {
      this.chunks.push({ cx, cz, x0: start + cx * CHUNK, z0: start + cz * CHUNK, lod: -1, want: LODS - 1, mesh: null, minY: 0, maxY: 0 });
    }
    this.world.groups.terrain.add(this.group);
    // Coarse pass for everything so the world is complete immediately.
    let i = 0;
    for (const c of this.chunks) {
      this.buildChunk(c, LODS - 1);
      if (++i % 200 === 0) { onProgress((i / this.chunks.length) * 0.7); await new Promise((r) => setTimeout(r)); }
    }
    this.buildFar();
    onProgress(1);
  }

  private dispose() {
    for (const c of this.chunks) c.mesh?.geometry.dispose();
    this.chunks = [];
    this.group.clear();
    this.far?.geometry.dispose();
    this.far = null;
  }

  /** Distance-based LOD with a quality bias. */
  private lodFor(c: Chunk, cam: THREE.Vector3, rider?: THREE.Vector3): number {
    const cxm = c.x0 + CHUNK / 2, czm = c.z0 + CHUNK / 2;
    const dist = (p: THREE.Vector3) => {
      const dx = Math.max(Math.abs(p.x - cxm) - CHUNK / 2, 0);
      const dz = Math.max(Math.abs(p.z - czm) - CHUNK / 2, 0);
      const dy = Math.max(0, p.y - c.maxY) * 0.5;
      return Math.hypot(dx, dz, dy);
    };
    const d = rider ? Math.min(dist(cam), dist(rider)) : dist(cam);
    const q = settings.graphics.quality;
    const k = q === 'ultra' ? 1.6 : q === 'high' ? 1.0 : q === 'medium' ? 0.65 : 0.4;
    // LOD 0 always covers the area around the rider so the mesh matches physics.
    if (d < 140) return 0;
    const r = 300 * k;
    if (d < r) return 1;
    if (d < r * 2.4) return 2;
    if (d < r * 5.5) return 3;
    if (d < r * 12) return 4;
    return 5;
  }

  private buildChunk(c: Chunk, lod: number) {
    const t = this.world.terrain;
    const seg = MAX_SEG >> lod;
    const n = seg + 1;
    const step = CHUNK / seg;
    // Heights with a 1-sample border for normals.
    const b = n + 2;
    const H = new Float32Array(b * b);
    for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) {
      H[j * b + i] = t.heightAt(c.x0 + (i - 1) * step, c.z0 + (j - 1) * step);
    }
    const vcount = n * n + 4 * n;
    const pos = new Float32Array(vcount * 3);
    const nor = new Float32Array(vcount * 3);
    const groom = new Float32Array(vcount);
    const forest = new Float32Array(vcount);
    let minY = Infinity, maxY = -Infinity;
    const treeLine = this.world.location.treeLine;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = j * n + i;
      const x = c.x0 + i * step, z = c.z0 + j * step;
      const h = H[(j + 1) * b + (i + 1)];
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      const hl = H[(j + 1) * b + i], hr = H[(j + 1) * b + i + 2];
      const hu = H[j * b + i + 1], hd = H[(j + 2) * b + i + 1];
      let nx = hl - hr, ny = 2 * step, nz = hu - hd;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nor[k * 3] = nx * inv; nor[k * 3 + 1] = ny * inv; nor[k * 3 + 2] = nz * inv;
      groom[k] = t.groomFactor(x, z);
      forest[k] = h < treeLine ? 1 - THREE.MathUtils.smoothstep(h, treeLine - 250, treeLine) : 0;
      if (h < minY) minY = h; if (h > maxY) maxY = h;
    }
    // Skirt vertices copy their edge vertex, pushed down.
    const drop = 4 + step * 1.5;
    const edgeIdx = (e: number, k: number) => e === 0 ? k : e === 1 ? (n - 1) * n + k : e === 2 ? k * n : k * n + n - 1;
    for (let e = 0; e < 4; e++) for (let k = 0; k < n; k++) {
      const src = edgeIdx(e, k), dst = n * n + e * n + k;
      pos[dst * 3] = pos[src * 3]; pos[dst * 3 + 1] = pos[src * 3 + 1] - drop; pos[dst * 3 + 2] = pos[src * 3 + 2];
      nor[dst * 3] = nor[src * 3]; nor[dst * 3 + 1] = nor[src * 3 + 1]; nor[dst * 3 + 2] = nor[src * 3 + 2];
      groom[dst] = groom[src]; forest[dst] = forest[src];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('aGroom', new THREE.BufferAttribute(groom, 1));
    geo.setAttribute('aForest', new THREE.BufferAttribute(forest, 1));
    geo.setIndex(this.indices[lod]);
    geo.boundingBox = new THREE.Box3(new THREE.Vector3(c.x0, minY - drop, c.z0), new THREE.Vector3(c.x0 + CHUNK, maxY, c.z0 + CHUNK));
    geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
    if (c.mesh) {
      // Don't dispose the shared index.
      c.mesh.geometry.setIndex(null);
      c.mesh.geometry.dispose();
      c.mesh.geometry = geo;
    } else {
      c.mesh = new THREE.Mesh(geo, this.material);
      c.mesh.matrixAutoUpdate = false;
      c.mesh.receiveShadow = true;
      this.group.add(c.mesh);
    }
    c.mesh.castShadow = false; // self-shadowing caused acne; mountains are lit by the sun term instead
    c.lod = lod;
    c.minY = minY; c.maxY = maxY;
  }

  /** Low-res backdrop ring outside the playable area so the horizon has mountains. */
  private buildFar() {
    const t = this.world.terrain;
    const size = t.size, half = size / 2;
    const outer = size * 2.5;
    const seg = 96;
    const geo = new THREE.PlaneGeometry(outer * 2, outer * 2, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position as THREE.BufferAttribute;
    const edgeAvg = (t.minHeight + t.maxHeight) / 2;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const inside = Math.max(Math.abs(x), Math.abs(z));
      // Mirror the playable heights outward (keeps the character of the range) and fade to a lower base.
      const mx = mirror(x, half), mz = mirror(z, half);
      const h = t.baseHeight(mx, mz);
      const f = THREE.MathUtils.smoothstep(inside, half, outer);
      let y = THREE.MathUtils.lerp(h, edgeAvg * 0.8, f * 0.6);
      if (inside < half - 10) y -= 60; // hide under the real terrain
      p.setY(i, y - 2);
    }
    geo.computeVertexNormals();
    const groom = new Float32Array(p.count), forest = new Float32Array(p.count);
    geo.setAttribute('aGroom', new THREE.BufferAttribute(groom, 1));
    geo.setAttribute('aForest', new THREE.BufferAttribute(forest, 1));
    this.far = new THREE.Mesh(geo, this.material);
    this.far.receiveShadow = false;
    this.world.groups.terrain.add(this.far);
  }

  update(dt: number) {
    if (!this.chunks.length) return;
    this.uniforms.uTime.value += dt;
    this.uniforms.uSunDir.value.copy(this.world.sunDirection);
    this.uniforms.uDetail.value = settings.graphics.quality === 'low' ? 0 : 1;
    const cam = this.engine.camera.position;
    const rider = state.mode === 'menu' || state.mode === 'loading' ? undefined : state.player.position;
    // Pick the chunks that most need a rebuild (largest LOD error near the camera first).
    const todo: Chunk[] = [];
    for (const c of this.chunks) {
      c.want = this.lodFor(c, cam, rider);
      if (c.want !== c.lod) todo.push(c);
    }
    if (!todo.length) return;
    todo.sort((a, b) => (a.want - a.lod) - (b.want - b.lod) || a.want - b.want);
    const t0 = performance.now();
    for (const c of todo) {
      this.buildChunk(c, c.want);
      if (performance.now() - t0 > this.budgetMs) break;
    }
  }

  /** Force-build everything around a point at full detail (after teleport/load). */
  warmup(x: number, z: number) {
    const cam = new THREE.Vector3(x, this.world.terrain.heightAt(x, z) + 2, z);
    for (const c of this.chunks) { const w = this.lodFor(c, cam); if (w !== c.lod && w <= 1) this.buildChunk(c, w); }
  }
}

function mirror(v: number, half: number) {
  // Reflect coordinates beyond the edge back inside.
  const span = half * 2;
  let u = (v + half) % (span * 2);
  if (u < 0) u += span * 2;
  if (u > span) u = span * 2 - u;
  return u - half;
}
