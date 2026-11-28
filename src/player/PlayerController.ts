/**
 * Ties input, physics, tricks, ragdoll, animation and cameras together and is
 * the only writer of state.player. Registered as the 'player' engine system.
 */
import * as THREE from 'three';
import type { GameContext } from '../core/Context';
import type { LocomotionMode, PlayerAnchor } from '../core/types';
import { CharacterModel, type JointName } from './CharacterModel';
import { RiderPhysics, forwardOf, G, type PhysicsEvent } from './physics';
import { Ragdoll } from './Ragdoll';
import { pose, defaultAnimParams, anchorPoseKind, type AnimParams } from './Animator';
import { CameraRig } from './CameraRig';
import { getCharacterConfig, setCharacterConfig, type CharacterConfig } from './customization';

type Loco = 'ride' | 'air' | 'walk' | 'ragdoll' | 'anchored';

const TAU = Math.PI * 2;
const damp = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt));
/** Damped spring toward target; returns [value, velocity]. */
function spring(x: number, v: number, target: number, omega: number, zeta: number, dt: number): [number, number] {
  // semi-implicit Euler in a few substeps so big frame times stay stable
  const n = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    v += (omega * omega * (target - x) - 2 * zeta * omega * v) * h;
    x += v * h;
  }
  return [x, v];
}
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _qy = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _e = new THREE.Euler();

interface AirState {
  flip: number; flipVel: number;
  spin: number; spinVel: number;
  grabTime: number; time: number; tricked: boolean;
  startY: number; peakY: number;
}

export class PlayerController {
  readonly name = 'player';
  readonly order = 150;
  model!: CharacterModel;
  cfg: CharacterConfig;
  readonly phys: RiderPhysics;
  readonly ragdoll: Ragdoll;
  readonly rig: CameraRig;
  loco: Loco = 'ride';
  gearOn = true;
  private anim: AnimParams = defaultAnimParams();
  private air: AirState = { flip: 0, flipVel: 0, spin: 0, spinVel: 0, grabTime: 0, time: 0, tricked: false, startY: 0, peakY: 0 };
  private steer = 0;
  private brake = 0;
  private charge = 0;
  private absorb = 0;
  /** Spring velocities for a soft, bouncy (but not floaty) body. */
  private crouchVel = 0;
  private leanVel = 0;
  private bounceY = 0;
  private bounceVel = 0;
  private stopYaw = 0;
  private stopDir = 1;
  private lastHit = -10;
  private lastAirOrHit = -10;
  private swapT = -1;
  private swapped = false;
  private needRebuild = false;
  private recover: { t: number; quats: Map<JointName, THREE.Quaternion>; rootPos: THREE.Vector3; rootQuat: THREE.Quaternion } | null = null;
  private anchorHeading = 0;
  private wasAnchored = false;
  private lastAnchorPos = new THREE.Vector3();
  private ready = false;
  private time = 0;

  constructor(private ctx: GameContext) {
    const terrain = () => ctx.world.terrain;
    const obstacles = () => ctx.world.obstacles;
    this.phys = new RiderPhysics(terrain, obstacles);
    this.ragdoll = new Ragdoll(terrain, obstacles);
    this.rig = new CameraRig(ctx.engine.camera, terrain);
    this.cfg = getCharacterConfig();
    this.buildModel();
    this.anim.groundAt = (x, z) => ctx.world.terrain.heightAt(x, z);

    const { bus } = ctx;
    bus.on('location:loaded', () => {
      const s = ctx.world.spawnPosition();
      this.teleport(s.x, s.y, s.z, s.heading);
      this.ready = true;
    });
    bus.on('player:teleport', (e) => this.teleport(e.x, e.y, e.z, e.heading ?? this.phys.heading));
    bus.on('checkpoint:teleport', (cp) => this.teleport(cp.position[0], cp.position[1], cp.position[2], cp.heading));
    bus.on('settings:changed', ({ path }) => {
      if (path === '*' || path === 'character' || path.startsWith('character.')) this.needRebuild = true;
    });
    bus.on('mode:changed', ({ to }) => {
      if (to === 'playing' || to === 'lift' || to === 'lodge') this.lockPointer();
    });
    ctx.engine.renderer.domElement.addEventListener('click', () => {
      const m = ctx.state.mode;
      if (m === 'playing' || m === 'lift' || m === 'lodge') this.lockPointer();
    });
    this.writeState();
  }

  private lockPointer() {
    try {
      const el = this.ctx.engine.renderer.domElement;
      if (document.pointerLockElement !== el) (el.requestPointerLock() as any)?.catch?.(() => {});
    } catch { /* needs a user gesture */ }
  }

  // ---------------------------------------------------------------- model

