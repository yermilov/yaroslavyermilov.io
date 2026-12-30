// A robot on foot: it goes along a way with the player's own movement (Game.step, the keys of a person) and writes down
// every place where a person would be held up. No second physics here, only somebody who holds the keys and looks at his feet.
// The ground has a height at every point of this city, so there are no holes to fall through; what can go wrong is this:
export const FAULTS = {
  blocked: 'no way on, not even round it: set down behind it',
  around: 'walking straight on ends at something, a step to the side gets past',
  step: 'the ground jumps by more than 19 cm under the feet',
  fall: 'landed more than 35 cm lower',
  house: 'inside the walls of a house',
  under: 'the way goes over a bridge, the feet go more than 1.5 m below it',
};
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot, R = .32, END = 1.2; // R: how wide the player is in sim.js. END: the map draws a path up to the door in the wall, and nobody walks into the wall

/** A line one can ask for a point s metres along it, o metres to its right. */
export function line(p) {
  const q = p.filter((a, i) => !i || hyp(a[0] - p[i - 1][0], a[1] - p[i - 1][1]) > .01), run = [0]; for (let i = 1; i < q.length; i++) run.push(run[i - 1] + hyp(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const leg = s => { let i = 1; while (i < q.length - 1 && run[i] < s) i++; return i; };
  return { len: run.at(-1), at(s, o = 0) { s = Math.max(0, Math.min(run.at(-1), s)); const i = leg(s), A = q[i - 1], Z = q[i], l = run[i] - run[i - 1], t = (s - run[i - 1]) / l, X = (Z[0] - A[0]) / l, z = (Z[1] - A[1]) / l; return [A[0] + X * l * t - z * o, A[1] + z * l * t + X * o]; },
    /** How far along somebody is who was at `s` a moment ago: a way that comes back to itself is not cut short. */
    near(x, z, s) { let best = [1e9, s]; for (let i = leg(Math.max(0, s - 2)); i < q.length && run[i - 1] < s + 4; i++) { const A = q[i - 1], l = run[i] - run[i - 1], X = (q[i][0] - A[0]) / l, Z = (q[i][1] - A[1]) / l, t = Math.max(0, Math.min(l, (x - A[0]) * X + (z - A[1]) * Z)), d = hyp(x - A[0] - X * t, z - A[1] - Z * t); if (d < best[0] - 1e-6) best = [d, run[i - 1] + t]; } return best; } };
}

/** Everything one should be able to walk: the footpaths of the map, square by square, and both pavements of the bridges for cars, there and back. */
export function ways(W, only = () => true) {
  const { B, squares, finished } = W, out = [], KIND = ['path', 'dirt path', 'steps', 'footbridge'];
  for (const s of squares.values()) if (only(s.key)) s.path.forEach(([kind, w, a]) => { let p = []; const flush = () => { if (p.length > 1 && line(p).len > 1) out.push({ what: KIND[kind], over: kind === 3, p }); p = []; };
    for (let i = 0; i < a.length; i += 2) { const A = [a[i], a[i + 1]], Z = p.at(-1) || (i ? [a[i - 2], a[i - 1]] : A), n = Math.max(1, Math.ceil(hyp(A[0] - Z[0], A[1] - Z[1]) / 2)); for (let k = 1; k <= n; k++) { const q = [Z[0] + (A[0] - Z[0]) * k / n, Z[1] + (A[1] - Z[1]) * k / n]; if (finished(...q, 5)) p.push(q); else flush(); } } flush(); }); // the city ends where the map does
  for (const b of B.over) if (!b.foot) for (const o of [1, -1]) for (const back of [false, true]) { const m = []; for (let i = 0; i < b.p.length; i += 3) m.push([b.p[i], b.p[i + 1]]); const l = line(m), p = []; const n = Math.ceil(l.len / 4); for (let k = 0; k <= n; k++) p.push(l.at(l.len * k / n, o * (b.half - .85))); if (back) p.reverse(); if (only(`${Math.floor(m[0][0] / B.tile)}_${Math.floor(m[0][1] / B.tile)}`)) out.push({ what: 'bridge', over: true, p }); }
  return out;
}

/** Walks one way. { faults: [{ kind, x, z, s, by, m }], walked, jumped, len }: `by` names what stood there, `m` is how many metres were jumped, stepped aside or fallen. */
export function follow(W, g, way, { run = false } = {}) {
  const { floor, ht, inside, push, squareAt, touch } = W, l = line(way.p), m = g.me, faults = [], DT = 1 / 60; let s = 0, walked = 0, jumped = 0, last = null, off = false, air = null;
  const tell = (kind, by, n, x = m.x, z = m.z) => faults.push({ kind, x, z, s, by, m: n });
  const level = (x, z) => floor(x, z, way.over ? 499 : ht(x, z) + .5), free = (x, z) => { const y = level(x, z); return !inside(x, z) && g.dry(x, z, y) && !g.solid(x, z, R, y, m); };
  const put = (x, z) => { Object.assign(m, { x, z, y: level(x, z), v: 0, vy: 0, air: false, fall: null, leap: null, sit: null }); g.ride = null; last = air = null; };
  const [a, b] = [0, l.len].map(s => level(...l.at(s))), sunk = () => way.over ? a + (b - a) * s / l.len - m.y : 0; // how deep he is under the straight line between the two ends of a bridge
  /** What is there, a hand's breadth ahead of him on the way he wants to go. */
  const name = (x, z, a) => { for (const d of [0, .15, .3, .5]) { const X = x + sin(a) * d, Z = z + cos(a) * d; if (inside(X, Z)) return 'house'; if (!g.dry(X, Z, m.y)) return 'water'; const t = touch(X, Z, R + .05, m.y, true).sort((p, q) => q.deep - p.deep)[0]; if (t?.post) return t.post.kind || 'post'; if (t) return inside(X - t.nx * .6, Z - t.nz * .6) || inside(X + sin(a) * .5, Z + cos(a) * .5) ? 'house' : 'fence'; for (const b of g.bodies(X, Z, 7)) if (hyp(b.x - X, b.z - Z) < (b.L || 1) + .8) return b.kind || 'car'; for (const b of squareAt(X, Z)?.bins || []) if (hyp(b.x - X, b.z - Z) < 1) return 'bin'; } return 'something'; };
  /** One sixtieth of a second towards a point, and a look at the feet every ten centimetres. */
  const key = (x, z) => feet({ go: 1, turn: 0, look: Math.atan2(x - m.x, z - m.z), run }), feet = hands => {
    const X = m.x, Z = m.z; g.step(hands); const d = hyp(m.x - X, m.z - Z); walked += d;
    if (inside(m.x, m.z)) { if (!off) tell('house', 'house', 0); off = true; } else if (sunk() > 1.5) { if (!off) tell('under', 'no deck', 0); off = true; const f = faults.findLast(f => f.kind === 'under'); f.m = Math.max(f.m, sunk()); } else off = false;
    if (m.y > floor(m.x, m.z, m.y + .5) + .02) { air ??= last?.y ?? m.y; return; } // nothing under the feet. m.air tells of a jump only, not of an edge one walks over
    if (air !== null) { const h = air - m.y; if (h > .35) tell('fall', 'edge', h); last = { x: m.x, z: m.z, y: m.y }; air = null; return; }
    if (!last) { last = { x: m.x, z: m.z, y: m.y }; return; } const gone = hyp(m.x - last.x, m.z - last.z), up = m.y - last.y; if (gone < .1 && Math.abs(up) < .19) return; if (Math.abs(up) > .19 && Math.abs(up) > gone * 1.5) tell('step', up > 0 ? 'up' : 'down', Math.abs(up)); last = { x: m.x, z: m.z, y: m.y };
  };
  /** Lets go of the keys until he stands: a fall that began just before the end of the way, or before he is set down elsewhere, is told as well. */
  const land = () => { for (let n = 0; air !== null && n < 5 / DT; n++) feet({ go: 0, turn: 0, look: m.a }); };
  /** To a point off the line; false when he makes no headway. */
  const reach = (x, z) => { let least = hyp(x - m.x, z - m.z), idle = 0; for (let n = 0; n < 9 / DT; n++) { if (hyp(x - m.x, z - m.z) < .3) return true; key(x, z); const d = hyp(x - m.x, z - m.z); if (d < least - .05) { least = d; idle = 0; } else if (++idle > .5 / DT) return false; } return false; };
  /** Sets him down on the next free place of the way from s on; how far that is, or null at its end. */
  const hop = from => { for (let t = from; t <= l.len; t += .4) { const [x, z] = l.at(t); if (free(x, z)) { put(x, z); s = t; return t - from; } } return null; };
  const first = hop(0); if (first === null) { const [x, z] = l.at(0); put(x, z); tell('blocked', name(x, z, 0), l.len, x, z); return { faults, walked, jumped: l.len, len: l.len }; }
  if (first > END) { const [x, z] = l.at(0), [X, Z] = l.at(1); jumped += first; const me = { ...m }; put(x, z); tell('blocked', name(x, z, Math.atan2(X - x, Z - z)), first, x, z); Object.assign(m, me); }
  for (let mark = s, idle = 0; s < l.len - .5;) {
    key(...l.at(s + 1)); s = Math.max(s, l.near(m.x, m.z, s)[1]); if (s > mark + .12) { mark = s; idle = 0; continue; } if (++idle < .7 / DT) continue;
    if (l.len - s < END) break; land(); const [x, z] = [m.x, m.z], s0 = s, [ax, az] = l.at(s + 1), by = name(x, z, Math.atan2(ax - x, az - z)), y = m.y; let past = null;
    for (const [far, o] of [[1.6, .9], [1.6, -.9], [1.6, 2], [1.6, -2], [5.5, 2], [5.5, -2], [5.5, 3.5], [5.5, -3.5]]) { const to = Math.min(l.len, s0 + far), end = Math.min(l.len, to + .9); if (reach(...l.at(s0 - .3, o)) && reach(...l.at(to, o)) && reach(...l.at(end))) { past = Math.abs(o); s = end; break; } land(); Object.assign(m, { x, z, y, v: 0, vy: 0, air: false }); last = air = null; }
    if (past !== null) faults.push({ kind: 'around', x, z, s: s0, by, m: past }); else { faults.push({ kind: 'blocked', x, z, s: s0, by, m: 0 }); const f = faults.at(-1), n = hop(s0 + .8); f.m = n === null ? l.len - s0 : n + .8; jumped += f.m; if (n === null) break; }
    mark = s; idle = 0;
  }
  land(); return { faults, walked, jumped, len: l.len };
}
/** Through the door of every shop from six metres before it to a step behind it, and out again. */
export const doors = ({ ROOMS, spot }) => ROOMS.flatMap(Q => { const p = [-Q.T - 6, -Q.T - 3, -Q.T, .9].map(v => spot(Q, Q.door.u, v)); return [{ what: `door of the ${Q.kind}, in`, R: Q, p }, { what: `door of the ${Q.kind}, out`, R: Q, p: [...p].reverse() }]; });
/** A town with nobody in it: whoever walks by may stand in the way, but that is not a fault of the way. Parked cars stay, and so does all that is fixed. */
export function empty(Game, now) { const g = new Game({ cars: 0, people: 0, trams: 0, buses: 0, now }); g.rollTrains = () => {}; g.inner.next = 1e9; g.shy = true; return g; }
/** What the robot found that was not known before (fresh), and what of the known is no longer there (gone). One known place answers for one that was found: a second fence beside the first is new. Known places are in walk.json, written by SAVE=1 node tools/walk.mjs. Of the things one only steps round, parked cars nearly all of them, the number is kept and not the places: they move with every change to the parking. */
export function news(l, known) {
  const now = l.filter(f => f.kind !== 'around'), pairs = [], used = new Set(); now.forEach(f => known.places.forEach(k => { const d = hyp(k[1] - f.x, k[2] - f.z); if (k[0] === f.kind && d < 5) pairs.push([d, f, k]); }));
  for (const [, f, k] of pairs.sort((a, b) => a[0] - b[0])) if (!used.has(f) && !used.has(k)) used.add(f).add(k); return { fresh: now.filter(f => !used.has(f)), gone: known.places.filter(k => !used.has(k)) };
}
/** The same place found from two sides, or on both sides of the edge of a square, is told once. */
export const merge = l => l.filter((f, i) => !l.slice(0, i).some(o => o.kind === f.kind && hyp(o.x - f.x, o.z - f.z) < 2));
