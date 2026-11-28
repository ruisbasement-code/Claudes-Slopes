import * as THREE from 'three';

/**
 * Shared look for ski/board tracks in the snow, multiplied onto the terrain so
 * they read as soft shadows in any light.
 *
 * Per-vertex attributes:
 * - `aSide`  0..1 across the track (0 = left edge, 1 = right edge)
 * - `aDepth` 0..1 strength (deeper in powder, faint on ice)
 * - `aSkid`  0 = clean carved line (narrow, crisp groove) .. 1 = skidded
 *            smear (wide, flat, scraped look)
 * - `aBorn`  time the point was laid down; ages out over `uLife` seconds.
 *            Tracks that never fade use a huge `aBorn`.
 */
export function createTrackMaterial(opts: { life: number; far: number }): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor,
    uniforms: { uTime: { value: 0 }, uLife: { value: opts.life }, uFar: { value: opts.far } },
    vertexShader: /* glsl */ `
      attribute float aBorn;
      attribute float aDepth;
      attribute float aSide;
      attribute float aSkid;
      uniform float uTime, uLife;
      varying float vFade;
      varying float vSide;
      varying float vSkid;
      varying float vDist;
      void main(){
        float age = uTime - aBorn;
        vFade = aDepth * (1.0 - smoothstep(uLife * 0.4, uLife, age));
        vSide = aSide;
        vSkid = aSkid;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uFar;
      varying float vFade;
      varying float vSide;
      varying float vSkid;
      varying float vDist;
      void main(){
        float x = abs(vSide - 0.5) * 2.0;
        // Carved line: a crisp rounded groove. Skid: a wide, flat, softer smear
        // with faint streaks along it where the edges scraped.
        float groove = 1.0 - x * x;
        float smear = (1.0 - smoothstep(0.6, 1.0, x)) * (0.55 + 0.12 * sin(vSide * 40.0));
        float prof = mix(groove, smear, vSkid);
        float a = prof * vFade * (1.0 - smoothstep(uFar * 0.45, uFar, vDist));
        vec3 tint = mix(vec3(0.58, 0.66, 0.88), vec3(0.74, 0.80, 0.94), vSkid);
        gl_FragColor = vec4(mix(vec3(1.0), tint, clamp(a, 0.0, 1.0)), 1.0);
      }`,
  });
}