  private buildModel() {
    const old = this.model;
    this.cfg = getCharacterConfig();
    this.model = new CharacterModel(this.cfg);
    this.ctx.engine.scene.add(this.model.root);
    if (old) { this.model.root.position.copy(old.root.position); this.model.root.quaternion.copy(old.root.quaternion); old.dispose(); }
    this.phys.equipment = this.cfg.equipment;
    this.applyGear();
  }

  private applyGear() {
    const a = this.ctx.state.anchor;
    if (a) {
      this.model.setGear(this.cfg.equipment, a.equipmentOn, false);
      this.model.attachGearToFeet(a.equipmentOn && (a.pose === 'sit' || a.pose === 'eat'));
      this.model.showProp(a.holding ?? null);
    } else {
      this.model.setGear(this.cfg.equipment, this.gearOn, true);
      this.model.attachGearToFeet(this.loco === 'ragdoll');
      this.model.showProp(null);
    }
  }

  // ---------------------------------------------------------------- teleport / reset

  teleport(x: number, y: number | undefined, z: number, heading: number) {
    const t = this.ctx.world.terrain;
    const gy = t.heightAt(x, z);
    this.phys.place(x, y !== undefined && Math.abs(y - gy) < 3 ? Math.max(y, gy) : gy, z, heading);
    this.phys.grounded = true;
    if (this.loco === 'ragdoll') this.endRagdoll();
    this.loco = this.gearOn ? 'ride' : 'walk';
    this.resetAir();
    this.recover = null;
    this.steer = this.brake = this.charge = 0;
    this.rig.orbitYaw = heading;
    this.rig.lookYaw = 0;
    this.rig.snap();
    this.applyGear();
    this.writeState();
  }

  resetToSafeSpot(reason: 'manual' | 'out-of-bounds' | 'ragdoll') {
    const { saves, world, bus } = this.ctx;
    const s = saves.latestSafeSpot();
    if (s) this.teleport(s.position[0], s.position[1], s.position[2], s.heading);
    else { const sp = world.spawnPosition(); this.teleport(sp.x, sp.y, sp.z, sp.heading); }
    bus.emit('player:reset', { reason });
  }

  private resetAir() {
    Object.assign(this.air, { flip: 0, flipVel: 0, spin: 0, spinVel: 0, grabTime: 0, time: 0, tricked: false });
    this.anim.flip = this.anim.spin = 0;
  }

  // ---------------------------------------------------------------- impacts

  private hurt(strength: number, kind: 'obstacle' | 'landing' | 'fall') {
    const p = this.ctx.state.player;
    p.impact = Math.min(1, p.impact + strength);
    this.lastHit = this.time;
    this.lastAirOrHit = this.time;
    this.rig.addShake(Math.min(1, strength * 1.5));
    this.ctx.bus.emit('player:impact', { strength: Math.min(1, strength), kind });
  }

  private startRagdoll(kind: 'obstacle' | 'landing' | 'fall', strength = 0.5) {
    if (this.loco === 'ragdoll') return;
    this.hurt(strength, kind);
    const spin = _v2.set(this.air.flipVel, this.air.spinVel, 0);
    // tumble forward in the direction of travel
    const fwd = _v.copy(this.phys.vel).setY(0);
    if (fwd.lengthSq() > 0.01) {
      fwd.normalize();
      spin.add(new THREE.Vector3(-fwd.z, 0, fwd.x).multiplyScalar(-Math.min(6, this.phys.speed * 0.25)));
    }
    this.loco = 'ragdoll';
    this.resetAir();
    this.recover = null;
    this.model.attachGearToFeet(true);
    this.ragdoll.start(this.model, this.phys.vel, spin, this.cfg.equipment === 'snowboard');
  }

  private endRagdoll() {
    this.ragdoll.active = false;
    this.model.attachGearToFeet(false);
  }

  private finishRagdoll() {
    const p = this.ragdoll.pelvis.clone();
    const t = this.ctx.world.terrain;
    // face the way the torso is lying, roughly
    const head = this.ragdoll.head;
    const heading = Math.atan2(-(head.x - p.x), -(head.z - p.z));
    // remember the crumpled pose so the get-up blends out of it
    const quats = new Map<JointName, THREE.Quaternion>();
    for (const [k, o] of Object.entries(this.model.j)) quats.set(k as JointName, o.quaternion.clone());
    const rootPos = this.model.root.position.clone();
    const rootQuat = this.model.root.quaternion.clone();
    this.endRagdoll();
    if (t.slopeAt(p.x, p.z) > 40 || !t.inBounds(p.x, p.z, 10)) { this.resetToSafeSpot('ragdoll'); return; }
    this.phys.place(p.x, undefined, p.z, heading);
    this.phys.grounded = true;
    this.loco = this.gearOn ? 'ride' : 'walk';
    this.recover = { t: 0, quats, rootPos, rootQuat };
    this.absorb = 1;
  }

