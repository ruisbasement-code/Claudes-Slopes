# Claude's Slopes: architecture

Web free-roam ski and snowboard game. Vite + TypeScript + Three.js. No backend.

## Run it

```
npm install
npm run dev        # http://localhost:5173  (?loc=whistler picks a location, ?fly forces the fly cam)
npm run build      # type check + production build into dist/
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Folder ownership

Each parallel workstream owns one folder. Do not edit another team's folder; if you need
something from it, add to the shared contract below (append-only) or ask in the project.

| Folder | Owner | Contents |
|---|---|---|
| `src/core` | engine thread | Engine loop, event bus, game state, settings, input, save points. Shared contract. |
| `src/world` | engine thread | Renderer, sky, lighting, post FX, terrain, locations, trees/rocks, run difficulty zones. |
| `src/player` | player thread | Characters, customization data, ski/board/walk physics, tricks, ragdoll, cameras, checkpoints. |
| `src/ui` | UI thread | Loading screen, menus, settings screens, HUD, fast-travel map, toasts. |
| `src/resort` | resort thread | Lifts (ridable, time-lapse), lodges and interiors, meals. |
| `public/terrain` | engine thread | Baked real-world heightmaps + OSM runs/lifts (`tools/fetch-terrain.mjs`). |
| `public/<module>/` | that module | Static assets (models, images, audio) for each module, e.g. `public/ui/`, `public/player/`. |

`src/main.ts` wires everything; each module exports `install(ctx: GameContext)`.

## Coordinates and units

- Metres. **Y up**, X east, Z south (Three.js default). Active location is centred on (0,0).
- World Y is the real elevation above sea level (Everest summit is about y = 8849).
- Heading (yaw) is radians, 0 = facing -Z (north), positive turns left (Three.js `rotation.y`).
  Forward vector = `(-sin h, 0, -cos h)`.
- `world.project(lat, lon, lat0, lon0)` turns lat/lon into world X/Z for a location.

## GameContext (`src/core/Context.ts`)

```ts
interface GameContext {
  engine: Engine;      // renderer, scene, camera, addSystem(), timeScale
  world: WorldAPI;     // terrain + obstacles + locations
  bus: EventBus;       // typed events, see src/core/EventBus.ts
  state: GameState;    // mode, locationId, player snapshot, timeOfDay
  settings: Settings;  // persisted graphics/controls/audio/character
  saves: SaveService;  // checkpoints + safe spots
  input: Input;        // action-based keyboard/mouse
  uiRoot: HTMLElement; // overlay root for DOM UI
}
```

### Engine (`src/core/Engine.ts`)

- `engine.addSystem({ name, order, update(dt, time) })` adds a per-frame system, run in ascending `order`.
  Bands: 0-99 core, 100-199 player/physics, 200-299 world, 300-399 resort, 400-499 camera, 900+ UI.
- `engine.camera` is the single gameplay camera. **The player module owns its transform** (first and third person).
  The world reads it for LOD, shadows and the sky.
- `engine.timeScale` scales `dt` for every system (use for lift time-lapse; restore to 1 afterwards).
- `engine.pipeline` is set by the world renderer (post-processing). Do not render yourself.

### Game state (`src/core/GameState.ts`)

`state.mode`: `boot | menu | loading | playing | paused | map | lift | lodge`. Change it with `state.setMode()`;
this emits `mode:changed`. Gameplay systems should only simulate when mode is `playing` (or `lift` for lifts).

`state.player` (`PlayerState`, written **only** by `src/player`, read by everyone):

```ts
position, velocity: Vector3; heading: number; speedKmh: number; grounded: boolean;
mode: 'ski'|'snowboard'|'walk'|'air'|'ragdoll'|'lift'|'lodge';
equipment: 'ski'|'snowboard'; cameraMode: 'first'|'third';
impact: number;   // 0..1, drives the grey/red screen effect in post-processing
altitude: number;
```

`state.timeOfDay` (hours, 0-24) drives the sun.

### Lift / lodge anchor (`state.anchor`, written only by `src/resort`)

While the rider is on a lift or inside a lodge, `state.anchor` (`PlayerAnchor` in `src/core/types.ts`) is set.
The player module then pauses its physics, snaps the character to `anchor.position`/`heading`, plays `anchor.pose`
(`sit | stand | tbar | walk | idle | eat | carry`) and sets `state.player.mode` to `'lift'` or `'lodge'`.
It keeps owning the camera (first person free-look from the head, so you see your legs and skis dangling on the
chair). Indoors, src/resort moves the anchor from WASD relative to the camera yaw. When `state.anchor` returns to
null, the player resumes at its current position (src/resort places it at the unload ramp / lodge door and
emits `lift:exit` / `lodge:exit`).

### Resort (`src/resort`)

- Curated real-world data in `src/resort/data` (Whistler Blackcomb: lifts with seats/speed/colour,
  named runs with real ratings, lodges with menus). Handed to the world through `addLocationDataProvider`, so
  runs shade the terrain and trees stay off lift lines.
- `LiftLine` builds terminals, towers (placed greedily along the real terrain profile), haul rope and instanced
  carriers; detachables slow to walking pace in the terminals. `LiftRider` handles E to board, Tab time-lapse
  (8x via `engine.timeScale`), hold Tab to skip, and unloading onto the snow past the ramp.
- Lift art is cozy and pastel (`carrierGeometry.ts`): rounded cushions and cabins, matte painted steel, the lift's
  colour (softened by `softAccent`) on every tower. Stations have a spinning bullwheel, a snow-capped canopy, a
  liftie hut with a warm window, a rope maze at the bottom and a side unload ramp at the top.
- Stations sit on flattened terrain pads (`addTerrainPadProvider`), decks flush with the snow. Gondola stations
  are full buildings with doorways; cabins have see-through windows, ski racks, name plates and benches you sit
  on inside. Every chair carries an instanced safety bar (the ridden chair's bar is animated by `LiftRider`).
- Ride flow: the rider shuffles to the load line and faces up the line, the station rope runs at knee height so
  the chair scoops them up at seat height (cabins roll in floor-level), and at the top they stand up and glide
  down the side ramp along a curve, clear of the bullwheel. `anchor.velocity` on release is the glide speed.
- `Lodge` builds the exterior on the mountain and a walkable interior (built under the terrain, entered with a
  fade). `LodgeVisit`: walk with WASD, E to order at the counter, carry the tray, E to sit and eat, Tab to hurry.
  Emits `lodge:meal` when a meal is finished.
- `resortAPI` (also `window.resort`) exposes `lifts`, `lodges` and `blocked(x, z)` for other modules.

### Events (`src/core/EventBus.ts`)

Typed. Append new events to `GameEvents`, never rename. Current ones:
`mode:changed`, `location:loading`, `location:loaded`, `settings:changed`, `checkpoint:set`,
`checkpoint:teleport`, `player:reset`, `player:teleport` (fast travel: the player module moves the rider),
`player:impact`, `player:trick`, `zone:entered` (emitted by the world when the run/difficulty under the
player changes), `ui:toast`, `ui:open`, `lift:board`, `lift:exit`, `lodge:enter`, `lodge:exit`.

### Settings (`src/core/Settings.ts`)

`settings.data.graphics` `{ quality, shadows, viewDistance, resolutionScale, postFX, fov, vegetationDensity }`,
`settings.data.controls` `{ mouseSensitivity, invertY, keys }`, `settings.data.audio`, `settings.data.character`
(free-form, owned by the player module). Change with `settings.set('graphics.quality', 'low')`; it persists to
localStorage and emits `settings:changed` with the path. The world renderer reacts to graphics changes.

Default keys (`DEFAULT_KEYS`): WASD move/carve, Space jump (hold to charge), Shift crouch/tuck, C camera,
F set checkpoint, R go to checkpoint, Backspace reset to last safe spot, M map, E interact, T skis on/off,
Esc pause, Tab skip / time-lapse.

### Input (`src/core/Input.ts`)

`input.held('jump')`, `input.justPressed('checkpoint')`, `input.justReleased('jump')`, `input.heldFor('jump')`
(seconds), `input.mouseDX/mouseDY` (pointer-locked deltas this frame), `input.wheel`. Accepts action names or raw
`KeyboardEvent.code`. Pointer lock is requested by the player module.

### Save points (`src/core/SaveService.ts`)

- `saves.setCheckpoint(pos, heading)`: player-set checkpoint (key F). Emits `checkpoint:set`.
- `saves.latestCheckpoint()`: newest checkpoint in this location.
- `saves.recordSafeSpot(pos, heading, minIntervalSec = 3)`: the player module calls this while the rider is
  grounded, in control and not on dangerous terrain. Rate-limited internally.
- `saves.latestSafeSpot(skip = 0)`: "Reset player" target.

## World API (`src/world/WorldAPI.ts`)

```ts
world.terrain: TerrainQuery
  size, minHeight, maxHeight
  heightAt(x, z)                 // metres, same surface as the rendered mesh
  normalAt(x, z, out?)           // unit normal
  slopeAt(x, z)                  // degrees
  surfaceAt(x, z)                // 'groomed'|'powder'|'ice'|'packed'|'rock'|...
  difficultyAt(x, z)             // 'green'|'blue'|'black'|'double-black'|'terrain-park'
  runAt(x, z)                    // RunDef | null (named piste under the point)
  inBounds(x, z, margin?)
  raycast(origin, dir, maxDist?) // distance or null

