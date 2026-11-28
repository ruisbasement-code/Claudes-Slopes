/**
 * Procedural animation for the rider. The controller fills an AnimParams with
 * smoothed values every frame; pose() turns them into joint rotations and
 * solves leg IK so boots stay locked on the skis/board (or planted on the
 * ground while walking).
 */
import * as THREE from 'three';
import { ANKLE_H, CharacterModel, solveLegIK } from './CharacterModel';
import type { AnchorPose } from '../core/types';

export type PoseKind = 'ride' | 'walk' | 'sit' | 'eat' | 'stand' | 'tbar';

export interface AnimParams {
  kind: PoseKind;
  equipment: 'ski' | 'snowboard';
  goofy: boolean;
  /** 0 standing tall .. 1 deepest crouch. */
  crouch: number;
  /** Inclination into the turn, radians, positive = leaning right. */
  lean: number;
  /** Forward lean of the upper body, radians (positive = forward). */
  forward: number;
  /** Snowplow amount 0..1 (skis only). */
  plow: number;
  /** Arms: 0 relaxed, 1 tuck. */
  tuck: number;
  /** Air: 0 ground .. 1 airborne (legs tuck, arms out). */
  air: number;
  grab: number;
  /** Flip (pitch, + = back) and spin (yaw) angles of the whole body. */
  flip: number;
  spin: number;
  /** Arm flail for wobbly landings / big air (0..1). */
  flail: number;
  /** Look direction relative to the body (head follows). */
  lookYaw: number;
  lookPitch: number;
  /** Walk cycle phase (radians) and blend 0 idle .. 1 walk .. 2 run. */
  walkPhase: number;
  walkBlend: number;
  /** Gear-swap crouch 0..1 (taking skis off / on). */
  swap: number;
  /** Double-pole push on the flats: blend 0..1 and cycle phase (radians). */
  pole: number;
  polePhase: number;
  /** Carrying skis/board while walking. */
  carrying: boolean;
  holding: 'tray' | 'fork' | 'cup' | null;
  time: number;
  /** Ground height lookup for foot planting (walk). */
  groundAt: (x: number, z: number) => number;
}

export function defaultAnimParams(): AnimParams {
  return {
    kind: 'ride', equipment: 'ski', goofy: false, crouch: 0.25, lean: 0, forward: 0.3, plow: 0, tuck: 0, air: 0, grab: 0,
    flip: 0, spin: 0, flail: 0, lookYaw: 0, lookPitch: 0, walkPhase: 0, walkBlend: 0, swap: 0, pole: 0, polePhase: 0, carrying: false,
    holding: null, time: 0, groundAt: () => 0,
  };
}

const _t = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _e = new THREE.Euler();
const _up = new THREE.Vector3();
const _v = new THREE.Vector3();

function setRot(o: THREE.Object3D, x: number, y: number, z: number, order: THREE.EulerOrder = 'XYZ') {
  o.rotation.set(x, y, z, order);
}

