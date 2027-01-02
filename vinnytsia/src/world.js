// The city as the rules see it: height, water, walls, bridges, streets. No three.js here, so tools/check.mjs can run it in node.
// Metres; x east, z south, y up from the river. A heading `a` looks along (sin a, cos a).
import { footprint, station } from './sights.js';
import { SIZE } from './body.js';
import { JUNCTIONS } from './junctions.js';
import { BOXES, outline } from './boxes.js';
import { DIDUKH, LANTERNS, SHUT, YARD, YOUNG, didukhPosts } from './yard.js';
import { lift } from './level.js';
import { ROOMS, atDoor, claim, closeRooms, doorIn, local, openRooms, roomAt, spot, within } from './rooms.js';
/** A tile is a deflated JSON in base64: the page's frame may load scripts but not read files. */
export async function unpack(b64) { const b = atob(b64), v = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); return JSON.parse(await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()); }
/** Heights come as steps, row by row; the first number of a row steps from the row above. */
const heights = (a, w) => { const y = new Int16Array(a.length); for (let i = 0; i < a.length; i++) y[i] = a[i] + (i % w ? y[i - 1] : i ? y[i - w] : 0); return y; };
export const rnd = s => { s = Math.sin(s * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const wrap = a => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };

export let B = null;                 // tiles/base.js
/** Does the didukh stand on its square? The rules tell by their calendar (count in sim.js); without it nothing there stops anybody. */
export const yule = { on: false };
export const squares = new Map();    // 'i_j' -> one finished square with its fine ground, houses, trees, things
const CELL = 12, OFF = 16800, walls = new Map(), gates = new Map(), posts = new Map(), roads = new Map(), train = new Map(), trams = new Map(), ties = new Map(), slabs = new Map(); // OFF keeps cell numbers positive and is a whole number of cells
const num = (x, z) => ((x + OFF) / CELL | 0) * 4096 + ((z + OFF) / CELL | 0), NONE = [];
const near = (m, x, z) => m.get(num(x, z)) || NONE;
const put = (m, k, v, s) => { const l = m.get(k); l ? l.push(v) : m.set(k, [v]); s?.cells.add(k); };
/** Files a straight piece under every cell it comes within `r` of. */
const spread = (m, x0, z0, x1, z1, r, v, s) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 3)), seen = new Set(); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; for (const a of [-r, r]) for (const b of [-r, r]) seen.add(num(x + a, z + b)); } for (const k of seen) put(m, k, v, s); };

