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
      // Each spot sits on a groomed run or flat lift deck; world.safeSpot() nudges
      // the rider clear of trees, rocks and buildings on arrival.
      { id: 'roundhouse', name: 'Roundhouse Lodge', lat: 50.0675, lon: -122.9468, kind: 'lodge' },
      { id: 'whistler-peak', name: 'Whistler Peak', lat: 50.0597, lon: -122.9553, kind: 'peak' },
      { id: 'blackcomb-peak', name: '7th Heaven (Horstman Hut)', lat: 50.0826, lon: -122.8695, kind: 'peak' },
      { id: 'blackcomb-glacier', name: 'Blackcomb Glacier', lat: 50.0700, lon: -122.8565, kind: 'viewpoint' },
      { id: 'rendezvous', name: 'Rendezvous Lodge', lat: 50.0856, lon: -122.8970, kind: 'lodge' },
      { id: 'glacier-creek', name: 'Glacier Creek', lat: 50.0762, lon: -122.8868, kind: 'lift' },
      { id: 'crystal', name: 'Crystal Ridge', lat: 50.0945, lon: -122.8840, kind: 'lift' },
      { id: 'symphony', name: 'Symphony Bowl', lat: 50.0562, lon: -122.9300, kind: 'lift' },
      { id: 'creekside', name: 'Whistler Creekside', lat: 50.0953, lon: -122.9872, kind: 'base' },
      { id: 'village', name: 'Whistler Village', lat: 50.1152, lon: -122.9548, kind: 'base' },
    ],
  }),
];

export function getLocation(id: string): LocationDef | undefined {
  return LOCATIONS.find((l) => l.id === id);
}