export function pose(m: CharacterModel, a: AnimParams) {
  const j = m.j;
  const ski = a.equipment === 'ski';
  const sgn = a.goofy ? -1 : 1;
  m.resetPose();
  m.pivot.rotation.set(a.flip, a.spin, 0, 'YXZ');
  m.lean.rotation.set(0, 0, -a.lean);
  m.j.pelvis.position.set(0, 0.92, 0);
  if (!m.gearOnFeet) {
    m.lSki.position.set(-0.12, 0, 0); m.lSki.rotation.set(0, 0, 0);
    m.rSki.position.set(0.12, 0, 0); m.rSki.rotation.set(0, 0, 0);
  }
  m.frame.position.set(0, -0.95, 0);
  m.lPole.rotation.set(0, 0, 0); m.rPole.rotation.set(0, 0, 0);

  if (a.kind === 'walk') return poseWalk(m, a);
  if (a.kind === 'sit' || a.kind === 'eat') return poseSit(m, a);

  const breathe = Math.sin(a.time * 1.6) * 0.012;
  const c = THREE.MathUtils.clamp(a.crouch + a.swap * 0.7, 0, 1);
  const airTuck = a.air * (0.35 + a.grab * 0.45);
  const cc = THREE.MathUtils.clamp(c + airTuck, 0, 1.1);
  // pelvis drops and moves back as knees bend (ski boots push shins forward)
  const hipY = 0.92 - 0.36 * cc;
  const back = ski ? 0.1 * cc : 0.02 * cc;
  const latShift = -a.lean * 0.08; // hips stay a touch inside
  if (ski) {
    j.pelvis.position.set(latShift, hipY + breathe, back);
    j.pelvis.rotation.set(0, a.lean * 0.15, 0);
    // angulation: upper body stays more level than the legs
    j.spine.rotation.set(-a.forward * 0.55 - cc * 0.25, 0, a.lean * 0.35);
    j.chest.rotation.set(-a.forward * 0.45 - cc * 0.2, -a.lean * 0.2, a.lean * 0.25);
  } else {
    const yaw = -sgn * 1.35;
    j.pelvis.position.set(0, hipY + breathe, 0);
    j.pelvis.rotation.set(0, yaw, 0);
    // board lean: leaning right of travel = toes (regular) -> fold forward at the waist
    const toe = a.lean * sgn;
    j.spine.rotation.set(-0.15 - cc * 0.35 - Math.max(0, toe) * 0.5 + Math.max(0, -toe) * 0.15, 0, 0);
    j.chest.rotation.set(-0.1 - cc * 0.25, sgn * 0.35, 0);
  }
  // head: look direction + keep eyes level-ish
  // riders look ahead into the turn
  const headYawBase = (ski ? 0 : sgn * 0.95) - a.lean * 0.35 * (1 - a.air);
  const spineTilt = j.spine.rotation.x + j.chest.rotation.x;
  setRot(j.neck, -spineTilt * 0.45 + a.lookPitch * 0.4, (headYawBase + a.lookYaw) * 0.45, 0, 'YXZ');
  setRot(j.head, -spineTilt * 0.25 + a.lookPitch * 0.5, (headYawBase + a.lookYaw) * 0.45, ski ? -a.lean * 0.3 : 0, 'YXZ');

  // arms
  if (a.kind === 'tbar') {
    setRot(j.lShoulder, 0.9, 0, 0.15); setRot(j.rShoulder, 0.9, 0, -0.15);
    j.lElbow.rotation.x = 0.7; j.rElbow.rotation.x = 0.7;
  } else if (ski) {
    const tuck = a.tuck;
    // double pole: reach forward and plant (phase 0), pull through with a
    // crunch of the torso (0..PI), then swing the arms back up (PI..2PI)
    const pl = a.pole * (1 - tuck);
    const swing = Math.cos(a.polePhase), push = Math.max(0, Math.sin(a.polePhase));
    if (pl > 0.01) {
      j.spine.rotation.x -= 0.4 * push * pl;
      j.chest.rotation.x -= 0.12 * push * pl;
    }
    // in the air the arms come forward and paddle gently for balance
    const paddle = Math.sin(a.time * 5.5) * 0.1 * a.air * (1 - a.grab);
    let sx = THREE.MathUtils.lerp(0.5, 1.05, tuck) + Math.sin(a.time * 2.2) * 0.02 + a.air * 0.25;
    const sz = THREE.MathUtils.lerp(0.28, 0.12, tuck) + a.flail * 0.9 + a.air * 0.2;
    let ex = THREE.MathUtils.lerp(0.85, 1.75, tuck);
    // outside arm lifts a little for balance in a carve
    sx = THREE.MathUtils.lerp(sx, 0.4 + 0.9 * swing, pl);
    ex = THREE.MathUtils.lerp(ex, 0.2 + 0.7 * (0.5 + 0.5 * swing), pl);
    const outL = Math.max(0, a.lean) * 0.35 * (1 - tuck), outR = Math.max(0, -a.lean) * 0.35 * (1 - tuck);
    setRot(j.lShoulder, sx + paddle + a.flail * 0.6 * Math.sin(a.time * 13), 0, -sz - outL);
    setRot(j.rShoulder, sx - paddle + a.flail * 0.6 * Math.cos(a.time * 11), 0, sz + outR);
    j.lElbow.rotation.x = ex; j.rElbow.rotation.x = ex;
    // poles angle back-down, inside pole reaches forward in a turn
    // cancel the arm + torso pitch so poles trail ~25 deg behind vertical; tuck pins them under the arms
    const plant = THREE.MathUtils.clamp(a.lean * 2, -1, 1);
    const torso = j.spine.rotation.x + j.chest.rotation.x;
    // pole trail angle: near vertical at the plant, far back at the end of the push
    const trail = THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.45, 1.35, tuck), 0.3 + 0.9 * (0.5 - 0.5 * swing), pl);
    const base = -(sx + ex) - torso - trail;
    m.lPole.rotation.set(base + Math.max(0, -plant) * 0.35 * (1 - tuck), 0, sz * 0.6);
    m.rPole.rotation.set(base + Math.max(0, plant) * 0.35 * (1 - tuck), 0, -sz * 0.6);
  } else {
    const spread = 0.45 + a.flail * 0.8 + a.air * 0.35 + Math.abs(a.lean) * 0.25;
    const wave = Math.sin(a.time * 4.5) * 0.12 * a.air;
    setRot(j.lShoulder, 0.35 + Math.sin(a.time * 1.3) * 0.03 + wave, 0, -spread);
    setRot(j.rShoulder, 0.35 - wave, 0, spread);
    j.lElbow.rotation.x = 0.6; j.rElbow.rotation.x = 0.6;
  }
  // grab: lead hand reaches down to the ski / board
  if (a.grab > 0.01) {
    const g = a.grab;
    j.rShoulder.rotation.x = THREE.MathUtils.lerp(j.rShoulder.rotation.x, ski ? 0.35 : 0.2, g);
    j.rShoulder.rotation.z = THREE.MathUtils.lerp(j.rShoulder.rotation.z, 0.05, g);
    j.rElbow.rotation.x = THREE.MathUtils.lerp(j.rElbow.rotation.x, 0.15, g);
    j.spine.rotation.x -= 0.35 * g;
  }
  // gear swap: reach down to the bindings
  if (a.swap > 0.01) {
    j.spine.rotation.x -= 0.6 * a.swap;
    j.rShoulder.rotation.x = THREE.MathUtils.lerp(j.rShoulder.rotation.x, 0.9, a.swap);
    j.rElbow.rotation.x = THREE.MathUtils.lerp(j.rElbow.rotation.x, 0.2, a.swap);
  }

  // skis: snowplow wedge, air separation
  if (ski) {
    const p = a.plow;
    m.lSki.position.x = -0.12 - p * 0.14;
    m.rSki.position.x = 0.12 + p * 0.14;
    m.lSki.rotation.set(a.air * 0.05, -p * 0.3, -p * 0.22);
    m.rSki.rotation.set(a.air * 0.05, p * 0.3, p * 0.22);
    // in the air the skis are pulled up under the body
    m.lSki.position.y = m.rSki.position.y = airTuck * 0.25;
    if (a.grab > 0.01) m.rSki.position.y += 0.06 * a.grab;
  } else {
    m.board.position.y = airTuck * 0.25;
    m.board.rotation.set(0, 0, 0);
  }

  // legs: IK onto the bindings
  m.root.updateMatrixWorld(true);
  solveFeetOnGear(m, ski, sgn);
}

