import * as THREE from 'three';
import type { GameContext } from '../../core/Context';
import type { PlayerAnchor } from '../../core/types';
import type { MenuItem } from '../data/types';
import type { ResortUI } from '../ResortUI';
import type { Lodge, Seat } from './Lodge';

type Phase =
  | { kind: 'walk' }
  | { kind: 'sitting'; seat: Seat; t: number; from: THREE.Vector3; fromHeading: number }
  | { kind: 'eating'; seat: Seat; item: MenuItem; dish: THREE.Group; t: number }
  | { kind: 'standing'; seat: Seat; t: number; from: THREE.Vector3 };

const tmp = new THREE.Vector3();
const camDir = new THREE.Vector3();

/** Walking around inside a lodge, ordering at the counter, sitting and eating. */
export class LodgeVisit {
  lodge: Lodge | null = null;
  private phase: Phase = { kind: 'walk' };
  private local = new THREE.Vector3();
  private heading = 0;
  private tray: MenuItem | null = null;
  private anchor: PlayerAnchor = { kind: 'lodge', position: new THREE.Vector3(), heading: 0, velocity: new THREE.Vector3(), pose: 'idle', equipmentOn: false, holding: null };
  private busy = false;
  private savedMode: 'ski' | 'snowboard' | 'walk' = 'ski';

  constructor(private ctx: GameContext, private ui: ResortUI) {}

  get inside() { return !!this.lodge; }

  async enter(lodge: Lodge) {
    if (this.busy) return;
    this.busy = true;
    const st = this.ctx.state;
    this.savedMode = st.player.mode === 'snowboard' ? 'snowboard' : st.player.mode === 'walk' ? 'walk' : 'ski';
    await this.ui.fade(() => {
      lodge.enter();
      this.lodge = lodge;
      this.local.copy(lodge.doorInside);
      this.heading = 0;
      this.phase = { kind: 'walk' };
      this.tray = null;
      this.anchor.pose = 'idle';
      this.anchor.holding = null;
      this.anchor.equipmentOn = false;
      this.writeAnchor(0.016);
      st.anchor = this.anchor;
      st.setMode('lodge');
      this.ctx.bus.emit('lodge:enter', { lodgeId: lodge.spec.id });
      this.ctx.bus.emit('ui:toast', { text: `Welcome to ${lodge.spec.name}`, ms: 2200 });
    }, 300);
    this.busy = false;
  }

  async exit() {
    const lodge = this.lodge;
    if (!lodge || this.busy) return;
    this.busy = true;
    const st = this.ctx.state;
    await this.ui.fade(() => {
      if (this.phase.kind === 'eating') lodge.clearDish(this.phase.dish);
      for (const s of lodge.seats) if ((s as any).mine) { s.taken = false; (s as any).mine = false; }
      lodge.exit();
      st.player.position.copy(lodge.doorOutside);
      st.player.heading = lodge.outsideHeading;
      st.player.velocity.set(0, 0, 0);
      this.anchor.position.copy(lodge.doorOutside);
      st.anchor = null;
      this.lodge = null;
      this.tray = null;
      this.ui.meal(null);
      this.ui.prompt(null);
      st.setMode('playing');
      this.ctx.bus.emit('lodge:exit', { lodgeId: lodge.spec.id });
      this.ctx.saves.recordSafeSpot(lodge.doorOutside.clone(), lodge.outsideHeading, 0);
    }, 250);
    this.busy = false;
    void this.savedMode;
  }

  /** Hard reset on location change. */
  reset() {
    if (this.lodge) { this.lodge.exit(); this.ctx.state.anchor = null; }
    this.lodge = null;
    this.ui.meal(null);
  }

