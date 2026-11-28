export * from './types';
export { g } from './geo';
import { WHISTLER } from './whistler';
import type { ResortDef, RunDef } from './types';

export { WHISTLER };

/** Curated resorts keyed by world location id. */
export const RESORTS: Record<string, ResortDef> = {
  whistler: WHISTLER,
};

/** Curated named runs (lat/lon, full width) per location, for the world's fallback when OSM data is missing. */
export const CURATED_RUNS: Record<string, RunDef[]> = {
  whistler: WHISTLER.runs,
};
