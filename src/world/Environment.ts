import * as THREE from 'three';
import { CozySky, COZY_PALETTE, displayToScene } from './CozySky';
import type { Engine } from '../core/Engine';
import { state } from '../core/GameState';
import { settings } from '../core/Settings';
import { bus } from '../core/EventBus';
import type { LocationDef } from './WorldAPI';
import type { World } from './World';

interface Weather {
  /** On-screen fog colour (sRGB); converted through the tone mapper. */
  fog: number; fogNear: number; fogFar: number;
  snow: number;   // particle density 0..1
  wind: [number, number];
  sun: number;    // sun intensity multiplier
  timeOfDay: number;
}

// Golden-hour pastels after Rui's cozy reference: lavender haze on far ridges.
const WEATHER: Record<string, Weather> = {
  whistler: { fog: 0xc4bddf, fogNear: 600, fogFar: 14000, snow: 0.2, wind: [1, 0.5], sun: 1, timeOfDay: 14.8 },
};

/** Stylized pastel sky, warm sun, soft ambient light, lavender fog, reflections and falling snow. */
export class Environment {
  readonly sun = new THREE.DirectionalLight(0xfff0e0, 3.2);
  // Soft lilac sky light from above, pale blue bounce from the snow below.
  readonly hemi = new THREE.HemisphereLight(0xdde8ff, 0xe2eeff, 0.9);
  readonly sky = new CozySky();
  private fog = new THREE.Fog(0xcfe0f2, 800, 14000);
  private weather: Weather = WEATHER.whistler;
  private pmrem: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private snow: THREE.Points;
  private snowMat: THREE.ShaderMaterial;
  private lastEnvSun = new THREE.Vector3();

