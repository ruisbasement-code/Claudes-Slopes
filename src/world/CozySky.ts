import * as THREE from 'three';

/**
 * Stylized pastel sky: peach horizon fading to soft pink, flat streaky clouds
 * and a big pale sun disc. Colours are given as the *on-screen* sRGB colours we
 * want; `displayToScene` inverts the renderer's exposure + ACES tone mapping so
 * they come out on screen as picked, whatever the exposure is.
 */

// --- inverse of three.js ACESFilmicToneMapping ------------------------------
// three: c *= exposure / 0.6; c = IN * c; c = RRTAndODTFit(c); c = OUT * c; saturate
const IN = new THREE.Matrix3().set(
  0.59719, 0.35458, 0.04823,
  0.07600, 0.90834, 0.01566,
  0.02840, 0.13383, 0.83777,
);
const OUT = new THREE.Matrix3().set(
  1.60475, -0.53108, -0.07367,
  -0.10208, 1.10813, -0.00605,
  -0.00327, -0.07276, 1.07602,
);
const IN_INV = IN.clone().invert();
const OUT_INV = OUT.clone().invert();
const rrt = (v: number) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
function rrtInv(y: number) {
  let lo = 0, hi = 64;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (rrt(m) < y) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

/** Scene-linear colour that ends up as `hex` on screen after exposure + ACES. */
export function displayToScene(hex: number, exposure: number, out = new THREE.Color()): THREE.Color {
  const c = new THREE.Color(hex); // sRGB hex -> linear
  const v = new THREE.Vector3(c.r, c.g, c.b).applyMatrix3(OUT_INV);
  v.set(rrtInv(Math.max(0, v.x)), rrtInv(Math.max(0, v.y)), rrtInv(Math.max(0, v.z))).applyMatrix3(IN_INV);
  const k = 0.6 / exposure;
  return out.setRGB(Math.max(0, v.x) * k, Math.max(0, v.y) * k, Math.max(0, v.z) * k, THREE.LinearSRGBColorSpace);
}

export interface SkyPalette {
  top: number; mid: number; horizon: number; below: number;
  sun: number; glow: number; cloud: number;
}

/** Soft sunset pastels, after Rui's cozy reference. */
export const COZY_PALETTE: SkyPalette = {
  top: 0xc9c3ea,     // soft lilac at the zenith
  mid: 0xf3bfbd,     // rose pink
  horizon: 0xfbdcc0, // warm cream peach
  below: 0xc9c3e3,   // lavender haze under the horizon
  sun: 0xfdf3d8,     // pale butter sun
  glow: 0xfde6c8,
  cloud: 0xfcd9c4,
};

export class CozySky extends THREE.Mesh<THREE.BoxGeometry, THREE.ShaderMaterial> {
  constructor() {
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        sunPosition: { value: new THREE.Vector3(0, 1, 0) },
        uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() },
        uHorizon: { value: new THREE.Color() }, uBelow: { value: new THREE.Color() },
        uSun: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uCloud: { value: new THREE.Color() },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = wp.xyz - cameraPosition;
          gl_Position = projectionMatrix * viewMatrix * wp;
          gl_Position.z = gl_Position.w; // always at the far plane
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 sunPosition, uTop, uMid, uHorizon, uBelow, uSun, uGlow, uCloud;
        uniform float uTime;
        varying vec3 vDir;
        float h(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), u.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), u.x), u.y); }
        void main(){
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.18, y));
          col = mix(col, uTop, smoothstep(0.25, 0.9, y));
          col = mix(col, uBelow, smoothstep(0.0, -0.12, y));
          vec3 s = normalize(sunPosition);
          float sd = dot(d, s);
          // Warm halo around the sun.
          col = mix(col, uGlow, pow(max(sd, 0.0), 12.0) * 0.6);
          // Long flat cloud streaks, like brush strokes.
          if (y > 0.02) {
            vec2 uv = d.xz / (y + 0.08);
            float t = uTime * 0.004;
            float c = n(vec2(uv.x * 0.35 + t, uv.y * 3.2)) * 0.65 + n(vec2(uv.x * 0.9 - t, uv.y * 7.0)) * 0.35;
            float band = smoothstep(0.02, 0.12, y) * (1.0 - smoothstep(0.35, 0.6, y));
            float cl = smoothstep(0.58, 0.66, c) * band;
            col = mix(col, uCloud, cl * 0.8);
          }
          // Big pale sun disc with a soft edge.
          float disc = smoothstep(0.99885, 0.99915, sd);
          col = mix(col, uSun, disc);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    super(new THREE.BoxGeometry(1, 1, 1), material);
    this.frustumCulled = false;
    this.renderOrder = -10;
  }

  setPalette(p: SkyPalette, exposure: number) {
    const u = this.material.uniforms;
    displayToScene(p.top, exposure, u.uTop.value);
    displayToScene(p.mid, exposure, u.uMid.value);
    displayToScene(p.horizon, exposure, u.uHorizon.value);
    displayToScene(p.below, exposure, u.uBelow.value);
    displayToScene(p.sun, exposure, u.uSun.value);
    displayToScene(p.glow, exposure, u.uGlow.value);
    displayToScene(p.cloud, exposure, u.uCloud.value);
  }
}