  update(dt: number, realDt: number, time: number) {
    const lodge = this.lodge;
    if (!lodge || this.busy) return;
    const st = this.ctx.state;
    if (st.mode === 'paused' || st.mode === 'menu') return;
    lodge.update(time);
    if (this.ui.menuOpen) { this.ui.prompt(null); this.writeAnchor(realDt); return; }
    const input = this.ctx.input;
    const ph = this.phase;

    if (ph.kind === 'walk') {
      // camera-relative movement
      this.ctx.engine.camera.getWorldDirection(camDir);
      const camYaw = Math.atan2(-camDir.x, -camDir.z);
      const f = (input.held('forward') ? 1 : 0) - (input.held('back') ? 1 : 0);
      const r = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0);
      const run = input.held('crouch');
      const speed = run ? 3.4 : 1.55;
      const prev = tmp.copy(this.local);
      if (f || r) {
        const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
        const rx = -fz, rz = fx;
        let mx = fx * f + rx * r, mz = fz * f + rz * r;
        const l = Math.hypot(mx, mz); mx /= l; mz /= l;
        this.local.x += mx * speed * realDt;
        this.local.z += mz * speed * realDt;
        const want = Math.atan2(-mx, -mz);
        this.heading = turnToward(this.heading, want, realDt * 9);
      }
      lodge.collide(this.local);
      const moved = Math.hypot(this.local.x - prev.x, this.local.z - prev.z) / Math.max(realDt, 1e-4);
      this.anchor.pose = moved > 0.2 ? (this.tray ? 'carry' : 'walk') : this.tray ? 'carry' : 'idle';
      this.anchor.holding = this.tray ? 'tray' : null;

      // interactions
      const near = (p: THREE.Vector3, r: number) => Math.hypot(p.x - this.local.x, p.z - this.local.z) < r;
      let seat: Seat | null = null;
      let best = 1.3;
      for (const s of lodge.seats) {
        if (s.taken) continue;
        const d = Math.hypot(s.standAt.x - this.local.x, s.standAt.z - this.local.z);
        const d2 = Math.hypot(s.pos.x - this.local.x, s.pos.z - this.local.z);
        const dd = Math.min(d, d2);
        if (dd < best) { best = dd; seat = s; }
      }
      if (near(lodge.doorInside, 1.6)) {
        this.ui.prompt('Head back outside');
        if (input.justPressed('interact')) void this.exit();
      } else if (near(lodge.counterSpot, 2.2) && !this.tray) {
        this.ui.prompt('Order food');
        if (input.justPressed('interact')) this.order(lodge);
      } else if (seat) {
        this.ui.prompt(this.tray ? `Sit and eat your ${this.tray.name.toLowerCase()}` : 'Sit down');
        if (input.justPressed('interact')) this.sit(seat);
      } else {
        this.ui.prompt(null);
      }
      this.writeAnchor(realDt);
      return;
    }

    if (ph.kind === 'sitting') {
      ph.t += realDt;
      const k = Math.min(1, ph.t / 0.8);
      const e = k * k * (3 - 2 * k);
      this.local.lerpVectors(ph.from, ph.seat.pos, e);
      this.heading = lerpAngle(ph.fromHeading, ph.seat.heading, e);
      this.anchor.pose = k < 0.5 ? (this.tray ? 'carry' : 'walk') : 'sit';
      if (k >= 1) {
        if (this.tray) {
          const dish = lodge.serve(ph.seat, this.tray.dish);
          this.phase = { kind: 'eating', seat: ph.seat, item: this.tray, dish, t: 0 };
          this.tray = null;
        } else {
          this.phase = { kind: 'eating', seat: ph.seat, item: null as any, dish: null as any, t: 0 };
        }
      }
      this.anchor.holding = this.tray ? 'tray' : null;
      this.ui.prompt(null);
      this.writeAnchor(realDt);
      return;
    }

