import type * as THREE from 'three';
import type { Difficulty, LiftDef, LodgeDef, RunDef, SpawnPoint, SurfaceType } from '../core/types';

/** Read-only terrain queries for physics, AI, placement, HUD. All units metres. */
export interface TerrainQuery {
  /** Side length of the square playable area, centred on (0,0). */
  readonly size: number;
  readonly minHeight: number;
  readonly maxHeight: number;
  /** Ground elevation (absolute metres above sea level == world Y). */
  heightAt(x: number, z: number): number;
  /** Unit surface normal. Pass `out` to avoid allocation. */
  normalAt(x: number, z: number, out?: THREE.Vector3): THREE.Vector3;
  /** Slope angle in degrees (0 = flat) of the exact surface incl. small bumps. */
  slopeAt(x: number, z: number): number;
  /** Slope of the mountain itself over ~16 m (ignores bumps); used for ratings. */
  terrainSlopeAt(x: number, z: number): number;
  /** 0..1, how groomed the snow is here (1 = middle of a groomed run). */
  groomFactor(x: number, z: number): number;
  /** Surface kind for friction / sound / particles. */
  surfaceAt(x: number, z: number): SurfaceType;
  /** Rating shown in the HUD: the run's rating when on a run, else derived from slope. */
  difficultyAt(x: number, z: number): Difficulty;
  /** The named run under (x,z), if any. */
  runAt(x: number, z: number): RunDef | null;
  inBounds(x: number, z: number, margin?: number): boolean;
  /** Ray vs terrain heightfield. Returns hit distance or null. */
  raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDist?: number): number | null;
}

export interface Obstacle {
  kind: 'tree' | 'rock' | 'building' | 'pylon';
  x: number; y: number; z: number;
  /** Collision cylinder radius and height. */
  radius: number;
  height: number;
}

export interface ObstacleQuery {
  /** Obstacles whose centre lies within r metres (XZ) of (x,z). */
  nearby(x: number, z: number, r: number, out?: Obstacle[]): Obstacle[];
  /** Register a dynamic/static collider (resort buildings, lift pylons...). */
  add(o: Obstacle): void;
}

export interface LocationDef {
  id: string;
  name: string;
  region: string;
  country: string;
  blurb: string;
  /** Approximate real centre, used for baked DEM + sun position. */
  lat: number;
  lon: number;
  /** Side length in metres of the playable square. */
  size: number;
  /** Is this a ski resort (has lifts / lodges)? */
  resort: boolean;
  spawns: SpawnPoint[];
  runs: RunDef[];
  lifts: LiftDef[];
  lodges: LodgeDef[];
  /** Baked heightfield in /terrain/<id>.bin (see tools/fetch-terrain.mjs). */
  heightmap?: string;
  /** Fallback procedural params if the heightmap is missing. */
  procedural?: { seed: number; base: number; amplitude: number; peaks: Array<[number, number, number]> };
  /** Snow line in metres; below it ground turns to rock/trees more. */
  treeLine: number;
  snowLine: number;
  /** Thumbnail for menus (path under public/). */
  thumbnail?: string;
}

export interface WorldAPI {
  readonly terrain: TerrainQuery;
  readonly obstacles: ObstacleQuery;
  readonly location: LocationDef;
  readonly locations: readonly LocationDef[];
  loadLocation(id: string, onProgress?: (p: number) => void): Promise<void>;
  /** Spawn resolved to world coordinates (y on the ground). */
  spawnPosition(spawnId?: string): { x: number; y: number; z: number; heading: number };
  /** Nearest safe place to put a rider near (x, z): groomed or gentle snow, clear of trees/rocks/buildings. */
  safeSpot(x: number, z: number, maxRadius?: number): { x: number; z: number };
  /** Scene groups other modules should add to (cleared on location change, except `persistent`). */
  readonly groups: { terrain: THREE.Group; props: THREE.Group; resort: THREE.Group; persistent: THREE.Group };
  /**
   * Supply curated runs/lifts/lodges (world X/Z) for a location. Called inside
   * loadLocation() before terrain + trees are built; returned fields replace baked data.
   */
  addLocationDataProvider(fn: (loc: LocationDef) => Partial<Pick<LocationDef, 'runs' | 'lifts' | 'lodges'>> | null | undefined): void;
  /** Flatten terrain pads (lift stations, plots) before the mesh is built; see Terrain.addPads. */
  addTerrainPadProvider(fn: (loc: LocationDef) => import('./Terrain').TerrainPad[] | null | undefined): void;
  /** Build full-detail terrain + trees around (x,z) now. Called automatically on player:teleport. */
  warmup(x: number, z: number): void;
  /** Heading (yaw) pointing straight down the fall line at (x,z). */
  downhillHeading(x: number, z: number): number;
  /** Normalised direction *towards* the sun. */
  readonly sunDirection: THREE.Vector3;
}
