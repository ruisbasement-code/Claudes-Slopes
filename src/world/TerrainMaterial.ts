import * as THREE from 'three';

/**
 * Stylized "cozy" snow / rock / ice terrain shading on top of
 * MeshStandardMaterial so it keeps lighting, shadows and fog. Blends by slope
 * and altitude with only broad, soft variation (no fine grain), tints snow warm
 * in the sun and soft blue in the shade, and keeps gentle corduroy and glints.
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
attribute float aIce;
varying float vIce;
varying vec3 vWPos;
varying vec3 vWNormal;
varying float vGroom;
varying float vForest;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNormal = normalize(mat3(modelMatrix) * objectNormal);
vGroom = aGroom;
vForest = aForest;
vIce = aIce;`);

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
varying float vIce;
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
  float dist = length(vWPos - cameraPosition);
  // Only broad, soft variation: no small-scale mottling, so the snow reads as
  // clean painted shapes instead of a noisy photo texture.
  float big = tFbm(wp * 0.0025);
  float soft = tNoise(wp * 0.012);
  // Rock shows on steep faces (snow can't stick past ~45 deg) and below the snow line.
  float rockSlope = smoothstep(0.15 + big * 0.06, 0.22 + big * 0.06, slope + (soft - 0.5) * 0.04);
  float belowSnow = 1.0 - smoothstep(uSnowLine - 150.0, uSnowLine + 150.0, vWPos.y + (big - 0.5) * 300.0);
  tRock = clamp(max(rockSlope, belowSnow * 0.85) * (1.0 - vGroom), 0.0, 1.0);
  // A hint of glacier blue on steep high faces.
  tIce = smoothstep(0.18, 0.3, slope) * smoothstep(uSnowLine + 1200.0, uSnowLine + 2200.0, vWPos.y) * (1.0 - tRock) * smoothstep(0.4, 0.6, big);
  // Icy patches from the terrain (slick in the physics too): soft-edged, glossy.
  float icePatch = smoothstep(0.3, 0.6, vIce) * (1.0 - tRock);
  tIce = max(tIce, icePatch);

  // Cozy snow: soft cream where the sun hits, gentle lavender-blue in the shade.
  float sunN = clamp(dot(n, normalize(uSunDir)), 0.0, 1.0);
  vec3 snowSun = vec3(1.0, 0.99, 0.98);
  vec3 snowShade = vec3(0.86, 0.91, 1.0);
  vec3 snow = mix(snowShade, snowSun, smoothstep(0.05, 0.65, sunN));
  // Very soft, large drifts so big open slopes aren't perfectly flat.
  snow *= 0.97 + 0.03 * smoothstep(0.2, 0.8, big);
  // Groomed corduroy, only right under the skis and very gentle.
  vec2 fall = normalize(n.xz + 1e-4);
  float across = dot(wp, vec2(-fall.y, fall.x));
  float cord = 0.5 + 0.5 * sin(across * 7.0);
  snow *= 1.0 - vGroom * 0.035 * cord * (1.0 - smoothstep(15.0, 60.0, dist));
  // Under the trees: a soft cool tint rather than dirty speckles.
  snow = mix(snow, snow * vec3(0.9, 0.93, 0.97), vForest * 0.5);

  // Rock: warm, smooth two-tone bands (stylized strata) instead of gritty noise.
  vec3 rockA = vec3(0.30, 0.27, 0.26), rockB = vec3(0.45, 0.41, 0.38);
  float band = smoothstep(0.3, 0.7, sin(vWPos.y * 0.09 + soft * 3.0) * 0.5 + 0.5);
  vec3 rock = mix(rockA, rockB, band * 0.6 + big * 0.4);
  // Snow caps on gentler rock ledges, broad shapes only.
  float ledge = smoothstep(0.45, 0.7, soft) * (1.0 - smoothstep(0.3, 0.55, slope));
  rock = mix(rock, snow, ledge * 0.75);

  // Polished ice: clean pale blue, a touch lighter on the broad swells.
  vec3 ice = mix(vec3(0.58, 0.76, 0.98), vec3(0.72, 0.86, 1.0), big);
  vec3 col = mix(snow, rock, tRock);
  col = mix(col, ice, tIce * 0.9);
  diffuseColor.rgb *= col;
  tSparkle = (1.0 - tRock) * (1.0 - vForest) * (1.0 + tIce);
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(0.85, 0.95, tRock);
roughnessFactor = mix(roughnessFactor, 0.22, tIce);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(terrainNormal(), 0.0)).xyz);
{
  // Gentle, low-frequency undulation only (soft drifts on snow, chunky facets on
  // rock). The old high-frequency micro normal made the snow look grainy.
  vec3 wn = normalize(vWNormal);
  vec2 wp = mix(vWPos.xz, vec2(dot(vWPos.xz, normalize(vec2(-wn.z, wn.x) + 1e-4)), vWPos.y), smoothstep(0.3, 0.6, 1.0 - wn.y));
  float camDist = length(vWPos - cameraPosition);
  float fade = (1.0 - smoothstep(40.0, 250.0, camDist)) * uDetail;
  float e = 0.8;
  float s = mix(0.12, 0.35, tRock);
  float h0 = tNoise(wp * s);
  float hx = tNoise((wp + vec2(e, 0.0)) * s);
  float hz = tNoise((wp + vec2(0.0, e)) * s);
  vec3 dn = vec3(h0 - hx, 0.0, h0 - hz) * mix(0.25, 0.9, tRock) * fade;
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
  material.customProgramCacheKey = () => 'terrain-v4-features';
  return { material, uniforms };
}
