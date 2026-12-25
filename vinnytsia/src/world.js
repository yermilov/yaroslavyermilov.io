// The city as the rules see it: height, water, walls, bridges, streets. No three.js here, so tools/check.mjs can run it in node.
// Metres; x east, z south, y up from the river. A heading `a` looks along (sin a, cos a).
const bin = globalThis.atob || (s => Buffer.from(s, 'base64').toString('binary'));
export const int16 = s => { const b = bin(s), v = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); return new Int16Array(v.buffer); };
export const rnd = s => { s = Math.sin(s * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const wrap = a => { a %= 2 * Math.PI; return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };

export let B = null;                 // tiles/base.js
export const squares = new Map();    // 'i_j' -> one finished square with its fine ground, houses, trees, things
const CELL = 12, walls = new Map(), posts = new Map(), roads = new Map();
const cell = (m, x, z) => m.get((x / CELL | 0) * 65536 + (z / CELL | 0) + 4e9);
const put = (m, x, z, v) => { const k = (x / CELL | 0) * 65536 + (z / CELL | 0) + 4e9; const l = m.get(k); l ? l.push(v) : m.set(k, [v]); };
const OFF = 4800;                    // keeps cell numbers positive
const spread = (m, x0, z0, x1, z1, v) => { for (let i = (Math.min(x0, x1) + OFF) / CELL | 0; i <= (Math.max(x0, x1) + OFF) / CELL; i++) for (let j = (Math.min(z0, z1) + OFF) / CELL | 0; j <= (Math.max(z0, z1) + OFF) / CELL; j++) put(m, i * CELL + 1, j * CELL + 1, v); };
const near = (m, x, z) => cell(m, x + OFF, z + OFF) || [];

// --- the whole zone
export function setBase(v) {
  B = v; const g = B.ground; g.y = int16(g.y); g.x0 = B.rim[0]; g.z0 = B.rim[2];
  B.edges = B.edges.map(([a, b, w, c, one, name, bridge, lanes, p], id) => {
    const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]));
    const e = { id, a, b, w, cls: B.cls[c], rank: c, one, name, bridge, lanes, p, run, len: run.at(-1) };
    for (let i = 3; i < p.length; i += 3) spread(roads, p[i - 3], p[i - 2], p[i], p[i + 1], [e, i / 3 - 1]);
    return e;
  });
  if (B.raft) { const [x, z, a, l] = B.raft; for (let o = -l / 2; o <= l / 2; o += 1.5) { const X = x + Math.cos(a) * o, Z = z - Math.sin(a) * o; put(posts, X + OFF, Z + OFF, [X, Z, 1.6, 'raft']); } } // a boat goes round it
  B.out = Array.from({ length: B.nodes }, () => []);
  for (const e of B.edges) { if (e.cls === 'service') continue; B.out[e.a].push([e, 1]); if (!e.one) B.out[e.b].push([e, -1]); }
  for (const b of B.bridges) { b.run = [0]; for (let i = 3; i < b.p.length; i += 3) b.run.push(b.run.at(-1) + Math.hypot(b.p[i] - b.p[i - 3], b.p[i + 1] - b.p[i - 2])); b.len = b.run.at(-1); }
  B.over = B.bridges.filter(b => b.big);
  B.rail = joinRails(B.tracks);
}
/** The two tram lines, eastwards and westwards, cut where the finished city ends. */
export function joinRails(tracks) {
  const from = new Map(tracks.map(t => [t[0], t])), ends = new Set(tracks.map(t => t[1])), out = [];
  for (const t of tracks) if (!ends.has(t[0])) {
    let k = t, p = []; const met = new Set(); while (k && !met.has(k)) { met.add(k); p.push(...(p.length ? k[2].slice(3) : k[2])); k = from.get(k[1]); }
    const inside = i => p[i] > B.box[0] - 70 && p[i] < B.box[1] + 70 && p[i + 1] > B.box[2] && p[i + 1] < B.box[3];
    let a = 0; while (a < p.length && !inside(a)) a += 3; let b = a; while (b < p.length && inside(b)) b += 3; p = p.slice(a, b); if (p.length < 6) continue;
    const run = [0]; for (let i = 3; i < p.length; i += 3) run.push(run.at(-1) + Math.hypot(p[i] - p[i - 3], p[i + 1] - p[i - 2]));
    out.push({ p, run, len: run.at(-1) });
  }
  // a tram goes there by one line and back by another, so a route is two lines that meet at both ends; no such pair, no trams
  const meet = (a, b) => Math.hypot(a.p.at(-3) - b.p[0], a.p.at(-2) - b.p[1]) < 40; let pair = [], most = 0;
  for (const a of out) for (const b of out) if (a !== b && meet(a, b) && meet(b, a) && a.len + b.len > most) { most = a.len + b.len; pair = out.filter(l => l === a || l === b); }
  for (const l of pair) {
    const seen = new Map(); for (const s of B.stops) { const q = project(l, s[0], s[1]); if (q.d < 30 && q.s > 30 && q.s < l.len - 30 && !(seen.get(s[2])?.d < q.d)) seen.set(s[2], { s: q.s, d: q.d, name: [s[2], s[3]] }); }
    l.stops = [...seen.values()].sort((a, b) => a.s - b.s);
  }
  return pair;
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
  const [i, j] = key.split('_').map(Number), T = B.tile, s = { key, i, j, x0: i * T, z0: j * T, n: T / FINE + 1, ...v, y: int16(v.y) };
  squares.set(key, s); s.lamps = []; s.parked = [];
  s.b.forEach(b => { const a = b[0], n = a.length; for (let k = 0; k < n; k += 2) wall(s, a[k], a[k + 1], a[(k + 2) % n], a[(k + 3) % n], 1); });
  for (const m of Object.values(B.marks)) { const a = m.r, n = a.length; if (Math.floor(a[0] / T) === i && Math.floor(a[1] / T) === j) for (let k = 0; k < n; k += 2) wall(s, a[k], a[k + 1], a[(k + 2) % n], a[(k + 3) % n], 1); }
  for (const f of s.fence) for (let k = 0; k + 3 < f[2].length; k += 2) wall(s, f[2][k], f[2][k + 1], f[2][k + 2], f[2][k + 3], 0);
  for (let k = 0; k < s.t.length; k += 3) put(posts, s.t[k] + OFF, s.t[k + 1] + OFF, [s.t[k], s.t[k + 1], .28, key]);
  streetThings(s);
  return s;
}
const wall = (s, x0, z0, x1, z1, solid) => { const l = Math.hypot(x1 - x0, z1 - z0); if (l > .05) spread(walls, x0, z0, x1, z1, [x0, z0, x1, z1, -(z1 - z0) / l, (x1 - x0) / l, l, solid, s.key]); };
export function dropSquare(key) { squares.delete(key); for (const m of [walls, posts]) for (const [k, l] of m) { const q = l.filter(v => v.at(-1) !== key); q.length ? q.length < l.length && m.set(k, q) : m.delete(k); } }

