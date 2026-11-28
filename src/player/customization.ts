/**
 * Character customization data. The UI thread builds the customize screen from
 * CUSTOMIZATION_SCHEMA and writes the result with setCharacterConfig(); the
 * config is persisted in settings.data.character and the in-game rider rebuilds
 * itself whenever it changes.
 */
import { settings } from '../core/Settings';

export type Equipment = 'ski' | 'snowboard';
export type Headwear = 'helmet' | 'beanie' | 'none';
export type Build = 'slim' | 'regular' | 'broad';
export type JacketStyle = 'shell' | 'puffer' | 'anorak';
export type Stance = 'regular' | 'goofy';

export interface CharacterConfig {
  name: string;
  equipment: Equipment;
  build: Build;
  /** Height multiplier, 0.9 .. 1.1 (1 = 1.78 m). */
  height: number;
  skinTone: string;
  hairColor: string;
  jacketStyle: JacketStyle;
  jacketColor: string;
  jacketAccent: string;
  pantsColor: string;
  gloveColor: string;
  bootColor: string;
  headwear: Headwear;
  headwearColor: string;
  goggleLens: string;
  backpack: boolean;
  skiColor: string;
  boardColor: string;
  /** Snowboard stance: regular = left foot forward. */
  stance: Stance;
}

export interface Swatch { value: string; label: string }

export type CustomizationField =
  | { id: keyof CharacterConfig; label: string; group: string; type: 'choice'; options: Array<{ value: string; label: string; icon?: string }> }
  | { id: keyof CharacterConfig; label: string; group: string; type: 'color'; options: Swatch[] }
  | { id: keyof CharacterConfig; label: string; group: string; type: 'slider'; min: number; max: number; step: number }
  | { id: keyof CharacterConfig; label: string; group: string; type: 'toggle' }
  | { id: keyof CharacterConfig; label: string; group: string; type: 'text'; maxLength: number };

const GEAR_COLORS: Swatch[] = [
  { value: '#f4ece1', label: 'Cream' },
  { value: '#e8796b', label: 'Cozy coral' },
  { value: '#f4b183', label: 'Peach' },
  { value: '#b8a4d9', label: 'Lavender' },
  { value: '#7fa8e0', label: 'Periwinkle' },
  { value: '#2f3b5c', label: 'Dusk navy' },
  { value: '#d7263d', label: 'Race red' },
  { value: '#f46036', label: 'Sunset orange' },
  { value: '#f2c14e', label: 'Mustard' },
  { value: '#3bb273', label: 'Pine green' },
  { value: '#1b998b', label: 'Glacier teal' },
  { value: '#2e86de', label: 'Sky blue' },
  { value: '#2e294e', label: 'Midnight' },
  { value: '#8e44ad', label: 'Ultraviolet' },
  { value: '#ff6fb5', label: 'Bubblegum' },
  { value: '#f5f5f0', label: 'Powder white' },
  { value: '#8a8d91', label: 'Slate grey' },
  { value: '#1c1c1e', label: 'Black' },
];

const PANTS_COLORS: Swatch[] = [
  { value: '#4f5f8a', label: 'Twilight blue' },
  { value: '#2f3b5c', label: 'Dusk navy' },
  { value: '#1c1c1e', label: 'Black' },
  { value: '#3a3f47', label: 'Charcoal' },
  { value: '#5b6b4f', label: 'Olive' },
  { value: '#c2b280', label: 'Sand' },
  { value: '#24435e', label: 'Navy' },
  { value: '#8a8d91', label: 'Slate grey' },
  { value: '#f5f5f0', label: 'White' },
  { value: '#d7263d', label: 'Red' },
  { value: '#2e86de', label: 'Blue' },
];

export const SKIN_TONES: Swatch[] = [
  { value: '#f6d7c3', label: 'Porcelain' },
  { value: '#eac0a0', label: 'Light' },
  { value: '#d6a07c', label: 'Medium' },
  { value: '#b97b56', label: 'Tan' },
  { value: '#8d5a3b', label: 'Brown' },
  { value: '#5c3a26', label: 'Deep' },
];

const LENS_COLORS: Swatch[] = [
  { value: '#ffc96b', label: 'Sunrise' },
  { value: '#ff8a00', label: 'Fire' },
  { value: '#2fa8ff', label: 'Ice blue' },
  { value: '#36d39a', label: 'Emerald' },
  { value: '#c86bff', label: 'Violet' },
  { value: '#ffd23f', label: 'Gold' },
  { value: '#202428', label: 'Smoke' },
];

