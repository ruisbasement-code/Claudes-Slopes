import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { LiftDef } from '../data/types';

/**
 * Carrier meshes (chairs, gondola cabins, T-bars) and towers, built from soft
 * rounded primitives and merged into one vertex-coloured geometry each, so a
 * whole lift is drawn as a single InstancedMesh.
 *
 * Art direction: cozy and toy-like rather than industrial. Rounded cushions and
 * cabins, painted (not chrome) steel, a splash of the lift's own colour on
 * every tower, chunky sheave wheels you can read from a distance.
 *
 * Carrier origin = the cable grip; the carrier hangs along -y. The seat faces
 * +z (direction of travel is +z in carrier space).
 */

export function paint(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, color: number, rx = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  return paint(g, color);
}

/** Pillowy rounded box. */
function rbox(w: number, h: number, d: number, x: number, y: number, z: number, color: number, r = 0.08, rx = 0) {
  const rad = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const g = new RoundedBoxGeometry(w, h, d, 2, rad);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  return paint(g, color);
}

function cyl(r: number, h: number, x: number, y: number, z: number, color: number, axis: 'x' | 'y' | 'z' = 'y', seg = 10, r2 = r) {
  const g = new THREE.CylinderGeometry(r2, r, h, seg);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  if (axis === 'z') g.rotateX(Math.PI / 2);
  g.translate(x, y, z);
  return paint(g, color);
}

function sphere(r: number, x: number, y: number, z: number, color: number) {
  const g = new THREE.SphereGeometry(r, 10, 8);
  g.translate(x, y, z);
  return paint(g, color);
}

/** Bent tube through the given points (hanger arms, T-bar poles). */
function tube(pts: [number, number, number][], r: number, color: number, radial = 7) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
  return paint(new THREE.TubeGeometry(curve, Math.max(8, pts.length * 6), r, radial, false), color);
}

/** Sheave / wheel: dark rubber tyre round a light hub, axle along x. */
function wheel(r: number, x: number, y: number, z: number) {
  const tyre = new THREE.TorusGeometry(r * 0.78, r * 0.24, 6, 14);
  tyre.rotateY(Math.PI / 2);
  tyre.translate(x, y, z);
  return [paint(tyre, RUBBER), cyl(r * 0.62, r * 0.38, x, y, z, LIGHT, 'x', 12)];
}

// Soft painted palette
const FRAME = 0x6b7894;   // dusty slate-blue paint
const GRIP = 0x3d4a6b;
const LIGHT = 0xf3f1ec;   // off-white trim
const GLASS = 0xbfdcf0;   // sky-tinted windows
const RUBBER = 0x3a3f52;

export interface CarrierInfo {
  geometry: THREE.BufferGeometry;
  /** Seat positions (carrier space) where a rider's hips go, facing +z. */
  seats: THREE.Vector3[];
  /** Distance from grip to the bottom of the carrier. */
  drop: number;
  /** Width of the carrier across the line (x), for terminal clearances. */
  width: number;
  /** See-through window panes (gondolas), drawn with a transparent material. */
  glass?: THREE.BufferGeometry;
  /** Name plate on both long sides (gondolas). */
  label?: { y: number; halfWidth: number; w: number; h: number };
  /** Cabin floor (gondolas): where riders stand while stepping in and out. */
  floorY?: number;
}

export const SEAT_PITCH = 0.62;
/** Seat cushion height below the grip on chairs (rider hips sit just above). */
export const CHAIR_HANGER = 2.6;

export function chairWidth(seats: number) { return seats * SEAT_PITCH + 0.2; }

