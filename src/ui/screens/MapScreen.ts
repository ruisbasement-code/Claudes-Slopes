import { h } from '../dom';
import { ICONS } from '../art';
import { panel } from './Panel';
import type { GameContext } from '../../core/Context';
import type { LocationDef } from '../../world/WorldAPI';
import type { CheckpointData } from '../../core/types';

const DIFF_COLORS: Record<string, string> = {
  green: '#2bb24c', blue: '#3a86ff', black: '#111', 'double-black': '#111', 'terrain-park': '#ff8a00',
};

export interface MapActions {
  close(): void;
  /** Spawn in the active location. */
  toSpawn(spawnId: string): void;
  toCheckpoint(cp: CheckpointData): void;
  toLocation(locationId: string, spawnId?: string): void;
}

/** Fast-travel map. "Mountain" tab: hillshaded local map; "World" tab: all locations. */
export class MapScreen {
  el: HTMLElement;
  private mapArea: HTMLElement;
  private side: HTMLElement;
  private headTabs: HTMLElement;
  private view: 'local' | 'world';
  private playerDot: HTMLElement | null = null;
  private raf = 0;
  private static shadeCache = new Map<string, string>();

  constructor(private ctx: GameContext, private act: MapActions, startView: 'local' | 'world' = 'local') {
    this.view = ctx.state.locationId ? startView : 'world';
    this.mapArea = h('div.cs-map');
    this.side = h('div.cs-map-side');
    this.headTabs = h('div.cs-seg');
    const mk = (v: 'local' | 'world', label: string) =>
      h('button', { type: 'button', 'data-v': v, onclick: () => this.render(v) }, label);
    this.headTabs.append(mk('local', 'Mountain'), mk('world', 'World'));
    // Simple pill tabs without the sliding thumb.
    this.headTabs.style.marginRight = '6px';
    this.el = panel('Map', () => act.close(), h('div.cs-map-wrap', null, this.mapArea, this.side), this.headTabs);
    this.render(this.view);
  }

  dispose() { cancelAnimationFrame(this.raf); }

  private render(v: 'local' | 'world') {
    if (v === 'local' && !this.ctx.state.locationId) v = 'world';
    this.view = v;
    this.headTabs.querySelectorAll<HTMLElement>('button').forEach((b) => {
      const on = b.dataset.v === v;
      b.classList.toggle('is-on', on);
      b.style.background = on ? '#eaf2ff' : '';
      b.style.color = on ? '#0b1322' : '';
    });
    cancelAnimationFrame(this.raf);
    this.playerDot = null;
    if (v === 'local') this.renderLocal(); else this.renderWorld();
  }

  /* -------------------- Local mountain map -------------------- */