// --- the whole zone
export function setBase(v) {
  B = v; const g = B.ground; g.y = heights(g.y, g.w); g.x0 = B.rim[0]; g.z0 = B.rim[2]; const T = B.tile; B.by = new Map();
  B.edges = B.edges.map(([a, b, w, c, one, name, bits, lanes, q], id) => {
    const p = [q[0] / 100, q[1] / 100, q[2] / 100], run = [0]; let [X, Z, Y] = q; for (let i = 3; i < q.length; i += 3) { X += q[i]; Z += q[i + 1]; Y += q[i + 2]; p.push(X / 100, Z / 100, Y / 100); run.push(run.at(-1) + Math.hypot(q[i], q[i + 1]) / 100); }
    const e = { id, a, b, w, cls: B.cls[c], rank: c, one, name, bridge: bits & 1, wire: bits & 2, dirt: bits & 4, lanes, p, run, len: run.at(-1) || .01 };
    const own = new Set(); for (let i = 3; i < p.length; i += 3) { spread(roads, p[i - 3], p[i - 2], p[i], p[i + 1], 2, [e, i / 3 - 1]); const n = Math.ceil((run[i / 3] - run[i / 3 - 1]) / 40) || 1; for (let k = 0; k <= n; k++) for (const o of [-30, 30]) for (const u of [-30, 30]) own.add(Math.floor((p[i - 3] + (p[i] - p[i - 3]) * k / n + o) / T) + '_' + Math.floor((p[i - 2] + (p[i + 1] - p[i - 2]) * k / n + u) / T)); }
    for (const k of own) (B.by.get(k) || B.by.set(k, []).get(k)).push(e);
    return e;
  });
  if (B.raft) { const [x, z, a, l] = B.raft; for (let o = -l / 2; o <= l / 2; o += 1.5) { const X = x + Math.cos(a) * o, Z = z - Math.sin(a) * o; put(posts, num(X, Z), { x: X, z: Z, r: 1.6, kind: 'raft' }); } } // a boat goes round it
  B.out = Array.from({ length: B.nodes }, () => []); B.all = Array.from({ length: B.nodes }, () => []); B.at = [];
  for (const e of B.edges) { const p = e.p; B.at[e.a] = [p[0], p[1]]; B.at[e.b] = [p.at(-3), p.at(-2)]; B.all[e.a].push([e, 1]); B.all[e.b].push([e, -1]); if (e.cls === 'service') continue; B.out[e.a].push([e, 1]); if (!e.one) B.out[e.b].push([e, -1]); }
  for (const b of B.bridges) { b.run = [0]; for (let i = 3; i < b.p.length; i += 3) b.run.push(b.run.at(-1) + Math.hypot(b.p[i] - b.p[i - 3], b.p[i + 1] - b.p[i - 2])); b.len = b.run.at(-1); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < b.p.length; i += 3) { x0 = Math.min(x0, b.p[i]); x1 = Math.max(x1, b.p[i]); z0 = Math.min(z0, b.p[i + 1]); z1 = Math.max(z1, b.p[i + 1]); } b.box = [x0 - 14, x1 + 14, z0 - 14, z1 + 14]; }
  B.over = B.bridges.filter(b => b.big && !b.rail); B.spans = B.bridges.filter(b => b.rail); B.poi = B.poi.map(([kind, uk, en, x, z, hours], i) => ({ i, kind, name: [uk, en], x, z, hours })); /* hours: the number of its opening_hours in B.hours, where the map has them (hours.js) */ claim(); /* the places one can walk into are among them (rooms.js) */ B.art = (B.art || []).map(([kind, uk, en, x, z, a, size]) => ({ kind, name: [uk, en], x, z, a, size, mural: size < 0 }));
  for (const [to, list, n] of [[train, B.railway || [], 2], [trams, B.tracks, 3]]) for (const l of list) for (let i = 0; i + n + 1 < l.length; i += n) spread(to, l[i], l[i + 1], l[i + n], l[i + n + 1], 4, [l[i], l[i + 1], l[i + n], l[i + n + 1]]);
  layTracks(); B.lines = B.tracks.map(p => { const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); return { p, run, len: run.at(-1) }; }); crossings(); joinLines(); joins(); for (const l of B.transit) passes(l); for (const J of B.cross) queues(J); /* the crossings first: a bus keeps to a lane of theirs. Then the lines, and where each goes through a crossing */
}
/** The lines that trains run on, and what stands along them: { p, run, len } by name; the platforms, by cells; masts, lamps and the pillars of roofs, by squares. */
function layTracks() {
  const R = B.trains; B.track = {}; B.stand = new Map(); if (!R) return; for (const [k, p] of Object.entries(R.lines)) { const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); B.track[k] = { p, run, len: run.at(-1) }; for (let i = 0; i + 5 < p.length; i += 3) spread(ties, p[i], p[i + 1], p[i + 3], p[i + 4], 1, [p[i], p[i + 1], p[i + 3], p[i + 4], p[i + 2], p[i + 5]]); }
  const stand = (x, z, r, kind) => { const k = Math.floor(x / B.tile) + '_' + Math.floor(z / B.tile); (B.stand.get(k) || B.stand.set(k, []).get(k)).push([x, z, r, kind]); };
  for (const [, pieces, lamps] of R.quay) { for (const a of pieces) { let x = 0, z = 0; for (let i = 0; i < a.length; i += 2) { x += a[i] / a.length * 2; z += a[i + 1] / a.length * 2; } put(slabs, num(x, z), a); } for (const [x, z] of lamps) stand(x, z, .12, 'globe'); }
  for (const [x, z, a, f, g] of R.masts) for (const o of [f, g]) stand(x - Math.cos(a) * o, z + Math.sin(a) * o, .22, 'mast');
  for (const [x, z, r] of station(B)?.posts || []) stand(x, z, r, 'pillar');
}
/** How far a platform rises above the ground. */
export const RISE = .34;
/** Is this on a platform of the railway station? */
export const onQuay = (x, z) => near(slabs, x, z).some(a => within2(a, x, z));
/** Homes all over the city, from the blocks of the distant view: where people come from and go to. */
export function setFar(v) {
  B.far = v; B.homes = []; const T = B.tile; for (const [key, [b, t]] of Object.entries(v)) {
    const [i, j] = key.split('_').map(Number), blocks = []; for (let k = 0; k < b.length;) { const n = b[k++], h = b[k++] / 5, g = b[k++] / 5, wall = b[k++], id = b[k++], a = []; let X = 0, Z = 0, cx = 0, cz = 0; for (let q = 0; q < n; q++) { X += b[k++]; Z += b[k++]; a.push(i * T + X / 4, j * T + Z / 4); cx += X / 4 / n; cz += Z / 4 / n; } blocks.push({ a, h, g, wall, id }); if (wall !== 2 && finished(i * T + cx, j * T + cz, 10)) B.homes.push({ n: B.homes.length, x: i * T + cx, z: j * T + cz, h, wall, id, key, a }); }
    v[key] = { blocks, trees: t.map((c, k) => k % 3 === 0 ? c + i * T : k % 3 === 1 ? c + j * T : c) };
  }
}
/** Do the ways of drivers meet at node n, so that somebody has to let somebody pass? Where more than two streets lead out of it, and where two or more lead in and there are three at least: two one-way streets that cross have two ways out and no more, and a slip road that joins has one. */
export const knot = n => { if (B.out[n].length > 2) return true; let all = 0, ins = 0; for (const [e, d] of B.all[n]) if (e.cls !== 'service') { all++; if (!e.one || d < 0) ins++; } return all > 2 && ins > 1; };
/** Junctions with traffic lights: which nodes stand under them, and which streets share one green. */
function crossings() {
  B.signal = new Map(); const nodes = []; for (let n = 0; n < B.nodes; n++) if (B.out[n].length > 1 && knot(n)) nodes.push(n);
  const groups = []; for (const [x, z] of B.lights) { let g = groups.find(g => Math.hypot(g.x - x, g.z - z) < 38); if (!g) groups.push(g = { x, z, n: 0, id: groups.length }); g.x = (g.x * g.n + x) / (g.n + 1); g.z = (g.z * g.n + z) / (g.n + 1); g.n++; }
  for (const g of groups) { g.nodes = nodes.filter(n => Math.hypot(B.at[n][0] - g.x, B.at[n][1] - g.z) < 30); if (!g.nodes.length) continue; let main = null; for (const n of g.nodes) for (const [e, d] of B.all[n]) if (e.cls !== 'service' && (!main || e.w > main.w)) main = { w: e.w, a: heading(e, d) }; g.a = main.a; g.shift = rnd(g.id) * 60; for (const n of g.nodes) B.signal.set(n, g); }
  B.cross = JUNCTIONS.map(junction); B.app = new Map(); for (const J of B.cross) { for (const n of J.nodes) B.signal.set(n, J); for (const a of J.in.values()) B.app.set(a.key, a); }
}
const heading = (e, d) => { const q = along(e, d > 0 ? Math.min(6, e.len) : Math.max(0, e.len - 6)); return q.a; };
/** A street taken one way, as a number: `d` is 1 from its first end to its second. */
export const way = (e, d) => e.id * 2 + (d > 0 ? 1 : 0);
/** A crossing described in junctions.js: its nodes, the ways in (`in`, by street and direction) and out, every way through it that a lane allows (`mv`), and its phases laid out on the clock. `bad` lists what does not fit the map. */
/** Where a one-way street runs beside another carriageway nearer than both are wide (the fork of a divided road), its lanes keep to the right of what the neighbour needs: the offset of lane k at s metres along street e. */
export function keep(e, s, off, k = 0) { const t = e.lo; if (!t) return off; const lo = t[Math.min(t.length - 1, Math.max(0, s / 2 | 0))]; return lo < -90 ? off : Math.min(Math.max(off, lo + 2.4 * k), Math.max(off, e.w / 2 - 1)); }
/** For every two metres of one-way street e: how far left of its middle a car may drive and still leave the carriageway on its left alone; null when nothing is that near. */
function squeeze(e) {
  if (!e.one) return null; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < e.p.length; i += 3) { x0 = Math.min(x0, e.p[i]); x1 = Math.max(x1, e.p[i]); z0 = Math.min(z0, e.p[i + 1]); z1 = Math.max(z1, e.p[i + 1]); }
  const near = B.edges.filter(g => g !== e && g.cls !== 'service' && g.a !== e.b && g.b !== e.b && g.a !== e.a && !(g.b === e.a && !g.one) && (() => { for (let i = 0; i < g.p.length; i += 3) if (g.p[i] > x0 - 40 && g.p[i] < x1 + 40 && g.p[i + 1] > z0 - 40 && g.p[i + 1] < z1 + 40) return true; return false; })());
  const out = []; let any = false; for (let s = 0; s <= e.len + 1.9; s += 2) { const q = along(e, Math.min(s, e.len)); let lo = -99; for (const g of near) { const p = project(g, q.x, q.z); if (p.s < .7 || p.s > g.len - .7) continue; const r = along(g, p.s), X = r.x - q.x, Z = r.z - q.z, d = Math.hypot(X, Z); if (d < 8 && -X * Math.cos(q.a) + Z * Math.sin(q.a) < -.1 && Math.abs(r.y - q.y) < 3) lo = Math.max(lo, (g.one ? (g.w > 6 ? g.w / 4 : 0) : g.w / 4) + 2.3 - d); } if (lo > 1 - e.w / 2) any = true; if (lo > -.3 - e.w / 4) e.tight = s + 1; out.push(lo); }
  if (!any) e.tight = 0; return any ? out : null; // tight: so far from its start the street holds one line of cars and not two
}
function junction(R) {
  const J = { ...R, rec: true, id: R.key, x: R.at[0], z: R.at[1], n: 1, nodes: [], in: new Map(), out: [], mv: new Map(), inner: [], bad: [], lines: [], walks: new Map(), a: (Object.values(R.arms)[0] || 0) * Math.PI / 180 }, inner = new Set();
  for (let n = 0; n < B.nodes; n++) if (B.at[n] && Math.hypot(B.at[n][0] - J.x, B.at[n][1] - J.z) < R.r && B.all[n].some(([e]) => e.cls !== 'service')) { J.nodes.push(n); inner.add(n); }
  const arm = h => { let best = null; for (const [k, a] of Object.entries(R.arms)) { const d = Math.abs(wrap(h - a * Math.PI / 180)); if (d < .44 && !(best?.d < d)) best = { k, d }; } return best?.k; };
  for (const n of J.nodes) for (const [e, d] of B.all[n]) { if (e.cls === 'service') continue; if (inner.has(d > 0 ? e.b : e.a)) { if (d > 0) J.inner.push(e); continue; } const h = wrap(heading(e, d) + (d < 0 ? Math.PI : 0)), k = arm(h); if (!k) { J.bad.push(`street ${e.id} leaves at ${Math.round(h * 180 / Math.PI)} degrees and fits no arm`); continue; }
    if (!e.one || d < 0) { const l = (R.lanes[k] || []).map(s => s.split(' ')), m = l.length || 1; if (!l.length) J.bad.push(`arm ${k} has a way in and no lanes`); const ap = { J, key: way(e, -d), e, d: -d, n, arm: k, a: wrap(h + Math.PI), lanes: l, stop: R.stop?.[k] ?? 5, offs: l.map((_, i) => e.one ? ((i + .5) / m - .5) * e.w : (i + .5) / m * e.w / 2), mv: [] }; J.in.set(ap.key, ap);
      // a tram track along the left edge of a one-way street is not a lane: the lanes share what is left to the right of the tram
      if (e.one) { const q = along(e, ap.d > 0 ? e.len - ap.stop : ap.stop), a = q.a + (ap.d < 0 ? Math.PI : 0); let lo = -e.w / 2; for (const g of B.lines) { const r = along(g, project(g, q.x, q.z).s), t = -(r.x - q.x) * Math.cos(a) + (r.z - q.z) * Math.sin(a); if (Math.hypot(r.x - q.x, r.z - q.z) < e.w && t < 2.3 - e.w / 2) lo = Math.max(lo, t + 1.45); } if (lo > -e.w / 2) { ap.rail = lo; ap.offs = ap.offs.map((v, i) => Math.max(v, lo + 1 + 2.5 * i)); } } } // pushed to the right only as far as needed: the buses keep to the old right lane, and a lane laid between two of theirs is driven into from both sides
    if (!e.one || d > 0) J.out.push({ e, d, n, arm: k, a: h }); }
  for (const k of Object.keys(R.lanes)) if (![...J.in.values()].some(a => a.arm === k)) J.bad.push(`lanes of arm ${k}, by which nobody comes`);
  // a yard or a service road that opens into the crossing has no light and no line in the record: whoever leaves it may take any way out, and gives way to everybody
  for (const n of J.nodes) for (const [e, d] of B.all[n]) if (e.cls === 'service' && (!e.one || d < 0)) { const ap = { J, key: way(e, -d), e, d: -d, n, arm: 'yard' + e.id, a: wrap(heading(e, d) + (d < 0 ? 0 : Math.PI)), lanes: [Object.keys(R.arms)], stop: Math.min(4, e.len / 2), offs: [e.one ? 0 : e.w / 4], mv: [], minor: true }; J.in.set(ap.key, ap); }
  const path = (ap, to) => { const q = [[ap.n, []]], seen = new Set([ap.n]); while (q.length) { const [u, p] = q.shift(); for (const [e, d] of B.out[u]) { const x = J.out.find(x => x.e === e && x.d === d), o = d > 0 ? e.b : e.a; if (x) { if (x.arm === to && e !== ap.e) return [x, [...p, [e, d]]]; } else if (inner.has(o) && !seen.has(o)) { seen.add(o); q.push([o, [...p, [e, d]]]); } } } return null; };
  for (const ap of J.in.values()) for (const to of new Set(ap.lanes.flat())) { const r = path(ap, to), key = ap.arm + '>' + to; if (!r) { if (!ap.minor) J.bad.push(`no way ${key}`); continue; } const t = wrap(r[0].a - ap.a), m = { J, key, ap, ex: r[0], steps: [[ap.e, ap.d], ...r[1]], turn: t > .52 ? 'left' : t < -.52 ? 'right' : 'through' }; m.rank = { through: 0, right: 1, left: 2 }[m.turn]; m.lanes = ap.lanes.map((l, i) => l.includes(to) ? i : -1).filter(i => i >= 0); m.minor = !!ap.minor; ap.mv.push(m); J.mv.set(key, m);
    // each lane of the way keeps its own side beyond the stop line too: of two lanes that go the same way the left one takes the left lane of a wide street; a single lane takes the side it came by, and the only lane of a street takes the left one for a left turn
    m.off = {}; for (const l of m.lanes) { const left = m.lanes.length > 1 ? (m.lanes.indexOf(l) + .5) / m.lanes.length < .5 : ap.lanes.length > 1 ? (l + .5) / ap.lanes.length < .5 : m.turn === 'left'; m.off[l] = m.steps.map(([e], i) => !i ? ap.offs[l] : e.one ? (e.w > 6 ? (left ? -1 : 1) * e.w / 4 : 0) : e.w > 12.4 ? e.w * (left ? .125 : .375) : e.w / 4); } }
  // what the map says of the lanes. Its count of them comes with the street (`lanes`, baked); where each leads is the `map` of the record, the street's turn:lanes: as many lanes, and each leads where the map says. The ways out of an arm, from the leftmost to the rightmost, are the map's left, through and right in that order
  for (const ap of J.in.values()) { const n = ap.e.one ? ap.e.lanes : ap.e.lanes >> 1; if (!ap.minor && n > 0 && ap.lanes.length && ap.lanes.length !== n) J.bad.push(`arm ${ap.arm} has ${ap.lanes.length} lanes, and its street has ${n} in the map`); }
  for (const [k, [id, tl, own = '']] of Object.entries(R.map || {})) { const ap = [...J.in.values()].find(a => a.arm === k), skip = own.split(' '), src = `the map (way ${id}, turn:lanes=${tl})`; if (!ap) { J.bad.push(`map of arm ${k}, by which nobody comes`); continue; }
    const tags = tl.split('|').map(s => [...new Set(s.split(';').map(t => t.includes('left') ? 'left' : t.includes('right') ? 'right' : t === 'through' ? 'through' : ''))]), kinds = ['left', 'through', 'right'].filter(t => tags.some(l => l.includes(t))), outs = ap.mv.filter(m => !skip.includes(m.ex.arm)).sort((a, b) => wrap(b.ex.a - ap.a) - wrap(a.ex.a - ap.a)).map(m => m.ex.arm);
    if (tags.length !== ap.lanes.length) J.bad.push(`arm ${k} has ${ap.lanes.length} lanes, and ${src} has ${tags.length}`); else if (kinds.length !== outs.length) J.bad.push(`arm ${k} leads to ${outs.join(', ')}, and ${src} knows ${kinds.join(', ')}`);
    else tags.forEach((l, i) => { if (l.includes('')) return; /* a lane of which the map says nothing */ const want = l.map(t => outs[kinds.indexOf(t)]).sort().join(' '), has = ap.lanes[i].filter(a => !skip.includes(a)).sort().join(' '); if (want !== has) J.bad.push(`lane ${i} of arm ${k} leads to ${has}, and by ${src} to ${want}`); }); }
  for (const ap of J.in.values()) if (ap.e.one) { ap.e.lo = squeeze(ap.e); for (const [f, d] of B.all[ap.e.a]) if (d < 0 && f.one && f.lo === undefined) f.lo = squeeze(f); }
  let t = 0; J.ph = R.phases.map(([len, keys]) => { const p = { t0: t, len, span: len + R.amber + R.clear, set: new Set(keys.split(' ')) }; t += p.span; return p; }); J.cycle = t; J.keys = new Set(J.ph.flatMap(p => [...p.set]));
  const all = [...J.mv.values()]; for (const m of all) { m.foes = new Set(); m.gives = new Set(); m.meet = new Map(); m.tk = {}; m.from = [-(m.steps[0][0].len - m.ap.stop)]; m.steps.forEach(([e], i) => { if (i) m.from.push(m.from[i - 1] + m.steps[i - 1][0].len); }); } J.foes = new Map(all.map(m => [m.key, m.foes])); // from: where each street of the way begins, in metres past the stop line
  // The line a driver really draws through the crossing from each lane: he looks some metres ahead along his lane and steers there, so he cuts every corner. Drawn by the rule the cars drive by (moveCars in sim.js) at a town pace, from the stop line to fourteen metres out; each point with its metres past the stop line.
  const spot = (e, d, o, s) => { const q = along(e, d > 0 ? s : e.len - s), a = q.a + (d < 0 ? Math.PI : 0); return { x: q.x - Math.cos(a) * o, z: q.z + Math.sin(a) * o, a }; };
  const trace = (m, l) => { const V = 5, H = .1, look = 4.5 + V * .45, side = Math.min(2.2, V * .3) * H, pts = []; let i = 0, [e, d] = m.steps[0], s = e.len - m.ap.stop, off = m.off[l][0], { x, z, a } = spot(e, d, off, s);
    for (let n = 0; n < 2000; n++) { const nx = m.steps[i + 1]; if (n) { const r = project(e, x, z).s, u = d > 0 ? r : e.len - r; if (u > s && u < s + 6) s = u; } if (!nx && s > Math.min(14, e.len - .5)) break; pts.push([x, z, m.from[i] + s]);
      const t = s + look <= e.len || !nx ? spot(e, d, off, Math.min(e.len, s + look)) : spot(nx[0], nx[1], m.off[l][i + 1], Math.min(nx[0].len, s + look - e.len)), da = wrap(Math.atan2(t.x - x, t.z - z) - a), far = Math.max(2, Math.hypot(t.x - x, t.z - z));
      a += clamp(2 * Math.sin(da) / far * V, -1.6, 1.6) * H; x += Math.sin(a) * V * H; z += Math.cos(a) * V * H; s += V * H * clamp(Math.cos(da) + .1, .2, 1); { const r = i ? V * .8 * H : side; off += clamp(m.off[l][i] - off, -r, r); }
      if (s >= e.len) { if (!nx) break; s -= e.len; i++; [e, d] = nx; const q = spot(e, d, 0, s), to = m.off[l][i]; off = clamp(-(x - q.x) * Math.cos(q.a) + (z - q.z) * Math.sin(q.a), Math.min(to, 1 - e.w / 2), Math.max(to, e.w / 2 - 1)); } }
    return pts; };
  J.tracks = []; for (const m of all) for (const l of m.lanes) J.tracks.push(m.tk[l] = { m, ln: l, pts: trace(m, l), meet: new Map(), kind: 'road', W: 1, key: m.key, a: m.ap.a, turn: m.turn, minor: m.minor });
  // where the line of one lane comes nearer to another than a car is wide: from which metre to which (third value: they join and stay together). Lanes of one street that lead apart may cross like that with green for both; ways from different streets that do are foes
  const cut = (a, b) => { let i0 = -1, i1 = -1; a.pts.forEach((p, i) => { if (b.pts.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.4)) { if (i0 < 0) i0 = i; i1 = i; } }); return i0 < 0 ? null : [a.pts[i0][2] - 1, a.pts[i1][2] + 1, i1 === a.pts.length - 1]; };
  for (const a of J.tracks) for (const b of J.tracks) if (a !== b && !(a.m.ap === b.m.ap && a.ln === b.ln) && !a.meet.has(b)) { const x = cut(a, b), y = cut(b, a); if (x && y) { a.meet.set(b, x); b.meet.set(a, y); } }
  for (const a of J.tracks) for (const [b, z] of a.meet) if (a.m.ap !== b.m.ap) { const m = a.m, k = b.m.key, was = m.meet.get(k), end = z[2] ? z[0] + 3 : z[1]; m.foes.add(k); m.meet.set(k, was ? [Math.min(was[0], z[0]), Math.max(was[1], end)] : [z[0], end]); }
  // who turns left on green gives way to those who come towards him and go straight on or to the right: that pair may have green together, no other foes may
  for (const a of all) if (a.minor) a.gives = new Set(a.foes); else if (a.turn === 'left') for (const k of a.foes) { const b = J.mv.get(k); if (!b.minor && b.turn !== 'left' && Math.abs(wrap(a.ap.a - b.ap.a)) > 2.6) a.gives.add(k); }
  for (const k of J.keys) { const [a, b] = k.split('>'); if (!(a in R.arms) || !(b in R.arms)) J.bad.push(`phase names ${k}, and there is no such arm`); } for (const [k, m] of J.mv) if (!J.keys.has(k) && !m.minor) J.bad.push(`${k} never has green`);
  return J;
}
/** May these two ways through a described crossing never have green together? */
export const hostile = (J, a, b) => J.foes.get(a)?.has(b) && !J.mv.get(a).gives.has(b) && !J.mv.get(b).gives.has(a);
/** Half the width a line through a crossing needs: a tram's, a bus's (the trolleybus is the widest of them). A car's lane is given 1 m. And how near two of them may come before they count as touching. */
const WIDE = { tram: 1.12, road: 1.25 }, SLACK = .25;
/** Where a line of trams or buses goes through the described crossings: [{ J, key: the way FROM>TO it takes, stop: how far along the line its nose waits at red, tk: its line through the crossing }]. Found once for each line. */
export function passes(l) {
  return l.cross ||= B.cross.flatMap(J => { const out = [], near = (x, z) => J.nodes.some(n => Math.hypot(B.at[n][0] - x, B.at[n][1] - z) < 9) || J.inner.some(e => project(e, x, z).d < 9); let s0 = -1;
    for (let s = 0; s <= l.len + 2; s += 2) { const q = along(l, Math.min(s, l.len)), on = s <= l.len && Math.hypot(q.x - J.x, q.z - J.z) < J.r + 80 && near(q.x, q.z); if (on && s0 < 0) s0 = s; if (!on && s0 >= 0) { const a = along(l, Math.max(0, s0 - 4)).a, b = along(l, Math.min(l.len, s + 2)).a, by = (h, arms) => Object.entries(arms).map(([k, v]) => [k, Math.abs(wrap(v * Math.PI / 180 - h))]).sort((p, q) => p[1] - q[1])[0], from = by(wrap(a + Math.PI), J.arms), to = by(b, J.arms);
      if (from[1] < 1 && to[1] < 1 && from[0] !== to[0]) { let stop = s0 - 1, least = 12; for (const p of J.in.values()) if (p.arm === from[0]) { const m = along(p.e, p.d > 0 ? p.e.len - p.stop : p.stop), w = p.d * (p.offs.reduce((a, b) => a + b, 0) / (p.offs.length || 1)), o = { x: m.x - Math.cos(m.a) * w, z: m.z + Math.sin(m.a) * w }; for (let u = Math.max(0, s0 - 50); u < s0 + 12; u++) { const q = along(l, u), d = Math.hypot(q.x - o.x, q.z - o.z); if (d < least && (d < 6 || Math.cos(q.a - p.a) > .94)) { least = d; stop = u; } } } /* level with the stop line of the cars: in their lane, or on rails of its own that run beside the street the same way */ const p = { J, key: from[0] + '>' + to[0], stop, s0, s1: s - 2 }; p.tk = lineTrack(J, l, p); out.push(p); } s0 = -1; } }
    return out; });
}
/** The line a tram or a bus draws through a crossing, from its stop line to fourteen metres out, each point with its metres past that line; `back` is where it stands while it waits. Lines that take the same way share one. */
function lineTrack(J, l, p) {
  const kind = l.kind === 'tram' ? 'tram' : 'road', pts = [], back = []; for (let u = 0; u <= p.s1 - p.stop + 14 && p.stop + u <= l.len; u++) { const q = lane(l, p.stop + u); pts.push([q.x, q.z, u]); } for (let u = 1; u <= (kind === 'tram' ? 22 : 12) && p.stop - u >= 0; u++) { const q = lane(l, p.stop - u); back.push([q.x, q.z, q.a]); }
  const id = kind + ' ' + p.key + ' ' + pts.filter((_, i) => i % 8 === 0).map(q => Math.round(q[0] * 4) + ',' + Math.round(q[1] * 4)).join(' '); let t = J.lines.find(t => t.id === id); if (t) return t;
  const [from, to] = p.key.split('>'), a = wrap(J.arms[from] * Math.PI / 180 + Math.PI), turn = wrap(J.arms[to] * Math.PI / 180 - a);
  t = { id, liner: true, kind, key: p.key, a, turn: turn > .52 ? 'left' : turn < -.52 ? 'right' : 'through', W: WIDE[kind], pts, back, far: [...pts], meet: new Map() }; for (let u = pts.length; u < pts.length + 40 && p.stop + u <= l.len; u++) { const q = lane(l, p.stop + u); t.far.push([q.x, q.z, u]); } /* far: the same line for forty metres more, to see whose queue it leads through */ for (const o of [...J.tracks, ...J.lines]) relate(t, o); J.lines.push(t); return t;
}
/** Two lines through a crossing, whoever drives them: where they would touch. For each of the two: from which metre past its stop line, to which, and whether they stay together from there on (then the place is free again three metres after its beginning: whoever comes second drives behind the first).
 *  Three things two lines can do, and only one of them is written down. They CROSS or JOIN: that is a place only one may be in. They run in ONE LANE from the stop line on (a bus among the cars, a car on the rails): one drives behind the other, and nothing is written. They run SIDE BY SIDE: nothing either. */
