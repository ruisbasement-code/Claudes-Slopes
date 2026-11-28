import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { LiftDef } from '../data/types';

/**
 * Carrier meshes (chairs, gondola cabins, T-bars) built from primitives and
 * merged into one vertex-coloured geometry each, so a whole lift is drawn as a
 * single InstancedMesh. Origin = the cable grip; the carrier hangs along -y.
 * The seat faces +z (direction of travel is +z in carrier space).
 */

function paint(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  g.deleteAttribute('uv');
  return g;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, color: number, rx = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  return paint(g, color);
}

function cyl(r: number, h: number, x: number, y: number, z: number, color: number, axis: 'x' | 'y' | 'z' = 'y', seg = 8) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  if (axis === 'z') g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  return paint(g, color);
}

const STEEL = 0x8a9097;
const DARK = 0x2a2d31;

export interface CarrierInfo {
  geometry: THREE.BufferGeometry;
  /** Seat positions (carrier space) where a rider's hips go, facing +z. */
  seats: THREE.Vector3[];
  /** Distance from grip to the bottom of the carrier. */
  drop: number;
}

export function chairGeometry(seats: number, accent: number): CarrierInfo {
  const width = seats * 0.62 + 0.2;
  const parts: THREE.BufferGeometry[] = [];
  const hangerH = 2.6;
  // grip + hanger arm (curves back over the riders)
  parts.push(box(0.35, 0.3, 0.5, 0, -0.1, 0, DARK));
  parts.push(cyl(0.05, hangerH, 0, -hangerH / 2 - 0.2, -0.55, STEEL));
  parts.push(cyl(0.05, 0.6, 0, -0.25, -0.28, STEEL, 'z'));
  // crossbar
  parts.push(cyl(0.05, width, 0, -hangerH - 0.15, -0.55, STEEL, 'x'));
  // seat + back cushions
  parts.push(box(width, 0.12, 0.55, 0, -hangerH - 0.45, -0.25, accent));
  parts.push(box(width, 0.7, 0.1, 0, -hangerH - 0.05, -0.55, accent, -0.15));
  // seat frame
  parts.push(box(width, 0.05, 0.6, 0, -hangerH - 0.53, -0.25, STEEL));
  // side arms
  for (const s of [-1, 1]) parts.push(cyl(0.035, 0.6, s * width / 2, -hangerH - 0.25, -0.3, STEEL, 'z'));
  const seatPos: THREE.Vector3[] = [];
  for (let i = 0; i < seats; i++) seatPos.push(new THREE.Vector3((i - (seats - 1) / 2) * 0.62, -hangerH - 0.38, -0.2));
  return { geometry: mergeGeometries(parts)!, seats: seatPos, drop: hangerH + 0.6 };
}

/** The safety bar is a separate mesh so the ridden chair can animate it. Pivot at the hanger. */
export function safetyBarGeometry(seats: number): THREE.BufferGeometry {
  const width = seats * 0.62 + 0.2;
  const parts = [
    cyl(0.03, width, 0, 0, 0.85, STEEL, 'x'),
    cyl(0.03, 0.85, -width / 2, 0, 0.425, STEEL, 'z'),
    cyl(0.03, 0.85, width / 2, 0, 0.425, STEEL, 'z'),
    // footrest hanging from the bar
    cyl(0.025, width * 0.8, 0, -0.85, 0.95, STEEL, 'x'),
    cyl(0.025, 0.85, -width * 0.3, -0.425, 0.9, STEEL),
    cyl(0.025, 0.85, width * 0.3, -0.425, 0.9, STEEL),
  ];
  return mergeGeometries(parts)!;
}

