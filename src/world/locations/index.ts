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
  def({
    id: 'stevens', name: 'Stevens Pass', region: 'Washington', country: 'USA', resort: true,
    blurb: 'Cascade crest classic: night skiing, steep chutes off Cowboy Mountain and deep PNW snow.',
    lat: 47.738, lon: -121.088, size: 6000, treeLine: 1700, snowLine: 500,
    spawns: [
      { id: 'base', name: 'Granite Peaks Lodge', lat: 47.7448, lon: -121.0890, kind: 'base' },
      { id: 'cowboy', name: 'Cowboy Mountain', lat: 47.7322, lon: -121.1023, kind: 'peak' },
      { id: 'big-chief', name: 'Big Chief Mountain', lat: 47.7374, lon: -121.0806, kind: 'peak' },
    ],
  }),
  def({
    id: 'everest', name: 'Mount Everest', region: 'Khumbu, Himalaya', country: 'Nepal / China', resort: false,
    blurb: 'The roof of the world. Thin air, blue ice and the longest descent you will ever attempt.',
    lat: 27.982, lon: 86.895, size: 14000, treeLine: 0, snowLine: 5200,
    spawns: [
      { id: 'summit', name: 'Summit 8,849 m', lat: 27.9881, lon: 86.9250, kind: 'peak' },
      { id: 'south-col', name: 'South Col', lat: 27.9730, lon: 86.9300, kind: 'viewpoint' },
      { id: 'western-cwm', name: 'Western Cwm', lat: 27.9780, lon: 86.8950, kind: 'viewpoint' },
      { id: 'base-camp', name: 'Base Camp', lat: 28.0025, lon: 86.8528, kind: 'base' },
    ],
  }),
  def({
    id: 'chamonix', name: 'Chamonix Mont-Blanc', region: 'Haute-Savoie', country: 'France', resort: false,
    blurb: 'The birthplace of extreme skiing: the Vallée Blanche from the Aiguille du Midi down the Mer de Glace.',
    lat: 45.900, lon: 6.905, size: 12000, treeLine: 2000, snowLine: 1100,
    spawns: [
      { id: 'midi', name: 'Aiguille du Midi', lat: 45.8784, lon: 6.8865, kind: 'peak' },
      { id: 'vallee-blanche', name: 'Vallée Blanche', lat: 45.8780, lon: 6.9150, kind: 'viewpoint' },
      { id: 'mer-de-glace', name: 'Mer de Glace', lat: 45.9150, lon: 6.9300, kind: 'viewpoint' },
      { id: 'town', name: 'Chamonix', lat: 45.9237, lon: 6.8694, kind: 'base' },
    ],
  }),
  def({
    id: 'zermatt', name: 'Zermatt Matterhorn', region: 'Valais', country: 'Switzerland', resort: false,
    blurb: 'Glacier skiing beneath the Matterhorn, from Klein Matterhorn at 3,883 m down to the village.',
    lat: 45.982, lon: 7.718, size: 13000, treeLine: 2200, snowLine: 1600,
    spawns: [
      { id: 'klein-matterhorn', name: 'Klein Matterhorn', lat: 45.9380, lon: 7.7403, kind: 'peak' },
      { id: 'trockener-steg', name: 'Trockener Steg', lat: 45.9620, lon: 7.7240, kind: 'lodge' },
      { id: 'schwarzsee', name: 'Schwarzsee', lat: 45.9930, lon: 7.7080, kind: 'viewpoint' },
      { id: 'village', name: 'Zermatt', lat: 46.0207, lon: 7.7491, kind: 'base' },
    ],
  }),
  def({
    id: 'niseko', name: 'Niseko Annupuri', region: 'Hokkaido', country: 'Japan', resort: false,
    blurb: 'Bottomless Japanese powder and birch glades on a volcano facing Mount Yotei.',
    lat: 42.865, lon: 140.675, size: 7000, treeLine: 1000, snowLine: 0,
    spawns: [
      { id: 'summit', name: 'Annupuri Summit', lat: 42.8751, lon: 140.6591, kind: 'peak' },
      { id: 'grand-hirafu', name: 'Grand Hirafu side', lat: 42.8570, lon: 140.7000, kind: 'base' },
      { id: 'annupuri-base', name: 'Annupuri Base', lat: 42.8530, lon: 140.6560, kind: 'base' },
    ],
  }),
];

export function getLocation(id: string): LocationDef | undefined {
  return LOCATIONS.find((l) => l.id === id);
}
