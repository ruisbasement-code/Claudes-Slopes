import * as THREE from 'three';
import type { Engine } from '../core/Engine';
import type { World } from './World';

/** Terrain mesh builder. (Scaffold version: one mesh. Replaced by chunked LOD.) */
export class TerrainRenderer {
  constructor(private engine: Engine, private world: World) {}

  async build(onProgress: (p: number) => void) {
    const t = this.world.terrain;
    const seg = 384;
    const geo = new THREE.PlaneGeometry(t.size, t.size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setY(i, t.heightAt(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.85 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    this.world.groups.terrain.add(mesh);
    onProgress(1);
  }

  update(_dt: number) {}
}