function relate(a, b) {
  const thr = a.W + b.W + SLACK, head = (t, i) => { const k = Math.min(t.pts.length - 1, Math.max(1, i)), p = t.pts[k], q = t.pts[k - 1]; return Math.atan2(p[0] - q[0], p[1] - q[1]); }, nearest = (t, P) => { let d = 1e9, k = -1; for (let i = 0; i < t.pts.length; i++) { const h = Math.hypot(P[0] - t.pts[i][0], P[1] - t.pts[i][1]); if (h < d) { d = h; k = i; } } return [d, k]; };
  if (a.pts.length < 2 || b.pts.length < 2) return; const same = (a, b) => { const [d, k] = nearest(b, a.pts[0]); return d < thr && Math.cos(head(a, 0) - head(b, k)) > .7; }; if (same(a, b) || same(b, a)) return;
  const cut = (a, b) => { let i0 = -1, i1 = -1, k1 = 0, least = 1e9, apart = false; for (let i = 0; i < a.pts.length; i++) { const [d, k] = nearest(b, a.pts[i]); if (d < thr) { if (i0 < 0) i0 = i; i1 = i; k1 = k; least = Math.min(least, d); if (Math.cos(head(a, i) - head(b, k)) < .7) apart = true; } } if (i0 < 0 || !apart && least > thr - .6) return null; /* two lanes of one street that only brush each other while they run the same way are side by side */ const joins = i1 === a.pts.length - 1 && Math.cos(head(a, i1) - head(b, k1)) > .7; return [a.pts[i0][2] - 1, joins ? a.pts[i0][2] + 3 : a.pts[i1][2] + 1, joins]; };
  const x = cut(a, b), y = cut(b, a); if (x && y) { a.meet.set(b, x); b.meet.set(a, y); }
}
/** Does whoever drives line a through a described crossing let line b go first while both may go? A yard gives way to everybody. Whoever is not on rails gives way to the tram, wherever it comes from and wherever it turns. Among the like, whoever turns left gives way to those who come towards him and do not. */
export const gives = (a, b) => !!a.minor || !b.minor && (a.kind !== b.kind ? b.kind === 'tram' : a.turn === 'left' && b.turn !== 'left' && Math.abs(wrap(a.a - b.a)) > 2.6);
/** May these two lines never have green together? They meet, come from different streets, and neither gives way to the other. */
export const clash = (a, b) => a.meet.has(b) && a.key.split('>')[0] !== b.key.split('>')[0] && !gives(a, b) && !gives(b, a);
/** Nobody's line may lead through the place where others wait for their light: neither through the cars behind a stop line nor through a tram that stands before its own. What does is written into `bad`. */
function queues(J) {
  const all = [...J.tracks, ...J.lines], hits = (x, z, a, w, skip) => all.find(t => t !== skip && (t.far || t.pts).some((p, i, l) => i && Math.hypot(p[0] - x, p[1] - z) < t.W + w + SLACK && Math.cos(Math.atan2(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) - a) < .7)), seen = new Set(), tell = s => { if (!seen.has(s)) { seen.add(s); J.bad.push(s); } };
  for (const p of J.in.values()) { if (p.minor) continue; p.offs.forEach((off, i) => { for (let u = 1; u <= 10; u++) { const s = p.e.len - p.stop - u; if (s < 0) break; const q = along(p.e, p.d > 0 ? s : p.e.len - s), a = q.a + (p.d < 0 ? Math.PI : 0), o = keep(p.e, s, off, i), t = hits(q.x - Math.cos(a) * o, q.z + Math.sin(a) * o, a, 1); if (t) { tell(`the line ${t.key}${t.liner ? ' of a ' + (t.kind === 'tram' ? 'tram' : 'bus') : ''} leads through lane ${i} of arm ${p.arm}, ${u} m behind its stop line`); break; } } }); }
  for (const l of J.lines) for (const [x, z, a] of l.back) { const t = hits(x, z, a, l.W, l); if (t) { tell(`the line ${t.key}${t.liner ? ' of a ' + (t.kind === 'tram' ? 'tram' : 'bus') : ''} leads through where a ${l.kind === 'tram' ? 'tram' : 'bus'} waits for ${l.key}`); break; } }
}
/** 'green', 'amber' or 'red' for a way FROM>TO through a described crossing at second t. */
export function state(J, key, t) { const c = (((t + (J.offset || 0)) % J.cycle) + J.cycle) % J.cycle; for (let i = 0; i < J.ph.length; i++) { const p = J.ph[i], u = c - p.t0; if (u < 0 || u >= p.span) continue; if (!p.set.has(key)) return 'red'; if (u < p.len) return 'green'; return J.ph[(i + 1) % J.ph.length].set.has(key) ? 'green' : u < p.len + J.amber ? 'amber' : 'red'; } return 'red'; }
/** The lights of one crossing never show green to both streets: 22 s of green, 3 s of amber, 2 s of red for everybody, then the other street. */
const BEAT = 54, HALF = 27, GREEN = 22, AMBER = 3;
/** 'green', 'amber' or 'red' for whoever comes to junction g with this heading. At a described crossing: for the way straight on from the arm that heading comes by. */
export function lamp(g, a, t) {
  if (g.rec) { let best = null; for (const p of g.in.values()) { if (p.minor) continue; const d = Math.abs(wrap(p.a - a)); if (!best || d < best.d) best = { d, p }; } return best ? state(g, shown(best.p).key, t) : 'red'; }
  const main = Math.abs(Math.sin(a - g.a)) < .7, c = (((t + g.shift) % BEAT) + BEAT) % BEAT, k = main ? c : (c + HALF) % BEAT; return k < GREEN ? 'green' : k < GREEN + AMBER ? 'amber' : 'red';
}
/** The way a light over an arm stands for: straight on if there is one, else the first. */
const shown = p => p.mv.find(m => m.turn === 'through') || p.mv[0] || { key: p.arm + '>' };
/** The colour of a drawn light at x, z that faces drivers who come with heading a. */
export function lit(g, a, x, z, t) { if (!g.rec) return lamp(g, a, t); let best = null; for (const p of g.in.values()) { if (p.minor) continue; const q = along(p.e, p.d > 0 ? p.e.len - p.stop : p.stop), d = Math.hypot(q.x - x, q.z - z) + Math.abs(wrap(p.a - a)) * 8; if (!best || d < best.d) best = { d, p }; } return best ? state(g, shown(best.p).key, t) : 'red'; }
/** The crossing with lights nearest to x, z. */
const crossingAt = (x, z) => { let best = null, d = 1e9; for (const g of B.signal.values()) { const r = Math.hypot(g.x - x, g.z - z); if (r < d) { d = r; best = g; } } return best; };
/** The street whose middle is nearest to x, z among those drawn along heading a, or against it. */
function streetOf(x, z, a) { let best = null; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (const [e, k] of near(roads, x + i * CELL, z + j * CELL)) { if (e.cls === 'service') continue; const p = e.p, o = k * 3, X = p[o + 3] - p[o], Z = p[o + 4] - p[o + 1], n = X * X + Z * Z || 1, t = clamp(((x - p[o]) * X + (z - p[o + 1]) * Z) / n, 0, 1), d = Math.hypot(x - p[o] - X * t, z - p[o + 1] - Z * t), c = (X * Math.sin(a) + Z * Math.cos(a)) / Math.sqrt(n); if (Math.abs(c) > .9 && !(best?.d <= d)) best = { d, e, s: e.run[k] + Math.sqrt(n) * t, dir: Math.sign(c) }; } return best; }
/** Whom a light of the map speaks to: { to: the headings of those drivers beside it, by: their headings 6 m before the crossing, where the cars read their phase (a street may bend in between), g: the crossing whose phase it shows }. `a` is only the way its street was drawn. On a one-way street: who drives along it. Else: who comes up to the crossing, and both when it stands in the middle of it or no crossing is near. */
function faced(x, z, a) {
  const r = streetOf(x, z, a), g = crossingAt(x, z), back = wrap(a + Math.PI), one = v => [v > 0 ? a : back], f = g ? (g.x - x) * Math.sin(a) + (g.z - z) * Math.cos(a) : 0;
  // the end of its street that lies at a crossing tells best: the middle of the lights may be beyond the light itself
  const ends = r ? [[r.e.b, r.e.len - r.s, r.dir], [r.e.a, r.s, -r.dir]].filter(([n, d]) => B.signal.has(n) && d < 40) : [], end = ends.length < 2 ? ends[0] : r.e.one ? ends[0] : ends.find(([n]) => B.signal.get(n) === g);
  const to = r?.e.one ? one(r.dir) : ends.length === 1 ? end[1] < 4 ? [a, back] : one(end[2]) : !g || Math.hypot(g.x - x, g.z - z) > 40 || Math.abs(f) < 4 ? [a, back] : one(f); if (!end) return { to, by: to, g };
  const e = r.e, h = end[0] === e.b ? along(e, Math.max(0, e.len - 6)).a : along(e, Math.min(6, e.len)).a + Math.PI, up = end[2] > 0 ? a : back; return { to, by: to.map(v => wrap(Math.cos(v - up) > 0 ? h : h + Math.PI)), g: B.signal.get(end[0]) };
}
/** May somebody on foot step on street e at crossing g, and be over it `need` seconds later? Yes while nobody who drives along it has green: neither who comes in by it, nor who leaves by it straight on, nor who crosses the middle on it. Who turns into it gives way. */
export function walk(g, e, t, need = 0) {
  if (!g.rec) { const a = along(e, e.len / 2).a; for (let u = 0; u < need; u += 1.5) if (lamp(g, a, t + u) !== 'red') return false; return lamp(g, a, t + need) === 'red'; }
  let keys = g.walks.get(e); if (!keys) g.walks.set(e, keys = [...g.mv.values()].filter(m => m.ap.e === e || m.ex.e === e && m.turn === 'through' || m.steps.slice(1, -1).some(s => s[0] === e)).map(m => m.key));
  for (let u = 0; u < need; u += 1.5) if (keys.some(k => state(g, k, t + u) !== 'red')) return false; return keys.every(k => state(g, k, t + need) === 'red');
}
/** Every line one can ride: trams first, then buses and trolleybuses, each one way. `back` is the number of the line that brings it home. */
let outset = [];
/** Is it where a bus or a trolleybus sets out? Nobody parks there: with a car in its place the line would find no room and never come (Service.tick). */
export const setsOut = (x, z) => outset.some(p => Math.hypot(p.x - x, p.z - z) < p.r);
export function joinLines() { B.rail = joinRails(B.routes); for (const l of B.rail) { l.kind = 'tram'; l.nose = 7; } const road = joinRoads(B.city || []), n = B.rail.length; for (const l of road) l.back += n; B.transit = [...B.rail, ...road]; outset = road.map(l => { const half = l.kind === 'bus' ? 3.6 : 5.95; return { ...along(l, 22 - half), r: half + 2 + 2.6 + .9 }; }); /* its nose at 22 m, two metres free before and behind it (Game.room), half of the longest car, and a driver stops a little short */ for (const l of B.transit) for (const s of l.stops) { const q = along(l, s.s); s.x = q.x; s.z = q.z; } }
/** Where the rails of two tram lines meet: they run together into one track, or one crosses the other. B.joins = [{ x, z, on: how many lines, cross }], and on each of those lines `joins`: [{ M: the place, s0, s1 }] in the order it comes to them, from the metre of the line where two trams would touch already to the first metre of the common track, or to the metre where the rails that cross are clear again. Most of them have no light, and a light does not tell two trams apart that both have green: whoever takes the place first drives through it whole (sim.js `allowed`). Found from the lines alone, each against the pieces of the others that lie near it. */
function joins() {
  const FOUL = 2 * WIDE.tram + .5, g = new Map(), R = B.rail, places = []; R.forEach((l, j) => { l.joins = []; for (let i = 3; i < l.p.length; i += 3) spread(g, l.p[i - 3], l.p[i - 2], l.p[i], l.p[i + 1], 3, [j, i]); });
  R.forEach((l, i) => { const D = R.map(() => 0), C = R.map(() => 0), st = R.map(() => ''), s0 = R.map(() => 0), from = R.map(() => ''), low = R.map(() => 99), at = R.map(() => 0), zone = new Map(), spans = []; let q;
    // `look`: how far the rails of each other line are from metre `s` of this one (squared) and how they run to it; `kind`: apart, nearer than two trams are wide, or one track
    const look = s => { q = along(l, s); const sa = Math.sin(q.a), ca = Math.cos(q.a); D.fill(99); for (const [j, k] of near(g, q.x, q.z)) { if (j === i) continue; const p = R[j].p, X = p[k] - p[k - 3], Z = p[k + 1] - p[k - 2], n = X * X + Z * Z || 1, t = clamp(((q.x - p[k - 3]) * X + (q.z - p[k - 2]) * Z) / n, 0, 1), dx = q.x - p[k - 3] - X * t, dz = q.z - p[k - 2] - Z * t, d = dx * dx + dz * dz; if (d < D[j]) { D[j] = d; C[j] = (sa * X + ca * Z) / Math.sqrt(n); } } }, kind = j => D[j] >= FOUL * FOUL ? 'far' : D[j] < .35 * .35 && C[j] > .98 ? 'same' : 'near';
    // nearly all of a line runs on one track with some lines and beside the other track of the street: nothing changes there. So first every fourth metre (no crossing is shorter than two trams are wide, 5.5 m), and metre by metre only the stretches where another line is near or comes or goes
    for (let s = 0; s <= l.len; s += 4) { look(s); let stir = false; for (let j = 0; j < R.length; j++) { const k = kind(j); if (k === 'near' || s && k !== st[j]) stir = true; st[j] = k; } if (stir) { const a = Math.max(0, s - 12), b = Math.min(l.len, s + 8); spans.length && spans.at(-1)[1] >= a ? spans.at(-1)[1] = b : spans.push([a, b]); } }
    for (const [a, b] of spans) for (let s = a; s <= b; s++) { look(s); for (let j = 0; j < R.length; j++) { const d = D[j], now = kind(j); if (s === a) { st[j] = from[j] = now; low[j] = 99; continue; } if (now === 'near' && d < low[j]) { low[j] = d; at[j] = s; } if (now === st[j]) continue; if (now === 'near') { s0[j] = s; from[j] = st[j]; low[j] = d; at[j] = s; }
      // apart, then nearer than two trams are wide, then one track: a join (short of five metres it is a kink in the drawing). Apart, the other rails right under these, apart again: a crossing, and of a track that runs alongside for a while before or after it only the 25 m either side count. Rails that come near and never under (the other track of the same street) are neither
      if (st[j] === 'near' && from[j] === 'far') { const cross = now === 'far' && low[j] < .6 * .6 && s - s0[j] >= 3; if (cross || now === 'same' && s - s0[j] >= 5) { const c = cross ? along(l, at[j]) : q, a = cross ? Math.max(s0[j], at[j] - 25) : s0[j], b = cross ? Math.min(s, at[j] + 25) : s; let M = places.find(m => m.cross === cross && Math.hypot(m.x - c.x, m.z - c.z) < (cross ? 5 : 8)); if (!M) places.push(M = { x: c.x, z: c.z, on: 0, cross }); const z = zone.get(M); if (z) { z.s0 = Math.min(z.s0, a); z.s1 = Math.max(z.s1, b); } else zone.set(M, { M, s0: a, s1: b }); } } st[j] = now; } }
    l.joins = [...zone.values()].sort((a, b) => a.s0 - b.s0); for (const z of l.joins) z.M.on++; });
  B.joins = places.filter(M => M.on > 1); for (const l of R) l.joins = l.joins.filter(z => z.M.on > 1);
}
/** The lane a bus keeps to: the outer one, metres to the right of the middle. */
const outer = e => e.one ? (e.w > 6 ? e.w / 4 : 0) : e.w > 12.4 ? e.w * .375 : e.w / 4;
/** Bus and trolleybus lines from the streets they take: the outer lane, with round corners. nodes: the junctions on the way; a stop's `pull` is how far the bus turns out to the kerb there. */
function joinRoads(list) {
  return list.map(([ref, wire, from, fromEn, to, toEn, steps, halts], id) => {
    const p = [], nodes = [], span = [], last = () => p.length / 3 - 1, add = (x, z, y) => { const n = p.length; if (!n || Math.hypot(x - p[n - 3], z - p[n - 2]) > .4) p.push(x, z, y); };
    const way = steps.map(v => { const e = B.edges[Math.abs(v) - 1], d = Math.sign(v), p = B.app.get(e.id * 2 + (d > 0 ? 1 : 0)), o = p && !p.minor && p.offs.length ? p.offs.reduce((b, v) => Math.abs(v - outer(e)) < Math.abs(b - outer(e)) ? v : b) : outer(e); /* before the lights of a described crossing a bus is in a lane and not between two: the one nearest to where it drives anyhow */ return { e, d, o, at: s => { const q = along(e, clamp(d > 0 ? s : e.len - s, 0, e.len)); if (d < 0) q.a += Math.PI; return { x: q.x - Math.cos(q.a) * o, z: q.z + Math.sin(q.a) * o, y: q.y, a: q.a }; } }; });
    const cut = way.map((w, i) => { const n = way[i + 1]; if (!n) return [0, 0]; const t = Math.abs(wrap(n.at(.1).a - w.at(w.e.len - .1).a)), c = Math.max(Math.min(24, Math.abs(w.o - n.o) * 4), t < .1 ? 1 : Math.min(11, 3 + t * 5)); return [Math.min(c, w.e.len * .45), Math.min(c, n.e.len * .45)]; });
    way.forEach((w, i) => {
      const s0 = i ? cut[i - 1][1] : 0, s1 = w.e.len - cut[i][0], n = Math.max(1, Math.ceil((s1 - s0) / 3.5)); for (let k = 0; k <= n; k++) { const q = w.at(s0 + (s1 - s0) * k / n); add(q.x, q.z, q.y); if (!k) span.push([last(), s0]); } span[i].push(last(), s1); const f = way[i + 1]; if (!f) return;
      const A = w.at(s1), Z = f.at(cut[i][1]), d = Math.hypot(Z.x - A.x, Z.z - A.z), t = Math.abs(wrap(Z.a - A.a)), k = t > 2.6 ? Math.max(6, d) : d * .42, m = Math.max(1, Math.ceil((d + (t > 2.6 ? 12 : 0)) / 1.8)), from = last();
      for (let q = 1; q < m; q++) { const u = q / m, v = 1 - u, b = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; add(b[0] * A.x + b[1] * (A.x + Math.sin(A.a) * k) + b[2] * (Z.x - Math.sin(Z.a) * k) + b[3] * Z.x, b[0] * A.z + b[1] * (A.z + Math.cos(A.a) * k) + b[2] * (Z.z - Math.cos(Z.a) * k) + b[3] * Z.z, A.y + (Z.y - A.y) * u); }
      nodes.push({ n: w.d > 0 ? w.e.b : w.e.a, before: w.d > 0 ? w.e.a : w.e.b, k: from + m / 2 | 0, w: w.e.w, a: A.a, hold: knot(w.d > 0 ? w.e.b : w.e.a) });
    });
    for (let q = 0; q < 60; q++) { let sharp = 0; for (let i = 3; i + 3 < p.length; i += 3) { const ax = p[i] - p[i - 3], az = p[i + 1] - p[i - 2], bx = p[i + 3] - p[i], bz = p[i + 4] - p[i + 1], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz); if (Math.abs(ax * bz - az * bx) < .15 * la * lb * Math.min(la, lb) && ax * bx + az * bz > 0) continue; sharp++; p[i] += (bx - ax) / 4; p[i + 1] += (bz - az) / 4; } if (!sharp) break; } // no bus turns tighter than about 7 m
    const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); for (const n of nodes) n.s = run[Math.min(n.k, run.length - 1)];
    const l = { ref, kind: wire ? 'trolley' : 'bus', nose: 2.5, p, run, len: null, nodes, back: id ^ 1, from: [from, fromEn], to: [to, toEn], stops: [] }; l.len = run.at(-1); /* not inside the braces: there V8's compilers now and then gave some lines the length of another one (README, «A line with another's length») */
    for (const [k, d, name] of halts) { const [ka, s0, kb, s1] = span[k], a = run[ka], b = run[kb], s = a + clamp((d - s0) / (s1 - s0 || 1), 0, 1) * (b - a), e = way[k].e; if (s > 40 && s < l.len - 30 && s > (l.stops.at(-1)?.s ?? 0) + 70) l.stops.push({ s, d: 0, name: B.halts[name], pull: clamp(e.w / 2 - way[k].o - 1.42, 0, 3) }); }
    return l;
  });
}
/** A point of a bus line, turned out to the kerb near a stop. */
export function lane(l, s) { const q = along(l, s); if (l.kind === 'tram') return q; for (const k of l.stops) { const d = Math.abs(k.s - 2 - s); if (d < 24) { const t = clamp((24 - d) / 15, 0, 1), o = k.pull * t * t * (3 - 2 * t); q.x -= Math.cos(q.a) * o; q.z += Math.sin(q.a) * o; break; } } return q; }
/** The tram routes, each one way, with its stops and the number of the line that brings the tram back. */
export function joinRails(routes) {
  const out = []; for (const [ref, , , p] of routes) {
    if (p.length < 60) continue; const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); const l = { ref, p, run, len: run.at(-1) }; if (l.len < 300) continue;
    const seen = new Map(); for (const s of B.stops) { const q = project(l, s[0], s[1]); if (q.d < 14 && q.s > 30 && q.s < l.len - 6 && !(seen.get(s[2])?.d < q.d)) seen.set(s[2], { s: q.s, d: q.d, name: [s[2], s[3]] }); }
    l.stops = [...seen.values()].sort((a, b) => a.s - b.s); out.push(l);
  }
  out.forEach((l, i) => { l.back = out.findIndex((k, j) => j !== i && k.ref === l.ref); }); return out.some(l => l.back < 0) ? out.filter(l => l.back >= 0).map((l, i, a) => ({ ...l, back: a.findIndex((k, j) => j !== i && k.ref === l.ref) })) : out;
}
/** A point `s` metres along a line {p:[x,z,y,...], run}: x, z, y and the heading there. */
export function along(l, s) {
  const r = l.run, n = r.length; let a = 0, b = n - 1; while (b - a > 1) { const m = a + b >> 1; r[m] <= s ? a = m : b = m; }
  const t = (s - r[a]) / (r[b] - r[a] || 1), i = a * 3, j = b * 3, p = l.p;
  return { x: p[i] + (p[j] - p[i]) * t, z: p[i + 1] + (p[j + 1] - p[i + 1]) * t, y: p[i + 2] + (p[j + 2] - p[i + 2]) * t, a: Math.atan2(p[j] - p[i], p[j + 1] - p[i + 1]) };
}
export function project(l, x, z) {
  let best = { d: 1e9, s: 0 }; const p = l.p;
  for (let i = 3; i < p.length; i += 3) { const X = p[i] - p[i - 3], Z = p[i + 1] - p[i - 2], n = X * X + Z * Z || 1, t = clamp(((x - p[i - 3]) * X + (z - p[i - 2]) * Z) / n, 0, 1), d = Math.hypot(x - p[i - 3] - X * t, z - p[i - 2] - Z * t); if (d < best.d) best = { d, s: l.run[i / 3 - 1] + Math.sqrt(n) * t }; }
  return best;
}