  // ---------------------------------------------------------------- main loop

  update(dt: number) {
    const { state, input, settings } = this.ctx;
    if (this.needRebuild) { this.needRebuild = false; const eq = this.cfg.equipment; this.buildModel(); if (eq !== this.cfg.equipment && this.loco === 'ride') this.resetAir(); }
    const mode = state.mode;
    this.rig.baseFov = settings.graphics.fov;
    if (!this.ready) return;
    if (mode !== 'playing' && mode !== 'lift' && mode !== 'lodge') return; // paused/map freeze; menu camera is the UI's
    dt = Math.min(dt, 0.1);
    this.time += dt;
    this.anim.time = this.time;

    if (input.justPressed('camera')) this.rig.toggle();
    this.rig.look(input.mouseDX, input.mouseDY, settings.controls.mouseSensitivity, settings.controls.invertY);
    this.rig.zoom(input.wheel);

    const anchor = state.anchor;
    if (anchor) { this.updateAnchored(dt, anchor); return; }
    if (this.wasAnchored) this.leaveAnchor();

    if (mode !== 'playing') return;
    this.handleKeys();

    switch (this.loco) {
      case 'ride': case 'air': this.updateRide(dt); break;
      case 'walk': this.updateWalk(dt); break;
      case 'ragdoll': this.updateRagdoll(dt); break;
    }
    this.updateImpact(dt);
    this.updateSafety();
    this.writeState();
    this.animate(dt);
    this.updateCamera(dt);
  }

  private handleKeys() {
    const { input, saves, bus } = this.ctx;
    const p = this.phys;
    if (input.justPressed('reset')) { this.resetToSafeSpot('manual'); return; }
    if (input.justPressed('gotoCheckpoint')) {
      const cp = saves.latestCheckpoint();
      if (cp) bus.emit('checkpoint:teleport', cp);
      else bus.emit('ui:toast', { text: 'No checkpoint yet. Press F to set one.' });
      return;
    }
    if (input.justPressed('checkpoint')) {
      if ((this.loco === 'ride' || this.loco === 'walk') && p.grounded) saves.setCheckpoint(p.pos, p.heading);
      else bus.emit('ui:toast', { text: 'Land first to set a checkpoint' });
    }
    if (input.justPressed('toggleSkis') && this.swapT < 0) {
      const what = this.cfg.equipment === 'ski' ? 'skis' : 'board';
      if ((this.loco === 'ride' || this.loco === 'walk') && p.grounded && p.speed < 3) { this.swapT = 0; this.swapped = false; }
      else bus.emit('ui:toast', { text: `Stop first to ${this.gearOn ? 'take off' : 'put on'} your ${what}` });
    }
    if (input.justPressed('KeyB') && this.swapT < 0) {
      if (p.speed < 3 && this.loco !== 'ragdoll' && this.loco !== 'air') {
        const next = this.cfg.equipment === 'ski' ? 'snowboard' : 'ski';
        setCharacterConfig({ equipment: next });
        bus.emit('ui:toast', { text: next === 'ski' ? 'Switched to skis' : 'Switched to snowboard' });
      }
    }
  }

  // ---------------------------------------------------------------- riding

  private updateRide(dt: number) {
    const { input } = this.ctx;
    const p = this.phys;
    const board = this.cfg.equipment === 'snowboard';
    const swapping = this.updateSwap(dt);

    const steerIn = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0);
    this.steer = damp(this.steer, swapping ? 0 : steerIn, 7, dt);
    const brakeIn = input.held('back') && p.grounded ? 1 : 0;
    this.brake = damp(this.brake, swapping ? 1 : brakeIn, 6, dt);
    const tuck = input.held('crouch') && !swapping;
    let jump: number | null = null;
    if (p.grounded && input.held('jump') && !swapping) this.charge = Math.min(1, input.heldFor('jump') / 0.7);
    if (input.justReleased('jump')) {
      if (p.grounded && !swapping) jump = Math.max(0.15, this.charge);
      this.charge = 0;
    }
    if (!input.held('jump') && !input.justReleased('jump')) this.charge = 0;

