/**
 * Rider physics: a point mass at the boots' contact point with a heading (the
 * ski/board direction). Gravity, snow friction per surface, altitude-aware air
 * drag (tuck lowers it), carving grip that bends velocity towards the skis
 * (skidding bleeds speed), snowplow/hockey-stop braking, skating at low speed,
 * charged jumps and natural take-offs from lips, landings, and cylinder
 * collisions with trees/rocks/buildings. Pure logic, no rendering.
 */
import * as THREE from 'three';
import type { ObstacleQuery, TerrainQuery } from '../world/WorldAPI';
import type { SurfaceType } from '../core/types';

export const G = 9.81;
const MASS = 80;

export interface RideControls {
  /** -1 left .. +1 right. */
  steer: number;
  /** W: skate / pole push at low speed, lean forward. */
  throttle: number;
  /** S: snowplow / hockey stop. */
  brake: number;
  /** Shift: tuck (ski) / low crouch (board). */
  tuck: boolean;
  /** Set for one step when a charged jump is released (0..1). */
  jump: number | null;
}

export interface WalkControls {
  /** World-space desired move direction (XZ, length 0..1). */
  moveX: number;
  moveZ: number;
  run: boolean;
  jump: boolean;
}

export type PhysicsEvent =
  | { type: 'takeoff'; jumped: boolean }
  | { type: 'land'; normalSpeed: number; speed: number; slope: number }
  | { type: 'hit'; speed: number; kind: string };

interface SurfaceParams { mu: number; grip: number; drag: number }

const SURF: Record<SurfaceType, SurfaceParams> = {
  groomed: { mu: 0.045, grip: 1, drag: 0 },
  packed: { mu: 0.055, grip: 0.95, drag: 0 },
  powder: { mu: 0.07, grip: 0.7, drag: 0.03 },
  ice: { mu: 0.025, grip: 0.45, drag: 0 },
  trail: { mu: 0.07, grip: 0.9, drag: 0.005 },
  tree: { mu: 0.1, grip: 0.8, drag: 0.02 },
  rock: { mu: 0.4, grip: 0.6, drag: 0.05 },
};

const _n = new THREE.Vector3();
const _n2 = new THREE.Vector3();
const _f = new THREE.Vector3();
const _r = new THREE.Vector3();
const _vt = new THREE.Vector3();
const _tmp = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export function forwardOf(heading: number, out = new THREE.Vector3()) {
  return out.set(-Math.sin(heading), 0, -Math.cos(heading));
}

export class RiderPhysics {
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  heading = 0;
  grounded = true;
  /** Seconds since last ground contact (0 while grounded). */
  airTime = 0;
  /** Heading rate (rad/s) from the last step, positive = left. */
  turnRate = 0;
  /** Lateral skid speed of the last ground step (m/s). */
  skid = 0;
  /** Smoothed surface normal under the rider. */
  readonly normal = new THREE.Vector3(0, 1, 0);
  surface: SurfaceType = 'groomed';
  slopeDeg = 0;
  equipment: 'ski' | 'snowboard' = 'ski';
  events: PhysicsEvent[] = [];
  private obstacleBuf: Array<import('../world/WorldAPI').Obstacle> = [];

  constructor(private terrain: () => TerrainQuery, private obstacles: () => ObstacleQuery) {}

  get speed() { return this.vel.length(); }

  place(x: number, y: number | undefined, z: number, heading: number) {
    const t = this.terrain();
    this.pos.set(x, y ?? t.heightAt(x, z), z);
    const g = t.heightAt(x, z);
    if (this.pos.y < g) this.pos.y = g;
    this.vel.set(0, 0, 0);
    this.heading = heading;
    this.grounded = this.pos.y - g < 0.05;
    this.airTime = 0;
    t.normalAt(x, z, this.normal);
  }

  private airDrag(cda: number) {
    const rho = 1.225 * Math.exp(-this.pos.y / 8500);
    return (0.5 * rho * cda) / MASS;
  }

  /** Riding (skis or board), grounded or airborne. Fixed substeps. */
  stepRide(dt: number, c: RideControls, cda: number) {
    const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
    const h = dt / steps;
    let jump = c.jump;
    for (let i = 0; i < steps; i++) {
      if (this.grounded) this.groundStep(h, c, cda, jump);
      else this.airStep(h, cda);
      jump = null;
      this.collide();
    }
  }