// --- one finished square
const FINE = 4;
export function addSquare(key, v) {
  const [i, j] = key.split('_').map(Number), T = B.tile, n = T / FINE + 1, s = { key, i, j, x0: i * T, z0: j * T, n, sign: [], ...v, y: heights(v.y, n), cells: new Set(), lamps: [], parked: [], bins: [] };
  squares.set(key, s); slot(i, j, s); s.marks = Object.values(B.marks).filter(m => m.r[0] > s.x0 - 90 && m.r[0] < s.x0 + T + 90 && m.r[1] > s.z0 - 90 && m.r[1] < s.z0 + T + 90);
  s.b = s.b.map(b => { const d = lift(b[0], b[6], b[2], b[7]); return d ? [b[0], b[1], b[2] + d, ...b.slice(3)] : b; }); s.rooms = Array.from({ length: 100 }, () => []); for (const a of [...s.b.map(b => b[0]), ...s.marks.map(m => m.r)]) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); z0 = Math.min(z0, a[i + 1]); z1 = Math.max(z1, a[i + 1]); } const c = (v, o) => clamp((v - o) / T * 10 | 0, 0, 9); for (let p = c(x0, s.x0); p <= c(x1, s.x0); p++) for (let q = c(z0, s.z0); q <= c(z1, s.z0); q++) s.rooms[p * 10 + q].push([x0, x1, z0, z1, a]); }
  openRooms(s); for (const p of s.prop) if (p[0] === 'bus') for (const R of ROOMS) { const [u, v] = local(R, p[1], p[2]), o = u - R.door.u; if (v < 0 && v > -9 && Math.abs(o) < 3.8) [p[1], p[2]] = spot(R, R.door.u + (o < 0 ? -3.8 : 3.8), v); } archways(s); s.b.forEach((b, i) => { const a = b[0], n = a.length; for (let k = 0; k < n; k += 2) { const x = a[k], z = a[k + 1], X = a[(k + 2) % n] - x, Z = a[(k + 3) % n] - z, l = Math.hypot(X, Z) || 1; let u = 0; for (const [p, q] of [...holes(s, i, k / 2), [l, l]]) { if (p > u) wall(s, x + X * u / l, z + Z * u / l, x + X * p / l, z + Z * p / l, 1, b[1] + b[2]); u = Math.max(u, q); } } });
  for (const m of s.marks) { const a = m.r, n = a.length; if (Math.floor(a[0] / T) === i && Math.floor(a[1] / T) === j) for (let k = 0; k < n; k += 2) wall(s, a[k], a[k + 1], a[(k + 2) % n], a[(k + 3) % n], 1); }
  for (const [[x, z], [X, Z]] of station(B)?.walls || []) if (Math.floor(x / T) === i && Math.floor(z / T) === j) wall(s, x, z, X, Z, 0);
  for (const p of [...YARD.map(l => l.p), ...SHUT]) for (let k = 0; k + 3 < p.length; k += 2) if (Math.floor(p[k] / T) === i && Math.floor(p[k + 1] / T) === j) wall(s, p[k], p[k + 1], p[k + 2], p[k + 3], 0);
  for (const f of s.fence) for (let k = 0; k + 3 < f[2].length; k += 2) wall(s, f[2][k], f[2][k + 1], f[2][k + 2], f[2][k + 3], 0, f[1]);
  for (const o of B.art) if (!o.mural && Math.floor(o.x / T) === i && Math.floor(o.z / T) === j) for (const [x, z, r] of footprint(o)) post(s, x, z, r, 'monument');
  if (Math.floor(DIDUKH.x / T) === i && Math.floor(DIDUKH.z / T) === j) for (const [x, z, r] of didukhPosts()) post(s, x, z, r, 'didukh');
  for (const o of BOXES) if (Math.floor(o.x / T) === i && Math.floor(o.z / T) === j) { const c = outline(o); c.forEach(([x, z], k) => wall(s, x, z, ...c[(k + 1) % 4], 0)); }
  for (let k = 0; k < YOUNG.length; k += 3) if (Math.floor(YOUNG[k] / T) === i && Math.floor(YOUNG[k + 1] / T) === j) s.t = [...s.t, ...YOUNG.slice(k, k + 3)];
  for (let k = 0; k < s.t.length; k += 3) post(s, s.t[k], s.t[k + 1], trunk(s.t[k], s.t[k + 1], s.t[k + 2]), 'tree');
  for (const [x, z, r, kind] of B.stand.get(key) || []) post(s, x, z, r, kind);
  streetThings(s); swingsOf(s); lindens(s); pitchesOf(s); benchesOf(s); flocksOf(s);
  return s;
}
/** `top`: how high it is, for what is thrown at it. A house: above the sea; a fence: above its ground. */
const wall = (s, x0, z0, x1, z1, solid, top = solid ? 1e3 : 1.8) => { const l = Math.hypot(x1 - x0, z1 - z0); if (l > .05) spread(walls, x0, z0, x1, z1, 1.8, [x0, z0, x1, z1, -(z1 - z0) / l, (x1 - x0) / l, l, solid, s.key, solid === 1 ? doorIn(s.key, x0, z0, x1, z1) : null, top], s); };
/** The ways under the houses of a square: { b: number of the house, top: height of the ceiling, a: outline, wall: the same exactly at the walls, for the picture, side: for each piece of it the wall of the house it opens, or -1, car: wide enough for one }. */
function archways(s) {
  s.gates = (s.gate || []).map(([b, top, a0, side, car]) => { const a = [...a0], m = a.length; side.forEach((q, i) => { if (q < 0) return; const j = i * 2, k = (j + 2) % m, X = a0[k] - a0[j], Z = a0[k + 1] - a0[j + 1], l = Math.hypot(X, Z) || 1; for (const e of [j, k]) { a[e] -= Z / l * .08; a[e + 1] += X / l * .08; } }); /* a little out of the wall: no crack is left between the way and the street */ let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); z0 = Math.min(z0, a[i + 1]); z1 = Math.max(z1, a[i + 1]); } return { b, top, a, wall: a0, side, car, key: s.key, box: [x0, x1, z0, z1] }; });
  for (const g of s.gates) { const [x0, x1, z0, z1] = g.box, n = g.a.length; for (let x = Math.floor(x0 / CELL); x <= Math.floor(x1 / CELL); x++) for (let z = Math.floor(z0 / CELL); z <= Math.floor(z1 / CELL); z++) put(gates, num(x * CELL + 1, z * CELL + 1), g, s); g.side.forEach((q, i) => { const k = i * 2; if (q < 0) wall(s, g.a[(k + 2) % n], g.a[(k + 3) % n], g.a[k], g.a[k + 1], 2); }); }
}
/** Where archways open wall k of house b: [[from, to], ...] in metres along it. */
export function holes(s, b, k) {
  const out = []; for (const g of s.gates || []) if (g.b === b) g.side.forEach((q, i) => { if (q !== k) return; const a = s.b[b][0], n = a.length, m = g.a.length, x = a[k * 2], z = a[k * 2 + 1], X = a[(k * 2 + 2) % n] - x, Z = a[(k * 2 + 3) % n] - z, l = Math.hypot(X, Z), at = j => clamp(((g.a[j % m] - x) * X + (g.a[(j + 1) % m] - z) * Z) / l, 0, l), p = at(i * 2), r = at(i * 2 + 2); out.push([Math.min(p, r), Math.max(p, r), g]); }); return out.sort((p, q) => p[0] - q[0]);
}
export const within2 = (a, x, z) => { let q = false; for (let i = 0, j = a.length - 2; i < a.length; j = i, i += 2) if ((a[i + 1] > z) !== (a[j + 1] > z) && x < (a[j] - a[i]) * (z - a[i + 1]) / (a[j + 1] - a[i + 1]) + a[i]) q = !q; return q; };
/** The archway over this point, or null. */
export function gateAt(x, z) { for (const g of near(gates, x, z)) if (x >= g.box[0] && x <= g.box[1] && z >= g.box[2] && z <= g.box[3] && within2(g.a, x, z)) return g; return null; }
/** The part of Soborna, № 34 to 71, that was put together from photographs down to its trees, posts and stones. */
/** Is this on the paved square of the water tower? Its lawns are cut out of the outline. */
let laidOut; export const laid = (x, z) => { const r = B.marks.tower?.rr; if (!r) return false; laidOut ||= B.land.find(([k, p]) => k === 2 && within2(p, (r[0] + r[4]) / 2, (r[1] + r[5]) / 2))?.[1] || []; return within2(laidOut, x, z); };
export const trueStreet = (e, x) => x > -622 && x < -258 && B.names[e.name]?.[0] === 'Соборна вулиця';
/** The height that marks a clipped street linden: no tree of the map has it. */
export const CLIP = 4.567;
/** What grows here, by its place in KINDS of trees.js: linden, maple, poplar, spruce, birch, horse chestnut, clipped linden. */
export const treeKind = (x, z, h) => { if (h === CLIP) return 6; const r = rnd(x * .7 + z); return h > 13 && r < .15 ? 2 : r > .94 ? 3 : r > .80 ? 4 : r > .42 ? r < .58 && h > 6 ? 5 : 1 : 0; };
/** A tree of the height map as it is drawn: how high, how much slimmer or wider than its kind, and how wide the crown of a horse chestnut of that height is. */
export const tall = h => h * 1.08 + 1, girth = (x, z) => .88 + rnd(x * 3.1 + z) * .28, broad = H => Math.min(H, 3.4 + H * .5);
const trunk = (x, z, h) => treeKind(x, z, h) === 5 ? girth(x, z) * broad(tall(h)) * (.0248 + .00046 * tall(h)) : clamp(h * .018, .14, .42); // the chestnut's is thick, and its foot reaches higher on a tall one: this is as wide as one sees it at a metre
const post = (s, x, z, r, kind, more) => { const p = { x, z, r, kind, key: s.key, ...more }, home = num(x, z); put(posts, home, p, s); if (r > .5) for (const n of new Set([-r, 0, r].flatMap(a => [-r, 0, r].map(b => num(x + a, z + b))))) if (n !== home) put(posts, n, p, s); return p; }; // a broad one is filed under every cell it reaches
export function dropSquare(key) { const s = squares.get(key); if (!s) return; squares.delete(key); closeRooms(key); slot(s.i, s.j, null); for (const m of [walls, gates, posts]) for (const k of s.cells) { const l = m.get(k); if (!l) continue; const q = l.filter(v => (m === walls ? v[8] : v.key) !== key); q.length ? m.set(k, q) : m.delete(k); } }
const slots = new Map(), slot = (i, j, s) => s ? slots.set(i * 256 + j, s) : slots.delete(i * 256 + j), here = (x, z) => slots.get(Math.floor(x / B.tile) * 256 + Math.floor(z / B.tile));
export const squareAt = here;
/** The monument, mural or box for clothes one stands before, or null: a mural is seen from further off. Those without a name are not told. */
export function artAt(x, z) { let best = null, least = 1; for (const o of [...B.art, ...BOXES, ...yule.on ? [DIDUKH] : []]) if (o.name[0]) { const d = Math.hypot(o.x - x, o.z - z) / (o.mural ? 26 : 13 + Math.max(0, o.size) / 2); if (d < least) { least = d; best = o; } } return best?.of || best; }

