import { h } from './dom';
import { ICONS } from './art';
import { DIFFICULTY_INFO, DIFFICULTY_NAMES } from './difficulty';
import { keyLabel } from './settings';
import type { GameContext } from '../core/Context';

const ARC = 270; // degrees of the speedo sweep
const R = 56;
const CIRC = 2 * Math.PI * R;
const ARC_LEN = (CIRC * ARC) / 360;

/** In-game HUD: speedometer, run/difficulty badge, mode chips, toasts, trick popups. */
export class HUD {
  el: HTMLElement;
  private speedNum: HTMLElement;
  private speedUnit: HTMLElement;
  private arc: SVGPathElement;
  private run: HTMLElement;
  private runName: HTMLElement;
  private runSub: HTMLElement;
  private runIcon: HTMLElement;
  private chips: HTMLElement;
  private alt: HTMLElement;
  private charge: HTMLElement;
  private chargeFill: HTMLElement;
  private crosshair: HTMLElement;
  private prompt: HTMLElement;
  private toasts: HTMLElement;
  private trick: HTMLElement;
  private fps: HTMLElement;
  private shownSpeed = 0;
  private lastDiff = '';
  private lastRun = '';
  private lastChips = '';
  private visible = false;
  private zoneTimer = 0;

  constructor(private ctx: GameContext) {
    this.speedNum = h('b', null, '0');
    this.speedUnit = h('span', null, 'km/h');
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 132 132');
    // Arc from 135° to 405° (bottom-left round to bottom-right).
    const a0 = (135 * Math.PI) / 180, a1 = ((135 + ARC) * Math.PI) / 180;
    const p = (a: number) => `${66 + R * Math.cos(a)} ${66 + R * Math.sin(a)}`;
    const d = `M ${p(a0)} A ${R} ${R} 0 1 1 ${p(a1)}`;
    sv.innerHTML = `
      <defs><linearGradient id="csSpeedGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7fb7ff"/><stop offset=".7" stop-color="#ffffff"/><stop offset="1" stop-color="#ffb36b"/></linearGradient></defs>
      <path class="arc-bg" d="${d}" fill="none" stroke-width="5" stroke-linecap="round"/>
      <path class="arc-fg" d="${d}" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${ARC_LEN} ${CIRC}" stroke-dashoffset="${ARC_LEN}"/>`;
    this.arc = sv.querySelector('.arc-fg')!;
    const speedo = h('div.cs-speedo', null, h('div.cs-speedo-read', null, this.speedNum, this.speedUnit));
    speedo.prepend(sv);

    this.runIcon = h('div.cs-diff');
    this.runName = h('div.cs-run-name');
    this.runSub = h('div.cs-run-sub');
    this.run = h('div.cs-run.is-empty', null, this.runIcon, h('div', null, this.runName, this.runSub));
    this.chips = h('div.cs-chips');
    this.alt = h('div.cs-alt');
    this.chargeFill = h('i');
    this.charge = h('div.cs-charge', null, this.chargeFill);
    this.crosshair = h('div.cs-crosshair');
    this.prompt = h('div.cs-prompt');
    this.toasts = h('div.cs-toasts');
    this.trick = h('div.cs-trick');
    this.fps = h('div.cs-fps');
    this.el = h('div.cs-hud.is-hidden', null, this.run, this.chips, this.alt, speedo, this.charge, this.crosshair, this.prompt, this.trick, this.fps);

    const { bus } = ctx;
    bus.on('ui:toast', (e) => this.toast(e.text, e.ms));
    bus.on('checkpoint:set', () => this.toast('Checkpoint set', 1800, ICONS.flag));
    bus.on('checkpoint:teleport', () => this.toast('Back at checkpoint', 1600, ICONS.reset));
    bus.on('player:reset', () => this.toast('Back to last safe spot', 1600, ICONS.reset));
    bus.on('player:trick', (e) => this.showTrick(e.name, e.score));
    bus.on('zone:entered', () => { this.zoneTimer = 0; });
    bus.on('lift:board', () => this.showPrompt(`<span class="cs-kbd">${keyLabel(ctx.settings.controls.keys.skip)}</span> Hold to time-lapse the ride`, 5000));
  }

  /** Toasts live outside the HUD so they also show over menus. */
  get toastLayer() { return this.toasts; }

  setVisible(v: boolean) {
    this.visible = v;
    this.el.classList.toggle('is-hidden', !v);
  }

