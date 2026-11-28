import type { GameContext } from '../core/Context';
import { installDebugFlyCam } from '../core/DebugFlyCam';

/**
 * PLAYER MODULE (owned by the player/character thread).
 * Replace this stub: characters, ski/snowboard/walk physics, tricks, ragdoll,
 * first/third person camera, checkpoints (saves.setCheckpoint), safe spots.
 * Until then, a free-fly camera lets you look around.
 */
export function install(ctx: GameContext): void {
  installDebugFlyCam(ctx);
}
