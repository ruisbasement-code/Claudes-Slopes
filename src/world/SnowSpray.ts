import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import { bus } from '../core/EventBus';
import { state } from '../core/GameState';
import { settings } from '../core/Settings';
import type { SurfaceType } from '../core/types';
import type { World } from './World';

/**
 * Snow kicked up by the rider and the grooves they leave behind. Reads only
 * `state.player` (written by src/player), so it needs no hooks in the player.
 *
 * - Cruising: a light dusting off the ski tails, more in powder.
 * - Carving: a fan of snow thrown to the outside of the turn, scaled by how hard
 *   the turn is (lateral acceleration).
 * - Stopping: a big hockey-stop spray in the direction of travel, scaled by
 *   how hard the rider is slowing down.
 * - Landing: a soft ring puff.
 * - Tracks: two ski grooves (or one board groove) that slowly fade.
 *
 * Stylized on purpose: round, soft puffs that grow and fade like little clouds.
 */

const MAX_P = 1600;
const GRAV = 6.5;           // floaty snow
const TRACK_SEGS = 1400;    // per groove
const TRACK_STEP = 0.35;    // metres between track points
const TRACK_LIFE = 90;      // seconds until a groove fades out

const SURFACE_SPRAY: Record<SurfaceType, number> = {
  powder: 1.6, groomed: 1, packed: 0.85, trail: 0.85, ice: 0.25, tree: 0.7, rock: 0,
};
const SURFACE_TRACK: Record<SurfaceType, number> = {
  powder: 1, groomed: 0.55, packed: 0.6, trail: 0.6, ice: 0.15, tree: 0.7, rock: 0,
};

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

class Particles {
  readonly points: THREE.Points;
  private pos = new Float32Array(MAX_P * 3);
  private vel = new Float32Array(MAX_P * 3);
  private age = new Float32Array(MAX_P);
  private life = new Float32Array(MAX_P);
  private size0 = new Float32Array(MAX_P);
  private size = new Float32Array(MAX_P);
  private alpha = new Float32Array(MAX_P);
  private alive = 0;
  private geo = new THREE.BufferGeometry();
  readonly mat: THREE.ShaderMaterial;

