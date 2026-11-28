import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { Engine, RenderPipeline } from '../core/Engine';
import { state } from '../core/GameState';
import { settings } from '../core/Settings';
import { bus } from '../core/EventBus';

/**
 * Post-processing: bloom on snow glare, colour grade, vignette, speed
 * aberration and the "hurt" effect (grey + red edges) driven by
 * state.player.impact.
 */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uImpact: { value: 0 },
    uSpeed: { value: 0 },
    uTime: { value: 0 },
    uFlash: { value: 0 },
    uVignette: { value: 0.35 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uImpact, uSpeed, uTime, uFlash, uVignette;
    varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5;
      float r = length(c);
      // Speed: subtle chromatic split towards the edges.
      float ab = uSpeed * 0.004 * r * r * 4.0 + uImpact * 0.006 * r;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + c * ab).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - c * ab).b;
      // Gentle filmic grade: lift shadows slightly blue, warm highlights.
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * vec3(0.95, 0.98, 1.06), 1.0 - smoothstep(0.0, 0.5, l));
      col = mix(col, col * vec3(1.03, 1.0, 0.97), smoothstep(0.6, 1.0, l));
      col = (col - 0.5) * 1.04 + 0.5;
      // Hurt: desaturate towards grey, pulse red at the edges.
      float imp = clamp(uImpact, 0.0, 1.0);
      col = mix(col, vec3(l), imp * 0.85);
      float pulse = 0.75 + 0.25 * sin(uTime * 6.0);
      float edge = smoothstep(0.25, 0.75, r);
      col = mix(col, vec3(0.55, 0.02, 0.02), edge * imp * 0.75 * pulse);
      col *= 1.0 - imp * 0.25 * edge;
      // Vignette.
      col *= 1.0 - uVignette * smoothstep(0.35, 0.9, r);
      // White flash (hard landing).
      col = mix(col, vec3(1.0), uFlash);
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export class PostFX implements RenderPipeline {
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private grade: ShaderPass;
  private enabled = true;
  private flash = 0;
  private impactSmooth = 0;

  constructor(private engine: Engine) {
    const r = engine.renderer;
    const size = r.getSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(engine.scene, engine.camera));
    this.bloom = new UnrealBloomPass(size, 0.18, 0.5, 2.2);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
    bus.on('player:impact', (e) => { if (e.kind === 'landing' && e.strength > 0.6) this.flash = Math.max(this.flash, 0.25 * e.strength); });
    bus.on('settings:changed', () => this.applySettings());
    this.applySettings();
  }

  private applySettings() {
    const g = settings.graphics;
    this.enabled = g.postFX;
    this.bloom.enabled = g.quality !== 'low';
    this.composer.setPixelRatio(this.engine.renderer.getPixelRatio());
  }

  setSize(w: number, h: number) {
    this.composer.setPixelRatio(this.engine.renderer.getPixelRatio());
    this.composer.setSize(w, h);
  }

  render(dt: number) {
    const p = state.player;
    this.impactSmooth += (p.impact - this.impactSmooth) * Math.min(1, dt * 6);
    this.flash = Math.max(0, this.flash - dt * 1.5);
    if (!this.enabled) {
      // Still show the hurt tint via a cheap path: render direct.
      this.engine.renderer.render(this.engine.scene, this.engine.camera);
      return;
    }
    const u = this.grade.uniforms;
    u.uImpact.value = this.impactSmooth;
    u.uSpeed.value = THREE.MathUtils.clamp((p.speedKmh - 50) / 70, 0, 1);
    u.uTime.value += dt;
    u.uFlash.value = this.flash;
    this.composer.render(dt);
  }
}