/** Drives the customize screen: one entry per control, grouped into tabs. */
export const CUSTOMIZATION_SCHEMA: CustomizationField[] = [
  { id: 'name', label: 'Name', group: 'Rider', type: 'text', maxLength: 16 },
  { id: 'equipment', label: 'Ride', group: 'Rider', type: 'choice', options: [
    { value: 'ski', label: 'Skis', icon: 'ski' }, { value: 'snowboard', label: 'Snowboard', icon: 'snowboard' }] },
  { id: 'stance', label: 'Board stance', group: 'Rider', type: 'choice', options: [
    { value: 'regular', label: 'Regular' }, { value: 'goofy', label: 'Goofy' }] },
  { id: 'build', label: 'Build', group: 'Rider', type: 'choice', options: [
    { value: 'slim', label: 'Slim' }, { value: 'regular', label: 'Regular' }, { value: 'broad', label: 'Broad' }] },
  { id: 'height', label: 'Height', group: 'Rider', type: 'slider', min: 0.9, max: 1.1, step: 0.01 },
  { id: 'skinTone', label: 'Skin tone', group: 'Rider', type: 'color', options: SKIN_TONES },
  { id: 'hairColor', label: 'Hair', group: 'Rider', type: 'color', options: [
    { value: '#1c1714', label: 'Black' }, { value: '#3b2a20', label: 'Dark brown' }, { value: '#7a4a24', label: 'Brown' },
    { value: '#c58b4a', label: 'Auburn' }, { value: '#e4c27a', label: 'Blonde' }, { value: '#9a9a9a', label: 'Grey' }] },

  { id: 'jacketStyle', label: 'Jacket', group: 'Outfit', type: 'choice', options: [
    { value: 'shell', label: 'Shell' }, { value: 'puffer', label: 'Puffer' }, { value: 'anorak', label: 'Anorak' }] },
  { id: 'jacketColor', label: 'Jacket colour', group: 'Outfit', type: 'color', options: GEAR_COLORS },
  { id: 'jacketAccent', label: 'Accent colour', group: 'Outfit', type: 'color', options: GEAR_COLORS },
  { id: 'pantsColor', label: 'Pants colour', group: 'Outfit', type: 'color', options: PANTS_COLORS },
  { id: 'gloveColor', label: 'Gloves', group: 'Outfit', type: 'color', options: GEAR_COLORS },
  { id: 'bootColor', label: 'Boots', group: 'Outfit', type: 'color', options: GEAR_COLORS },
  { id: 'backpack', label: 'Backpack', group: 'Outfit', type: 'toggle' },

  { id: 'headwear', label: 'Headwear', group: 'Head', type: 'choice', options: [
    { value: 'helmet', label: 'Helmet' }, { value: 'beanie', label: 'Beanie' }, { value: 'none', label: 'None' }] },
  { id: 'headwearColor', label: 'Headwear colour', group: 'Head', type: 'color', options: GEAR_COLORS },
  { id: 'goggleLens', label: 'Goggle lens', group: 'Head', type: 'color', options: LENS_COLORS },

  { id: 'skiColor', label: 'Ski colour', group: 'Gear', type: 'color', options: GEAR_COLORS },
  { id: 'boardColor', label: 'Board colour', group: 'Gear', type: 'color', options: GEAR_COLORS },
];

export const DEFAULT_CHARACTER: CharacterConfig = {
  name: 'Rider',
  equipment: 'ski',
  build: 'regular',
  height: 1,
  skinTone: '#c68863',
  hairColor: '#3b2a20',
  jacketStyle: 'shell',
  jacketColor: '#e8796b',
  jacketAccent: '#2f3b5c',
  pantsColor: '#4f5f8a',
  gloveColor: '#2f3b5c',
  bootColor: '#f5f5f0',
  headwear: 'beanie',
  headwearColor: '#f4ece1',
  goggleLens: '#ffc96b',
  backpack: false,
  skiColor: '#7fa8e0',
  boardColor: '#7fa8e0',
  stance: 'regular',
};

