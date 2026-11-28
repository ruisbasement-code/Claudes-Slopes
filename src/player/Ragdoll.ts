/**
 * Verlet ragdoll: one particle per joint, distance constraints for bones and a
 * braced torso, soft limits so knees/elbows don't fold through, terrain and
 * obstacle collision with snow friction. The CharacterModel's bones are aimed
 * at the particles every frame so the real mesh tumbles.
 */
import * as THREE from 'three';
import type { CharacterModel, JointName } from './CharacterModel';
import { ANKLE_H } from './CharacterModel';
import type { ObstacleQuery, TerrainQuery } from '../world/WorldAPI';

const NAMES: JointName[] = [
  'pelvis', 'chest', 'neck', 'head',
  'lShoulder', 'lElbow', 'lHand', 'rShoulder', 'rElbow', 'rHand',
  'lHip', 'lKnee', 'lAnkle', 'rHip', 'rKnee', 'rAnkle',
];
const I = Object.fromEntries(NAMES.map((n, i) => [n, i])) as Record<JointName, number>;

const LINKS: Array<[JointName, JointName, number?]> = [
  ['pelvis', 'chest'], ['chest', 'neck'], ['neck', 'head'], ['chest', 'head'],
  ['chest', 'lShoulder'], ['chest', 'rShoulder'], ['lShoulder', 'rShoulder'], ['neck', 'lShoulder'], ['neck', 'rShoulder'],
  ['lShoulder', 'pelvis'], ['rShoulder', 'pelvis'],
  ['pelvis', 'lHip'], ['pelvis', 'rHip'], ['lHip', 'rHip'], ['lHip', 'chest'], ['rHip', 'chest'],
  ['lShoulder', 'rHip'], ['rShoulder', 'lHip'],
  ['lShoulder', 'lElbow'], ['lElbow', 'lHand'], ['rShoulder', 'rElbow'], ['rElbow', 'rHand'],
  ['lHip', 'lKnee'], ['lKnee', 'lAnkle'], ['rHip', 'rKnee'], ['rKnee', 'rAnkle'],
];
/** Minimum distances (fraction of rest) so joints can't fold completely. */
const MIN_LINKS: Array<[JointName, JointName, number]> = [
  ['lHip', 'lAnkle', 0.45], ['rHip', 'rAnkle', 0.45], ['lShoulder', 'lHand', 0.35], ['rShoulder', 'rHand', 0.35],
  ['pelvis', 'head', 0.85], ['lAnkle', 'rAnkle', 0.25], ['lKnee', 'rKnee', 0.2], ['lHand', 'head', 0.3], ['rHand', 'head', 0.3],
];
const RADIUS: Partial<Record<JointName, number>> = { head: 0.13, pelvis: 0.14, chest: 0.15, lAnkle: 0.07, rAnkle: 0.07 };

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _x = new THREE.Vector3();
const _y = new THREE.Vector3();
const _z = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();

export class Ragdoll {
  p: THREE.Vector3[] = NAMES.map(() => new THREE.Vector3());
  prev: THREE.Vector3[] = NAMES.map(() => new THREE.Vector3());
  rest: number[] = [];
  minRest: number[] = [];
  active = false;
  /** Seconds the body has been nearly still. */
  stillFor = 0;
  time = 0;
  /** Peak particle speed this frame (m/s). */
  maxSpeed = 0;
  private boardLink = -1;
  private obs: Array<import('../world/WorldAPI').Obstacle> = [];

  constructor(private terrain: () => TerrainQuery, private obstacles: () => ObstacleQuery) {}

  /** Seed the ragdoll from the model's current pose and the rider's velocity. */
  start(m: CharacterModel, vel: THREE.Vector3, spin: THREE.Vector3, board: boolean, dt = 1 / 60) {
    m.root.updateMatrixWorld(true);
    const com = m.j.pelvis.getWorldPosition(_c);
    NAMES.forEach((n, i) => {
      m.j[n].getWorldPosition(this.p[i]);
      // previous position encodes velocity: linear + a bit of angular tumble
      _a.subVectors(this.p[i], com);
      _b.crossVectors(spin, _a);
      this.prev[i].copy(this.p[i]).addScaledVector(vel, -dt).addScaledVector(_b, -dt);
    });
    this.rest = LINKS.map(([a, b]) => this.p[I[a]].distanceTo(this.p[I[b]]));
    this.minRest = MIN_LINKS.map(([a, b, f]) => {
      const ia = I[a], ib = I[b];
      // use the rest pose distance chain length as reference
      return Math.max(0.05, this.p[ia].distanceTo(this.p[ib]) * f);
    });
    this.boardLink = board ? 1 : -1;
    if (board) this.boardRest = this.p[I.lAnkle].distanceTo(this.p[I.rAnkle]);
    this.active = true;
    this.stillFor = 0;
    this.time = 0;
  }
  private boardRest = 0.5;