const _bind = new THREE.Vector3();
const _gq = new THREE.Quaternion();

/** Lock both boots to the skis/board with two-bone IK. */
export function solveFeetOnGear(m: CharacterModel, ski: boolean, sgn: number) {
  const s = m.root.scale.x;
  m.pelvis().getWorldDirection(_pole); // +Z world of pelvis = back; knees bend to the front
  _pole.negate();
  for (const side of ['l', 'r'] as const) {
    let holder: THREE.Object3D;
    if (ski) {
      holder = side === 'l' ? m.lSki : m.rSki;
      _bind.set(0, 0.05, -0.02);
    } else {
      holder = m.board;
      const front = side === 'l' ? -1 : 1; // regular: left foot forward (-Z)
      _bind.set(0, 0.05, front * sgn * 0.26);
    }
    holder.localToWorld(_bind);
    holder.getWorldQuaternion(_gq);
    _up.set(0, 1, 0).applyQuaternion(_gq);
    _t.copy(_bind).addScaledVector(_up, ANKLE_H * s);
    solveLegIK(m, side, _t, _pole);
    // boot sits flat on the binding
    if (!ski) _gq.multiply(_q2.setFromAxisAngle(_v.set(0, 1, 0), -sgn * Math.PI / 2 + (side === 'l' ? -0.25 : 0.1) * sgn));
    m.setWorldQuat(m.j[`${side}Ankle`], _gq);
  }
}

