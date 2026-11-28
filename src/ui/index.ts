import './ui.css';
import * as THREE from 'three';
import type { GameContext } from '../core/Context';
import type { CheckpointData, GameMode } from '../core/types';
import { h, nextFrame, wait } from './dom';
import { TILE_ART } from './art';
import { HUD } from './HUD';
import { LoadingScreen, LOGO_MARK } from './screens/LoadingScreen';
import { buildTileMenu } from './screens/MainMenu';
import { SettingsScreen } from './screens/SettingsScreen';
import { CustomizeScreen } from './screens/CustomizeScreen';
import { MapScreen } from './screens/MapScreen';

/**
 * UI MODULE. Boot flow:
 *   loading screen (loads last location behind it) -> press any key -> main menu
 *   -> Play / Locations -> playing. Esc = pause menu, M = map.
 *
 * Other modules can:
 *   - emit 'ui:toast' { text } for a toast
 *   - emit 'ui:open' { panel: 'map'|'pause'|'settings'|'customize' } to open a screen
 *   - call registerCharacterPreview(fn) to render a live 3D model in the Customize screen
 */

type PreviewFactory = (container: HTMLElement) => (() => void) | void;
let previewFactory: PreviewFactory | null = null;
/** Player module: mount a live character preview into the Customize screen. Return a dispose fn. */
export function registerCharacterPreview(fn: PreviewFactory) { previewFactory = fn; }

const RIDE_MODES: GameMode[] = ['playing', 'lift', 'lodge'];
const LAST_LOC_KEY = 'claudes-slopes.lastLocation';

interface Screen { el: HTMLElement; dispose?(): void; }

class UIController {
  root: HTMLElement;
  private screens: HTMLElement;
  private stack: { screen: Screen; mode: GameMode }[] = [];
  private hud: HUD;
  private fade: HTMLElement;
  private fadeLabel: HTMLElement;
  private busy = false;
  /** Mode to restore when the last overlay closes. */
  private baseMode: GameMode = 'menu';
  private menuOrbit = 0;

  constructor(private ctx: GameContext) {
    this.root = h('div.cs-ui');
    this.screens = h('div.cs-layer');
    this.hud = new HUD(ctx);
    this.fadeLabel = h('p');
    this.fade = h('div.cs-fade', null, this.fadeLabel);
    this.root.append(this.hud.el, this.screens, this.hud.toastLayer, this.fade);
    ctx.uiRoot.append(this.root);

    ctx.engine.addSystem({ name: 'ui', order: 950, update: (dt) => this.update(dt) });
    ctx.bus.on('ui:open', (e) => {
      if (e.panel === 'map') this.openMap();
      else if (e.panel === 'pause') this.openPause();
      else if (e.panel === 'settings') this.push(this.settingsScreen(), this.modeForOverlay());
      else if (e.panel === 'customize') this.push(this.customizeScreen(), this.modeForOverlay());
    });
    ctx.bus.on('mode:changed', () => this.syncHud());
    ctx.bus.on('settings:changed', (e) => {
      if (e.path.startsWith('graphics.resolutionScale') || e.path.startsWith('graphics.fov')) ctx.engine.resize();
      if (e.path.startsWith('ui.')) this.syncHud();
    });
    // Losing pointer lock mid-run (browser Esc) opens the pause menu.
    document.addEventListener('pointerlockchange', () => {
      if (!document.pointerLockElement && ctx.state.mode === 'playing' && !this.busy) this.openPause();
    });
    window.addEventListener('keydown', this.onKey);
  }

  /* ------------------------- Boot ------------------------- */

  async boot() {
    const { world, state } = this.ctx;
    const loading = new LoadingScreen();
    await this.show(loading, 'loading');
    const params = new URLSearchParams(location.search);
    const requested = params.get('loc');
    let id = requested ?? localStorage.getItem(LAST_LOC_KEY) ?? 'whistler';
    if (!world.locations.some((l) => l.id === id)) id = 'whistler';
    try {
      await world.loadLocation(id, (p) => loading.setProgress(p, `Loading ${nameOf(this.ctx, id)}`));
    } catch (e) {
      console.error('[ui] initial location failed', e);
    }
    loading.setProgress(1, 'Ready');
    await wait(350);
    if (requested) {
      // Dev shortcut: ?loc=<id> drops straight in.
      await this.closeAll();
      this.startPlaying();
      return;
    }
    await loading.waitForStart();
    loading.dispose();
    state.setMode('menu');
    await this.replaceAll(this.mainMenu(), 'menu');
  }

