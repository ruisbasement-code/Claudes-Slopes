import { bus } from './EventBus';
import { state } from './GameState';
import type { CheckpointData } from './types';

/**
 * Checkpoints (player-set, key F) and Safe Spots (auto-recorded by the player
 * module whenever the rider is grounded, slow-ish and on safe terrain).
 * "Reset player" goes to the most recent safe spot.
 */
class SaveServiceImpl {
  private checkpoints: CheckpointData[] = [];
  private safe: CheckpointData[] = [];
  private lastSafeAt = -Infinity;
  private seq = 0;

  setCheckpoint(pos: { x: number; y: number; z: number }, heading: number): CheckpointData {
    const cp = this.make(pos, heading, 'checkpoint');
    this.checkpoints.push(cp);
    if (this.checkpoints.length > 20) this.checkpoints.shift();
    bus.emit('checkpoint:set', cp);
    return cp;
  }

  /** Call often; it rate-limits itself (minIntervalSec). */
  recordSafeSpot(pos: { x: number; y: number; z: number }, heading: number, minIntervalSec = 3) {
    if (state.time - this.lastSafeAt < minIntervalSec) return;
    this.lastSafeAt = state.time;
    this.safe.push(this.make(pos, heading, 'safe'));
    if (this.safe.length > 30) this.safe.shift();
  }

  latestCheckpoint(): CheckpointData | null {
    return [...this.checkpoints].reverse().find((c) => c.locationId === state.locationId) ?? null;
  }

  /** Most recent safe spot in this location; `skip` steps further back (e.g. if last one was bad). */
  latestSafeSpot(skip = 0): CheckpointData | null {
    const list = this.safe.filter((c) => c.locationId === state.locationId);
    return list[list.length - 1 - skip] ?? null;
  }

  listCheckpoints() { return this.checkpoints.filter((c) => c.locationId === state.locationId); }

  clearForLocation() { this.safe = this.safe.filter((c) => c.locationId !== state.locationId); }

  private make(pos: { x: number; y: number; z: number }, heading: number, kind: CheckpointData['kind']): CheckpointData {
    return { id: `${kind}-${++this.seq}`, position: [pos.x, pos.y, pos.z], heading, locationId: state.locationId, createdAt: state.time, kind };
  }
}

export const saves = new SaveServiceImpl();
