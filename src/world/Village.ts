import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { project } from './geo';
import { mulberry32 } from './noise';
import type { LocationDef } from './WorldAPI';
import type { World } from './World';

/**
 * Base-area villages: a cozy pedestrian street of chalets with snowy roofs and
 * warm glowing windows, lamp posts and a lit tree on the plaza.
 *
 * Kept deliberately simple and data-driven. Shops are plain scenery for now;
 * each one has an id and a door point (see `Village.shops`) so later features
 * (buying hot chocolate, a rental shop, ...) can hook into a specific building.
 * The enterable lodge on the plaza comes from the resort module's lodge list.
 */

export interface VillageDef {
  id: string;
  name: string;
  /** The village street, lat/lon, from the lift plaza outwards. */
  spine: Array<[number, number]>;
  /** Keep trees out within this many metres of the street. */
  clearing: number;
  /** Optional shop names, assigned to buildings along the street in order. */
  shops?: string[];
}

export const VILLAGES: Record<string, VillageDef[]> = {
  whistler: [{
    id: 'whistler-village',
    name: 'Whistler Village',
    // Village Stroll: from Skier's Plaza at the gondola base towards the north-west.
    spine: [[50.1152, -122.9548], [50.1160, -122.9560], [50.1170, -122.9572], [50.1181, -122.9578], [50.1191, -122.9572]],
    clearing: 55,
    shops: ['Ski & Board Rentals', 'Mountain Coffee', 'Hot Chocolate Hut', 'Outfitters', 'Bakery', 'Gift Shop'],
  }],
};

export interface VillageShop {
  id: string;
  name: string;
  /** World point in front of the door, on the street. */
  door: THREE.Vector3;
  /** Heading (yaw) facing the door from the street. */
  heading: number;
}

/** Tree-free areas (world X/Z) for the given location. */
export function villageClearings(loc: LocationDef): Array<{ path: Array<[number, number]>; r: number }> {
  return (VILLAGES[loc.id] ?? []).map((v) => ({ path: v.spine.map(([la, lo]) => project(la, lo, loc.lat, loc.lon)), r: v.clearing }));
}

// Cozy palette, after the reference: navy, warm wood, cream, dusty red, sage.
const WALLS = [0x2f3e5c, 0x8a5a3c, 0xe6d8c0, 0xa0524a, 0x6d8a7a, 0x3e4f6e, 0xb07a52];
const TRIM = 0x3a2a22;
const STONE = 0x8f8b92;
const ROOF_UNDER = 0x4a3a35;
const SNOW = 0xf6f7fb;
const AWNINGS = [0xc85a54, 0x3d6b8f, 0x5d8a6a, 0xd99a4e];

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);

function colored(g: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const ng = g.index ? g.toNonIndexed() : g;
  ng.deleteAttribute('uv');
  const c = new THREE.Color(hex);
  const n = ng.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  ng.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return ng;
}

/** Gable prism: ridge along local X, spanning `w` x `d`, apex `h` above y=0. */
function gable(w: number, d: number, h: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2);
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}

export class Village {
  readonly group = new THREE.Group();
  readonly shops: VillageShop[] = [];
  private solid: THREE.BufferGeometry[] = [];
  private glow: THREE.BufferGeometry[] = [];

  constructor(private world: World, readonly def: VillageDef) {
    this.group.name = `village.${def.id}`;
  }