/** Lamps and parked cars follow from the streets, the same every time. */
function streetThings(s) {
  const T = B.tile, mine = (x, z) => x >= s.x0 && x < s.x0 + T && z >= s.z0 && z < s.z0 + T;
  for (const e of B.edges) {
    if (e.bridge || e.len < 12) continue; const p = e.p; if (!p.some((_, k) => k % 3 === 0 && mine(p[k], p[k + 1]))) continue;
    if (e.cls !== 'service') for (let d = 9, k = 0; d < e.len - 6; d += e.rank < 5 ? 31 : 38, k++) {
      const q = along(e, d), side = k % 2 ? 1 : -1, o = e.w / 2 + .75, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (mine(x, z) && !inside(x, z) && roadAt(x, z).gap > .3) { s.lamps.push([x, z, q.a + (side > 0 ? Math.PI / 2 : -Math.PI / 2)]); put(posts, x + OFF, z + OFF, [x, z, .14, s.key]); }
    }
    if (['residential', 'service', 'living_street', 'unclassified'].includes(e.cls)) for (let d = 14, k = 0; d < e.len - 14; d += 7.5, k++) {
      const h = e.id * 31 + k; if (rnd(h) > (e.cls === 'service' ? .12 : .3)) continue;
      const q = along(e, d), side = rnd(h + .5) < .5 ? 1 : -1, o = e.w / 2 + 1.05, x = q.x - Math.cos(q.a) * o * side, z = q.z + Math.sin(q.a) * o * side;
      if (!mine(x, z) || roadAt(x, z).gap < .8) continue;
      let free = true; for (const t of [-3, -1.5, 0, 1.5, 3]) for (const u of [-1.2, 0, 1.2]) { const X = x + Math.sin(q.a) * t + Math.cos(q.a) * u, Z = z + Math.cos(q.a) * t - Math.sin(q.a) * u; if (inside(X, Z) || ht(X, Z) < .3 || near(posts, X, Z).some(v => Math.hypot(v[0] - X, v[1] - Z) < 1)) free = false; }
      if (free) s.parked.push({ x, z, a: q.a + (rnd(h + .2) < .5 ? 0 : Math.PI), type: rnd(h + .7) * 3 | 0, paint: rnd(h + .9) * 9 | 0, gone: false });
    }
  }
}

