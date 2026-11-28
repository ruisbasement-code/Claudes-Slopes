import { bus } from './EventBus';

export type Quality = 'low' | 'medium' | 'high' | 'ultra';

export interface SettingsData {
  graphics: {
    quality: Quality;
    shadows: boolean;
    /** Draw distance multiplier 0.5..2 */
    viewDistance: number;
    /** Render scale 0.5..1 (multiplied by devicePixelRatio, capped at 2). */
    resolutionScale: number;
    postFX: boolean;
    fov: number;
    vegetationDensity: number;
  };
  controls: {
    mouseSensitivity: number;
    invertY: boolean;
    /** action -> KeyboardEvent.code */
    keys: Record<string, string>;
  };
  audio: { master: number; music: number; sfx: number };
  character: Record<string, unknown>;
}

export const DEFAULT_KEYS: Record<string, string> = {
  forward: 'KeyW',
  back: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
  jump: 'Space',
  crouch: 'ShiftLeft',
  camera: 'KeyC',
  checkpoint: 'KeyF',
  gotoCheckpoint: 'KeyR',
  reset: 'Backspace',
  map: 'KeyM',
  interact: 'KeyE',
  toggleSkis: 'KeyT',
  pause: 'Escape',
  skip: 'Tab',
};

const DEFAULTS: SettingsData = {
  graphics: { quality: 'high', shadows: true, viewDistance: 1, resolutionScale: 1, postFX: true, fov: 70, vegetationDensity: 1 },
  controls: { mouseSensitivity: 1, invertY: false, keys: { ...DEFAULT_KEYS } },
  audio: { master: 0.8, music: 0.5, sfx: 0.8 },
  character: {},
};

const KEY = 'claudes-slopes.settings.v1';

function merge<T>(base: T, over: any): T {
  if (!over || typeof over !== 'object') return base;
  const out: any = Array.isArray(base) ? [...(base as any)] : { ...base };
  for (const k of Object.keys(over)) {
    const b = (base as any)[k];
    out[k] = b && typeof b === 'object' && !Array.isArray(b) ? merge(b, over[k]) : over[k];
  }
  return out;
}

class SettingsStore {
  data: SettingsData;
  constructor() {
    let saved: any = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { /* ignore */ }
    this.data = merge(structuredClone(DEFAULTS), saved);
  }
  get graphics() { return this.data.graphics; }
  get controls() { return this.data.controls; }
  /** set('graphics.quality', 'low') — persists and emits settings:changed. */
  set(path: string, value: unknown) {
    const parts = path.split('.');
    let o: any = this.data;
    for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]] ??= {};
    o[parts[parts.length - 1]] = value;
    this.save();
    bus.emit('settings:changed', { path });
  }
  reset(section?: keyof SettingsData) {
    if (section) (this.data as any)[section] = structuredClone(DEFAULTS[section]);
    else this.data = structuredClone(DEFAULTS);
    this.save();
    bus.emit('settings:changed', { path: section ?? '*' });
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* ignore */ } }
}

export const settings = new SettingsStore();