/** Where the pole of a light at x, z stands: on the pavement to the right of who comes with heading a, also where the street has two carriageways, and not in the middle of a footpath if a step along the street or away from it helps. On the left where the right has no such place or belongs to another square. */
function kerbside(s, x, z, a, mine) {
  const S = Math.sin(a), C = Math.cos(a), trod = (x, z) => s.path.some(([kind, , p]) => { if (kind !== 3) for (let i = 0; i + 3 < p.length; i += 2) { const X = p[i + 2] - p[i], Z = p[i + 3] - p[i + 1], t = clamp(((x - p[i]) * X + (z - p[i + 1]) * Z) / (X * X + Z * Z || 1), 0, 1); if (Math.hypot(x - p[i] - X * t, z - p[i + 1] - Z * t) < .7) return true; } return false; });
  let any = null; for (const side of [1, -1]) for (const o of [0, -1, 1, -2, 2]) for (let k = 0, off = 0; k < 34 && off < 5; k++) { const X = x + S * o - C * .6 * k * side, Z = z + C * o + S * .6 * k * side; if (roadAt(X, Z).gap < .5) continue; off++; if (inside(X, Z) || !mine(X, Z)) continue; if (!trod(X, Z)) return [X, Z]; any ||= [X, Z]; } return any;
}
/** Would a car that stands here reach into a footpath of the map? */
function trodden(s, x, z, a, type) {
  const S = Math.sin(a), C = Math.cos(a), [L, W] = SIZE.car[type]; for (const [kind, w, p] of s.path) if (kind !== 3) for (let i = 0; i + 3 < p.length; i += 2) {
    const r = L + w; if (Math.min(p[i], p[i + 2]) > x + r || Math.max(p[i], p[i + 2]) < x - r || Math.min(p[i + 1], p[i + 3]) > z + r || Math.max(p[i + 1], p[i + 3]) < z - r) continue;
    const n = Math.ceil(Math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1]) / .4) || 1; for (let k = 0; k <= n; k++) { const X = p[i] + (p[i + 2] - p[i]) * k / n - x, Z = p[i + 1] + (p[i + 3] - p[i + 1]) * k / n - z; if (Math.hypot(Math.max(0, Math.abs(X * S + Z * C) - L), Math.max(0, Math.abs(X * C - Z * S) - W)) < w / 2 + .1) return true; }
  } return false;
}
/** Lamps, bins and parked cars follow from the streets, the same every time. */
function streetThings(s) {
  const T = B.tile, mine = (x, z) => x >= s.x0 && x < s.x0 + T && z >= s.z0 && z < s.z0 + T;
  for (const e of B.by.get(s.key) || []) {
    if (e.bridge || e.len < 12) continue;
    if (e.cls !== 'service' && !e.dirt) for (let d = 9, k = 0; d < e.len - 6; d += e.rank < 5 ? 31 : 38, k++) {
      const q = along(e, d), side = k % 2 ? 1 : -1, o = e.w / 2 + .75, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (mine(x, z) && !inside(x, z) && roadAt(x, z).gap > .3 && railAt(x, z) > 2) { const l = [x, z, q.a + (side > 0 ? Math.PI / 2 : -Math.PI / 2)]; l.old = trueStreet(e, x); l.post = post(s, x, z, .13, 'lamp', { lamp: l, sq: s }); s.lamps.push(l); }
      if (e.rank < 6 && k % 3 === 1) { const x = q.x + Math.cos(q.a) * (o + .5) * side, z = q.z - Math.sin(q.a) * (o + .5) * side; if (mine(x, z) && !inside(x, z) && roadAt(x, z).gap > .6 && ht(x, z) > .3 && railAt(x, z) > 2) s.bins.push([x, z, q.a]); }
    }
    if (['residential', 'service', 'living_street', 'unclassified'].includes(e.cls) && !e.dirt) for (let d = 14, k = 0; d < e.len - 14; d += 7.5, k++) {
      const h = e.id * 31 + k; if (rnd(h) > (e.cls === 'service' ? .12 : .3)) continue;
      const q = along(e, d), side = rnd(h + .5) < .5 ? 1 : -1, o = e.w / 2 + 1.05, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (!mine(x, z) || setsOut(x, z) || roadAt(x, z).gap < .8 || railAt(x, z) < 3.8 || tramAt(x, z) < 2.9) continue;
      let free = true; for (const t of [-3, -1.5, 0, 1.5, 3]) for (const u of [-1.2, 0, 1.2]) { const X = x + Math.sin(q.a) * t + Math.cos(q.a) * u, Z = z + Math.cos(q.a) * t - Math.sin(q.a) * u; if (inside(X, Z) || ht(X, Z) < .3 || touch(X, Z, .5).length) free = false; }
      const type = rnd(h + .7) * 4 | 0; if (free && !trodden(s, x, z, q.a, type) && !s.parked.some(p => Math.hypot(p.x - x, p.z - z) < 5)) s.parked.push({ x, z, a: q.a + (rnd(h + .2) < .5 ? 0 : Math.PI), type, paint: rnd(h + .9) * 12 | 0, gone: false });
    }
  }
  for (const [x, z, a] of LANTERNS) if (mine(x, z) && !inside(x, z)) { const l = [x, z, a]; l.old = 2; l.post = post(s, x, z, .2, 'lamp', { lamp: l, sq: s }); s.lamps.push(l); }
  for (const p of s.prop) if (p[0] === 'bin') s.bins.push([p[1], p[2], 0]); else if (p[0] === 'bench' && ht(p[1], p[2]) > .2) { p[3] = outlook(s, p[1], p[2]); s.bins.push([p[1] + Math.cos(p[3]) * 1.4, p[2] - Math.sin(p[3]) * 1.4, 0]); } else if (p[0] === 'light') { const { to, by, g } = faced(p[1], p[2], p[3]); p[3] = to[0]; p[5] = to; p[6] = g; p[7] = by; const q = kerbside(s, p[1], p[2], p[3], mine); if (!q) { p[0] = 'none'; continue; } [p[1], p[2]] = q; post(s, ...q, .1, 'sign'); }
  s.bins = s.bins.filter(([x, z]) => mine(x, z) && !inside(x, z)).map(([x, z, a]) => ({ kind: 'bin', x, z, a, y: ht(x, z) }));
}

