import * as THREE from 'three';
import { state } from './GameState';
import { input } from './Input';
import { settings } from './Settings';
import { bus } from './EventBus';

/**
 * A system is updated once per frame in ascending `order`.
 * Suggested bands: 0-99 input/core, 100-199 player/physics, 200-299 world
 * (streaming, zones), 300-399 resort (lifts), 400-499 camera, 900+ UI/HUD.
 */
export interface System {
  name: string;
  order: number;
  update(dt: number, time: number): void;
}

/** Renderer hook so src/world/Renderer can replace the plain render call with post-processing. */
export interface RenderPipeline {
  render(dt: number): void;
  setSize(w: number, h: number): void;
}

export class Engine {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  /** The one gameplay camera. src/player positions it (first/third person). */
  readonly camera: THREE.PerspectiveCamera;
  readonly container: HTMLElement;
  pipeline: RenderPipeline | null = null;
  /** Time scale (lift time-lapse etc.). */
  timeScale = 1;
  private systems: System[] = [];
  private last = 0;
  private running = false;
  fps = 60;
  /**
   * Automatic resolution scaling (0.6..1) on top of settings.graphics.resolutionScale:
   * drops when fps stays under ~45 and recovers above ~58.
   */
  dynamicScale = 1;
  private perfTimer = 0;

  constructor(container: HTMLElement) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', logarithmicDepthBuffer: false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.34;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(this.renderer.domElement);
    this.camera = new THREE.PerspectiveCamera(settings.graphics.fov, 1, 0.05, 60000);
    this.scene.add(this.camera);
    addEventListener('resize', () => this.resize());
    bus.on('settings:changed', () => this.resize());
    this.resize();
  }

  addSystem(sys: System): () => void {
    this.systems.push(sys);
    this.systems.sort((a, b) => a.order - b.order);
    return () => { this.systems = this.systems.filter((s) => s !== sys); };
  }

  getSystem<T extends System>(name: string): T | undefined {
    return this.systems.find((s) => s.name === name) as T | undefined;
  }

  resize() {
    const w = this.container.clientWidth || innerWidth;
    const h = this.container.clientHeight || innerHeight;
    const pr = Math.min(devicePixelRatio, 2) * settings.graphics.resolutionScale * this.dynamicScale;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = settings.graphics.fov;
    this.camera.updateProjectionMatrix();
    this.pipeline?.setSize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      requestAnimationFrame(loop);
      const raw = Math.min((now - this.last) / 1000, 0.1);
      this.last = now;
      this.fps += (1 / Math.max(raw, 1e-4) - this.fps) * 0.05;
      this.perfTimer += raw;
      if (this.perfTimer > 2.5 && state.mode === 'playing') {
        this.perfTimer = 0;
        const next = this.fps < 45 ? Math.max(0.6, this.dynamicScale - 0.1) : this.fps > 58 ? Math.min(1, this.dynamicScale + 0.05) : this.dynamicScale;
        if (Math.abs(next - this.dynamicScale) > 1e-3) { this.dynamicScale = next; this.resize(); }
      }
      const dt = raw * this.timeScale;
      state.time += dt;
      for (const s of this.systems) {
        try { s.update(dt, state.time); } catch (e) { console.error(`[engine] system ${s.name} failed`, e); }
      }
      if (this.pipeline) this.pipeline.render(dt);
      else this.renderer.render(this.scene, this.camera);
      input.endFrame();
    };
    requestAnimationFrame(loop);
  }

  stop() { this.running = false; }
}