  constructor(private engine: Engine, private world: World) {
    const scene = engine.scene;
    this.sky.scale.setScalar(80000);
    world.groups.persistent.add(this.sky);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.5;
    world.groups.persistent.add(this.sun, this.sun.target, this.hemi);
    scene.fog = this.fog;
    this.pmrem = new THREE.PMREMGenerator(engine.renderer);
    this.applyShadowSettings();
    bus.on('settings:changed', () => this.applyShadowSettings());

    // Falling snow: points wrapped in a box that follows the camera.
    const N = 9000, BOX = 60;
    const pos = new Float32Array(N * 3), rnd = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = Math.random() * BOX; pos[i * 3 + 1] = Math.random() * BOX; pos[i * 3 + 2] = Math.random() * BOX;
      rnd[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
    this.snowMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2() }, uBox: { value: BOX }, uDensity: { value: 0.3 }, uPR: { value: 1 } },
      vertexShader: /* glsl */ `
        attribute float aRnd;
        uniform float uTime, uBox, uDensity, uPR;
        uniform vec3 uCam;
        uniform vec2 uWind;
        varying float vA;
        void main(){
          vec3 p = position;
          float fall = 0.8 + aRnd * 0.9;
          p.y -= uTime * fall;
          p.x += uTime * uWind.x * (0.7 + aRnd * 0.6) + sin(uTime * 0.7 + aRnd * 40.0) * 0.6;
          p.z += uTime * uWind.y * (0.7 + aRnd * 0.6) + cos(uTime * 0.5 + aRnd * 30.0) * 0.6;
          // wrap around the camera
          p = mod(p - uCam + uBox * 0.5, uBox) + uCam - uBox * 0.5;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          vA = step(aRnd, uDensity) * smoothstep(0.3, 2.0, d) * (1.0 - smoothstep(uBox * 0.3, uBox * 0.5, d));
          gl_PointSize = uPR * (1.0 + aRnd * 2.2) * 40.0 / max(d, 0.5);
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.15, length(c)) * vA * 0.85;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vec3(2.8), a); // HDR: survives exposure/tone mapping as white
        }`,
    });
    this.snow = new THREE.Points(g, this.snowMat);
    this.snow.frustumCulled = false;
    this.snow.renderOrder = 10;
    world.groups.persistent.add(this.snow);
  }

  private applyShadowSettings() {
    const q = settings.graphics.quality;
    const size = q === 'ultra' ? 4096 : q === 'high' ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.map?.dispose();
      (this.sun.shadow as any).map = null;
    }
    const c = this.sun.shadow.camera;
    const ext = q === 'ultra' ? 160 : 110;
    c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext; c.near = 100; c.far = 5000;
    c.updateProjectionMatrix();
    this.engine.renderer.shadowMap.enabled = settings.graphics.shadows;
  }

  setLocation(loc: LocationDef) {
    const w = (this.weather = WEATHER[loc.id] ?? WEATHER.whistler);
    state.timeOfDay = w.timeOfDay;
    const exposure = this.engine.renderer.toneMappingExposure;
    this.sky.setPalette(COZY_PALETTE, exposure);
    displayToScene(w.fog, exposure, this.fog.color);
    const vd = settings.graphics.viewDistance;
    this.fog.near = w.fogNear * vd;
    this.fog.far = w.fogFar * vd;
    this.engine.camera.far = Math.max(30000, this.fog.far * 1.5);
    this.engine.camera.updateProjectionMatrix();
    this.updateSun(true);
  }

  private updateSun(forceEnv = false) {
    const t = (state.timeOfDay - 6) / 12;
    const elev = Math.max(0.04, Math.sin(Math.PI * t)) * THREE.MathUtils.degToRad(this.world.location ? Math.max(22, 75 - Math.abs(this.world.location.lat)) : 35);
    const az = Math.PI * (t - 0.5);
    const d = this.world.sunDirection.set(Math.sin(az) * Math.cos(elev), Math.sin(elev), Math.cos(az) * Math.cos(elev)).normalize();
    this.sky.material.uniforms.sunPosition.value.copy(d);
    const warm = THREE.MathUtils.smoothstep(d.y, 0.05, 0.5);
    // Peachy golden-hour light, never harsh.
    this.sun.color.setRGB(1, 0.9 + 0.06 * warm, 0.8 + 0.12 * warm);
    this.sun.intensity = 3.2 * this.weather.sun * (0.55 + 0.45 * warm);
    // A bit more ambient than before: soft, low-contrast shading.
    this.hemi.intensity = 2.3 + 0.4 * (1 - this.weather.sun);
    // Re-bake reflections when the sun moved noticeably.
    if (forceEnv || this.lastEnvSun.distanceToSquared(d) > 0.002) {
      this.lastEnvSun.copy(d);
      const skyScene = new THREE.Scene();
      const skyClone = new CozySky();
      skyClone.scale.setScalar(1000);
      skyClone.material.uniforms = THREE.UniformsUtils.clone(this.sky.material.uniforms);
      skyScene.add(skyClone);
      this.envRT?.dispose();
      this.envRT = this.pmrem.fromScene(skyScene, 0, 0.1, 2000);
      this.engine.scene.environment = this.envRT.texture;
      // Low so the pink sky only hints in reflections and the snow stays pale blue-white.
      this.engine.scene.environmentIntensity = 0.12;
      skyClone.geometry.dispose();
      skyClone.material.dispose();
    }
  }

  update(dt: number) {
    this.updateSun();
    const cam = this.engine.camera.position;
    const d = this.world.sunDirection;
    // Snap the shadow camera to texels to avoid shimmering.
    const snap = 2;
    const cx = Math.round(cam.x / snap) * snap, cy = Math.round(cam.y / snap) * snap, cz = Math.round(cam.z / snap) * snap;
    this.sun.position.set(cx, cy, cz).addScaledVector(d, 2500);
    this.sun.target.position.set(cx, cy, cz);
    this.sun.target.updateMatrixWorld();
    this.sun.castShadow = settings.graphics.shadows;
    this.sky.position.copy(cam);
    this.sky.material.uniforms.uTime.value += dt;
    const su = this.snowMat.uniforms;
    su.uTime.value += dt;
    su.uCam.value.copy(cam);
    su.uWind.value.set(this.weather.wind[0], this.weather.wind[1]);
    su.uDensity.value = this.weather.snow * (settings.graphics.quality === 'low' ? 0.4 : 1);
    su.uPR.value = this.engine.renderer.getPixelRatio();
    this.snow.visible = this.weather.snow > 0;
  }
}
