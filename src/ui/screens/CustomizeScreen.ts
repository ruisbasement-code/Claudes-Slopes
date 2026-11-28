import { h, segmented } from '../dom';
import { panel } from './Panel';
import type { settings as SettingsStore } from '../../core/Settings';

type Store = typeof SettingsStore;

/**
 * Character customization. Values are written to settings.data.character.* via
 * settings.set('character.<key>', value), which persists and emits
 * settings:changed { path: 'character.<key>' } for the player module.
 */
export const CHARACTER_DEFAULTS = {
  body: 'a',
  skinTone: '#c68863',
  hairColor: '#3b2a20',
  jacketColor: '#e2483d',
  pantsColor: '#23262e',
  helmetColor: '#f2f2f2',
  goggleColor: '#ff9f1c',
  gloveColor: '#23262e',
  equipment: 'ski',
  gearColor: '#3a86ff',
} as const;
export type CharacterKey = keyof typeof CHARACTER_DEFAULTS;

const PALETTES: Record<string, string[]> = {
  skinTone: ['#f6d7c3', '#e8b896', '#c68863', '#a0663f', '#7a4a2b', '#4f2f1c'],
  hairColor: ['#1c1714', '#3b2a20', '#7a4a24', '#c58b4a', '#e4c27a', '#9a9a9a'],
  jacketColor: ['#e2483d', '#ff8a00', '#ffd23f', '#2bb24c', '#1f6feb', '#7b2ff7', '#ff4fa3', '#f4f4f6', '#23262e', '#0f4c5c'],
  pantsColor: ['#23262e', '#3a404a', '#f4f4f6', '#1f3b73', '#4b5320', '#7a1f1f', '#e2483d', '#c9b28a'],
  helmetColor: ['#f2f2f2', '#23262e', '#e2483d', '#1f6feb', '#ffd23f', '#2bb24c', '#ff4fa3'],
  goggleColor: ['#ff9f1c', '#7fb7ff', '#b5179e', '#2bb24c', '#c0c0c0', '#e2483d'],
  gloveColor: ['#23262e', '#f4f4f6', '#e2483d', '#1f6feb', '#ffd23f'],
  gearColor: ['#3a86ff', '#e2483d', '#ffd23f', '#2bb24c', '#f4f4f6', '#23262e', '#ff4fa3', '#ff8a00'],
};

const LABELS: Record<string, string> = {
  skinTone: 'Skin tone', hairColor: 'Hair', jacketColor: 'Jacket', pantsColor: 'Pants', helmetColor: 'Helmet',
  goggleColor: 'Goggle lens', gloveColor: 'Gloves', gearColor: 'Skis / board',
};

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
  private disposePreview: (() => void) | null = null;

  constructor(
    private settings: Store,
    private onBack: () => void,
    previewFactory?: ((container: HTMLElement) => (() => void) | void) | null,
  ) {
    this.preview = h('div.cs-cust-preview');
    this.fallback = h('div', { style: { height: '100%', display: 'grid', placeItems: 'center' }, html: previewSvg() });
    const slot = h('div.cs-preview-slot');
    this.preview.append(this.fallback, slot);
    if (previewFactory) {
      // The player module can render a live 3D model in here.
      const d = previewFactory(slot);
      this.disposePreview = typeof d === 'function' ? d : null;
      if (slot.childElementCount) this.fallback.style.opacity = '0';
    }

    const side = h('div.cs-cust-side');
    side.append(
      h('div.cs-row', null, h('div.cs-row-label', null, 'Equipment'),
        segmented([{ value: 'ski', label: 'Skis' }, { value: 'snowboard', label: 'Snowboard' }], this.get('equipment'), (v) => this.set('equipment', v))),
      h('div.cs-row', null, h('div.cs-row-label', null, 'Build'),
        segmented([{ value: 'a', label: 'Athletic' }, { value: 'b', label: 'Slim' }], this.get('body'), (v) => this.set('body', v))),
    );
    for (const key of Object.keys(PALETTES)) {
      const sw = h('div.cs-swatches');
      for (const color of PALETTES[key]) {
        const b = h('button.cs-swatch', { type: 'button', 'aria-label': `${LABELS[key]} ${color}`, style: { background: color } });
        b.addEventListener('click', () => {
          sw.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on'));
          b.classList.add('is-on');
          this.set(key as CharacterKey, color);
        });
        if (color.toLowerCase() === this.get(key as CharacterKey).toLowerCase()) b.classList.add('is-on');
        sw.append(b);
      }
      side.append(h('div.cs-row', null, h('div.cs-row-label', null, LABELS[key]), sw));
    }
    side.append(h('div.cs-actions', null,
      h('button.cs-btn', { type: 'button', onclick: () => this.randomize() }, 'Randomize'),
      h('button.cs-btn.is-primary', { type: 'button', onclick: () => this.onBack() }, 'Done')));

    this.el = panel('Customize rider', () => this.onBack(), h('div.cs-cust', null, this.preview, side));
    this.paint();
  }

  get(key: CharacterKey): string {
    return String((this.settings.data.character as any)[key] ?? CHARACTER_DEFAULTS[key]);
  }

  private set(key: CharacterKey, value: string) {
    this.settings.set(`character.${key}`, value);
    this.paint();
  }

  private randomize() {
    const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];
    for (const key of Object.keys(PALETTES)) this.settings.set(`character.${key}`, pick(PALETTES[key]));
    // Rebuild swatch selection state.
    this.el.querySelectorAll<HTMLElement>('.cs-swatches').forEach((sw, i) => {
      const key = Object.keys(PALETTES)[i];
      sw.querySelectorAll<HTMLElement>('.cs-swatch').forEach((b, j) => b.classList.toggle('is-on', PALETTES[key][j] === this.get(key as CharacterKey)));
    });
    this.paint();
  }

  private paint() {
    const st = this.fallback.style;
    st.setProperty('--skin', this.get('skinTone'));
    st.setProperty('--hair', this.get('hairColor'));
    st.setProperty('--jacket', this.get('jacketColor'));
    st.setProperty('--pants', this.get('pantsColor'));
    st.setProperty('--helmet', this.get('helmetColor'));
    st.setProperty('--goggle', this.get('goggleColor'));
    st.setProperty('--glove', this.get('gloveColor'));
    st.setProperty('--gear', this.get('gearColor'));
    const board = this.get('equipment') === 'snowboard';
    this.fallback.querySelectorAll<SVGElement>('.ski-l,.ski-r').forEach((e) => (e.style.display = board ? 'none' : ''));
    this.fallback.querySelector<SVGElement>('.board')!.style.display = board ? '' : 'none';
    const svg = this.fallback.querySelector<SVGElement>('svg')!;
    svg.style.transform = this.get('body') === 'b' ? 'scaleX(0.9)' : '';
    svg.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1)';
  }

  dispose() { this.disposePreview?.(); }
}
