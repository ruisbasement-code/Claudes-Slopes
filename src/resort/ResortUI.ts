import type { MenuItem } from './data/types';

/**
 * The resort's own small overlays: an interaction prompt, a fade-to-black for
 * transitions, a lift ride bar and the lodge counter menu. Kept minimal and
 * consistent with the clean HUD look (frosted glass, one accent colour).
 */
const CSS = `
.rs-layer{position:absolute;inset:0;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;z-index:40}
.rs-fade{position:absolute;inset:0;background:#05070a;opacity:0;transition:opacity .45s ease}
.rs-prompt{position:absolute;left:50%;bottom:16%;transform:translate(-50%,10px);opacity:0;transition:opacity .25s,transform .25s;
  display:flex;align-items:center;gap:10px;padding:9px 16px 9px 9px;border-radius:999px;background:rgba(14,18,24,.55);
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:15px;letter-spacing:.2px;box-shadow:0 6px 24px rgba(0,0,0,.25)}
.rs-prompt.on{opacity:1;transform:translate(-50%,0)}
.rs-key{min-width:26px;height:26px;padding:0 6px;border-radius:7px;background:#fff;color:#111;font-weight:700;font-size:13px;display:grid;place-items:center}
.rs-ride{position:absolute;left:50%;top:22px;transform:translate(-50%,-8px);opacity:0;transition:opacity .35s,transform .35s;width:min(420px,80vw);
  padding:12px 16px 14px;border-radius:16px;background:rgba(14,18,24,.5);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.rs-ride.on{opacity:1;transform:translate(-50%,0)}
.rs-ride-top{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
.rs-ride-name{font-weight:650;font-size:15px}
.rs-ride-sub{opacity:.7;font-size:12.5px}
.rs-bar{margin-top:9px;height:5px;border-radius:5px;background:rgba(255,255,255,.18);overflow:hidden}
.rs-bar>i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7cc4ff,#fff);border-radius:5px;transition:width .2s linear}
.rs-hints{margin-top:9px;display:flex;gap:14px;font-size:12px;opacity:.85;align-items:center}
.rs-hints .rs-key{min-width:20px;height:20px;font-size:11px;border-radius:5px}
.rs-hints span{display:flex;gap:6px;align-items:center}
.rs-ff{color:#7cc4ff;font-weight:700}
.rs-menu{position:absolute;inset:0;display:grid;place-items:center;background:rgba(5,8,12,.35);opacity:0;transition:opacity .3s;pointer-events:none}
.rs-menu.on{opacity:1;pointer-events:auto}
.rs-card{width:min(460px,90vw);padding:22px;border-radius:20px;background:rgba(20,24,30,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  transform:translateY(12px) scale(.98);transition:transform .3s;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.rs-menu.on .rs-card{transform:none}
.rs-card h2{margin:0 0 2px;font-size:20px;font-weight:650}
.rs-card p{margin:0 0 14px;opacity:.65;font-size:13px}
.rs-item{display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;margin:4px 0;border:0;border-radius:12px;background:rgba(255,255,255,.06);
  color:#fff;font:inherit;font-size:15px;cursor:pointer;transition:background .15s,transform .15s;text-align:left}
.rs-item:hover,.rs-item:focus{background:rgba(255,255,255,.16);transform:translateX(3px);outline:none}
.rs-item b{margin-left:auto;font-weight:600;opacity:.85}
.rs-item .rs-key{background:rgba(255,255,255,.85)}
.rs-dish{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:17px}
.rs-close{margin-top:10px;width:100%;padding:9px;border:0;border-radius:12px;background:transparent;color:#fff;opacity:.6;font:inherit;cursor:pointer}
.rs-close:hover{opacity:1}
.rs-meal{position:absolute;left:50%;bottom:24%;transform:translateX(-50%);width:300px;white-space:nowrap;opacity:0;transition:opacity .3s;text-align:center;font-size:13px}
.rs-meal.on{opacity:1}
.rs-meal .rs-bar>i{background:linear-gradient(90deg,#ffc77c,#fff)}
`;

const DISH_COLOR: Record<MenuItem['dish'], string> = {
  burger: '#b5651d', chili: '#a3301f', poutine: '#d4a24c', pizza: '#e0742f', soup: '#e3a33a', cocoa: '#6b3f2a', waffle: '#d9a75a', noodles: '#c98b3c',
};
const DISH_GLYPH: Record<MenuItem['dish'], string> = {
  burger: '🍔', chili: '🌶️', poutine: '🍟', pizza: '🍕', soup: '🥣', cocoa: '☕', waffle: '🧇', noodles: '🍜',
};

export class ResortUI {
  private root: HTMLDivElement;
  private fadeEl: HTMLDivElement;
  private promptEl: HTMLDivElement;
  private rideEl: HTMLDivElement;
  private menuEl: HTMLDivElement;
  private mealEl: HTMLDivElement;
  private promptText = '';
  menuOpen = false;

