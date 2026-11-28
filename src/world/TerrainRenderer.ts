import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import { settings } from '../core/Settings';
import { state } from '../core/GameState';
import { createTerrainMaterial, type TerrainUniforms } from './TerrainMaterial';
import type { World } from './World';

const CHUNK = 256;          // metres per chunk side
const MAX_SEG = 128;        // segments at LOD 0 (2 m spacing: matches Terrain.heightAt within ~2 cm)
const LODS = 6;             // 128, 64, 32, 16, 8, 4 segments

const MACRO = 4;            // macro chunk = 4x4 chunks (1024 m), used for far terrain to save draw calls

interface Chunk {
  cx: number; cz: number;
  size: number;
  /** Segments at LOD 0 for this chunk (128 for chunks, 64 for macros). */
  seg0: number;
  macro?: Macro;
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

interface Macro extends Chunk { subs: Chunk[]; active: boolean }

export class TerrainRenderer {
  private chunks: Chunk[] = [];
  private macros: Macro[] = [];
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
    this.buildNormalTexture();
    const nm = Math.ceil(t.size / (CHUNK * MACRO));
    const start = -t.size / 2;
    for (let mz = 0; mz < nm; mz++) for (let mx = 0; mx < nm; mx++) {
      const m: Macro = { cx: mx, cz: mz, size: CHUNK * MACRO, seg0: 64, x0: start + mx * CHUNK * MACRO, z0: start + mz * CHUNK * MACRO, lod: -1, want: 1, mesh: null, minY: 0, maxY: 0, subs: [], active: true };
      for (let j = 0; j < MACRO; j++) for (let i = 0; i < MACRO; i++) {
        const x0 = m.x0 + i * CHUNK, z0 = m.z0 + j * CHUNK;
        if (x0 >= -start || z0 >= -start) continue;
        const c: Chunk = { cx: mx * MACRO + i, cz: mz * MACRO + j, size: CHUNK, seg0: MAX_SEG, x0, z0, lod: -1, want: LODS - 1, mesh: null, minY: 0, maxY: 0, macro: m };
        m.subs.push(c);
        this.chunks.push(c);
      }
      this.macros.push(m);
    }
    this.world.groups.terrain.add(this.group);
    // Coarse macro pass so the whole world exists immediately.
    let i = 0;
    for (const m of this.macros) {
      this.buildChunk(m, 1);
      for (const c of m.subs) { c.minY = m.minY; c.maxY = m.maxY; }
      if (++i % 20 === 0) { onProgress((i / this.macros.length) * 0.7); await new Promise((r) => setTimeout(r)); }
    }
    this.buildFar();
    onProgress(1);
  }

  /** Bakes DEM normals into a texture so distant, coarse LOD still lights with full-res ridges. */
  private normalTex: THREE.DataTexture | null = null;
  private buildNormalTexture() {
    const t = this.world.terrain;
    const r = t.res, d = t.data, c = t.size / (r - 1);
    const px = new Uint8Array(r * r * 4);
    for (let j = 0; j < r; j++) for (let i = 0; i < r; i++) {
      const l = d[j * r + Math.max(0, i - 1)], rr = d[j * r + Math.min(r - 1, i + 1)];
      const u = d[Math.max(0, j - 1) * r + i], dn = d[Math.min(r - 1, j + 1) * r + i];
      let nx = l - rr, ny = 2 * c, nz = u - dn;
      const inv = 1 / Math.hypot(nx, ny, nz);
      const k = (j * r + i) * 4;
      px[k] = (nx * inv * 0.5 + 0.5) * 255; px[k + 1] = (ny * inv * 0.5 + 0.5) * 255; px[k + 2] = (nz * inv * 0.5 + 0.5) * 255; px[k + 3] = 255;
    }
    this.normalTex?.dispose();
    const tex = new THREE.DataTexture(px, r, r, THREE.RGBAFormat);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    this.normalTex = tex;
    this.uniforms.uNormalTex.value = tex;
    this.uniforms.uTerrainSize.value = t.size;
  }

  private dispose() {
    for (const c of [...this.chunks, ...this.macros]) { c.mesh?.geometry.setIndex(null); c.mesh?.geometry.dispose(); }
    this.chunks = [];
    this.macros = [];
    this.group.clear();
    this.far?.geometry.dispose();
    this.far = null;
  }

