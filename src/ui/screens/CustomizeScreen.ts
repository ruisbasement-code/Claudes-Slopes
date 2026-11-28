import { h, segmented, slider, toggle } from '../dom';
import { panel } from './Panel';
import type { settings as SettingsStore } from '../../core/Settings';
import {
  CUSTOMIZATION_SCHEMA, CHARACTER_PRESETS, getCharacterConfig, setCharacterConfig, applyPreset, randomCharacter,
  type CharacterConfig, type CustomizationField,
} from '../../player/customization';

type Store = typeof SettingsStore;

/**
 * Character customization, driven by the player module's CUSTOMIZATION_SCHEMA.
 * Writes through setCharacterConfig(), which persists to settings.data.character.
 */
function previewSvg(): string {
  return `
<svg class="cs-preview-fallback" viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="384" rx="70" ry="8" fill="#000" opacity=".3"/>
  <g data-k="gear">
    <rect class="ski-l" x="58" y="366" width="12" height="26" rx="5" fill="var(--gear)" transform="rotate(-4 64 380)"/>
    <rect class="ski-r" x="130" y="366" width="12" height="26" rx="5" fill="var(--gear)" transform="rotate(4 136 380)"/>
    <rect class="board" x="34" y="364" width="132" height="22" rx="11" fill="var(--gear)" style="display:none"/>
  </g>
  <path d="M70 250 L64 368 L88 368 L98 270 L102 270 L112 368 L136 368 L130 250Z" fill="var(--pants)"/>
  <rect x="62" y="356" width="28" height="16" rx="5" fill="#2b2f36"/><rect x="110" y="356" width="28" height="16" rx="5" fill="#2b2f36"/>
  <path d="M62 132 Q100 118 138 132 L146 260 Q100 270 54 260Z" fill="var(--jacket)"/>
  <path d="M100 128 L100 262" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
  <path class="body-b" d="M62 132 Q100 118 138 132 L142 190 Q100 200 58 190Z" fill="#fff" opacity=".0"/>
  <path d="M62 136 L36 232 L50 238 L74 160Z" fill="var(--jacket)"/><path d="M138 136 L164 232 L150 238 L126 160Z" fill="var(--jacket)"/>
  <circle cx="42" cy="240" r="11" fill="var(--glove)"/><circle cx="158" cy="240" r="11" fill="var(--glove)"/>
  <rect x="88" y="104" width="24" height="24" rx="6" fill="var(--skin)"/>
  <ellipse cx="100" cy="82" rx="30" ry="32" fill="var(--skin)"/>
  <path class="hair" d="M72 92 Q66 120 78 128 L78 92Z M128 92 Q134 120 122 128 L122 92Z" fill="var(--hair)"/>
  <path d="M68 80 Q68 42 100 42 Q132 42 132 80 L132 86 L68 86Z" fill="var(--helmet)"/>
  <rect x="68" y="72" width="64" height="22" rx="10" fill="#1b1b22"/>
  <rect x="72" y="75" width="56" height="16" rx="8" fill="var(--goggle)"/>
  <path d="M78 80 Q90 77 102 79" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55" fill="none"/>
  <path d="M90 104 Q100 110 110 104" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/>
</svg>`;
}

export class CustomizeScreen {
  el: HTMLElement;
  private preview: HTMLElement;
  private fallback: HTMLElement;
  private side: HTMLElement;
  private tabs: HTMLElement;
  private group: string;
  private disposePreview: (() => void) | null = null;
  private readonly groups: string[];

  constructor(
    _settings: Store,
    private onBack: () => void,
    previewFactory?: ((container: HTMLElement) => (() => void) | void) | null,
  ) {
    this.groups = [...new Set(CUSTOMIZATION_SCHEMA.map((f) => f.group))];
    this.group = this.groups[0];
    this.preview = h('div.cs-cust-preview');
    this.fallback = h('div', { style: { height: '100%', display: 'grid', placeItems: 'center' }, html: previewSvg() });
    const slot = h('div.cs-preview-slot');
    this.preview.append(this.fallback, slot);
    if (previewFactory) {
      const d = previewFactory(slot);
      this.disposePreview = typeof d === 'function' ? d : null;
      if (slot.childElementCount) this.fallback.style.display = 'none';
    }
    this.preview.append(h('div.cs-preview-hint', null, previewFactory ? 'Drag to rotate' : ''));

    this.tabs = h('div.cs-cust-tabs');
    this.side = h('div.cs-cust-side');
    const right = h('div.cs-cust-right', null, this.tabs, this.side,
      h('div.cs-cust-foot', null,
        h('button.cs-btn', { type: 'button', onclick: () => { randomCharacter(); this.renderGroup(); this.paint(); } }, 'Randomize'),
        h('button.cs-btn.is-primary', { type: 'button', onclick: () => this.onBack() }, 'Done')));

    this.el = panel('Customize rider', () => this.onBack(), h('div.cs-cust', null, this.preview, right));
    this.renderTabs();
    this.renderGroup();
    this.paint();
  }

