/**
 * Procedural, articulated rider: a joint hierarchy (Object3D per joint) dressed
 * with smooth capsule/sphere meshes, plus skis + poles or a snowboard.
 *
 * Hierarchy (character faces -Z, Y up, units metres):
 *   root            world placement (ground point under the rider, heading + slope)
 *    └ lean         roll about the ground contact line (edging / inclination)
 *       └ pivot     at the centre of mass: flips and spins rotate here
 *          └ frame  back at ground level; holds `gear` (skis/board) and the body
 *             ├ gear ─ lSki, rSki | board
 *             └ pelvis ─ spine ─ chest ─ neck ─ head
 *                  │             └ lShoulder ─ lElbow ─ lHand (same for r)
 *                  └ lHip ─ lKnee ─ lAnkle (same for r)
 * Limb joints extend along local -Y in the rest pose.
 */
import * as THREE from 'three';
import type { CharacterConfig } from './customization';

export const COM_HEIGHT = 0.95;
export const THIGH = 0.45;
export const SHIN = 0.45;
export const ANKLE_H = 0.1; // ankle above the binding / sole
export const UPPER_ARM = 0.29;
export const FOREARM = 0.27;

export type JointName =
  | 'pelvis' | 'spine' | 'chest' | 'neck' | 'head'
  | 'lShoulder' | 'lElbow' | 'lHand' | 'rShoulder' | 'rElbow' | 'rHand'
  | 'lHip' | 'lKnee' | 'lAnkle' | 'rHip' | 'rKnee' | 'rAnkle';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _x = new THREE.Vector3();
const _y = new THREE.Vector3();
const _z = new THREE.Vector3();

/** Soft, matte, toy-like materials for a cozy stylized look (no shiny highlights). */
function mat(color: string, rough = 0.75, metal = 0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: Math.max(0.7, rough), metalness: Math.min(metal, 0.02) });
}

function shade(hex: string, f: number): string {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return '#' + c.getHexString();
}

export class CharacterModel {
  readonly root = new THREE.Group();
  readonly lean = new THREE.Group();
  readonly pivot = new THREE.Group();
  readonly frame = new THREE.Group();
  readonly gear = new THREE.Group();
  readonly j = {} as Record<JointName, THREE.Object3D>;
  /** Meshes hidden in first person (head, headwear, goggles). */
  readonly headMeshes: THREE.Object3D[] = [];
  lSki = new THREE.Group();
  rSki = new THREE.Group();
  board = new THREE.Group();
  /** Skis / board carried while walking. */
  carriedSkis = new THREE.Group();
  carriedBoard = new THREE.Group();
  lPole = new THREE.Group();
  rPole = new THREE.Group();
  props: Record<'tray' | 'fork' | 'cup', THREE.Object3D> = {} as any;
  readonly config: CharacterConfig;
  private disposables: Array<{ dispose(): void }> = [];

