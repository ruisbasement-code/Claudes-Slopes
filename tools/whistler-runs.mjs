// Whistler Blackcomb run list for tools/trace-runs.mjs: real run names and
// ratings, each with a few waypoints ([lat, lon] or an anchor name). The tracer
// fills in a skiable line over the real terrain between waypoints.
// Keep the anchors in sync with the lift terminals in src/resort/data/whistler.ts.

export const ANCHORS = {
  // ---- Whistler ----
  village: [50.1150, -122.9535],
  olympic: [50.0960, -122.9570],
  roundhouse: [50.0675, -122.9470],
  creekside: [50.0950, -122.9880],
  ravensNest: [50.0790, -122.9720],
  bigredBot: [50.0795, -122.9700], bigredTop: [50.0690, -122.9535],
  franzBot: [50.0835, -122.9620], franzTop: [50.0745, -122.9575],
  fitzBot: [50.1120, -122.9522], fitzTop: [50.0995, -122.9490],
  garbBot: [50.0950, -122.9445], garbTop: [50.0805, -122.9425],
  emerBot: [50.0755, -122.9375], emerTop: [50.0692, -122.9440],
  harmBot: [50.0652, -122.9300], harmTop: [50.0590, -122.9345],
  symBot: [50.0565, -122.9150], symTop: [50.0558, -122.9330],
  peakBot: [50.0650, -122.9500], peakTop: [50.0593, -122.9560],
  // ---- Blackcomb ----
  upperVillage: [50.1155, -122.9472],
  excalBot: [50.1145, -122.9452], excalTop: [50.1050, -122.9290],
  rendezvous: [50.0866, -122.8950],
  excelBot: [50.1052, -122.9268], excelTop: [50.0930, -122.9030],
  catBot: [50.1000, -122.9330], catTop: [50.0962, -122.9180],
  jerseyBot: [50.0742, -122.8895], jerseyTop: [50.0835, -122.8840],
  glacierBot: [50.0752, -122.8875], glacierTop: [50.0742, -122.8700],
  seventhBot: [50.0775, -122.8850], seventhTop: [50.0821, -122.8708],
  crystalBot: [50.1052, -122.8752], crystalTop: [50.0940, -122.8850],
  showcaseBot: [50.0732, -122.8652], showcaseTop: [50.0695, -122.8572],
};

const M_LAT = 110574, M_LON = 111320 * Math.cos((50.088 * Math.PI) / 180);
const A = (p) => (typeof p === 'string' ? ANCHORS[p] : p);
/** Point at fraction t from a to b, pushed `off` metres to the right (looking from a to b). */
export function at(a, b, t, off = 0) {
  const [la, lo] = A(a), [lb, lob] = A(b);
  const dx = (lob - lo) * M_LON, dz = (lb - la) * M_LAT, L = Math.hypot(dx, dz) || 1;
  // right of travel in (east, north) coordinates is (dz, -dx)
  const x = dx * t + (dz / L) * off, z = dz * t + (-dx / L) * off;
  return [la + z / M_LAT, lo + x / M_LON];
}

const R = (id, name, d, w, via, groomed = true) => ({ id, name, d, w, via, groomed });
/** A run from a to b that bends `off` metres to one side around the middle. */
const fan = (id, name, d, w, a, b, off, groomed = true) =>
  R(id, name, d, w, off ? [a, at(a, b, 0.35, off * 0.8), at(a, b, 0.65, off), b] : [a, b], groomed);