  /** Distance-based LOD with a quality bias. */
  private lodFor(c: Chunk, cam: THREE.Vector3, rider?: THREE.Vector3): number {
    const hs = c.size / 2;
    const cxm = c.x0 + hs, czm = c.z0 + hs;
    const dist = (p: THREE.Vector3) => {
      const dx = Math.max(Math.abs(p.x - cxm) - hs, 0);
      const dz = Math.max(Math.abs(p.z - czm) - hs, 0);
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
    const seg = c.seg0 >> lod;
    const n = seg + 1;
    const step = c.size / seg;
    const index = this.indices[Math.round(Math.log2(MAX_SEG / seg))];
    // Heights with a 1-sample border for normals.
    const b = n + 2;
    const H = new Float32Array(b * b);
    // Small features (moguls, bumps, drops) live on a 2 m lattice: only LOD 0
    // can show them; coarser LODs would alias them into noise.
    const hAt = lod === 0 ? (x: number, z: number) => t.heightAt(x, z) : (x: number, z: number) => t.smoothHeightAt(x, z);
    for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) {
      H[j * b + i] = hAt(c.x0 + (i - 1) * step, c.z0 + (j - 1) * step);
    }
    const vcount = n * n + 4 * n;
    const pos = new Float32Array(vcount * 3);
    const nor = new Float32Array(vcount * 3);
    const groom = new Float32Array(vcount);
    const forest = new Float32Array(vcount);
    const ice = new Float32Array(vcount);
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
      ice[k] = t.iceAt(x, z);
      if (h < minY) minY = h; if (h > maxY) maxY = h;
    }
    // Skirt vertices copy their edge vertex, pushed down.
    const drop = 4 + step * 1.5;
    const edgeIdx = (e: number, k: number) => e === 0 ? k : e === 1 ? (n - 1) * n + k : e === 2 ? k * n : k * n + n - 1;
    for (let e = 0; e < 4; e++) for (let k = 0; k < n; k++) {
      const src = edgeIdx(e, k), dst = n * n + e * n + k;
      pos[dst * 3] = pos[src * 3]; pos[dst * 3 + 1] = pos[src * 3 + 1] - drop; pos[dst * 3 + 2] = pos[src * 3 + 2];
      nor[dst * 3] = nor[src * 3]; nor[dst * 3 + 1] = nor[src * 3 + 1]; nor[dst * 3 + 2] = nor[src * 3 + 2];
      groom[dst] = groom[src]; forest[dst] = forest[src]; ice[dst] = ice[src];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('aGroom', new THREE.BufferAttribute(groom, 1));
    geo.setAttribute('aForest', new THREE.BufferAttribute(forest, 1));
    geo.setAttribute('aIce', new THREE.BufferAttribute(ice, 1));
    geo.setIndex(index);
    geo.boundingBox = new THREE.Box3(new THREE.Vector3(c.x0, minY - drop, c.z0), new THREE.Vector3(c.x0 + c.size, maxY, c.z0 + c.size));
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

  /** Real surroundings (or mirrored terrain if not baked) so the horizon has mountains. */
  private farMat = createTerrainMaterial();
  private farNormal: THREE.DataTexture | null = null;
  private buildFar() {
    const t = this.world.terrain;
    const half = t.size / 2;
    const far = this.world.far;
    const outer = far ? far.size / 2 : t.size * 2.5;
    const sampleFar = (x: number, z: number) => {
      if (!far) return t.baseHeight(mirror(x, half), mirror(z, half));
      const r = far.res, c = far.size / (r - 1);
      const gx = Math.min(Math.max((x + far.size / 2) / c, 0), r - 1.001), gz = Math.min(Math.max((z + far.size / 2) / c, 0), r - 1.001);
      const ix = gx | 0, iz = gz | 0, fx = gx - ix, fz = gz - iz, d = far.data, i = iz * r + ix;
      return d[i] * (1 - fx) * (1 - fz) + d[i + 1] * fx * (1 - fz) + d[i + r] * (1 - fx) * fz + d[i + r + 1] * fx * fz;
    };
    const seg = 256;
    const geo = new THREE.PlaneGeometry(outer * 2, outer * 2, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const inside = Math.max(Math.abs(x), Math.abs(z));
      let y = sampleFar(x, z);
      // Under the detailed terrain: sink it so it never pokes through.
      if (inside < half - 300) y = Math.min(y, t.baseHeight(x, z)) - 120;
      else if (inside < half + 400) y = Math.min(y, t.baseHeight(x, z)) - 25; // seam: slightly below the real terrain edge
      p.setY(i, y);
    }
    geo.computeVertexNormals();
    geo.setAttribute('aGroom', new THREE.BufferAttribute(new Float32Array(p.count), 1));
    geo.setAttribute('aForest', new THREE.BufferAttribute(new Float32Array(p.count), 1));
    geo.setAttribute('aIce', new THREE.BufferAttribute(new Float32Array(p.count), 1));
    // Normal texture from the far DEM for crisp distant ridges.
    if (far) {
      const r = far.res, d = far.data, c = far.size / (r - 1);
      const px = new Uint8Array(r * r * 4);
      for (let j = 0; j < r; j++) for (let i = 0; i < r; i++) {
        const nx = d[j * r + Math.max(0, i - 1)] - d[j * r + Math.min(r - 1, i + 1)];
        const nz = d[Math.max(0, j - 1) * r + i] - d[Math.min(r - 1, j + 1) * r + i];
        const ny = 2 * c, inv = 1 / Math.hypot(nx, ny, nz), k = (j * r + i) * 4;
        px[k] = (nx * inv * 0.5 + 0.5) * 255; px[k + 1] = (ny * inv * 0.5 + 0.5) * 255; px[k + 2] = (nz * inv * 0.5 + 0.5) * 255; px[k + 3] = 255;
      }
      this.farNormal?.dispose();
      const tex = new THREE.DataTexture(px, r, r, THREE.RGBAFormat);
      tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
      tex.needsUpdate = true;
      this.farNormal = tex;
      this.farMat.uniforms.uNormalTex.value = tex;
      this.farMat.uniforms.uTerrainSize.value = far.size;
    } else {
      this.farMat.uniforms.uNormalTex.value = this.normalTex;
      this.farMat.uniforms.uTerrainSize.value = t.size;
    }
    const loc = this.world.location;
    this.farMat.uniforms.uSnowLine.value = loc.snowLine;
    this.farMat.uniforms.uTreeLine.value = loc.treeLine;
    this.far = new THREE.Mesh(geo, this.farMat.material);
    this.far.receiveShadow = false;
    this.world.groups.terrain.add(this.far);
  }

  update(dt: number) {
    if (!this.chunks.length) return;
    this.uniforms.uTime.value += dt;
    this.uniforms.uSunDir.value.copy(this.world.sunDirection);
    this.farMat.uniforms.uSunDir.value.copy(this.world.sunDirection);
    this.uniforms.uDetail.value = settings.graphics.quality === 'low' ? 0 : 1;
    const cam = this.engine.camera.position;
    const rider = state.mode === 'menu' || state.mode === 'loading' ? undefined : state.player.position;
    // Far terrain is drawn by 1 km macro chunks; near terrain by 256 m chunks.
    const todo: Chunk[] = [];
    for (const m of this.macros) {
      let minWant = LODS;
      for (const c of m.subs) { c.want = this.lodFor(c, cam, rider); if (c.want < minWant) minWant = c.want; }
      const wantActive = minWant >= 4;
      if (wantActive) {
        m.want = minWant === 4 ? 0 : 1;
        if (m.want !== m.lod) todo.push(m);
        if (!m.active) { m.active = true; m.mesh!.visible = true; for (const c of m.subs) if (c.mesh) c.mesh.visible = false; }
      } else {
        let ready = true;
        for (const c of m.subs) {
          if (c.want !== c.lod) todo.push(c);
          if (c.lod < 0) ready = false;
        }
        // Keep the macro up until every sub-chunk has a mesh (no holes).
        if (ready && m.active) { m.active = false; m.mesh!.visible = false; for (const c of m.subs) c.mesh!.visible = true; }
      }
    }
    if (!todo.length) return;
    todo.sort((a, b) => (a.lod < 0 ? -1 : 0) - (b.lod < 0 ? -1 : 0) || (a.want - a.lod) - (b.want - b.lod) || a.want - b.want);
    const t0 = performance.now();
    for (const c of todo) {
      this.buildChunk(c, c.want);
      if (c.mesh && c.macro) c.mesh.visible = !c.macro.active;
      if (performance.now() - t0 > this.budgetMs) break;
    }
  }

  /** Force-build everything around a point at full detail (after teleport/load). */
  warmup(x: number, z: number) {
    const cam = new THREE.Vector3(x, this.world.terrain.heightAt(x, z) + 2, z);
    for (const m of this.macros) {
      const near = m.subs.some((c) => this.lodFor(c, cam) <= 3);
      if (!near) continue;
      for (const c of m.subs) { const w = this.lodFor(c, cam); if (w !== c.lod && (w <= 1 || c.lod < 0)) this.buildChunk(c, w); }
      m.active = false; m.mesh!.visible = false;
      for (const c of m.subs) c.mesh!.visible = true;
    }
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
