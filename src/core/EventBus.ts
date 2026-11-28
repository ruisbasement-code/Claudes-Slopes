import type { CheckpointData, GameMode, Difficulty } from './types';

/**
 * Typed global event bus. Add new events here (append only, never rename) so
 * every module gets type checking. Payloads must be plain data.
 */
export interface GameEvents {
  'mode:changed': { from: GameMode; to: GameMode };
  'location:loading': { id: string; progress: number };
  'location:loaded': { id: string };
  'settings:changed': { path: string };
  'checkpoint:set': CheckpointData;
  'checkpoint:teleport': CheckpointData;
  'player:reset': { reason: 'manual' | 'out-of-bounds' | 'ragdoll' };
  'player:teleport': { x: number; z: number; heading?: number; y?: number };
  'player:impact': { strength: number; kind: 'obstacle' | 'landing' | 'fall' };
  'player:trick': { name: string; score: number };
  'zone:entered': { runId: string | null; difficulty: Difficulty | null; name: string | null };
  'ui:toast': { text: string; ms?: number };
  'ui:open': { panel: 'map' | 'pause' | 'settings' | 'customize' | 'lodge' };
  'lift:board': { liftId: string };
  'lift:exit': { liftId: string };
  'lodge:enter': { lodgeId: string };
  'lodge:exit': { lodgeId: string };
  /** A meal was finished in a lodge (player may reset `impact`, warm up, etc.). */
  'lodge:meal': { lodgeId: string; item: string };
}

type Handler<T> = (payload: T) => void;

export class EventBus {
  private map = new Map<keyof GameEvents, Set<Handler<any>>>();

  on<K extends keyof GameEvents>(type: K, fn: Handler<GameEvents[K]>): () => void {
    let set = this.map.get(type);
    if (!set) this.map.set(type, (set = new Set()));
    set.add(fn);
    return () => set!.delete(fn);
  }

  once<K extends keyof GameEvents>(type: K, fn: Handler<GameEvents[K]>): () => void {
    const off = this.on(type, (p) => { off(); fn(p); });
    return off;
  }

  emit<K extends keyof GameEvents>(type: K, payload: GameEvents[K]): void {
    const set = this.map.get(type);
    if (!set) return;
    for (const fn of [...set]) {
      try { fn(payload); } catch (e) { console.error(`[bus] ${String(type)} handler failed`, e); }
    }
  }
}

export const bus = new EventBus();