  constructor(cfg: CharacterConfig) {
    this.config = cfg;
    this.root.name = 'player.root';
    this.root.add(this.lean);
    this.lean.add(this.pivot);
    this.pivot.position.y = COM_HEIGHT;
    this.pivot.add(this.frame);
    this.frame.position.y = -COM_HEIGHT;
    this.frame.add(this.gear);
    this.build(cfg);
    const s = cfg.height;
    this.root.scale.setScalar(s);
    this.root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; }
    });
  }

  // ---------------------------------------------------------------- building

  private track<T extends { dispose(): void }>(x: T): T { this.disposables.push(x); return x; }

  private capsule(r: number, len: number, m: THREE.Material, down = true, sx = 1, sz = 1): THREE.Mesh {
    const g = this.track(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 6, 14));
    const mesh = new THREE.Mesh(g, m);
    mesh.position.y = down ? -len / 2 : len / 2;
    mesh.scale.set(sx, 1, sz);
    return mesh;
  }

  private sphere(r: number, m: THREE.Material, sx = 1, sy = 1, sz = 1, phi = Math.PI * 2, theta = Math.PI): THREE.Mesh {
    const g = this.track(new THREE.SphereGeometry(r, 20, 14, 0, phi, 0, theta));
    const mesh = new THREE.Mesh(g, m);
    mesh.scale.set(sx, sy, sz);
    return mesh;
  }

  private box(w: number, h: number, d: number, m: THREE.Material): THREE.Mesh {
    return new THREE.Mesh(this.track(new THREE.BoxGeometry(w, h, d)), m);
  }

  private joint(name: JointName, parent: THREE.Object3D, x: number, y: number, z = 0): THREE.Object3D {
    const o = new THREE.Object3D();
    o.name = name;
    o.position.set(x, y, z);
    parent.add(o);
    this.j[name] = o;
    return o;
  }

  private build(c: CharacterConfig) {
    const wide = c.build === 'slim' ? 0.88 : c.build === 'broad' ? 1.14 : 1;
    const skin = this.track(mat(c.skinTone, 0.6));
    const jacket = this.track(mat(c.jacketColor, c.jacketStyle === 'puffer' ? 0.45 : 0.7));
    const accent = this.track(mat(c.jacketAccent, 0.6));
    const pants = this.track(mat(c.pantsColor, 0.85));
    const glove = this.track(mat(c.gloveColor, 0.8));
    const boot = this.track(mat(c.bootColor, 0.35, 0.05));
    const dark = this.track(mat('#16181b', 0.6));
    const head = this.track(mat(c.headwearColor, c.headwear === 'helmet' ? 0.3 : 0.9, 0.05));
    const lens = this.track(new THREE.MeshPhysicalMaterial({
      color: c.goggleLens, roughness: 0.35, metalness: 0.2, clearcoat: 0.5, clearcoatRoughness: 0.3,
      emissive: new THREE.Color(c.goggleLens).multiplyScalar(0.08),
    }));
    this.disposables.push(skin, jacket, accent, pants, glove, boot, dark, head, lens);

    // Cozy, toy-like proportions: a big round head, a puffy egg-shaped coat,
    // chunky mitts and rounded boots. The skeleton (joint positions and limb
    // lengths) is unchanged so IK, ragdoll and lift/lodge seats still line up.
    const cheekM = this.track(mat('#f29a8e', 0.9));
    const eyeM = this.track(new THREE.MeshBasicMaterial({ color: '#2b2433' }));
    const sparkleM = this.track(new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    const hairM = this.track(mat(c.hairColor, 0.9));

    // ---- pelvis + legs
    const pelvis = this.joint('pelvis', this.frame, 0, 0.92);
    const hips = this.sphere(0.18, pants, 1.05 * wide, 0.8, 0.85);
    hips.position.y = -0.03;
    pelvis.add(hips);
    // long puffy coat skirt over the hips keeps the legs short and stubby-looking
    const skirt = this.sphere(0.205 * wide, jacket, 1.08, 0.75, 0.9);
    skirt.position.y = 0.02;
    pelvis.add(skirt);
    for (const side of [-1, 1] as const) {
      const L = side < 0 ? 'l' : 'r';
      const hip = this.joint(`${L}Hip` as JointName, pelvis, side * 0.1 * wide, -0.04);
      hip.add(this.capsule(0.1 * wide, THIGH - 0.08, pants));
      const knee = this.joint(`${L}Knee` as JointName, hip, 0, -THIGH);
      knee.add(this.sphere(0.094 * wide, pants)); // soft knee, no gap when bent
      knee.add(this.capsule(0.09 * wide, SHIN - 0.16, pants));
      const ankle = this.joint(`${L}Ankle` as JointName, knee, 0, -SHIN);
      // puffy snow-pant cuff over a round, chunky boot
      const cuffP = this.sphere(0.1, pants, 1, 0.7, 1);
      cuffP.position.y = 0.05;
      ankle.add(cuffP);
      const shaft = this.capsule(0.08, 0.06, boot, false);
      shaft.position.y = -0.05;
      ankle.add(shaft);
      const toe = this.sphere(0.075, boot, 0.85, 0.62, 1.7);
      toe.position.set(0, -ANKLE_H + 0.045, -0.07);
      ankle.add(toe);
      const sole = this.box(0.12, 0.025, 0.3, dark);
      sole.position.set(0, -ANKLE_H + 0.012, -0.06);
      ankle.add(sole);
    }

    // ---- torso: one soft puffy coat
    const spine = this.joint('spine', pelvis, 0, 0.06);
    const belly = this.sphere(0.215 * wide, jacket, 1.05, 0.95, 0.88);
    belly.position.y = 0.08;
    spine.add(belly);
    const chest = this.joint('chest', spine, 0, 0.2);
    const torso = this.sphere(0.215 * wide, jacket, 1.08, 0.95, 0.86);
    torso.position.y = 0.08;
    chest.add(torso);
    if (c.jacketStyle === 'shell') {
      // toggle buttons down the front
      for (let i = 0; i < 3; i++) {
        const btn = this.sphere(0.022, accent, 1, 1, 0.6);
        btn.position.set(0, 0.16 - i * 0.12, -0.19 * wide);
        chest.add(btn);
      }
    } else if (c.jacketStyle === 'puffer') {
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.2 * wide, 0.028, 8, 28)), jacket);
        ring.rotation.x = Math.PI / 2;
        ring.scale.set(1.08, 0.86, 1);
        ring.position.y = -0.02 + i * 0.11;
        chest.add(ring);
      }
    } else {
      const pocket = this.sphere(0.11 * wide, accent, 1.3, 0.55, 0.3);
      pocket.position.set(0, -0.04, -0.17 * wide);
      chest.add(pocket);
      const hood = this.sphere(0.13, jacket, 1.15, 0.6, 0.85);
      hood.position.set(0, 0.3, 0.12);
      chest.add(hood);
    }
    // knitted hem
    const hem = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.19 * wide, 0.03, 8, 28)), accent);
    hem.rotation.x = Math.PI / 2;
    hem.scale.set(1.08, 0.88, 1);
    hem.position.y = -0.11;
    pelvis.add(hem);
    if (c.backpack) {
      const pack = this.capsule(0.13, 0.14, accent, false, 1.15, 0.65);
      pack.position.set(0, -0.02, 0.2 * wide);
      chest.add(pack);
      const lid = this.sphere(0.13, dark, 1.15, 0.45, 0.65);
      lid.position.set(0, 0.24, 0.2 * wide);
      chest.add(lid);
    }

    // ---- arms: puffy sleeves and big mittens
    for (const side of [-1, 1] as const) {
      const L = side < 0 ? 'l' : 'r';
      const sh = this.joint(`${L}Shoulder` as JointName, chest, side * 0.2 * wide, 0.24);
      sh.add(this.sphere(0.085 * wide, jacket));
      sh.add(this.capsule(0.076 * wide, UPPER_ARM - 0.08, jacket));
      const el = this.joint(`${L}Elbow` as JointName, sh, 0, -UPPER_ARM);
      el.add(this.sphere(0.07 * wide, jacket));
      el.add(this.capsule(0.068 * wide, FOREARM - 0.1, jacket));
      const cuff = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.06, 0.022, 8, 16)), accent);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -FOREARM + 0.03;
      el.add(cuff);
      const hand = this.joint(`${L}Hand` as JointName, el, 0, -FOREARM);
      const mitt = this.sphere(0.068, glove, 0.9, 1.1, 1);
      mitt.position.y = -0.04;
      hand.add(mitt);
      const thumb = this.sphere(0.03, glove, 1, 1.3, 1);
      thumb.position.set(-side * 0.05, -0.02, -0.03);
      hand.add(thumb);
    }

    // ---- neck + head
    const neck = this.joint('neck', chest, 0, 0.3);
    // chunky scarf with a tail hanging down the back
    const scarf = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.085, 0.045, 10, 24)), accent);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.01;
    neck.add(scarf);
    const tail = this.capsule(0.035, 0.16, accent, true, 1.3, 0.55);
    tail.position.set(0.05, -0.05, 0.1);
    tail.rotation.set(0.35, 0, 0.15);
    neck.add(tail);
    const headJ = this.joint('head', neck, 0, 0.1);
    const HR = 0.2; // big round head
    const face = this.sphere(HR, skin, 1, 0.96, 0.96);
    face.position.y = 0.13;
    headJ.add(face);
    // simple dot eyes with a sparkle, rosy cheeks, button nose
    const eyes: THREE.Object3D[] = [];
    for (const sx of [-1, 1]) {
      const eye = this.sphere(0.025, eyeM, 0.9, 1.15, 0.5);
      eye.position.set(sx * 0.068, 0.125, -HR * 0.94);
      const sp = this.sphere(0.006, sparkleM);
      sp.position.set(sx * 0.068 + 0.008, 0.135, -HR * 0.94 - 0.009);
      const ck = this.sphere(0.026, cheekM, 1.3, 0.8, 0.4);
      ck.position.set(sx * 0.11, 0.08, -HR * 0.84);
      headJ.add(eye, sp, ck);
      eyes.push(eye, sp, ck);
    }
    const nose = this.sphere(0.018, skin, 1, 0.9, 1);
    nose.position.set(0, 0.1, -HR * 0.98);
    headJ.add(nose);
    const ears = [-1, 1].map((sx) => { const e = this.sphere(0.03, skin, 0.5, 1, 0.8); e.position.set(sx * HR * 0.97, 0.12, 0.01); headJ.add(e); return e; });
    this.headMeshes.push(face, nose, ...ears, ...eyes);
    // hair fringe peeking out under the hat
    const fringe = this.sphere(HR * 1.02, hairM, 1, 0.55, 1, Math.PI * 2, Math.PI * 0.45);
    fringe.position.set(0, 0.17, 0.01);
    headJ.add(fringe);
    this.headMeshes.push(fringe);
    const capY = 0.175; // hat rim sits just above the eyes
    if (c.headwear === 'helmet') {
      const shell = this.sphere(HR * 1.1, head, 1, 0.92, 1.04, Math.PI * 2, Math.PI * 0.5);
      shell.position.y = capY;
      headJ.add(shell);
      const brim = new THREE.Mesh(this.track(new THREE.TorusGeometry(HR * 1.09, 0.016, 6, 30)), accent);
      brim.rotation.x = Math.PI / 2;
      brim.position.y = capY;
      headJ.add(brim);
      this.headMeshes.push(shell, brim);
    } else if (c.headwear === 'beanie') {
      const cap = this.sphere(HR * 1.06, head, 1, 1.15, 1, Math.PI * 2, Math.PI * 0.5);
      cap.position.y = capY;
      headJ.add(cap);
      const cuffB = new THREE.Mesh(this.track(new THREE.TorusGeometry(HR * 1.04, 0.035, 10, 30)), head);
      cuffB.rotation.x = Math.PI / 2;
      cuffB.position.y = capY + 0.01;
      headJ.add(cuffB);
      const pom = this.sphere(0.07, accent);
      pom.position.y = capY + HR * 1.2 + 0.04;
      headJ.add(pom);
      this.headMeshes.push(cap, cuffB, pom);
    } else {
      const hair = this.sphere(HR * 1.05, hairM, 1, 1.02, 1.05, Math.PI * 2, Math.PI * 0.5);
      hair.position.y = capY - 0.02;
      headJ.add(hair);
      this.headMeshes.push(hair);
    }
    // goggles pushed up on the hat/forehead, cosy and out of the way
    const gY = capY + 0.06;
    const gR = HR * 1.12;
    const strap = new THREE.Mesh(this.track(new THREE.TorusGeometry(gR, 0.014, 6, 30)), dark);
    strap.rotation.x = Math.PI / 2;
    strap.position.set(0, gY, 0);
    headJ.add(strap);
    const lensMesh = this.sphere(0.055, lens, 1.6, 0.72, 0.5);
    lensMesh.position.set(0, gY, -gR * 0.93);
    lensMesh.rotation.x = -0.3;
    headJ.add(lensMesh);
    const frameG = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.06, 0.013, 6, 20)), dark);
    frameG.scale.set(1.45, 0.68, 1);
    frameG.position.copy(lensMesh.position);
    frameG.rotation.x = -0.3;
    headJ.add(frameG);
    this.headMeshes.push(strap, lensMesh, frameG);

    // ---- equipment
    this.buildSkis(c);
    this.buildBoard(c);
    this.buildPoles(c);
    this.buildProps();
  }

  private skiGeometry(len: number, width: number, tipUp: number, tailUp: number): THREE.BufferGeometry {
    const g = new THREE.BoxGeometry(1, 0.02, len, 1, 1, 32);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i);
      const t = z / (len / 2); // -1 tip .. 1 tail
      // sidecut: wider at tip/tail
      const w = width * (0.82 + 0.3 * t * t) * (Math.abs(t) > 0.93 ? 1 - (Math.abs(t) - 0.93) * 6 : 1);
      p.setX(i, p.getX(i) * w);
      let lift = 0;
      if (t < -0.78) lift = tipUp * Math.pow((-t - 0.78) / 0.22, 2);
      if (t > 0.85) lift = tailUp * Math.pow((t - 0.85) / 0.15, 2);
      p.setY(i, p.getY(i) + lift);
    }
    g.computeVertexNormals();
    return this.track(g);
  }

  private buildSkis(c: CharacterConfig) {
    const top = this.track(mat(c.skiColor, 0.35, 0.15));
    const stripe = this.track(mat(shade(c.skiColor, 0.35), 0.5));
    const bind = this.track(mat('#202226', 0.4, 0.4));
    const geo = this.skiGeometry(1.72, 0.1, 0.07, 0.03);
    const make = (grp: THREE.Group, side: number) => {
      grp.name = side < 0 ? 'lSki' : 'rSki';
      const ski = new THREE.Mesh(geo, top);
      ski.position.set(0, 0.012, 0.05);
      grp.add(ski);
      const s = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.02, 0.004, 1.2)), stripe);
      s.position.set(0, 0.024, 0.05);
      grp.add(s);
      const b = this.box(0.085, 0.035, 0.34, bind);
      b.position.set(0, 0.035, -0.04);
      grp.add(b);
      grp.position.set(side * 0.12, 0, 0);
      return grp;
    };
    this.gear.add(make(this.lSki, -1), make(this.rSki, 1));
    // carried pair (on the right shoulder, tips forward-up)
    const pair = new THREE.Group();
    for (const s of [-1, 1]) { const m = new THREE.Mesh(geo, top); m.position.x = s * 0.012; m.rotation.z = Math.PI / 2; pair.add(m); }
    pair.rotation.set(-0.12, 0, 0);
    pair.position.set(0, -0.02, 0.12);
    this.carriedSkis.add(pair);
    this.carriedSkis.position.set(0.19, 0.36, 0);
    this.carriedSkis.visible = false;
    this.j.chest.add(this.carriedSkis);
  }

  private buildBoard(c: CharacterConfig) {
    const top = this.track(mat(c.boardColor, 0.3, 0.1));
    const edge = this.track(mat('#202226', 0.4, 0.5));
    const geo = this.skiGeometry(1.56, 0.29, 0.06, 0.06);
    // round the nose and tail more than skis
    const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const t = Math.abs(p.getZ(i) / 0.78);
      if (t > 0.86) p.setX(i, p.getX(i) * Math.sqrt(Math.max(0.05, 1 - Math.pow((t - 0.86) / 0.16, 2))));
    }
    geo.computeVertexNormals();
    const deck = new THREE.Mesh(geo, top);
    deck.position.y = 0.012;
    this.board.add(deck);
    const sign = c.stance === 'goofy' ? -1 : 1;
    for (const z of [-0.26, 0.26]) {
      const b = this.box(0.22, 0.05, 0.13, edge);
      b.position.set(0, 0.04, z);
      b.rotation.y = sign * (z < 0 ? 0.25 : -0.1) + Math.PI / 2;
      this.board.add(b);
    }
    this.board.visible = false;
    this.gear.add(this.board);
    const carried = new THREE.Mesh(geo, top);
    carried.rotation.set(Math.PI / 2, 0, 0.5);
    carried.position.set(0, 0.05, 0.22);
    this.carriedBoard.add(carried);
    this.carriedBoard.visible = false;
    this.j.chest.add(this.carriedBoard);
  }

  private buildPoles(c: CharacterConfig) {
    const shaft = this.track(mat('#b9bec4', 0.3, 0.8));
    const grip = this.track(mat(c.jacketAccent, 0.8));
    const make = (g: THREE.Group) => {
      const s = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.009, 0.007, 1.18, 8)), shaft);
      s.position.y = -0.55;
      g.add(s);
      const h = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.018, 0.016, 0.14, 10)), grip);
      h.position.y = 0.01;
      g.add(h);
      const basket = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.04, 0.006, 6, 16)), grip);
      basket.rotation.x = Math.PI / 2;
      basket.position.y = -1.04;
      g.add(basket);
      g.position.y = -0.045;
      return g;
    };
    this.j.lHand.add(make(this.lPole));
    this.j.rHand.add(make(this.rPole));
  }

  private buildProps() {
    const white = this.track(mat('#f2f0ea', 0.4));
    const wood = this.track(mat('#8a5a35', 0.7));
    const metal = this.track(mat('#c9ced3', 0.25, 0.9));
    const food = this.track(mat('#c8742f', 0.8));
    const green = this.track(mat('#4f9a3a', 0.8));
    const tray = new THREE.Group();
    tray.add(this.box(0.42, 0.015, 0.3, wood));
    const plate = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.1, 0.08, 0.02, 20)), white);
    plate.position.set(-0.07, 0.02, 0);
    tray.add(plate);
    const burger = this.sphere(0.055, food, 1, 0.6, 1);
    burger.position.set(-0.07, 0.05, 0);
    tray.add(burger);
    const salad = this.sphere(0.03, green);
    salad.position.set(-0.02, 0.04, 0.03);
    tray.add(salad);
    const mug = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.035, 0.032, 0.09, 14)), white);
    mug.position.set(0.12, 0.05, 0.05);
    tray.add(mug);
    tray.position.set(0, -0.06, -0.4);
    this.props.tray = tray;
    this.j.chest.add(tray);
    const fork = new THREE.Group();
    const handle = this.box(0.012, 0.16, 0.006, metal);
    handle.position.y = -0.06;
    fork.add(handle);
    fork.rotation.x = -1.2;
    this.props.fork = fork;
    this.j.rHand.add(fork);
    const cup = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.04, 0.034, 0.1, 14)), white);
    cup.position.set(0, -0.06, -0.03);
    this.props.cup = cup;
    this.j.lHand.add(cup);
    for (const p of Object.values(this.props)) p.visible = false;
  }

  // ---------------------------------------------------------------- state

  /** 'ski' shows skis + poles, 'snowboard' the board, 'none' neither; carry shows them on the body. */
  setGear(equip: 'ski' | 'snowboard', on: boolean, carry: boolean) {
    const ski = equip === 'ski';
    this.lSki.visible = this.rSki.visible = ski && on;
    this.board.visible = !ski && on;
    this.lPole.visible = ski && (on || carry);
    this.rPole.visible = ski && on;
    this.carriedSkis.visible = ski && !on && carry;
    this.carriedBoard.visible = !ski && !on && carry;
  }

  showProp(p: 'tray' | 'fork' | 'cup' | null | undefined) {
    for (const [k, o] of Object.entries(this.props)) o.visible = k === p;
  }

  pelvis() { return this.j.pelvis; }

  /** Move skis/board onto the feet (ragdoll, chairlift) or back onto the gear rig. */
  attachGearToFeet(onFeet: boolean) {
    if (onFeet) {
      for (const [ski, side] of [[this.lSki, 'lAnkle'], [this.rSki, 'rAnkle']] as const) {
        this.j[side].add(ski);
        ski.position.set(0, -ANKLE_H, 0.02);
        ski.rotation.set(0, 0, 0);
      }
      const front = this.config.stance === 'goofy' ? this.j.rAnkle : this.j.lAnkle;
      front.add(this.board);
      const g = this.config.stance === 'goofy' ? -1 : 1;
      this.board.position.set(g * 0.26, -ANKLE_H, 0);
      this.board.rotation.set(0, g * Math.PI / 2, 0);
    } else {
      this.gear.add(this.lSki, this.rSki, this.board);
      this.lSki.position.set(-0.12, 0, 0);
      this.rSki.position.set(0.12, 0, 0);
      this.lSki.rotation.set(0, 0, 0);
      this.rSki.rotation.set(0, 0, 0);
      this.board.position.set(0, 0, 0);
      this.board.rotation.set(0, 0, 0);
    }
    this.gearOnFeet = onFeet;
  }
  gearOnFeet = false;

  setFirstPerson(fp: boolean) {
    for (const m of this.headMeshes) m.visible = !fp;
  }

  /** Reset every joint to the rest pose. */
  resetPose() {
    for (const o of Object.values(this.j)) o.quaternion.identity();
  }

  /**
   * Rotate `joint` so its local -Y points along `dirWorld` (unit), with its
   * local -Z (front) as close as possible to `frontWorld`.
   */
  aimBone(joint: THREE.Object3D, dirWorld: THREE.Vector3, frontWorld: THREE.Vector3) {
    _y.copy(dirWorld).negate().normalize();
    _z.copy(frontWorld).negate();
    _z.addScaledVector(_y, -_z.dot(_y));
    if (_z.lengthSq() < 1e-8) _z.set(0, 0, 1).addScaledVector(_y, -_y.z);
    _z.normalize();
    _x.crossVectors(_y, _z);
    _m.makeBasis(_x, _y, _z);
    _q.setFromRotationMatrix(_m);
    joint.parent!.getWorldQuaternion(_q2);
    joint.quaternion.copy(_q2.invert().multiply(_q));
    joint.updateMatrixWorld(true);
  }

  /** Set a joint's world rotation exactly. */
  setWorldQuat(joint: THREE.Object3D, q: THREE.Quaternion) {
    joint.parent!.getWorldQuaternion(_q2);
    joint.quaternion.copy(_q2.invert().multiply(q));
    joint.updateMatrixWorld(true);
  }

  dispose() {
    this.root.removeFromParent();
    for (const d of this.disposables) d.dispose();
    this.disposables.length = 0;
  }
}

