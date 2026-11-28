import type { ResortDef } from './types';
import { g } from './geo';

/**
 * Stevens Pass, WA. Base area at the US-2 summit (≈1240 m), Cowboy Mountain
 * summit ≈1780 m, Mill Valley on the back side. Positions approximated from
 * the trail map to within roughly 50–150 m.
 */
const BASE = g(47.7449, -121.0889, 1240);

export const STEVENS: ResortDef = {
  id: 'stevens',
  name: 'Stevens Pass',
  lodges: [
    { id: 'granite-peaks', name: 'Granite Peaks Lodge', at: g(47.7458, -121.0895, 1240), facing: 0, style: 'modern', menu: [
      { name: 'Smash Burger', price: 19, eatTime: 9, dish: 'burger' },
      { name: 'Clam Chowder', price: 13, eatTime: 7, dish: 'soup' },
      { name: 'Chili Cheese Fries', price: 14, eatTime: 8, dish: 'chili' },
      { name: 'Pepperoni Slice', price: 9, eatTime: 6, dish: 'pizza' },
      { name: 'Hot Chocolate', price: 5, eatTime: 5, dish: 'cocoa' },
    ] },
    { id: 'foggy-goggle', name: 'Foggy Goggle', at: g(47.7447, -121.0870, 1245), facing: 0.3, style: 'alpine', menu: [
      { name: 'Teriyaki Bowl', price: 15, eatTime: 8, dish: 'noodles' },
      { name: 'Waffle & Berries', price: 10, eatTime: 6, dish: 'waffle' },
      { name: 'Hot Chocolate', price: 5, eatTime: 5, dish: 'cocoa' },
    ] },
  ],
  lifts: [
    { id: 'hogsback', name: 'Hogsback Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(47.7455, -121.0880, 1240), top: g(47.7365, -121.0830, 1680) },
    { id: 'skyline', name: 'Skyline Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(47.7450, -121.0902, 1240), top: g(47.7387, -121.0972, 1660) },
    { id: 'tyemill', name: 'Tye Mill', kind: 'chair', seats: 4, speed: 2.3, detachable: false, color: 0x333333,
      bottom: g(47.7475, -121.0990, 1280), top: g(47.7402, -121.1030, 1725) },
    { id: 'seventh', name: 'Seventh Heaven', kind: 'chair', seats: 2, speed: 2.2, detachable: false, color: 0x333333,
      bottom: g(47.7428, -121.0940, 1400), top: g(47.7380, -121.0950, 1775) },
    { id: 'bigchief', name: 'Big Chief', kind: 'chair', seats: 3, speed: 2.3, detachable: false, color: 0x333333,
      bottom: g(47.7430, -121.0825, 1370), top: g(47.7360, -121.0790, 1720) },
    { id: 'brooks', name: 'Brooks', kind: 'chair', seats: 3, speed: 2.3, detachable: false, color: 0x333333,
      bottom: g(47.7462, -121.0860, 1250), top: g(47.7412, -121.0815, 1450) },
    { id: 'daisy', name: 'Daisy', kind: 'chair', seats: 3, speed: 2, detachable: false, color: 0x1e8f5a,
      bottom: g(47.7460, -121.0910, 1240), top: g(47.7442, -121.0882, 1290) },
    { id: 'jupiter', name: 'Jupiter Express', kind: 'chair', seats: 4, speed: 5, detachable: true, color: 0x2a6fdb,
      bottom: g(47.7310, -121.0780, 1270), top: g(47.7362, -121.0842, 1690) },
    { id: 'southerncross', name: 'Southern Cross', kind: 'chair', seats: 2, speed: 2.2, detachable: false, color: 0x333333,
      bottom: g(47.7330, -121.0900, 1340), top: g(47.7377, -121.0962, 1740) },
  ],
  runs: [
    { id: 'skid-road', name: 'Skid Road', difficulty: 'green', width: 35, groomed: true,
      path: [g(47.7385, -121.0970, 1655), g(47.7400, -121.0935, 1560), g(47.7420, -121.0905, 1420), g(47.7440, -121.0895, 1290), BASE] },
    { id: 'easy-gold', name: 'Easy Gold', difficulty: 'green', width: 35, groomed: true,
      path: [g(47.7367, -121.0835, 1675), g(47.7390, -121.0860, 1560), g(47.7420, -121.0875, 1400), g(47.7448, -121.0882, 1245)] },
    { id: 'hog-wild', name: 'Hog Wild', difficulty: 'blue', width: 50, groomed: true,
      path: [g(47.7366, -121.0825, 1675), g(47.7395, -121.0835, 1540), g(47.7425, -121.0850, 1380), g(47.7452, -121.0870, 1245)] },
    { id: 'broadway', name: 'Broadway', difficulty: 'blue', width: 55, groomed: true,
      path: [g(47.7388, -121.0965, 1655), g(47.7410, -121.0950, 1540), g(47.7432, -121.0925, 1380), g(47.7450, -121.0905, 1245)] },
    { id: 'showcase', name: 'Showcase', difficulty: 'black', width: 45, groomed: false,
      path: [g(47.7382, -121.0945, 1770), g(47.7400, -121.0942, 1620), g(47.7425, -121.0938, 1410)] },
    { id: 'wild-katz', name: 'Wild Katz', difficulty: 'double-black', width: 35, groomed: false,
      path: [g(47.7380, -121.0955, 1775), g(47.7395, -121.0975, 1650), g(47.7415, -121.0990, 1480)] },
    { id: 'big-chief-bowl', name: 'Big Chief Bowl', difficulty: 'black', width: 80, groomed: false,
      path: [g(47.7362, -121.0795, 1715), g(47.7385, -121.0805, 1590), g(47.7410, -121.0815, 1460), g(47.7430, -121.0828, 1375)] },
    { id: 'tye-bowl', name: 'Tye Bowl', difficulty: 'black', width: 70, groomed: false,
      path: [g(47.7402, -121.1025, 1720), g(47.7425, -121.1010, 1580), g(47.7455, -121.0995, 1380), g(47.7473, -121.0990, 1285)] },
    { id: 'aquarius', name: 'Aquarius Face', difficulty: 'black', width: 60, groomed: false,
      path: [g(47.7362, -121.0850, 1685), g(47.7345, -121.0830, 1550), g(47.7325, -121.0800, 1380), g(47.7312, -121.0782, 1275)] },
    { id: 'pegasus-gulch', name: 'Pegasus Gulch', difficulty: 'blue', width: 45, groomed: true,
      path: [g(47.7360, -121.0838, 1685), g(47.7350, -121.0805, 1560), g(47.7330, -121.0785, 1400), g(47.7312, -121.0778, 1272)] },
    { id: 'andromeda', name: 'Andromeda Face', difficulty: 'black', width: 60, groomed: false,
      path: [g(47.7375, -121.0958, 1735), g(47.7358, -121.0935, 1590), g(47.7340, -121.0912, 1420), g(47.7332, -121.0902, 1345)] },
    { id: 'terrain-park', name: 'Stevens Terrain Park', difficulty: 'terrain-park', width: 50, groomed: true,
      path: [g(47.7413, -121.0818, 1445), g(47.7435, -121.0838, 1340), g(47.7458, -121.0858, 1255)] },
  ],
};