  build() {
    const loc = this.world.location, T = this.world.terrain;
    const spine = this.def.spine.map(([la, lo]) => project(la, lo, loc.lat, loc.lon));
    const rand = mulberry32(7331);

    // Keep clear of lift lines (and their terminals), runs and resort lodges.
    const lifts = loc.lifts.map((l) => l.path);
    const blocked = (x: number, z: number, r: number) => {
      for (const p of lifts) {
        for (let i = 0; i < p.length - 1; i++) if (segDist(x, z, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]) < r + 14) return true;
        const a = p[0];
        if (Math.hypot(x - a[0], z - a[1]) < r + 30) return true;
      }
      for (const l of loc.lodges) if (Math.hypot(x - l.x, z - l.z) < r + 18) return true;
      for (const run of loc.runs) for (let i = 0; i < run.path.length - 1; i++) {
        const p = run.path;
        if (segDist(x, z, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]) < r + run.width * 0.6) return true;
      }
      return false;
    };

    const placed: Array<{ x: number; z: number; r: number }> = [];
    let shopIdx = 0, b = 0;
    for (let i = 0; i < spine.length - 1; i++) {
      const [ax, az] = spine[i], [bx, bz] = spine[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      const tx = (bx - ax) / len, tz = (bz - az) / len;
      const nx = -tz, nz = tx;
      for (let s = 8; s < len; s += 19 + rand() * 4) {
        const px = ax + tx * s, pz = az + tz * s;
        for (const side of [-1, 1]) {
          const w = 11 + rand() * 6, d = 9 + rand() * 4;
          const off = 6.5 + d / 2;
          const cx = px + nx * side * off, cz = pz + nz * side * off;
          const r = Math.hypot(w, d) / 2;
          if (blocked(cx, cz, r) || placed.some((p) => Math.hypot(p.x - cx, p.z - cz) < p.r + r - 2)) continue;
          placed.push({ x: cx, z: cz, r });
          // Front faces the street.
          const yaw = Math.atan2(-nx * side, -nz * side);
          const name = this.def.shops?.[shopIdx];
          this.building(cx, cz, w, d, yaw, rand, b++, name);
          if (name) {
            const door = new THREE.Vector3(px + nx * side * 5, 0, pz + nz * side * 5);
            door.y = T.heightAt(door.x, door.z);
            this.shops.push({ id: `${this.def.id}.shop${shopIdx}`, name, door, heading: yaw + Math.PI });
            shopIdx++;
          }
        }
        // Lamp posts along the street.
        if (rand() < 0.75) { const ls = rand() < 0.5 ? -1 : 1; this.lamp(px + nx * 5.5 * ls, pz + nz * 5.5 * ls); }
      }
    }
    // A lit tree on the plaza.
    const [p0x, p0z] = spine[0], [p1x, p1z] = spine[1];
    const pl = Math.hypot(p1x - p0x, p1z - p0z) || 1;
    this.plazaTree(p0x + ((p1x - p0x) / pl) * 14, p0z + ((p1z - p0z) / pl) * 14);

    const solid = mergeGeometries(this.solid)!;
    const mesh = new THREE.Mesh(solid, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
    mesh.castShadow = mesh.receiveShadow = true;
    const glow = mergeGeometries(this.glow)!;
    const lit = new THREE.Mesh(glow, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffc46b, emissiveIntensity: 2.2, vertexColors: false }));
    this.group.add(mesh, lit);
    this.solid = []; this.glow = [];
    console.info(`[world] ${this.def.name}: ${placed.length} buildings, ${this.shops.length} shops`);
    return this.group;
  }

  private push(list: THREE.BufferGeometry[], g: THREE.BufferGeometry, hex: number, m: THREE.Matrix4) {
    list.push(colored(g, hex).applyMatrix4(m));
  }

  private building(cx: number, cz: number, w: number, d: number, yaw: number, rand: () => number, n: number, shop?: string) {
    const T = this.world.terrain;
    // Sit on the highest corner; a stone plinth fills down to the lowest.
    const c = Math.cos(yaw), s = Math.sin(yaw);
    let hi = -Infinity, lo = Infinity;
    for (const [lx, lz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2], [0, 0]]) {
      const h = T.heightAt(cx + lx * c + lz * s, cz - lx * s + lz * c);
      hi = Math.max(hi, h); lo = Math.min(lo, h);
    }
    const base = hi + 0.4;
    const floors = 2 + (rand() < 0.45 ? 1 : 0);
    const fh = 3.1;
    const H = floors * fh;
    const wall = WALLS[n % WALLS.length];
    const M = new THREE.Matrix4().compose(new THREE.Vector3(cx, 0, cz), _q.setFromAxisAngle(_up, yaw), new THREE.Vector3(1, 1, 1));
    const at = (x: number, y: number, z: number) => _m.makeTranslation(x, y, z).premultiply(M);

    // Plinth, walls, timber corners.
    const plH = base - lo + 1;
    this.push(this.solid, new THREE.BoxGeometry(w + 0.4, plH, d + 0.4), STONE, at(0, base - plH / 2, 0));
    this.push(this.solid, new THREE.BoxGeometry(w, H, d), wall, at(0, base + H / 2, 0));
    for (const [x, z] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) {
      this.push(this.solid, new THREE.BoxGeometry(0.35, H, 0.35), TRIM, at(x, base + H / 2, z));
    }
    for (let f = 1; f < floors; f++) this.push(this.solid, new THREE.BoxGeometry(w + 0.1, 0.22, d + 0.1), TRIM, at(0, base + f * fh, 0));

    // Roof: dark underside with a thick snow blanket on top, generous overhang.
    const oh = 1.1, rh = d * 0.42;
    this.push(this.solid, gable(w + oh * 2, d + oh * 2, rh), ROOF_UNDER, at(0, base + H, 0));
    this.push(this.solid, gable(w + oh * 2 + 0.1, d + oh * 2 + 0.2, rh + 0.1), SNOW, at(0, base + H + 0.32, 0));
    if (rand() < 0.6) {
      const chx = (rand() - 0.5) * w * 0.6;
      this.push(this.solid, new THREE.BoxGeometry(0.9, 2.2, 0.9), STONE, at(chx, base + H + rh * 0.6, -d * 0.12));
      this.push(this.solid, new THREE.BoxGeometry(1.05, 0.25, 1.05), SNOW, at(chx, base + H + rh * 0.6 + 1.15, -d * 0.12));
    }

    // Windows: warm glow on the front and back, frames in trim colour.
    const cols = Math.max(2, Math.floor(w / 3));
    for (let f = 0; f < floors; f++) {
      for (let k = 0; k < cols; k++) {
        const x = -w / 2 + (k + 0.5) * (w / cols);
        const ground = f === 0;
        const ww = ground ? 1.9 : 1.1, wh = ground ? 1.7 : 1.3;
        const y = base + f * fh + (ground ? 1.35 : 1.6);
        for (const zf of [1, -1]) {
          if (ground && zf === 1 && k === Math.floor(cols / 2)) continue; // door goes here
          this.push(this.solid, new THREE.BoxGeometry(ww + 0.24, wh + 0.24, 0.12), TRIM, at(x, y, zf * (d / 2 + 0.03)));
          this.glow.push(colored(new THREE.BoxGeometry(ww, wh, 0.14), 0xffffff).applyMatrix4(at(x, y, zf * (d / 2 + 0.05))));
        }
      }
    }
    // Door, awning and a little hanging sign for shops.
    const dx = -w / 2 + (Math.floor(cols / 2) + 0.5) * (w / cols);
    this.push(this.solid, new THREE.BoxGeometry(1.3, 2.3, 0.14), 0x5a3b2a, at(dx, base + 1.15, d / 2 + 0.05));
    this.glow.push(colored(new THREE.BoxGeometry(0.9, 0.35, 0.16), 0xffffff).applyMatrix4(at(dx, base + 2.05, d / 2 + 0.06)));
    this.push(this.solid, new THREE.BoxGeometry(w * 0.8, 0.12, 1.4).rotateX(0.25), AWNINGS[n % AWNINGS.length], at(0, base + 2.75, d / 2 + 0.7));
    // Steps from the street up to the door.
    const steps = Math.max(1, Math.ceil((base - lo) / 0.3));
    for (let i = 0; i < Math.min(steps, 6); i++) {
      this.push(this.solid, new THREE.BoxGeometry(2, 0.3, 0.5), STONE, at(dx, base - 0.15 - i * 0.3, d / 2 + 0.45 + i * 0.5));
    }
    if (shop) this.group.add(this.shopSign(shop, M, base, d));

    // Colliders: a row of cylinders along the building.
    const count = Math.max(1, Math.ceil(w / d));
    for (let i = 0; i < count; i++) {
      const lx = -w / 2 + (i + 0.5) * (w / count);
      this.world.obstacles.add({ kind: 'building', x: cx + lx * c, y: base, z: cz - lx * s, radius: d / 2 + 0.3, height: H + rh });
    }
  }

  private shopSign(text: string, M: THREE.Matrix4, base: number, d: number): THREE.Mesh {
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 128;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#6e4a2f'; g.fillRect(0, 0, 512, 128);
    g.fillStyle = '#f7efdf';
    g.beginPath(); g.roundRect(10, 10, 492, 108, 14); g.fill();
    g.fillStyle = '#2d2320';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 54;
    g.font = `bold ${size}px Georgia, serif`;
    while (g.measureText(text).width > 460 && size > 24) { size -= 2; g.font = `bold ${size}px Georgia, serif`; }
    g.fillText(text, 256, 66);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0x332211, emissiveIntensity: 0.4 }));
    mesh.applyMatrix4(new THREE.Matrix4().makeTranslation(0, base + 3.4, d / 2 + 0.12).premultiply(M));
    return mesh;
  }

  private lamp(x: number, z: number) {
    const y = this.world.terrain.heightAt(x, z);
    const M = new THREE.Matrix4().makeTranslation(x, y, z);
    const at = (dx: number, dy: number, dz: number) => _m.makeTranslation(dx, dy, dz).premultiply(M);
    this.push(this.solid, new THREE.CylinderGeometry(0.07, 0.1, 3.4, 6), 0x2b2b33, at(0, 1.7, 0));
    this.push(this.solid, new THREE.ConeGeometry(0.32, 0.3, 6), 0x2b2b33, at(0, 3.75, 0));
    this.push(this.solid, new THREE.ConeGeometry(0.34, 0.12, 6), SNOW, at(0, 3.9, 0));
    this.glow.push(colored(new THREE.SphereGeometry(0.2, 10, 8), 0xffffff).applyMatrix4(at(0, 3.45, 0)));
  }

  private plazaTree(x: number, z: number) {
    const y = this.world.terrain.heightAt(x, z);
    const M = new THREE.Matrix4().makeTranslation(x, y, z);
    const at = (dx: number, dy: number, dz: number) => _m.makeTranslation(dx, dy, dz).premultiply(M);
    this.push(this.solid, new THREE.CylinderGeometry(0.35, 0.45, 2, 8), 0x4e3322, at(0, 1, 0));
    const rand = mulberry32(99);
    for (let i = 0; i < 5; i++) {
      const r = 3.4 - i * 0.6, h = 2.6, yy = 1.6 + i * 1.6;
      this.push(this.solid, new THREE.ConeGeometry(r, h, 12), 0x4f7f88, at(0, yy + h / 2, 0));
      this.push(this.solid, new THREE.ConeGeometry(r * 0.75, h * 0.45, 12), SNOW, at(0, yy + h * 0.8, 0));
      for (let k = 0; k < 8 + (4 - i) * 3; k++) {
        const a = rand() * Math.PI * 2, t = rand();
        const rr = r * (1 - t) * 0.98, yb = yy + t * h;
        this.glow.push(colored(new THREE.SphereGeometry(0.09, 6, 5), 0xffffff).applyMatrix4(at(Math.cos(a) * rr, yb, Math.sin(a) * rr)));
      }
    }
    this.glow.push(colored(new THREE.OctahedronGeometry(0.45), 0xffffff).applyMatrix4(at(0, 1.6 + 5 * 1.6 + 0.6, 0)));
    this.world.obstacles.add({ kind: 'tree', x, y, z, radius: 2.2, height: 10 });
  }
}

export function buildVillages(world: World): THREE.Group {
  const g = new THREE.Group();
  g.name = 'villages';
  for (const def of VILLAGES[world.location.id] ?? []) {
    try { g.add(new Village(world, def).build()); } catch (e) { console.error('[world] village failed', def.id, e); }
  }
  return g;
}
