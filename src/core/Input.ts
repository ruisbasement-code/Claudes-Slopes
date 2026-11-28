import { settings } from './Settings';

/**
 * Shared keyboard / mouse input. Query by action name (see DEFAULT_KEYS) so key
 * rebinding in Settings just works. Pointer lock is requested by the player
 * module when gameplay starts.
 */
class InputImpl {
  private down = new Set<string>();
  private pressed = new Set<string>();
  private released = new Set<string>();
  private downAt = new Map<string, number>();
  mouseDX = 0;
  mouseDY = 0;
  wheel = 0;
  mouseButtons = 0;
  enabled = true;

  constructor() {
    addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
      if (!this.down.has(e.code)) { this.pressed.add(e.code); this.downAt.set(e.code, performance.now()); }
      this.down.add(e.code);
    });
    addEventListener('keyup', (e) => { this.down.delete(e.code); this.released.add(e.code); });
    addEventListener('blur', () => this.down.clear());
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; }
    });
    addEventListener('mousedown', (e) => { this.mouseButtons |= 1 << e.button; });
    addEventListener('mouseup', (e) => { this.mouseButtons &= ~(1 << e.button); });
    addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); }, { passive: true });
  }

  private code(action: string) { return settings.controls.keys[action] ?? action; }
  /** Is the action held? Accepts action names or raw KeyboardEvent.code. */
  held(action: string) { return this.enabled && this.down.has(this.code(action)); }
  /** True only on the frame the key went down. */
  justPressed(action: string) { return this.enabled && this.pressed.has(this.code(action)); }
  justReleased(action: string) { return this.enabled && this.released.has(this.code(action)); }
  /** Seconds the action has been held (0 if not held). */
  heldFor(action: string) {
    const c = this.code(action);
    return this.down.has(c) ? (performance.now() - (this.downAt.get(c) ?? 0)) / 1000 : 0;
  }
  /** Called by the engine at the end of every frame. */
  endFrame() { this.pressed.clear(); this.released.clear(); this.mouseDX = 0; this.mouseDY = 0; this.wheel = 0; }
}

export const input = new InputImpl();