  private groundStep(h: number, c: RideControls, cda: number, jump: number | null) {
    const t = this.terrain();
    t.normalAt(this.pos.x, this.pos.z, _n);
    this.normal.lerp(_n, 1 - Math.exp(-h * 18)).normalize();
    this.surface = t.surfaceAt(this.pos.x, this.pos.z);
    this.slopeDeg = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(_n.y, -1, 1)));
    const sp = SURF[this.surface] ?? SURF.groomed;
    const board = this.equipment === 'snowboard';

    // --- steering: heading turns faster when slow, slower when fast or tucked
    const v0 = this.vel.length();
    const k = THREE.MathUtils.clamp(v0 / 22, 0, 1);
    let rate = THREE.MathUtils.lerp(board ? 2.8 : 2.5, board ? 1.35 : 1.2, k);
    if (c.tuck) rate *= board ? 0.85 : 0.55;
    if (c.brake > 0) rate *= 1.25;
    const dh = -c.steer * rate * h;
    this.heading += dh;
    this.turnRate = dh / h;

    // ski direction projected onto the slope
    forwardOf(this.heading, _f);
    _f.addScaledVector(_n, -_f.dot(_n)).normalize();
    _r.crossVectors(_f, _n).normalize();

    // --- gravity
    this.vel.y -= G * h;
    const vn = this.vel.dot(_n);
    _vt.copy(this.vel).addScaledVector(_n, -vn);

    // --- carving grip: kill lateral velocity, redirect most of it forward
    let a = _vt.dot(_f);
    let l = _vt.dot(_r);
    const speed = Math.hypot(a, l);
    const brake = THREE.MathUtils.clamp(c.brake, 0, 1);
    let grip = (board ? 5.5 : 7) * sp.grip;
    grip *= 1 - 0.55 * brake;           // braking = deliberate skid
    grip += 18 * (1 - THREE.MathUtils.clamp(speed / 3, 0, 1)); // edges hold when slow
    const lNew = l * Math.exp(-grip * h);
    const lost = Math.abs(l - lNew) * (0.3 + 0.5 * brake);
    this.skid = Math.abs(l);
    const target = Math.max(0, speed - lost);
    const sgn = a < -0.05 ? -1 : 1; // riding switch keeps its direction
    a = sgn * Math.sqrt(Math.max(0, target * target - lNew * lNew));
    l = lNew;
    _vt.copy(_f).multiplyScalar(a).addScaledVector(_r, l);

    // --- friction + drag + braking
    const N = G * Math.max(0.2, _n.y);
    const v = _vt.length();
    let dec = sp.mu * N + this.airDrag(cda) * v * v + sp.drag * v;
    dec += brake * (board ? 4.2 : 4.8) * THREE.MathUtils.clamp(v / 2, 0.35, 1);
    if (v > 1e-4) {
      const nv = Math.max(0, v - dec * h);
      _vt.multiplyScalar(nv / v);
    }
    // --- skating / poling when slow on the flats
    if (c.throttle > 0 && _vt.length() < 5.5 && brake === 0) _vt.addScaledVector(_f, 2.4 * c.throttle * h);
    // --- static friction: stand still on gentle slopes / across the fall line
    const vs = _vt.length();
    const gAlong = Math.abs(G * _tmp.set(0, -1, 0).dot(_f));
    if (vs < 0.25 && c.throttle === 0 && (gAlong < 0.12 * N || brake > 0.5)) _vt.set(0, 0, 0);

    this.vel.copy(_vt).addScaledVector(_n, Math.min(vn, 0));

    // --- jump impulse
    if (jump !== null) {
      // a real ski/board ollie: ~0.25 m for a tap, ~0.75 m fully charged
      // (rise height = v^2 / 2g, so 2.2..3.9 m/s of pop)
      this.vel.addScaledVector(_n, 1.8 + 1.4 * jump).addScaledVector(UP, 0.35 + 0.35 * jump);
      this.pos.addScaledVector(_n, 0.04);
      this.grounded = false;
      this.airTime = 0;
      this.events.push({ type: 'takeoff', jumped: true });
      return;
    }

    // --- integrate and follow / leave the ground
    this.pos.addScaledVector(this.vel, h);
    const g = t.heightAt(this.pos.x, this.pos.z);
    const gap = this.pos.y - g;
    if (gap <= 0.035) {
      this.pos.y = g;
      t.normalAt(this.pos.x, this.pos.z, _n2);
      const into = this.vel.dot(_n2);
      this.vel.addScaledVector(_n2, -into);
      this.airTime = 0;
    } else {
      this.grounded = false;
      this.airTime = 0;
      this.events.push({ type: 'takeoff', jumped: false });
    }
  }

  private airStep(h: number, cda: number) {
    const t = this.terrain();
    this.airTime += h;
    this.turnRate = 0;
    this.vel.y -= G * h;
    const v = this.vel.length();
    if (v > 1e-4) this.vel.multiplyScalar(Math.max(0, 1 - this.airDrag(cda) * v * h));
    this.pos.addScaledVector(this.vel, h);
    const g = t.heightAt(this.pos.x, this.pos.z);
    this.normal.lerp(UP, 1 - Math.exp(-h * 2)).normalize();
    if (this.pos.y <= g) {
      this.pos.y = g;
      t.normalAt(this.pos.x, this.pos.z, _n);
      this.normal.copy(_n);
      const into = -this.vel.dot(_n);
      const before = this.vel.length();
      if (into > 0) this.vel.addScaledVector(_n, into);
      // absorbing the landing costs a bit of speed
      const tv = this.vel.length();
      if (tv > 0) this.vel.multiplyScalar(Math.max(0.4, 1 - Math.max(0, into) * 0.025));
      this.grounded = true;
      this.slopeDeg = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(_n.y, -1, 1)));
      this.events.push({ type: 'land', normalSpeed: Math.max(0, into), speed: before, slope: this.slopeDeg });
      this.airTime = 0;
    }
  }

  /** On foot. Heading turns to face the move direction. */
  stepWalk(dt: number, c: WalkControls) {
    const t = this.terrain();
    const steps = Math.max(1, Math.ceil(dt / (1 / 60)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      t.normalAt(this.pos.x, this.pos.z, _n);
      this.normal.lerp(_n, 1 - Math.exp(-h * 10)).normalize();
      this.surface = t.surfaceAt(this.pos.x, this.pos.z);
      this.slopeDeg = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(_n.y, -1, 1)));
      const mag = Math.min(1, Math.hypot(c.moveX, c.moveZ));
      let maxSpeed = (c.run ? 4.2 : 1.7) * mag;
      if (this.surface === 'powder') maxSpeed *= 0.65;
      // uphill is slow, steep uphill impossible
      if (mag > 0) {
        const up = -(_n.x * c.moveX + _n.z * c.moveZ) / mag; // >0 when moving uphill
        if (up > 0) maxSpeed *= THREE.MathUtils.clamp(1 - up * 1.6, 0.15, 1);
      }
      const tx = mag > 0 ? (c.moveX / mag) * maxSpeed : 0;
      const tz = mag > 0 ? (c.moveZ / mag) * maxSpeed : 0;
      if (this.grounded) {
        const acc = 1 - Math.exp(-h * (mag > 0 ? 7 : 10));
        this.vel.x += (tx - this.vel.x) * acc;
        this.vel.z += (tz - this.vel.z) * acc;
        // too steep to stand: slide down
        if (this.slopeDeg > 40) {
          _tmp.set(_n.x, 0, _n.z);
          this.vel.addScaledVector(_tmp, G * 0.6 * h);
        }
        this.vel.y = 0;
        if (c.jump) { this.vel.y = 3.1; this.grounded = false; this.events.push({ type: 'takeoff', jumped: true }); }
      } else {
        this.vel.y -= G * h;
        this.airTime += h;
      }
      if (mag > 0.05) {
        const want = Math.atan2(-c.moveX, -c.moveZ);
        let d = want - this.heading;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        const turn = d * (1 - Math.exp(-h * 9));
        this.heading += turn;
        this.turnRate = turn / h;
      } else this.turnRate = 0;
      this.pos.addScaledVector(this.vel, h);
      const g = t.heightAt(this.pos.x, this.pos.z);
      if (this.grounded) {
        // follow the ground; stepping off something tall makes you fall
        if (this.pos.y - g > 0.6) { this.grounded = false; this.airTime = 0; }
        else this.pos.y = g;
      } else if (this.pos.y <= g) {
        const into = Math.max(0, -this.vel.y);
        this.pos.y = g;
        this.vel.y = 0;
        this.grounded = true;
        this.events.push({ type: 'land', normalSpeed: into, speed: into, slope: this.slopeDeg });
        this.airTime = 0;
      }
      this.collide();
    }
  }

  /** Push out of tree/rock/building/pylon cylinders. */
  private collide() {
    const obs = this.obstacles().nearby(this.pos.x, this.pos.z, 6, this.obstacleBuf);
    for (const o of obs) {
      if (o.kind === 'rock' && o.height < 0.45) continue; // small rocks are just bumps
      if (this.pos.y > o.y + o.height || this.pos.y + 1.7 < o.y) continue;
      const dx = this.pos.x - o.x, dz = this.pos.z - o.z;
      const d = Math.hypot(dx, dz);
      const minD = o.radius + 0.3;
      if (d >= minD) continue;
      const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : 0;
      this.pos.x = o.x + nx * minD;
      this.pos.z = o.z + nz * minD;
      const vin = -(this.vel.x * nx + this.vel.z * nz);
      if (vin > 0) {
        this.vel.x += nx * vin * 1.15;
        this.vel.z += nz * vin * 1.15;
        this.vel.multiplyScalar(0.85);
        if (vin > 1.2) this.events.push({ type: 'hit', speed: vin, kind: o.kind });
      }
    }
  }
}
