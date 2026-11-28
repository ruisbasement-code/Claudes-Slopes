import { h } from '../dom';
import { ICONS } from '../art';
import { panel } from './Panel';
import type { GameContext } from '../../core/Context';
import type { LocationDef } from '../../world/WorldAPI';
import type { CheckpointData, LiftDef } from '../../core/types';
import { TrailMap, selectionFacts, type MapSelection } from '../map/TrailMap';
import { DIFFICULTY_INFO, DIFFICULTY_NAMES } from '../difficulty';


export interface MapActions {
  close(): void;
  /** Spawn in the active location. */
  toSpawn(spawnId: string): void;
  toCheckpoint(cp: CheckpointData): void;
  toLocation(locationId: string, spawnId?: string): void;
  /** Teleport to a world X/Z on the active location (e.g. the top of a run). */
  toPoint(x: number, z: number, heading: number, label: string): void;
}

/** Fast-travel map. "Mountain" tab: zoomable trail map; "World" tab: all locations. */
export class MapScreen {
  el: HTMLElement;
  private mapArea: HTMLElement;
  private side: HTMLElement;
  private headTabs: HTMLElement;
  private view: 'local' | 'world';
  private trail: TrailMap | null = null;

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

  dispose() { this.trail?.dispose(); this.trail = null; }

  private render(v: 'local' | 'world') {
    if (v === 'local' && !this.ctx.state.locationId) v = 'world';
    this.view = v;
    this.headTabs.querySelectorAll<HTMLElement>('button').forEach((b) => {
      const on = b.dataset.v === v;
      b.classList.toggle('is-on', on);
      b.style.background = on ? '#eaf2ff' : '';
      b.style.color = on ? '#0b1322' : '';
    });
    this.trail?.dispose();
    this.trail = null;
    if (v === 'local') this.renderLocal(); else this.renderWorld();
  }

  /* -------------------- Local mountain map -------------------- */

  private renderLocal() {
    const { world, saves, state } = this.ctx;
    const loc = world.location;
    const tmap = new TrailMap(this.ctx, {
      spawn: (sp) => this.act.toSpawn(sp.id),
      checkpoint: (cp) => this.act.toCheckpoint(cp),
      select: (sel) => showSel(sel),
    });
    this.trail = tmap;
    this.mapArea.replaceChildren(tmap.el);
    this.mapArea.style.animation = 'cs-page-in .4s var(--ease)';

    // Side panel: selected run/lift, fast travel, checkpoints.
    const selBox = h('div');
    const showSel = (sel: MapSelection) => {
      selBox.replaceChildren();
      if (!sel) return;
      const f = selectionFacts(this.ctx, sel);
      const km = f.length >= 1000 ? (f.length / 1000).toFixed(1) + ' km' : Math.round(f.length / 10) * 10 + ' m';
      const name = sel.kind === 'run' ? sel.run.name : sel.lift.name;
      const sub = sel.kind === 'run'
        ? `${DIFFICULTY_NAMES[sel.run.difficulty] ?? sel.run.difficulty}${sel.run.groomed ? ' · groomed' : sel.run.groomed === false ? ' · ungroomed' : ''}`
        : `${liftLabel(sel.lift)}${sel.lift.seats ? ` · ${sel.lift.seats} seats` : ''}`;
      const icon = sel.kind === 'run' ? DIFFICULTY_INFO[sel.run.difficulty]?.svg ?? '' : ICONS.lift;
      const rideMin = sel.kind === 'lift' && sel.lift.speed ? Math.max(1, Math.round(f.length / sel.lift.speed / 60)) : 0;
      const [tx, tz] = f.top;
      const [bx, bz] = f.bottom;
      selBox.append(h('div.cs-map-sel', null,
        h('div.cs-map-sel-head', null, h('span.cs-map-sel-ic', { html: icon }), h('div', null, h('h4', null, name), h('small', null, sub))),
        h('div.cs-stats', null,
          h('div', null, h('b', null, km), 'Length'),
          h('div', null, h('b', null, Math.round(f.vertical) + ' m'), 'Vertical'),
          rideMin ? h('div', null, h('b', null, rideMin + ' min'), 'Ride') : h('div', null, h('b', null, Math.round(f.topY) + ' m'), 'Top')),
        h('div.cs-actions', { style: { justifyContent: 'flex-start', marginTop: '12px' } },
          sel.kind === 'run'
            ? h('button.cs-btn.is-primary', { type: 'button', onclick: () => { const d = dropIn(sel.run.path, tx, tz); this.act.toPoint(d.x, d.z, d.heading, name); } }, 'Drop in at the top')
            : h('button.cs-btn.is-primary', { type: 'button', onclick: () => this.act.toPoint(bx + (bx - tx) * 0.02, bz + (bz - tz) * 0.02, Math.atan2(-(tx - bx), -(tz - bz)), name) }, 'Go to the lift'),
          h('button.cs-btn', { type: 'button', onclick: () => tmap.setSelected(sel, true) }, 'Show'))));
    };

    const cps = saves.listCheckpoints().slice().reverse();
    const list = h('div.cs-cp-list');
    list.append(selBox);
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

function liftLabel(l: LiftDef) {
  return ({ gondola: 'Gondola', tram: 'Tram', chair: 'Chairlift', tbar: 'T-bar' } as Record<string, string>)[l.type] ?? 'Lift';
}

/**
 * Where "Drop in at the top" puts you: ~35 m down the run from its top end (clear of
 * the lift station that usually sits there), facing along the run.
 */
function dropIn(path: Array<[number, number]>, tx: number, tz: number): { x: number; z: number; heading: number } {
  if (path.length < 2) return { x: tx, z: tz, heading: 0 };
  const p = Math.hypot(path[0][0] - tx, path[0][1] - tz) <= Math.hypot(path[path.length - 1][0] - tx, path[path.length - 1][1] - tz) ? path : path.slice().reverse();
  let left = 35;
  for (let i = 1; i < p.length; i++) {
    const [ax, az] = p[i - 1], [bx, bz] = p[i];
    const L = Math.hypot(bx - ax, bz - az);
    if (L <= 0) continue;
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    if (left <= L || i === p.length - 1) {
      const k = Math.min(left, L);
      return { x: ax + dx * k, z: az + dz * k, heading: Math.atan2(-dx, -dz) };
    }
    left -= L;
  }
  return { x: tx, z: tz, heading: 0 };
}