  /* ------------------------- Screens ------------------------- */

  private mainMenu(): Screen {
    const { world, state } = this.ctx;
    const here = world.locations.find((l) => l.id === state.locationId);
    const el = buildTileMenu({
      title: "Claude's Slopes",
      subtitle: 'Free-roam mountain',
      footer: here ? `${here.name} · ${here.region}` : '',
      tiles: [
        { id: 'play', big: true, title: 'Drop in', sub: here ? `Ride ${here.name}` : 'Start riding', art: TILE_ART.play, onClick: () => this.play() },
        { id: 'locations', title: 'Locations', sub: 'Whistler Blackcomb', art: TILE_ART.map, onClick: () => this.push(this.mapScreen('world'), 'menu') },
        { id: 'customize', title: 'Customize', sub: 'Gear, colors and your setup', art: TILE_ART.customize, onClick: () => this.push(this.customizeScreen(), 'menu') },
        { id: 'settings', title: 'Settings', sub: 'Graphics, controls, audio', art: TILE_ART.settings, onClick: () => this.push(this.settingsScreen(), 'menu') },
      ],
    });
    // Locations tile spans the two small columns on the top row.
    (el.querySelector('[data-id="locations"]') as HTMLElement).style.gridColumn = 'span 2';
    // Let the live mountain show through when one is loaded.
    if (state.locationId) el.querySelector('.cs-backdrop')!.classList.remove('is-solid');
    if (state.locationId) (el.querySelector('.cs-backdrop') as HTMLElement).style.cssText =
      'background:linear-gradient(180deg,rgba(6,10,18,.55),rgba(6,10,18,.15) 40%,rgba(6,10,18,.8));backdrop-filter:none';
    return { el };
  }

  private pauseMenu(): Screen {
    const { world } = this.ctx;
    const el = buildTileMenu({
      title: 'Paused',
      subtitle: world.location?.name ?? '',
      pause: true,
      tiles: [
        { id: 'resume', big: true, title: 'Resume', sub: 'Back to the mountain', art: TILE_ART.resume, onClick: () => this.resume() },
        { id: 'map', title: 'Map', sub: 'Fast travel & checkpoints', art: TILE_ART.map, onClick: () => this.push(this.mapScreen('local'), 'map') },
        { id: 'customize', title: 'Customize', sub: 'Change your gear', art: TILE_ART.customize, onClick: () => this.push(this.customizeScreen(), 'paused') },
        { id: 'settings', title: 'Settings', sub: 'Graphics, controls, audio', art: TILE_ART.settings, onClick: () => this.push(this.settingsScreen(), 'paused') },
        { id: 'quit', title: 'Main menu', sub: 'Leave this run', art: TILE_ART.quit, onClick: () => this.quitToMenu() },
      ],
    });
    return { el };
  }

  private settingsScreen(): Screen {
    const s = new SettingsScreen(this.ctx.settings, () => this.pop());
    return s;
  }

  private customizeScreen(): Screen {
    return new CustomizeScreen(this.ctx.settings, () => this.pop(), previewFactory);
  }

  private mapScreen(view: 'local' | 'world'): Screen {
    return new MapScreen(this.ctx, {
      close: () => this.pop(),
      toSpawn: (id) => this.travel(this.ctx.state.locationId, id),
      toCheckpoint: (cp) => this.toCheckpoint(cp),
      toLocation: (loc, spawn) => this.travel(loc, spawn),
      toPoint: (x, z, heading, label) => this.toPoint(x, z, heading, label),
    }, view);
  }

  /* ------------------------- Actions ------------------------- */

  private openPause() {
    if (!RIDE_MODES.includes(this.ctx.state.mode)) return;
    this.baseMode = this.ctx.state.mode;
    document.exitPointerLock?.();
    this.push(this.pauseMenu(), 'paused');
  }

  private openMap() {
    const m = this.ctx.state.mode;
    if (!RIDE_MODES.includes(m) && m !== 'paused') return;
    if (m !== 'paused') this.baseMode = m;
    document.exitPointerLock?.();
    this.push(this.mapScreen('local'), 'map');
  }

