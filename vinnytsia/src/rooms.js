// Shops and cafes one can walk into: which places of the map they are, how each is furnished, what one bumps into there. No three.js here; the picture is made in interior.js, the people inside live by guests.js.
// A room stands behind the ground floor of a house described in soborna.js or streets.js. Inside it a point is (u, v): u metres along the wall to the right as seen from the street, v metres from the wall's inner face inwards.
import { bays, known, opening, plan } from './soborna.js';
import { B, ht, rnd } from './world.js';
const { min, max, sin, cos, PI, floor, ceil, hypot, abs } = Math, HALF = PI / 2;

/** The rooms are real places of the map, each in the house where the map has it: OSM way of that house, which of its drawn walls, first and last bay the room takes, metres inwards, what it is.
 *  `name` is what the map calls the place: its entry of B.poi is found by it, near the point `at`. `door` is where one stands before the door and which way that wall looks, [x, z, nx, nz]:
 *  it follows from the description of the front, and check.mjs tells when a front has moved it. Name, house and hours are those of the map, and the map is all we know of the place:
 *  whether it still trades there nobody has checked. Furniture, goods, prices, the people behind the counter and what they say are ours; nobody measured the real rooms. */
export const PLACES = [
  { way: 40102777, wall: 0, from: 1, to: 3, deep: 7.2, kind: 'cafe', name: '7AM', at: [-332, -104], door: [-330.43, -103.34, -.2774, .9607] },
  { way: 47127764, wall: 0, from: 2, to: 5, deep: 7.8, kind: 'food', name: 'Варшава', at: [-2, -130], door: [4.94, -131.56, -.2635, -.9647] },
  { way: 46913027, wall: 0, from: 4, to: 5, deep: 6.6, kind: 'bakery', name: 'Пекарня Bushe', at: [-379, -209], door: [-378.48, -211.46, .9733, .2296] },
  { way: 50894373, wall: 0, from: 2, to: 4, deep: 7.4, kind: 'books', name: 'Книгарня "Є"', at: [-914, -210], door: [-924.16, -225.01, .2478, -.9688] },
];
/** What a kind of room is among the kinds of the map, what its windows show (as `shows` of signs.js), what one carries away, who stands behind the counter. */
export const KINDS = {
  cafe: { poi: 'cafe', shows: .85, give: 'cup', job: 'barista' }, food: { poi: 'food', shows: .5, give: 'bag', job: 'seller' },
  bakery: { poi: 'food', shows: .85, give: 'bread', job: 'seller' }, books: { poi: 'shop', shows: .85, give: 'book', job: 'seller' },
};
/** The place of the map a room stands for: the entry of B.poi with its name that lies nearest to where the map has it. Nothing is added to the map and nothing in it is renamed.
 *  The entry is marked as a room (`shop`) and its point moved to the room's door as soon as the map is read, so that whoever sets out for it from the other end of the city walks to that very door. */
export function placeOf(p) {
  if (p.poi && B.poi[p.poi.i] === p.poi) return p.poi; let best = null; for (const v of B.poi) if (v.name[0] === p.name) { const d = hypot(v.x - p.at[0], v.z - p.at[1]); if (d < 60 && (!best || d < best.d)) best = { d, v }; }
  const v = best?.v || null; if (v) { v.shop = p; if (p.door) [v.x, v.z, v.nx, v.nz] = p.door; delete B.poiBy; } return p.poi = v;
}
/** Called by world.js when the map has been read. */
export const claim = () => PLACES.map(placeOf);
/** The room of this kind as a place of the map, or null. */
export const shopOf = kind => { const p = PLACES.find(p => p.kind === kind); return p ? placeOf(p) : null; };
const THICK = .38, FOOT = { chair: [.50, .56], stool: [.36, .36], table: [.70, .70], armchair: [.82, .74], side: [.54, .44], fern: [.5, .5], rack: [1.1, .5], cubes: [1.08, .37], basket: [.4, .32], carton: [.4, .52], board: [.6, .5] }, SEAT = { chair: .47, stool: .74, armchair: .42 }, TALL = { rack: 2.4, cubes: 1.75, armchair: 1.07, chair: .94 };

