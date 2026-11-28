import { h } from '../dom';
import { ICONS } from '../art';
import { DIFFICULTY_INFO } from '../difficulty';
import { MAP_AREAS } from './areas';
import { project } from '../../world/geo';
import type { GameContext } from '../../core/Context';
import type { LocationDef } from '../../world/WorldAPI';
import type { CheckpointData, LiftDef, RunDef, SpawnPoint } from '../../core/types';

/** Painted trail colours (softer than the HUD's pure symbols, but still readable). */
export const RUN_COLORS: Record<string, string> = {
  green: '#3faa5c', blue: '#3b7be0', black: '#232838', 'double-black': '#232838', 'terrain-park': '#f08a2c',
};
const GONDOLA_COLOR = '#d0483f';
const CHAIR_COLOR = '#3a3f52';

export type MapSelection = { kind: 'run'; run: RunDef } | { kind: 'lift'; lift: LiftDef } | null;

export interface TrailMapHandlers {
  spawn(sp: SpawnPoint): void;
  checkpoint(cp: CheckpointData): void;
  select(sel: MapSelection): void;
}

interface View { x: number; z: number; s: number }

interface Label {
  el: HTMLElement;
  /** Element whose box is used for overlap tests (the text pill). */
  box: HTMLElement;
  x: number; z: number;
  /** Alternative anchors tried in order when the first one overlaps. */
  alts?: Array<[number, number]>;
  minLod: number; maxLod: number;
  prio: number;
  /** Pins keep their dot when the text is hidden by an overlap. */
  pin: boolean;
  w: number; h: number;
  /** Text offset from the anchor: 'c' centred, 'a' above, 'b' below. */
  place: 'c' | 'a' | 'b';
  visible: boolean;
  sel?: MapSelection;
}

