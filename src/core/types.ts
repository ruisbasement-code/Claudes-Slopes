/**
 * Shared types for every module. Coordinates: metres, Y up, X east, Z south
 * (Three.js default). The terrain of the active location is centred on (0,0).
 */
import type { Vector3 } from 'three';

export type Difficulty = 'green' | 'blue' | 'black' | 'double-black' | 'terrain-park';

export type SurfaceType = 'groomed' | 'powder' | 'ice' | 'packed' | 'rock' | 'trail' | 'tree';

export type GameMode = 'boot' | 'menu' | 'loading' | 'playing' | 'paused' | 'map' | 'lift' | 'lodge';

/** What the player is currently doing. Owned and written by src/player. */
export type LocomotionMode = 'ski' | 'snowboard' | 'walk' | 'air' | 'ragdoll' | 'lift' | 'lodge';

export type CameraMode = 'first' | 'third';

export interface PlayerState {
  position: Vector3;
  velocity: Vector3;
  /** Yaw in radians, 0 = facing -Z (north). */
  heading: number;
  speedKmh: number;
  grounded: boolean;
  mode: LocomotionMode;
  equipment: 'ski' | 'snowboard';
  cameraMode: CameraMode;
  /**
   * 0..1 "hurt" level from obstacle hits / bad landings. The renderer turns the
   * screen grey/red as this rises; the player module should decay it over time.
   */
  impact: number;
  /** Altitude above sea level in metres (for HUD). */
  altitude: number;
}

export interface SpawnPoint {
  id: string;
  name: string;
  /** World X/Z; Y is resolved from the terrain. */
  x: number;
  z: number;
  heading?: number;
  /** Shown on the fast-travel map. */
  fastTravel?: boolean;
  kind?: 'peak' | 'base' | 'lodge' | 'lift' | 'viewpoint';
}

export interface RunDef {
  id: string;
  name: string;
  difficulty: Difficulty;
  /** Centre line, world X/Z, top to bottom. */
  path: Array<[number, number]>;
  /** Half width in metres. */
  width: number;
  groomed?: boolean;
}

export interface LiftDef {
  id: string;
  name: string;
  type: 'chair' | 'gondola' | 'tbar' | 'tram';
  /** Bottom then top station, world X/Z (Y from terrain). Mid towers optional. */
  path: Array<[number, number]>;
  seats?: number;
  /** Ride speed in m/s. */
  speed?: number;
}

export interface LodgeDef {
  id: string;
  name: string;
  x: number;
  z: number;
  heading?: number;
}

export interface CheckpointData {
  id: string;
  position: [number, number, number];
  heading: number;
  locationId: string;
  createdAt: number;
  kind: 'checkpoint' | 'safe';
}

/**
 * Set by src/resort while the player rides a lift or is inside a lodge
 * (state.anchor). While it is non-null the player module must:
 *  - stop its own physics and leave state.player.position to follow the anchor,
 *  - place the character root at `position` with yaw `heading` and play `pose`,
 *  - keep owning the camera (first person: free look around from the head, so the
 *    rider sees their body/skis on the chair; third person: orbit the anchor),
 *  - set state.player.mode to 'lift' or 'lodge' (src/resort uses that as the ack;
 *    without it, src/resort drives a fallback camera itself).
 * `velocity` is the anchor's velocity (m/s), use it for walk-cycle speed indoors.
 * Movement input indoors is read by src/resort relative to engine.camera's yaw.
 */
export type AnchorPose = 'sit' | 'stand' | 'tbar' | 'walk' | 'idle' | 'eat' | 'carry';

export interface PlayerAnchor {
  kind: 'lift' | 'lodge';
  position: Vector3;
  /** Yaw in radians, same convention as PlayerState.heading. */
  heading: number;
  /** Optional body pitch/roll (lift chairs swing a little). */
  pitch?: number;
  roll?: number;
  velocity: Vector3;
  pose: AnchorPose;
  /** Skis/board stay on for lifts; false indoors (carried / left at the door). */
  equipmentOn: boolean;
  /** Prop held in the hands (tray, fork) for 'carry' / 'eat'. */
  holding?: 'tray' | 'fork' | 'cup' | null;
}
