import type { GeoPoint } from './types';

/** Shorthand for authoring: g(lat, lon, ele). */
export const g = (lat: number, lon: number, ele?: number): GeoPoint => ({ lat, lon, ele });
