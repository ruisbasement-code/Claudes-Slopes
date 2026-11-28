import * as THREE from 'three';
import type { GameContext } from '../../core/Context';
import type { PlayerAnchor } from '../../core/types';
import type { LiftLine, Stop } from './LiftLine';
import { safetyBarGeometry, BAR_PIVOT, BAR_DOWN, BAR_UP } from './carrierGeometry';
import type { ResortUI } from '../ResortUI';

type Phase =
  | { kind: 'idle' }
  | { kind: 'waiting'; lift: LiftLine; stop: Stop; k: number; seat: number; from: THREE.Vector3; fromHeading: number; walkTime: number; t: number }
  | { kind: 'riding'; lift: LiftLine; stop: Stop; k: number; seat: number; startS: number; endS: number; t: number; boardBlend: number; from: THREE.Vector3 }
  | { kind: 'unloading'; lift: LiftLine; stop: Stop; k: number; from: THREE.Vector3; fromHeading: number; t: number;
      /** stand-up point on the deck, bezier control, and path length */
      p0: THREE.Vector3; c: THREE.Vector3; len: number; v0: number; walk: boolean; dist: number };

const FF = 8;
/** Safety bar pivots at the top of the backrest; lowered it rests just above the riders' laps. */
const m4 = new THREE.Matrix4();
const v3 = new THREE.Vector3();
const q = new THREE.Quaternion();
const eul = new THREE.Euler(0, 0, 0, 'YXZ');

/** Boarding, riding (time-lapse / skip) and unloading for every lift in the location. */
export class LiftRider {
  phase: Phase = { kind: 'idle' };
  private anchor: PlayerAnchor;
  private bar: THREE.Mesh | null = null;
  private barAngle = BAR_UP;
  private ff = 1;
  private skipping = false;
  private tabConsumed = false;

  constructor(private ctx: GameContext, private ui: ResortUI, private lifts: () => LiftLine[]) {
    this.anchor = { kind: 'lift', position: new THREE.Vector3(), heading: 0, velocity: new THREE.Vector3(), pose: 'stand', equipmentOn: true };
  }

  get active() { return this.phase.kind !== 'idle'; }

  /** Nearest boardable stop within reach of the player, or null. */
  nearestStop(): { lift: LiftLine; stop: Stop; d: number } | null {
    const p = this.ctx.state.player.position;
    let best: { lift: LiftLine; stop: Stop; d: number } | null = null;
    for (const lift of this.lifts()) for (const stop of lift.stops) {
      const d = Math.hypot(stop.wait.x - p.x, stop.wait.z - p.z);
      if (d < 11 && Math.abs(stop.wait.y - p.y) < 6 && (!best || d < best.d)) best = { lift, stop, d };
    }
    return best;
  }

  /** Returns the prompt to show while idle (null = none). */
  idlePrompt(): string | null {
    const s = this.ctx.state;
    if (s.mode !== 'playing' || s.player.speedKmh > 25 || s.player.mode === 'air' || s.player.mode === 'ragdoll') return null;
    const n = this.nearestStop();
    if (!n) return null;
    const verb = n.stop.dir === 'down' ? 'Ride down' : 'Ride';
    return `${verb} ${n.lift.spec.name}`;
  }

  board(lift: LiftLine, stop: Stop) {
    const seats = lift.carrier.seats.length;
    // Gondola riders take a random bench; on chairs you get the seat that
    // lines up with where you queued (the one nearest the lane), like real life.
    const seat = lift.spec.kind === 'tbar' ? 0 : Math.floor(Math.random() * seats);
    const st = this.ctx.state;
    this.anchor.position.copy(st.player.position);
    this.anchor.heading = st.player.heading;
    this.anchor.pose = 'walk';
    // Skis stay on for chairs and T-bars; in a cabin they go in the outside rack.
    this.anchor.equipmentOn = lift.spec.kind !== 'gondola' && lift.spec.kind !== 'tram';
    this.anchor.holding = null;
    this.anchor.pitch = 0; this.anchor.roll = 0;
    st.anchor = this.anchor;
    st.setMode('lift');
    const d = Math.hypot(stop.wait.x - st.player.position.x, stop.wait.z - st.player.position.z);
    const walkTime = Math.max(0.6, Math.min(4, d / 1.8));
    this.phase = { kind: 'waiting', lift, stop, k: -1, seat, from: st.player.position.clone(), fromHeading: st.player.heading, walkTime, t: 0 };
    this.ctx.bus.emit('lift:board', { liftId: lift.spec.id });
    this.ui.showRide(lift.spec.name, 'Shuffle up to the line…');
  }

