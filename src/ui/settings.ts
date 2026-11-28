/** Labels and grouping for the core input actions (see DEFAULT_KEYS in src/core/Settings.ts). */

export const ACTION_LABELS: Record<string, string> = {
  forward: 'Lean forward / Walk',
  back: 'Brake / Backflip in air',
  left: 'Carve left',
  right: 'Carve right',
  jump: 'Jump (hold to charge)',
  crouch: 'Crouch / Tuck',
  camera: 'First / third person',
  checkpoint: 'Set checkpoint',
  gotoCheckpoint: 'Go to checkpoint',
  reset: 'Reset to safe spot',
  map: 'Map & fast travel',
  interact: 'Interact / board lift',
  toggleSkis: 'Take off / put on skis',
  pause: 'Pause',
  skip: 'Skip / time-lapse lift',
};

export const ACTION_GROUPS: { title: string; actions: string[] }[] = [
  { title: 'Riding', actions: ['forward', 'back', 'left', 'right', 'crouch', 'jump'] },
  { title: 'Mountain', actions: ['checkpoint', 'gotoCheckpoint', 'reset', 'toggleSkis', 'interact', 'skip'] },
  { title: 'Interface', actions: ['camera', 'map', 'pause'] },
];

export type Quality = 'low' | 'medium' | 'high' | 'ultra';

export const GRAPHICS_PRESETS: Record<Quality, { shadows: boolean; viewDistance: number; resolutionScale: number; postFX: boolean; vegetationDensity: number }> = {
  low: { shadows: false, viewDistance: 0.6, resolutionScale: 0.6, postFX: false, vegetationDensity: 0.4 },
  medium: { shadows: true, viewDistance: 0.85, resolutionScale: 0.8, postFX: true, vegetationDensity: 0.7 },
  high: { shadows: true, viewDistance: 1, resolutionScale: 1, postFX: true, vegetationDensity: 1 },
  ultra: { shadows: true, viewDistance: 1.6, resolutionScale: 1, postFX: true, vegetationDensity: 1.4 },
};

/** Human readable label for a KeyboardEvent.code. */
export function keyLabel(code: string | undefined): string {
  if (!code) return '—';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  const map: Record<string, string> = {
    Space: 'Space', ShiftLeft: 'L Shift', ShiftRight: 'R Shift', ControlLeft: 'L Ctrl', ControlRight: 'R Ctrl',
    AltLeft: 'L Alt', AltRight: 'R Alt', Escape: 'Esc', Tab: 'Tab', Enter: 'Enter', Backspace: 'Backspace',
    ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', CapsLock: 'Caps',
  };
  return map[code] ?? code;
}
