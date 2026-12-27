// Trains on the main line, without a picture. Where every train is follows from the clock alone, so it is the same however long one was away.
// The timetable is invented: two tracks, in each direction a passenger train, an electric train and a goods train every twenty minutes.
import { B, RISE, along, clamp, finished, ht, onQuay, project } from './world.js';

const { sin, cos, hypot, sqrt, max, floor } = Math;
/** The rails lie this far above the ground (railway.js). */
export const RAIL = .2;
/** What a train is made of: length over the buffers, half width, half the way between its bogies; `doors`: how far they are from the middle. */
export const STOCK = {
  engine: { l: 16.64, W: 1.53, g: 3.9 }, coach: { l: 24.54, W: 1.55, g: 8.5, doors: [-10.9, 10.9] }, head: { l: 20.1, W: 1.72, g: 6.6, doors: [-5.2, 5.2] }, motor: { l: 20.1, W: 1.72, g: 6.6, doors: [-5.2, 5.2] },
  hopper: { l: 14.72, W: 1.6, g: 5.2 }, van: { l: 14.73, W: 1.6, g: 5 },
};
const row = (n, ...k) => Array.from({ length: n }, (_, i) => k[i % k.length]);
/** A minus before a name: that carriage is turned round. */
const MAKE = { night: ['engine', '-engine', ...row(10, 'coach')], local: ['head', ...row(6, 'motor'), '-head'], goods: ['engine', '-engine', ...row(14, 'hopper'), ...row(8, 'van')] };
/** track, kind, second of the cycle at which it comes in, how fast it goes, how long it stands at the station. */
const CYCLE = 1200, PLAN = [['1', 'night', 0, 22, 110], ['3', 'local', 300, 20, 80], ['1', 'goods', 640, 15, 0], ['2', 'night', 480, 22, 110], ['2', 'goods', 800, 15, 0], ['2', 'local', 1160, 20, 80]];
const SLOW = .55, FAST = .32; // m/s² to a halt and away
const kinds = {}; for (const [k, l] of Object.entries(MAKE)) { let s = 0; kinds[k] = { len: 0, cars: l.map(q => { const kind = q.replace('-', ''), v = { kind, back: q[0] === '-', at: s + STOCK[kind].l / 2 }; s += STOCK[kind].l; return v; }) }; kinds[k].len = s; }

/** How far the nose has come t seconds after it came in, and how fast it goes. halt: metres to the place where it stops. */
function run(t, v, halt, stand) {
  if (!stand) return { s: v * t, v }; const brake = v * v / 2 / SLOW, t1 = (halt - brake) / v, t2 = t1 + v / SLOW, t3 = t2 + stand, t4 = t3 + v / FAST;
  if (t < t1) return { s: v * t, v }; if (t < t2) { const u = t2 - t; return { s: halt - SLOW * u * u / 2, v: SLOW * u }; } if (t < t3) return { s: halt, v: 0, stands: t - t2, left: t3 - t }; if (t < t4) { const u = t - t3; return { s: halt + FAST * u * u / 2, v: FAST * u }; } return { s: halt + v * v / 2 / FAST + v * (t - t4), v };
}
/** The other way round: how many seconds after it came in the nose is s metres on. */
function when(s, v, halt, stand) { if (!stand) return s / v; const brake = v * v / 2 / SLOW, away = v * v / 2 / FAST, t2 = (halt - brake) / v + v / SLOW, t3 = t2 + stand; return s < halt - brake ? s / v : s <= halt ? t2 - sqrt(2 * (halt - s) / SLOW) : s < halt + away ? t3 + sqrt(2 * (s - halt) / FAST) : t3 + v / FAST + (s - halt - away) / v; }
/** Every train on its way at this moment (ms): { id, track, kind, s, v, stands, left }. */
export function onTheWay(ms) {
  const out = []; if (!B.trains) return out; const T = ms / 1000; PLAN.forEach(([track, kind, from, v, stand], i) => {
    const l = B.track[track], K = kinds[kind], halt = (B.halt ||= {})[track + kind] ??= project(l, ...B.trains.stop).s + K.len / 2, n = floor((T - from) / CYCLE); for (const k of [n - 1, n]) { const at = T - from - k * CYCLE, q = run(at, v, halt, stand); if (q.s < l.len + K.len) out.push({ id: `${i}:${k}`, no: i, trip: k, track, kind, len: K.len, stand, ...q, till: s => when(s, v, halt, stand) - at }); }
  }); return out;
}
/** Every passenger train of the timetable as it stands at the station. */
export const calls = () => !B.trains ? [] : PLAN.flatMap(([track, kind, , , stand], no) => stand ? [{ no, track, kind, len: kinds[kind].len, s: project(B.track[track], ...B.trains.stop).s + kinds[kind].len / 2 }] : []);
/** The carriages of a train on the rails: the middle, the heading, how it leans up or down; those beyond the ends of the map, or outside of `from`..`to` metres along the line, are left out. */
export function carriages(t, from = 0, to = 1e9) {
  const l = B.track[t.track], out = []; kinds[t.kind].cars.forEach((c, k) => {
    const S = STOCK[c.kind], s = t.s - c.at; if (s < S.l / 2 || s > l.len - S.l / 2 || s < from - S.l / 2 || s > to + S.l / 2) return; const f = along(l, s + S.g), b = along(l, s - S.g), a = Math.atan2(f.x - b.x, f.z - b.z);
    out.push({ kind: c.kind, k, back: c.back, W: S.W, l: S.l, x: (f.x + b.x) / 2, z: (f.z + b.z) / 2, y: (f.y + b.y) / 2 + RAIL, a, p: Math.atan2(f.y - b.y, 2 * S.g), wheel: f.a });
  }); return out;
}
/** A carriage as short boxes one can bump into. */
export function boxes(c, v) { const n = Math.ceil(c.l / 8.4), h = c.l / n / 2; return Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 2 * h; return { kind: 'train', part: i + 1, L: h, W: c.W, m: 6e4, I: 4e6, w: 0, x: c.x + sin(c.a) * d, z: c.z + cos(c.a) * d, y: c.y + Math.tan(c.p) * d - RAIL, a: c.a, vx: sin(c.a) * v, vz: cos(c.a) * v }; }); }
/** Where people get in and out of a standing train: before each door, on the side that has a platform. */
export function doorsOf(t) { const out = []; for (const c of carriages(t)) for (const d of STOCK[c.kind].doors || []) for (const o of [1, -1]) { const w = c.W + .55, x = c.x + sin(c.a) * d - cos(c.a) * o * w, z = c.z + cos(c.a) * d + sin(c.a) * o * w; if (onQuay(x, z) && finished(x, z, 4)) out.push({ x, z, a: c.a - o * Math.PI / 2, y: ht(x, z) + RISE }); } return out; }