  update(dt: number, realDt: number) {
    const ph = this.phase;
    if (ph.kind === 'idle') return;
    const st = this.ctx.state;
    const input = this.ctx.input;
    if (st.mode === 'paused' || st.mode === 'menu') return;

    if (ph.kind === 'waiting') {
      ph.t += realDt;
      const lift = ph.lift;
      const faceHeading = ph.stop.dir === 'up' ? Math.atan2(-lift.upDir.x, -lift.upDir.y) : ph.stop.exitHeading + Math.PI;
      // shuffle to the load line, turning to face up the line on arrival
      const k = Math.min(1, ph.t / ph.walkTime);
      const e = k * k * (3 - 2 * k);
      const prev = v3.copy(this.anchor.position);
      this.anchor.position.lerpVectors(ph.from, ph.stop.wait, e);
      this.anchor.position.y = Math.max(this.ctx.world.terrain.heightAt(this.anchor.position.x, this.anchor.position.z), ph.from.y + (ph.stop.wait.y - ph.from.y) * e);
      if (k < 1) {
        const dx = ph.stop.wait.x - ph.from.x, dz = ph.stop.wait.z - ph.from.z;
        const walkHeading = Math.hypot(dx, dz) > 0.3 ? Math.atan2(-dx, -dz) : faceHeading;
        this.anchor.heading = k < 0.75 ? lerpAngle(ph.fromHeading, walkHeading, Math.min(1, k * 4)) : lerpAngle(walkHeading, faceHeading, (k - 0.75) * 4);
        this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(realDt, 1e-4));
      } else {
        this.anchor.heading = faceHeading;
        this.anchor.velocity.set(0, 0, 0);
      }
      this.anchor.pose = k < 1 ? 'walk' : 'stand';
      if (k < 1) { this.ui.updateRide(0, 'Shuffle up to the line…', this.ff); }
      else {
        // In place: take the next carrier we can comfortably make.
        if (ph.k < 0) {
          const n = lift.nextCarrierAt(ph.stop.s);
          ph.k = n.wait < 1.0 ? (n.index - 1 + lift.carrierCount) % lift.carrierCount : n.index;
        }
        const sk = lift.carrierS(ph.k);
        const ahead = (ph.stop.s - sk + lift.loopLen) % lift.loopLen;
        const tk = lift.timeAtS(ph.stop.s) - (lift.phase + (ph.k * lift.loopTime) / lift.carrierCount);
        const wait = ((tk % lift.loopTime) + lift.loopTime) % lift.loopTime;
        this.ui.updateRide(0, wait > 1.5 ? `Next ${carrierWord(lift)} in ${Math.ceil(wait)}s` : lift.spec.kind === 'chair' ? 'Sit back…' : 'Here it comes…', this.ff);
        // glance back over the shoulder at the approaching chair
        if (lift.spec.kind === 'chair' && wait < 3) this.anchor.heading = faceHeading + Math.sin(Math.min(1, (3 - wait) / 1.5) * Math.PI) * 0.5;
        if (ahead < 0.35 || ahead > lift.loopLen - 0.35) {
          const startS = ph.stop.s;
          const endS = lift.unloadS(ph.stop.dir);
          this.phase = { kind: 'riding', lift, stop: ph.stop, k: ph.k, seat: ph.seat, startS, endS, t: 0, boardBlend: 0, from: this.anchor.position.clone() };
          if (lift.spec.kind === 'chair') this.spawnBar(lift, ph.k);
        }
      }
      if (input.justPressed('interact') || input.justPressed('back')) this.cancel();
      return;
    }

