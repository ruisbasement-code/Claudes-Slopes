import { h, row, segmented, slider, toggle } from '../dom';
import { ICONS } from '../art';
import { panel } from './Panel';
import { ACTION_GROUPS, ACTION_LABELS, GRAPHICS_PRESETS, keyLabel, type Quality } from '../settings';
import { DEFAULT_KEYS, type settings as SettingsStore } from '../../core/Settings';

type Tab = 'graphics' | 'controls' | 'audio' | 'interface';
type Store = typeof SettingsStore;

export class SettingsScreen {
  el: HTMLElement;
  private content: HTMLElement;
  private nav: HTMLElement;
  private tab: Tab = 'graphics';
  private listening: { action: string; btn: HTMLElement } | null = null;

  constructor(private settings: Store, private onBack: () => void) {
    this.content = h('div.cs-content');
    this.nav = h('nav.cs-nav');
    const tabs: { id: Tab; label: string; icon: string }[] = [
      { id: 'graphics', label: 'Graphics', icon: ICONS.monitor },
      { id: 'controls', label: 'Controls', icon: ICONS.keyboard },
      { id: 'audio', label: 'Audio', icon: ICONS.speaker },
      { id: 'interface', label: 'Interface', icon: ICONS.sliders },
    ];
    for (const t of tabs) {
      this.nav.append(h('button', { type: 'button', 'data-tab': t.id, onclick: () => this.show(t.id) },
        h('span.cs-nav-thumb', { html: t.icon }), t.label));
    }
    this.el = panel('Settings', () => this.close(), h('div.cs-panel-body', null, this.nav, this.content));
    this.show('graphics');
    window.addEventListener('keydown', this.onKey, true);
  }

  private close() { this.stopListening(); this.onBack(); }
  dispose() { window.removeEventListener('keydown', this.onKey, true); }