world.obstacles: ObstacleQuery
  nearby(x, z, r, out?) -> Obstacle[]   // { kind: 'tree'|'rock'|'building'|'pylon', x,y,z, radius, height }
  add(obstacle)                         // resort adds buildings / lift pylons

world.addTerrainPadProvider(fn)        // (loc) => TerrainPad[]: flatten oriented rectangles (lift stations) to the
                                       // centre height, blended over `blend` m, before the mesh/trees are built
world.location: LocationDef     // id, name, lat/lon, size, spawns, runs, lifts, lodges, treeLine, snowLine
world.locations                 // all LocationDefs (menus / map)
world.loadLocation(id, onProgress?) : Promise<void>   // sets mode 'loading'; caller sets 'playing' after
world.spawnPosition(spawnId?)   // { x, y, z, heading } on the ground, facing downhill
world.groups.{terrain, props, resort, persistent}  // scene groups; all but persistent cleared on location change
world.sunDirection              // Vector3 towards the sun
```

Difficulty off-piste comes from slope: under 14 deg green, under 24 blue, under 34 black, else double black.
On a named run the run's real rating wins.

### Locations

`whistler` only for now (real OSM runs and lifts). Stevens Pass, Everest, Chamonix, Zermatt and Niseko were removed to focus on Whistler; restore them from git history.
Each has named spawns (`spawns[]`, with `fastTravel: true`) for the fast-travel map.
`location.lifts[]` (`LiftDef`: id, name, type, path of world X/Z from bottom to top) and `location.lodges[]` are
filled from OpenStreetMap at load time; the resort module turns them into ridable lifts.

## Rendering

The world module owns `engine.pipeline` (post-processing). It reads `state.player.impact` to desaturate and
redden the screen, and `state.player.cameraMode`/`mode` for effects such as speed lines. Other modules only add
objects to the scene (use `castShadow`/`receiveShadow`), never call `renderer.render`.

## Data credits

Elevation: AWS Terrain Tiles (Mapzen terrarium; SRTM, GMTED, ETOPO1, NRCan CDEM, USGS NED and others).
Runs and lifts: © OpenStreetMap contributors, ODbL.

## UI module (`src/ui`)

- Boot: loading screen loads the last played location (or `?loc=<id>`, which skips the menu), then the main menu.
  Mode is `menu` while the main menu is up; **in `menu` mode only, the UI flies `engine.camera` in a slow orbit**
  as a backdrop. The player module owns the camera in every other mode.
- Esc (`pause` key) opens the pause menu (`paused`), M (`map` key) the fast-travel map (`map`). Losing pointer lock
  while `playing` also pauses. Closing menus returns to `playing` (or `lift` if that is where we came from).
- Fast travel: same location emits `player:teleport` with `world.spawnPosition(spawnId)`; a checkpoint emits
  `checkpoint:teleport`; another location calls `world.loadLocation(id)` then `player:teleport` to the chosen spawn.
- Other modules: `bus.emit('ui:toast', { text })`, `bus.emit('ui:open', { panel })`. The HUD already toasts on
  `checkpoint:set`, `checkpoint:teleport`, `player:reset`, pops `player:trick`, and shows a skip hint on `lift:board`.
- The Customize screen is built from `CUSTOMIZATION_SCHEMA` / `CHARACTER_PRESETS` in `src/player/customization.ts`
  (grouped into tabs by `group`) and writes through `setCharacterConfig()`. New schema fields show up automatically.
  The player module shows a live 3D model there via `registerCharacterPreview((container) => dispose)` from `src/ui`.
- UI-only prefs live in `settings.data.ui`: `units` ('metric' | 'imperial'), `hudVisible`, `showFps`.

## Player module (`src/player`)

| File | What it does |
|---|---|
| `customization.ts` | `CharacterConfig`, `CUSTOMIZATION_SCHEMA` (every option with swatches, grouped Rider / Outfit / Head / Gear), `CHARACTER_PRESETS`, `getCharacterConfig()`, `setCharacterConfig(patch)`, `applyPreset(id)`, `randomCharacter()`. Also reads the Customize screen's short keys (`body`, `helmetColor`, `goggleColor`, `gearColor`). |
| `CharacterModel.ts` | Procedural articulated rider (joint per bone, capsule/sphere meshes): jacket styles, helmet/beanie/hair, goggles, backpack, skis + poles or snowboard, carried gear, lodge props (tray, fork, cup). `createCharacterModel(cfg)` gives a posed preview. |
| `physics.ts` | `RiderPhysics`: point mass on `terrain.heightAt`; gravity, per-surface friction, altitude-aware drag (tuck lowers it), carving grip vs skid, snowplow / hockey stop, skating, charged jumps, natural take-offs from lips, landings, obstacle cylinders. Walking with slope and powder limits. |
| `Ragdoll.ts` | Verlet ragdoll (16 particles) that drives the real bones; skis stay on the boots, the board stays strapped. |
| `Animator.ts` | Procedural poses: athletic stance, inclination + angulation in turns, tuck, snowplow, charge crouch, air tuck, grabs, flips/spins, landing absorb, walk/run cycle with foot IK on terrain, ski carry, sit/eat/stand/tbar for lifts and lodges. Two-bone leg IK keeps boots locked to the bindings. |
| `CameraRig.ts` | First person at the eyes (head meshes hidden, so looking down shows body and skis; free look springs back while riding) and a damped third-person orbit that drifts behind the travel direction. Speed FOV and impact shake. |
| `PlayerController.ts` | Engine system `player` (order 150): input, state machine (`ride`/`air`/`walk`/`ragdoll`/`anchored`), tricks + scoring, impacts, safe spots, checkpoints, resets, anchor handling. Only writer of `state.player`. |

Controls: W push/skate (in air: frontflip), S brake (in air: backflip), A/D carve (in air: spin), Shift tuck (in air: grab;
walking: run), hold Space to charge a jump, release to pop. C camera, F checkpoint, R go to checkpoint, Backspace reset to
the last safe spot, T skis/board on or off, B switch skis/snowboard (when stopped). Mouse looks, wheel zooms (third person).

Rules the other modules can rely on:
- Releasing a flip/spin key early finishes or undoes the rotation toward the nearest clean landing, so tricks are forgiving.
  A landing more than about 57 deg off, sideways at speed, or a drop with > 15.5 m/s impact into the slope goes to ragdoll.
- `player:impact` fires on obstacle hits, hard landings and falls; `state.player.impact` rises by the strength and decays
  after 1.4 s. `player:trick` fires only for clean landings (`{ name: '360 Backflip Mute Grab', score }`).
- Safe spots are recorded every 3 s while grounded, in control, slope < 32 deg, < 80 km/h, not on rock, 2 s after any air or hit.
  A ragdoll that ends on terrain steeper than 40 deg, or out of bounds, resets to the last safe spot (`player:reset`).
- `player:teleport` and `checkpoint:teleport` move the rider; R emits `checkpoint:teleport` itself.
- Camera: untouched in `menu`, `boot`, `loading`; frozen in `paused`/`map`; owned in `playing`, `lift`, `lodge`.
- Anchor convention (`state.anchor`): for poses `sit` and `eat` the anchor position is the seat point (pelvis rests there);
  for every other pose it is the floor point under the feet. `window.player` exposes the controller for debugging.