export function gondolaGeometry(cap: number, accent: number): CarrierInfo {
  const big = cap > 12; // Peak 2 Peak style
  const W = big ? 2.6 : 1.7, D = big ? 3.6 : 1.9, H = big ? 2.3 : 1.95;
  const hanger = big ? 3.2 : 2.6;
  const parts: THREE.BufferGeometry[] = [];
  parts.push(box(0.45, 0.35, big ? 1.6 : 0.6, 0, -0.1, 0, DARK));
  parts.push(cyl(0.07, hanger, 0, -hanger / 2 - 0.2, 0, STEEL));
  const top = -hanger - 0.2;
  // roof
  parts.push(box(W, 0.18, D, 0, top - 0.09, 0, accent));
  parts.push(box(W * 0.6, 0.12, D * 0.7, 0, top + 0.02, 0, STEEL));
  // window band (dark glass)
  const winH = H * 0.5;
  parts.push(box(W - 0.02, winH, D - 0.02, 0, top - 0.18 - winH / 2, 0, 0x1b2a38));
  // pillars
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    parts.push(box(0.1, winH, 0.1, sx * (W / 2 - 0.04), top - 0.18 - winH / 2, sz * (D / 2 - 0.04), accent));
  // lower body
  const lowH = H - winH - 0.18;
  parts.push(box(W, lowH, D, 0, top - 0.18 - winH - lowH / 2, 0, accent));
  // floor trim
  parts.push(box(W + 0.04, 0.06, D + 0.04, 0, top - H, 0, DARK));
  const seatY = top - H + 0.45;
  const seatPos: THREE.Vector3[] = [];
  const n = Math.min(cap, big ? 6 : 4);
  for (let i = 0; i < n; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2) - (Math.ceil(n / 2) - 1) / 2;
    seatPos.push(new THREE.Vector3(row * 0.6, seatY, side * (D / 2 - 0.35)));
  }
  // benches
  for (const s of [-1, 1]) parts.push(box(W - 0.3, 0.08, 0.4, 0, seatY - 0.05, s * (D / 2 - 0.3), 0x3b3f44));
  return { geometry: mergeGeometries(parts)!, seats: seatPos, drop: hanger + H + 0.2 };
}

export function tbarGeometry(): CarrierInfo {
  const parts = [
    box(0.25, 0.25, 0.3, 0, -0.1, 0, DARK),
    cyl(0.06, 0.6, 0, -0.45, 0, 0xd8d8d8, 'y', 10), // spring box
    cyl(0.03, 3.6, 0, -2.5, 0.05, STEEL),
    cyl(0.04, 1.1, 0, -4.3, 0.05, STEEL, 'x'),
  ];
  return { geometry: mergeGeometries(parts)!, seats: [new THREE.Vector3(0.35, -4.95, 0.25)], drop: 4.4 };
}

export function carrierFor(def: LiftDef): CarrierInfo {
  if (def.kind === 'gondola') return gondolaGeometry(def.seats, def.color);
  if (def.kind === 'tbar' || def.kind === 'carpet') return tbarGeometry();
  return chairGeometry(def.seats, def.color);
}

/** Lattice/tube tower with crossarm and sheave trains. Origin at ground; cable at +height. */
export function towerGeometry(height: number, gauge: number, gondola: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const r = gondola ? 0.55 : 0.35;
  const t = new THREE.CylinderGeometry(r * 0.75, r, height, 10);
  t.translate(0, height / 2, 0);
  parts.push(paint(t, 0x6f767d));
  parts.push(box(gauge + 1.2, 0.35, 0.5, 0, height - 0.1, 0, 0x6f767d));
  for (const s of [-1, 1]) {
    parts.push(box(0.25, 0.25, 2.6, s * gauge / 2, height + 0.15, 0, DARK));
    for (let k = -1; k <= 1; k++) parts.push(cyl(0.16, 0.12, s * gauge / 2, height + 0.15, k * 0.8, 0x222222, 'x', 10));
  }
  // maintenance ladder hint + footing
  parts.push(box(0.35, height, 0.05, r + 0.1, height / 2, 0, 0x555a60));
  parts.push(box(r * 3.2, 0.6, r * 3.2, 0, 0.1, 0, 0x9a9a95));
  return mergeGeometries(parts)!;
}
