import * as THREE from 'three';
import type { GameContext } from '../core/Context';
import { installDebugFlyCam } from '../core/DebugFlyCam';
import { registerCharacterPreview } from '../ui';
import { PlayerController } from './PlayerController';
import { CharacterModel } from './CharacterModel';
import { pose, defaultAnimParams } from './Animator';
import { getCharacterConfig } from './customization';

export * from './customization';
export { CharacterModel, createCharacterModel } from './CharacterModel';
export type { PlayerController } from './PlayerController';

/**
 * PLAYER MODULE: rider model + customization, ski/snowboard/walk physics,
 * tricks, ragdoll, first/third person camera, checkpoints and safe spots.
 * `?fly` in the URL swaps in the free-fly debug camera instead.
 */
export function install(ctx: GameContext): void {
  if (new URLSearchParams(location.search).has('fly')) { installDebugFlyCam(ctx); return; }
  const player = new PlayerController(ctx);
  ctx.engine.addSystem(player);
  (window as any).player = player;
  registerCharacterPreview((el) => mountPreview(el, ctx));
}

/** Live, slowly turning rider for the Customize screen. Rebuilds on character changes. */
function mountPreview(el: HTMLElement, ctx: GameContext): () => void {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;cursor:grab';
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  cam.position.set(0, 1.25, 5.6);
  cam.lookAt(0, 0.95, 0);
  scene.add(new THREE.HemisphereLight(0xdfeeff, 0x8a9aa8, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(2.5, 4, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9fc7ff, 1.2);
  rim.position.set(-3, 2, -3);
  scene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), new THREE.ShadowMaterial({ opacity: 0.25 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  let model: CharacterModel | null = null;
  const anim = defaultAnimParams();
  const rebuild = () => {
    model?.dispose();
    const cfg = getCharacterConfig();
    model = new CharacterModel(cfg);
    model.setGear(cfg.equipment, true, false);
    scene.add(model.root);
  };
  rebuild();
  const off = ctx.bus.on('settings:changed', ({ path }) => { if (path === '*' || path.startsWith('character')) rebuild(); });

  let yaw = 0.5, drag = false, lastX = 0, raf = 0, t = 0, last = performance.now();
  const down = (e: PointerEvent) => { drag = true; lastX = e.clientX; renderer.domElement.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { if (drag) { yaw += (e.clientX - lastX) * 0.01; lastX = e.clientX; } };
  const up = () => { drag = false; };
  renderer.domElement.addEventListener('pointerdown', down);
  renderer.domElement.addEventListener('pointermove', move);
  renderer.domElement.addEventListener('pointerup', up);

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    if (!drag) yaw += dt * 0.35;
    const w = el.clientWidth || 300, h = el.clientHeight || 400;
    if (renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio())) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (model) {
      model.root.rotation.set(0, yaw, 0);
      anim.equipment = model.config.equipment;
      anim.goofy = model.config.stance === 'goofy';
      anim.time = t;
      anim.crouch = 0.12 + Math.sin(t * 0.8) * 0.03;
      anim.forward = 0.15;
      anim.lookYaw = Math.sin(t * 0.4) * 0.3;
      pose(model, anim);
    }
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    off();
    model?.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