export function chairGeometry(seats: number, accent: number): CarrierInfo {
  const width = chairWidth(seats);
  const parts: THREE.BufferGeometry[] = [];
  const H = CHAIR_HANGER;
  const accentDark = new THREE.Color(accent).multiplyScalar(0.72).getHex();
  // grip with a little rounded cap
  parts.push(rbox(0.38, 0.32, 0.55, 0, -0.1, 0, GRIP, 0.1));
  parts.push(rbox(0.3, 0.12, 0.4, 0, 0.1, 0, accent, 0.05));
  // hanger: one smooth bend back over the riders' heads
  parts.push(tube([[0, -0.22, 0], [0, -0.55, -0.2], [0, -1.0, -0.55], [0, -H * 0.6, -0.66], [0, -H - 0.12, -0.66]], 0.06, FRAME));
  // crossbar behind the backrest + rounded end caps
  parts.push(cyl(0.06, width + 0.1, 0, -H - 0.12, -0.66, FRAME, 'x'));
  for (const s of [-1, 1]) parts.push(sphere(0.075, s * (width / 2 + 0.05), -H - 0.12, -0.66, FRAME));
  // individual pillowy cushions, one per rider
  for (let i = 0; i < seats; i++) {
    const x = (i - (seats - 1) / 2) * SEAT_PITCH;
    parts.push(rbox(SEAT_PITCH - 0.07, 0.16, 0.56, x, -H - 0.46, -0.24, accent, 0.07));
    parts.push(rbox(SEAT_PITCH - 0.07, 0.68, 0.14, x, -H - 0.06, -0.57, accent, 0.07, -0.16));
  }
  // seat pan (painted, slightly darker than the cushions so the shape reads)
  parts.push(rbox(width, 0.07, 0.62, 0, -H - 0.57, -0.24, accentDark, 0.03));
  // side frames: armrest + leg down to the pan
  for (const s of [-1, 1]) {
    const x = s * (width / 2 + 0.02);
    parts.push(tube([[x, -H - 0.12, -0.66], [x, -H - 0.2, -0.3], [x, -H - 0.2, 0.0], [x, -H - 0.55, 0.06]], 0.035, FRAME, 6));
    parts.push(rbox(0.09, 0.07, 0.42, x, -H - 0.18, -0.2, LIGHT, 0.03));
  }
  const seatPos: THREE.Vector3[] = [];
  for (let i = 0; i < seats; i++) seatPos.push(new THREE.Vector3((i - (seats - 1) / 2) * SEAT_PITCH, -H - 0.38, -0.2));
  return { geometry: mergeGeometries(parts)!, seats: seatPos, drop: H + 0.62, width: width + 0.2 };
}

/** Safety bar pivot (carrier space) and its raised / lowered angles. */
export const BAR_PIVOT = new THREE.Vector3(0, -2.42, -0.5);
export const BAR_DOWN = 0.24;
export const BAR_UP = -1.65;

/** The safety bar is a separate mesh so the ridden chair can animate it. Pivot at the hanger. */
export function safetyBarGeometry(seats: number): THREE.BufferGeometry {
  const width = chairWidth(seats);
  const parts = [
    tube([[-width / 2, 0, 0], [-width / 2, 0.02, 0.6], [-width / 2 + 0.15, 0, 0.85]], 0.032, FRAME, 6),
    tube([[width / 2, 0, 0], [width / 2, 0.02, 0.6], [width / 2 - 0.15, 0, 0.85]], 0.032, FRAME, 6),
    cyl(0.032, width - 0.3, 0, 0, 0.85, FRAME, 'x'),
    // padded grab bar
    cyl(0.05, width * 0.5, 0, 0, 0.85, RUBBER, 'x'),
    // footrest hanging from the bar
    cyl(0.03, 0.85, -width * 0.3, -0.425, 0.9, FRAME),
    cyl(0.03, 0.85, width * 0.3, -0.425, 0.9, FRAME),
    rbox(width * 0.78, 0.06, 0.24, 0, -0.85, 0.95, RUBBER, 0.03),
  ];
  return mergeGeometries(parts)!;
}

