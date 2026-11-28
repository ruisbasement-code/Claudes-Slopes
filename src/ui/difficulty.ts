import type { Difficulty } from '../core/types';

/** North American trail-rating symbols, plus park and off-piste. */
export const DIFFICULTY_INFO: Record<Difficulty | 'off-piste', { label: string; svg: string }> = {
  green: { label: 'Beginner', svg: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="#2bb24c" stroke="#fff" stroke-width="2"/></svg>' },
  blue: { label: 'Intermediate', svg: '<svg viewBox="0 0 30 30"><rect x="5" y="5" width="20" height="20" rx="2" fill="#1f6feb" stroke="#fff" stroke-width="2"/></svg>' },
  black: { label: 'Advanced', svg: '<svg viewBox="0 0 30 30"><rect x="7" y="7" width="16" height="16" fill="#111" stroke="#fff" stroke-width="2" transform="rotate(45 15 15)"/></svg>' },
  'double-black': {
    label: 'Expert',
    svg: '<svg viewBox="0 0 30 30"><g stroke="#fff" stroke-width="1.6" fill="#111"><rect x="2" y="9" width="11" height="11" transform="rotate(45 7.5 14.5)"/><rect x="16" y="9" width="11" height="11" transform="rotate(45 21.5 14.5)"/></g></svg>',
  },
  'terrain-park': { label: 'Terrain park', svg: '<svg viewBox="0 0 30 30"><rect x="4" y="6" width="22" height="18" rx="4" fill="#ff8a00" stroke="#fff" stroke-width="2"/><path d="M9 19h12M11 19c0-4 8-4 8 0" stroke="#fff" stroke-width="2" fill="none"/></svg>' },
  'off-piste': { label: 'Off-piste', svg: '<svg viewBox="0 0 30 30"><path d="M15 3L28 26H2z" fill="#f4d03f" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M15 11v7M15 21v.5" stroke="#111" stroke-width="2.4" stroke-linecap="round"/></svg>' },
};

export const DIFFICULTY_NAMES: Record<Difficulty | 'off-piste', string> = {
  green: 'Green circle',
  blue: 'Blue square',
  black: 'Black diamond',
  'double-black': 'Double black',
  'terrain-park': 'Park',
  'off-piste': 'Backcountry',
};
