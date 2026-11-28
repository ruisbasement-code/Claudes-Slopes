export * from './types';
export { g } from './geo';
import { WHISTLER } from './whistler';
import { STEVENS } from './stevens';
import type { ResortDef, RunDef } from './types';

export { WHISTLER, STEVENS };

/** Curated resorts keyed by world location id. */
export const RESORTS: Record<string, ResortDef> = {
  whistler: WHISTLER,
  stevens: STEVENS,
};

/** Curated named runs (lat/lon, full width) per location, for the world's fallback when OSM data is missing. */
export const CURATED_RUNS: Record<string, RunDef[]> = {
  whistler: WHISTLER.runs,
  stevens: STEVENS.runs,
};
