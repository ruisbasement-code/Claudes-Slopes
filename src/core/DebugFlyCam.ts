import * as THREE from 'three';
import type { GameContext } from './Context';

/**
 * Free-fly camera for development (WASD + mouse, Shift = fast, Q/E down/up).
 * Enabled by the player stub, or anytime with ?fly in the URL.
 */
export function installDebugFlyCam(ctx: GameContext) {
  const { engine, input, state } = ctx;
  let yaw = 0, pitch = -0.2, enabled = true;
  const cam = engine.camera;
  engine.renderer.domElement.addEventListener('click', () => { if (enabled) engine.renderer.domElement.requestPointerLock(); });
  ctx.bus.on('location:loaded', () => {
    const s = ctx.world.spawnPosition();
    cam.position.set(s.x, s.y + 40, s.z);
    yaw = s.heading;
  });
  const fwd = new THREE.Vector3(), right = new THREE.Vector3();
  engine.addSystem({
    name: 'debug-fly', order: 450,
    update(dt) {
      if (!enabled || state.mode !== 'playing') return;
      yaw -= input.mouseDX * 0.0022;
      pitch = THREE.MathUtils.clamp(pitch - input.mouseDY * 0.0022, -1.5, 1.5);
      cam.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
      const sp = (input.held('ShiftLeft') ? 400 : 60) * dt;
      cam.getWorldDirection(fwd);
      right.crossVectors(fwd, cam.up).normalize();
      if (input.held('KeyW')) cam.position.addScaledVector(fwd, sp);
      if (input.held('KeyS')) cam.position.addScaledVector(fwd, -sp);
      if (input.held('KeyD')) cam.position.addScaledVector(right, sp);
      if (input.held('KeyA')) cam.position.addScaledVector(right, -sp);
      if (input.held('KeyE')) cam.position.y += sp;
      if (input.held('KeyQ')) cam.position.y -= sp;
      const g = ctx.world.terrain.heightAt(cam.position.x, cam.position.z) + 1.7;
      if (cam.position.y < g) cam.position.y = g;
      state.player.position.copy(cam.position);
      state.player.altitude = cam.position.y;
      state.player.heading = yaw;
    },
  });
  return { setEnabled(v: boolean) { enabled = v; } };
}
