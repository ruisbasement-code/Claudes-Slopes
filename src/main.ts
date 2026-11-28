import { Engine, bus, state, settings, saves, input } from './core';
import type { GameContext } from './core';
import { World } from './world';
import { install as installPlayer } from './player';
import { install as installResort } from './resort';
import { install as installUI } from './ui';

const engine = new Engine(document.getElementById('game')!);
const world = new World(engine);

const ctx: GameContext = {
  engine, world, bus, state, settings, saves, input,
  uiRoot: document.getElementById('ui-root')!,
};

// Expose for debugging in the console.
(window as any).game = ctx;

installPlayer(ctx);
installResort(ctx);
installUI(ctx);
engine.start();