// --- furniture. The door is at u = d. Everything is a thing [name, u, v, turn, height, scale], turned by `turn` from facing the street, or a piece built by interior.js: { n, u0, u1, v0, v1, h, ... }
const pieces = () => { const things = [], built = [], lamps = [], look = []; const put = (n, u, v, a = 0, y = 0, k = 1, more) => things.push({ n, u, v, a, y, k, ...more }), box = (n, u0, u1, v0, v1, h, more) => built.push({ n, u0, u1, v0, v1, h, ...more }), lamp = (n, u, v, y, p) => lamps.push({ n, u, v, y, p }); return { things, built, lamps, look, put, box, lamp }; };
/** A table and two chairs, along the street (0) or across it (1), with what stands on it. */
const pair = (q, u, v, across, seed) => { q.put('table', u, v, rnd(seed) * 6); const o = .70; for (const s of [-1, 1]) q.put('chair', u + (across ? 0 : s * o), v + (across ? s * o : 0), (across ? s < 0 ? PI : 0 : -s * HALF) + (rnd(seed + s) - .5) * .22, 0, 1, { at: [u + (across ? .1 : s * .2), v + (across ? s * .2 : .1)] }); if (rnd(seed + 5) < .7) q.put('aloe', u + .06, v - .04, seed, .749, .62); };
const FURNISH = {
  cafe(W, D, d, q) {
    const c0 = max(d - .5, W * .5), c1 = W - .75, v0 = D - 2.2, v1 = D - 1.55, n = max(1, floor((d - 1.25) / 1.95));
    q.box('counter', c0, c1, v0, v1, 1.08, { face: 'oak' }); q.box('counter', c1, W, v0, v1, 1.08, { flap: 1 }); q.box('backbar', c0, W, D - .52, D, .92); q.box('case', c0 + .12, c0 + 1.42, v0 + .06, v1 - .05, .44, { y: 1.08, fill: 'cakes' }); q.box('machine', c1 - 1.55, c1 - .7, D - .50, D - .06, .46, { y: .92 }); q.box('grinder', c1 - 1.88, c1 - 1.68, D - .42, D - .16, .5, { y: .92 }); q.box('till', c0 + 1.78, c0 + 2.06, v0 + .2, v0 + .4, .3, { y: 1.08 });
    q.box('shelf', c1 - 2.1, W - .15, D - .28, D, .04, { y: 1.72, fill: 'cups' }); q.box('shelf', c1 - 2.1, W - .15, D - .28, D, .04, { y: 2.12, fill: 'pots' }); q.box('menu', c0 + .1, c1 - 2.35, D - .05, D, 1.15, { y: 1.72, words: 'cafe' });
    for (let i = 0; i < n; i++) pair(q, 1.25 + i * 1.95, 1.05, 0, i + 1);
    q.put('armchair', .78, D - .95, HALF + .1, 0, 1, { at: [.75, D - 1.75] }); q.put('armchair', .78, D - 2.75, HALF - .12, 0, 1, { at: [.75, D - 1.95] }); q.put('side', .72, D - 1.85, HALF); q.put('fern', .42, D - 3.75, 1); q.put('aloe', .6, D - 1.72, 2, .55); pair(q, 3.05, D - 1.3, 0, 7); if (D > 6.8) pair(q, 3.05, D - 3.15, 0, 9);
    q.box('bar', d + 1.25, W - .25, .10, .50, 1.02); for (let u = d + 1.75, i = 0; u < W - .5; u += .78, i++) q.put('stool', u, .86, (rnd(i + 3) - .5) * .7, 0, 1, { at: [u, .34], way: 0 }); q.put('fern', W - .42, 1.55, 2); q.put('aloe', d + 1.42, .27, 1, 1.02); q.put('aloe', W - .45, .27, 4, 1.02, 1.1);
    q.box('print', 0, .03, 2.2, 3.0, 1.05, { y: 1.35, art: 0, side: 1 }); q.box('print', 0, .03, 3.3, 3.9, .8, { y: 1.5, art: 1, side: 1 }); q.put('clock', d - 1.15, D - .03, 0, 2.5); q.put('board', d + 1.3, -THICK - .75, .25, 0, 1, { out: 1, words: 'cafe' });
    for (let i = 0; i < 3; i++) q.lamp('shade', c0 + .55 + i * (c1 - c0 - 1.1) / 2, v0 + .3, 2.15, 1); for (let i = 0; i < n; i++) q.lamp('globe', 1.25 + i * 1.95, 1.05, 2.2, .8); q.lamp('globe', 3.05, D - 1.3, 2.2, .8); if (D > 6.8) q.lamp('globe', 3.05, D - 3.15, 2.2, .8); q.lamp('globe', .95, D - 1.85, 2.35, .7); q.lamp('globe', (d + W) / 2 + .6, 1.3, 2.5, .8);
    return { till: [c0 + 1.92, v0 - .5], staff: [[c0 + 1.92, D - 1.05, 0], [c1 - 1.1, D - 1.0, PI]], walls: ['#e9e2d4', '#58695f'], floor: 'oak', head: 'dado' };
  },
  food(W, D, d, q) {
    const u0 = W - 2.35; q.box('counter', u0, u0 + .62, 1.15, 3.7, .92, { face: 'steel', belt: 1 }); q.box('till', u0 + .15, u0 + .45, 2.2, 2.5, .34, { y: .92, turn: 1 }); for (const v of [1.0, 2.12, 3.24]) q.put('cubes', W - .2, v + .3, -HALF, 0, 1, { fill: 'small' });
    const n = floor((W - .7) / 1.14); for (let i = 0; i < n; i++) q.put('rack', .75 + i * 1.14, D - .27, 0, 0, 1, { fill: ['milk', 'tomatoes', 'beans', 'cleaner', 'tin', 'mix'][i % 6] }); q.box('fridge', 0, .72, 2.75, 4.65, 2.05, { side: 1, fill: 'milk' }); q.box('fridge', 0, .72, 4.75, 6.65, 2.05, { side: 1, fill: 'mix' });
    const m = 2.7, k = floor((u0 - 1.7 - m) / 1.1); for (let i = 0; i < k; i++) for (const s of [0, 1]) q.put('cubes', m + .55 + i * 1.1, 4.15 + s * .38, s ? PI : 0, 0, 1, { fill: ['tin', 'beans', 'tomatoes', 'mix'][(i + s * 2) % 4] });
    const goods = ['apple', 'banana', 'pear', 'lemon', 'onion', 'potato']; for (let i = 0; i < goods.length; i++) { const u = .55 + (i % 3) * .84, r = i / 3 | 0; if (u + .4 < d - 1) q.box('crate', u - .38, u + .38, .28 + r * .62, .84 + r * .62, .62 + (1 - r) * .26, { fill: goods[i], tilt: 1 }); }
    q.put('basket', d + 1.25, .5, 0, 0); q.put('basket', d + 1.25, .5, .1, .07); q.put('basket', d + 1.25, .5, -.08, .14); q.put('carton', W - .5, D - 1.4, .3); q.put('carton', W - .55, D - 1.4, -.2, .34, .9); q.put('clock', W - .05, 4.6, -HALF, 2.5); q.box('menu', u0 + .9, W - .02, D - .04, D, .8, { y: 2.45, words: 'food' });
    for (let i = 0; i < 3; i++) for (const v of [1.7, D - 2.1]) q.lamp('tube', W * (i + .5) / 3, v, 3.0, 1.25);
    q.look.push([1.4, 2.1, 0], [3.4, 3.4, PI], [4.6, 5.3, 0], [2.2, D - 1.05, PI], [4.6, D - 1.05, PI], [7.2, D - 1.05, PI], [1.25, 3.7, -HALF], [1.25, 5.6, -HALF]);
    return { till: [u0 - .5, 2.35], staff: [[u0 + 1.12, 2.35, -HALF], [u0 + 1.1, 1.6, -HALF]], walls: ['#eceae3', '#c9d3c6'], floor: 'tiles', head: 'plain' };
  },
  bakery(W, D, d, q) {
    const c1 = W - .95, v0 = D - 2.35, v1 = D - 1.6; q.box('case', .12, min(3.4, c1 - 2.4), v0, v1, 1.28, { y: 0, fill: 'bread', tall: 1 }); q.box('counter', min(3.4, c1 - 2.4), c1, v0, v1, 1.02, { face: 'oak' }); q.box('till', c1 - 1.5, c1 - 1.2, v0 + .2, v0 + .4, .3, { y: 1.02 }); q.box('backbar', 0, W, D - .55, D, .9);
    for (let i = 0; i < 3; i++) q.box('shelf', .3, W - .3, D - .42, D, .04, { y: 1.3 + i * .44, fill: 'loaves', tilt: 1 }); q.box('menu', c1 - 2.3, c1 - .3, D - .03, D, .62, { y: 2.72, words: 'bakery' });
    for (let i = 0; i < 3; i++) { const u = 1.2 + i * 1.95; if (u + 1.1 < d - .85) pair(q, u, 1.05, 0, i + 21); } if (W - d > 2.1) pair(q, W - .75, 2.0, 1, 27); q.put('fern', .42, 2.35, 1); q.put('basket', c1 - .35, v0 + .36, .1, 1.02); q.put('clock', .04, 3.0, HALF, 2.4); q.box('print', W - .03, W, 1.4, 2.4, 1.0, { y: 1.4, art: 2, side: -1 }); q.put('board', d - 1.35, -THICK - .7, -.2, 0, 1, { out: 1, words: 'bakery' });
    for (let i = 0; i < 4; i++) q.lamp('shade', .8 + i * (c1 - 1.2) / 3, v0 + .35, 2.1, .95); q.lamp('globe', 1.6, 1.3, 2.3, .8); q.lamp('globe', d - .4, 1.6, 2.5, .8);
    q.look.push([1.0, v0 - .5, PI], [2.4, v0 - .5, PI]); return { till: [c1 - 1.35, v0 - .5], staff: [[c1 - 1.35, D - 1.1, 0], [1.6, D - 1.1, PI]], walls: ['#efe6d6', '#b98f5f'], floor: 'tiles', head: 'tile' };
  },
  books(W, D, d, q) {
    const n = floor((W - .3) / 1.16), m = floor((D - 2.4) / 1.16), s = (W - n * 1.16) / 2 + .58; for (let i = 0; i < n; i++) q.put('rack', s + i * 1.16, D - .27, 0, 0, 1, { fill: 'books' }); for (let i = 0; i < m; i++) { q.put('rack', .27, 1.7 + i * 1.16, HALF, 0, 1, { fill: 'books' }); }
    q.box('counter', W - 2.5, W - 1.0, 1.65, 2.25, 1.0, { face: 'oak' }); q.box('till', W - 1.6, W - 1.3, 1.85, 2.05, .3, { y: 1.0, turn: 2 }); for (let i = 0; i < 2; i++) q.put('cubes', W - .2, 3.5 + i * 1.12, -HALF, 0, 1, { fill: 'books' }); q.box('print', W - .03, W, 1.4, 2.5, 1.1, { y: 1.4, art: 3, side: -1 });
    const t0 = 2.6, t1 = min(d + .2, 6.2); q.box('stand', t0, t1, 3.1, 4.2, .78, { fill: 'books' }); q.put('armchair', W - .95, D - 1.45, -HALF - .55, 0, 1, { at: [W - 1.6, D - 1.6] }); q.put('side', W - 1.75, D - .95, .2); q.put('aloe', W - 1.72, D - .95, 1, .55); q.put('fern', W - .42, D - .85, 3); q.put('armchair', d + 1.0, D - 1.35, .5, 0, 1, { at: [d + 1.6, D - 1.6] });
    q.box('stand', .75, min(2.4, d - 1.1), .22, .8, .7, { fill: 'books' }); q.box('bar', d + 1.2, W - .3, .10, .46, .62, { fill: 'books' }); q.put('clock', d, D - .05, 0, 2.6);
    q.lamp('globe', (t0 + t1) / 2, 3.65, 2.2, 1); q.lamp('shade', W - 1.75, 1.95, 2.1, .9); q.lamp('globe', 1.9, 1.7, 2.6, .9); q.lamp('globe', W - 1.6, D - 1.6, 2.3, .9); q.lamp('globe', d + .3, D - 1.8, 2.5, .9); q.lamp('globe', 1.7, D - 1.9, 2.5, .9);
    q.look.push([1.15, 2.6, -HALF], [1.15, 4.4, -HALF], [2.2, D - 1.05, PI], [4.6, D - 1.05, PI], [(t0 + t1) / 2, 2.6, PI], [(t0 + t1) / 2, 4.7, 0], [W - .95, 4.0, HALF]);
    return { till: [W - 1.45, 2.75], staff: [[W - 1.45, 1.15, PI], [W - 2.2, 1.15, PI]], walls: ['#e6dfd0', '#3f4c57'], floor: 'parquet', head: 'dado' };
  },
};