  private renderLocal() {
    const { world, saves, state } = this.ctx;
    const loc = world.location;
    const size = world.terrain.size || loc.size;
    const toPct = (x: number, z: number) => ({ left: (x / size + 0.5) * 100 + '%', top: (z / size + 0.5) * 100 + '%' });

    const square = h('div', { style: { position: 'absolute', aspectRatio: '1', height: '100%', maxWidth: '100%', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' } });
    const img = h('img', { src: this.hillshade(loc), alt: '', style: { position: 'absolute', inset: '0', width: '100%', height: '100%', borderRadius: '4px' } });
    square.append(img, this.overlaySvg(loc, size));

    for (const sp of loc.spawns.filter((s) => s.fastTravel !== false)) {
      const pin = h('button.cs-map-pin', { type: 'button', style: toPct(sp.x, sp.z), onclick: () => this.act.toSpawn(sp.id) },
        h('span', null, sp.name), h('i'));
      if (sp.z > 0.3 * size) pin.classList.add('is-below');
      square.append(pin);
    }
    for (const lo of loc.lodges) {
      const pin = h('div.cs-map-pin', { style: toPct(lo.x, lo.z), title: lo.name },
        h('i', { style: { background: '#e2483d', borderRadius: '3px', transform: 'scale(.7)', boxShadow: '0 0 0 3px rgba(255,255,255,.5)' } }));
      square.append(pin);
    }
    for (const cp of saves.listCheckpoints()) {
      const pin = h('button.cs-map-pin', { type: 'button', style: toPct(cp.position[0], cp.position[2]), onclick: () => this.act.toCheckpoint(cp) },
        h('i', { style: { background: '#ffb36b', transform: 'scale(.8)' } }));
      pin.title = 'Checkpoint';
      square.append(pin);
    }
    // Live player arrow.
    this.playerDot = h('div', {
      style: { position: 'absolute', width: '18px', height: '18px', margin: '-9px 0 0 -9px', pointerEvents: 'none', filter: 'drop-shadow(0 0 6px rgba(127,183,255,.9))' },
      html: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 1 L17 18 L10 14 L3 18Z" fill="#fff" stroke="#1f6feb" stroke-width="1.5"/></svg>',
    });
    square.append(this.playerDot);
    const tick = () => {
      const p = state.player.position;
      Object.assign(this.playerDot!.style, toPct(p.x, p.z));
      // heading 0 = north (up on map), positive = left turn (counter-clockwise).
      this.playerDot!.style.transform = `rotate(${-state.player.heading}rad)`;
      this.raf = requestAnimationFrame(tick);
    };
    tick();

    this.mapArea.replaceChildren(square, this.legend());
    this.mapArea.style.animation = 'cs-page-in .4s var(--ease)';

    // Side panel: location info + checkpoints + spots.
    const cps = saves.listCheckpoints().slice().reverse();
    const list = h('div.cs-cp-list');
    list.append(h('div.cs-group-title', { style: { margin: '10px 12px 6px' } }, 'Fast travel'));
    for (const sp of loc.spawns.filter((s) => s.fastTravel !== false)) {
      list.append(h('button.cs-cp', { type: 'button', onclick: () => this.act.toSpawn(sp.id) },
        h('span.cs-nav-thumb', { html: sp.kind === 'peak' ? ICONS.mountain : sp.kind === 'lodge' || sp.kind === 'base' ? ICONS.flag : ICONS.pin }),
        h('div', null, sp.name, h('small', null, kindLabel(sp.kind)))));
    }
    list.append(h('div.cs-group-title', { style: { margin: '18px 12px 6px' } }, 'Your checkpoints'));
    if (!cps.length) {
      const key = this.ctx.settings.controls.keys.checkpoint ?? 'KeyF';
      list.append(h('div.cs-empty', null, `None yet. Press ${key.replace('Key', '')} while riding to drop one.`));
    }
    cps.forEach((cp, i) => {
      const ago = Math.max(0, Math.round((state.time - cp.createdAt) / 60));
      list.append(h('button.cs-cp', { type: 'button', onclick: () => this.act.toCheckpoint(cp) },
        h('span.cs-nav-thumb', { html: ICONS.pin }),
        h('div', null, `Checkpoint ${cps.length - i}`, h('small', null, `${Math.round(cp.position[1])} m · ${ago ? ago + ' min ago' : 'just now'}`))));
    });
    this.side.replaceChildren(this.detail(loc, false), list);
  }

  private legend(): HTMLElement {
    const item = (c: string, label: string, shape = '50%') =>
      h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
        h('i', { style: { width: '10px', height: '10px', background: c, borderRadius: shape, border: '1px solid rgba(255,255,255,.6)' } }), label);
    return h('div', {
      style: { position: 'absolute', left: '14px', bottom: '12px', display: 'flex', gap: '14px', fontSize: '11.5px', color: 'var(--ink-dim)', padding: '7px 12px', borderRadius: '10px', background: 'rgba(8,14,24,.7)' },
    }, item('#2bb24c', 'Green'), item('#3a86ff', 'Blue', '2px'), item('#111', 'Black', '1px'), item('#ff8a00', 'Park', '3px'), item('#ffb36b', 'Checkpoint'), item('#e2483d', 'Lodge', '3px'));
  }

  private overlaySvg(loc: LocationDef, size: number): Element {
    const n = (v: number) => ((v / size + 0.5) * 1000).toFixed(1);
    let body = '';
    for (const r of loc.runs) {
      if (r.path.length < 2) continue;
      const d = 'M' + r.path.map(([x, z]) => `${n(x)} ${n(z)}`).join(' L');
      const c = DIFF_COLORS[r.difficulty] ?? '#fff';
      body += `<path d="${d}" stroke="${c}" stroke-width="${r.difficulty === 'double-black' ? 3.4 : 2.6}" ${r.difficulty === 'double-black' ? 'stroke-dasharray="6 3"' : ''} fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
    }
    for (const l of loc.lifts) {
      if (l.path.length < 2) continue;
      const d = 'M' + l.path.map(([x, z]) => `${n(x)} ${n(z)}`).join(' L');
      body += `<path d="${d}" stroke="#fff" stroke-width="1.4" fill="none" opacity=".95"/>`;
      const [x1, z1] = l.path[l.path.length - 1];
      body += `<circle cx="${n(x1)}" cy="${n(z1)}" r="2.6" fill="#fff"/>`;
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = `<svg viewBox="0 0 1000 1000" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${body}</svg>`;
    return wrap.firstElementChild!;
  }

  /** Hillshaded relief of the active terrain, cached per location. */
  private hillshade(loc: LocationDef): string {
    const cached = MapScreen.shadeCache.get(loc.id);
    if (cached) return cached;
    const t = this.ctx.world.terrain;
    const N = 320;
    const size = t.size || loc.size;
    const cv = document.createElement('canvas');
    cv.width = cv.height = N;
    const g = cv.getContext('2d')!;
    const im = g.createImageData(N, N);
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      H[j * N + i] = t.heightAt(((i + 0.5) / N - 0.5) * size, ((j + 0.5) / N - 0.5) * size);
    }
    const cell = size / N;
    const lo = t.minHeight, hi = Math.max(t.maxHeight, lo + 1);
    // Light from the north-west.
    const L = [-0.6, 0.55, -0.58];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const hL = H[j * N + Math.max(0, i - 1)], hR = H[j * N + Math.min(N - 1, i + 1)];
      const hU = H[Math.max(0, j - 1) * N + i], hD = H[Math.min(N - 1, j + 1) * N + i];
      const nx = (hL - hR) / (2 * cell), nz = (hU - hD) / (2 * cell);
      const len = Math.hypot(nx, 1, nz);
      let shade = (nx * L[0] + 1 * L[1] + nz * L[2]) / len;
      shade = Math.max(0, Math.min(1, 0.35 + shade * 0.8));
      const hgt = H[j * N + i];
      const e = (hgt - lo) / (hi - lo);
      const snow = hgt > loc.snowLine ? 1 : Math.max(0, 1 - (loc.snowLine - hgt) / 400);
      const forest = hgt < loc.treeLine && hgt < loc.snowLine + 600 ? 0.35 : 0;
      // Snow = cool white; below snow line = muted green/brown.
      const base = [
        snow * 232 + (1 - snow) * 92,
        snow * 238 + (1 - snow) * (108 + forest * 20),
        snow * 246 + (1 - snow) * 88,
      ];
      const tint = 0.85 + e * 0.15;
      const k = (j * N + i) * 4;
      im.data[k] = base[0] * shade * tint;
      im.data[k + 1] = base[1] * shade * tint;
      im.data[k + 2] = Math.min(255, base[2] * shade * tint + 18 * (1 - shade));
      im.data[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    // Contour lines every 100 m.
    g.globalAlpha = 0.18;
    g.fillStyle = '#20324d';
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
      const a = Math.floor(H[j * N + i] / 100), b = Math.floor(H[j * N + i + 1] / 100), c = Math.floor(H[(j + 1) * N + i] / 100);
      if (a !== b || a !== c) g.fillRect(i, j, 1, 1);
    }
    const url = cv.toDataURL('image/png');
    MapScreen.shadeCache.set(loc.id, url);
    return url;
  }

  /* -------------------- World map -------------------- */

  private renderWorld() {
    const { world, state } = this.ctx;
    const grat = Array.from({ length: 11 }, (_, i) => `<path d="M${i * 100} 0V500" />`).join('') +
      Array.from({ length: 6 }, (_, i) => `<path d="M0 ${i * 100}H1000" />`).join('');
    const bg = h('div', {
      style: { position: 'absolute', inset: '0', background: 'radial-gradient(80% 80% at 50% 40%, #16294a, #070d18)' },
      html: `<svg class="cs-world" viewBox="0 0 1000 500" preserveAspectRatio="none"><g stroke="#7fb7ff" stroke-opacity=".08" fill="none">${grat}</g>
        <path d="M0 250H1000" stroke="#7fb7ff" stroke-opacity=".18" stroke-dasharray="4 6"/></svg>`,
    });
    const area = h('div', { style: { position: 'absolute', inset: '24px' } });
    // Zoom the projection to the band where the locations are so pins don't cluster.
    const lats = world.locations.map((l) => l.lat), lons = world.locations.map((l) => l.lon);
    const pad = 12;
    const la0 = Math.max(...lats) + pad, la1 = Math.min(...lats) - pad;
    const lo0 = Math.min(...lons) - pad * 4, lo1 = Math.max(...lons) + pad * 3;
    let selected = world.locations.find((l) => l.id === state.locationId) ?? world.locations[0];
    const pins: HTMLElement[] = [];
    for (const l of world.locations) {
      const pin = h('button.cs-map-pin' + (l.id === state.locationId ? '.is-current' : ''), {
        type: 'button',
        style: { left: ((l.lon - lo0) / (lo1 - lo0)) * 100 + '%', top: ((la0 - l.lat) / (la0 - la1)) * 100 + '%' },
        onclick: () => { selected = l; sync(); },
        ondblclick: () => this.act.toLocation(l.id),
      }, h('span', null, l.name), h('i'));
      pins.push(pin);
      area.append(pin);
    }
    // Pins that sit close together put their labels on opposite sides.
    const locs = world.locations;
    locs.forEach((l, i) => {
      const near = locs.findIndex((o, j) => j !== i && Math.hypot(o.lat - l.lat, o.lon - l.lon) < 8);
      if (near < 0) return;
      const iAmSouth = l.lat < locs[near].lat || (l.lat === locs[near].lat && i > near);
      if (iAmSouth) pins[i].classList.add('is-below');
    });
    this.mapArea.replaceChildren(bg, area);
    const sync = () => {
      pins.forEach((p, i) => p.classList.toggle('is-on', world.locations[i] === selected));
      this.side.replaceChildren(this.detail(selected, true));
    };
    sync();
  }

  private detail(loc: LocationDef, travel: boolean): HTMLElement {
    const here = loc.id === this.ctx.state.locationId;
    const summit = loc.spawns.find((s) => s.kind === 'peak');
    const d = h('div.cs-map-detail', null,
      h('h3', null, loc.name),
      h('p', null, `${loc.region}, ${loc.country}`),
      h('div.cs-stats', null,
        h('div', null, h('b', null, (loc.size / 1000).toFixed(0) + ' km'), 'Area'),
        h('div', null, h('b', null, loc.resort ? 'Resort' : 'Backcountry'), 'Type'),
        loc.runs.length ? h('div', null, h('b', null, String(loc.runs.length)), 'Runs') : null),
      h('p', { style: { lineHeight: '1.5' } }, loc.blurb),
    );
    if (travel) {
      d.append(h('div.cs-actions', { style: { justifyContent: 'flex-start' } },
        here
          ? h('button.cs-btn', { type: 'button', onclick: () => this.render('local') }, 'Open mountain map')
          : h('button.cs-btn.is-primary', { type: 'button', onclick: () => this.act.toLocation(loc.id, summit?.id) }, `Travel to ${loc.name.split(' ')[0]}`)));
      const list = h('div.cs-cp-list');
      list.append(h('div.cs-group-title', { style: { margin: '10px 12px 6px' } }, 'Drop in at'));
      for (const sp of loc.spawns.filter((s) => s.fastTravel !== false)) {
        list.append(h('button.cs-cp', { type: 'button', onclick: () => (here ? this.act.toSpawn(sp.id) : this.act.toLocation(loc.id, sp.id)) },
          h('span.cs-nav-thumb', { html: sp.kind === 'peak' ? ICONS.mountain : ICONS.pin }),
          h('div', null, sp.name, h('small', null, kindLabel(sp.kind)))));
      }
      return h('div', { style: { display: 'flex', flexDirection: 'column', minHeight: '0', height: '100%' } }, d, list);
    }
    return d;
  }
}

function kindLabel(k?: string) {
  return ({ peak: 'Summit', base: 'Base area', lodge: 'Lodge', lift: 'Lift', viewpoint: 'Viewpoint' } as Record<string, string>)[k ?? ''] ?? 'Spot';
}
