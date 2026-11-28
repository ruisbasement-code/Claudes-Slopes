/**
 * First and third person cameras. First person sits at the rider's eyes (head
 * meshes hidden) so looking down shows the jacket, legs and skis. Third person
 * is a damped orbit that drifts back behind the direction of travel.
 */
import * as THREE from 'three';
import type { CharacterModel } from './CharacterModel';
import type { TerrainQuery } from '../world/WorldAPI';

const _target = new THREE.Vector3();
const _want = new THREE.Vector3();
const _eye = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler(0, 0, 0, 'YXZ');

function wrap(a: number) { return Math.atan2(Math.sin(a), Math.cos(a)); }

export class CameraRig {
  mode: 'first' | 'third' = 'third';
  /** Free look relative to the body (first person) / orbit angles (third person). */
  lookYaw = 0;
  lookPitch = -0.15;
  orbitYaw = 0;
  orbitPitch = -0.28;
  distance = 4.6;
  private mouseIdle = 10;
  private pos = new THREE.Vector3();
  private snapNext = true;
  private shake = 0;
  private roll = 0;
  baseFov = 70;

  constructor(private cam: THREE.PerspectiveCamera, private terrain: () => TerrainQuery) {}

  snap() { this.snapNext = true; }
  addShake(s: number) { this.shake = Math.min(1, this.shake + s); }

  /** Mouse look. Returns true if the mouse moved. */
  look(dx: number, dy: number, sens: number, invertY: boolean) {
    const k = 0.0022 * sens;
    const iy = invertY ? -1 : 1;
    if (dx === 0 && dy === 0) return false;
    this.mouseIdle = 0;
    if (this.mode === 'first') {
      this.lookYaw -= dx * k;
      this.lookPitch = THREE.MathUtils.clamp(this.lookPitch - dy * k * iy, -1.45, 1.25);
    } else {
      this.orbitYaw -= dx * k;
      this.orbitPitch = THREE.MathUtils.clamp(this.orbitPitch - dy * k * iy, -1.25, 0.55);
    }
    return true;
  }

  zoom(wheel: number) {
    if (this.mode === 'third' && wheel) this.distance = THREE.MathUtils.clamp(this.distance * (1 + wheel * 0.1), 2.2, 16);
  }

  toggle() {
    this.mode = this.mode === 'first' ? 'third' : 'first';
    this.lookYaw = 0;
    this.lookPitch = this.mode === 'first' ? -0.2 : 0;
    this.snap();
  }

  /**
   * @param bodyYaw     facing used as "forward" in first person (heading)
   * @param travelYaw   direction of travel the third-person camera drifts behind
   * @param speed       m/s, drives auto-follow, FOV and shake
   * @param lean        body inclination (rad) for a subtle first-person roll
   * @param freeLookLimit max first-person yaw away from the body (rad)
   * @param ragdollFocus world point to follow instead of the head (ragdoll)
   */
  update(dt: number, m: CharacterModel, o: {
    bodyYaw: number; travelYaw: number; speed: number; lean: number; moving: boolean;
    freeLookLimit: number; recenter: boolean; ragdollFocus?: THREE.Vector3 | null;
  }) {
    this.mouseIdle += dt;
    const t = this.terrain();
    const snap = this.snapNext;
    this.snapNext = false;
    this.shake = Math.max(0, this.shake - dt * 1.8);
    const speedShake = THREE.MathUtils.clamp((o.speed - 18) / 25, 0, 1) * 0.25;
    const sh = this.shake * this.shake * 0.08 + speedShake * 0.012;
    const now = performance.now() / 1000;
    const shx = Math.sin(now * 47) * sh, shy = Math.cos(now * 39) * sh;

    // FOV widens with speed
    const fovWant = this.baseFov + THREE.MathUtils.clamp(o.speed / 30, 0, 1) * 9;
    this.cam.fov += (fovWant - this.cam.fov) * (1 - Math.exp(-dt * 3));
    this.cam.updateProjectionMatrix();

    const first = this.mode === 'first' && !o.ragdollFocus;
    m.setFirstPerson(first);
    if (first) {
      // free look springs back when riding and the mouse is idle
      if (o.recenter && this.mouseIdle > 1.2) {
        this.lookYaw *= Math.exp(-dt * 2.2);
        this.lookPitch += (-0.22 - this.lookPitch) * (1 - Math.exp(-dt * 1.5));
      }
      this.lookYaw = THREE.MathUtils.clamp(wrap(this.lookYaw), -o.freeLookLimit, o.freeLookLimit);
      m.j.head.updateMatrixWorld(true);
      _eye.set(0, 0.125, -0.12); // between the eyes of the big cozy head
      m.j.head.localToWorld(_eye);
      this.roll += (o.lean * 0.35 - this.roll) * (1 - Math.exp(-dt * 6));
      _e.set(this.lookPitch + shy, o.bodyYaw + this.lookYaw + shx, -this.roll, 'YXZ');
      this.cam.quaternion.setFromEuler(_e);
      // slide the eye a touch forward along the view so the face never clips
      _want.set(0, 0, -0.03).applyQuaternion(this.cam.quaternion);
      this.cam.position.copy(_eye).add(_want);
      this.pos.copy(this.cam.position);
      this.orbitYaw = o.bodyYaw + this.lookYaw;
      return;
    }

    // ---- third person
    if (o.moving && o.recenter && this.mouseIdle > 1.0) {
      const d = wrap(o.travelYaw - this.orbitYaw);
      this.orbitYaw += d * (1 - Math.exp(-dt * 1.6));
      this.orbitPitch += (-0.26 - this.orbitPitch) * (1 - Math.exp(-dt * 0.8));
    }
    if (o.ragdollFocus) _target.copy(o.ragdollFocus).add(_want.set(0, 0.3, 0));
    else { m.j.chest.getWorldPosition(_target); _target.y += 0.35; }
    const dist = this.distance * (o.ragdollFocus ? 1.3 : 1);
    _q.setFromEuler(_e.set(this.orbitPitch, this.orbitYaw, 0, 'YXZ'));
    _want.set(0, 0, dist).applyQuaternion(_q).add(_target);
    // keep the camera above the snow
    const g = t.heightAt(_want.x, _want.z) + 0.6;
    if (_want.y < g) _want.y = g;
    if (snap) this.pos.copy(_want);
    else {
      const k = 1 - Math.exp(-dt * 10);
      this.pos.lerp(_want, k);
      const g2 = t.heightAt(this.pos.x, this.pos.z) + 0.5;
      if (this.pos.y < g2) this.pos.y = g2;
    }
    this.cam.position.copy(this.pos);
    this.cam.lookAt(_target);
    if (sh > 0) { this.cam.rotateX(shy); this.cam.rotateY(shx); }
    this.lookYaw = 0;
  }
}
