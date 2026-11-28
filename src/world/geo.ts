/** Local tangent-plane projection used by both the bake tool and runtime. */
export const M_PER_DEG_LAT = 110574;
export function mPerDegLon(lat: number) { return 111320 * Math.cos((lat * Math.PI) / 180); }

/** lat/lon -> world [x, z] relative to a location centre (x east, z south). */
export function project(lat: number, lon: number, lat0: number, lon0: number): [number, number] {
  return [(lon - lon0) * mPerDegLon(lat0), -(lat - lat0) * M_PER_DEG_LAT];
}

export function unproject(x: number, z: number, lat0: number, lon0: number): [number, number] {
  return [lat0 - z / M_PER_DEG_LAT, lon0 + x / mPerDegLon(lat0)];
}