    if (ph.kind === 'riding') {
      ph.t += dt;
      const cabin = ph.lift.spec.kind === 'gondola' || ph.lift.spec.kind === 'tram';
      ph.boardBlend = Math.min(1, ph.boardBlend + realDt / (cabin ? 1.6 : 0.4));
      const lift = ph.lift;
      lift.carrierMatrix(ph.k, m4);
      const s = lift.carrierS(ph.k);
      const tbar = lift.spec.kind === 'tbar';
      const seatLocal = lift.carrier.seats[ph.seat];
      const prev = v3.copy(this.anchor.position);
      const target = seatLocal.clone().applyMatrix4(m4);
      m4.decompose(new THREE.Vector3(), q, new THREE.Vector3());
      eul.setFromQuaternion(q, 'YXZ');
      const yaw = eul.y;
      if (tbar) target.y = this.ctx.world.terrain.heightAt(target.x, target.z);
      if (cabin && ph.boardBlend < 1) {
        // step in through the door onto the cabin floor, then sit down on the bench
        const fl = tmpT.set(seatLocal.x * 0.5, lift.carrier.floorY ?? seatLocal.y - 0.5, seatLocal.z * 0.25).applyMatrix4(m4);
        const b = ph.boardBlend;
        if (b < 0.7) { const k = b / 0.7, e = k * k * (3 - 2 * k); this.anchor.position.lerpVectors(ph.from, fl, e); }
        else { const k = (b - 0.7) / 0.3, e = k * k * (3 - 2 * k); this.anchor.position.lerpVectors(fl, target, e); }
      } else {
        // ease from the loading spot onto the seat
        const b = ph.boardBlend, e = b * b * (3 - 2 * b);
        this.anchor.position.lerpVectors(ph.from, target, e);
      }
      this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(dt, 1e-4));
      let heading = yaw + Math.PI;
      if (lift.spec.kind === 'gondola' || lift.spec.kind === 'tram') heading = seatLocal.z > 0 ? yaw : yaw + Math.PI;
      this.anchor.heading = heading;
      this.anchor.pitch = eul.x;
      this.anchor.roll = eul.z;
      this.anchor.pose = tbar ? 'tbar' : cabin && ph.boardBlend < 0.7 ? 'walk' : 'sit';
      this.updateBar(lift, ph.k, s, ph.endS, realDt);

      // Time-lapse / skip on Tab
      // Tab tap toggles time-lapse; holding it skips to the top.
      if (input.heldFor('skip') > 0.6 && !this.tabConsumed && !this.skipping) { this.tabConsumed = true; void this.skip(lift, ph.k, ph.endS); }
      if (input.justReleased('skip')) {
        if (!this.tabConsumed && !this.skipping) this.setFF(this.ff > 1 ? 1 : FF);
        this.tabConsumed = false;
      }