    if (ph.kind === 'eating') {
      // also used for plain sitting (item null)
      if (ph.item) {
        const ff = input.held('skip') ? 6 : 1;
        ph.t += dt * ff;
        const p = Math.min(1, ph.t / ph.item.eatTime);
        this.anchor.pose = 'eat';
        this.anchor.holding = ph.item.dish === 'cocoa' ? 'cup' : 'fork';
        const food = ph.dish.userData.food as THREE.Group;
        const left = 1 - p;
        food.scale.set(0.35 + left * 0.65, Math.max(0.05, left), 0.35 + left * 0.65);
        food.visible = p < 0.995;
        this.ui.meal(p < 1 ? `Eating ${ph.item.name.toLowerCase()}…  (hold Tab to hurry)` : 'All done', p);
        this.ui.prompt(p < 1 ? null : 'Stand up');
        if (p >= 1 && !(ph as any).done) {
          (ph as any).done = true;
          this.ctx.bus.emit('lodge:meal', { lodgeId: lodge.spec.id, item: ph.item.name });
          this.ctx.bus.emit('ui:toast', { text: 'Warmed up and ready to ride', ms: 2600 });
          this.anchor.holding = null;
          this.anchor.pose = 'sit';
        }
        if ((ph as any).done) { this.anchor.pose = 'sit'; this.anchor.holding = null; }
        if (input.justPressed('interact') || (p >= 1 && (input.justPressed('forward') || input.justPressed('back')))) {
          if (p < 1) this.ui.meal(null);
          this.stand(ph.seat, ph.dish);
        }
      } else {
        this.anchor.pose = 'sit';
        this.ui.prompt('Stand up');
        if (input.justPressed('interact') || input.justPressed('forward') || input.justPressed('back')) this.stand(ph.seat, null);
      }
      this.writeAnchor(realDt);
      return;
    }

    if (ph.kind === 'standing') {
      ph.t += realDt;
      const k = Math.min(1, ph.t / 0.7);
      const e = k * k * (3 - 2 * k);
      this.local.lerpVectors(ph.from, ph.seat.standAt, e);
      this.anchor.pose = k < 0.4 ? 'sit' : 'idle';
      if (k >= 1) { ph.seat.taken = false; (ph.seat as any).mine = false; this.phase = { kind: 'walk' }; }
      this.writeAnchor(realDt);
    }
  }

  private order(lodge: Lodge) {
    if (document.pointerLockElement) document.exitPointerLock();
    this.ui.prompt(null);
    this.ui.openMenu(lodge.spec.name, lodge.spec.menu, (it) => {
      if (it) {
        this.tray = it;
        this.ctx.bus.emit('ui:toast', { text: `${it.name}, coming right up. Find a seat!`, ms: 2400 });
      }
      // ask the player module to take the mouse back
      this.ctx.engine.renderer.domElement.requestPointerLock?.();
    });
  }

  private sit(seat: Seat) {
    seat.taken = true;
    (seat as any).mine = true;
    this.ui.prompt(null);
    this.phase = { kind: 'sitting', seat, t: 0, from: this.local.clone(), fromHeading: this.heading };
  }

  private stand(seat: Seat, dish: THREE.Group | null) {
    if (dish && this.lodge) this.lodge.clearDish(dish);
    this.ui.meal(null);
    this.ui.prompt(null);
    this.phase = { kind: 'standing', seat, t: 0, from: this.local.clone() };
    this.heading = seat.heading;
  }

  private writeAnchor(dt: number) {
    if (!this.lodge) return;
    const prev = tmp.copy(this.anchor.position);
    this.lodge.toWorld(this.local, this.anchor.position);
    this.anchor.velocity.copy(this.anchor.position).sub(prev).divideScalar(Math.max(dt, 1e-4));
    if (this.anchor.velocity.lengthSq() > 400) this.anchor.velocity.set(0, 0, 0);
    this.anchor.heading = this.heading;
  }
}

function turnToward(a: number, b: number, maxStep: number) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + Math.max(-maxStep, Math.min(maxStep, d));
}

function lerpAngle(a: number, b: number, t: number) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}