export function gondolaGeometry(cap: number, accent: number): CarrierInfo {
  const big = cap > 12; // Peak 2 Peak style
  const W = big ? 2.7 : 1.9, D = big ? 3.8 : 2.1, H = big ? 2.45 : 2.2;
  const hanger = big ? 3.2 : 2.6;
  const parts: THREE.BufferGeometry[] = [];
  // grip carriage + arm
  parts.push(rbox(0.5, 0.38, big ? 1.6 : 0.7, 0, -0.1, 0, GRIP, 0.12));
  parts.push(rbox(0.36, 0.12, big ? 1.2 : 0.5, 0, 0.12, 0, accent, 0.05));
  parts.push(tube([[0, -0.25, 0], [0.0, -hanger * 0.5, 0], [0, -hanger - 0.1, 0]], 0.08, FRAME));
  const top = -hanger - 0.2;
  const floor = top - H;
  // roof: soft white cap with the accent on top
  parts.push(rbox(W + 0.06, 0.3, D + 0.06, 0, top - 0.12, 0, LIGHT, 0.14));
  parts.push(rbox(W * 0.55, 0.14, D * 0.6, 0, top + 0.06, 0, accent, 0.06));
  // window band frame: corner posts + mullions (the panes are a separate see-through mesh)
  const winH = H * 0.46;
  const winY = top - 0.26 - winH / 2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1])
    parts.push(cyl(0.08, winH + 0.08, sx * (W / 2 - 0.08), winY, sz * (D / 2 - 0.08), accent));
  for (const sx of [-1, 1]) parts.push(box(0.06, winH, 0.07, sx * (W / 2 - 0.02), winY, 0, accent));
  for (const sz of [-1, 1]) parts.push(box(0.07, winH, 0.06, 0, winY, sz * (D / 2 - 0.02), accent));
  // lower body as an open shell (walls + floor), so you can sit inside it
  const lowH = H - winH - 0.26;
  const lowY = floor + lowH / 2;
  const t = 0.08;
  for (const sx of [-1, 1]) parts.push(rbox(t, lowH, D - 0.1, sx * (W / 2 - t / 2), lowY, 0, accent, 0.03));
  for (const sz of [-1, 1]) parts.push(rbox(W - 0.1, lowH, t, 0, lowY, sz * (D / 2 - t / 2), accent, 0.03));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push(cyl(0.1, lowH, sx * (W / 2 - 0.1), lowY, sz * (D / 2 - 0.1), accent));
  parts.push(rbox(W, 0.1, D, 0, floor + 0.05, 0, GRIP, 0.04));
  // white sill stripe all round
  for (const sx of [-1, 1]) parts.push(box(0.04, 0.1, D - 0.1, sx * (W / 2 + 0.01), floor + lowH - 0.08, 0, LIGHT));
  for (const sz of [-1, 1]) parts.push(box(W - 0.1, 0.1, 0.04, 0, floor + lowH - 0.08, sz * (D / 2 + 0.01), LIGHT));
  // sliding doors on both long sides (seams + handles)
  for (const sx of [-1, 1]) {
    parts.push(box(0.03, H - 0.4, 0.03, sx * (W / 2 + 0.02), floor + (H - 0.4) / 2 + 0.1, 0, GRIP));
    parts.push(box(0.04, 0.05, 0.24, sx * (W / 2 + 0.03), floor + lowH * 0.7, 0.2, LIGHT));
  }
  // ski racks on both ends with a couple of pairs of skis in them
  const skiCols = [0xf2b84b, 0x7fa6e0, 0xf59a7a, 0x9a7fd1];
  for (const sz of [-1, 1]) {
    const z = sz * (D / 2 + 0.12);
    parts.push(box(W * 0.8, 0.06, 0.12, 0, floor + 0.35, z, FRAME));
    parts.push(box(W * 0.8, 0.06, 0.12, 0, floor + lowH + 0.3, z, FRAME));
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * W * 0.45;
      const col = skiCols[(i + (sz > 0 ? 2 : 0)) % skiCols.length];
      for (const o of [-0.05, 0.05]) parts.push(rbox(0.08, 1.6, 0.025, x + o, floor + 0.85, z + sz * 0.05, col, 0.01));
    }
  }
  // cushioned benches against both ends, facing each other
  const seatY = floor + 0.5;
  for (const s of [-1, 1]) {
    parts.push(rbox(W - 0.3, 0.12, 0.45, 0, seatY - 0.07, s * (D / 2 - 0.33), LIGHT, 0.05));
    parts.push(rbox(W - 0.3, 0.5, 0.1, 0, seatY + 0.25, s * (D / 2 - 0.13), LIGHT, 0.04));
  }
  const seatPos: THREE.Vector3[] = [];
  const n = Math.min(cap, big ? 8 : 4);
  const perRow = Math.ceil(n / 2);
  for (let i = 0; i < n; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2) - (perRow - 1) / 2;
    const spacing = perRow > 1 ? Math.min(0.62, (W - 0.6) / (perRow - 1)) : 0;
    seatPos.push(new THREE.Vector3(row * spacing, seatY, side * (D / 2 - 0.36)));
  }
  // see-through window panes
  const glass = paint(new RoundedBoxGeometry(W - 0.06, winH, D - 0.06, 2, 0.1).translate(0, winY, 0), GLASS);
  return {
    geometry: mergeGeometries(parts)!, seats: seatPos, drop: hanger + H + 0.2, width: W, glass,
    label: { y: floor + lowH * 0.45, halfWidth: W / 2 + 0.03, w: Math.min(D * 0.7, 2.2), h: Math.min(D * 0.7, 2.2) / 4 },
    floorY: floor + 0.1,
  };
}