  private get cfg(): CharacterConfig { return getCharacterConfig(); }

  private set(patch: Partial<CharacterConfig>, rerender = false) {
    setCharacterConfig(patch);
    this.paint();
    if (rerender) this.renderGroup();
  }

  private renderTabs() {
    const all = ['Presets', ...this.groups];
    this.tabs.replaceChildren(segmented(all.map((g) => ({ value: g, label: g })), this.group, (g) => {
      this.group = g;
      this.renderGroup();
    }));
  }

  private renderGroup() {
    const page = h('div.cs-page');
    const cfg = this.cfg;
    if (this.group === 'Presets') {
      const grid = h('div.cs-presets');
      for (const p of CHARACTER_PRESETS) {
        const c = { ...cfg, ...p.config };
        const chip = h('button.cs-preset', { type: 'button', onclick: () => { applyPreset(p.id); this.paint(); } },
          h('span.cs-preset-dots', null,
            ...[c.jacketColor, c.pantsColor, c.headwearColor, c.equipment === 'snowboard' ? c.boardColor : c.skiColor]
              .map((col) => h('i', { style: { background: col } }))),
          h('b', null, p.label),
          h('small', null, c.equipment === 'snowboard' ? 'Snowboard' : 'Skis'));
        grid.append(chip);
      }
      page.append(h('div.cs-group-title', null, 'Ready-made looks'), grid);
    } else {
      for (const f of CUSTOMIZATION_SCHEMA.filter((x) => x.group === this.group)) {
        if (!this.visible(f, cfg)) continue;
        page.append(h('div.cs-row', null, h('div.cs-row-label', null, f.label), this.control(f, cfg)));
      }
    }
    this.side.replaceChildren(page);
  }

  /** Hide fields that don't apply to the current setup. */
  private visible(f: CustomizationField, cfg: CharacterConfig) {
    if (f.id === 'stance' || f.id === 'boardColor') return cfg.equipment === 'snowboard';
    if (f.id === 'skiColor') return cfg.equipment === 'ski';
    if (f.id === 'headwearColor') return cfg.headwear !== 'none';
    return true;
  }

  private control(f: CustomizationField, cfg: CharacterConfig): HTMLElement {
    const val = (cfg as any)[f.id];
    switch (f.type) {
      case 'choice':
        return segmented(f.options.map((o) => ({ value: o.value, label: o.label })), String(val),
          (v) => this.set({ [f.id]: v } as any, f.id === 'equipment' || f.id === 'headwear'));
      case 'color': {
        const sw = h('div.cs-swatches');
        for (const o of f.options) {
          const b = h('button.cs-swatch', { type: 'button', title: o.label, 'aria-label': `${f.label}: ${o.label}`, style: { background: o.value } });
          if (String(val).toLowerCase() === o.value.toLowerCase()) b.classList.add('is-on');
          b.addEventListener('click', () => {
            sw.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on'));
            b.classList.add('is-on');
            this.set({ [f.id]: o.value } as any);
          });
          sw.append(b);
        }
        return sw;
      }
      case 'slider':
        return slider(Number(val), { min: f.min, max: f.max, step: f.step, format: (v) => f.id === 'height' ? (1.78 * v).toFixed(2) + ' m' : v.toFixed(2) },
          (v) => this.set({ [f.id]: v } as any));
      case 'toggle':
        return toggle(!!val, (v) => this.set({ [f.id]: v } as any));
      case 'text': {
        const input = h('input.cs-text', { type: 'text', maxlength: f.maxLength, value: String(val ?? ''), spellcheck: 'false' }) as HTMLInputElement;
        input.addEventListener('change', () => this.set({ [f.id]: input.value.trim() || 'Rider' } as any));
        input.addEventListener('keydown', (e) => e.stopPropagation());
        return input;
      }
    }
  }

  private paint() {
    const c = this.cfg;
    const st = this.fallback.style;
    st.setProperty('--skin', c.skinTone);
    st.setProperty('--hair', c.hairColor);
    st.setProperty('--jacket', c.jacketColor);
    st.setProperty('--pants', c.pantsColor);
    st.setProperty('--helmet', c.headwear === 'none' ? c.hairColor : c.headwearColor);
    st.setProperty('--goggle', c.goggleLens);
    st.setProperty('--glove', c.gloveColor);
    const board = c.equipment === 'snowboard';
    st.setProperty('--gear', board ? c.boardColor : c.skiColor);
    this.fallback.querySelectorAll<SVGElement>('.ski-l,.ski-r').forEach((e) => (e.style.display = board ? 'none' : ''));
    this.fallback.querySelector<SVGElement>('.board')!.style.display = board ? '' : 'none';
    const svg = this.fallback.querySelector<SVGElement>('svg')!;
    const sx = c.build === 'slim' ? 0.9 : c.build === 'broad' ? 1.1 : 1;
    svg.style.transform = `scale(${sx}, ${c.height})`;
    svg.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1)';
  }

  dispose() { this.disposePreview?.(); }
}