const smooth = (a: number, b: number, t: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const pathLength = (p: Array<[number, number]>) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
/** Point at fraction t (0..1) of a polyline's length. */
function along(p: Array<[number, number]>, t: number): [number, number] {
  const target = pathLength(p) * t;
  let acc = 0;
  for (let i = 1; i < p.length; i++) {
    const seg = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + seg >= target && seg > 0) {
      const k = (target - acc) / seg;
      return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k];
    }
    acc += seg;
  }
  return p[p.length - 1];
}
function distToPath(p: Array<[number, number]>, x: number, z: number) {
  let best = Infinity;
  for (let i = 1; i < p.length; i++) {
    const [ax, az] = p[i - 1], [bx, bz] = p[i];
    const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
const isBigLift = (l: LiftDef) => l.type === 'gondola' || l.type === 'tram';

/**
 * Zoomable, pannable trail map of the active location.
 * Zoomed out: relief, mountain names, villages/peaks and the big gondolas.
 * Zooming in fades in every chairlift, then every run with a trail-sign label.
 * Terrain + lines are painted on one canvas; labels are DOM so text stays crisp.
 */
export class TrailMap {
  readonly el: HTMLElement;
  private cv: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  private labelLayer: HTMLElement;
  private arrow: HTMLElement;
  private zoomReadout: HTMLElement;
  private loc: LocationDef;
  private size: number;
  private W = 1; private H = 1; private dpr = 1;
  private view: View = { x: 0, z: 0, s: 0.1 };
  private target: View = { x: 0, z: 0, s: 0.1 };
  private fitView: View = { x: 0, z: 0, s: 0.1 };
  private minS = 0.02; private maxS = 2;
  /** px-per-metre thresholds for LOD 1 (all lifts) and LOD 2 (runs + names). */
  private t1 = 0.14; private t2 = 0.26;
  private lod = 0;
  private labels: Label[] = [];
  private runPaths = new Map<RunDef, Path2D>();
  private liftPaths = new Map<LiftDef, Path2D>();
  private hover: MapSelection = null;
  private selected: MapSelection = null;
  private dirty = true;
  private raf = 0;
  private lastT = 0;
  private ro: ResizeObserver;
  private pointers = new Map<number, { x: number; y: number }>();
  private dragMoved = 0;
  private fling = { vx: 0, vz: 0 };
  private lastMove = { t: 0, x: 0, y: 0 };
  private pinch: { d: number; s: number } | null = null;
  private placed = false;
  private static shadeCache = new Map<string, [HTMLCanvasElement, HTMLCanvasElement]>();

  constructor(private ctx: GameContext, private on: TrailMapHandlers) {
    this.loc = ctx.world.location;
    this.size = ctx.world.terrain.size || this.loc.size;
    this.cv = h('canvas.cs-tmap-canvas') as HTMLCanvasElement;
    this.g = this.cv.getContext('2d')!;
    this.labelLayer = h('div.cs-tmap-labels');
    this.arrow = h('div.cs-tmap-me', {
      html: '<svg viewBox="0 0 20 20" width="22" height="22"><path d="M10 1 L17 18 L10 14 L3 18Z" fill="#fff" stroke="#e2483d" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    });
    this.zoomReadout = h('div.cs-tmap-scale');
    const btn = (icon: string, label: string, fn: () => void) =>
      h('button.cs-tmap-btn', { type: 'button', 'aria-label': label, title: label, html: icon, onclick: (e: Event) => { e.stopPropagation(); fn(); } });
    const controls = h('div.cs-tmap-controls', null,
      btn('<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', 'Zoom in', () => this.zoomBy(1.8)),
      btn('<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', 'Zoom out', () => this.zoomBy(1 / 1.8)),
      btn('<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', 'Whole resort', () => this.home()),
      btn('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>', 'Find me', () => this.findMe()),
    );
    this.el = h('div.cs-tmap', null, this.cv, this.labelLayer, this.arrow, controls, this.zoomReadout, this.legend());

    this.buildPaths();
    this.buildLabels();
    this.bindInput();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.el);
    window.addEventListener('keydown', this.onKey);
    this.lastT = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    window.removeEventListener('keydown', this.onKey);
  }

  setSelected(sel: MapSelection, focus = false) {
    this.selected = sel;
    this.dirty = true;
    this.labels.forEach((l) => l.el.classList.toggle('is-sel', !!sel && !!l.sel && sameSel(l.sel, sel)));
    if (focus && sel) {
      const p = sel.kind === 'run' ? sel.run.path : sel.lift.path;
      this.frame(p, Math.max(this.target.s, this.t2 * 1.15));
    }
  }

  /* ------------------------------ view ------------------------------ */

  private resize() {
    const r = this.el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    this.W = r.width; this.H = r.height;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cv.width = Math.round(this.W * this.dpr);
    this.cv.height = Math.round(this.H * this.dpr);
    this.cv.style.width = this.W + 'px'; this.cv.style.height = this.H + 'px';
    // Fit = bounding box of everything skiable, padded.
    const pts: Array<[number, number]> = [];
    for (const r of this.loc.runs) pts.push(...r.path);
    for (const l of this.loc.lifts) pts.push(...l.path);
    for (const s of this.loc.spawns) pts.push([s.x, s.z]);
    let x0 = -this.size / 4, x1 = this.size / 4, z0 = -this.size / 4, z1 = this.size / 4;
    if (pts.length) {
      x0 = Math.min(...pts.map((p) => p[0])); x1 = Math.max(...pts.map((p) => p[0]));
      z0 = Math.min(...pts.map((p) => p[1])); z1 = Math.max(...pts.map((p) => p[1]));
    }
    const pad = 1.18;
    const fitS = Math.min(this.W / ((x1 - x0) * pad || 1), this.H / ((z1 - z0) * pad || 1));
    this.fitView = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, s: fitS };
    this.minS = Math.min(fitS * 0.8, Math.min(this.W, this.H) / this.size);
    this.t1 = Math.max(0.14, fitS * 1.35);
    this.t2 = Math.max(0.26, this.t1 * 1.75);
    this.maxS = Math.max(1.8, this.t2 * 4);
    if (!this.placed) {
      this.placed = true;
      this.view = { ...this.fitView, s: fitS * 0.92 };
      this.target = { ...this.fitView };
    }
    this.clampView(this.target);
    this.clampView(this.view);
    this.dirty = true;
  }

  private clampView(v: View) {
    v.s = Math.min(this.maxS, Math.max(this.minS, v.s));
    const half = this.size / 2;
    v.x = Math.min(half, Math.max(-half, v.x));
    v.z = Math.min(half, Math.max(-half, v.z));
  }

  private home() { this.target = { ...this.fitView }; this.fling.vx = this.fling.vz = 0; }

  private findMe() {
    const p = this.ctx.state.player.position;
    this.target = { x: p.x, z: p.z, s: Math.max(this.target.s, this.t2 * 1.1) };
    this.clampView(this.target);
  }

  private frame(p: Array<[number, number]>, minS: number) {
    const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const s = Math.min(this.W * 0.7 / Math.max(1, x1 - x0), this.H * 0.7 / Math.max(1, z1 - z0));
    this.target = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, s: Math.max(minS, Math.min(s, this.maxS)) };
    this.clampView(this.target);
  }

  private zoomBy(f: number, px = this.W / 2, py = this.H / 2) {
    const T = this.target;
    const wx = T.x + (px - this.W / 2) / T.s, wz = T.z + (py - this.H / 2) / T.s;
    const s = Math.min(this.maxS, Math.max(this.minS, T.s * f));
    T.x = wx - (px - this.W / 2) / s; T.z = wz - (py - this.H / 2) / s; T.s = s;
    this.clampView(T);
  }

  private toScreen(x: number, z: number, v = this.view): [number, number] {
    return [(x - v.x) * v.s + this.W / 2, (z - v.z) * v.s + this.H / 2];
  }

  private toWorld(px: number, py: number, v = this.view): [number, number] {
    return [v.x + (px - this.W / 2) / v.s, v.z + (py - this.H / 2) / v.s];
  }

  private tick = (now: number) => {
    const dt = Math.min(0.05, (now - this.lastT) / 1000);
    this.lastT = now;
    if (!this.pointers.size && (Math.abs(this.fling.vx) > 0.5 || Math.abs(this.fling.vz) > 0.5)) {
      this.target.x += this.fling.vx * dt; this.target.z += this.fling.vz * dt;
      const d = Math.exp(-dt * 5);
      this.fling.vx *= d; this.fling.vz *= d;
      this.clampView(this.target);
    }
    const k = 1 - Math.exp(-dt * 11);
    const v = this.view, T = this.target;
    const ls = Math.log(v.s) + (Math.log(T.s) - Math.log(v.s)) * k;
    const ns = Math.exp(ls);
    // Keep the zoom anchored: move the centre in step with the scale.
    const nx = v.x + (T.x - v.x) * k, nz = v.z + (T.z - v.z) * k;
    if (Math.abs(ns - v.s) / v.s > 1e-4 || Math.abs(nx - v.x) * v.s > 0.05 || Math.abs(nz - v.z) * v.s > 0.05) {
      v.s = ns; v.x = nx; v.z = nz; this.dirty = true;
    } else if (v.s !== T.s || v.x !== T.x || v.z !== T.z) {
      v.s = T.s; v.x = T.x; v.z = T.z; this.dirty = true;
    }
    if (this.dirty) { this.dirty = false; this.draw(); this.layoutLabels(); }
    const p = this.ctx.state.player.position;
    const [ax, ay] = this.toScreen(p.x, p.z);
    this.arrow.style.transform = `translate(${ax.toFixed(1)}px,${ay.toFixed(1)}px) rotate(${-this.ctx.state.player.heading}rad)`;
    this.raf = requestAnimationFrame(this.tick);
  };

  /* ------------------------------ drawing ------------------------------ */

  private buildPaths() {
    for (const r of this.loc.runs) {
      if (r.path.length < 2) continue;
      const p = new Path2D();
      r.path.forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z)));
      this.runPaths.set(r, p);
    }
    for (const l of this.loc.lifts) {
      if (l.path.length < 2) continue;
      const p = new Path2D();
      l.path.forEach(([x, z], i) => (i ? p.lineTo(x, z) : p.moveTo(x, z)));
      this.liftPaths.set(l, p);
    }
  }

  private draw() {
    const { g, view: v, dpr } = this;
    const s = v.s;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#e4e9dc';
    g.fillRect(0, 0, this.W, this.H);
    // World transform: 1 unit = 1 metre. Line widths below are px / s.
    g.setTransform(dpr * s, 0, 0, dpr * s, dpr * (this.W / 2 - v.x * s), dpr * (this.H / 2 - v.z * s));
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    const [relief, contours] = this.shade();
    g.drawImage(relief, -this.size / 2, -this.size / 2, this.size, this.size);
    // Contours are baked at ~12 m/px; fade them as they get chunky up close.
    g.globalAlpha = 1 - 0.75 * smooth(this.t2, this.t2 * 3, s);
    g.drawImage(contours, -this.size / 2, -this.size / 2, this.size, this.size);
    g.globalAlpha = 1;
    g.lineCap = 'round'; g.lineJoin = 'round';

    const px = 1 / s;
    const runA = 0.4 + 0.55 * smooth(this.t1 * 0.6, this.t1 * 1.4, s);
    const chairA = 0.1 + 0.9 * smooth(this.t1 * 0.7, this.t1 * 1.05, s);
    const hl = (sel: MapSelection, w: number, p: Path2D, color: string) => {
      g.globalAlpha = 0.85; g.strokeStyle = color; g.lineWidth = w + 9 * px; g.setLineDash([]); g.stroke(p);
    };

    // Runs: white casing, then colour. Width grows a little with zoom like a painted map.
    for (const [r, p] of this.runPaths) {
      const isSel = sameSel(this.selected, { kind: 'run', run: r }), isHov = sameSel(this.hover, { kind: 'run', run: r });
      const wPx = s < this.t2 ? 1.6 + 1.2 * smooth(this.t1 * 0.75, this.t2, s) : Math.min(11, Math.max(3, r.width * s * 0.55));
      const w = wPx * px;
      if (isSel || isHov) hl(null, w, p, isSel ? 'rgba(255,196,120,.95)' : 'rgba(255,255,255,.9)');
      g.globalAlpha = runA * 0.85;
      g.setLineDash([]);
      g.strokeStyle = '#fbfaf6'; g.lineWidth = w + 2.2 * px; g.stroke(p);
      g.globalAlpha = (isSel || isHov) ? 1 : runA;
      g.strokeStyle = RUN_COLORS[r.difficulty] ?? '#fff';
      g.lineWidth = w;
      if (r.difficulty === 'double-black') g.setLineDash([7 * px, 4 * px]);
      g.stroke(p);
      if (r.difficulty === 'terrain-park' && s > this.t2) {
        g.setLineDash([1 * px, 9 * px]); g.strokeStyle = '#fff'; g.lineWidth = w * 0.5; g.stroke(p);
      }
    }
    g.setLineDash([]);

    // Lifts: chairs fade in with zoom; gondolas are always shown.
    const lifts = [...this.liftPaths].sort((a, b) => Number(isBigLift(a[0])) - Number(isBigLift(b[0])));
    for (const [l, p] of lifts) {
      const big = isBigLift(l);
      const isSel = sameSel(this.selected, { kind: 'lift', lift: l }), isHov = sameSel(this.hover, { kind: 'lift', lift: l });
      const a = big ? 1 : chairA;
      if (a < 0.02 && !isSel) continue;
      const w = (big ? 3.2 : 1.9) * px;
      if (isSel || isHov) hl(null, w, p, isSel ? 'rgba(255,196,120,.95)' : 'rgba(255,255,255,.9)');
      g.globalAlpha = a;
      g.strokeStyle = '#fff'; g.lineWidth = w + 2.4 * px; g.stroke(p);
      const col = big ? GONDOLA_COLOR : CHAIR_COLOR;
      g.strokeStyle = col; g.lineWidth = w; g.stroke(p);
      // Towers / cabins as little ticks along the line once zoomed in.
      if (s > this.t1) {
        const L = pathLength(l.path), step = Math.max(110, 26 * px);
        g.fillStyle = col;
        for (let d = step; d < L - step * 0.5; d += step) {
          const [x, z] = along(l.path, d / L);
          g.beginPath(); g.arc(x, z, (big ? 2.6 : 1.9) * px, 0, Math.PI * 2); g.fill();
        }
      }
      // Terminals.
      for (const [x, z] of [l.path[0], l.path[l.path.length - 1]]) {
        g.beginPath(); g.arc(x, z, (big ? 4.6 : 3.4) * px, 0, Math.PI * 2);
        g.fillStyle = '#fff'; g.fill(); g.lineWidth = 1.8 * px; g.strokeStyle = col; g.stroke();
      }
    }
    g.globalAlpha = 1;

    // LOD class drives label fades + legend hints.
    const lod = s >= this.t2 ? 2 : s >= this.t1 ? 1 : 0;
    if (lod !== this.lod) { this.lod = lod; this.el.dataset.lod = String(lod); }
    // Scale bar.
    const nice = [50, 100, 200, 250, 500, 1000, 2000, 5000];
    const m = nice.find((n) => n * s >= 70) ?? 5000;
    this.zoomReadout.innerHTML = `<i style="width:${(m * s).toFixed(0)}px"></i><span>${m >= 1000 ? m / 1000 + ' km' : m + ' m'}</span>`;
  }

  /** Cozy painted relief of the active terrain, cached per location. */
  private shade(): [HTMLCanvasElement, HTMLCanvasElement] {
    const cached = TrailMap.shadeCache.get(this.loc.id);
    if (cached) return cached;
    const t = this.ctx.world.terrain as TrailMapTerrain;
    const loc = this.loc;
    const N = 1024;
    const size = this.size;
    const sample = typeof t.baseHeight === 'function' ? (x: number, z: number) => t.baseHeight!(x, z) : (x: number, z: number) => t.heightAt(x, z);
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      H[j * N + i] = sample(((i + 0.5) / N - 0.5) * size, ((j + 0.5) / N - 0.5) * size);
    }
    const cv = document.createElement('canvas');
    cv.width = cv.height = N;
    const g = cv.getContext('2d')!;
    const im = g.createImageData(N, N);
    const cell = size / N;
    const lo = t.minHeight, hi = Math.max(t.maxHeight, lo + 1);
    const L = [-0.62, 0.6, -0.5];
    const ll = Math.hypot(L[0], L[1], L[2]);
    // Palette: warm sunlit snow, lavender shade, sage forest, mossy valley.
    const SNOW_LIT = [252, 249, 243], SNOW_SHADE = [168, 176, 214];
    const FOREST_LIT = [176, 202, 160], FOREST_SHADE = [98, 128, 112];
    const VALLEY_LIT = [214, 222, 196];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const hC = H[j * N + i];
      const hL = H[j * N + Math.max(0, i - 1)], hR = H[j * N + Math.min(N - 1, i + 1)];
      const hU = H[Math.max(0, j - 1) * N + i], hD = H[Math.min(N - 1, j + 1) * N + i];
      const nx = (hL - hR) / (2 * cell), nz = (hU - hD) / (2 * cell);
      const len = Math.hypot(nx, 1, nz);
      const lam = (nx * L[0] + L[1] + nz * L[2]) / (len * ll);
      const shade = Math.max(0, Math.min(1, 0.25 + lam * 0.9));
      const steep = 1 - 1 / len; // 0 flat .. ~1 cliff
      // Forest below tree line, thinning on steep rock.
      const forest = smooth(loc.treeLine + 80, loc.treeLine - 220, hC) * (1 - smooth(0.55, 0.8, steep)) * 0.75;
      const valley = smooth(lo + 160, lo, hC) * 0.5;
      const k = (j * N + i) * 4;
      for (let c = 0; c < 3; c++) {
        const snow = SNOW_SHADE[c] + (SNOW_LIT[c] - SNOW_SHADE[c]) * shade;
        const fo = FOREST_SHADE[c] + (FOREST_LIT[c] - FOREST_SHADE[c]) * shade;
        let v = snow + (fo - snow) * forest;
        v += (VALLEY_LIT[c] * (0.7 + 0.3 * shade) - v) * valley;
        im.data[k + c] = v;
      }
      im.data[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    // Contours on their own transparent layer: faint every 100 m, stronger every 500 m.
    const cc = document.createElement('canvas');
    cc.width = cc.height = N;
    const cg = cc.getContext('2d')!;
    const ci = cg.createImageData(N, N);
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
      const a = H[j * N + i], b = H[j * N + i + 1], c = H[(j + 1) * N + i];
      const step = (n: number) => Math.floor(a / n) !== Math.floor(b / n) || Math.floor(a / n) !== Math.floor(c / n);
      const alpha = step(500) ? 70 : step(100) ? 32 : 0;
      if (!alpha) continue;
      const k = (j * N + i) * 4;
      ci.data[k] = 60; ci.data[k + 1] = 70; ci.data[k + 2] = 110; ci.data[k + 3] = alpha;
    }
    cg.putImageData(ci, 0, 0);
    const out: [HTMLCanvasElement, HTMLCanvasElement] = [cv, cc];
    TrailMap.shadeCache.set(loc.id, out);
    return out;
  }

  /* ------------------------------ labels ------------------------------ */

  private addLabel(l: Omit<Label, 'w' | 'h' | 'visible' | 'box'> & { box?: HTMLElement }) {
    const lab: Label = { ...l, box: l.box ?? l.el, w: 0, h: 0, visible: false };
    this.labels.push(lab);
    this.labelLayer.append(lab.el);
  }

  private buildLabels() {
    const loc = this.loc;
    // Mountain / area names: zoomed out only.
    for (const a of MAP_AREAS[loc.id] ?? []) {
      const [x, z] = project(a.lat, a.lon, loc.lat, loc.lon);
      const el = h('div.cs-tmap-area', null, a.name, a.sub ? h('small', null, a.sub) : null);
      this.addLabel({ el, x, z, minLod: 0, maxLod: 1, prio: 100, pin: false, place: 'c' });
    }
    // Fast-travel spots (village, peaks, lodges...). Always shown as pins.
    for (const sp of loc.spawns.filter((s) => s.fastTravel !== false)) {
      const big = sp.kind === 'base' || sp.kind === 'peak';
      const text = h('span', null, sp.name);
      const el = h('button.cs-tmap-pin.k-' + (sp.kind ?? 'spot'), {
        type: 'button', title: `Fast travel to ${sp.name}`,
        onclick: (e: Event) => { e.stopPropagation(); this.on.spawn(sp); },
      }, h('i', { html: sp.kind === 'peak' ? ICONS.mountain : sp.kind === 'base' ? VILLAGE_ICON : sp.kind === 'lodge' ? LODGE_ICON : ICONS.pin }), text);
      this.addLabel({ el, box: text, x: sp.x, z: sp.z, minLod: 0, maxLod: 2, prio: big ? 95 : 88, pin: true, place: 'b' });
    }
    // Lodges that aren't already fast-travel pins.
    for (const lo of loc.lodges) {
      if (loc.spawns.some((s) => Math.hypot(s.x - lo.x, s.z - lo.z) < 200)) continue;
      const text = h('span', null, lo.name);
      const el = h('div.cs-tmap-pin.k-lodge', null, h('i', { html: LODGE_ICON }), text);
      this.addLabel({ el, box: text, x: lo.x, z: lo.z, minLod: 1, maxLod: 2, prio: 70, pin: true, place: 'b' });
    }
    // Lifts: gondolas from the start, chairs once zoomed in.
    for (const l of loc.lifts) {
      if (l.path.length < 2) continue;
      const big = isBigLift(l);
      const [x, z] = along(l.path, 0.5);
      const alts = [0.32, 0.68, 0.2, 0.8].map((t) => along(l.path, t));
      const sel: MapSelection = { kind: 'lift', lift: l };
      const el = h('button.cs-tmap-lift' + (big ? '.is-big' : ''), {
        type: 'button', onclick: (e: Event) => { e.stopPropagation(); this.pick(sel); },
      }, h('i', { html: ICONS.lift }), l.name);
      this.addLabel({ el, x, z, alts, minLod: big ? 0 : 1, maxLod: 2, prio: big ? 80 : 60, pin: false, place: 'c', sel });
    }
    // Runs: trail-sign labels when zoomed in. Longer runs win overlaps.
    const runs = loc.runs.filter((r) => r.path.length >= 2 && r.name);
    const maxLen = Math.max(1, ...runs.map((r) => pathLength(r.path)));
    for (const r of runs) {
      const L = pathLength(r.path);
      const sel: MapSelection = { kind: 'run', run: r };
      const info = DIFFICULTY_INFO[r.difficulty];
      const el = h('button.cs-tmap-run', {
        type: 'button', onclick: (e: Event) => { e.stopPropagation(); this.pick(sel); },
      }, h('i', { html: info?.svg ?? '' }), r.name);
      const [x, z] = along(r.path, 0.42);
      const alts = [0.25, 0.6, 0.75, 0.12].map((t) => along(r.path, t));
      this.addLabel({ el, x, z, alts, minLod: 2, maxLod: 2, prio: 20 + 20 * (L / maxLen), pin: false, place: 'c', sel });
    }
    this.labels.sort((a, b) => b.prio - a.prio);
  }

  private layoutLabels() {
    const placed: Array<[number, number, number, number]> = [];
    const M = 4;
    for (const l of this.labels) {
      if (!l.w) { l.w = l.box.offsetWidth; l.h = l.box.offsetHeight; }
      const inLod = this.lod >= l.minLod && this.lod <= l.maxLod;
      const isSel = !!l.sel && sameSel(l.sel, this.selected);
      const anchors: Array<[number, number]> = [[l.x, l.z], ...(l.alts ?? [])];
      let [sx, sy] = this.toScreen(l.x, l.z);
      let onScreen = false, show = false;
      for (const [ax, az] of anchors) {
        const [px, py] = this.toScreen(ax, az);
        const vis = px > -80 && px < this.W + 80 && py > -40 && py < this.H + 40;
        if (!vis) continue;
        if (!onScreen) { onScreen = true; sx = px; sy = py; }
        if (!inLod || !l.w) break;
        const x0 = px - l.w / 2, y0 = l.place === 'b' ? py + 10 : l.place === 'a' ? py - 10 - l.h : py - l.h / 2;
        const r: [number, number, number, number] = [x0 - M, y0 - M, x0 + l.w + M, y0 + l.h + M];
        const hit = placed.some((p) => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]);
        if (!hit || isSel) { placed.push(r); show = true; sx = px; sy = py; break; }
        if (l.pin) break; // pins don't move
      }
      if (!inLod) show = false;
      l.el.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`;
      if (l.pin) {
        // Pin dot stays; only the name hides on overlap.
        l.el.classList.toggle('is-hidden', !(inLod && onScreen));
        l.el.classList.toggle('is-quiet', inLod && onScreen && !show);
      } else {
        l.el.classList.toggle('is-hidden', !show);
      }
      l.visible = show;
    }
  }

  private legend(): HTMLElement {
    const sym = (d: keyof typeof DIFFICULTY_INFO, label: string) =>
      h('span', null, h('i', { html: DIFFICULTY_INFO[d].svg }), label);
    const line = (c: string, label: string, w = 3) =>
      h('span', null, h('b', { style: { background: c, height: w + 'px' } }), label);
    return h('div.cs-tmap-legend', null,
      sym('green', 'Easy'), sym('blue', 'Intermediate'), sym('black', 'Advanced'), sym('double-black', 'Expert'), sym('terrain-park', 'Park'),
      line(GONDOLA_COLOR, 'Gondola', 4), line(CHAIR_COLOR, 'Chairlift', 2),
      h('em', null, 'Scroll or pinch to zoom · drag to pan'));
  }

  /* ------------------------------ input ------------------------------ */

  private pick(sel: MapSelection) {
    const same = sameSel(sel, this.selected);
    this.setSelected(same ? null : sel, false);
    this.on.select(same ? null : sel);
  }

  private hitTest(px: number, py: number): MapSelection {
    const [wx, wz] = this.toWorld(px, py);
    const tol = 9 / this.view.s;
    let best: MapSelection = null, bd = tol;
    const s = this.view.s;
    for (const l of this.loc.lifts) {
      if (!isBigLift(l) && s < this.t1 * 0.8) continue;
      const d = distToPath(l.path, wx, wz) * 0.8; // lifts win ties
      if (d < bd) { bd = d; best = { kind: 'lift', lift: l }; }
    }
    if (s >= this.t1 * 0.75) for (const r of this.loc.runs) {
      const d = distToPath(r.path, wx, wz);
      if (d < bd) { bd = d; best = { kind: 'run', run: r }; }
    }
    return best;
  }

  private local(e: PointerEvent | WheelEvent | MouseEvent) {
    const r = this.el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  private bindInput() {
    const el = this.el;
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const p = this.local(e);
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      this.zoomBy(Math.exp(-dy * 0.0022), p.x, p.y);
    }, { passive: false });
    el.addEventListener('dblclick', (e) => {
      if ((e.target as HTMLElement).closest('button')) return;
      const p = this.local(e);
      this.zoomBy(e.shiftKey ? 0.5 : 2.2, p.x, p.y);
    });
    el.addEventListener('pointerdown', (e) => {
      if ((e.target as HTMLElement).closest('button')) return;
      el.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, this.local(e));
      this.dragMoved = 0;
      this.fling.vx = this.fling.vz = 0;
      this.lastMove = { t: performance.now(), ...this.local(e) };
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: this.target.s };
      }
      el.classList.add('is-drag');
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.local(e);
      const prev = this.pointers.get(e.pointerId);
      if (!prev) {
        const hov = this.hitTest(p.x, p.y);
        if (!sameSel(hov, this.hover)) { this.hover = hov; this.dirty = true; el.style.cursor = hov ? 'pointer' : ''; }
        return;
      }
      this.pointers.set(e.pointerId, p);
      if (this.pointers.size === 2 && this.pinch) {
        const [a, b] = [...this.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const f = (this.pinch.s * d / this.pinch.d) / this.target.s;
        this.zoomBy(f, (a.x + b.x) / 2, (a.y + b.y) / 2);
        this.dragMoved += 10;
        return;
      }
      const dx = p.x - prev.x, dy = p.y - prev.y;
      this.dragMoved += Math.abs(dx) + Math.abs(dy);
      const s = this.view.s;
      this.view.x -= dx / s; this.view.z -= dy / s;
      this.target.x = this.view.x; this.target.z = this.view.z;
      this.clampView(this.view); this.clampView(this.target);
      const now = performance.now(), dtm = Math.max(1, now - this.lastMove.t) / 1000;
      this.fling.vx = this.fling.vx * 0.6 + (-(p.x - this.lastMove.x) / s / dtm) * 0.4;
      this.fling.vz = this.fling.vz * 0.6 + (-(p.y - this.lastMove.y) / s / dtm) * 0.4;
      this.lastMove = { t: now, ...p };
      this.dirty = true;
    });
    const up = (e: PointerEvent) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.pinch = null;
      if (!this.pointers.size) {
        el.classList.remove('is-drag');
        if (performance.now() - this.lastMove.t > 80) this.fling.vx = this.fling.vz = 0;
        if (this.dragMoved < 5 && e.type === 'pointerup') {
          const p = this.local(e);
          const hit = this.hitTest(p.x, p.y);
          if (hit || this.selected) this.pick(hit ?? this.selected);
        }
      }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', () => { if (this.hover) { this.hover = null; this.dirty = true; } });
  }

  private onKey = (e: KeyboardEvent) => {
    const pan = 140 / this.target.s;
    switch (e.key) {
      case '+': case '=': this.zoomBy(1.6); break;
      case '-': case '_': this.zoomBy(1 / 1.6); break;
      case 'ArrowLeft': this.target.x -= pan; break;
      case 'ArrowRight': this.target.x += pan; break;
      case 'ArrowUp': this.target.z -= pan; break;
      case 'ArrowDown': this.target.z += pan; break;
      case 'Home': this.home(); break;
      default: return;
    }
    e.preventDefault();
    this.clampView(this.target);
  };
}

type TrailMapTerrain = GameContext['world']['terrain'] & { baseHeight?: (x: number, z: number) => number };

function sameSel(a: MapSelection, b: MapSelection) {
  if (!a || !b) return a === b;
  return a.kind === 'run' ? b.kind === 'run' && a.run === b.run : b.kind === 'lift' && a.lift === b.lift;
}

const VILLAGE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 20V11l5-4 5 4v9z"/><path d="M13 20v-7l4-3 4 3v7z"/><path d="M7 20v-4h2v4"/></svg>';
const LODGE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/><path d="M16 6V3h2v4.5"/></svg>';

/** Run / lift facts for the side panel. */
export function selectionFacts(ctx: GameContext, sel: Exclude<MapSelection, null>) {
  const path = sel.kind === 'run' ? sel.run.path : sel.lift.path;
  const t = ctx.world.terrain;
  const L = pathLength(path);
  const ys = path.map(([x, z]) => t.heightAt(x, z));
  const top = sel.kind === 'run' ? path[0] : path[path.length - 1];
  return { length: L, vertical: Math.abs(ys[0] - ys[ys.length - 1]), topY: Math.max(...ys), top, bottom: sel.kind === 'run' ? path[path.length - 1] : path[0] };
}