/** Ready-made looks for the customize screen ("Presets" row). */
export const CHARACTER_PRESETS: Array<{ id: string; label: string; config: Partial<CharacterConfig> }> = [
  { id: 'classic', label: 'Patroller', config: { equipment: 'ski', jacketColor: '#d7263d', jacketAccent: '#f5f5f0', pantsColor: '#1c1c1e', headwear: 'helmet', headwearColor: '#1c1c1e', goggleLens: '#ff8a00', skiColor: '#d7263d', backpack: true } },
  { id: 'park', label: 'Park rat', config: { equipment: 'snowboard', jacketStyle: 'anorak', jacketColor: '#3bb273', jacketAccent: '#f2c14e', pantsColor: '#c2b280', headwear: 'beanie', headwearColor: '#f46036', goggleLens: '#c86bff', boardColor: '#8e44ad', backpack: false } },
  { id: 'freeride', label: 'Big mountain', config: { equipment: 'ski', jacketStyle: 'shell', jacketColor: '#f46036', jacketAccent: '#2e294e', pantsColor: '#24435e', headwear: 'helmet', headwearColor: '#f5f5f0', goggleLens: '#2fa8ff', skiColor: '#1c1c1e', backpack: true } },
  { id: 'retro', label: 'Retro', config: { equipment: 'ski', jacketStyle: 'puffer', jacketColor: '#ff6fb5', jacketAccent: '#1b998b', pantsColor: '#f5f5f0', headwear: 'beanie', headwearColor: '#1b998b', goggleLens: '#ffd23f', skiColor: '#f2c14e', backpack: false } },
  { id: 'stealth', label: 'Stealth', config: { equipment: 'snowboard', jacketStyle: 'puffer', jacketColor: '#1c1c1e', jacketAccent: '#8a8d91', pantsColor: '#1c1c1e', headwear: 'helmet', headwearColor: '#1c1c1e', goggleLens: '#202428', boardColor: '#1c1c1e', backpack: false } },
];

/**
 * Current config (defaults merged with the saved one). Also understands the
 * Customize screen's short keys (src/ui/screens/CustomizeScreen.ts):
 * body 'a'|'b', helmetColor, goggleColor, gearColor.
 */
export function getCharacterConfig(): CharacterConfig {
  const raw = (settings.data.character ?? {}) as Record<string, unknown>;
  const cfg: CharacterConfig = { ...DEFAULT_CHARACTER, ...(raw as Partial<CharacterConfig>) };
  const str = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string) : undefined);
  if (str('body') === 'a') cfg.build = raw.build ? cfg.build : 'regular';
  if (str('body') === 'b') cfg.build = 'slim';
  if (str('helmetColor')) cfg.headwearColor = str('helmetColor')!;
  if (str('goggleColor')) cfg.goggleLens = str('goggleColor')!;
  if (str('gearColor')) { cfg.skiColor = raw.skiColor ? cfg.skiColor : str('gearColor')!; cfg.boardColor = raw.boardColor ? cfg.boardColor : str('gearColor')!; }
  if (cfg.equipment !== 'ski' && cfg.equipment !== 'snowboard') cfg.equipment = 'ski';
  cfg.height = Math.min(1.1, Math.max(0.9, Number(cfg.height) || 1));
  return cfg;
}

/** Merge a partial change, persist, and let the rider rebuild (emits settings:changed 'character'). */
export function setCharacterConfig(patch: Partial<CharacterConfig>): CharacterConfig {
  const next = { ...getCharacterConfig(), ...patch };
  settings.set('character', next);
  return next;
}

export function applyPreset(id: string): CharacterConfig {
  const p = CHARACTER_PRESETS.find((x) => x.id === id);
  return setCharacterConfig(p ? p.config : {});
}

export function randomCharacter(): CharacterConfig {
  const pick = <T>(a: T[]) => a[(Math.random() * a.length) | 0];
  const choice = (id: keyof CharacterConfig) => {
    const f = CUSTOMIZATION_SCHEMA.find((x) => x.id === id);
    return f && 'options' in f ? pick(f.options as Array<{ value: string }>).value : undefined;
  };
  const patch: Partial<CharacterConfig> = {};
  for (const f of CUSTOMIZATION_SCHEMA) {
    if (f.type === 'color' || f.type === 'choice') (patch as any)[f.id] = choice(f.id);
    else if (f.type === 'toggle') (patch as any)[f.id] = Math.random() < 0.4;
    else if (f.type === 'slider') (patch as any)[f.id] = +(f.min + Math.random() * (f.max - f.min)).toFixed(2);
  }
  return setCharacterConfig(patch);
}
