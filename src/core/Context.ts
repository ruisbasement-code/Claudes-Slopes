import type { Engine } from './Engine';
import type { WorldAPI } from '../world/WorldAPI';
import type { bus } from './EventBus';
import type { state } from './GameState';
import type { settings } from './Settings';
import type { saves } from './SaveService';
import type { input } from './Input';

/** Passed to every module's install(ctx). */
export interface GameContext {
  engine: Engine;
  world: WorldAPI;
  bus: typeof bus;
  state: typeof state;
  settings: typeof settings;
  saves: typeof saves;
  input: typeof input;
  /** DOM root for UI overlays (#ui-root). */
  uiRoot: HTMLElement;
}