/** Clipped lindens along the kerb of the true street, on the line of the lamps, so that who walks there passes behind them. Real trees stand there one by a house; the exact spot of each is ours. */
function lindens(s) {
  const T = B.tile, add = []; for (const e of B.by.get(s.key) || []) for (let d = 6; d < e.len - 5; d += 9.5) for (const side of [-1, 1]) {
    const q = along(e, d + side * 1.6), o = (e.w / 2 + .8) * side, x = q.x - Math.cos(q.a) * o, z = q.z + Math.sin(q.a) * o; if (!trueStreet(e, x) || x < s.x0 || x >= s.x0 + T || z < s.z0 || z >= s.z0 + T) continue;
    let free = roadAt(x, z).gap > .5 && tramAt(x, z) > 2.2 && !touch(x, z, 1.5, 99).length; for (let a = 0; a < 6.2 && free; a += .785) if (inside(x + Math.sin(a) * 2.2, z + Math.cos(a) * 2.2)) free = false;
    if (free && ![...s.bins, ...s.parked, ...s.prop.map(p => ({ x: p[1], z: p[2], r: p[0] === 'zebra' ? 4 : p[0] === 'bus' ? 4.5 : 2.5 }))].some(p => Math.hypot(p.x - x, p.z - z) < (p.r || 2))) add.push(x, z, CLIP); }
  for (let i = 0; i < add.length; i += 3) post(s, add[i], add[i + 1], trunk(add[i], add[i + 1], CLIP), 'tree'); if (add.length) s.t = [...s.t, ...add];
}
/** A swing of the yards: height of its bar, length of its chains, how far from the middle its two seats hang, half the width of the frame, how far its legs stand out. */
export const SWING = { bar: 2.35, rope: 1.8, apart: .62, wide: 1.45, foot: .8 };
/** Two swings on every playground of the map with room for them: nothing stands where they fly, and no street or path runs through. Last of all, so that nothing else in the square moves because of them. The place is ours, the playground is real. */
function swingsOf(s) {
  s.swings = []; const T = B.tile, ways = s.path.map(([, w, p]) => [w / 2, p]), off = (x, z) => { let d = 99; for (const [w, p] of ways) for (let i = 0; i + 3 < p.length; i += 2) { const X = p[i + 2] - p[i], Z = p[i + 3] - p[i + 1], t = clamp(((x - p[i]) * X + (z - p[i + 1]) * Z) / (X * X + Z * Z || 1), 0, 1); d = Math.min(d, Math.hypot(x - p[i] - X * t, z - p[i + 1] - Z * t) - w); } return d; };
  for (const [kind, p] of s.area) if (kind === 7) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, l = 0, turn = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, d = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]); if (d > l) { l = d; turn = Math.atan2(p[j] - p[i], p[j + 1] - p[i + 1]); } x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, all = []; for (let x = x0 + .5; x < x1; x++) for (let z = z0 + .5; z < z1; z++) if (x > s.x0 + 3 && x < s.x0 + T - 3 && z > s.z0 + 3 && z < s.z0 + T - 3 && within2(p, x, z)) all.push([Math.hypot(x - mx, z - mz), x, z]); all.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const fits = (x, z, a) => { let lo = 1e9, hi = -1e9; const at = (o, f) => [x - Math.cos(a) * o + Math.sin(a) * f, z + Math.sin(a) * o + Math.cos(a) * f]; for (const o of [-SWING.wide, SWING.wide]) if (!within2(p, ...at(o, 0))) return false; for (const f of [0, -1.2, 1.2, -2.4, 2.4]) for (const o of [0, -1, 1, -1.9, 1.9]) { const [X, Z] = at(o, f), y = ht(X, Z); lo = Math.min(lo, y); hi = Math.max(hi, y); if (y < .4 || hi - lo > .6 || inside(X, Z) || roadAt(X, Z).gap < 1 || railAt(X, Z) < 4 || tramAt(X, Z) < 3 || touch(X, Z, .8, y).length || off(X, Z) < .4) return false; } return ![...s.bins, ...s.parked, ...s.prop.map(q => ({ x: q[1], z: q[2] }))].some(q => Math.hypot(q.x - x, q.z - z) < 3.4); };
    let q = null; for (const [, x, z] of all) { for (const a of [turn + Math.PI / 2, turn]) if (fits(x, z, a)) { q = { x, z, a, y: ht(x, z), paint: rnd(x * .37 + z) * 4 | 0, seats: [-SWING.apart, SWING.apart].map(o => ({ o, th: 0, w: 0 })) }; break; } if (q) break; } if (!q) continue;
    s.swings.push(q); for (const o of [-SWING.wide, SWING.wide]) for (const f of [-SWING.foot, SWING.foot]) post(s, x_(q, o, f), z_(q, o, f), .05, 'swing');
  }
}
/** A goal: half its width, its height, how deep its net is. */
export const GOAL = { half: 1.5, high: 2, deep: .9, post: .05 };
/** Metres from a point to the edge of the nearest path of the map in this square. */
const pathOff = s => { const ways = s.path.map(([, w, p]) => [w / 2, p]); return (x, z) => { let d = 99; for (const [w, p] of ways) for (let i = 0; i + 3 < p.length; i += 2) { const X = p[i + 2] - p[i], Z = p[i + 3] - p[i + 1], t = clamp(((x - p[i]) * X + (z - p[i + 1]) * Z) / (X * X + Z * Z || 1), 0, 1); d = Math.min(d, Math.hypot(x - p[i] - X * t, z - p[i + 1] - Z * t) - w); } return d; }; };
/** Two goals and a ball on every sports ground of the map that is big and level enough and lies in one square. The ground is real, what stands on it is ours. Last of all, as the swings. */
function pitchesOf(s) {
  s.pitches = []; const T = B.tile, off = pathOff(s), within = (x, z, m) => x > s.x0 + m && x < s.x0 + T - m && z > s.z0 + m && z < s.z0 + T - m;
  for (const [kind, p] of s.area) if (kind === 3) {
    let l = 0, a = 0, full = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, d = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]); full += p[i] * p[j + 1] - p[j] * p[i + 1]; if (d > l) { l = d; a = Math.atan2(p[j] - p[i], p[j + 1] - p[i + 1]); } } full = Math.abs(full / 2); if (full < 300) continue;
    const S = Math.sin(a), C = Math.cos(a); let f0 = 1e9, f1 = -1e9, o0 = 1e9, o1 = -1e9; for (let i = 0; i < p.length; i += 2) { const f = p[i] * S + p[i + 1] * C, o = -p[i] * C + p[i + 1] * S; f0 = Math.min(f0, f); f1 = Math.max(f1, f); o0 = Math.min(o0, o); o1 = Math.max(o1, o); }
    if (f1 - f0 < o1 - o0 || o1 - o0 < 11 || full / (f1 - f0) / (o1 - o0) < .7) continue; /* the longest side is not always the long one: such a shape is no pitch */ const fm = (f0 + f1) / 2, om = (o0 + o1) / 2, L = f1 - f0, W = o1 - o0, q = { x: fm * S - om * C, z: fm * C + om * S, a, L, W }, at = (o, f) => [q.x - C * o + S * f, q.z + S * o + C * f], clear = (x, z, r) => within(x, z, 3) && ht(x, z) > .4 && !inside(x, z) && !touch(x, z, r, ht(x, z)).length && roadAt(x, z).gap > .8 && off(x, z) > .3;
    if (!within2(p, q.x, q.z) || !clear(q.x, q.z, .5)) continue; q.y = ht(q.x, q.z); const goals = []; for (const e of [1, -1]) for (let in_ = 1.6; in_ < Math.min(9, L * .2); in_ += .8) { const f = e * (L / 2 - in_), h = ht(...at(0, f)); if (Math.abs(h - q.y) > L * .035) break; if ([-1.5, -.75, 0, .75, 1.5].every(o => within2(p, ...at(o, f)) && [-.7, 0, .5, 1].every(k => { const [x, z] = at(o, f + k * e * GOAL.deep); return clear(x, z, .25) && Math.abs(ht(x, z) - h) < .22; }))) { const [x, z] = at(0, f); goals.push({ x, z, a: a + (e < 0 ? Math.PI : 0), y: h }); break; } } /* a: the way one shoots into it */
    if (goals.length < 2) continue; q.goals = goals; s.pitches.push(q); for (const g of goals) for (const o of [-GOAL.half, GOAL.half]) post(s, x_(g, o, 0), z_(g, o, 0), GOAL.post, 'goal', { high: GOAL.high });
  }
}
/** Which way a bench looks. The map knows where it stands and not how it is turned: to the path beside it, and not at a wall. From its own square alone, so that the order in which squares come changes nothing. */
function outlook(s, x, z) {
  let near = 7, to = null; for (const [, , p] of s.path) for (let i = 0; i + 3 < p.length; i += 2) { const X = p[i + 2] - p[i], Z = p[i + 3] - p[i + 1], t = clamp(((x - p[i]) * X + (z - p[i + 1]) * Z) / (X * X + Z * Z || 1), 0, 1), d = Math.hypot(x - p[i] - X * t, z - p[i + 1] - Z * t); if (d < near) { near = d; to = d > .6 ? Math.atan2(p[i] + X * t - x, p[i + 1] + Z * t - z) : Math.atan2(Z, -X); } }
  const by = s.b.filter(([p]) => Math.abs(p[0] - x) < 60 && Math.abs(p[1] - z) < 60), free = a => { for (let d = 1; d < 15; d++) if (by.some(([p]) => within2(p, x + Math.sin(a) * d, z + Math.cos(a) * d))) return d; return 15; }; let best = 0, most = -99;
  for (let k = 0; k < (to === null ? 8 : 4); k++) { const a = to === null ? k * Math.PI / 4 : to + k * Math.PI / 2, v = free(a) + Math.min(6, free(a + .6), free(a - .6)) + (to === null ? 0 : Math.cos(a - to) * 5) - k * .01; if (v > most) { most = v; best = a; } } return wrap(best);
}
/** The benches of the map one can sit down on: not those that a wall or a roadway runs over. */
function benchesOf(s) { s.benches = s.prop.filter(p => p[0] === 'bench').map(([, x, z, a]) => ({ x, z, a, y: floor(x, z, 99) })).filter(b => [[0, 0], [-.6, 0], [.6, 0], [0, .7]].every(([o, f]) => { const x = x_(b, o, f), z = z_(b, o, f); return !inside(x, z) && roadAt(x, z).gap > .2 && ht(x, z) > .2 && !touch(x, z, .2, ht(x, z)).length && Math.abs(ht(x, z) - b.y) < .3; })); }
/** Where pigeons live: the paved squares of the map, a free place near the middle of each. */
function flocksOf(s) {
  s.flocks = []; for (const [kind, p] of s.area) if (kind === 2) { let n = 0, x = 0, z = 0, full = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, c = p[i] * p[j + 1] - p[j] * p[i + 1]; full += c; x += (p[i] + p[j]) * c; z += (p[i + 1] + p[j + 1]) * c; n++; } if (Math.abs(full / 2) < 250) continue; x /= 3 * full; z /= 3 * full;
    for (let r = 0, q = null; r < 24 && !q; r += 3) for (let k = 0; k < (r ? 10 : 1) && !q; k++) { const X = x + Math.sin(k * .628) * r, Z = z + Math.cos(k * .628) * r; if (here(X, Z) === s && within2(p, X, Z) && roadAt(X, Z).gap > 5 && tramAt(X, Z) > 6 && ht(X, Z) > .3 && ![0, 1, 2, 3, 4, 5, 6, 7].some(i => inside(X + Math.sin(i * .785) * 3, Z + Math.cos(i * .785) * 3)) && !touch(X, Z, 2, ht(X, Z)).length) { q = { x: X, z: Z }; s.flocks.push(q); } } }
}
const x_ = (q, o, f) => q.x - Math.cos(q.a) * o + Math.sin(q.a) * f, z_ = (q, o, f) => q.z + Math.sin(q.a) * o + Math.cos(q.a) * f;

