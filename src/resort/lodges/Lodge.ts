import * as THREE from 'three';
import type { TerrainQuery, ObstacleQuery } from '../../world/WorldAPI';
import type { LodgeDef as ResortLodge, MenuItem } from '../data/types';
import { labelTexture, logWallTexture, menuBoardTexture, stoneTexture, windowViewTexture, woodFloorTexture } from '../textures';
import { dishModel, mannequin, steam } from './props';

export interface LodgeSpec {
  id: string;
  name: string;
  x: number;
  z: number;
  /** Door faces this heading (same convention as PlayerState.heading). */
  heading: number;
  style: ResortLodge['style'];
  menu: MenuItem[];
}

export interface Seat {
  /** Interior-local seat point (pelvis). */
  pos: THREE.Vector3;
  heading: number;
  /** Where the plate goes (table surface). */
  plate: THREE.Vector3;
  /** Where you stand when getting up. */
  standAt: THREE.Vector3;
  taken: boolean;
}

interface Collider { x0: number; z0: number; x1: number; z1: number }

const WOOD_DARK = 0x4a3020;

/**
 * One lodge: the exterior building on the mountain plus its interior. The
 * interior is a separate room built under the terrain (out of sight) so slope
 * and terrain detail never cut through the floor; entering is a short fade.
 */
export class Lodge {
  readonly exterior = new THREE.Group();
  readonly interior = new THREE.Group();
  /** World point in front of the door, on the snow. */
  readonly doorOutside = new THREE.Vector3();
  readonly outsideHeading: number;
  /** Interior-local spawn just inside the door. */
  readonly doorInside = new THREE.Vector3(0, 0, 6.3);
  readonly counterSpot = new THREE.Vector3(0, 0, -4.4);
  readonly seats: Seat[] = [];
  readonly colliders: Collider[] = [];
  readonly W = 20;
  readonly D = 15;
  private lights: THREE.Light[] = [];
  private fireLight!: THREE.PointLight;
  private fire!: THREE.Mesh;
  private npcs: THREE.Group[] = [];
  private steamFx: THREE.Group[] = [];
  private built = false;

  constructor(readonly spec: LodgeSpec, private terrain: TerrainQuery, obstacles: ObstacleQuery, interiorY: number) {
    this.outsideHeading = spec.heading;
    this.buildExterior(obstacles);
    this.interior.position.set(spec.x, interiorY, spec.z);
    this.interior.visible = false;
    this.exterior.name = `lodge:${spec.id}`;
    this.interior.name = `lodge-interior:${spec.id}`;
  }

  // ------------------------------------------------------------------ exterior

