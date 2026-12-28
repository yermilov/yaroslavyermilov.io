// The city as the rules see it: height, water, walls, bridges, streets. No three.js here, so tools/check.mjs can run it in node.
// Metres; x east, z south, y up from the river. A heading `a` looks along (sin a, cos a).
import { footprint, station } from './sights.js';
import { ROOMS, atDoor, closeRooms, doorIn, local, openRooms, roomAt, spot, within } from './rooms.js';
/** A tile is a deflated JSON in base64: the page's frame may load scripts but not read files. */
export async function unpack(b64) { const b = atob(b64), v = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); return JSON.parse(await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()); }
/** Heights come as steps, row by row; the first number of a row steps from the row above. */
const heights = (a, w) => { const y = new Int16Array(a.length); for (let i = 0; i < a.length; i++) y[i] = a[i] + (i % w ? y[i - 1] : i ? y[i - w] : 0); return y; };
export const rnd = s => { s = Math.sin(s * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const wrap = a => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };

export let B = null;                 // tiles/base.js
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
  B.over = B.bridges.filter(b => b.big && !b.rail); B.spans = B.bridges.filter(b => b.rail); B.poi = B.poi.map(([kind, uk, en, x, z], i) => ({ i, kind, name: [uk, en], x, z })); B.art = (B.art || []).map(([kind, uk, en, x, z, a, size]) => ({ kind, name: [uk, en], x, z, a, size, mural: size < 0 }));
  for (const [to, list, n] of [[train, B.railway || [], 2], [trams, B.tracks, 3]]) for (const l of list) for (let i = 0; i + n + 1 < l.length; i += n) spread(to, l[i], l[i + 1], l[i + n], l[i + n + 1], 4, [l[i], l[i + 1], l[i + n], l[i + n + 1]]);
  layTracks(); joinLines(); B.lines = B.tracks.map(p => { const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); return { p, run, len: run.at(-1) }; }); crossings();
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
/** Junctions with traffic lights: which nodes stand under them, and which streets share one green. */
function crossings() {
  B.signal = new Map(); const nodes = []; for (let n = 0; n < B.nodes; n++) if (B.out[n].length > 2) nodes.push(n);
  const groups = []; for (const [x, z] of B.lights) { let g = groups.find(g => Math.hypot(g.x - x, g.z - z) < 38); if (!g) groups.push(g = { x, z, n: 0, id: groups.length }); g.x = (g.x * g.n + x) / (g.n + 1); g.z = (g.z * g.n + z) / (g.n + 1); g.n++; }
  for (const g of groups) { g.nodes = nodes.filter(n => Math.hypot(B.at[n][0] - g.x, B.at[n][1] - g.z) < 30); if (!g.nodes.length) continue; let main = null; for (const n of g.nodes) for (const [e, d] of B.all[n]) if (e.cls !== 'service' && (!main || e.w > main.w)) main = { w: e.w, a: heading(e, d) }; g.a = main.a; g.shift = rnd(g.id) * 60; for (const n of g.nodes) B.signal.set(n, g); }
}
const heading = (e, d) => { const q = along(e, d > 0 ? Math.min(6, e.len) : Math.max(0, e.len - 6)); return q.a; };
/** 'green', 'amber' or 'red' for a car that comes to junction g with this heading. */
export function lamp(g, a, t) { const main = Math.abs(Math.sin(a - g.a)) < .7, c = (t + g.shift) % 54, k = main ? c : (c + 25) % 54; return k < 26 ? 'green' : k < 29 ? 'amber' : 'red'; }
/** Every line one can ride: trams first, then buses and trolleybuses, each one way. `back` is the number of the line that brings it home. */
export function joinLines() { B.rail = joinRails(B.routes); for (const l of B.rail) { l.kind = 'tram'; l.nose = 7; } const road = joinRoads(B.city || []), n = B.rail.length; for (const l of road) l.back += n; B.transit = [...B.rail, ...road]; for (const l of B.transit) for (const s of l.stops) { const q = along(l, s.s); s.x = q.x; s.z = q.z; } }
/** The lane a bus keeps to: the outer one, metres to the right of the middle. */
const outer = e => e.one ? (e.w > 6 ? e.w / 4 : 0) : e.w > 12.4 ? e.w * .375 : e.w / 4;
/** Bus and trolleybus lines from the streets they take: the outer lane, with round corners. nodes: the junctions on the way; a stop's `pull` is how far the bus turns out to the kerb there. */
function joinRoads(list) {
  return list.map(([ref, wire, from, fromEn, to, toEn, steps, halts], id) => {
    const p = [], nodes = [], span = [], last = () => p.length / 3 - 1, add = (x, z, y) => { const n = p.length; if (!n || Math.hypot(x - p[n - 3], z - p[n - 2]) > .4) p.push(x, z, y); };
    const way = steps.map(v => { const e = B.edges[Math.abs(v) - 1], d = Math.sign(v), o = outer(e); return { e, d, at: s => { const q = along(e, clamp(d > 0 ? s : e.len - s, 0, e.len)); if (d < 0) q.a += Math.PI; return { x: q.x - Math.cos(q.a) * o, z: q.z + Math.sin(q.a) * o, y: q.y, a: q.a }; } }; });
    const cut = way.map((w, i) => { const n = way[i + 1]; if (!n) return [0, 0]; const t = Math.abs(wrap(n.at(.1).a - w.at(w.e.len - .1).a)), c = Math.max(Math.min(24, Math.abs(outer(w.e) - outer(n.e)) * 4), t < .1 ? 1 : Math.min(11, 3 + t * 5)); return [Math.min(c, w.e.len * .45), Math.min(c, n.e.len * .45)]; });
    way.forEach((w, i) => {
      const s0 = i ? cut[i - 1][1] : 0, s1 = w.e.len - cut[i][0], n = Math.max(1, Math.ceil((s1 - s0) / 3.5)); for (let k = 0; k <= n; k++) { const q = w.at(s0 + (s1 - s0) * k / n); add(q.x, q.z, q.y); if (!k) span.push([last(), s0]); } span[i].push(last(), s1); const f = way[i + 1]; if (!f) return;
      const A = w.at(s1), Z = f.at(cut[i][1]), d = Math.hypot(Z.x - A.x, Z.z - A.z), t = Math.abs(wrap(Z.a - A.a)), k = t > 2.6 ? Math.max(6, d) : d * .42, m = Math.max(1, Math.ceil((d + (t > 2.6 ? 12 : 0)) / 1.8)), from = last();
      for (let q = 1; q < m; q++) { const u = q / m, v = 1 - u, b = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; add(b[0] * A.x + b[1] * (A.x + Math.sin(A.a) * k) + b[2] * (Z.x - Math.sin(Z.a) * k) + b[3] * Z.x, b[0] * A.z + b[1] * (A.z + Math.cos(A.a) * k) + b[2] * (Z.z - Math.cos(Z.a) * k) + b[3] * Z.z, A.y + (Z.y - A.y) * u); }
      nodes.push({ n: w.d > 0 ? w.e.b : w.e.a, before: w.d > 0 ? w.e.a : w.e.b, k: from + m / 2 | 0, w: w.e.w, a: A.a, hold: B.out[w.d > 0 ? w.e.b : w.e.a].length > 2 });
    });
    for (let q = 0; q < 60; q++) { let sharp = 0; for (let i = 3; i + 3 < p.length; i += 3) { const ax = p[i] - p[i - 3], az = p[i + 1] - p[i - 2], bx = p[i + 3] - p[i], bz = p[i + 4] - p[i + 1], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz); if (Math.abs(ax * bz - az * bx) < .15 * la * lb * Math.min(la, lb) && ax * bx + az * bz > 0) continue; sharp++; p[i] += (bx - ax) / 4; p[i + 1] += (bz - az) / 4; } if (!sharp) break; } // no bus turns tighter than about 7 m
    const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2])); for (const n of nodes) n.s = run[Math.min(n.k, run.length - 1)];
    const l = { ref, kind: wire ? 'trolley' : 'bus', nose: 2.5, p, run, len: run.at(-1), nodes, back: id ^ 1, from: [from, fromEn], to: [to, toEn], stops: [] };
    for (const [k, d, name] of halts) { const [ka, s0, kb, s1] = span[k], a = run[ka], b = run[kb], s = a + clamp((d - s0) / (s1 - s0 || 1), 0, 1) * (b - a), e = way[k].e; if (s > 40 && s < l.len - 30 && s > (l.stops.at(-1)?.s ?? 0) + 70) l.stops.push({ s, d: 0, name: B.halts[name], pull: clamp(e.w / 2 - outer(e) - 1.42, 0, 3) }); }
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
  s.rooms = Array.from({ length: 100 }, () => []); for (const a of [...s.b.map(b => b[0]), ...s.marks.map(m => m.r)]) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); z0 = Math.min(z0, a[i + 1]); z1 = Math.max(z1, a[i + 1]); } const c = (v, o) => clamp((v - o) / T * 10 | 0, 0, 9); for (let p = c(x0, s.x0); p <= c(x1, s.x0); p++) for (let q = c(z0, s.z0); q <= c(z1, s.z0); q++) s.rooms[p * 10 + q].push([x0, x1, z0, z1, a]); }
  openRooms(s); for (const p of s.prop) if (p[0] === 'bus') for (const R of ROOMS) { const [u, v] = local(R, p[1], p[2]), o = u - R.door.u; if (v < 0 && v > -9 && Math.abs(o) < 3.8) [p[1], p[2]] = spot(R, R.door.u + (o < 0 ? -3.8 : 3.8), v); } archways(s); s.b.forEach((b, i) => { const a = b[0], n = a.length; for (let k = 0; k < n; k += 2) { const x = a[k], z = a[k + 1], X = a[(k + 2) % n] - x, Z = a[(k + 3) % n] - z, l = Math.hypot(X, Z) || 1; let u = 0; for (const [p, q] of [...holes(s, i, k / 2), [l, l]]) { if (p > u) wall(s, x + X * u / l, z + Z * u / l, x + X * p / l, z + Z * p / l, 1); u = Math.max(u, q); } } });
  for (const m of s.marks) { const a = m.r, n = a.length; if (Math.floor(a[0] / T) === i && Math.floor(a[1] / T) === j) for (let k = 0; k < n; k += 2) wall(s, a[k], a[k + 1], a[(k + 2) % n], a[(k + 3) % n], 1); }
  for (const [[x, z], [X, Z]] of station(B)?.walls || []) if (Math.floor(x / T) === i && Math.floor(z / T) === j) wall(s, x, z, X, Z, 0);
  for (const f of s.fence) for (let k = 0; k + 3 < f[2].length; k += 2) wall(s, f[2][k], f[2][k + 1], f[2][k + 2], f[2][k + 3], 0);
  for (const o of B.art) if (!o.mural && Math.floor(o.x / T) === i && Math.floor(o.z / T) === j) for (const [x, z, r] of footprint(o)) post(s, x, z, r, 'monument');
  for (let k = 0; k < s.t.length; k += 3) post(s, s.t[k], s.t[k + 1], trunk(s.t[k], s.t[k + 1], s.t[k + 2]), 'tree');
  for (const [x, z, r, kind] of B.stand.get(key) || []) post(s, x, z, r, kind);
  streetThings(s);
  return s;
}
const wall = (s, x0, z0, x1, z1, solid) => { const l = Math.hypot(x1 - x0, z1 - z0); if (l > .05) spread(walls, x0, z0, x1, z1, 1.8, [x0, z0, x1, z1, -(z1 - z0) / l, (x1 - x0) / l, l, solid, s.key, solid === 1 ? doorIn(s.key, x0, z0, x1, z1) : null], s); };
/** The ways under the houses of a square: { b: number of the house, top: height of the ceiling, a: outline, wall: the same exactly at the walls, for the picture, side: for each piece of it the wall of the house it opens, or -1, car: wide enough for one }. */
function archways(s) {
  s.gates = (s.gate || []).map(([b, top, a0, side, car]) => { const a = [...a0], m = a.length; side.forEach((q, i) => { if (q < 0) return; const j = i * 2, k = (j + 2) % m, X = a0[k] - a0[j], Z = a0[k + 1] - a0[j + 1], l = Math.hypot(X, Z) || 1; for (const e of [j, k]) { a[e] -= Z / l * .08; a[e + 1] += X / l * .08; } }); /* a little out of the wall: no crack is left between the way and the street */ let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); z0 = Math.min(z0, a[i + 1]); z1 = Math.max(z1, a[i + 1]); } return { b, top, a, wall: a0, side, car, key: s.key, box: [x0, x1, z0, z1] }; });
  for (const g of s.gates) { const [x0, x1, z0, z1] = g.box, n = g.a.length; for (let x = Math.floor(x0 / CELL); x <= Math.floor(x1 / CELL); x++) for (let z = Math.floor(z0 / CELL); z <= Math.floor(z1 / CELL); z++) put(gates, num(x * CELL + 1, z * CELL + 1), g, s); g.side.forEach((q, i) => { const k = i * 2; if (q < 0) wall(s, g.a[(k + 2) % n], g.a[(k + 3) % n], g.a[k], g.a[k + 1], 2); }); }
}
/** Where archways open wall k of house b: [[from, to], ...] in metres along it. */
export function holes(s, b, k) {
  const out = []; for (const g of s.gates || []) if (g.b === b) g.side.forEach((q, i) => { if (q !== k) return; const a = s.b[b][0], n = a.length, m = g.a.length, x = a[k * 2], z = a[k * 2 + 1], X = a[(k * 2 + 2) % n] - x, Z = a[(k * 2 + 3) % n] - z, l = Math.hypot(X, Z), at = j => clamp(((g.a[j % m] - x) * X + (g.a[(j + 1) % m] - z) * Z) / l, 0, l), p = at(i * 2), r = at(i * 2 + 2); out.push([Math.min(p, r), Math.max(p, r), g]); }); return out.sort((p, q) => p[0] - q[0]);
}
const within2 = (a, x, z) => { let q = false; for (let i = 0, j = a.length - 2; i < a.length; j = i, i += 2) if ((a[i + 1] > z) !== (a[j + 1] > z) && x < (a[j] - a[i]) * (z - a[i + 1]) / (a[j + 1] - a[i + 1]) + a[i]) q = !q; return q; };
/** The archway over this point, or null. */
export function gateAt(x, z) { for (const g of near(gates, x, z)) if (x >= g.box[0] && x <= g.box[1] && z >= g.box[2] && z <= g.box[3] && within2(g.a, x, z)) return g; return null; }
/** What grows here, by its place in KINDS of trees.js: linden, maple, poplar, spruce, birch, horse chestnut. */
export const treeKind = (x, z, h) => { const r = rnd(x * .7 + z); return h > 13 && r < .15 ? 2 : r > .94 ? 3 : r > .80 ? 4 : r > .42 ? r < .58 && h > 6 ? 5 : 1 : 0; };
/** A tree of the height map as it is drawn: how high, how much slimmer or wider than its kind, and how wide the crown of a horse chestnut of that height is. */
export const tall = h => h * 1.08 + 1, girth = (x, z) => .88 + rnd(x * 3.1 + z) * .28, broad = H => Math.min(H, 3.4 + H * .5);
const trunk = (x, z, h) => treeKind(x, z, h) === 5 ? girth(x, z) * broad(tall(h)) * (.0248 + .00046 * tall(h)) : clamp(h * .018, .14, .42); // the chestnut's is thick, and its foot reaches higher on a tall one: this is as wide as one sees it at a metre
const post = (s, x, z, r, kind, more) => { const p = { x, z, r, kind, key: s.key, ...more }, home = num(x, z); put(posts, home, p, s); if (r > .5) for (const n of new Set([-r, 0, r].flatMap(a => [-r, 0, r].map(b => num(x + a, z + b))))) if (n !== home) put(posts, n, p, s); return p; }; // a broad one is filed under every cell it reaches
export function dropSquare(key) { const s = squares.get(key); if (!s) return; squares.delete(key); closeRooms(key); slot(s.i, s.j, null); for (const m of [walls, gates, posts]) for (const k of s.cells) { const l = m.get(k); if (!l) continue; const q = l.filter(v => (m === walls ? v[8] : v.key) !== key); q.length ? m.set(k, q) : m.delete(k); } }
const slots = new Map(), slot = (i, j, s) => s ? slots.set(i * 256 + j, s) : slots.delete(i * 256 + j), here = (x, z) => slots.get(Math.floor(x / B.tile) * 256 + Math.floor(z / B.tile));
export const squareAt = here;
/** The monument or mural one stands before, or null: a mural is seen from further off. Those without a name are not told. */
export function artAt(x, z) { let best = null, least = 1; for (const o of B.art) if (o.name[0]) { const d = Math.hypot(o.x - x, o.z - z) / (o.mural ? 26 : 13 + Math.max(0, o.size) / 2); if (d < least) { least = d; best = o; } } return best; }