  step(dt: number) {
    if (!this.active) return;
    const t = this.terrain();
    const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
    const h = dt / steps;
    let maxV = 0;
    for (let s = 0; s < steps; s++) {
      // integrate
      for (let i = 0; i < this.p.length; i++) {
        const p = this.p[i], q = this.prev[i];
        _a.subVectors(p, q).multiplyScalar(0.998);
        q.copy(p);
        p.add(_a);
        p.y -= 9.81 * h * h;
      }
      // constraints
      for (let it = 0; it < 8; it++) {
        for (let k = 0; k < LINKS.length; k++) {
          const [a, b] = LINKS[k];
          this.solve(I[a], I[b], this.rest[k], 'eq');
        }
        for (let k = 0; k < MIN_LINKS.length; k++) {
          const [a, b] = MIN_LINKS[k];
          this.solve(I[a], I[b], this.minRest[k], 'min');
        }
        if (this.boardLink > 0) this.solve(I.lAnkle, I.rAnkle, this.boardRest, 'eq');
        this.collide(t, h);
      }
      for (let i = 0; i < this.p.length; i++) maxV = Math.max(maxV, this.p[i].distanceTo(this.prev[i]) / h);
    }
    this.maxSpeed = maxV;
    this.time += dt;
    this.stillFor = maxV < 0.7 ? this.stillFor + dt : 0;
  }

  private solve(a: number, b: number, len: number, mode: 'eq' | 'min') {
    const pa = this.p[a], pb = this.p[b];
    _a.subVectors(pb, pa);
    const d = _a.length();
    if (d < 1e-6) return;
    if (mode === 'min' && d >= len) return;
    const diff = (d - len) / d;
    pa.addScaledVector(_a, diff * 0.5);
    pb.addScaledVector(_a, -diff * 0.5);
  }

  private collide(t: TerrainQuery, h: number) {
    const pel = this.p[I.pelvis];
    const obs = this.obstacles().nearby(pel.x, pel.z, 4, this.obs);
    for (let i = 0; i < this.p.length; i++) {
      const p = this.p[i], q = this.prev[i];
      const r = RADIUS[NAMES[i]] ?? 0.08;
      const g = t.heightAt(p.x, p.z) + r;
      if (p.y < g) {
        p.y = g;
        // snow friction on the tangential motion
        const f = 0.12;
        q.x += (p.x - q.x) * f;
        q.z += (p.z - q.z) * f;
        if (q.y > p.y) q.y = p.y + (q.y - p.y) * 0.1; // soak up the impact, tiny bounce
      }
      for (const o of obs) {
        if (p.y > o.y + o.height || p.y < o.y - 0.5) continue;
        const dx = p.x - o.x, dz = p.z - o.z;
        const d = Math.hypot(dx, dz), md = o.radius + r;
        if (d < md && d > 1e-5) { p.x = o.x + (dx / d) * md; p.z = o.z + (dz / d) * md; }
      }
    }
    void h;
  }

  /** Pelvis position (for cameras / recovery). */
  get pelvis() { return this.p[I.pelvis]; }
  get head() { return this.p[I.head]; }
  /** Average velocity of the body (m/s, from the last step). */
  velocity(out: THREE.Vector3, dt: number) {
    return out.subVectors(this.p[I.pelvis], this.prev[I.pelvis]).divideScalar(Math.max(1e-4, dt / Math.max(1, Math.ceil(dt / (1 / 120)))));
  }

  /** Drive the model's bones from the particles. */
  apply(m: CharacterModel) {
    const P = (n: JointName) => this.p[I[n]];
    const s = m.root.scale.x;
    // torso basis
    _y.subVectors(P('chest'), P('pelvis')).normalize();
    _x.subVectors(P('rHip'), P('lHip')).add(_c.subVectors(P('rShoulder'), P('lShoulder'))).normalize();
    _x.addScaledVector(_y, -_x.dot(_y)).normalize();
    _z.crossVectors(_x, _y).normalize();
    _m.makeBasis(_x, _y, _z);
    _q.setFromRotationMatrix(_m);
    // place the root so the pelvis lands on its particle
    m.root.quaternion.identity();
    m.lean.quaternion.identity();
    m.pivot.quaternion.identity();
    m.frame.position.set(0, -0.95, 0);
    m.j.pelvis.position.set(0, 0.92, 0);
    m.root.position.copy(P('pelvis')).addScaledVector(_a.set(0, 0.92, 0), -s);
    m.root.updateMatrixWorld(true);
    m.setWorldQuat(m.j.pelvis, _q);
    const front = _b.copy(_z).negate();
    const upAim = (j: JointName, from: JointName, to: JointName) => {
      _a.subVectors(P(from), P(to)); // -Y of joint points from child back to parent => +Y along to-from
      if (_a.lengthSq() > 1e-8) m.aimBone(m.j[j], _a.normalize(), front);
    };
    m.j.spine.quaternion.identity();
    m.j.spine.updateMatrixWorld(true);
    upAim('chest', 'chest', 'neck');
    upAim('neck', 'neck', 'head');
    m.j.head.quaternion.identity();
    const downAim = (j: JointName, from: JointName, to: JointName) => {
      _a.subVectors(P(to), P(from));
      if (_a.lengthSq() > 1e-8) m.aimBone(m.j[j], _a.normalize(), front);
    };
    downAim('lShoulder', 'lShoulder', 'lElbow');
    downAim('lElbow', 'lElbow', 'lHand');
    downAim('rShoulder', 'rShoulder', 'rElbow');
    downAim('rElbow', 'rElbow', 'rHand');
    downAim('lHip', 'lHip', 'lKnee');
    downAim('lKnee', 'lKnee', 'lAnkle');
    downAim('rHip', 'rHip', 'rKnee');
    downAim('rKnee', 'rKnee', 'rAnkle');
    m.j.lAnkle.quaternion.identity();
    m.j.rAnkle.quaternion.identity();
    m.root.updateMatrixWorld(true);
    void ANKLE_H;
  }
}
