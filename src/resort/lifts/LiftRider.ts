import * as THREE from 'three';
import type { GameContext } from '../../core/Context';
import type { PlayerAnchor } from '../../core/types';
import type { LiftLine, Stop } from './LiftLine';
import { safetyBarGeometry } from './carrierGeometry';
import type { ResortUI } from '../ResortUI';

type Phase =
  | { kind: 'idle' }
  | { kind: 'waiting'; lift: LiftLine; stop: Stop; k: number; seat: number; from: THREE.Vector3; t: number }
  | { kind: 'riding'; lift: LiftLine; stop: Stop; k: number; seat: number; startS: number; endS: number; t: number; boardBlend: number; from: THREE.Vector3 }
  | { kind: 'unloading'; lift: LiftLine; stop: Stop; from: THREE.Vector3; fromHeading: number; t: number };

const FF = 8;
/** Safety bar pivots at the top of the backrest; lowered it rests just above the riders' laps. */
const BAR_PIVOT_Y = -2.42;
const BAR_DOWN = 0.24;
const BAR_UP = -1.65;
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
    const { index } = lift.nextCarrierAt(stop.s);
    const seats = lift.carrier.seats.length;
    const seat = lift.spec.kind === 'tbar' ? 0 : Math.floor(Math.random() * seats);
    const st = this.ctx.state;
    this.anchor.position.copy(st.player.position);
    this.anchor.heading = stop.dir === 'up' ? Math.atan2(-lift.upDir.x, -lift.upDir.y) : stop.exitHeading + Math.PI;
    this.anchor.pose = 'stand';
    this.anchor.equipmentOn = lift.spec.kind !== 'gondola' && lift.spec.kind !== 'tram' ? true : st.player.mode !== 'walk';
    this.anchor.holding = null;
    st.anchor = this.anchor;
    st.setMode('lift');
    this.phase = { kind: 'waiting', lift, stop, k: index, seat, from: st.player.position.clone(), t: 0 };
    this.ctx.bus.emit('lift:board', { liftId: lift.spec.id });
    this.ui.showRide(lift.spec.name, 'Wait for the next ' + carrierWord(lift));
  }

  update(dt: number, realDt: number) {
    const ph = this.phase;
    if (ph.kind === 'idle') return;
    const st = this.ctx.state;
    const input = this.ctx.input;
    if (st.mode === 'paused' || st.mode === 'menu') return;

    if (ph.kind === 'waiting') {
      ph.t += realDt;
      // step to the loading line
      const k = Math.min(1, ph.t / 1.2);
      const e = k * k * (3 - 2 * k);
      this.anchor.position.lerpVectors(ph.from, ph.stop.wait, e);
      this.anchor.position.y = this.ctx.world.terrain.heightAt(this.anchor.position.x, this.anchor.position.z);
      this.anchor.velocity.set(0, 0, 0);
      this.anchor.pose = k < 1 ? 'walk' : 'stand';
      const sk = ph.lift.carrierS(ph.k);
      const ahead = (ph.stop.s - sk + ph.lift.loopLen) % ph.lift.loopLen;
      const { wait } = ph.lift.nextCarrierAt(ph.stop.s);
      this.ui.updateRide(0, wait > 1.5 ? `Next ${carrierWord(ph.lift)} in ${Math.ceil(wait)}s` : 'Here it comes…', this.ff);
      if (ahead < 0.6 || ahead > ph.lift.loopLen - 0.5) {
        const startS = ph.stop.s;
        const endS = ph.lift.unloadS(ph.stop.dir);
        this.phase = { kind: 'riding', lift: ph.lift, stop: ph.stop, k: ph.k, seat: ph.seat, startS, endS, t: 0, boardBlend: 0, from: this.anchor.position.clone() };
        if (ph.lift.spec.kind === 'chair') this.spawnBar(ph.lift);
      }
      if (input.justPressed('interact') || input.justPressed('back')) this.cancel();
      return;
    }

    if (ph.kind === 'riding') {
      ph.t += dt;
      ph.boardBlend = Math.min(1, ph.boardBlend + realDt / 0.5);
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
      // ease from the loading spot onto the seat
      const b = ph.boardBlend, e = b * b * (3 - 2 * b);
      this.anchor.position.lerpVectors(ph.from, target, e);
      this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(dt, 1e-4));
      let heading = yaw + Math.PI;
      if (lift.spec.kind === 'gondola' || lift.spec.kind === 'tram') heading = seatLocal.z > 0 ? yaw : yaw + Math.PI;
      this.anchor.heading = heading;
      this.anchor.pitch = eul.x;
      this.anchor.roll = eul.z;
      this.anchor.pose = tbar ? 'tbar' : 'sit';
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
      const k = Math.min(1, ph.t / 1.1);
      const e = k * k * (3 - 2 * k);
      const prev = v3.copy(this.anchor.position);
      this.anchor.position.lerpVectors(ph.from, ph.stop.exit, e);
      const gy = this.ctx.world.terrain.heightAt(this.anchor.position.x, this.anchor.position.z);
      this.anchor.position.y = Math.max(gy, ph.from.y + (gy - ph.from.y) * Math.min(1, e * 1.6));
      this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(realDt, 1e-4));
      this.anchor.heading = lerpAngle(ph.fromHeading, ph.stop.exitHeading, e);
      this.anchor.pose = 'stand';
      this.anchor.pitch = 0; this.anchor.roll = 0;
      this.updateBar(ph.lift, -1, 0, 0, realDt);
      if (k >= 1) this.release(ph.lift);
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
    this.phase = { kind: 'unloading', lift: ph.lift, stop: ph.stop, from: this.anchor.position.clone(), fromHeading: this.anchor.heading, t: 0 };
    this.ui.updateRide(1, 'Unload here', 1);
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

  private spawnBar(lift: LiftLine) {
    this.removeBar();
    const geo = safetyBarGeometry(lift.spec.seats);
    this.bar = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8a9097, metalness: 0.7, roughness: 0.35 }));
    this.bar.matrixAutoUpdate = false;
    this.bar.castShadow = true;
    this.ctx.world.groups.resort.add(this.bar);
    this.barAngle = BAR_UP;
  }

  private updateBar(lift: LiftLine, k: number, s: number, endS: number, dt: number) {
    if (!this.bar) return;
    const ph = this.phase;
    const want = k >= 0 && ph.kind === 'riding' && ph.t > 5 && endS - s > 45 ? BAR_DOWN : BAR_UP;
    this.barAngle += (want - this.barAngle) * Math.min(1, dt * 2.2);
    if (k >= 0) lift.carrierMatrix(k, m4);
    else if (ph.kind === 'unloading') { /* keep last matrix */ }
    const pivot = new THREE.Matrix4().makeTranslation(0, BAR_PIVOT_Y, -0.5);
    const rot = new THREE.Matrix4().makeRotationX(this.barAngle);
    if (k >= 0) this.bar.matrix.copy(m4).multiply(pivot).multiply(rot);
    this.bar.matrixWorldNeedsUpdate = true;
    if (ph.kind === 'unloading' && ph.t > 1) this.removeBar();
  }

  private removeBar() {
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

function lerpAngle(a: number, b: number, t: number) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}