/** Which tracks of the main line pass within `r` metres (at most 8) of a point: [{ track, d: how far off, s: metres along it, y: how high it lies }]. */
export function tracksAt(x, z, r = 6) {
  const out = []; for (const track in B.track) { const l = B.track[track]; let best = null; for (const i of (l.near ||= grid(l)).get(cell(x, z)) || []) { const p = l.p, j = i * 3, X = p[j + 3] - p[j], Z = p[j + 4] - p[j + 1], n = X * X + Z * Z || 1, t = clamp(((x - p[j]) * X + (z - p[j + 1]) * Z) / n, 0, 1), d = hypot(x - p[j] - X * t, z - p[j + 1] - Z * t); if (d < r && !(best?.d <= d)) best = { track, d, s: l.run[i] + sqrt(n) * t, y: p[j + 2] + (p[j + 5] - p[j + 2]) * t }; } if (best) out.push(best); } return out;
}
const cell = (x, z) => floor(x / 24) * 4096 + floor(z / 24), grid = l => { const m = new Map(), p = l.p; for (let i = 0; i + 1 < l.run.length; i++) { const n = Math.ceil((l.run[i + 1] - l.run[i]) / 8), seen = new Set(); for (let k = 0; k <= n; k++) for (const a of [-8, 8]) for (const b of [-8, 8]) seen.add(cell(p[i * 3] + (p[i * 3 + 3] - p[i * 3]) * k / n + a, p[i * 3 + 1] + (p[i * 3 + 4] - p[i * 3 + 1]) * k / n + b)); for (const q of seen) (m.get(q) || m.set(q, []).get(q)).push(i); } return m; };
/** The train that reaches a point on or beside the track next: { t: seconds until then, 0 while it passes, train }; null when none does within `soon` seconds. A train that brakes, stands or gets under way is reckoned with as it will go. With y: only on tracks at that height, not on a bridge above or in a cutting below. */
export function coming(x, z, trains, r = 2.6, soon = 14, y) { let best = null; for (const q of tracksAt(x, z, r)) if (!(Math.abs(q.y - y) > 2.5)) for (const t of trains) { if (t.track !== q.track || q.s < t.s - t.len) continue; const k = q.s <= t.s ? 0 : t.till(q.s); if (k < soon && !(best?.t <= k)) best = { t: k, train: t }; } return best; }
