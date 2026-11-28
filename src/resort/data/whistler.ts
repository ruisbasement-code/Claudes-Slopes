import type { ResortDef, MenuItem } from './types';
import { g } from './geo';
import { WHISTLER_RUNS } from './whistlerRuns';

/**
 * Whistler Blackcomb, BC. Lift terminals and run lines are placed from the
 * public trail map / satellite imagery to within roughly 50–150 m. Elevations
 * are real (Village 675 m, Whistler Peak 2182 m, Horstman 2284 m).
 */
const BASE_MENU: MenuItem[] = [
  { name: 'Roundhouse Burger', price: 22, eatTime: 9, dish: 'burger' },
  { name: 'Classic Poutine', price: 16, eatTime: 8, dish: 'poutine' },
  { name: 'Beef & Bean Chili', price: 15, eatTime: 8, dish: 'chili' },
  { name: 'Ramen Bowl', price: 19, eatTime: 9, dish: 'noodles' },
  { name: 'Hot Chocolate', price: 6, eatTime: 5, dish: 'cocoa' },
];

const P = {
  village: g(50.1150, -122.9535, 675),
  upperVillage: g(50.1155, -122.9472, 675),
  olympicStn: g(50.0960, -122.9570, 1020),
  roundhouse: g(50.0675, -122.9470, 1850),
  whistlerPeak: g(50.0592, -122.9497, 2182),
  creekside: g(50.0950, -122.9880, 655),
  ravensNest: g(50.0790, -122.9720, 1300),
  rendezvous: g(50.0858, -122.8916, 1860),
  // Blackcomb's upper lifts sit where the baked terrain puts the Glacier Creek
  // bench and the Horstman ridge (tools/whistler-runs.mjs uses the same anchors).
  horstman: g(50.0821, -122.8708, 2284),
  glacierCreek: g(50.0752, -122.8875, 1580),
};