  private show(tab: Tab) {
    this.stopListening();
    this.tab = tab;
    this.nav.querySelectorAll<HTMLElement>('button').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tab));
    const page = h('div.cs-page');
    if (tab === 'graphics') this.graphics(page);
    if (tab === 'controls') this.controls(page);
    if (tab === 'audio') this.audio(page);
    if (tab === 'interface') this.iface(page);
    this.content.replaceChildren(page);
    this.content.scrollTop = 0;
  }

  private graphics(page: HTMLElement) {
    const s = this.settings;
    const g = s.graphics;
    page.append(
      h('div.cs-group-title', null, 'Quality'),
      row('Preset', segmented(['low', 'medium', 'high', 'ultra'] as const, g.quality, (q: Quality) => {
        s.set('graphics.quality', q);
        for (const [k, v] of Object.entries(GRAPHICS_PRESETS[q])) s.set(`graphics.${k}`, v);
        // Rebuild so every control reflects the preset.
        setTimeout(() => this.show('graphics'), 180);
      }), 'Sets everything below in one go'),
      row('Render scale', slider(g.resolutionScale, { min: 0.5, max: 1, step: 0.05, format: (v) => Math.round(v * 100) + '%' },
        (v) => s.set('graphics.resolutionScale', v)), 'Lower for a smoother frame rate'),
      row('View distance', slider(g.viewDistance, { min: 0.5, max: 2, step: 0.05, format: (v) => v.toFixed(2) + '×' },
        (v) => s.set('graphics.viewDistance', v))),
      row('Trees & vegetation', slider(g.vegetationDensity, { min: 0, max: 1.5, step: 0.05 },
        (v) => s.set('graphics.vegetationDensity', v))),
      h('div.cs-group-title', null, 'Effects'),
      row('Shadows', toggle(g.shadows, (v) => s.set('graphics.shadows', v))),
      row('Post-processing', toggle(g.postFX, (v) => s.set('graphics.postFX', v)), 'Bloom, color grading, impact effects'),
      h('div.cs-group-title', null, 'Camera'),
      row('Field of view', slider(g.fov, { min: 55, max: 100, step: 1, format: (v) => v + '°' }, (v) => s.set('graphics.fov', v))),
    );
  }

  private controls(page: HTMLElement) {
    const s = this.settings;
    const c = s.controls;
    page.append(
      h('div.cs-group-title', null, 'Mouse'),
      row('Look sensitivity', slider(c.mouseSensitivity, { min: 0.1, max: 3, step: 0.05, format: (v) => v.toFixed(2) + '×' },
        (v) => s.set('controls.mouseSensitivity', v))),
      row('Invert vertical look', toggle(c.invertY, (v) => s.set('controls.invertY', v))),
    );
    const known = new Set(ACTION_GROUPS.flatMap((g) => g.actions));
    const extra = Object.keys(DEFAULT_KEYS).filter((a) => !known.has(a));
    const groups = extra.length ? [...ACTION_GROUPS, { title: 'Other', actions: extra }] : ACTION_GROUPS;
    for (const group of groups) {
      page.append(h('div.cs-group-title', null, group.title));
      for (const a of group.actions) {
        const btn = h('button.cs-key', { type: 'button', 'data-action': a }, keyLabel(c.keys[a]));
        btn.addEventListener('click', () => this.listen(a, btn));
        page.append(row(ACTION_LABELS[a] ?? a, btn));
      }
    }
    const fixed = (label: string, keys: string) => row(label, h('span.cs-key', { style: { opacity: '.75' } }, keys));
    page.append(
      h('div.cs-group-title', null, 'Tricks (in the air)'),
      fixed('Backflip', keyLabel(c.keys.back)),
      fixed('Frontflip', keyLabel(c.keys.forward)),
      fixed('Spin', `${keyLabel(c.keys.left)} / ${keyLabel(c.keys.right)}`),
      fixed('Grab', keyLabel(c.keys.crouch)),
      h('div.cs-group-title', null, 'Other'),
      fixed('Switch skis / snowboard (when stopped)', 'B'),
      fixed('Run (on foot)', keyLabel(c.keys.crouch)),
      h('div.cs-actions', null,
        h('button.cs-btn', { type: 'button', onclick: () => { s.set('controls.keys', { ...DEFAULT_KEYS }); this.show('controls'); } }, 'Reset keys')));
    this.markConflicts();
  }

  private listen(action: string, btn: HTMLElement) {
    this.stopListening();
    this.listening = { action, btn };
    btn.classList.add('is-listening');
    btn.textContent = 'Press a key';
  }

  private stopListening() {
    if (!this.listening) return;
    const { action, btn } = this.listening;
    btn.classList.remove('is-listening');
    btn.textContent = keyLabel(this.settings.controls.keys[action]);
    this.listening = null;
  }

  private bind(action: string, code: string) {
    const keys = { ...this.settings.controls.keys };
    // Swap with whatever used this key, so no action is silently left unbound.
    const clash = Object.keys(keys).find((k) => k !== action && keys[k] === code);
    if (clash) keys[clash] = keys[action];
    keys[action] = code;
    this.listening = null;
    this.settings.set('controls.keys', keys);
    this.content.querySelectorAll<HTMLElement>('.cs-key').forEach((el) => {
      el.classList.remove('is-listening');
      el.textContent = keyLabel(keys[el.dataset.action!]);
    });
    this.markConflicts();
  }

  private markConflicts() {
    const keys = this.settings.controls.keys;
    const counts: Record<string, number> = {};
    Object.values(keys).forEach((code) => (counts[code] = (counts[code] ?? 0) + 1));
    this.content.querySelectorAll<HTMLElement>('.cs-key').forEach((el) => {
      el.classList.toggle('is-conflict', counts[keys[el.dataset.action!]] > 1);
    });
  }

  private onKey = (e: KeyboardEvent) => {
    if (!this.el.isConnected) return;
    if (!this.listening) {
      if (e.code === 'Escape') { e.stopPropagation(); this.close(); }
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (e.code === 'Escape' && this.listening.action !== 'pause') { this.stopListening(); return; }
    this.bind(this.listening.action, e.code);
  };

  private audio(page: HTMLElement) {
    const s = this.settings;
    const a = s.data.audio as Record<string, number>;
    const vol = (k: string, label: string) => row(label, slider(a[k] ?? 0.8, { min: 0, max: 1 }, (v) => s.set(`audio.${k}`, v)));
    page.append(
      h('div.cs-group-title', null, 'Volume'),
      vol('master', 'Master'),
      vol('music', 'Music'),
      vol('sfx', 'Effects'),
      vol('ambience', 'Wind & ambience'),
    );
  }

  /** UI-only preferences, stored under settings.data.ui (created on first write). */
  private iface(page: HTMLElement) {
    const s = this.settings;
    const ui = ((s.data as any).ui ?? {}) as { units?: string; hudVisible?: boolean; showFps?: boolean };
    page.append(
      h('div.cs-group-title', null, 'HUD'),
      row('Units', segmented([{ value: 'metric', label: 'km/h · m' }, { value: 'imperial', label: 'mph · ft' }], ui.units ?? 'metric', (v) => s.set('ui.units', v))),
      row('Show HUD', toggle(ui.hudVisible !== false, (v) => s.set('ui.hudVisible', v))),
      row('Show FPS', toggle(!!ui.showFps, (v) => s.set('ui.showFps', v))),
      h('div.cs-actions', null,
        h('button.cs-btn', { type: 'button', onclick: () => { s.reset('graphics'); s.reset('controls'); s.reset('audio'); s.set('ui', {}); this.show(this.tab); } }, 'Reset all settings')),
    );
  }
}
