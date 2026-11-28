import { Vector3 } from 'three';
import { bus } from './EventBus';
import type { GameMode, PlayerAnchor, PlayerState } from './types';

/**
 * Single mutable game-state object. Readers poll it each frame (HUD, renderer);
 * writers are the owning module only:
 *  - mode: anyone via setMode()
 *  - player: src/player
 *  - locationId: src/world
 */
class GameStateImpl {
  mode: GameMode = 'boot';
  locationId = '';
  /** Seconds since boot, advanced by the engine. */
  time = 0;
  /** Time of day 0..24 (hours). Lighting reads this. */
  timeOfDay = 11;
  player: PlayerState = {
    position: new Vector3(),
    velocity: new Vector3(),
    heading: 0,
    speedKmh: 0,
    grounded: true,
    mode: 'ski',
    equipment: 'ski',
    cameraMode: 'third',
    impact: 0,
    altitude: 0,
  };

  /** Non-null while src/resort holds the player (lift ride, lodge). See PlayerAnchor. */
  anchor: PlayerAnchor | null = null;

  setMode(to: GameMode) {
    const from = this.mode;
    if (from === to) return;
    this.mode = to;
    bus.emit('mode:changed', { from, to });
  }
}

export const state = new GameStateImpl();
export type GameState = GameStateImpl;