export const WHISTLER: ResortDef = {
  id: 'whistler',
  name: 'Whistler Blackcomb',
  lodges: [
    // On Skier's Plaza in Whistler Village, next to the gondola base.
    { id: 'village-lodge', name: 'Village Lodge', at: g(50.1148, -122.9560, 675), facing: -Math.PI * 0.25, style: 'alpine', menu: [
      { name: 'Hot Chocolate', price: 5, eatTime: 5, dish: 'cocoa' },
      { name: 'Classic Poutine', price: 15, eatTime: 8, dish: 'poutine' },
      { name: 'Tomato Soup', price: 11, eatTime: 7, dish: 'soup' },
      { name: 'Beef & Bean Chili', price: 14, eatTime: 8, dish: 'chili' },
    ] },
    { id: 'roundhouse', name: 'Roundhouse Lodge', at: g(50.0678, -122.9478, 1850), facing: Math.PI * 0.85, style: 'alpine', menu: BASE_MENU },
    { id: 'rendezvous', name: 'Rendezvous Lodge', at: g(50.0862, -122.8925, 1860), facing: -Math.PI * 0.6, style: 'modern', menu: [
      { name: 'Wood-fired Pizza', price: 21, eatTime: 9, dish: 'pizza' },
      { name: 'Butternut Squash Soup', price: 12, eatTime: 7, dish: 'soup' },
      { name: 'Beef & Bean Chili', price: 15, eatTime: 8, dish: 'chili' },
      { name: 'Hot Chocolate', price: 6, eatTime: 5, dish: 'cocoa' },
    ] },
    { id: 'horstman', name: 'Horstman Hut', at: g(50.0826, -122.8675, 2284), facing: Math.PI, style: 'hut', menu: [
      { name: 'Belgian Waffle', price: 11, eatTime: 6, dish: 'waffle' },
      { name: 'Hot Chocolate', price: 6, eatTime: 5, dish: 'cocoa' },
    ] },
  ],
  lifts: [
    // ---------------- Whistler Mountain ----------------
    { id: 'wvg', name: 'Whistler Village Gondola', kind: 'gondola', seats: 8, speed: 6, detachable: true, color: 0xc8102e,
      bottom: P.village, via: [P.olympicStn], top: P.roundhouse },
    { id: 'creekside', name: 'Creekside Gondola', kind: 'gondola', seats: 6, speed: 5, detachable: true, color: 0x1f5fa8,
      bottom: P.creekside, top: P.ravensNest },
    { id: 'bigred', name: 'Big Red Express', kind: 'chair', seats: 6, speed: 5, detachable: true, color: 0xc8102e,
      bottom: g(50.0795, -122.9700, 1290), top: g(50.0690, -122.9535, 1830) },
    { id: 'franz', name: "Franz's Chair", kind: 'chair', seats: 4, speed: 2.3, detachable: false, color: 0x333333,
      bottom: g(50.0835, -122.9620, 1150), top: g(50.0745, -122.9575, 1640) },
    { id: 'fitz', name: 'Fitzsimmons Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(50.1120, -122.9522, 690), top: g(50.0995, -122.9490, 1050) },
    { id: 'garbanzo', name: 'Garbanzo Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(50.0950, -122.9445, 960), top: g(50.0805, -122.9425, 1500) },
    { id: 'emerald', name: 'Emerald 6 Express', kind: 'chair', seats: 6, speed: 5, detachable: true, color: 0x1e8f5a,
      bottom: g(50.0755, -122.9375, 1480), top: g(50.0692, -122.9440, 1845) },
    { id: 'harmony', name: 'Harmony 6 Express', kind: 'chair', seats: 6, speed: 5, detachable: true, color: 0x6a3fb5,
      bottom: g(50.0652, -122.9300, 1610), top: g(50.0590, -122.9345, 2110) },
    { id: 'symphony', name: 'Symphony Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x6a3fb5,
      bottom: g(50.0565, -122.9150, 1480), top: g(50.0558, -122.9330, 2030) },
    { id: 'peak', name: 'Peak Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0xc8102e,
      bottom: g(50.0650, -122.9500, 1830), top: g(50.0593, -122.9560, 2180) },
    // ---------------- Peak 2 Peak ----------------
    { id: 'p2p', name: 'PEAK 2 PEAK Gondola', kind: 'gondola', seats: 28, speed: 7.5, detachable: true, color: 0xc8102e,
      bottom: g(50.0680, -122.9455, 1850), top: g(50.0855, -122.8925, 1850) },
    // ---------------- Blackcomb Mountain ----------------
    { id: 'bcg', name: 'Blackcomb Gondola', kind: 'gondola', seats: 10, speed: 6, detachable: true, color: 0x111111,
      bottom: P.upperVillage, top: g(50.0868, -122.8945, 1850) },
    { id: 'excalibur', name: 'Excalibur Gondola', kind: 'gondola', seats: 8, speed: 5, detachable: true, color: 0x111111,
      bottom: g(50.1145, -122.9452, 675), top: g(50.1050, -122.9290, 1000) },
    { id: 'excelerator', name: 'Excelerator Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(50.1052, -122.9268, 1010), top: g(50.0930, -122.9030, 1570) },
    { id: 'catskinner', name: 'Catskinner Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(50.1000, -122.9330, 1080), top: g(50.0962, -122.9180, 1360) },
    { id: 'jersey', name: 'Jersey Cream Express', kind: 'chair', seats: 6, speed: 5, detachable: true, color: 0xe0b000,
      bottom: g(50.0742, -122.8895, 1560), top: g(50.0835, -122.8840, 1850) },
    { id: 'crystal', name: 'Crystal Ridge Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(50.1052, -122.8752, 1170), top: g(50.0940, -122.8850, 1780) },
    { id: 'glacier', name: 'Glacier Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x7ab8e8,
      bottom: P.glacierCreek, top: g(50.0742, -122.8700, 2140) },
    { id: 'seventh', name: '7th Heaven Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x7ab8e8,
      bottom: g(50.0775, -122.8850, 1650), top: P.horstman },
    { id: 'showcase', name: 'Showcase T-Bar', kind: 'tbar', seats: 2, speed: 3, detachable: false, color: 0x555555,
      bottom: g(50.0732, -122.8652, 2150), top: g(50.0695, -122.8572, 2280) },
  ],
  // ~90 real runs, traced along the terrain by tools/trace-runs.mjs.
  runs: WHISTLER_RUNS,
};