  constructor(uiRoot: HTMLElement) {
    if (!document.getElementById('rs-css')) {
      const st = document.createElement('style');
      st.id = 'rs-css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    this.root = div('rs-layer');
    this.fadeEl = div('rs-fade');
    this.promptEl = div('rs-prompt');
    this.rideEl = div('rs-ride');
    this.menuEl = div('rs-menu');
    this.mealEl = div('rs-meal');
    this.root.append(this.fadeEl, this.promptEl, this.rideEl, this.mealEl, this.menuEl);
    uiRoot.appendChild(this.root);
  }

  /** Show "[E] text" (null hides). */
  prompt(text: string | null, key = 'E') {
    const t = text ? key + '|' + text : '';
    if (t === this.promptText) return;
    this.promptText = t;
    if (text) this.promptEl.innerHTML = `<span class="rs-key">${esc(key)}</span><span>${esc(text)}</span>`;
    this.promptEl.classList.toggle('on', !!text);
  }

  /** Fade to black, run fn at full black, fade back. */
  async fade(fn: () => void | Promise<void>, holdMs = 150) {
    this.fadeEl.style.opacity = '1';
    await wait(470);
    await fn();
    await wait(holdMs);
    this.fadeEl.style.opacity = '0';
  }

  showRide(name: string, sub: string) {
    this.rideEl.innerHTML = `<div class="rs-ride-top"><span class="rs-ride-name">${esc(name)}</span><span class="rs-ride-sub" data-k="sub">${esc(sub)}</span></div>
      <div class="rs-bar"><i></i></div>
      <div class="rs-hints"><span><span class="rs-key">Tab</span>Time-lapse</span><span><span class="rs-key">Tab</span>hold to skip</span><span data-k="ff" class="rs-ff"></span></div>`;
    this.rideEl.classList.add('on');
  }

  updateRide(progress: number, sub: string, ff: number) {
    const bar = this.rideEl.querySelector('.rs-bar>i') as HTMLElement | null;
    if (bar) bar.style.width = `${Math.round(Math.max(0, Math.min(1, progress)) * 1000) / 10}%`;
    const s = this.rideEl.querySelector('[data-k="sub"]');
    if (s && s.textContent !== sub) s.textContent = sub;
    const f = this.rideEl.querySelector('[data-k="ff"]');
    const fft = ff > 1 ? `▶▶ ${ff}×` : '';
    if (f && f.textContent !== fft) f.textContent = fft;
  }

  hideRide() { this.rideEl.classList.remove('on'); }

  openMenu(title: string, items: MenuItem[], onPick: (it: MenuItem | null) => void) {
    this.menuOpen = true;
    const card = div('rs-card');
    card.innerHTML = `<h2>${esc(title)}</h2><p>Pick something warm. You'll carry it to a table.</p>`;
    items.forEach((it, i) => {
      const b = document.createElement('button');
      b.className = 'rs-item';
      b.innerHTML = `<span class="rs-key">${i + 1}</span><span class="rs-dish" style="background:${DISH_COLOR[it.dish]}33">${DISH_GLYPH[it.dish]}</span>${esc(it.name)}<b>$${it.price}</b>`;
      b.onclick = () => done(it);
      card.appendChild(b);
    });
    const close = document.createElement('button');
    close.className = 'rs-close'; close.textContent = 'Not hungry (Esc)';
    close.onclick = () => done(null);
    card.appendChild(close);
    this.menuEl.innerHTML = '';
    this.menuEl.appendChild(card);
    requestAnimationFrame(() => this.menuEl.classList.add('on'));
    const onKey = (e: KeyboardEvent) => {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= items.length) { e.preventDefault(); done(items[n - 1]); }
      if (e.code === 'Escape') { e.preventDefault(); e.stopPropagation(); done(null); }
    };
    addEventListener('keydown', onKey, true);
    const done = (it: MenuItem | null) => {
      removeEventListener('keydown', onKey, true);
      this.menuEl.classList.remove('on');
      this.menuOpen = false;
      onPick(it);
    };
  }

  meal(text: string | null, progress = 0) {
    if (!text) { this.mealEl.classList.remove('on'); return; }
    if (!this.mealEl.firstChild || this.mealEl.dataset.t !== text) {
      this.mealEl.dataset.t = text;
      this.mealEl.innerHTML = `<div>${esc(text)}</div><div class="rs-bar"><i></i></div>`;
    }
    (this.mealEl.querySelector('.rs-bar>i') as HTMLElement).style.width = `${progress * 100}%`;
    this.mealEl.classList.add('on');
  }

  dispose() { this.root.remove(); }
}

function div(cls: string) { const d = document.createElement('div'); d.className = cls; return d; }
function esc(s: string) { return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!)); }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