  private buildExterior(obstacles: ObstacleQuery) {
    const { x, z, heading, style } = this.spec;
    const T = this.terrain;
    const W = style === 'hut' ? 11 : style === 'modern' ? 26 : 22;
    const D = style === 'hut' ? 8 : style === 'modern' ? 16 : 15;
    const wallH = style === 'hut' ? 3.4 : style === 'modern' ? 6.5 : 4.6;
    // local -z faces `heading`
    const fwd = new THREE.Vector2(-Math.sin(heading), -Math.cos(heading));
    const right = new THREE.Vector2(-fwd.y, fwd.x);
    let minG = Infinity, maxG = -Infinity;
    for (const sx of [-1, 0, 1]) for (const sz of [-1, 0, 1]) {
      const px = x + right.x * sx * W / 2 + fwd.x * sz * D / 2, pz = z + right.y * sx * W / 2 + fwd.y * sz * D / 2;
      const h = T.heightAt(px, pz);
      minG = Math.min(minG, h); maxG = Math.max(maxG, h);
    }
    const doorX = x + fwd.x * (D / 2 + 3), doorZ = z + fwd.y * (D / 2 + 3);
    const floorY = Math.max(T.heightAt(doorX, doorZ) + 0.4, minG + 0.6);
    this.doorOutside.set(doorX, T.heightAt(doorX, doorZ), doorZ);
    const g = this.exterior;
    g.position.set(x, floorY, z);
    g.rotation.y = heading;
    const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
    const logs = new THREE.MeshStandardMaterial({ map: logWallTexture(), roughness: 0.85 });
    const darkWood = new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.9 });
    const roofEdge = new THREE.MeshStandardMaterial({ color: 0x3b2a20, roughness: 0.8 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb860, emissiveIntensity: 1.4, roughness: 0.4 });
    const add = <T extends THREE.Object3D>(o: T) => { o.traverse((c) => { (c as THREE.Mesh).castShadow = true; (c as THREE.Mesh).receiveShadow = true; }); g.add(o); return o; };
    // plinth reaching down into the slope
    const plinthH = floorY - minG + 3;
    add(new THREE.Mesh(new THREE.BoxGeometry(W + 1, plinthH, D + 1), stone)).position.set(0, -plinthH / 2 + 0.05, 0);
    // walls
    if (style === 'modern') {
      const glass = new THREE.MeshStandardMaterial({ color: 0x9fb8cc, emissive: 0xffc078, emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.6 });
      add(new THREE.Mesh(new THREE.BoxGeometry(W, wallH, D), glass)).position.set(0, wallH / 2, 0);
      for (let i = -3; i <= 3; i++) add(new THREE.Mesh(new THREE.BoxGeometry(0.4, wallH, D + 0.2), darkWood)).position.set((i * W) / 7, wallH / 2, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(W + 4, 0.8, D + 4), roofEdge)).position.set(0, wallH + 0.4, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(W + 3.6, 0.5, D + 3.6), roofMat)).position.set(0, wallH + 1.0, 0);
    } else {
      add(new THREE.Mesh(new THREE.BoxGeometry(W, wallH, D), logs)).position.set(0, wallH / 2, 0);
      // gable roof
      const pitch = style === 'hut' ? 0.62 : 0.5;
      const rise = (D / 2 + 1.5) * Math.tan(pitch);
      const slabLen = (D / 2 + 1.5) / Math.cos(pitch);
      for (const s of [-1, 1]) {
        const slab = add(new THREE.Mesh(new THREE.BoxGeometry(W + 2.4, 0.45, slabLen), roofMat));
        slab.position.set(0, wallH + rise / 2, (s * (D / 2 + 1.5)) / 2);
        slab.rotation.x = s * pitch;
        const under = add(new THREE.Mesh(new THREE.BoxGeometry(W + 2.4, 0.2, slabLen), roofEdge));
        under.position.copy(slab.position).y -= 0.3;
        under.rotation.x = s * pitch;
      }
      // gable ends
      const tri = new THREE.Shape();
      tri.moveTo(-D / 2, 0); tri.lineTo(D / 2, 0); tri.lineTo(0, rise - 0.6); tri.closePath();
      for (const s of [-1, 1]) {
        const ge = add(new THREE.Mesh(new THREE.ShapeGeometry(tri), logs));
        ge.position.set((s * W) / 2, wallH, 0);
        ge.rotation.y = s * Math.PI / 2;
        (ge.material as THREE.Material).side = THREE.DoubleSide;
      }
      // chimney with smoke-coloured cap
      add(new THREE.Mesh(new THREE.BoxGeometry(1.4, rise + 2.5, 1.4), stone)).position.set(-W / 2 + 2.5, wallH + (rise + 2.5) / 2 - 0.5, D / 4);
      // windows
      const nWin = Math.max(2, Math.floor(W / 4.5));
      for (let i = 0; i < nWin; i++) {
        const wx = -W / 2 + (W / nWin) * (i + 0.5);
        if (Math.abs(wx) < 2) continue;
        for (const s of [-1, 1]) {
          const win = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.5), glow));
          win.position.set(wx, wallH * 0.55, s * (D / 2 + 0.02));
          win.rotation.y = s > 0 ? 0 : Math.PI;
          const frame = add(new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.8, 0.1), darkWood));
          frame.position.set(wx, wallH * 0.55, s * (D / 2 + 0.01));
        }
      }
    }
    // door + porch
    const door = add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 0.2), darkWood));
    door.position.set(0, 1.3, -D / 2 - 0.05);
    const doorGlow = add(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.1), glow));
    doorGlow.position.set(0, 1.25, -D / 2 - 0.17);
    doorGlow.rotation.y = Math.PI;
    const porch = add(new THREE.Mesh(new THREE.BoxGeometry(5, 0.3, 3), darkWood));
    porch.position.set(0, -0.1, -D / 2 - 1.5);
    const awn = add(new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.25, 3.2), roofMat));
    awn.position.set(0, 3.1, -D / 2 - 1.5);
    awn.rotation.x = -0.2;
    // name sign
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({ map: labelTexture(this.spec.name), transparent: true }));
    sign.position.set(0, Math.min(wallH - 0.6, 3.9), -D / 2 - 0.2);
    sign.rotation.y = Math.PI;
    g.add(sign);
    // warm porch light
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), glow);
    lamp.position.set(1.6, 2.6, -D / 2 - 0.3);
    g.add(lamp);
    // ski rack out front
    const rack = new THREE.Group();
    rack.add(new THREE.Mesh(new THREE.BoxGeometry(3, 0.12, 0.12), darkWood));
    rack.children[0].position.y = 1.0;
    for (let i = 0; i < 6; i++) {
      const ski = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.03), new THREE.MeshStandardMaterial({ color: [0xd94040, 0x2f6fd6, 0xffffff, 0x222222, 0xf0a020, 0x2b9a6a][i] }));
      ski.position.set(-1.2 + i * 0.48, 0.85, 0.1); ski.rotation.x = -0.15;
      rack.add(ski);
    }
    rack.position.set(4.2, 0, -D / 2 - 2.2);
    add(rack);
    // colliders along the footprint
    const r = Math.min(W, D) / 2;
    const n = Math.max(1, Math.round(W / (r * 1.2)));
    for (let i = 0; i < n; i++) {
      const lx = -W / 2 + r + ((W - 2 * r) * i) / Math.max(1, n - 1);
      obstacles.add({ kind: 'building', x: x + right.x * lx, y: floorY, z: z + right.y * lx, radius: r + 0.5, height: wallH + 4 });
    }
  }

  // ------------------------------------------------------------------ interior

  /** Built lazily on first visit (textures + meshes). */
  buildInterior() {
    if (this.built) return;
    this.built = true;
    const g = this.interior;
    const W = this.W, D = this.D, H = 4.6, ridge = 7.4;
    const floorMat = new THREE.MeshStandardMaterial({ map: woodFloorTexture(), roughness: 0.75 });
    const wallMat = new THREE.MeshStandardMaterial({ map: logWallTexture(), roughness: 0.85 });
    const stone = new THREE.MeshStandardMaterial({ map: stoneTexture(), roughness: 0.95 });
    const darkWood = new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.7 });
    const midWood = new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.6 });
    const add = <T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0) => {
      o.position.set(x, y, z);
      o.traverse((c) => { (c as THREE.Mesh).castShadow = true; (c as THREE.Mesh).receiveShadow = true; });
      g.add(o); return o;
    };
    // floor + rug
    const floor = add(new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat));
    floor.rotation.x = -Math.PI / 2;
    const rug = add(new THREE.Mesh(new THREE.PlaneGeometry(4.5, 3.2), new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 1 })), -W / 2 + 3.2, 0.01, 0);
    rug.rotation.x = -Math.PI / 2;
    // walls (inward-facing boxes)
    const wall = (w: number, h: number, x: number, z: number, ry: number) => {
      const m = add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), wallMat), x, h / 2, z);
      m.rotation.y = ry;
      return m;
    };
    wall(W, H, 0, -D / 2 - 0.2, 0);
    wall(W, H, 0, D / 2 + 0.2, 0);
    wall(D, H, -W / 2 - 0.2, 0, Math.PI / 2);
    wall(D, H, W / 2 + 0.2, 0, Math.PI / 2);
    // A-frame ceiling along x
    const slope = Math.atan2(ridge - H, D / 2);
    const slabLen = Math.hypot(ridge - H, D / 2) + 0.4;
    for (const s of [-1, 1]) {
      const c = add(new THREE.Mesh(new THREE.BoxGeometry(W + 0.8, 0.3, slabLen), midWood), 0, (H + ridge) / 2, (s * D) / 4);
      c.rotation.x = s * slope;
    }
    // gable infill
    const tri = new THREE.Shape();
    tri.moveTo(-D / 2, 0); tri.lineTo(D / 2, 0); tri.lineTo(0, ridge - H); tri.closePath();
    for (const s of [-1, 1]) {
      const ge = add(new THREE.Mesh(new THREE.ShapeGeometry(tri), wallMat), (s * W) / 2, H, 0);
      ge.rotation.y = s * Math.PI / 2;
      (ge.material as THREE.Material).side = THREE.DoubleSide;
    }
    // beams
    for (let i = -2; i <= 2; i++) {
      add(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, D), darkWood), (i * W) / 5, H - 0.2, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), darkWood), (i * W) / 5, H - 0.2, 0);
    }
    add(new THREE.Mesh(new THREE.BoxGeometry(W, 0.4, 0.4), darkWood), 0, ridge - 0.3, 0);
    // windows on the long walls with a painted view
    const views = [windowViewTexture(0), windowViewTexture(1), windowViewTexture(2)];
    // front wall: windows either side of the door (the back wall has the counter)
    for (const wx of [-7, -3.5, 3.5, 7]) {
      const pane = add(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.9), new THREE.MeshBasicMaterial({ map: views[Math.abs(wx) % 3 | 0] })), wx, 2.2, D / 2 - 0.01);
      pane.rotation.y = Math.PI;
      add(new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 0.2), darkWood), wx, 1.2, D / 2 - 0.05);
      add(new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 0.2), darkWood), wx, 3.2, D / 2 - 0.05);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.9, 0.12), darkWood), wx, 2.2, D / 2 - 0.05);
    }
    for (const wz of [-3, 3]) {
      const pane = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), new THREE.MeshBasicMaterial({ map: views[(wz + 3) / 3 | 0] })), W / 2 - 0.01, 2.2, wz);
      pane.rotation.y = -Math.PI / 2;
      add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 2.9), darkWood), W / 2 - 0.05, 1.15, wz);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 2.9), darkWood), W / 2 - 0.05, 3.25, wz);
    }
    // door
    add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.7, 0.15), darkWood), 0, 1.35, D / 2 - 0.05);
    const doorLight = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), new THREE.MeshBasicMaterial({ map: views[1] })), 0, 1.3, D / 2 - 0.14);
    doorLight.rotation.y = Math.PI;
    const exitSign = add(new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3), new THREE.MeshBasicMaterial({ map: labelTexture('EXIT · SLOPES') })), 0, 3.1, D / 2 - 0.1);
    exitSign.rotation.y = Math.PI;

    // fireplace on the -x wall
    add(new THREE.Mesh(new THREE.BoxGeometry(1.2, H, 3.6), stone), -W / 2 + 0.6, H / 2, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.25, 4), darkWood), -W / 2 + 0.7, 1.9, 0);
    // firebox opening on the chimney face, hearth slab, logs and flames in front of it
    const opening = add(new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), new THREE.MeshBasicMaterial({ color: 0x0d0805 })), -W / 2 + 1.21, 0.75, 0);
    opening.rotation.y = Math.PI / 2;
    add(new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.15, 3.2), stone), -W / 2 + 1.6, 0.075, 0);
    this.fire = add(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.75, 10), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85 })), -W / 2 + 1.45, 0.55, 0);
    this.fire.castShadow = false;
    for (let i = 0; i < 3; i++) {
      const log = add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.1, 8), darkWood), -W / 2 + 1.5, 0.24, (i - 1) * 0.15);
      log.rotation.x = Math.PI / 2; log.rotation.z = (i - 1) * 0.3;
    }
    this.colliders.push({ x0: -W / 2, z0: -1.9, x1: -W / 2 + 2.1, z1: 1.9 });
    // armchairs by the fire
    for (const s of [-1, 1]) {
      const ch = this.chair(midWood, 0x6b2a24);
      ch.rotation.y = Math.PI / 2 - s * 0.4; // face the fire (-x)
      add(ch, -W / 2 + 3.4, 0, s * 1.4);
      this.seats.push({ pos: new THREE.Vector3(-W / 2 + 3.4, 0.5, s * 1.4), heading: ch.rotation.y, plate: new THREE.Vector3(), standAt: new THREE.Vector3(-W / 2 + 4.3, 0, s * 1.4), taken: false });
      this.colliders.push({ x0: -W / 2 + 2.9, z0: s * 1.4 - 0.45, x1: -W / 2 + 3.9, z1: s * 1.4 + 0.45 });
    }
    // armchairs: plate goes on a side table between them
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.5, 16), darkWood), -W / 2 + 3.6, 0.25, 0);
    for (const s of this.seats) s.plate.set(-W / 2 + 3.6, 0.5, 0 + Math.sign(s.pos.z) * 0.12);

    // food counter along the back wall
    const counterZ = -D / 2 + 1.4;
    add(new THREE.Mesh(new THREE.BoxGeometry(9, 1.05, 0.9), midWood), 0, 0.525, counterZ);
    add(new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.08, 1.1), new THREE.MeshStandardMaterial({ color: 0x2c2c2c, roughness: 0.3, metalness: 0.3 })), 0, 1.09, counterZ);
    // glass sneeze guard + display dishes
    add(new THREE.Mesh(new THREE.BoxGeometry(6, 0.5, 0.03), new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.25, roughness: 0.05 })), -1, 1.45, counterZ + 0.1);
    this.spec.menu.forEach((it, i) => {
      const d = dishModel(it.dish);
      d.position.set(-3.6 + i * 1.3, 1.13, counterZ - 0.1);
      g.add(d);
    });
    // menu board
    const board = add(new THREE.Mesh(new THREE.PlaneGeometry(5, 3.1), new THREE.MeshStandardMaterial({ map: menuBoardTexture(this.spec.name, this.spec.menu), roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.06, emissiveMap: null })), 0, 3.0, -D / 2 + 0.02);
    (board.material as THREE.MeshStandardMaterial).emissiveMap = (board.material as THREE.MeshStandardMaterial).map;
    // register
    add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.4), new THREE.MeshStandardMaterial({ color: 0x222222 })), 3.6, 1.28, counterZ);
    this.colliders.push({ x0: -4.7, z0: -D / 2, x1: 4.7, z1: counterZ + 0.55 });
    this.counterSpot.set(0, 0, counterZ + 1.3);
    // cashier
    const cashier = mannequin(42, 'stand', true);
    cashier.position.set(2.6, 0, counterZ - 0.9);
    g.add(cashier); this.npcs.push(cashier);

    // dining tables
    const tablePos: [number, number][] = [[-2.5, -1.2], [2.5, -1.2], [7, -1.2], [-2.5, 3.2], [2.5, 3.2], [7, 3.2]];
    let seed = 3;
    for (const [tx, tz] of tablePos) {
      add(this.table(midWood, darkWood), tx, 0, tz);
      this.colliders.push({ x0: tx - 0.95, z0: tz - 0.55, x1: tx + 0.95, z1: tz + 0.55 });
      for (const sz of [-1, 1]) for (const sx of [-0.45, 0.45]) {
        const cz = tz + sz * 0.85;
        const ch = this.chair(midWood, 0x7a4a2a);
        ch.rotation.y = sz > 0 ? 0 : Math.PI;
        add(ch, tx + sx, 0, cz);
        const heading = sz > 0 ? 0 : Math.PI; // face the table
        const seat: Seat = {
          pos: new THREE.Vector3(tx + sx, 0.48, cz),
          heading,
          plate: new THREE.Vector3(tx + sx, 0.78, tz + sz * 0.25),
          standAt: new THREE.Vector3(tx + sx, 0, tz + sz * 1.45),
          taken: false,
        };
        this.seats.push(seat);
        // some seats already have diners
        seed = (seed * 7 + 3) % 17;
        if (seed % 4 === 0) {
          seat.taken = true;
          const npc = mannequin(seed * 13 + tx * 7, 'sit');
          npc.position.set(seat.pos.x, 0, seat.pos.z);
          npc.rotation.y = heading + Math.PI;
          g.add(npc); this.npcs.push(npc);
          const dish = dishModel(this.spec.menu[seed % this.spec.menu.length].dish);
          dish.position.copy(seat.plate); g.add(dish);
        }
      }
    }
    // pendant lamps
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffc070, emissiveIntensity: 2 });
    for (const [lx, lz] of [[-2.5, 1], [2.5, 1], [7, 1], [0, -4.5]]) {
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.8, 4), darkWood), lx, H + 0.1, lz);
      add(new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.3, 16, 1, true), darkWood), lx, H - 0.85, lz);
      add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), lampMat), lx, H - 0.95, lz);
    }
    // ski/boot rack by the door
    add(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 0.5), darkWood), 5.5, 0.2, D / 2 - 0.4);
    this.colliders.push({ x0: 4.1, z0: D / 2 - 0.8, x1: 6.9, z1: D / 2 });

    // lights (added to the group only while you're inside, see enter/exit)
    const warm = 0xffc58a;
    const l1 = new THREE.PointLight(warm, 30, 16, 1.6); l1.position.set(-2, H - 1, 1);
    const l2 = new THREE.PointLight(warm, 30, 16, 1.6); l2.position.set(5, H - 1, 1);
    const l3 = new THREE.PointLight(0xfff0dd, 22, 12, 1.6); l3.position.set(0, H - 1, -4.5);
    this.fireLight = new THREE.PointLight(0xff8a3a, 18, 10, 1.6); this.fireLight.position.set(-W / 2 + 2.0, 0.9, 0);
    this.fireLight.castShadow = false;
    this.lights = [l1, l2, l3, this.fireLight];
  }

  private table(top: THREE.Material, leg: THREE.Material) {
    const g = new THREE.Group();
    const t = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.07, 1.0), top); t.position.y = 0.75; g.add(t);
    for (const sx of [-0.8, 0.8]) for (const sz of [-0.4, 0.4]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.07), leg); l.position.set(sx, 0.36, sz); g.add(l);
    }
    return g;
  }

  /** Chair whose seat front faces local -z (rotation.y = facing heading). */
  private chair(wood: THREE.Material, cushion: number) {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.44), wood); seat.position.y = 0.45; g.add(seat);
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.4), new THREE.MeshStandardMaterial({ color: cushion, roughness: 1 })); c.position.y = 0.49; g.add(c);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.05), wood); back.position.set(0, 0.73, 0.2); g.add(back);
    for (const sx of [-0.2, 0.2]) for (const sz of [-0.18, 0.18]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), wood); l.position.set(sx, 0.225, sz); g.add(l);
    }
    return g;
  }

  enter() {
    this.buildInterior();
    for (const l of this.lights) this.interior.add(l);
    this.interior.visible = true;
  }

  exit() {
    for (const l of this.lights) this.interior.remove(l);
    this.interior.visible = false;
  }

  /** Interior-local -> world. */
  toWorld(v: THREE.Vector3, out = new THREE.Vector3()) { return out.copy(v).add(this.interior.position); }
  toLocal(v: THREE.Vector3, out = new THREE.Vector3()) { return out.copy(v).sub(this.interior.position); }

  /** Push a local XZ point out of furniture and keep it inside the room. */
  collide(p: THREE.Vector3, r = 0.3) {
    p.x = Math.max(-this.W / 2 + r, Math.min(this.W / 2 - r, p.x));
    p.z = Math.max(-this.D / 2 + r, Math.min(this.D / 2 - r, p.z));
    for (const c of this.colliders) {
      const x0 = c.x0 - r, x1 = c.x1 + r, z0 = c.z0 - r, z1 = c.z1 + r;
      if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) {
        const dl = p.x - x0, dr = x1 - p.x, du = p.z - z0, dd = z1 - p.z;
        const m = Math.min(dl, dr, du, dd);
        if (m === dl) p.x = x0; else if (m === dr) p.x = x1; else if (m === du) p.z = z0; else p.z = z1;
      }
    }
  }

  /** Place a dish on a seat's plate spot. Returns the dish group. */
  serve(seat: Seat, dish: MenuItem['dish']) {
    const d = dishModel(dish);
    d.position.copy(seat.plate);
    this.interior.add(d);
    if (dish === 'chili' || dish === 'soup' || dish === 'noodles' || dish === 'cocoa') {
      const s = steam();
      s.position.copy(seat.plate);
      this.interior.add(s);
      this.steamFx.push(s);
      d.userData.steam = s;
    }
    return d;
  }

  clearDish(d: THREE.Group) {
    d.removeFromParent();
    const s = d.userData.steam as THREE.Group | undefined;
    if (s) { s.removeFromParent(); this.steamFx = this.steamFx.filter((x) => x !== s); }
  }

  update(time: number) {
    if (!this.interior.visible) return;
    const f = 0.85 + Math.sin(time * 11) * 0.06 + Math.sin(time * 23.7) * 0.05 + Math.sin(time * 5.3) * 0.04;
    this.fireLight.intensity = 18 * f;
    this.fire.scale.set(1, f, 1);
    (this.fire.material as THREE.MeshBasicMaterial).color.setHSL(0.07 + (f - 0.85) * 0.2, 1, 0.55);
    for (const n of this.npcs) {
      const h = n.userData.head as THREE.Mesh;
      const ph = n.userData.phase as number;
      h.rotation.y = Math.sin(time * 0.4 + ph) * 0.5;
      h.rotation.x = Math.sin(time * 0.9 + ph * 2) * 0.08;
      n.position.y = Math.sin(time * 1.3 + ph) * 0.006;
    }
    for (const s of this.steamFx) (s.userData.update as (t: number, k: number) => void)(time, 1);
  }

  dispose() {
    for (const root of [this.exterior, this.interior]) root.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
      for (const mt of mats) { (mt as any).map?.dispose?.(); mt.dispose(); }
    });
  }
}
