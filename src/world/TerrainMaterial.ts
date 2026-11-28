import * as THREE from 'three';

/**
 * Snow / rock / ice terrain shading on top of MeshStandardMaterial so it keeps
 * PBR lighting, shadows and fog. Blends by slope, altitude and noise, adds
 * procedural micro normals, groomed corduroy on runs and sun glints.
 *
 * Vertex attributes: `aGroom` (0..1 groomed amount), `aForest` (0..1 tree cover).
 */
export interface TerrainUniforms {
  uSnowLine: { value: number };
  uTreeLine: { value: number };
  uTime: { value: number };
  uSunDir: { value: THREE.Vector3 };
  uDetail: { value: number };
  uNormalTex: { value: THREE.Texture | null };
  uTerrainSize: { value: number };
}

const NOISE = /* glsl */ `
float tHash(vec2 p){ p = mod(p, 512.0); p = fract(p*vec2(0.1031,0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float tNoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(tHash(i), tHash(i+vec2(1,0)), u.x), mix(tHash(i+vec2(0,1)), tHash(i+vec2(1,1)), u.x), u.y);
}
float tFbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*tNoise(p); p*=2.03; a*=.5;} return s; }
`;

export function createTerrainMaterial(): { material: THREE.MeshStandardMaterial; uniforms: TerrainUniforms } {
  const uniforms: TerrainUniforms = {
    uSnowLine: { value: 0 },
    uTreeLine: { value: 2000 },
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uDetail: { value: 1 },
    uNormalTex: { value: null },
    uTerrainSize: { value: 10000 },
  };
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aGroom;
attribute float aForest;
varying vec3 vWPos;
varying vec3 vWNormal;
varying float vGroom;
varying float vForest;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNormal = normalize(mat3(modelMatrix) * objectNormal);
vGroom = aGroom;
vForest = aForest;`);

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uSnowLine;
uniform float uTreeLine;
uniform float uTime;
uniform vec3 uSunDir;
uniform float uDetail;
uniform sampler2D uNormalTex;
uniform float uTerrainSize;
varying vec3 vWPos;
varying vec3 vWNormal;
varying float vGroom;
varying float vForest;
${NOISE}
float tRock; float tIce; float tSparkle;
// Full-resolution DEM normal (sharp ridges at any LOD), blended in with distance.
vec3 terrainNormal(){
  vec2 uv = (vWPos.xz + uTerrainSize * 0.5) / uTerrainSize;
  vec3 tn = normalize(texture2D(uNormalTex, uv).xyz * 2.0 - 1.0);
  float d = length(vWPos - cameraPosition);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  return normalize(mix(normalize(vWNormal), tn, smoothstep(120.0, 500.0, d) * inside));
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{
  vec3 n = terrainNormal();
  float slope = 1.0 - n.y;                  // 0 flat .. 1 vertical
  vec2 wp = vWPos.xz;
  float big = tFbm(wp * 0.004);
  float mid = tFbm(wp * 0.05);
  // Rock shows on steep faces (snow can't stick past ~45 deg) and below the snow line.
  float rockSlope = smoothstep(0.14 + big * 0.08, 0.24 + big * 0.08, slope + (mid - 0.5) * 0.1);
  float belowSnow = 1.0 - smoothstep(uSnowLine - 150.0, uSnowLine + 150.0, vWPos.y + (big - 0.5) * 300.0);
  tRock = clamp(max(rockSlope, belowSnow * 0.85) * (1.0 - vGroom), 0.0, 1.0);
  // Wind-scoured blue ice on steep high faces.
  tIce = smoothstep(0.18, 0.3, slope) * smoothstep(uSnowLine + 1200.0, uSnowLine + 2200.0, vWPos.y) * (1.0 - tRock) * smoothstep(0.35, 0.7, mid);

  vec3 snow = mix(vec3(0.86, 0.9, 0.96), vec3(0.97, 0.975, 0.985), mid);
  // Wind-packed patches and sastrugi streaks at mid range.
  float wind = tFbm(vec2(wp.x * 0.02 + wp.y * 0.006, wp.y * 0.05));
  snow *= 0.93 + 0.07 * smoothstep(0.3, 0.7, wind);
  // Slight blue in shadowed hollows and a cool tint on old snow.
  snow *= mix(vec3(0.86, 0.9, 1.0), vec3(1.0), smoothstep(0.2, 0.8, big));
  // Groomed corduroy lines along the fall line.
  vec2 fall = normalize(n.xz + 1e-4);
  float across = dot(wp, vec2(-fall.y, fall.x));
  float cord = 0.5 + 0.5 * sin(across * 9.0);
  snow *= 1.0 - vGroom * 0.06 * cord * (1.0 - smoothstep(25.0, 110.0, length(vWPos - cameraPosition)));
  // Forest floor: dirtier snow with needle litter under trees.
  snow = mix(snow, snow * vec3(0.82, 0.84, 0.86), vForest * 0.6);

  vec3 rockA = vec3(0.16, 0.15, 0.145), rockB = vec3(0.36, 0.34, 0.32);
  // Fade high-frequency detail with distance to avoid shimmering / blocky aliasing.
  float dist = length(vWPos - cameraPosition);
  float near = 1.0 - smoothstep(150.0, 700.0, dist);
  vec3 rock = mix(rockA, rockB, mix(0.45, tFbm(wp * 0.11 + vWPos.y * 0.02), near) * 0.7 + tFbm(wp * 0.008) * 0.3);
  rock *= 0.8 + 0.4 * mix(0.5, tNoise(vec2(vWPos.y * 0.12 + tFbm(wp * 0.03) * 6.0, (wp.x + wp.y) * 0.01)), near); // broken strata
  // Snow lingers on rock ledges.
  float ledge = mix(smoothstep(0.4, 0.8, tFbm(wp * 0.02)) * 0.6, smoothstep(0.55, 0.75, tNoise(wp * 0.3)), near) * (1.0 - smoothstep(0.3, 0.6, slope));
  rock = mix(rock, snow, ledge * 0.7);

  vec3 ice = vec3(0.62, 0.78, 0.92);
  vec3 col = mix(snow, rock, tRock);
  col = mix(col, ice, tIce * 0.7);
  diffuseColor.rgb *= col;
  tSparkle = (1.0 - tRock) * (1.0 - vForest);
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(0.72, 0.95, tRock);
roughnessFactor = mix(roughnessFactor, 0.25, tIce);
roughnessFactor = mix(roughnessFactor, 0.55, vGroom * 0.5);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(terrainNormal(), 0.0)).xyz);
{
  // Procedural micro normal (wind ripples on snow, rough rock).
  // On steep faces project along the slope so the pattern doesn't streak.
  vec3 wn = normalize(vWNormal);
  vec2 wp = mix(vWPos.xz, vec2(dot(vWPos.xz, normalize(vec2(-wn.z, wn.x) + 1e-4)), vWPos.y), smoothstep(0.3, 0.6, 1.0 - wn.y));
  float camDist = length(vWPos - cameraPosition);
  float fade = (1.0 - smoothstep(60.0, 400.0, camDist)) * uDetail;
  float e = 0.35;
  float s = mix(0.6, 1.6, tRock);
  float h0 = tFbm(wp * s);
  float hx = tFbm((wp + vec2(e, 0.0)) * s);
  float hz = tFbm((wp + vec2(0.0, e)) * s);
  vec3 dn = vec3(h0 - hx, 0.0, h0 - hz) * mix(0.2, 1.4, tRock) * fade;
  vec3 dnView = (viewMatrix * vec4(dn, 0.0)).xyz;
  normal = normalize(normal + dnView);
}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{
  // Sun glints: sparse bright sparkles that shimmer as the view moves.
  float camDist = length(vWPos - cameraPosition);
  vec3 V = normalize(cameraPosition - vWPos);
  vec2 sp = vWPos.xz * 14.0;
  vec2 cell = floor(sp);
  float r = tHash(cell + floor(dot(V, vec3(13.1, 7.7, 5.3)) * 3.0));
  vec2 off = vec2(tHash(cell + 7.1), tHash(cell + 3.7)) * 0.6 + 0.2;
  float dot_ = smoothstep(0.12, 0.0, length(fract(sp) - off));
  float g = step(0.985, r) * dot_ * tSparkle * (1.0 - smoothstep(2.0, 14.0, camDist));
  float sunFacing = clamp(dot(normalize(vWNormal), normalize(uSunDir)), 0.0, 1.0);
  totalEmissiveRadiance += vec3(1.0, 0.97, 0.9) * g * sunFacing * 2.5;
}`);
  };
  material.customProgramCacheKey = () => 'terrain-v2';
  return { material, uniforms };
}