const _h = new THREE.Vector3();
const _t = new THREE.Vector3();
const _u = new THREE.Vector3();
const _p = new THREE.Vector3();
const _k = new THREE.Vector3();
const _d = new THREE.Vector3();

/**
 * Two-bone leg IK in world space: puts the ankle of `side` at `target`,
 * bending the knee towards `pole`. Lengths are in model units (pre-scale).
 */
export function solveLegIK(m: CharacterModel, side: 'l' | 'r', target: THREE.Vector3, pole: THREE.Vector3) {
  const hip = m.j[`${side}Hip`], knee = m.j[`${side}Knee`];
  const s = m.root.scale.x;
  const a = THIGH * s, b = SHIN * s;
  hip.getWorldPosition(_h);
  _t.copy(target);
  _d.subVectors(_t, _h);
  let dist = _d.length();
  dist = THREE.MathUtils.clamp(dist, 0.05 * s, (a + b) * 0.9995);
  _u.copy(_d).normalize();
  const x = (a * a - b * b + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, a * a - x * x));
  _p.copy(pole).addScaledVector(_u, -pole.dot(_u));
  if (_p.lengthSq() < 1e-8) _p.set(0, 0, -1);
  _p.normalize();
  _k.copy(_h).addScaledVector(_u, x).addScaledVector(_p, h);
  _d.subVectors(_k, _h).normalize();
  m.aimBone(hip, _d, _p);
  _t.copy(_h).addScaledVector(_u, dist);
  _d.subVectors(_t, _k).normalize();
  // shin front: keep facing the pole side but perpendicular to the shin
  m.aimBone(knee, _d, _p);
}

/** Static preview for menus: a standing rider with gear, ready to add to any scene. */
export function createCharacterModel(cfg: CharacterConfig): CharacterModel {
  const m = new CharacterModel(cfg);
  m.setGear(cfg.equipment, false, true);
  // relaxed idle pose
  m.j.lShoulder.rotation.set(0, 0, -0.12);
  m.j.rShoulder.rotation.set(0, 0, 0.12);
  m.j.lElbow.rotation.x = 0.25;
  m.j.rElbow.rotation.x = 0.25;
  if (cfg.equipment === 'ski') { m.j.rShoulder.rotation.set(1.5, 0, 0.1); m.j.rElbow.rotation.x = 1.9; }
  m.root.updateMatrixWorld(true);
  return m;
}
