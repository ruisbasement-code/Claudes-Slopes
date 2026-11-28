import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import type { Engine } from '../core/Engine';
import { state } from '../core/GameState';
import { settings } from '../core/Settings';
import type { LocationDef } from './WorldAPI';
import type { World } from './World';

/** Sky, sun, ambient light and fog. */
export class Environment {
  readonly sun = new THREE.DirectionalLight(0xfff4e5, 3.2);
  readonly hemi = new THREE.HemisphereLight(0xbfd8ff, 0x8a96a8, 1.1);
  readonly sky = new Sky();
  private fog = new THREE.Fog(0xcfe0f2, 800, 14000);

  constructor(private engine: Engine, private world: World) {
    const scene = engine.scene;
    this.sky.scale.setScalar(50000);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 2.5;
    u.rayleigh.value = 1.2;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.85;
    world.groups.persistent.add(this.sky);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    const c = this.sun.shadow.camera;
    c.left = -120; c.right = 120; c.top = 120; c.bottom = -120; c.near = 1; c.far = 4000;
    world.groups.persistent.add(this.sun, this.sun.target, this.hemi);
    scene.fog = this.fog;
  }

  setLocation(loc: LocationDef) {
    this.updateSun();
    const far = 9000 * settings.graphics.viewDistance + loc.size * 0.4;
    this.fog.near = 600;
    this.fog.far = far;
  }

  private updateSun() {
    // Simple time-of-day arc; noon sun leans south (+Z) in the northern hemisphere.
    const t = (state.timeOfDay - 6) / 12; // 0 at 6am, 1 at 6pm
    const elev = Math.max(0.05, Math.sin(Math.PI * t)) * THREE.MathUtils.degToRad(50);
    const az = Math.PI * (t - 0.5); // -90deg (east) .. +90 (west)
    const d = this.world.sunDirection.set(Math.sin(az) * Math.cos(elev), Math.sin(elev), Math.cos(az) * Math.cos(elev)).normalize();
    this.sky.material.uniforms.sunPosition.value.copy(d);
  }

  update(_dt: number) {
    this.updateSun();
    const cam = this.engine.camera.position;
    const d = this.world.sunDirection;
    this.sun.position.copy(cam).addScaledVector(d, 1500);
    this.sun.target.position.copy(cam);
    this.sun.castShadow = settings.graphics.shadows;
    this.sky.position.copy(cam);
  }
}
