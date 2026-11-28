import * as THREE from 'three';
import type { MenuItem } from '../data/types';

/** Simple low-poly diners/staff and food models built from primitives. */

const skinTones = [0xf1c7a5, 0xd9a47e, 0xa8714f, 0x7a4b31, 0xe8b893];
const jackets = [0xd94040, 0x2f6fd6, 0x2b9a6a, 0xf0a020, 0x7a4fc4, 0x222831, 0xe2e6ea, 0x0f8b8d];

export function mannequin(seed: number, pose: 'sit' | 'stand', apron = false) {
  const r = (n: number) => { seed = (seed * 9301 + 49297) % 233280; return Math.floor((seed / 233280) * n); };
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: skinTones[r(skinTones.length)], roughness: 0.7 });
  const jacket = new THREE.MeshStandardMaterial({ color: apron ? 0xf3f0ea : jackets[r(jackets.length)], roughness: 0.6 });
  const pants = new THREE.MeshStandardMaterial({ color: [0x2b2f36, 0x3a4d6b, 0x1c1c1c, 0x5a4636][r(4)], roughness: 0.8 });
  const hat = new THREE.MeshStandardMaterial({ color: jackets[r(jackets.length)], roughness: 0.9 });
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; g.add(m); return m;
  };
  const hip = pose === 'sit' ? 0.48 : 0.95;
  // torso
  add(new THREE.CapsuleGeometry(0.2, 0.42, 4, 10), jacket, 0, hip + 0.38, 0);
  const head = add(new THREE.SphereGeometry(0.12, 16, 12), skin, 0, hip + 0.86, 0);
  if (!apron) add(new THREE.SphereGeometry(0.125, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hat, 0, hip + 0.9, 0);
  // arms forward towards a table / counter
  for (const s of [-1, 1]) {
    add(new THREE.CapsuleGeometry(0.06, 0.38, 3, 8), jacket, s * 0.25, hip + 0.42, 0.14, -1.0);
    add(new THREE.SphereGeometry(0.055, 8, 6), skin, s * 0.22, hip + 0.3, 0.38);
  }
  if (pose === 'sit') {
    for (const s of [-1, 1]) {
      add(new THREE.CapsuleGeometry(0.08, 0.36, 3, 8), pants, s * 0.1, hip, 0.22, Math.PI / 2);
      add(new THREE.CapsuleGeometry(0.07, 0.36, 3, 8), pants, s * 0.1, hip - 0.24, 0.44);
      add(new THREE.BoxGeometry(0.12, 0.08, 0.24), new THREE.MeshStandardMaterial({ color: 0x222222 }), s * 0.1, 0.04, 0.5);
    }
  } else {
    for (const s of [-1, 1]) add(new THREE.CapsuleGeometry(0.08, 0.72, 3, 8), pants, s * 0.1, 0.5, 0);
  }
  g.userData.head = head;
  g.userData.phase = r(1000) / 100;
  return g;
}

const mat = (c: number, rough = 0.6, emissive = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, emissive, emissiveIntensity: emissive ? 0.25 : 0 });