function poseWalk(m: CharacterModel, a: AnimParams) {
  const j = m.j;
  const s = m.root.scale.x;
  const b = THREE.MathUtils.clamp(a.walkBlend, 0, 2);
  const walk = Math.min(1, b), run = Math.max(0, b - 1);
  const ph = a.walkPhase;
  const stride = (0.34 + 0.22 * run) * walk;
  const lift = (0.1 + 0.08 * run) * walk;
  const bob = Math.abs(Math.cos(ph)) * 0.035 * walk + run * 0.05;
  const breathe = Math.sin(a.time * 1.6) * 0.01 * (1 - walk);
  const swapDip = a.swap * 0.35;
  m.pivot.rotation.set(0, 0, 0);
  m.lean.rotation.set(0, 0, 0);
  // feet targets in world, planted on the terrain
  m.root.updateMatrixWorld(true);
  const footY: number[] = [];
  const targets: THREE.Vector3[] = [];
  for (const [i, side] of [[0, -1], [1, 1]] as const) {
    const p = ph + i * Math.PI;
    const fz = -Math.cos(p) * stride;
    const up = Math.max(0, Math.sin(p)) * lift;
    const t = new THREE.Vector3(side * 0.11, 0, fz - 0.02);
    m.root.localToWorld(t);
    const gy = a.groundAt(t.x, t.z);
    t.y = gy + (ANKLE_H + up) * s;
    footY.push(gy);
    targets.push(t);
  }
  // lower the hips if a foot is downhill of the root
  const drop = Math.max(0, m.root.position.y - Math.min(footY[0], footY[1])) / s;
  j.pelvis.position.set(0, 0.9 - bob + breathe - Math.min(0.3, drop) - swapDip, 0.0);
  j.pelvis.rotation.set(0, Math.sin(ph) * 0.12 * walk, Math.cos(ph) * 0.04 * walk);
  j.spine.rotation.set(-0.06 - run * 0.25 - a.swap * 0.7, -Math.sin(ph) * 0.1 * walk, 0);
  j.chest.rotation.set(-0.04, -Math.sin(ph) * 0.12 * walk, 0);
  setRot(j.neck, 0.1 + run * 0.15 + a.lookPitch * 0.4, a.lookYaw * 0.45, 0, 'YXZ');
  setRot(j.head, 0.05 + a.lookPitch * 0.5, a.lookYaw * 0.45, 0, 'YXZ');
  const swing = (0.35 + 0.55 * run) * walk;
  setRot(j.lShoulder, Math.sin(ph) * swing + run * 0.2, 0, -0.1);
  setRot(j.rShoulder, -Math.sin(ph) * swing + run * 0.2, 0, 0.1);
  j.lElbow.rotation.x = 0.25 + run * 1.0 + walk * 0.1;
  j.rElbow.rotation.x = 0.25 + run * 1.0 + walk * 0.1;
  const skiCarry = a.carrying && a.equipment === 'ski';
  if (skiCarry) {
    // right hand steadies the skis on the shoulder, left carries the poles
    setRot(j.rShoulder, 1.45 + Math.sin(ph) * 0.04, 0, 0.12);
    j.rElbow.rotation.x = 2.0;
    m.lPole.rotation.set(-(j.lShoulder.rotation.x + j.lElbow.rotation.x) + 0.25, 0, 0);
  }
  if (a.holding === 'tray') {
    setRot(j.lShoulder, 0.75, 0, 0.12); setRot(j.rShoulder, 0.75, 0, -0.12);
    j.lElbow.rotation.x = 0.9; j.rElbow.rotation.x = 0.9;
  } else if (a.holding === 'cup') {
    setRot(j.lShoulder, 0.4, 0, -0.1); j.lElbow.rotation.x = 1.4;
  }
  if (a.swap > 0.01) {
    j.rShoulder.rotation.x = THREE.MathUtils.lerp(j.rShoulder.rotation.x, 0.9, a.swap);
    j.rElbow.rotation.x = THREE.MathUtils.lerp(j.rElbow.rotation.x, 0.2, a.swap);
  }
  m.root.updateMatrixWorld(true);
  m.pelvis().getWorldDirection(_pole);
  _pole.negate();
  m.root.getWorldQuaternion(_q);
  for (const [i, side] of [[0, 'l'], [1, 'r']] as const) {
    solveLegIK(m, side, targets[i], _pole);
    // toe-off: tilt the foot a bit through the swing
    const p = ph + i * Math.PI;
    _e.set(Math.max(0, Math.sin(p)) * 0.35 * walk - Math.max(0, -Math.cos(p)) * 0.1 * walk, 0, 0);
    _q2.setFromEuler(_e);
    m.setWorldQuat(m.j[`${side}Ankle`], _q2.premultiply(_q));
  }
}