  constructor() {
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uScale: { value: 500 }, uSun: { value: new THREE.Vector3(0, 1, 0) } },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uScale;
        varying float vA;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = max(-mv.z, 0.05);
          vA = aAlpha * smoothstep(0.25, 1.2, d);
          gl_PointSize = aSize * uScale / d;
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float r = length(c);
          float a = smoothstep(0.5, 0.0, r);
          a = a * a * vA;
          if (a < 0.01) discard;
          // Soft "lit from above" shading so each puff reads as a little cloud.
          float top = 0.5 - c.y;
          vec3 col = mix(vec3(1.55, 1.62, 1.85), vec3(2.3, 2.25, 2.15), smoothstep(0.1, 0.9, top));
          gl_FragColor = vec4(col, a);
        }`,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 9;
  }

  clear() { this.alive = 0; this.geo.setDrawRange(0, 0); }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number) {
    if (this.alive >= MAX_P) return;
    const i = this.alive++;
    const i3 = i * 3;
    this.pos[i3] = x; this.pos[i3 + 1] = y; this.pos[i3 + 2] = z;
    this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
    this.age[i] = 0; this.life[i] = life; this.size0[i] = size;
  }

  update(dt: number, ground: (x: number, z: number) => number) {
    const drag = Math.exp(-2.4 * dt);
    let i = 0;
    while (i < this.alive) {
      const a = (this.age[i] += dt);
      const L = this.life[i];
      if (a >= L) {
        // swap-remove with the last live particle
        const j = --this.alive;
        if (i !== j) {
          const i3 = i * 3, j3 = j * 3;
          for (let k = 0; k < 3; k++) { this.pos[i3 + k] = this.pos[j3 + k]; this.vel[i3 + k] = this.vel[j3 + k]; }
          this.age[i] = this.age[j]; this.life[i] = this.life[j]; this.size0[i] = this.size0[j];
        }
        continue;
      }
      const i3 = i * 3;
      this.vel[i3] *= drag; this.vel[i3 + 2] *= drag;
      this.vel[i3 + 1] = this.vel[i3 + 1] * drag - GRAV * dt;
      this.pos[i3] += this.vel[i3] * dt;
      this.pos[i3 + 1] += this.vel[i3 + 1] * dt;
      this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      // Settle on the snow instead of falling through it (checked every few frames' worth).
      if (this.vel[i3 + 1] < 0) {
        const g = ground(this.pos[i3], this.pos[i3 + 2]) + 0.05;
        if (this.pos[i3 + 1] < g) {
          this.pos[i3 + 1] = g;
          this.vel[i3] *= 0.5; this.vel[i3 + 1] = 0; this.vel[i3 + 2] *= 0.5;
        }
      }
      const t = a / L;
      this.size[i] = this.size0[i] * (0.6 + 1.6 * Math.sqrt(t));
      this.alpha[i] = Math.min(1, a * 12) * (1 - t) * (1 - t) * 0.9;
      i++;
    }
    this.geo.setDrawRange(0, this.alive);
    for (const n of ['position', 'aSize', 'aAlpha']) {
      const attr = this.geo.getAttribute(n) as THREE.BufferAttribute;
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, this.alive * attr.itemSize);
      attr.needsUpdate = true;
    }
  }
}

/** One fading groove in the snow, kept as a ring buffer of quads. */
class Groove {
  readonly mesh: THREE.Mesh;
  private pos = new Float32Array(TRACK_SEGS * 4 * 3);
  private born = new Float32Array(TRACK_SEGS * 4);
  private depth = new Float32Array(TRACK_SEGS * 4);
  private side = new Float32Array(TRACK_SEGS * 4);
  private geo = new THREE.BufferGeometry();
  private head = 0;
  private last: { lx: number; ly: number; lz: number; rx: number; ry: number; rz: number; x: number; z: number; t: number; d: number } | null = null;

  constructor(mat: THREE.Material) {
    const idx = new Uint32Array(TRACK_SEGS * 6);
    for (let s = 0; s < TRACK_SEGS; s++) {
      const v = s * 4, k = s * 6;
      idx[k] = v; idx[k + 1] = v + 2; idx[k + 2] = v + 1;
      idx[k + 3] = v + 1; idx[k + 4] = v + 2; idx[k + 5] = v + 3;
    }
    for (let s = 0; s < TRACK_SEGS; s++) { this.side[s * 4] = this.side[s * 4 + 2] = 0; this.side[s * 4 + 1] = this.side[s * 4 + 3] = 1; }
    this.born.fill(-1e9);
    this.geo.setIndex(new THREE.BufferAttribute(idx, 1));
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aBorn', new THREE.BufferAttribute(this.born, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aDepth', new THREE.BufferAttribute(this.depth, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aSide', new THREE.BufferAttribute(this.side, 1));
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }

  clear() {
    this.born.fill(-1e9);
    this.head = 0; this.last = null;
    (this.geo.getAttribute('aBorn') as THREE.BufferAttribute).needsUpdate = true;
  }

  break() { this.last = null; }

  /** Add a point at (x,z); `rx,rz` is the unit sideways direction, `w` the groove width. */
  add(x: number, z: number, rx: number, rz: number, w: number, depth: number, time: number, ground: (x: number, z: number) => number) {
    const hw = w * 0.5;
    const lx = x - rx * hw, lz = z - rz * hw, qx = x + rx * hw, qz = z + rz * hw;
    const p = { lx, ly: ground(lx, lz) + 0.03, lz, rx: qx, ry: ground(qx, qz) + 0.03, rz: qz, x, z, t: time, d: depth };
    const L = this.last;
    if (!L) { this.last = p; return; }
    const dx = x - L.x, dz = z - L.z;
    const d2 = dx * dx + dz * dz;
    if (d2 > 25) { this.last = p; return; } // teleport / respawn: start a new groove
    if (d2 < TRACK_STEP * TRACK_STEP) return;
    const s = this.head;
    const v = s * 4, v3 = v * 3;
    const P = this.pos;
    P[v3] = L.lx; P[v3 + 1] = L.ly; P[v3 + 2] = L.lz;
    P[v3 + 3] = L.rx; P[v3 + 4] = L.ry; P[v3 + 5] = L.rz;
    P[v3 + 6] = p.lx; P[v3 + 7] = p.ly; P[v3 + 8] = p.lz;
    P[v3 + 9] = p.rx; P[v3 + 10] = p.ry; P[v3 + 11] = p.rz;
    this.born[v] = this.born[v + 1] = L.t;
    this.born[v + 2] = this.born[v + 3] = p.t;
    this.depth[v] = this.depth[v + 1] = L.d;
    this.depth[v + 2] = this.depth[v + 3] = p.d;
    this.head = (s + 1) % TRACK_SEGS;
    this.last = p;
    for (const [n, size] of [['position', 12], ['aBorn', 4], ['aDepth', 4]] as const) {
      const attr = this.geo.getAttribute(n) as THREE.BufferAttribute;
      attr.clearUpdateRanges();
      attr.addUpdateRange(v * attr.itemSize, size);
      attr.needsUpdate = true;
    }
  }
}

export class SnowSpray {
  private parts = new Particles();
  private grooves: Groove[];
  private trackMat: THREE.ShaderMaterial;
  private time = 0;
  private lastDir = 0;
  private lastSpeed = 0;
  private turnRate = 0;
  private decel = 0;
  private wasActive = false;
  private carry = { cruise: 0, carve: 0, stop: 0 };
  private surface: SurfaceType = 'powder';
  private surfaceTimer = 0;

  constructor(private engine: Engine, private world: World) {
    this.trackMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      // Multiply onto the snow so the groove is a soft shadow in any light.
      blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor,
      uniforms: { uTime: { value: 0 }, uLife: { value: TRACK_LIFE } },
      vertexShader: /* glsl */ `
        attribute float aBorn;
        attribute float aDepth;
        attribute float aSide;
        uniform float uTime, uLife;
        varying float vFade;
        varying float vSide;
        varying float vDist;
        void main(){
          float age = uTime - aBorn;
          vFade = aDepth * (1.0 - smoothstep(uLife * 0.4, uLife, age));
          vSide = aSide;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vFade;
        varying float vSide;
        varying float vDist;
        void main(){
          // Rounded groove profile: darkest in the middle, soft edges.
          float x = abs(vSide - 0.5) * 2.0;
          float groove = 1.0 - x * x;
          float a = groove * vFade * (1.0 - smoothstep(60.0, 140.0, vDist));
          vec3 tint = vec3(0.72, 0.78, 0.92);
          gl_FragColor = vec4(mix(vec3(1.0), tint, a), 1.0);
        }`,
    });
    this.grooves = [new Groove(this.trackMat), new Groove(this.trackMat)];
    const g = world.groups.persistent;
    g.add(this.parts.points);
    for (const gr of this.grooves) g.add(gr.mesh);
    const reset = () => { this.parts.clear(); for (const gr of this.grooves) gr.clear(); this.wasActive = false; };
    bus.on('location:loaded', reset);
    bus.on('player:impact', (e) => { if (e.kind === 'landing') this.landing(e.strength); });
  }

  private ground = (x: number, z: number) => this.world.terrain.heightAt(x, z);

  private landing(strength: number) {
    const p = state.player;
    if (!this.world.terrain || (p.mode !== 'ski' && p.mode !== 'snowboard')) return;
    const k = SURFACE_SPRAY[this.surface];
    const n = Math.round((12 + 30 * Math.min(1, strength)) * k * this.quality());
    const y = this.ground(p.position.x, p.position.z) + 0.1;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = rand(1.5, 3.5);
      this.parts.emit(p.position.x + Math.cos(a) * 0.3, y, p.position.z + Math.sin(a) * 0.3,
        Math.cos(a) * s + p.velocity.x * 0.3, rand(1, 2.5), Math.sin(a) * s + p.velocity.z * 0.3, rand(0.25, 0.5), rand(0.7, 1.3));
    }
  }

  private quality() { return settings.graphics.quality === 'low' ? 0.5 : 1; }

  update(dt: number) {
    if (!this.world.terrain || dt <= 0) return;
    this.time += dt;
    this.trackMat.uniforms.uTime.value = this.time;
    const cam = this.engine.camera;
    const h = this.engine.renderer.domElement.height || window.innerHeight;
    this.parts.mat.uniforms.uScale.value = h * 0.5 * cam.projectionMatrix.elements[5];

    const p = state.player;
    const riding = state.mode === 'playing' && (p.mode === 'ski' || p.mode === 'snowboard');
    const active = riding && p.grounded;
    const vx = p.velocity.x, vz = p.velocity.z;
    const speed = Math.hypot(vx, vz);

    this.surfaceTimer -= dt;
    if (riding && this.surfaceTimer <= 0) { this.surfaceTimer = 0.2; this.surface = this.world.terrain.surfaceAt(p.position.x, p.position.z); }

    if (!active) {
      if (this.wasActive) for (const g of this.grooves) g.break();
      this.wasActive = false;
      this.lastSpeed = speed;
      this.turnRate = this.decel = 0;
      this.parts.update(dt, this.ground);
      return;
    }

    // How hard are we turning / slowing? Smoothed so a single noisy frame doesn't puff.
    const dir = speed > 0.5 ? Math.atan2(-vx, -vz) : this.lastDir;
    const rawTurn = this.wasActive && speed > 0.5 ? wrap(dir - this.lastDir) / dt : 0;
    const rawDecel = this.wasActive ? Math.max(0, (this.lastSpeed - speed) / dt) : 0;
    const k = 1 - Math.exp(-10 * dt);
    this.turnRate += (rawTurn - this.turnRate) * k;
    this.decel += (rawDecel - this.decel) * k;
    this.lastDir = dir; this.lastSpeed = speed;
    this.wasActive = true;

    const surf = SURFACE_SPRAY[this.surface] * this.quality();
    const board = p.mode === 'snowboard';
    const hd = p.heading;
    // forward / right of the rider (heading 0 faces -Z)
    const fx = -Math.sin(hd), fz = -Math.cos(hd);
    const rx = -fz, rz = fx;
    // direction of travel (falls back to facing when nearly stopped)
    const ux = speed > 0.3 ? vx / speed : fx, uz = speed > 0.3 ? vz / speed : fz;
    const px = p.position.x, pz = p.position.z;
    const gy = this.ground(px, pz) + 0.06;

    // 1) Cruising dust off the tails.
    const latAcc = Math.abs(this.turnRate) * speed;
    this.carry.cruise += dt * Math.min(speed, 25) * 2.2 * surf;
    while (this.carry.cruise >= 1) {
      this.carry.cruise -= 1;
      const side = board ? rand(-0.2, 0.2) : (Math.random() < 0.5 ? -0.13 : 0.13);
      this.parts.emit(px - ux * 0.7 + rx * side, gy, pz - uz * 0.7 + rz * side,
        vx * 0.25 + rand(-0.4, 0.4), rand(0.4, 1.2) + speed * 0.03, vz * 0.25 + rand(-0.4, 0.4),
        rand(0.12, 0.22) * (this.surface === 'powder' ? 1.4 : 1), rand(0.5, 0.9));
    }

    // 2) Carving: fan of snow thrown to the outside of the turn.
    const carve = Math.max(0, Math.min(1, (latAcc - 1.5) / 8)) * Math.min(1, speed / 5);
    // Turning left (positive yaw rate) throws snow to the right.
    const out = this.turnRate > 0 ? 1 : -1;
    const ox = -uz * out, oz = ux * out; // right of travel when out = 1
    this.carry.carve += dt * carve * 120 * surf;
    while (this.carry.carve >= 1) {
      this.carry.carve -= 1;
      const along = rand(-0.6, 0.5);
      const s = rand(1.5, 3.5) * (0.6 + carve);
      this.parts.emit(px + ux * along + ox * 0.25, gy, pz + uz * along + oz * 0.25,
        ox * s + vx * 0.45, rand(1.2, 2.8) * (0.7 + carve * 0.6), oz * s + vz * 0.45,
        rand(0.12, 0.26), rand(0.6, 1.1));
    }

    // 3) Stopping: big spray forward and sideways as the edges dig in.
    const stop = Math.max(0, Math.min(1, (this.decel - 1.5) / 6)) * Math.min(1, speed / 2.5);
    this.carry.stop += dt * stop * 160 * surf;
    while (this.carry.stop >= 1) {
      this.carry.stop -= 1;
      const spread = rand(-0.7, 0.7);
      const sx = ux + ox * spread * 0.8, sz = uz + oz * spread * 0.8;
      const s = rand(1.5, 4) * (0.5 + stop) + speed * 0.35;
      this.parts.emit(px + ux * 0.4 + rx * rand(-0.35, 0.35), gy, pz + uz * 0.4 + rz * rand(-0.35, 0.35),
        sx * s, rand(1.4, 3.4) * (0.6 + stop * 0.6), sz * s,
        rand(0.16, 0.34), rand(0.7, 1.4));
    }

    this.parts.update(dt, this.ground);

    // Grooves left in the snow.
    const depth = SURFACE_TRACK[this.surface] * 0.55;
    if (depth <= 0) { for (const g of this.grooves) g.break(); return; }
    if (board) {
      this.grooves[0].add(px, pz, -uz, ux, 0.3, depth, this.time, this.ground);
      this.grooves[1].break();
    } else {
      this.grooves[0].add(px - rx * 0.13, pz - rz * 0.13, -uz, ux, 0.1, depth, this.time, this.ground);
      this.grooves[1].add(px + rx * 0.13, pz + rz * 0.13, -uz, ux, 0.1, depth, this.time, this.ground);
    }
  }
}