// --- a room of a loaded square
export const ROOMS = [];           // those one can enter now
/** World -> room. */
export const local = (R, x, z) => { const X = x - R.x, Z = z - R.z; return [X * R.t[0] + Z * R.t[1], -(X * R.n[0] + Z * R.n[1])]; };
/** Room -> world. */
export const spot = (R, u, v) => [R.x + R.t[0] * u - R.n[0] * v, R.z + R.t[1] * u - R.n[1] * v];
/** A turn in the room (0 looks at the street, a quarter to the right along the wall) -> a heading in the city. */
export const turned = (R, a) => Math.atan2(R.t[0] * sin(a) + R.n[0] * cos(a), R.t[1] * sin(a) + R.n[1] * cos(a));
/** The rooms of a square's houses: called when the square is loaded. */
export function openRooms(s) {
  for (const p of PLACES) for (const b of s.b) {
    if (b[7] !== p.way % 9973 || ROOMS.some(R => R.place === p)) continue; const h = known(b[7], b[0]), poi = placeOf(p); if (h?.way !== p.way || !poi) continue; /* no room where the map has no such place */ const e = plan(b[0], b[6], h)[p.wall], f = e?.f; if (!f) continue;
    const row = bays(f, 0, f.edge ?? .35, e.l - (f.edge ?? .35)), mine = row.slice(p.from, p.to + 1), a = mine[0], z = mine.at(-1), u0 = a.m - a.bw / 2 + (p.from ? .08 : 0), W = z.m + z.bw / 2 - u0 - (p.to < row.length - 1 ? .08 : 0), g = b[2], win = [], q = pieces(); let door = null;
    for (const c of mine) { if (!c.K) continue; const o = opening(c, f.floors[0], f), all = c.K.n * o.w + (c.K.n - 1) * (c.K.gap || 0); for (let i = 0; i < c.K.n; i++) { const m = c.m - all / 2 + o.w / 2 + i * (o.w + (c.K.gap || 0)) - u0, v = { u0: m - o.w / 2, u1: m + o.w / 2, y0: o.lo, y1: o.hi, arch: !!c.K.arch, shop: !!c.K.shop }; if (c.K.door) door = { ...v, u: m, w: o.w }; else win.push(v); } } if (!door) continue;
    const R = { place: p, kind: p.kind, id: b[7], key: s.key, name: poi.name, poi, t: e.t, n: e.n, W, D: p.deep, H: f.floors[0] - .35, T: THICK, g, door, win, wall: f.ground || f.wall, x: e.x + e.t[0] * u0 - e.n[0] * THICK, z: e.z + e.t[1] * u0 - e.n[1] * THICK, leaf: 0, shut: false, live: false, at: u0, glass: f.low?.glass || f.glass || 'white', trim: f.trim || '#e9e4d8' };
    const [ox, oz] = spot(R, door.u, -THICK - .4); R.y = max(g + .03, ht(ox, oz) + .02); [R.cx, R.cz] = spot(R, W / 2, p.deep / 2 - THICK); R.r = hypot(W / 2, p.deep / 2 + THICK) + .1; const [X, Z] = spot(R, door.u, -THICK - 1.0); R.step = { x: X, z: Z, nx: e.n[0], nz: e.n[1] };
    Object.assign(R, FURNISH[p.kind](W, p.deep, door.u, q), { things: q.things, built: q.built, lamps: q.lamps, look: q.look }); furnish(R); ROOMS.push(R);
    if (hypot(poi.x - R.step.x, poi.z - R.step.z) > .01) { Object.assign(poi, R.step); delete B.poiBy; } // the door as this front has it: the same point as `door` of its record, to the centimetre, or check.mjs says so
  }
}
export function closeRooms(key) { for (let i = ROOMS.length - 1; i >= 0; i--) if (ROOMS[i].key === key) ROOMS.splice(i, 1); }
/** What is solid in the room, where one can sit, and a grid of the places one can stand on. */
function furnish(R) {
  R.solid = []; const add = (u, v, w, d, a, tall) => { const c = abs(cos(a)), s = abs(sin(a)), W = (w * c + d * s) / 2, D = (w * s + d * c) / 2; R.solid.push([u - W, u + W, v - D, v + D, tall]); };
  for (const t of R.things) if (t.y < .3 && FOOT[t.n] && !t.out) add(t.u, t.v, FOOT[t.n][0] * t.k, FOOT[t.n][1] * t.k, t.a, TALL[t.n] || .8); for (const b of R.built) if ((b.y || 0) < .3 && b.h > .3) R.solid.push([b.u0, b.u1, b.v0, b.v1, (b.y || 0) + b.h]);
  const c = .15, nu = ceil(R.W / c), nv = ceil(R.D / c), ok = new Uint8Array(nu * nv); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) ok[j * nu + i] = clear(R, (i + .5) * c, (j + .5) * c, .29) ? 1 : 0;
  const seen = new Uint8Array(nu * nv), line = [floor(R.door.u / c) + floor(.5 / c) * nu]; seen[line[0]] = 1; for (let k = 0; k < line.length; k++) { const i = line[k] % nu, j = line[k] / nu | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + a, J = j + b, m = J * nu + I; if (I >= 0 && J >= 0 && I < nu && J < nv && ok[m] && !seen[m]) { seen[m] = 1; line.push(m); } } }
  R.grid = { c, nu, nv, ok: seen, all: ok }; R.seats = R.things.filter(t => SEAT[t.n]).map((t, i) => { const near = stepTo(R, t.u, t.v); return { i, u: t.u, v: t.v, a: t.way ?? t.a, y: SEAT[t.n], n: t.n, at: t.at, out: near, who: null }; }).filter(s => s.out);
  R.till = stepTo(R, ...R.till) || R.till; R.look = R.look.map(([u, v, a]) => { const q = stepTo(R, u, v, .7); return q && [...q, a]; }).filter(Boolean);
}
const clear = (R, u, v, r) => u > r && v > r && u < R.W - r && v < R.D - r && !R.solid.some(b => hypot(max(b[0] - u, 0, u - b[1]), max(b[2] - v, 0, v - b[3])) < r);
/** The nearest place one can walk to from the door. */
export function stepTo(R, u, v, far = 1.15) { const { c, nu, nv, ok } = R.grid; let best = null; const n = ceil(far / c), I = floor(u / c), J = floor(v / c); for (let i = max(0, I - n); i <= min(nu - 1, I + n); i++) for (let j = max(0, J - n); j <= min(nv - 1, J + n); j++) if (ok[j * nu + i]) { const p = [(i + .5) * c, (j + .5) * c], d = hypot(p[0] - u, p[1] - v); if (d < far && (!best || d < best.d)) best = { d, p }; } return best?.p || null; }
/** A way through the furniture, [[u, v], ...], or null. */
export function wayIn(R, a, b) {
  const { c, nu, nv, ok } = R.grid, A = stepTo(R, a[0], a[1], 1.6), Z = stepTo(R, b[0], b[1], 1.6); if (!A || !Z) return null; const id = p => floor(p[0] / c) + floor(p[1] / c) * nu, from = id(Z), to = id(A), prev = new Int32Array(nu * nv).fill(-1), line = [from]; prev[from] = from;
  for (let k = 0; k < line.length && prev[to] < 0; k++) { const i = line[k] % nu, j = line[k] / nu | 0; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const I = i + p, J = j + q, m = J * nu + I; if (I < 0 || J < 0 || I >= nu || J >= nv || !ok[m] || prev[m] >= 0 || p && q && !(ok[j * nu + I] && ok[J * nu + i])) continue; prev[m] = line[k]; line.push(m); } }
  if (prev[to] < 0) return null; const all = []; for (let k = to; ; k = prev[k]) { all.push([(k % nu + .5) * c, ((k / nu | 0) + .5) * c]); if (k === from) break; }
  const sees = (p, q) => { const n = ceil(hypot(p[0] - q[0], p[1] - q[1]) / .07); for (let i = 1; i < n; i++) if (!ok[floor((p[0] + (q[0] - p[0]) * i / n) / c) + floor((p[1] + (q[1] - p[1]) * i / n) / c) * nu]) return false; return true; };
  const out = [all[0]]; for (let i = 0; i < all.length - 1;) { let j = all.length - 1; while (j > i + 1 && !sees(all[i], all[j])) j--; out.push(all[j]); i = j; } return out;
}