  toast(text: string, ms = 2200, icon = '') {
    const t = h('div.cs-toast', { html: icon }, text);
    this.toasts.append(t);
    while (this.toasts.childElementCount > 3) this.toasts.firstElementChild!.remove();
    setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 380); }, ms);
  }

  showPrompt(html: string, ms = 3000) {
    this.prompt.innerHTML = html;
    this.prompt.classList.add('is-on');
    clearTimeout((this.prompt as any)._t);
    (this.prompt as any)._t = setTimeout(() => this.prompt.classList.remove('is-on'), ms);
  }

  private showTrick(name: string, score: number) {
    this.trick.innerHTML = '';
    this.trick.append(name, h('small', null, score ? `+${Math.round(score)}` : ''));
    this.trick.classList.remove('is-pop');
    void this.trick.offsetWidth;
    this.trick.classList.add('is-pop');
  }

  update(dt: number) {
    if (!this.visible) return;
    const { state, world, settings, input, engine } = this.ctx;
    const pl = state.player;
    const imperial = (settings.data as any).ui?.units === 'imperial';

    // Speed: smooth the readout so it doesn't jitter.
    const k = 1 - Math.exp(-dt * 10);
    this.shownSpeed += (pl.speedKmh - this.shownSpeed) * k;
    const shown = imperial ? this.shownSpeed * 0.621371 : this.shownSpeed;
    this.speedNum.textContent = String(Math.round(shown));
    this.speedUnit.textContent = imperial ? 'mph' : 'km/h';
    const frac = Math.min(1, this.shownSpeed / 120);
    this.arc.setAttribute('stroke-dashoffset', String(ARC_LEN * (1 - frac)));

    // Run / difficulty badge (only when on snow gear, polled at ~5 Hz).
    this.zoneTimer -= dt;
    if (this.zoneTimer <= 0) {
      this.zoneTimer = 0.2;
      const onSnow = pl.mode === 'ski' || pl.mode === 'snowboard' || pl.mode === 'air';
      if (onSnow && state.locationId) {
        const run = world.terrain.runAt(pl.position.x, pl.position.z);
        const diff = run?.difficulty ?? world.terrain.difficultyAt(pl.position.x, pl.position.z);
        const key = run ? diff : diff === 'black' || diff === 'double-black' ? diff : diff;
        const runLabel = run?.name || (run ? DIFFICULTY_NAMES[diff] : 'Off-piste');
        if (key !== this.lastDiff || runLabel !== this.lastRun) {
          this.lastDiff = key; this.lastRun = runLabel;
          this.runIcon.innerHTML = DIFFICULTY_INFO[diff]?.svg ?? '';
          this.runName.textContent = runLabel;
          this.runSub.textContent = run ? DIFFICULTY_NAMES[diff] : `${DIFFICULTY_NAMES[diff]} terrain`;
          this.run.animate([{ opacity: 0.4, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.22,1,.36,1)' });
        }
        this.run.classList.remove('is-empty');
      } else {
        this.run.classList.add('is-empty');
      }
      const alt = imperial ? Math.round(pl.altitude * 3.28084).toLocaleString() + ' ft' : Math.round(pl.altitude).toLocaleString() + ' m';
      this.alt.innerHTML = `<b>${alt}</b>${world.location?.name ?? ''}`;

      const modeIcon = pl.equipment === 'snowboard' ? ICONS.board : ICONS.ski;
      const chipKey = `${pl.mode}|${pl.equipment}|${pl.cameraMode}`;
      if (chipKey !== this.lastChips) {
        this.lastChips = chipKey;
        const modeLabel = pl.mode === 'walk' ? 'On foot' : pl.mode === 'lift' ? 'On lift' : pl.mode === 'lodge' ? 'Lodge' : pl.equipment === 'snowboard' ? 'Board' : 'Ski';
        const icon = pl.mode === 'walk' ? ICONS.boot : pl.mode === 'lift' ? ICONS.lift : modeIcon;
        this.chips.replaceChildren(
          h('div.cs-chip', { html: icon }, modeLabel),
          h('div.cs-chip', { html: ICONS.camera }, pl.cameraMode === 'first' ? '1st' : '3rd'),
        );
      }
      this.fps.textContent = (settings.data as any).ui?.showFps ? `${engine.fps.toFixed(0)} fps` : '';
    }

    // Jump charge bar while space is held on the ground.
    const held = input.heldFor('jump');
    const charging = held > 0.12 && pl.grounded && pl.mode !== 'walk';
    this.charge.classList.toggle('is-on', charging);
    if (charging) this.chargeFill.style.width = Math.min(1, held / 1) * 100 + '%';

    this.crosshair.classList.toggle('is-on', pl.cameraMode === 'first');
  }
}