export function tbarGeometry(): CarrierInfo {
  const parts = [
    rbox(0.28, 0.28, 0.34, 0, -0.1, 0, GRIP, 0.08),
    rbox(0.26, 0.7, 0.26, 0, -0.5, 0, 0xf2c14e, 0.1), // spring box (friendly yellow)
    tube([[0, -0.85, 0], [0, -2.5, 0.03], [0, -4.3, 0.05]], 0.035, FRAME, 6),
    cyl(0.045, 1.1, 0, -4.3, 0.05, FRAME, 'x'),
    sphere(0.06, -0.55, -4.3, 0.05, RUBBER), sphere(0.06, 0.55, -4.3, 0.05, RUBBER),
    cyl(0.07, 0.5, -0.3, -4.3, 0.05, RUBBER, 'x'), cyl(0.07, 0.5, 0.3, -4.3, 0.05, RUBBER, 'x'),
  ];
  return { geometry: mergeGeometries(parts)!, seats: [new THREE.Vector3(0.35, -4.95, 0.25)], drop: 4.4, width: 1.2 };
}

export function carrierFor(def: LiftDef): CarrierInfo {
  if (def.kind === 'gondola') return gondolaGeometry(def.seats, def.color);
  if (def.kind === 'tbar' || def.kind === 'carpet') return tbarGeometry();
  return chairGeometry(def.seats, def.color);
}

/**
 * Tapered tube tower with a T-head crossarm, rubber-tyred sheave trains, a
 * small catwalk and the lift's colour as a band near the top. Origin at
 * ground; the rope rests on top of the sheaves at +height.
 */