/** Plate + food. `food` children shrink as you eat. Origin = table surface. */
export function dishModel(dish: MenuItem['dish']) {
  const g = new THREE.Group();
  const food = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.02, 24), mat(0xf6f4ef, 0.3));
  plate.position.y = 0.01;
  const bowl = () => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.065, 0.07, 20, 1, true), mat(0xe9e4da, 0.35));
    (b.material as THREE.Material).side = THREE.DoubleSide;
    b.position.y = 0.055; g.add(b);
  };
  const add = (geo: THREE.BufferGeometry, c: number, y: number, x = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat(c, 0.7)); m.position.set(x, y, z); food.add(m); return m;
  };
  switch (dish) {
    case 'burger':
      g.add(plate);
      add(new THREE.CylinderGeometry(0.06, 0.065, 0.03, 16), 0xc98a3d, 0.035);
      add(new THREE.CylinderGeometry(0.066, 0.066, 0.018, 16), 0x5a3320, 0.058);
      add(new THREE.CylinderGeometry(0.07, 0.07, 0.006, 16), 0x5fb043, 0.07);
      add(new THREE.SphereGeometry(0.063, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0xd39a4a, 0.073);
      for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(0.012, 0.012, 0.07), 0xf2c14e, 0.03, 0.09 + (i % 2) * 0.02, -0.03 + i * 0.012);
      break;
    case 'poutine':
      g.add(plate);
      for (let i = 0; i < 14; i++) add(new THREE.BoxGeometry(0.014, 0.014, 0.08), 0xe7b958, 0.03 + (i % 3) * 0.012, Math.sin(i * 2.1) * 0.05, Math.cos(i * 1.7) * 0.05).rotation.y = i;
      add(new THREE.SphereGeometry(0.06, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x6b3a1f, 0.04).scale.y = 0.35;
      for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.012, 6, 4), 0xf3ecd8, 0.065, Math.sin(i) * 0.03, Math.cos(i * 2) * 0.03);
      break;
    case 'pizza': {
      g.add(plate);
      const w = new THREE.CylinderGeometry(0.13, 0.13, 0.012, 3, 1, false, 0, Math.PI / 3);
      add(w, 0xe3a64a, 0.03);
      const top = add(new THREE.CylinderGeometry(0.12, 0.12, 0.005, 3, 1, false, 0, Math.PI / 3), 0xc2402a, 0.038);
      void top;
      for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.012, 0.012, 0.004, 10), 0x8e1d1d, 0.043, 0.02 + i * 0.02, 0.02 + (i % 2) * 0.02);
      break;
    }
    case 'chili': case 'soup': case 'noodles':
      g.add(plate); bowl();
      add(new THREE.CylinderGeometry(0.093, 0.093, 0.01, 20), dish === 'chili' ? 0x8b2b16 : dish === 'soup' ? 0xe39b2f : 0xc98b3c, 0.075);
      if (dish === 'noodles') for (let i = 0; i < 5; i++) add(new THREE.TorusGeometry(0.03, 0.005, 4, 12), 0xf0d9a0, 0.082, Math.sin(i) * 0.04, Math.cos(i) * 0.04).rotation.x = Math.PI / 2;
      if (dish === 'chili') add(new THREE.SphereGeometry(0.02, 8, 6), 0xf5f0e6, 0.082, 0.02, 0);
      break;
    case 'waffle':
      g.add(plate);
      add(new THREE.BoxGeometry(0.16, 0.025, 0.16), 0xd59a45, 0.035);
      for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.014, 8, 6), i % 2 ? 0x4b2d6b : 0xc0283a, 0.055, -0.04 + i * 0.016, (i % 3) * 0.02 - 0.02);
      break;
    case 'cocoa': {
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 20), mat(0xb3452f, 0.4));
      mug.position.y = 0.05; g.add(mug);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 6, 12), mat(0xb3452f, 0.4));
      handle.position.set(0.05, 0.05, 0); g.add(handle);
      add(new THREE.CylinderGeometry(0.042, 0.042, 0.01, 18), 0x5a3220, 0.095);
      for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.014, 0.014, 0.014), 0xffffff, 0.103, Math.sin(i * 1.6) * 0.02, Math.cos(i * 1.6) * 0.02);
      break;
    }
  }
  g.add(food);
  g.userData.food = food;
  return g;
}

/** Soft steam wisps (sprites) for hot food. */
export function steam() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d')!;
  const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30);
  gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.5 }));
    s.scale.setScalar(0.08);
    s.userData.o = i / 4;
    g.add(s);
  }
  g.userData.update = (time: number, strength: number) => {
    for (const s of g.children as THREE.Sprite[]) {
      const k = (time * 0.35 + s.userData.o) % 1;
      s.position.set(Math.sin(time + s.userData.o * 9) * 0.02, 0.08 + k * 0.25, 0);
      s.scale.setScalar(0.06 + k * 0.1);
      s.material.opacity = (1 - k) * 0.45 * strength;
    }
  };
  return g;
}