      const total = ph.endS - ph.startS;
      const prog = (s - ph.startS) / total;
      const remain = Math.max(0, ph.endS - s);
      const v = lift.carrierSpeed(ph.k);
      const eta = remain / Math.max(0.5, lift.spec.speed);
      this.ui.updateRide(prog, remain > 30 ? `${(v * 3.6).toFixed(0)} km/h · ${fmtTime(eta)} to go` : 'Arriving…', this.ff);
      if (s >= ph.endS - 0.3 || prog >= 1) this.startUnload(ph);
      return;
    }

    if (ph.kind === 'unloading') {
      ph.t += realDt;
      const T = this.ctx.world.terrain;
      const prev = v3.copy(this.anchor.position);
      // 1) stand up off the seat onto the deck
      const STAND = ph.walk ? 0.5 : 0.3;
      if (ph.t < STAND) {
        const k = ph.t / STAND, e = k * k * (3 - 2 * k);
        this.anchor.position.lerpVectors(ph.from, ph.p0, e);
        this.anchor.heading = lerpAngle(ph.fromHeading, headingTo(ph.p0, ph.c, ph.fromHeading), e);
        this.anchor.pose = ph.walk ? 'walk' : 'stand';
      } else {
        // 2) glide (or walk) down the ramp along a gentle curve, picking up speed
        const tt = ph.t - STAND;
        const v0 = ph.v0, acc = ph.walk ? 0 : 0.8;
        ph.dist = Math.min(ph.len, v0 * tt + 0.5 * acc * tt * tt);
        const u = ph.dist / ph.len;
        bez(ph.p0, ph.c, ph.stop.exit, u, this.anchor.position);
        const gy = T.heightAt(this.anchor.position.x, this.anchor.position.z);
        this.anchor.position.y = Math.max(gy, ph.stop.deckY + (gy - ph.stop.deckY) * Math.min(1, u * 1.4));
        bezTangent(ph.p0, ph.c, ph.stop.exit, u, tmpT);
        this.anchor.heading = Math.atan2(-tmpT.x, -tmpT.z);
        this.anchor.pose = ph.walk ? 'walk' : 'stand';
        if (ph.walk && u < 1 && ph.len - ph.dist > 6 && tt > 2.2 && !this.skipping) {
          // long walk out of a gondola barn: fade the rest
          this.skipping = true;
          void this.ui.fade(() => { ph.dist = ph.len; ph.t = STAND + ph.len / v0; }, 200).then(() => { this.skipping = false; });
        }
      }
      this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(realDt, 1e-4));
      this.anchor.pitch = 0; this.anchor.roll = 0;
      this.updateBar(ph.lift, ph.k, 0, 0, realDt);
      if (ph.dist >= ph.len - 1e-3 && ph.t > STAND) {
        // hand over with the glide speed so you ski straight off the ramp
        const spd = ph.walk ? 0 : Math.max(2.5, Math.min(4.5, ph.v0 + 0.8 * (ph.t - STAND)));
        this.anchor.heading = ph.stop.exitHeading;
        this.anchor.velocity.set(-Math.sin(ph.stop.exitHeading) * spd, 0, -Math.cos(ph.stop.exitHeading) * spd);
        this.release(ph.lift);
      }
    }
  }

  private setFF(f: number) {
    this.ff = f;
    this.ctx.engine.timeScale = f;
  }

  private async skip(lift: LiftLine, k: number, endS: number) {
    this.skipping = true;
    this.setFF(1);
    await this.ui.fade(() => {
      // Shift the lift's phase so our carrier sits a few metres before the unload point.
      const tNow = lift.phase + (k * lift.loopTime) / lift.carrierCount;
      const tWant = lift.timeAtS(Math.max(0, endS - 18));
      let d = tWant - tNow;
      d = ((d % lift.loopTime) + lift.loopTime) % lift.loopTime;
      lift.phase += d;
      // Advance the clock by the time skipped (sun moves on like it would).
      this.ctx.state.timeOfDay = (this.ctx.state.timeOfDay + d / 3600) % 24;
      this.barAngle = BAR_DOWN;
    }, 250);
    this.skipping = false;
  }

  private startUnload(ph: Extract<Phase, { kind: 'riding' }>) {
    this.setFF(1);
    const lift = ph.lift;
    const walk = lift.spec.kind === 'gondola' || lift.spec.kind === 'tram' || !this.anchor.equipmentOn;
    const from = this.anchor.position.clone();
    // stand-up point: under the seat, on the deck, a little forward
    const fwd = new THREE.Vector3(-Math.sin(this.anchor.heading), 0, -Math.cos(this.anchor.heading));
    const cabin = lift.spec.kind === 'gondola' || lift.spec.kind === 'tram';
    const exit = ph.stop.exit;
    let p0: THREE.Vector3, c: THREE.Vector3;
    if (cabin) {
      // stand up into the aisle, then out through the side door towards the exit
      lift.carrierMatrix(ph.k, m4);
      p0 = new THREE.Vector3(0, lift.carrier.floorY ?? 0, 0).applyMatrix4(m4);
      p0.y = Math.max(ph.stop.deckY, this.ctx.world.terrain.heightAt(p0.x, p0.z));
      c = p0.clone().lerp(exit, 0.35);
    } else {
      p0 = from.clone().addScaledVector(fwd, walk ? 0.6 : 0.9);
      p0.y = Math.max(ph.stop.deckY, this.ctx.world.terrain.heightAt(p0.x, p0.z));
      // bezier control: carry on straight a few metres, then curve out to the side
      c = p0.clone().addScaledVector(fwd, walk ? 2 : 4.5);
    }
    const len = approxBezLen(p0, c, exit);
    const v0 = walk ? 1.6 : Math.max(1.8, Math.min(3, lift.carrierSpeed(ph.k)));
    this.phase = { kind: 'unloading', lift, stop: ph.stop, k: ph.k, from, fromHeading: this.anchor.heading, t: 0, p0, c, len, v0, walk, dist: 0 };
    this.ui.updateRide(1, walk ? 'Mind the gap!' : 'Stand up and ski off', 1);
  }

  private release(lift: LiftLine) {
    const st = this.ctx.state;
    st.player.position.copy(this.anchor.position);
    st.player.heading = this.anchor.heading;
    st.anchor = null;
    this.phase = { kind: 'idle' };
    this.removeBar();
    this.setFF(1);
    this.ui.hideRide();
    st.setMode('playing');
    this.ctx.bus.emit('lift:exit', { liftId: lift.spec.id });
    this.ctx.saves.recordSafeSpot(st.player.position.clone(), st.player.heading, 0);
  }

  cancel() {
    const ph = this.phase;
    if (ph.kind === 'idle') return;
    if (ph.kind === 'waiting') {
      const st = this.ctx.state;
      st.player.position.copy(this.anchor.position);
      st.anchor = null;
      this.phase = { kind: 'idle' };
      this.ui.hideRide();
      st.setMode('playing');
      this.ctx.bus.emit('lift:exit', { liftId: ph.lift.spec.id });
    }
  }

  /** Abort everything (location change). */
  reset() {
    if (this.phase.kind !== 'idle') {
      this.ctx.state.anchor = null;
      this.ui.hideRide();
      this.setFF(1);
    }
    this.removeBar();
    this.phase = { kind: 'idle' };
  }

  // ------------------------------------------------------------ safety bar

  private barLift: LiftLine | null = null;

  private spawnBar(lift: LiftLine, k: number) {
    this.removeBar();
    const geo = safetyBarGeometry(lift.spec.seats);
    this.bar = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x6b7894, metalness: 0, roughness: 0.7 }));
    lift.riddenCarrier = k;
    this.barLift = lift;
    this.bar.matrixAutoUpdate = false;
    this.bar.castShadow = true;
    this.ctx.world.groups.resort.add(this.bar);
    this.barAngle = BAR_UP;
  }

  private updateBar(lift: LiftLine, k: number, s: number, endS: number, dt: number) {
    if (!this.bar) return;
    const ph = this.phase;
    const want = ph.kind === 'riding' && ph.t > 5 && endS - s > 45 ? BAR_DOWN : BAR_UP;
    this.barAngle += (want - this.barAngle) * Math.min(1, dt * 2.2);
    if (k >= 0) lift.carrierMatrix(k, m4);
    else if (ph.kind === 'unloading') { /* keep last matrix */ }
    const pivot = new THREE.Matrix4().makeTranslation(BAR_PIVOT.x, BAR_PIVOT.y, BAR_PIVOT.z);
    const rot = new THREE.Matrix4().makeRotationX(this.barAngle);
    if (k >= 0) this.bar.matrix.copy(m4).multiply(pivot).multiply(rot);
    this.bar.matrixWorldNeedsUpdate = true;
    if (ph.kind === 'unloading' && ph.t > 2.5) this.removeBar();
  }

  private removeBar() {
    if (this.barLift) { this.barLift.riddenCarrier = -1; this.barLift = null; }
    if (!this.bar) return;
    this.bar.removeFromParent();
    this.bar.geometry.dispose();
    (this.bar.material as THREE.Material).dispose();
    this.bar = null;
  }
}