function poseSit(m: CharacterModel, a: AnimParams) {
  const j = m.j;
  m.pivot.rotation.set(0, 0, 0);
  m.lean.rotation.set(0, 0, 0);
  // root is the seat point: pelvis just above it
  m.frame.position.y = -0.95;
  j.pelvis.position.set(0, 0.95 + 0.1, 0);
  j.spine.rotation.set(0.12, 0, 0);
  j.chest.rotation.set(0.05, 0, 0);
  const sway = Math.sin(a.time * 0.9) * 0.05;
  setRot(j.neck, a.lookPitch * 0.45 - 0.05, a.lookYaw * 0.45, 0, 'YXZ');
  setRot(j.head, a.lookPitch * 0.5, a.lookYaw * 0.45, 0, 'YXZ');
  for (const side of [-1, 1] as const) {
    const L = side < 0 ? 'l' : 'r';
    setRot(j[`${L}Hip`], 1.45, side * 0.08, 0);
    j[`${L}Knee`].rotation.x = -1.35 + sway * side * (a.equipment === 'ski' ? 1 : 0.3);
    j[`${L}Ankle`].rotation.x = 0.1;
  }
  setRot(j.lShoulder, 0.55, 0, -0.1); setRot(j.rShoulder, 0.55, 0, 0.1);
  j.lElbow.rotation.x = 0.9; j.rElbow.rotation.x = 0.9;
  if (a.kind === 'eat') {
    const bite = Math.max(0, Math.sin(a.time * 1.4));
    setRot(j.rShoulder, 0.6 + bite * 0.5, 0, 0.25);
    j.rElbow.rotation.x = 1.4 + bite * 0.9;
    j.head.rotation.x -= 0.15;
  }
  if (a.holding === 'cup') { setRot(j.lShoulder, 0.5, 0, -0.15); j.lElbow.rotation.x = 1.5; }
  if (a.holding === 'tray') { setRot(j.lShoulder, 0.75, 0, 0.12); setRot(j.rShoulder, 0.75, 0, -0.12); j.lElbow.rotation.x = 0.9; j.rElbow.rotation.x = 0.9; }
  m.lPole.rotation.set(-1.3, 0, 0.1);
  m.rPole.rotation.set(-1.3, 0, -0.1);
  m.root.updateMatrixWorld(true);
}

/** Map an anchor pose from src/resort onto a pose kind. */
export function anchorPoseKind(p: AnchorPose): PoseKind {
  switch (p) {
    case 'sit': return 'sit';
    case 'eat': return 'eat';
    case 'tbar': return 'tbar';
    case 'stand': return 'stand';
    default: return 'walk';
  }
}
