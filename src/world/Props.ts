import type { Engine } from '../core/Engine';
import type { World } from './World';

/** Trees and rocks (instanced) + their colliders. Scaffold stub. */
export class Props {
  constructor(private engine: Engine, private world: World) {}
  async build(onProgress: (p: number) => void) { onProgress(1); }
  update(_dt: number) {}
}