function carrierWord(l: LiftLine) {
  return l.spec.kind === 'gondola' || l.spec.kind === 'tram' ? 'cabin' : l.spec.kind === 'tbar' ? 'T-bar' : 'chair';
}

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

const tmpT = new THREE.Vector3();

function bez(a: THREE.Vector3, c: THREE.Vector3, b: THREE.Vector3, u: number, out: THREE.Vector3) {
  const i = 1 - u;
  return out.set(i * i * a.x + 2 * i * u * c.x + u * u * b.x, i * i * a.y + 2 * i * u * c.y + u * u * b.y, i * i * a.z + 2 * i * u * c.z + u * u * b.z);
}

function bezTangent(a: THREE.Vector3, c: THREE.Vector3, b: THREE.Vector3, u: number, out: THREE.Vector3) {
  const i = 1 - u;
  return out.set(2 * i * (c.x - a.x) + 2 * u * (b.x - c.x), 0, 2 * i * (c.z - a.z) + 2 * u * (b.z - c.z)).normalize();
}

function approxBezLen(a: THREE.Vector3, c: THREE.Vector3, b: THREE.Vector3) {
  const p = new THREE.Vector3(), q = new THREE.Vector3().copy(a);
  let L = 0;
  for (let i = 1; i <= 16; i++) { bez(a, c, b, i / 16, p); L += Math.hypot(p.x - q.x, p.z - q.z); q.copy(p); }
  return Math.max(0.5, L);
}

function headingTo(a: THREE.Vector3, b: THREE.Vector3, fallback: number) {
  const dx = b.x - a.x, dz = b.z - a.z;
  return Math.hypot(dx, dz) < 0.05 ? fallback : Math.atan2(-dx, -dz);
}

function lerpAngle(a: number, b: number, t: number) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}