  private modeForOverlay(): GameMode {
    const m = this.ctx.state.mode;
    return m === 'menu' ? 'menu' : 'paused';
  }

  private async play() {
    if (!this.ctx.state.locationId) return this.push(this.mapScreen('world'), 'menu');
    await this.closeAll();
    this.startPlaying();
  }

  private startPlaying() {
    localStorage.setItem(LAST_LOC_KEY, this.ctx.state.locationId);
    this.baseMode = 'playing';
    this.ctx.state.setMode('playing');
    this.ctx.bus.emit('ui:toast', { text: `${this.ctx.world.location.name}`, ms: 2400 });
  }

  private async resume() {
    await this.closeAll();
    this.ctx.state.setMode(this.resumeMode());
  }

  private async quitToMenu() {
    await this.fadeTo(true, '');
    await this.closeAll(true);
    this.ctx.state.setMode('menu');
    await this.replaceAll(this.mainMenu(), 'menu', true);
    await this.fadeTo(false);
  }

  private async travel(locationId: string, spawnId?: string) {
    if (this.busy) return;
    this.busy = true;
    const { world, bus } = this.ctx;
    try {
      if (locationId !== this.ctx.state.locationId) {
        const loading = new LoadingScreen();
        await this.closeAll();
        await this.show(loading, 'loading');
        await world.loadLocation(locationId, (p) => loading.setProgress(p, `Travelling to ${nameOf(this.ctx, locationId)}`));
        loading.setProgress(1, 'Ready');
        if (spawnId) {
          const s = world.spawnPosition(spawnId);
          bus.emit('player:teleport', { x: s.x, y: s.y, z: s.z, heading: s.heading });
        }
        await wait(300);
        await this.closeAll();
        loading.dispose();
        this.startPlaying();
      } else {
        const sp = world.location.spawns.find((s) => s.id === spawnId);
        await this.fadeTo(true, sp ? sp.name : '');
        await this.closeAll(true);
        const s = world.spawnPosition(spawnId);
        bus.emit('player:teleport', { x: s.x, y: s.y, z: s.z, heading: s.heading });
        this.baseMode = 'playing';
        this.ctx.state.setMode('playing');
        await wait(250);
        await this.fadeTo(false);
      }
    } catch (e) {
      console.error('[ui] travel failed', e);
      bus.emit('ui:toast', { text: 'Could not load that location' });
    } finally {
      this.busy = false;
    }
  }

  /** Map "drop in" for runs and lifts: teleport to a spot on the active location. */
  private async toPoint(x: number, z: number, heading: number, label: string) {
    if (this.busy) return;
    this.busy = true;
    const { bus, world } = this.ctx;
    await this.fadeTo(true, label);
    await this.closeAll(true);
    // Never drop the rider onto a cliff, into trees or inside a lift station.
    const safe = world.safeSpot(x, z);
    if (Math.hypot(safe.x - x, safe.z - z) > 1) heading = world.downhillHeading(safe.x, safe.z);
    ({ x, z } = safe);
    bus.emit('player:teleport', { x, y: world.terrain.heightAt(x, z), z, heading });
    this.baseMode = 'playing';
    this.ctx.state.setMode('playing');
    await wait(250);
    await this.fadeTo(false);
    this.busy = false;
  }

  private async toCheckpoint(cp: CheckpointData) {
    if (this.busy) return;
    this.busy = true;
    await this.fadeTo(true, 'Checkpoint');
    await this.closeAll(true);
    this.ctx.bus.emit('checkpoint:teleport', cp);
    this.ctx.state.setMode('playing');
    await wait(250);
    await this.fadeTo(false);
    this.busy = false;
  }

  /* ------------------------- Stack & transitions ------------------------- */

  private async show(screen: Screen, mode: GameMode, instant = false) {
    this.stack.push({ screen, mode });
    this.screens.append(screen.el);
    if (mode !== 'loading') this.ctx.state.setMode(mode);
    if (instant) screen.el.classList.add('is-in');
    else { await nextFrame(); screen.el.classList.add('is-in'); }
    this.syncHud();
  }

  private async hide(screen: Screen, instant = false) {
    const el = screen.el;
    el.classList.remove('is-in');
    if (!instant) { el.classList.add('is-out'); await wait(260); }
    el.remove();
    screen.dispose?.();
  }