/** Lamps, bins and parked cars follow from the streets, the same every time. */
function streetThings(s) {
  const T = B.tile, mine = (x, z) => x >= s.x0 && x < s.x0 + T && z >= s.z0 && z < s.z0 + T;
  for (const e of B.by.get(s.key) || []) {
    if (e.bridge || e.len < 12) continue;
    if (e.cls !== 'service' && !e.dirt) for (let d = 9, k = 0; d < e.len - 6; d += e.rank < 5 ? 31 : 38, k++) {
      const q = along(e, d), side = k % 2 ? 1 : -1, o = e.w / 2 + .75, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (mine(x, z) && !inside(x, z) && roadAt(x, z).gap > .3 && railAt(x, z) > 2) { const l = [x, z, q.a + (side > 0 ? Math.PI / 2 : -Math.PI / 2)]; l.post = post(s, x, z, .13, 'lamp', { lamp: l, sq: s }); s.lamps.push(l); }
      if (e.rank < 6 && k % 3 === 1) { const x = q.x + Math.cos(q.a) * (o + .5) * side, z = q.z - Math.sin(q.a) * (o + .5) * side; if (mine(x, z) && !inside(x, z) && roadAt(x, z).gap > .6 && ht(x, z) > .3 && railAt(x, z) > 2) s.bins.push([x, z, q.a]); }
    }
    if (['residential', 'service', 'living_street', 'unclassified'].includes(e.cls) && !e.dirt) for (let d = 14, k = 0; d < e.len - 14; d += 7.5, k++) {
      const h = e.id * 31 + k; if (rnd(h) > (e.cls === 'service' ? .12 : .3)) continue;
      const q = along(e, d), side = rnd(h + .5) < .5 ? 1 : -1, o = e.w / 2 + 1.05, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (!mine(x, z) || roadAt(x, z).gap < .8 || railAt(x, z) < 3.8 || tramAt(x, z) < 2.9) continue;
      let free = true; for (const t of [-3, -1.5, 0, 1.5, 3]) for (const u of [-1.2, 0, 1.2]) { const X = x + Math.sin(q.a) * t + Math.cos(q.a) * u, Z = z + Math.cos(q.a) * t - Math.sin(q.a) * u; if (inside(X, Z) || ht(X, Z) < .3 || touch(X, Z, .5).length) free = false; }
      if (free && !s.parked.some(p => Math.hypot(p.x - x, p.z - z) < 5)) s.parked.push({ x, z, a: q.a + (rnd(h + .2) < .5 ? 0 : Math.PI), type: rnd(h + .7) * 4 | 0, paint: rnd(h + .9) * 12 | 0, gone: false });
    }
  }
  for (const p of s.prop) if (p[0] === 'bin') s.bins.push([p[1], p[2], 0]); else if (p[0] === 'bench' && ht(p[1], p[2]) > .2) { s.bins.push([p[1] + 1.4, p[2], 0]); } else if (p[0] === 'light') { let [, x, z, a] = p, k = 0; while (roadAt(x, z).gap < .5 && k++ < 34) { x -= Math.cos(a) * .6; z += Math.sin(a) * .6; } if (k > 33 || inside(x, z) || !mine(x, z)) { p[0] = 'none'; continue; } p[1] = x; p[2] = z; post(s, x, z, .1, 'sign'); } // a light belongs on the pavement, also where the street has two carriageways
  s.bins = s.bins.filter(([x, z]) => mine(x, z) && !inside(x, z)).map(([x, z, a]) => ({ kind: 'bin', x, z, a, y: ht(x, z) }));
}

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
  for (const b of list) if (x > b.box[0] && x < b.box[1] && z > b.box[2] && z < b.box[3]) for (let i = 3; i < b.p.length; i += 3) {
    const p = b.p, X = p[i] - p[i - 3], Z = p[i + 1] - p[i - 2], n = Math.hypot(X, Z), t = ((x - p[i - 3]) * X + (z - p[i - 2]) * Z) / n; if (t < 0 || t > n) continue;
    const o = ((x - p[i - 3]) * Z - (z - p[i - 2]) * X) / n; if (Math.abs(o) < b.half) return { y: p[i - 1] + (p[i + 2] - p[i - 1]) * t / n, o, half: b.half, nx: Z / n, nz: -X / n, b };
  }
  return null;
}
/** What somebody at height y stands on here. */
export function floor(x, z, y) { const R = roomAt(x, z); if (R) return R.y; const g = ht(x, z) + (onQuay(x, z) ? RISE : 0), d = deck(x, z) || span(x, z, y); return d && y > d.y - 2.6 && d.y > g - .5 ? d.y : g; }
/** Is this point within the walls of a house? The rooms one can walk into and the archways do not count. */
export function inside(x, z) {
  const s = here(x, z); if (!s || roomAt(x, z)) return false; const T = B.tile, l = s.rooms[Math.min(9, (x - s.x0) / T * 10 | 0) * 10 + Math.min(9, (z - s.z0) / T * 10 | 0)];
  for (const b of l) if (x > b[0] && x < b[1] && z > b[2] && z < b[3]) if (within2(b[4], x, z)) return !gateAt(x, z);
  return false;
}
/** Everything fixed that a circle touches: [{ nx, nz, deep, post }], the normal pointing at the circle's middle. Whoever is on foot fits through a door. */
export function touch(x, z, r, y = 0, foot = false) {
  const R = foot && roomAt(x, z); if (R) return within(R, x, z, r); let under; const out = [], d = deck(x, z) || span(x, z, y); if (d && y > d.y - 1) { const lim = d.half - r - .3, k = Math.abs(d.o) - lim; if (k > 0) { const s = Math.sign(d.o); out.push({ nx: -d.nx * s, nz: -d.nz * s, deep: k }); } return out; }
  for (const w of near(walls, x, z)) {
    if (foot && w[9] && !w[9].shut) { const l = atDoor(w[9], x, z, r); if (l) { out.push(...l); continue; } }
    const t = clamp(((x - w[0]) * (w[2] - w[0]) + (z - w[1]) * (w[3] - w[1])) / w[6] / w[6], 0, 1), X = x - w[0] - (w[2] - w[0]) * t, Z = z - w[1] - (w[3] - w[1]) * t, side = X * w[4] + Z * w[5], dist = Math.hypot(X, Z); if (dist > Math.max(r, w[7] ? 1.3 : 0)) continue;
    if (w[7] && side < 0 && t > 0 && t < 1) { if (under === undefined) under = gateAt(x, z); if (under) continue; if (w[7] === 2 && !inside(x, z)) continue; } // behind a wall, and yet in the archway beside it or in the street before that
    if (w[7] && side < 0 && t > 0 && t < 1) out.push({ nx: w[4], nz: w[5], deep: r - side, wall: true }); else if (dist < r) out.push({ nx: dist > 1e-4 ? X / dist : w[4], nz: dist > 1e-4 ? Z / dist : w[5], deep: r - dist, wall: true });
  }
  const c0 = (x - r - .5 + OFF) / CELL | 0, c1 = (x + r + .5 + OFF) / CELL | 0, d0 = (z - r - .5 + OFF) / CELL | 0, d1 = (z + r + .5 + OFF) / CELL | 0; // a thin post is filed under one cell only
  for (let i = c0; i <= c1; i++) for (let j = d0; j <= d1; j++) for (const p of posts.get(i * 4096 + j) || NONE) if (!p.down) { const X = x - p.x, Z = z - p.z, l = Math.hypot(X, Z), k = r + p.r; if (l < k && !(p.r > .5 && out.some(h => h.post === p))) out.push({ nx: l > 1e-4 ? X / l : 1, nz: l > 1e-4 ? Z / l : 0, deep: k - l, post: p }); }
  return out;
}
/** Push somebody on foot out of walls, fences, trunks and lamps. Returns [x, z, nx, nz] or null when nothing was touched. */
export function push(x, z, r, y = 0) {
  let hit = null; for (let turn = 0; turn < 3; turn++) { const l = touch(x, z, r, y, true); if (!l.length) break; let m = l[0]; for (const c of l) if (c.deep > m.deep) m = c; x += m.nx * m.deep; z += m.nz * m.deep; hit = [x, z, m.nx, m.nz]; } return hit;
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
