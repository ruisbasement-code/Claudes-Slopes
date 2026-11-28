import { h } from '../dom';

const HINTS = [
  'Hold Space to charge a jump. Release at the lip for more air.',
  'Hold S in the air to throw a backflip.',
  'Press C to drop a checkpoint anywhere on the mountain.',
  'Press R to return to your last safe spot after a wipeout.',
  'Press T to click out of your skis and explore on foot.',
  'Press V to switch between first and third person.',
  'Press M to open the map and fast travel.',
  'Press F on a chairlift to skip ahead.',
];

const PEAKS = `
<svg viewBox="0 0 1600 500" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="csLf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3d63"/><stop offset="1" stop-color="#16233d"/></linearGradient>
    <linearGradient id="csLn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f1fb"/><stop offset="1" stop-color="#8ea6c6"/></linearGradient>
  </defs>
  <g class="far"><path d="M-100 500 L-100 300 L120 170 L260 260 L460 90 L640 240 L820 130 L1000 250 L1180 110 L1380 230 L1700 140 L1700 500Z" fill="url(#csLf)" opacity=".85"/>
  <path d="M460 90 L500 130 L478 126 L455 144 L432 120Z M1180 110 L1218 146 L1196 142 L1175 160 L1152 136Z" fill="#cfdcef" opacity=".6"/></g>
  <g class="near"><path d="M-100 500 L-100 380 L200 300 L420 360 L700 250 L980 350 L1250 280 L1700 360 L1700 500Z" fill="url(#csLn)"/></g>
</svg>`;

export const LOGO_MARK = `<svg class="cs-logo-mark" viewBox="0 0 64 40" aria-hidden="true"><path d="M2 38L22 8l9 13 7-9 24 26z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 16l5-8 5 7" fill="none" stroke="#7fb7ff" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

export class LoadingScreen {
  el: HTMLElement;
  private fill: HTMLElement;
  private pct: HTMLElement;
  private status: HTMLElement;
  private hint: HTMLElement;
  private footer: HTMLElement;
  private hintTimer = 0;
  private shown = 0;

  constructor() {
    this.fill = h('div.cs-progress-fill');
    this.pct = h('span', null, '0%');
    this.status = h('span', null, 'Preparing');
    this.hint = h('div.cs-hint');
    this.footer = h('div', { style: { height: '60px', display: 'grid', placeItems: 'center' } },
      h('div.cs-progress', null, h('div.cs-progress-track', null, this.fill), h('div.cs-progress-label', null, this.status, this.pct)));
    this.el = h('div.cs-screen.cs-loading', null,
      h('div.cs-backdrop'),
      h('div.cs-loading-peaks', { html: PEAKS }),
      h('div.cs-logo', { html: `${LOGO_MARK}<h1>Claude's Slopes</h1><p>Free-roam mountain</p>` }),
      this.footer,
      this.hint,
    );
    this.rotateHint();
  }

  private rotateHint() {
    const next = HINTS[Math.floor(Math.random() * HINTS.length)];
    this.hint.style.opacity = '0';
    setTimeout(() => { this.hint.textContent = next; this.hint.style.opacity = '1'; }, 400);
    this.hintTimer = window.setTimeout(() => this.rotateHint(), 4200);
  }

  /** progress 0..1 */
  setProgress(progress: number, label?: string) {
    const p = Math.max(this.shown, Math.min(1, progress));
    this.shown = p;
    this.fill.style.width = p * 100 + '%';
    this.pct.textContent = Math.round(p * 100) + '%';
    if (label) this.status.textContent = label;
  }

  /** Swap the bar for a "press any key" prompt; resolves on first input. */
  waitForStart(): Promise<void> {
    this.footer.replaceChildren(h('div.cs-press', null, 'Press any key'));
    return new Promise((resolve) => {
      const go = () => {
        window.removeEventListener('keydown', go, true);
        window.removeEventListener('pointerdown', go, true);
        resolve();
      };
      window.addEventListener('keydown', go, true);
      window.addEventListener('pointerdown', go, true);
    });
  }

  dispose() { clearTimeout(this.hintTimer); }
}