export function towerGeometry(height: number, gauge: number, gondola: boolean, accent: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const r = gondola ? 0.5 : 0.32;
  const headY = height - 0.55;
  // footing poking out of the snow
  parts.push(rbox(r * 3.4, 1.2, r * 3.4, 0, 0.6, 0, 0xb4b8d2, 0.12));
  // shaft (slight taper)
  const shaft = new THREE.CylinderGeometry(r * 0.72, r, headY, 12);
  shaft.translate(0, headY / 2, 0);
  parts.push(paint(shaft, FRAME));
  // painted bands in the lift colour
  parts.push(cyl(r * 0.8, 0.7, 0, headY - 0.9, 0, accent, 'y', 12, r * 0.78));
  parts.push(cyl(r * 0.96, 0.25, 0, 2.2, 0, accent, 'y', 12, r * 0.95));
  // T-head: crossarm with rounded ends
  const arm = gauge + 1.0;
  parts.push(rbox(arm, 0.42, 0.5, 0, headY, 0, FRAME, 0.15));
  parts.push(rbox(0.7, 0.7, 0.7, 0, headY - 0.1, 0, FRAME, 0.15));
  // catwalk under the arm
  parts.push(box(arm, 0.06, 0.9, 0, headY - 0.45, 0.55, 0x8e98b4));
  for (let k = 0; k < 7; k++) parts.push(cyl(0.025, 0.55, -arm / 2 + (k / 6) * arm, headY - 0.17, 0.98, LIGHT));
  parts.push(cyl(0.03, arm, 0, headY + 0.1, 0.98, LIGHT, 'x'));
  // sheave trains: a beam with chunky wheels; the rope rests on top
  const nWheels = gondola ? 6 : 4;
  const wr = gondola ? 0.24 : 0.2;
  const len = nWheels * wr * 2.4;
  for (const s of [-1, 1]) {
    const x = s * gauge / 2;
    parts.push(box(0.12, 0.6, 0.18, x + s * 0.17, headY + 0.15, 0, FRAME));
    // rocker beam beside the wheels (outboard), the hanger post connects it to the arm
    parts.push(rbox(0.12, 0.2, len + 0.2, x + s * 0.17, height - wr, 0, FRAME, 0.06));
    for (let k = 0; k < nWheels; k++) {
      const z = (k - (nWheels - 1) / 2) * wr * 2.3;
      parts.push(...wheel(wr, x, height - wr, z));
    }
  }
  // ladder up the shaft
  parts.push(box(0.04, headY - 1.2, 0.04, r * 0.75 + 0.12, (headY + 1.2) / 2, -0.17, 0x8e98b4));
  parts.push(box(0.04, headY - 1.2, 0.04, r * 0.75 + 0.12, (headY + 1.2) / 2, 0.17, 0x8e98b4));
  for (let y = 1.6; y < headY - 0.3; y += 0.6) parts.push(box(0.04, 0.03, 0.34, r * 0.75 + 0.12, y, 0, 0x8e98b4));
  return mergeGeometries(parts)!;
}

/**
 * A tube following a polyline (the haul rope), so the cable has real
 * thickness and shading up close instead of a 1-pixel line.
 */
export function ropeGeometry(points: THREE.Vector3[], radius: number, closed: boolean): THREE.BufferGeometry {
  const radial = 5;
  const n = points.length;
  const pos = new Float32Array(n * radial * 3);
  const nor = new Float32Array(n * radial * 3);
  const idx: number[] = [];
  const t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) {
    const p0 = points[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const p1 = points[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    t.subVectors(p1, p0).normalize();
    a.crossVectors(t, up);
    if (a.lengthSq() < 1e-6) a.set(1, 0, 0);
    a.normalize();
    b.crossVectors(a, t).normalize();
    for (let k = 0; k < radial; k++) {
      const ang = (k / radial) * Math.PI * 2;
      const c = Math.cos(ang), s = Math.sin(ang);
      const nx = a.x * c + b.x * s, ny = a.y * c + b.y * s, nz = a.z * c + b.z * s;
      const o = (i * radial + k) * 3;
      pos[o] = points[i].x + nx * radius; pos[o + 1] = points[i].y + ny * radius; pos[o + 2] = points[i].z + nz * radius;
      nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz;
    }
  }
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const i2 = (i + 1) % n;
    for (let k = 0; k < radial; k++) {
      const k2 = (k + 1) % radial;
      const A = i * radial + k, B = i * radial + k2, C = i2 * radial + k, D = i2 * radial + k2;
      idx.push(A, C, B, B, C, D);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