// --- questions the rules and the picture ask
export function ht(x, z) {
  const T = B.tile, s = squares.get(Math.floor(x / T) + '_' + Math.floor(z / T));
  if (s) return grid(s.y, s.n, s.n, (x - s.x0) / FINE, (z - s.z0) / FINE);
  const g = B.ground; return grid(g.y, g.w, g.h, (x - g.x0) / g.step, (z - g.z0) / g.step);
}
function grid(y, w, h, u, v) { u = clamp(u, 0, w - 1.001); v = clamp(v, 0, h - 1.001); const i = u | 0, j = v | 0, k = j * w + i; u -= i; v -= j; return ((y[k] * (1 - u) + y[k + 1] * u) * (1 - v) + (y[k + w] * (1 - u) + y[k + w + 1] * u) * v) / 50; }
/** The bridge over this point, or null: how high its road is, how far off the middle we stand. */
export function deck(x, z) {
  for (const b of B.over) for (let i = 3; i < b.p.length; i += 3) {
    const p = b.p, X = p[i] - p[i - 3], Z = p[i + 1] - p[i - 2], n = Math.hypot(X, Z), t = ((x - p[i - 3]) * X + (z - p[i - 2]) * Z) / n; if (t < 0 || t > n) continue;
    const o = ((x - p[i - 3]) * Z - (z - p[i - 2]) * X) / n; if (Math.abs(o) < b.half) return { y: p[i - 1] + (p[i + 2] - p[i - 1]) * t / n, o, half: b.half, nx: Z / n, nz: -X / n, b };
  }
  return null;
}
/** What somebody at height y stands on here. */
export function floor(x, z, y) { const g = ht(x, z), d = deck(x, z); return d && y > d.y - 2.6 && d.y > g - .5 ? d.y : g; }
export function inside(x, z) {
  const T = B.tile, s = squares.get(Math.floor(x / T) + '_' + Math.floor(z / T)); if (!s) return false;
  const hit = a => { let q = false; for (let i = 0, j = a.length - 2; i < a.length; j = i, i += 2) if ((a[i + 1] > z) !== (a[j + 1] > z) && x < (a[j] - a[i]) * (z - a[i + 1]) / (a[j + 1] - a[i + 1]) + a[i]) q = !q; return q; };
  s.boxes ||= [...s.b.map(b => b[0]), ...Object.values(B.marks).map(m => m.r)].map(a => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 2) { x0 = Math.min(x0, a[i]); x1 = Math.max(x1, a[i]); z0 = Math.min(z0, a[i + 1]); z1 = Math.max(z1, a[i + 1]); } return [x0, x1, z0, z1, a]; });
  for (const b of s.boxes) if (x > b[0] && x < b[1] && z > b[2] && z < b[3] && hit(b[4])) return true;
  return false;
}
/** Push a circle out of walls, fences, trunks and lamps. Returns [x, z, nx, nz] or null when nothing was touched. */
export function push(x, z, r, y = 0) {
  let hit = null; const d = deck(x, z), high = d && y > d.y - 1;
  if (high) { const lim = d.half - r - .3; if (Math.abs(d.o) > lim) { const s = Math.sign(d.o), k = Math.abs(d.o) - lim; x -= d.nx * s * k; z -= d.nz * s * k; hit = [x, z, -d.nx * s, -d.nz * s]; } return hit; }
  for (let turn = 0; turn < 2; turn++) {
    const seen = new Set();
    for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) for (const w of near(walls, x + dx, z + dz)) {
      if (seen.has(w)) continue; seen.add(w); const t = clamp(((x - w[0]) * (w[2] - w[0]) + (z - w[1]) * (w[3] - w[1])) / w[6] / w[6], 0, 1), px = w[0] + (w[2] - w[0]) * t, pz = w[1] + (w[3] - w[1]) * t;
      const side = (x - px) * w[4] + (z - pz) * w[5], dist = Math.hypot(x - px, z - pz); if (dist > Math.max(r, w[7] ? 1.3 : 0)) continue;
      if (w[7] && side < 0 && t > 0 && t < 1) { x += w[4] * (r - side); z += w[5] * (r - side); hit = [x, z, w[4], w[5]]; }
      else if (dist < r) { const nx = dist > 1e-4 ? (x - px) / dist : w[4], nz = dist > 1e-4 ? (z - pz) / dist : w[5]; x += nx * (r - dist); z += nz * (r - dist); hit = [x, z, nx, nz]; }
    }
    for (const [dx, dz] of [[0, 0], [r + .3, 0], [-r - .3, 0], [0, r + .3], [0, -r - .3]]) for (const p of near(posts, x + dx, z + dz)) { const X = x - p[0], Z = z - p[1], l = Math.hypot(X, Z), k = r + p[2]; if (l < k) { const nx = l > 1e-4 ? X / l : 1, nz = l > 1e-4 ? Z / l : 0; x += nx * (k - l); z += nz * (k - l); hit = [x, z, nx, nz]; } }
    if (!hit) break;
  }
  return hit && (hit[0] = x, hit[1] = z, hit);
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
export const finished = (x, z, m = 0) => x > B.box[0] + m && x < B.box[1] - m && z > B.box[2] + m && z < B.box[3] - m;