  private async push(screen: Screen, mode: GameMode) {
    if (this.busy) return;
    const top = this.stack[this.stack.length - 1];
    // Slide the previous screen away rather than stacking blur on blur.
    if (top) { top.screen.el.classList.remove('is-in'); top.screen.el.classList.add('is-out'); }
    await this.show(screen, mode);
    if (top) top.screen.el.style.visibility = 'hidden';
  }

  private async pop() {
    if (this.busy) return;
    const top = this.stack.pop();
    if (!top) return;
    const prev = this.stack[this.stack.length - 1];
    const hiding = this.hide(top.screen);
    if (prev) {
      prev.screen.el.style.visibility = '';
      prev.screen.el.classList.remove('is-out');
      await nextFrame();
      prev.screen.el.classList.add('is-in');
      this.ctx.state.setMode(prev.mode);
    } else {
      this.ctx.state.setMode(this.resumeMode());
    }
    await hiding;
    this.syncHud();
  }

  private async closeAll(instant = false) {
    const all = this.stack.splice(0);
    await Promise.all(all.map((s) => this.hide(s.screen, instant)));
    this.syncHud();
  }

  private async replaceAll(screen: Screen, mode: GameMode, instant = false) {
    await this.closeAll(instant);
    await this.show(screen, mode);
  }

  private async fadeTo(on: boolean, label = '') {
    this.fadeLabel.textContent = label;
    this.fade.classList.toggle('is-on', on);
    await wait(on ? 600 : 400);
  }

  /** Mode to return to after closing overlays: lift / lodge keep the rider anchored. */
  private resumeMode(): GameMode {
    return this.baseMode === 'lift' || this.baseMode === 'lodge' ? this.baseMode : 'playing';
  }

  private syncHud() {
    const m = this.ctx.state.mode;
    // Resort draws a ride bar at top centre during lifts; drop toasts below it.
    this.root.classList.toggle('is-lift', m === 'lift');
    const ui = (this.ctx.settings.data as any).ui ?? {};
    this.hud.setVisible(ui.hudVisible !== false && (m === 'playing' || m === 'lift') && this.stack.length === 0);
  }

  /* ------------------------- Per frame ------------------------- */

  private onKey = (e: KeyboardEvent) => {
    const keys = this.ctx.settings.controls.keys;
    const m = this.ctx.state.mode;
    if (this.busy || m === 'loading' || m === 'boot') return;
    if (e.code === keys.pause || e.code === 'Escape') {
      // Screens with their own Esc handling (settings) stop propagation in capture phase.
      if (this.stack.length) {
        if (m !== 'menu' || this.stack.length > 1) { e.preventDefault(); this.pop(); }
      } else if (RIDE_MODES.includes(m)) {
        e.preventDefault();
        this.openPause();
      }
    } else if (e.code === keys.map) {
      const top = this.stack[this.stack.length - 1];
      if (top?.screen instanceof MapScreen && m === 'map') { e.preventDefault(); this.pop(); }
      else if (!this.stack.length) { e.preventDefault(); this.openMap(); }
    }
  };

  private update(dt: number) {
    this.hud.update(dt);
    // Slow cinematic orbit behind the main menu. Only in 'menu' mode; the player
    // module owns the camera in every other mode.
    const { state, engine, world } = this.ctx;
    if (state.mode === 'menu' && state.locationId) {
      this.menuOrbit += dt * 0.025;
      const loc = world.location;
      const peak = loc.spawns.find((s) => s.kind === 'peak') ?? loc.spawns[0];
      const cx = peak?.x ?? 0, cz = peak?.z ?? 0;
      const r = Math.min(loc.size * 0.28, 3200);
      const x = cx + Math.cos(this.menuOrbit) * r, z = cz + Math.sin(this.menuOrbit) * r;
      const ground = world.terrain.heightAt(x, z);
      const top = world.terrain.heightAt(cx, cz);
      const cam = engine.camera;
      cam.position.set(x, Math.max(ground + 250, top + 120), z);
      cam.lookAt(new THREE.Vector3(cx, top - 150, cz));
    }
  }
}

function nameOf(ctx: GameContext, id: string) {
  return ctx.world.locations.find((l) => l.id === id)?.name ?? id;
}

export function install(ctx: GameContext): void {
  const ui = new UIController(ctx);
  (window as any).ui = ui;
  ui.boot();
}

export { LOGO_MARK };
