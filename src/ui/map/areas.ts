/**
 * Big area names painted onto the trail map when zoomed out (mountain names,
 * valleys). UI-only flavour; runs, lifts, lodges and spawns come from the
 * location data so the map follows whatever the world and resort modules load.
 */
export interface MapArea {
  name: string;
  lat: number;
  lon: number;
  /** Optional smaller line under the name. */
  sub?: string;
}

export const MAP_AREAS: Record<string, MapArea[]> = {
  whistler: [
    { name: 'Whistler Mountain', lat: 50.0700, lon: -122.9560, sub: '2182 m' },
    { name: 'Blackcomb Mountain', lat: 50.0830, lon: -122.8760, sub: '2284 m' },
    { name: 'Fitzsimmons Creek', lat: 50.0990, lon: -122.9370 },
  ],
};
