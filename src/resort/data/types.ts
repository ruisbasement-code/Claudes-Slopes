/**
 * Curated resort data. Positions are real-world WGS84 lat/lon with real
 * elevations in metres; src/world/geo.project() turns them into world X/Z.
 * Used to enrich the OSM lifts/lodges (seats, speed, colours, menus) and as a
 * fallback when the baked OSM data is missing.
 */
import type { Difficulty } from '../../core/types';
export type { Difficulty };

export type LiftKind = 'gondola' | 'chair' | 'tbar' | 'carpet';

export interface GeoPoint {
  lat: number;
  lon: number;
  /** Real elevation (m). Used for vertical scale and as a fallback height. */
  ele?: number;
}

export interface LiftDef {
  id: string;
  name: string;
  kind: LiftKind;
  /** Seats per carrier (chairs) or cabin capacity (gondolas). */
  seats: number;
  /** Line speed in m/s (real detachables ~5 m/s, fixed-grip ~2.3 m/s). */
  speed: number;
  bottom: GeoPoint;
  top: GeoPoint;
  /** Optional intermediate angle stations (e.g. Village Gondola mid-station). */
  via?: GeoPoint[];
  /** Detachable lifts slow down in the terminals. */
  detachable: boolean;
  /** Cabin / chair accent colour. */
  color: number;
}

export interface RunDef {
  id: string;
  name: string;
  difficulty: Difficulty;
  /** Average groomed width in metres. */
  width: number;
  groomed: boolean;
  /** Centre line from top to bottom. */
  path: GeoPoint[];
}

export interface LodgeDef {
  id: string;
  name: string;
  at: GeoPoint;
  /** Yaw of the front door in radians (0 = door faces +z / south). */
  facing: number;
  /** Menu shown at the counter. */
  menu: MenuItem[];
  style: 'alpine' | 'modern' | 'hut';
}

export interface MenuItem {
  name: string;
  price: number;
  /** Seconds the eating animation lasts. */
  eatTime: number;
  /** Visual for the plate. */
  dish: 'burger' | 'chili' | 'poutine' | 'pizza' | 'soup' | 'cocoa' | 'waffle' | 'noodles';
}

export interface ResortDef {
  id: string;
  name: string;
  lifts: LiftDef[];
  runs: RunDef[];
  lodges: LodgeDef[];
}

