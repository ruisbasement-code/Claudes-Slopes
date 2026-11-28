import type { LocationDef } from '../WorldAPI';
import type { SpawnPoint } from '../../core/types';
import { project } from '../geo';

type SpawnLL = Omit<SpawnPoint, 'x' | 'z'> & { lat: number; lon: number };

function def(d: Omit<LocationDef, 'spawns' | 'runs' | 'lifts' | 'lodges'> & { spawns: SpawnLL[] }): LocationDef {
  return {
    ...d,
    heightmap: d.heightmap ?? `terrain/${d.id}.bin`,
    spawns: d.spawns.map(({ lat, lon, ...s }) => {
      const [x, z] = project(lat, lon, d.lat, d.lon);
      return { ...s, x, z, fastTravel: s.fastTravel ?? true };
    }),
    // Filled at load time from the baked terrain/<id>.json (OpenStreetMap pistes + lifts).
    runs: [],
    lifts: [],
    lodges: [],
  };
}

// Whistler Blackcomb only for now, so it can be polished first. The other
// locations (Stevens Pass, Everest, Chamonix, Zermatt, Niseko) are in git history.
export const LOCATIONS: LocationDef[] = [
  def({
    id: 'whistler', name: 'Whistler Blackcomb', region: 'British Columbia', country: 'Canada', resort: true,
    blurb: 'Two giant mountains, 200+ marked runs, glaciers and endless tree skiing above the village.',
    lat: 50.088, lon: -122.91, size: 12000, treeLine: 1800, snowLine: 600,
    spawns: [
      { id: 'roundhouse', name: 'Roundhouse Lodge', lat: 50.0675, lon: -122.9468, kind: 'lodge' },
      { id: 'whistler-peak', name: 'Whistler Peak', lat: 50.0592, lon: -122.9568, kind: 'peak' },
      { id: 'blackcomb-peak', name: 'Blackcomb Peak', lat: 50.0896, lon: -122.8781, kind: 'peak' },
      { id: 'blackcomb-glacier', name: 'Blackcomb Glacier', lat: 50.0864, lon: -122.8640, kind: 'viewpoint' },
      { id: 'rendezvous', name: 'Rendezvous Lodge', lat: 50.0856, lon: -122.8970, kind: 'lodge' },
      { id: 'village', name: 'Whistler Village', lat: 50.1135, lon: -122.9530, kind: 'base' },
    ],
  }),
];

export function getLocation(id: string): LocationDef | undefined {
  return LOCATIONS.find((l) => l.id === id);
}