    const cda = tuck ? (board ? 0.32 : 0.24) : 0.5 + this.brake * 0.15;
    // pushing on the flats: skis double-pole, so the shove comes in pulses with each pull
    const pushing = input.held('forward') && p.grounded && !tuck && !swapping && p.speed < 6 && this.brake < 0.2;
    if (!board && pushing) this.anim.polePhase = (this.anim.polePhase + dt * TAU * 1.25) % TAU;
    else if (!board && this.anim.pole < 0.05) this.anim.polePhase = 0;
    this.anim.pole = damp(this.anim.pole, !board && pushing ? 1 : 0, 6, dt);
    let throttle = input.held('forward') ? 1 : 0;
    if (!board && pushing) throttle = 0.5 + 1.5 * Math.max(0, Math.sin(this.anim.polePhase));
    p.stepRide(dt, { steer: this.steer, throttle, brake: this.brake, tuck, jump }, cda);
    this.handleEvents(p.events);
    p.events.length = 0;

    if (this.loco === 'air' || (!p.grounded && p.airTime > 0.2)) this.updateAir(dt);

    // cliffs: sliding on near-vertical ground is a fall
    if (this.loco === 'ride' && p.grounded && p.slopeDeg > 52 && p.speed > 4) this.startRagdoll('fall', 0.45);
    // grinding over rock hurts
    if (p.grounded && p.surface === 'rock' && p.speed > 4) { this.ctx.state.player.impact = Math.min(1, this.ctx.state.player.impact + dt * 0.12); this.lastHit = this.time; }
  }

  private handleEvents(evs: PhysicsEvent[]) {
    for (const e of evs) {
      if (e.type === 'takeoff') {
        if (e.jumped) { this.enterAir(); this.crouchVel -= 6; }
      } else if (e.type === 'land') {
        if (this.loco === 'air') this.land(e.normalSpeed);
        else if (e.normalSpeed > 4) { this.absorb = Math.min(1, e.normalSpeed / 10); this.crouchVel += Math.min(4, e.normalSpeed * 0.3); }
      } else if (e.type === 'hit') {
        this.lastAirOrHit = this.time;
        if (e.speed > 11 || (e.speed > 7 && this.loco === 'air')) this.startRagdoll('obstacle', Math.min(1, 0.35 + e.speed / 25));
        else this.hurt(Math.min(0.7, e.speed / 14), 'obstacle');
      }
    }
  }

  private enterAir() {
    if (this.loco === 'air') return;
    this.loco = 'air';
    this.resetAir();
    this.air.startY = this.air.peakY = this.phys.pos.y;
  }

  private updateAir(dt: number) {
    const { input } = this.ctx;
    if (this.loco !== 'air') this.enterAir();
    const a = this.air;
    const board = this.cfg.equipment === 'snowboard';
    a.time += dt;
    a.peakY = Math.max(a.peakY, this.phys.pos.y);
    const flipIn = (input.held('back') ? 1 : 0) - (input.held('forward') ? 1 : 0);
    const spinIn = (input.held('left') ? 1 : 0) - (input.held('right') ? 1 : 0);
    // a short delay so a mere bump doesn't start spinning
    const canTrick = a.time > 0.08;
    if (flipIn && canTrick) { a.flipVel = damp(a.flipVel, flipIn * 7.6, 6, dt); a.tricked = true; }
    else {
      const target = Math.round(a.flip / TAU) * TAU; // finish or undo the rotation
      a.flipVel += ((target - a.flip) * 28 - a.flipVel * 8.5) * dt;
    }
    if (spinIn && canTrick) { a.spinVel = damp(a.spinVel, spinIn * (board ? 7 : 6.3), 5, dt); a.tricked = true; }
    else {
      const target = Math.round(a.spin / Math.PI) * Math.PI;
      a.spinVel += ((target - a.spin) * 28 - a.spinVel * 8.5) * dt;
    }
    a.flipVel = THREE.MathUtils.clamp(a.flipVel, -8, 8);
    a.spinVel = THREE.MathUtils.clamp(a.spinVel, -8, 8);
    a.flip += a.flipVel * dt;
    a.spin += a.spinVel * dt;
    if (input.held('crouch') && canTrick) a.grabTime += dt;
  }

  private land(vn: number) {
    const a = this.air;
    const { bus } = this.ctx;
    const board = this.cfg.equipment === 'snowboard';
    const flips = Math.round(a.flip / TAU);
    const halfSpins = Math.round(a.spin / Math.PI);
    const fr = Math.abs(a.flip - flips * TAU);
    const sr = Math.abs(a.spin - halfSpins * Math.PI);
    const speed = this.phys.speed;
    this.lastAirOrHit = this.time;
    this.loco = 'ride';
    const drop = a.peakY - this.phys.pos.y;
    if (fr > 1.0 || (sr > 1.1 && speed > 6) || vn > 15.5) {
      this.startRagdoll('landing', Math.min(1, 0.45 + vn / 30 + fr * 0.2));
      return;
    }
    // landed: heading picks up the completed half spins (switch landings allowed)
    this.phys.heading += halfSpins * Math.PI;
    const hard = THREE.MathUtils.clamp((vn - 7) / 8, 0, 0.6) + fr * 0.35 + sr * 0.25;
    if (hard > 0.06) this.hurt(hard, 'landing');
    this.absorb = THREE.MathUtils.clamp(vn / 9, 0.25, 1);
    this.crouchVel += Math.min(7, 1.5 + vn * 0.6);
    this.bounceVel -= Math.min(1.2, 0.25 + vn * 0.08);
    this.anim.flail = Math.min(1, fr * 1.2 + sr);
    // visual residue eases out
    this.anim.flip = a.flip - flips * TAU;
    this.anim.spin = a.spin - halfSpins * Math.PI;
    // trick credit
    const clean = hard < 0.25;
    const parts: string[] = [];
    const deg = Math.abs(halfSpins) * 180;
    if (deg >= 180) parts.push(`${deg}`);
    const nf = Math.abs(flips);
    if (nf) parts.push(`${['', '', 'Double ', 'Triple ', 'Quad '][Math.min(nf, 4)]}${flips > 0 ? 'Backflip' : 'Frontflip'}`);
    const grab = a.grabTime > 0.25;
    if (grab) parts.push(board ? 'Indy Grab' : 'Mute Grab');
    if (!parts.length && a.time > 1.3) parts.push(drop > 12 ? 'Huck' : 'Big Air');
    if (parts.length && clean) {
      const score = Math.round((100 + nf * 500 + deg * 1.6 + (grab ? 150 + a.grabTime * 100 : 0) + a.time * 60) * (hard < 0.08 ? 1.25 : 1));
      bus.emit('player:trick', { name: parts.join(' '), score });
    }
    a.flip = a.spin = a.flipVel = a.spinVel = 0;
    a.grabTime = 0;
  }

  /** Taking skis/board off or on. Returns true while the swap is playing. */
  private updateSwap(dt: number): boolean {
    if (this.swapT < 0) return false;
    this.swapT += dt;
    this.phys.vel.multiplyScalar(Math.exp(-dt * 6));
    if (!this.swapped && this.swapT > 0.45) {
      this.swapped = true;
      this.gearOn = !this.gearOn;
      this.applyGear();
    }
    if (this.swapT > 0.9) {
      this.swapT = -1;
      this.loco = this.gearOn ? 'ride' : 'walk';
      this.phys.vel.set(0, 0, 0);
      return false;
    }
    return true;
  }

  // ---------------------------------------------------------------- walking

  private updateWalk(dt: number) {
    const { input } = this.ctx;
    const p = this.phys;
    const swapping = this.updateSwap(dt);
    const fwdIn = (input.held('forward') ? 1 : 0) - (input.held('back') ? 1 : 0);
    const sideIn = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0);
    const first = this.rig.mode === 'first';
    // first person: mouse turns the body, movement is relative to it
    if (first) { p.heading += this.rig.lookYaw * 0.9; this.rig.lookYaw *= 0.1; }
    const yaw = first ? p.heading : this.rig.orbitYaw;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    let mx = fx * fwdIn + rx * sideIn, mz = fz * fwdIn + rz * sideIn;
    if (swapping) mx = mz = 0;
    const len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; }
    const keepHeading = first ? p.heading : null;
    p.stepWalk(dt, { moveX: mx, moveZ: mz, run: input.held('crouch'), jump: input.justPressed('jump') && !swapping });
    if (keepHeading !== null) p.heading = keepHeading;
    for (const e of p.events) {
      if (e.type === 'land' && e.normalSpeed > 9) this.hurt(Math.min(0.8, (e.normalSpeed - 8) / 8), 'fall');
      if (e.type === 'land' && e.normalSpeed > 14) this.startRagdoll('fall', 0.6);
      if (e.type === 'hit' && e.speed > 3) this.hurt(0.1, 'obstacle');
    }
    p.events.length = 0;
    const hs = Math.hypot(p.vel.x, p.vel.z);
    const stride = hs > 2.6 ? 1.05 : 0.7;
    this.anim.walkPhase += (hs * dt / stride) * Math.PI;
    const blendWant = hs < 0.12 ? 0 : hs < 2.2 ? Math.min(1, hs / 1.5) : 1 + Math.min(1, (hs - 2.2) / 1.8);
    this.anim.walkBlend = damp(this.anim.walkBlend, blendWant, 8, dt);
  }

  // ---------------------------------------------------------------- ragdoll

  private updateRagdoll(dt: number) {
    const r = this.ragdoll;
    r.step(dt);
    r.apply(this.model);
    this.placeBoardBetweenFeet();
    const pel = r.pelvis;
    const t = this.ctx.world.terrain;
    this.phys.pos.set(pel.x, t.heightAt(pel.x, pel.z), pel.z);
    r.velocity(this.phys.vel, dt);
    this.phys.grounded = pel.y - t.heightAt(pel.x, pel.z) < 0.4;
    if ((r.stillFor > 1.1 && r.time > 1.5) || r.time > 8) this.finishRagdoll();
  }

  /** Snowboard stays strapped to both boots while tumbling. */
  private placeBoardBetweenFeet() {
    if (this.cfg.equipment !== 'snowboard') return;
    // board is parented to the front ankle; aim it at the back foot
    const m = this.model;
    const goofy = this.cfg.stance === 'goofy';
    const front = goofy ? m.j.rAnkle : m.j.lAnkle, back = goofy ? m.j.lAnkle : m.j.rAnkle;
    const a = front.getWorldPosition(new THREE.Vector3());
    const b = back.getWorldPosition(new THREE.Vector3());
    const dir = b.sub(a).normalize();
    front.getWorldQuaternion(_q);
    const bodyUp = _v.set(0, 1, 0).applyQuaternion(_q);
    const z = dir, x = new THREE.Vector3().crossVectors(bodyUp, z).normalize(), y = new THREE.Vector3().crossVectors(z, x);
    const wq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    m.setWorldQuat(m.board, wq);
  }

  // ---------------------------------------------------------------- lifts / lodges

  private updateAnchored(dt: number, a: PlayerAnchor) {
    const m = this.model;
    if (!this.wasAnchored) {
      this.wasAnchored = true;
      if (this.loco === 'ragdoll') this.endRagdoll();
      this.loco = 'anchored';
      this.swapT = -1;
      this.resetAir();
      this.recover = null;
      this.phys.vel.set(0, 0, 0);
      const camYaw = this.rig.mode === 'first' ? this.phys.heading + this.rig.lookYaw : this.rig.orbitYaw;
      this.rig.lookYaw = wrap(camYaw - a.heading);
      this.anchorHeading = a.heading;
    }
    this.applyGear();
    this.lastAnchorPos.copy(a.position);
    this.phys.pos.copy(a.position);
    this.phys.vel.copy(a.velocity);
    this.phys.heading = a.heading;
    this.phys.grounded = true;
    this.updateImpact(dt);
    this.writeState();

    m.root.position.copy(a.position);
    m.root.quaternion.setFromEuler(_e.set(a.pitch ?? 0, a.heading, a.roll ?? 0, 'YXZ'));
    const an = this.anim;
    an.kind = anchorPoseKind(a.pose);
    an.equipment = this.cfg.equipment;
    an.goofy = this.cfg.stance === 'goofy';
    an.holding = a.holding ?? null;
    an.carrying = false;
    an.crouch = damp(an.crouch, a.pose === 'tbar' ? 0.3 : 0.12, 5, dt);
    an.lean = damp(an.lean, 0, 5, dt);
    an.forward = damp(an.forward, a.pose === 'tbar' ? -0.1 : 0.1, 5, dt);
    an.plow = damp(an.plow, 0, 5, dt);
    an.tuck = an.air = an.grab = an.flail = an.swap = an.pole = 0;
    an.flip = an.spin = 0;
    const hs = Math.hypot(a.velocity.x, a.velocity.z);
    an.walkPhase += (hs * dt / 0.7) * Math.PI;
    const want = a.pose === 'walk' || a.pose === 'carry' ? (hs < 0.12 ? 0 : Math.min(1, hs / 1.5)) : 0;
    an.walkBlend = damp(an.walkBlend, want, 8, dt);
    const floorY = a.position.y;
    an.groundAt = () => floorY;
    const lodge = a.kind === 'lodge';
    // camera keeps its own world yaw so indoor WASD (relative to camera) stays stable
    if (this.rig.mode === 'first') this.rig.lookYaw = wrap(this.rig.lookYaw + this.anchorHeading - a.heading);
    this.anchorHeading = a.heading;
    const limit = lodge ? Math.PI : 2.4;
    an.lookYaw = THREE.MathUtils.clamp(this.rig.lookYaw, -1.3, 1.3);
    an.lookPitch = this.rig.lookPitch;
    pose(m, an);
    an.groundAt = (x, z) => this.ctx.world.terrain.heightAt(x, z);
    this.rig.update(dt, m, {
      bodyYaw: a.heading, travelYaw: a.heading, speed: lodge ? 0 : a.velocity.length(), lean: 0, moving: !lodge,
      freeLookLimit: limit, recenter: false,
    });
  }

  private leaveAnchor() {
    this.wasAnchored = false;
    const p = this.lastAnchorPos;
    // keep the lift's release speed (e.g. gliding down the unload ramp) instead of stopping dead
    const exitVel = _v2.copy(this.phys.vel);
    this.phys.place(p.x, undefined, p.z, this.phys.heading);
    this.phys.grounded = true;
    if (this.gearOn && exitVel.lengthSq() > 0.01) {
      const n = this.phys.normal;
      this.phys.vel.copy(exitVel).addScaledVector(n, -exitVel.dot(n)); // along the snow
      const hs = Math.hypot(exitVel.x, exitVel.z);
      if (hs > 0.5) this.phys.heading = Math.atan2(-exitVel.x, -exitVel.z);
    }
    this.loco = this.gearOn ? 'ride' : 'walk';
    this.anim.kind = 'ride';
    this.model.attachGearToFeet(false);
    this.applyGear();
    this.rig.lookYaw = 0;
  }

  // ---------------------------------------------------------------- shared

  private updateImpact(dt: number) {
    const p = this.ctx.state.player;
    if (this.time - this.lastHit > 1.4) p.impact = Math.max(0, p.impact - dt * 0.22);
  }

  private updateSafety() {
    const { world, saves } = this.ctx;
    const p = this.phys;
    const t = world.terrain;
    if (!t.inBounds(p.pos.x, p.pos.z, 2) || p.pos.y < t.minHeight - 50) { this.resetToSafeSpot('out-of-bounds'); return; }
    if (this.loco === 'air' || !p.grounded) this.lastAirOrHit = this.time;
    const safe = (this.loco === 'ride' || this.loco === 'walk') && p.grounded && this.swapT < 0 && !this.recover
      && p.slopeDeg < 32 && p.speed < 22 && this.ctx.state.player.impact < 0.35 && p.surface !== 'rock'
      && t.inBounds(p.pos.x, p.pos.z, 60) && this.time - this.lastAirOrHit > 2;
    if (safe) saves.recordSafeSpot(p.pos, p.heading, 3);
  }

  private writeState() {
    const s = this.ctx.state.player;
    const p = this.phys;
    s.position.copy(p.pos);
    s.velocity.copy(p.vel);
    s.heading = p.heading;
    s.speedKmh = p.vel.length() * 3.6;
    s.grounded = p.grounded;
    s.equipment = this.cfg.equipment;
    s.cameraMode = this.rig.mode;
    s.altitude = p.pos.y;
    let mode: LocomotionMode;
    const a = this.ctx.state.anchor;
    if (a) mode = a.kind;
    else if (this.loco === 'ragdoll') mode = 'ragdoll';
    else if (this.loco === 'air') mode = 'air';
    else if (this.loco === 'walk' || !this.gearOn) mode = 'walk';
    else mode = this.cfg.equipment;
    s.mode = mode;
  }

  // ---------------------------------------------------------------- animation

  private animate(dt: number) {
    const m = this.model;
    const p = this.phys;
    const an = this.anim;
    const { input } = this.ctx;
    const board = this.cfg.equipment === 'snowboard';
    an.equipment = this.cfg.equipment;
    an.goofy = this.cfg.stance === 'goofy';
    an.holding = null;
    an.carrying = !this.gearOn;
    if (this.loco === 'ragdoll') return;

    const swapK = this.swapT >= 0 ? Math.sin(Math.min(1, this.swapT / 0.9) * Math.PI) : 0;
    an.swap = swapK;
    this.absorb = Math.max(0, this.absorb - dt * 2.2);
    const speed = p.speed;

    if (this.loco === 'walk') {
      an.kind = 'walk';
      m.root.position.copy(p.pos);
      _q.setFromAxisAngle(_up, p.heading);
      m.root.quaternion.slerp(_q, 1 - Math.exp(-dt * 14));
      an.lookYaw = this.rig.mode === 'first' ? 0 : 0;
      an.lookPitch = this.rig.mode === 'first' ? this.rig.lookPitch : 0;
      pose(m, an);
      this.blendRecover(dt);
      return;
    }

    an.kind = 'ride';
    const inAir = this.loco === 'air';
    const tuck = input.held('crouch') && !inAir && this.swapT < 0 ? 1 : 0;
    // inclination from the turn: tan(lean) = v*omega/g. A soft spring gives a
    // little follow-through when switching edges instead of a robotic snap.
    const leanWant = inAir ? 0 : THREE.MathUtils.clamp(-Math.atan2(speed * p.turnRate, G), -0.85, 0.85) * THREE.MathUtils.clamp(speed / 3, 0, 1);
    [an.lean, this.leanVel] = spring(an.lean, this.leanVel, leanWant, 8, 0.8, dt);
    // edge change = unweighting: rise a touch between turns, sink into the arc
    const edgeChange = Math.min(1, Math.abs(this.leanVel) * 0.6) * THREE.MathUtils.clamp(speed / 6, 0, 1);
    const carve = Math.abs(an.lean) * 0.25;
    const idle = !inAir && speed < 0.4 && this.swapT < 0 ? 1 : 0;
    const crouchWant = 0.22 + tuck * (board ? 0.4 : 0.6) + this.charge * 0.6 + this.brake * 0.12 + this.absorb * 0.4
      + carve - edgeChange * 0.08 + (this.recover ? 0.5 * (1 - this.recover.t) : 0)
      + idle * Math.sin(this.time * 1.1) * 0.03 * (1 - an.pole)
      + an.pole * Math.max(0, Math.sin(an.polePhase)) * 0.18;
    // springy legs: squash on landings, a quick extension on the pop, slight overshoot
    [an.crouch, this.crouchVel] = spring(an.crouch, this.crouchVel, Math.min(1, crouchWant), 13, 0.55, dt);
    an.crouch = THREE.MathUtils.clamp(an.crouch, -0.12, 1.05);
    an.forward = damp(an.forward, 0.35 + tuck * 0.55 + (input.held('forward') ? 0.12 : 0) - this.absorb * 0.1 + this.charge * 0.1, 6, dt);
    an.tuck = damp(an.tuck, board ? 0 : tuck, 6, dt);
    an.air = damp(an.air, inAir ? 1 : 0, 7, dt);
    an.grab = damp(an.grab, inAir && input.held('crouch') && this.air.time > 0.08 ? 1 : 0, 10, dt);
    an.flail = Math.max(0, an.flail - dt * 1.5);
    // stop: hockey stop when fast, snowplow when slow (skis)
    const stopK = this.brake * THREE.MathUtils.clamp((speed - 4) / 5, 0, 1);
    if (Math.abs(this.steer) > 0.2) this.stopDir = Math.sign(this.steer);
    this.stopYaw = damp(this.stopYaw, (board ? 1 : stopK) * stopK * this.stopDir * 1.05, 6, dt);
    an.plow = damp(an.plow, board ? 0 : this.brake * (1 - stopK), 6, dt);
    if (stopK > 0.1) an.lean = damp(an.lean, this.stopDir * 0.4 * stopK, 6, dt);
    if (inAir) {
      an.flip = this.air.flip;
      an.spin = this.air.spin;
    } else {
      an.flip = damp(an.flip, 0, 10, dt);
      an.spin = damp(an.spin, 0, 10, dt);
    }
    an.lookYaw = this.rig.mode === 'first' ? this.rig.lookYaw : 0;
    an.lookPitch = this.rig.mode === 'first' ? this.rig.lookPitch : 0;

    // root: on the slope, facing the skis
    [this.bounceY, this.bounceVel] = spring(this.bounceY, this.bounceVel, 0, 14, 0.5, dt);
    m.root.position.copy(p.pos);
    if (!inAir) m.root.position.addScaledVector(p.normal, Math.max(-0.12, this.bounceY) * m.root.scale.x);
    _qy.setFromAxisAngle(_up, p.heading - this.stopYaw);
    _q.setFromUnitVectors(_up, p.normal).multiply(_qy);
    m.root.quaternion.slerp(_q, 1 - Math.exp(-dt * 16));
    pose(m, an);
    this.blendRecover(dt);
  }

  /** After a ragdoll, blend from the crumpled pose into the live pose. */
  private blendRecover(dt: number) {
    const r = this.recover;
    if (!r) return;
    r.t = Math.min(1, r.t + dt / 1.1);
    const k = r.t * r.t * (3 - 2 * r.t);
    const m = this.model;
    for (const [name, q] of r.quats) m.j[name].quaternion.copy(q.clone().slerp(m.j[name].quaternion, k));
    m.root.position.lerpVectors(r.rootPos, m.root.position, k);
    m.root.quaternion.copy(r.rootQuat.clone().slerp(m.root.quaternion, k));
    m.root.updateMatrixWorld(true);
    if (r.t >= 1) this.recover = null;
  }

  private updateCamera(dt: number) {
    const p = this.phys;
    const hs = Math.hypot(p.vel.x, p.vel.z);
    const travelYaw = hs > 1 ? Math.atan2(-p.vel.x, -p.vel.z) : p.heading;
    const rag = this.loco === 'ragdoll';
    this.rig.update(dt, this.model, {
      bodyYaw: p.heading - this.stopYaw * 0.3,
      travelYaw,
      speed: p.speed,
      lean: this.anim.lean,
      moving: hs > 2 || rag,
      freeLookLimit: this.loco === 'walk' ? 0.3 : 2.0,
      recenter: this.loco !== 'walk',
      ragdollFocus: rag ? this.ragdoll.pelvis : null,
    });
  }
}

export { forwardOf };
