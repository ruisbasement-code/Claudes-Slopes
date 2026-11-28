import type { GameContext } from '../core/Context';

/**
 * UI MODULE (owned by the UI thread).
 * Replace this stub: loading screen, main menu, settings, HUD (speed, difficulty),
 * fast-travel map, customization. Must call ctx.world.loadLocation(id) and then
 * ctx.state.setMode('playing') when the player starts.
 * The stub loads ?loc=<id> (default whistler) straight away.
 */
export function install(ctx: GameContext): void {
  const id = new URLSearchParams(location.search).get('loc') ?? 'whistler';
  const label = document.createElement('div');
  label.style.cssText = 'position:fixed;left:16px;bottom:16px;color:#fff;font:14px system-ui;text-shadow:0 1px 3px #000';
  ctx.uiRoot.appendChild(label);
  ctx.bus.on('location:loading', (e) => { label.textContent = `Loading ${e.id} ${(e.progress * 100) | 0}%`; });
  ctx.world.loadLocation(id).then(() => {
    ctx.state.setMode('playing');
    ctx.engine.addSystem({
      name: 'ui-stub-hud', order: 900,
      update() {
        const p = ctx.state.player.position;
        label.textContent = `${ctx.world.location.name} · ${Math.round(p.y)} m · ${ctx.world.terrain.difficultyAt(p.x, p.z)} · ${ctx.engine.fps.toFixed(0)} fps · click to look, WASD/QE fly, Shift fast`;
      },
    });
  });
}
