// The walls, railings and paving round the cathedral, in metres of the map: world.js makes them hold, cathedral.js and ground.js draw them. p: corners [x, z, ...], top: height of a wall that holds a terrace (without it a low wall follows the ground), lawn: the rest of the outline of that terrace.
export const YARD = [
  { p: [80.6, -143.7, 85.2, -144.5, 89, -145, 91.2, -145, 92.7, -144.4, 94.1, -143.2, 95.2, -141.9, 96, -140.2, 96.4, -138.3, 96.2, -136.9, 95.5, -135.8, 94.3, -135, 93, -134.5, 89, -133.6, 84, -132.9, 75.6, -132.2], top: 27.3, lawn: [74.7, -143.2] },
  { p: [93, -134.5, 94.3, -131.5, 94.6, -129.4, 93.6, -128.2, 92.2, -127.6, 90.2, -127.1, 88.2, -126.8, 86.6, -126.4], top: 26.9, lawn: [76.1, -125.4, 75.6, -132.2, 84, -132.9, 89, -133.6] },
  { p: [74.7, -143.2, 77.1, -143.4], top: 27.3 }, { p: [57.6, -141.9, 50.9, -140.7, 44.2, -138.9, 44.2, -131, 48.7, -124] },
];
/** What else stops a walker there: the shut gate between two walls of the terrace, the steps to the shut door, the stone cross. */
export const SHUT = [[77.1, -143.4, 80.6, -143.7], [69.4, -143.1, 69.2, -145.2, 62.9, -144.7, 63.1, -142.6], [54.7, -139.8, 53.5, -139.7]];
/** What lies on the ground: [kind by the numbers of the areas in ground.js: 4 asphalt, 2 paving; outline; colour]. */
export const PAVED = [[4, [77, -143, 90, -143.5, 94, -139, 92, -134, 92, -127, 104, -123.5, 112, -124, 113, -141, 112, -156, 76, -149.5], '#4b4a48'], [2, [48.7, -124, 44.2, -131, 44.2, -138.9, 36, -141, 79, -150.5, 80, -143.7, 74.7, -143.2, 57.9, -142, 59.3, -124.8], '#8f887d']];
/** Young trees, two before the front, the rest on the terrace (they grow from below it): [x, z, height]. */
export const YOUNG = [70.4, -147.2, 3.9, 58.6, -146, 3.3, 91.2, -130.9, 3.5, 88.2, -132, 3.2];
/** Small firs behind the railing: [x, z, height]. */
export const FIRS = [94.9, -138.2, 1.5, 94.1, -141, 2, 92.3, -143, 1.4, 89.9, -143.7, 1.7];
/** Which way the water tower stands, its door to the east, and with it the rows of the blocks around: the long side of its outline on the map. */
export const TURN = 1.363;
/** Lamp posts with three lanterns on the square of the water tower: [x, z, turn]. */
export const LANTERNS = [[-346.7, -313.4, 2.93], [-359.6, -316.4, 2.93], [-347.7, -336.9, 2.93], [-349.4, -294.8, 2.93], [-353.6, -275.3, 2.93]];
/** The didukh, a tree of sheaves five metres high, on the same square: after the owner's phone video of 30.12.2026 and the news of Suspilne Vinnytsia about it. `a`: where its local z looks, to the tower. */
export const DIDUKH = { x: -361.3, z: -292.9, a: TURN + Math.PI / 2, size: 6, name: ['Дідух єднання', 'The Didukh of Unity'], note: ['стоїть до 6 січня', 'stands until 6 January'] };
/** The ring of straw bales on pallets and of crates round it: [kind, along, to the tower, turn]. The row before the tower lies as in the video, the other three sides are ours. */
export const RING = [
  ['bale', -2.34, 1.86, .05], ['crate', -1.45, 1.9, -.06], ['bale', -.57, 1.84, -.03], ['bale', .66, 1.87, .02], ['bale', 1.89, 1.84, -.02], ['crate', 2.78, 1.88, .05],
  ['bale', 2.72, .92, 1.53], ['bale', 2.76, -.36, 1.61], ['crate', 2.7, -1.28, .12], ['bale', 1.92, -1.82, .1], ['bale', .66, -1.9, -.04], ['crate', -.27, -1.86, .2], ['bale', -1.2, -1.88, .03], ['bale', -2.4, -1.72, -.12], ['bale', -2.74, -.66, 1.5], ['bale', -2.78, .66, 1.6],
];
/** Length, width and height of a bale and of a crate, and how high the pallet under a bale is. */
export const BALE = [1.2, .5, .45], CRATE = [.54, .54, .62], PALLET = .12;
/** The ring and what it encloses as posts for a walker: [x, z, radius]. The broad ones in the middle leave no room inside. */
export const didukhPosts = () => { const { x, z, a } = DIDUKH, s = Math.sin(a), c = Math.cos(a), at = (u, v, r) => [x + c * u + s * v, z - s * u + c * v, r]; return [at(0, 0, 1.75), at(1.35, 0, 1.55), at(-1.35, 0, 1.55), ...RING.flatMap(([kind, u, v, t]) => kind === 'crate' ? [at(u, v, .31)] : [-.36, 0, .36].map(d => at(u + Math.cos(t) * d, v - Math.sin(t) * d, .27)))]; };