// --- questions the rules and the picture ask
export function ht(x, z) {
  const s = here(x, z); if (s) return grid(s.y, s.n, s.n, (x - s.x0) / FINE, (z - s.z0) / FINE);
  const g = B.ground; return grid(g.y, g.w, g.h, (x - g.x0) / g.step, (z - g.z0) / g.step);
}
function grid(y, w, h, u, v) { u = clamp(u, 0, w - 1.001); v = clamp(v, 0, h - 1.001); const i = u | 0, j = v | 0, k = j * w + i; u -= i; v -= j; return (u + v < 1 ? y[k] + (y[k + 1] - y[k]) * u + (y[k + w] - y[k]) * v : y[k + w + 1] + (y[k + w] - y[k + w + 1]) * (1 - u) + (y[k + 1] - y[k + w + 1]) * (1 - v)) / 50; } // the same two triangles as in the picture
/** The bridge over this point, or null: how high its road is, how far off the middle we stand. */
export const deck = (x, z) => over(B.over, x, z);
/** The bridge of the railway over a street. A car that asks for its place on the street from high above (1e3) means the street. */
export const span = (x, z, y = 0) => y < 500 ? over(B.spans, x, z) : null;
/** How high the bed of a railway track lies: as the line of the trains runs, elsewhere on the bridge or on the ground. */
export function bed(x, z) { let d = .9, y = null; for (const [a, b, c, e, p, q] of near(ties, x, z)) { const X = c - a, Z = e - b, t = clamp(((x - a) * X + (z - b) * Z) / (X * X + Z * Z || 1), 0, 1), l = Math.hypot(x - a - X * t, z - b - Z * t); if (l < d) { d = l; y = p + (q - p) * t; } } return y ?? span(x, z)?.y ?? ht(x, z); }
function over(list, x, z) {
  for (const b of list) if (x > b.box[0] && x < b.box[1] && z > b.box[2] && z < b.box[3]) { let bend = null; for (let i = 3; i < b.p.length; i += 3) {
    const p = b.p, X = p[i] - p[i - 3], Z = p[i + 1] - p[i - 2], n = Math.hypot(X, Z), t = ((x - p[i - 3]) * X + (z - p[i - 2]) * Z) / n; if (t < 0 || t > n && (t > n + .5 || i + 3 >= b.p.length)) continue;
    const o = ((x - p[i - 3]) * Z - (z - p[i - 2]) * X) / n; if (Math.abs(o) >= b.half) continue;
    const d = { y: p[i - 1] + (p[i + 2] - p[i - 1]) * Math.min(1, t / n), o, half: b.half, nx: Z / n, nz: -X / n, b }; if (t <= n) return d; bend ??= d; // on the outer side of a bend a wedge is left between two pieces: the deck goes on there
  } if (bend) return bend; }
  return null;
}
/** At both ends of a footbridge its railing begins a little later: a path may come to it from the side. */
export const mouth = (b, x, z) => Math.min(Math.hypot(x - b.p[0], z - b.p[1]), Math.hypot(x - b.p.at(-3), z - b.p.at(-2))) < b.half + .4;
/** Whose feet are less than STEP under a deck steps up onto it; whoever is lower stays below it, and goes there only where HEAD metres are left under the road: a person and the beams. */
export const STEP = .9, HEAD = 2.7;
/** The bridge over the head of somebody whose feet are at height y, or null. */
export const above = (x, z, y) => { const d = deck(x, z) || span(x, z, y); return d && y <= d.y - STEP ? d : null; };
/** What somebody stands on here whose feet are half a metre under y, or anywhere below it. */
export function floor(x, z, y) { const R = roomAt(x, z); if (R) return R.y; const g = ht(x, z) + (onQuay(x, z) ? RISE : 0), d = deck(x, z) || span(x, z, y); return d && y - .5 > d.y - STEP && d.y > g - .5 ? d.y : g; }
/** Is this point within the walls of a house? The rooms one can walk into and the archways do not count. */
export function inside(x, z) {
  const s = here(x, z); if (!s || roomAt(x, z)) return false; const T = B.tile, l = s.rooms[Math.min(9, (x - s.x0) / T * 10 | 0) * 10 + Math.min(9, (z - s.z0) / T * 10 | 0)];
  for (const b of l) if (x > b[0] && x < b[1] && z > b[2] && z < b[3]) if (within2(b[4], x, z)) return !gateAt(x, z);
  return false;
}
/** Everything fixed that a circle touches: [{ nx, nz, deep, post }], the normal pointing at the circle's middle. Whoever is on foot fits through a door. `was` is where he stood before this step: it tells from which side he comes to a bridge. */
export function touch(x, z, r, y = 0, foot = false, was = null) {
  const R = foot && roomAt(x, z); if (R) return within(R, x, z, r); let under; const out = [], d = deck(x, z) || span(x, z, y);
  if (d) {
    const s = Math.sign(d.o) || 1, o = Math.abs(d.o), before = was ? Math.abs(d.o + (was.x - x) * d.nx + (was.z - z) * d.nz) : o, beside = !!was && before >= d.half, aside = { nx: d.nx * s, nz: d.nz * s, deep: d.half - o + .02, wall: true };
    if (y > d.y - STEP) { // the railing. It holds from both sides, for a jump too; where the ground is as high as the deck a path may join it from the side
      if (was ? beside && ht(x, z) < d.y - .25 : y < d.y - .4) { if (o > d.half - r - .3) out.push(aside); return out; }
      const lim = d.half - r - .3, k = o - (was ? Math.max(lim, before - .05) : lim); if (k > 0 && !(d.b.foot && mouth(d.b, x, z))) out.push({ nx: -d.nx * s, nz: -d.nz * s, deep: k }); return out; // who is already closer to it than one can stand is led in bit by bit
    }
    const low = ht(x, z) - d.y + HEAD; if (low > 0 || beside && y - d.y + HEAD > .02) { // too low to stand in: whoever comes from beside the bridge stays there, whoever is under it goes back down the bank
      const X = ht(x - .4, z) - ht(x + .4, z), Z = ht(x, z - .4) - ht(x, z + .4), l = Math.hypot(X, Z); out.push(beside || l < .02 || !was && d.half - o < low * .8 / l ? aside : { nx: X / l, nz: Z / l, deep: clamp(low * .8 / l, .02, .4), wall: true }); }
  }
  for (const w of near(walls, x, z)) {
    if (foot && w[9] && !w[9].shut) { const l = atDoor(w[9], x, z, r); if (l) { out.push(...l); continue; } }
    const t = clamp(((x - w[0]) * (w[2] - w[0]) + (z - w[1]) * (w[3] - w[1])) / w[6] / w[6], 0, 1), X = x - w[0] - (w[2] - w[0]) * t, Z = z - w[1] - (w[3] - w[1]) * t, side = X * w[4] + Z * w[5], dist = Math.hypot(X, Z); if (dist > Math.max(r, w[7] ? 1.3 : 0)) continue;
    if (w[7] && side < 0 && t > 0 && t < 1) { if (under === undefined) under = gateAt(x, z); if (under) continue; if (w[7] === 2 && !inside(x, z)) continue; } // behind a wall, and yet in the archway beside it or in the street before that
    if (w[7] && side < 0 && t > 0 && t < 1) out.push({ nx: w[4], nz: w[5], deep: r - side, wall: true }); else if (dist < r) out.push({ nx: dist > 1e-4 ? X / dist : w[4], nz: dist > 1e-4 ? Z / dist : w[5], deep: r - dist, wall: true });
  }
  const c0 = (x - r - .5 + OFF) / CELL | 0, c1 = (x + r + .5 + OFF) / CELL | 0, d0 = (z - r - .5 + OFF) / CELL | 0, d1 = (z + r + .5 + OFF) / CELL | 0; // a thin post is filed under one cell only
  for (let i = c0; i <= c1; i++) for (let j = d0; j <= d1; j++) for (const p of posts.get(i * 4096 + j) || NONE) if (!p.down && (yule.on || p.kind !== 'didukh')) { const X = x - p.x, Z = z - p.z, l = Math.hypot(X, Z), k = r + p.r; if (l < k && !(p.r > .5 && out.some(h => h.post === p))) out.push({ nx: l > 1e-4 ? X / l : 1, nz: l > 1e-4 ? Z / l : 0, deep: k - l, post: p }); }
  return out;
}
/** Push somebody on foot out of walls, fences, trunks and lamps. Returns [x, z, nx, nz] or null when nothing was touched. */
export function push(x, z, r, y = 0, was = null) {
  let hit = null; for (let turn = 0; turn < 3; turn++) { const l = touch(x, z, r, y, true, was); if (!l.length) break; let m = l[0]; for (const c of l) if (c.deep > m.deep) m = c; x += m.nx * m.deep; z += m.nz * m.deep; hit = [x, z, m.nx, m.nz]; } return hit;
}
/** The wall or fence that something thrown meets between two points at height y, or null: { x, z, nx, nz, house, fence }. It flies over what is lower. */
export function met(x0, z0, x1, z1, y) {
  let best = null, least = 2; for (const w of near(walls, x1, z1)) {
    const a = (x0 - w[0]) * w[4] + (z0 - w[1]) * w[5], b = (x1 - w[0]) * w[4] + (z1 - w[1]) * w[5]; if (a * b > 0 || a === b || w[7] && a < 0) continue; const k = a / (a - b), x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, t = ((x - w[0]) * (w[2] - w[0]) + (z - w[1]) * (w[3] - w[1])) / w[6]; if (t < 0 || t > w[6] || k >= least || y > (w[7] ? w[10] : ht(x, z) + w[10])) continue;
    const s = a < 0 || a === 0 && b > 0 ? -1 : 1; least = k; best = { x, z, nx: w[4] * s, nz: w[5] * s, house: !!w[7] };
  } return best;
}
/** How high the roof over this point is above the sea, or -1e3 where there is no house. */
export function roof(x, z) { const s = here(x, z); if (!s || !inside(x, z)) return -1e3; for (const b of s.b) if (within2(b[0], x, z)) return b[1] + b[2]; return ht(x, z) + 30; }
/** Does a fence, a railing or the wall of a terrace stand between these two points? Nobody is put down on its other side. The walls of houses are the business of `inside`. */
export function parted(x0, z0, x1, z1) {
  const cut = (a, b, c, d, x, z) => (c - a) * (z - b) - (d - b) * (x - a), n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0)));
  for (let i = 0; i <= n; i++) for (const w of near(walls, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) if (!w[7] && cut(w[0], w[1], w[2], w[3], x0, z0) * cut(w[0], w[1], w[2], w[3], x1, z1) < 0 && cut(x0, z0, x1, z1, w[0], w[1]) * cut(x0, z0, x1, z1, w[2], w[3]) <= 0) return true;
  return false;
}
/** The nearest street: gap is how far we are outside its asphalt, negative on it. */
export function roadAt(x, z, among = null) {
  let best = { gap: 99, e: null, s: 0, d: 99 };
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const [e, k] of near(roads, x + i * CELL, z + j * CELL)) {
    if (among && !among(e)) continue;
    const p = e.p, o = k * 3, X = p[o + 3] - p[o], Z = p[o + 4] - p[o + 1], n = X * X + Z * Z || 1, t = clamp(((x - p[o]) * X + (z - p[o + 1]) * Z) / n, 0, 1), d = Math.hypot(x - p[o] - X * t, z - p[o + 1] - Z * t);
    if (d - e.w / 2 < best.gap) best = { gap: d - e.w / 2, d, e, s: e.run[k] + Math.sqrt(n) * t };
  }
  return best;
}
const toRail = (m, x, z) => near(m, x, z).reduce((d, [a, b, c, e]) => { const X = c - a, Z = e - b, t = clamp(((x - a) * X + (z - b) * Z) / (X * X + Z * Z || 1), 0, 1); return Math.min(d, Math.hypot(x - a - X * t, z - b - Z * t)); }, 99);
/** Metres to the middle of the nearest railway track, or 99 when none is within four. */
export const railAt = (x, z) => toRail(train, x, z);
/** The same for the rails of the tram. */
export const tramAt = (x, z) => toRail(trams, x, z);
export const finished = (x, z, m = 0) => x > B.box[0] + m && x < B.box[1] - m && z > B.box[2] + m && z < B.box[3] - m;