// --- what world.js asks
const passage = (R, u, v) => v < 0 && v > -R.T && abs(u - R.door.u) < R.door.w / 2;
/** The room this point is in, its doorway counted, or null. */
export function roomAt(x, z) { for (const R of ROOMS) { const X = x - R.cx, Z = z - R.cz; if (X * X + Z * Z > R.r * R.r) continue; const [u, v] = local(R, x, z); if (u > 0 && v >= 0 && u < R.W && v < R.D || passage(R, u, v)) return R; } return null; }
/** Everything a circle inside touches, the normals in the city's axes. */
export function within(R, x, z, r) {
  const [u, v] = local(R, x, z), d = R.door, out = [], hit = (nu, nv, deep) => out.push({ nx: R.t[0] * nu - R.n[0] * nv, nz: R.t[1] * nu - R.n[1] * nv, deep, wall: true }), corner = (cu, cv) => { const a = u - cu, b = v - cv, l = hypot(a, b); if (l < r) hit(l > 1e-4 ? a / l : 0, l > 1e-4 ? b / l : 1, r - l); };
  if (v < 0) { if (u - d.u + d.w / 2 < r) hit(1, 0, r - (u - d.u + d.w / 2)); if (d.u + d.w / 2 - u < r) hit(-1, 0, r - (d.u + d.w / 2 - u)); return out; }
  if (u < r) hit(1, 0, r - u); if (R.W - u < r) hit(-1, 0, r - R.W + u); if (R.D - v < r) hit(0, -1, r - R.D + v); if (v < r) { if (abs(u - d.u) > d.w / 2) hit(0, 1, r - v); else { corner(d.u - d.w / 2, 0); corner(d.u + d.w / 2, 0); } }
  for (const b of R.solid) { const a = max(b[0] - u, 0, u - b[1]), c = max(b[2] - v, 0, v - b[3]); if (a || c) { const l = hypot(a, c); if (l < r) hit(u < b[0] ? -a / l : a / l, v < b[2] ? -c / l : c / l, r - l); } else { const k = [u - b[0], b[1] - u, v - b[2], b[3] - v], i = k.indexOf(min(...k)); hit([-1, 1, 0, 0][i], [0, 0, -1, 1][i], k[i] + r); } }
  return out;
}
/** Somebody outside at the house wall: null when they are not at the door, else what of the door they touch. */
export function atDoor(R, x, z, r) { const [u, v] = local(R, x, z), d = R.door; if (abs(u - d.u) > d.w / 2 || v < -R.T - 1.5) return null; const out = []; for (const s of [-1, 1]) { const a = u - d.u - s * d.w / 2, b = v + R.T, l = hypot(a, b); if (l < r && l > 1e-4) out.push({ nx: (R.t[0] * a - R.n[0] * b) / l, nz: (R.t[1] * a - R.n[1] * b) / l, deep: r - l, wall: true }); } return out; }
/** Which wall of the house the door is in: called for every wall when a square is loaded. */
export const doorIn = (key, x0, z0, x1, z1) => ROOMS.find(R => { if (R.key !== key) return false; const X = R.x + R.t[0] * R.door.u + R.n[0] * R.T, Z = R.z + R.t[1] * R.door.u + R.n[1] * R.T, l = hypot(x1 - x0, z1 - z0), k = ((X - x0) * (x1 - x0) + (Z - z0) * (z1 - z0)) / l; return k > 0 && k < l && abs((X - x0) * (z1 - z0) - (Z - z0) * (x1 - x0)) / l < .05; }) || null;