export const RUNS = [
  // ======================= WHISTLER MOUNTAIN =======================
  // Peak Express / alpine
  R('peak-to-creek', 'Peak to Creek', 'black', 50, ['peakTop', [50.0620, -122.9620], [50.0660, -122.9700], [50.0720, -122.9790], [50.0800, -122.9830], [50.0880, -122.9870], 'creekside']),
  R('highway-86', 'Highway 86', 'blue', 30, ['peakTop', [50.0584, -122.9470], [50.0582, -122.9390], 'harmBot']),
  R('whistler-bowl', 'Whistler Bowl', 'double-black', 110, ['peakTop', [50.0610, -122.9480], [50.0640, -122.9420], 'emerTop'], false),
  fan('glacier-bowl', 'Glacier Bowl', 'black', 80, 'peakTop', 'peakBot', -150, false),
  fan('the-cirque', 'The Cirque', 'double-black', 50, 'peakTop', 'peakBot', 0, false),
  fan('doom-and-gloom', 'Doom & Gloom', 'double-black', 40, 'peakTop', 'peakBot', 120, false),
  R('west-bowl', 'West Bowl', 'black', 90, ['peakTop', [50.0605, -122.9625], [50.0650, -122.9640], 'bigredTop'], false),
  R('bagel-bowl', 'Bagel Bowl', 'black', 70, ['peakTop', [50.0625, -122.9590], 'bigredTop'], false),
  R('upper-peak-to-creek', 'Upper Peak to Creek', 'blue', 40, ['peakTop', [50.0615, -122.9580], [50.0640, -122.9600], 'bigredTop']),
  R('shale-slope', 'Shale Slope', 'black', 60, ['peakTop', [50.0600, -122.9505], [50.0630, -122.9470], 'emerTop'], false),
  R('the-saddle', 'The Saddle', 'black', 70, ['harmTop', [50.0610, -122.9380], [50.0640, -122.9330], 'harmBot'], false),
  // Harmony & Symphony
  fan('harmony-ridge', 'Harmony Ridge', 'blue', 45, 'harmTop', 'harmBot', 120),
  fan('harmony-piste', 'Harmony Piste', 'blue', 50, 'harmTop', 'harmBot', 260),
  fan('boomer-bowl', 'Boomer Bowl', 'black', 70, 'harmTop', 'harmBot', -160, false),
  fan('harmony-horseshoes', 'Harmony Horseshoes', 'black', 60, 'harmTop', 'harmBot', 400, false),
  R('burnt-stew-trail', 'Burnt Stew Trail', 'green', 25, ['harmTop', [50.0560, -122.9330], [50.0550, -122.9260], [50.0560, -122.9190], 'symBot']),
  fan('symphony-amphitheatre', 'Symphony Amphitheatre', 'blue', 70, 'symTop', 'symBot', 200),
  fan('rhapsody-bowl', 'Rhapsody Bowl', 'blue', 60, 'symTop', 'symBot', -150),
  fan('piccolo', 'Piccolo', 'black', 45, 'symTop', 'symBot', 380, false),
  R('low-road', 'Low Road', 'green', 25, ['harmBot', [50.0700, -122.9330], 'emerBot']),
  // Emerald & Roundhouse
  fan('ego-bowl', 'Ego Bowl', 'blue', 70, 'emerTop', 'emerBot', -60),
  fan('pig-alley', 'Pig Alley', 'black', 45, 'emerTop', 'emerBot', 180, false),
  fan('chunkys-choice', "Chunky's Choice", 'black', 40, 'emerTop', 'emerBot', -220),
  fan('sneaky', 'Sneaky', 'blue', 40, 'emerTop', 'emerBot', 80),
  R('twinkle', 'Twinkle', 'green', 30, ['roundhouse', [50.0700, -122.9420], [50.0735, -122.9390], 'emerBot']),
  R('pony-trail', 'Pony Trail', 'green', 30, ['roundhouse', [50.0720, -122.9500], [50.0780, -122.9520], [50.0830, -122.9530], 'olympic']),
  // Big Red, Franz's, Creekside
  R('dave-murray', 'Dave Murray Downhill', 'black', 45, ['bigredTop', [50.0745, -122.9620], [50.0790, -122.9680], [50.0850, -122.9760], [50.0905, -122.9830], 'creekside']),
  fan('ptarmigan', 'Ptarmigan', 'blue', 50, 'bigredTop', 'bigredBot', -110),
  fan('raven', 'Raven', 'blue', 45, 'bigredTop', 'bigredBot', 160),
  fan('jimmys-joker', "Jimmy's Joker", 'black', 40, 'bigredTop', 'bigredBot', 320, false),
  fan('tokum', 'Tokum', 'blue', 40, 'bigredTop', 'bigredBot', -340),
  fan('fantastic', 'Fantastic', 'blue', 45, 'roundhouse', 'bigredBot', 60),
  R('franzs-run', "Franz's Run", 'blue', 45, ['franzTop', [50.0790, -122.9605], 'franzBot', [50.0880, -122.9740], 'creekside']),
  fan('upper-franzs', "Upper Franz's", 'blue', 40, 'franzTop', 'franzBot', 150),
  fan('fisheye', 'Fisheye', 'black', 35, 'franzTop', 'franzBot', -80, false),
  R('bear-cub', 'Bear Cub', 'green', 30, ['bigredBot', [50.0830, -122.9740], [50.0890, -122.9820], 'creekside']),
  R('wild-card', 'Wild Card', 'black', 40, ['ravensNest', [50.0850, -122.9800], 'creekside'], false),
  R('coffee-gully', 'Coffee Gully', 'black', 35, ['ravensNest', [50.0840, -122.9840], [50.0900, -122.9900], 'creekside'], false),
  // Garbanzo, Fitzsimmons, Olympic
  R('habitat-park', 'Habitat Terrain Park', 'terrain-park', 60, ['garbTop', [50.0815, -122.9430], [50.0860, -122.9440], 'garbBot']),
  fan('ratfink', 'Ratfink', 'blue', 45, 'garbTop', 'garbBot', 200),
  fan('old-man', 'Old Man', 'black', 40, 'garbTop', 'garbBot', 380, false),
  fan('bobcat', 'Bobcat', 'blue', 40, 'garbTop', 'garbBot', -180),
  R('upper-olympic', 'Upper Olympic', 'green', 40, ['garbTop', [50.0880, -122.9480], 'garbBot', 'olympic']),
  R('lower-olympic', 'Lower Olympic', 'green', 40, ['olympic', [50.1010, -122.9520], [50.1070, -122.9535], 'village']),
  fan('upper-whiskey-jack', 'Upper Whiskey Jack', 'blue', 40, 'olympic', 'fitzBot', -200),
  R('lower-whiskey-jack', 'Lower Whiskey Jack', 'blue', 40, ['fitzTop', [50.1050, -122.9490], 'fitzBot']),
  R('expressway-whistler', 'Village Run', 'green', 35, ['fitzTop', [50.1060, -122.9540], 'village']),

  // ======================= BLACKCOMB MOUNTAIN =======================
  // Rendezvous, Solar Coaster, Excelerator
  R('green-line', 'Green Line', 'green', 30, ['rendezvous', [50.0900, -122.9020], [50.0960, -122.9120], [50.1010, -122.9230], [50.1060, -122.9330], [50.1120, -122.9420], 'upperVillage']),
  R('gandy-dancer', 'Gandy Dancer', 'blue', 40, ['excelTop', [50.0970, -122.9110], 'excelBot']),
  fan('springboard', 'Springboard', 'blue', 45, 'excelTop', 'excelBot', -220),
  fan('blue-line', 'Blue Line', 'blue', 40, 'excelTop', 'excelBot', 260),
  fan('gear-jammer', 'Gear Jammer', 'black', 40, 'excelTop', 'excelBot', -420, false),
  R('honeycomb', 'Honeycomb', 'blue', 45, ['rendezvous', [50.0905, -122.9000], 'excelTop']),
  R('expressway', 'Expressway', 'green', 30, ['rendezvous', [50.0835, -122.8920], 'jerseyBot']),
  R('solar-coaster', 'Solar Coaster', 'blue', 50, ['rendezvous', [50.0910, -122.9080], 'catTop']),
  R('mainline', 'Mainline', 'blue', 40, ['excelTop', [50.0985, -122.9150], 'catTop']),
  // Catskinner & Excalibur
  R('highest-level', 'Highest Level Park', 'terrain-park', 50, ['catTop', [50.0985, -122.9260], 'catBot']),
  fan('wishbone', 'Wishbone', 'blue', 40, 'catTop', 'catBot', 150),
  fan('bear-paw', 'Bear Paw', 'green', 35, 'catTop', 'catBot', -120),
  R('choker', 'Choker', 'black', 35, ['catTop', [50.1010, -122.9200], 'excelBot'], false),
  R('merlins', "Merlin's", 'blue', 45, ['excalTop', [50.1090, -122.9360], 'upperVillage']),
  R('lower-merlins', "Lower Merlin's", 'blue', 40, ['catBot', [50.1060, -122.9380], [50.1120, -122.9440], 'excalBot']),
  R('countdown', 'Countdown', 'green', 35, ['excelBot', [50.1080, -122.9330], 'upperVillage']),
  R('easy-out', 'Easy Out', 'green', 30, ['excalTop', 'catBot']),
  // Jersey Cream & Glacier Creek
  R('jersey-cream', 'Jersey Cream', 'blue', 70, ['jerseyTop', [50.0800, -122.8860], 'jerseyBot']),
  fan('jersey-cream-wall', 'Jersey Cream Wall', 'black', 50, 'jerseyTop', 'jerseyBot', 180, false),
  fan('cruiser', 'Cruiser', 'blue', 50, 'jerseyTop', 'jerseyBot', -170),
  R('ross-gold', "Ross's Gold", 'blue', 45, ['jerseyTop', [50.0850, -122.8890], 'rendezvous']),
  R('glacier-drive', 'Glacier Drive', 'green', 30, ['glacierTop', [50.0760, -122.8760], [50.0755, -122.8820], 'glacierBot']),
  fan('zig-zag', 'Zig Zag', 'blue', 45, 'glacierTop', 'glacierBot', -200),
  fan('big-easy', 'Big Easy', 'green', 40, 'glacierTop', 'glacierBot', 180),
  R('couloir-extreme', 'Couloir Extreme', 'double-black', 35, ['seventhTop', [50.0800, -122.8760], 'glacierBot'], false),
  R('spankys-ladder', "Spanky's Ladder", 'double-black', 30, ['glacierTop', [50.0715, -122.8660], [50.0690, -122.8640]], false),
  R('horstman-glacier', 'Horstman Glacier', 'blue', 80, ['seventhTop', [50.0785, -122.8690], 'glacierTop']),
  R('blackcomb-glacier', 'Blackcomb Glacier', 'blue', 110, ['showcaseTop', [50.0745, -122.8562], [50.0789, -122.8560]], false),
  R('showcase', 'Showcase', 'green', 30, ['glacierTop', [50.0738, -122.8665], 'showcaseBot']),
  // 7th Heaven
  fan('cloud-nine', 'Cloud Nine', 'blue', 60, 'seventhTop', 'seventhBot', 150),
  fan('sunburn', 'Sunburn', 'black', 50, 'seventhTop', 'seventhBot', -160, false),
  fan('panorama', 'Panorama', 'blue', 55, 'seventhTop', 'seventhBot', 320),
  fan('angel-dust', 'Angel Dust', 'black', 45, 'seventhTop', 'seventhBot', 0, false),
  fan('xhiggys-meadow', "Xhiggy's Meadow", 'blue', 55, 'seventhTop', 'seventhBot', -320),
  R('hughs-heaven', "Hugh's Heaven", 'green', 35, ['seventhTop', [50.0830, -122.8740], [50.0810, -122.8800], 'seventhBot']),
  R('secret-bowl', 'Secret Bowl', 'black', 80, ['seventhTop', [50.0800, -122.8650], 'glacierTop'], false),
  // Crystal
  fan('ridge-runner', 'Ridge Runner', 'blue', 45, 'crystalTop', 'crystalBot', 0),
  fan('rock-and-roll', 'Rock & Roll', 'black', 40, 'crystalTop', 'crystalBot', -120, false),
  fan('twist-and-shout', 'Twist & Shout', 'black', 40, 'crystalTop', 'crystalBot', 120, false),
  fan('rubys-cube', 'Ruby Bowl', 'blue', 50, 'crystalTop', 'crystalBot', 230),
  R('crystal-traverse', 'Crystal Traverse', 'green', 25, ['seventhTop', 'crystalTop']),
  R('crystal-road', 'Crystal Road', 'green', 25, ['crystalTop', [50.1092, -122.8964], 'catTop']),
];
