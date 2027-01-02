// Where everything stands, in metres, for the rules: no picture and no three.js here.
// Y is up, X runs along the road, the shelter looks towards +Z. The numbers of the shelter are those of shelter.js.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------- the shelter
const FOLD = [[-2.85, 2.5], [-2.175, 2.95], [-1.5, 2.5], [-.825, 2.95], [-.15, 2.5], [.525, 2.95], [1.2, 2.5], [1.875, 2.95], [2.55, 2.5], [3.0, 2.8]];
export const under = x => { for (let i = 0; i < 9; i++) if (x <= FOLD[i + 1][0] || i === 8) return mix(FOLD[i][1], FOLD[i + 1][1], (x - FOLD[i][0]) / (FOLD[i + 1][0] - FOLD[i][0])); };
const box = (x, y, z, x0, x1, y0, y1, z0, z1) => { const a = Math.max(x0 - x, x - x1), b = Math.max(y0 - y, y - y1), c = Math.max(z0 - z, z - z1); return Math.min(Math.max(a, b, c), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)); };
const post = (x, y, z, px, pz, r, h) => { const a = Math.hypot(x - px, z - pz) - r, b = y - h; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)); };
export const HOLE = { x: -2.41, y: 1.45, z: -1.1, r: .45 }, POLES = [-16, 9];
const parts = {
  left: (x, y, z) => Math.max(box(x, y, z, -2.5, -2.32, -.2, 2.72, -2.28, 0), HOLE.r - Math.hypot(y - HOLE.y, z - HOLE.z)),
  back: (x, y, z) => box(x, y, z, -2.5, 2.51, -.2, 2.72, -2.28, -2.12),
  fin: (x, y, z) => Math.max(box(x, y, z, 2.3, 2.51, -.2, 2.72, -2.28, .04), (z - mix(.04, -1.12, y / 2.62)) * .914),
  roof: (x, y, z) => { const e = box(x, y, z, -2.85, 3.0, 2.3, 3.3, -2.5, .6); if (e > .8) return e; return Math.max(e, Math.abs(y - under(clamp(x, -2.85, 3)) - .072) * .832 - .06); },
  seat: (x, y, z) => box(x, y, z, -1.98, 1.02, .40, .45, -1.95, -1.6),
  rest: (x, y, z) => box(x, y, z, -1.98, 1.02, .55, .81, -2.07, -1.98),
  legs: (x, y, z) => Math.min(box(x, y, z, -1.78, -1.46, 0, .41, -2, -1.62), box(x, y, z, .46, .78, 0, .41, -2, -1.62)),
  bike: (x, y, z) => { const ax = 1.34, az = -1.35, bx = 1.99, bz = -.43, t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / 1.269), a = Math.hypot(x - mix(ax, bx, t), z - mix(az, bz, t)) - .12, b = y - .98; return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)); },
  urn: (x, y, z) => post(x, y, z, -3.2, .3, .25, .86),
};
for (const p of POLES) parts['pole' + p] = (x, y, z) => post(x, y, z, p, -3.4, .12, 6.5);
export const PARTS = Object.keys(parts), part = (n, x, y, z) => parts[n](x, y, z);
/** Distance to the nearest hard thing that does not move. */
const list = PARTS.map(n => parts[n]), near = list.slice(0, PARTS.indexOf('pole' + POLES[0])), far = list.slice(near.length);
export function solid(x, y, z) { let d = 9; for (const f of far) d = Math.min(d, f(x, y, z)); const b = box(x, y, z, -3.5, 3.05, -.2, 3.2, -2.5, .6); if (b > .6) return Math.min(d, b); for (const f of near) d = Math.min(d, f(x, y, z)); return d; }
export function away(f, x, y, z) { const e = .004, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; }
/** Is the straight way from a to b free for something r wide? */
export function clear(a, b, r = .2) { const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), q = [0, 1, 2].map(k => (b[k] - a[k]) / (l || 1)); for (let t = .05; t < l;) { const d = solid(a[0] + q[0] * t, a[1] + q[1] * t, a[2] + q[2] * t); if (d < Math.min(r, .11 + t * .2)) return false; t += Math.max(.08, d - r); } return true; }

// ---------- the ground, the water and what grows
export const WATER = -.052, wet = (x, z) => 1 - Math.hypot((x - .6) / 1.62, (z - 1.6) / .66); // > 0 over the puddle
export const ground = (x, z) => z > 2 && z < 8 ? .04 : Math.abs(x) < 2.72 && z > -2.35 && z < .13 ? .0 : wet(x, z) > 0 ? WATER : -.02;
/** How high the plants stand: one can brush them, it only slows down. */
export function plants(x, z) { if (z < -4.3) return 1.62 * smooth(-4.3, -5.0, z) + .55 * (1 - smooth(-4.3, -5.0, z)); if (z > 8.3) return .34; if (z < .15 && z > -4.4 && (x < -2.75 || x > 2.8 || z < -2.5)) return .55 * smooth(.15, -.6, z) + .12; return 0; }
export const EDGE = { x0: -13, x1: 14, z0: -13, z1: 11.5, top: 6.6 };

// ---------- the nest: a cup of mud under the fold of the roof, on the mosaic
export const NEST = [.525, 2.56, -2.03], DOOR = [.525, 2.40, -1.62], OUT = [.525, 1.95, 1.0]; // the nest, where the parent hangs, where it comes in from
export const PERCH = { p: [-3.6, 5.62, -3.0], yaw: 2.55 }; // the ride starts just off the wire

// ---------- roads of midges: each is a line to fly along, a mote every STEP metres
export const STEP = .82;
export const ROADS = {
  hello: [[-2.4, 4.7, -1.0], [-1.2, 3.9, 1.4], [.8, 2.7, 3.2], [3.0, 1.8, 3.4], [4.6, 1.5, 2.0], [4.4, 1.5, .4]],
  hole: [[-7.2, 1.9, -1.9], [-5.2, 1.6, -1.25], [-3.6, 1.46, -1.1], [-2.41, 1.45, -1.1], [-1.2, 1.5, -1.05], [.2, 1.6, -.6], [1.3, 1.5, .8], [2.6, 1.3, 2.4]],
  puddle: [[5.6, 1.1, 3.4], [3.6, .6, 2.6], [2.0, .22, 1.8], [.6, .10, 1.6], [-.8, .22, 1.5], [-2.2, .8, 1.7], [-3.8, 1.5, 2.2]],
  roof: [[-5.0, 2.8, .2], [-3.4, 3.5, -.6], [-1.6, 3.75, -1.2], [.2, 3.7, -.6], [1.9, 3.75, -1.2], [3.6, 3.3, -.7], [5.2, 2.5, .3]],
  field: [[-7.5, 2.4, -5.6], [-5.6, 2.1, -7.4], [-3.4, 2.2, -8.4], [-1.2, 2.1, -6.8], [1.2, 2.2, -5.8], [3.4, 2.1, -7.4], [5.6, 2.4, -7.0]],
  wires: [[-9.0, 4.9, -3.0], [-7.2, 5.4, -4.2], [-5.4, 4.9, -3.0], [-3.6, 5.5, -2.4], [-1.8, 5.0, -4.0], [.2, 5.4, -3.2]],
  road: [[-9.4, 1.0, 5.4], [-7.0, .6, 3.8], [-4.4, .55, 4.8], [-1.8, .7, 6.4], [.8, .55, 5.4], [3.4, .6, 3.8], [6.0, 1.0, 4.8]],
  pole: [[7.4, 1.0, -2.2], [8.9, 1.7, -1.9], [10.3, 2.4, -2.9], [9.7, 3.1, -4.6], [8.0, 3.8, -4.2], [7.8, 4.4, -2.6], [9.4, 5.0, -2.0]],
  behind: [[6.4, 1.9, -3.3], [4.4, 1.3, -3.5], [2.0, 1.15, -3.45], [-.4, 1.2, -3.5], [-2.6, 1.2, -3.4], [-4.4, 1.6, -2.6], [-5.2, 1.7, -.8]],
  verge: [[-7.0, 1.5, 8.2], [-5.0, .9, 9.6], [-2.6, .8, 9.2], [-.4, 1.1, 10.2], [2.0, .8, 9.4], [4.4, 1.0, 8.6], [6.0, 1.6, 7.4]],
  fin: [[7.4, 1.8, -2.0], [5.4, 1.5, -1.2], [3.8, 1.3, .1], [2.5, 1.2, 1.1], [1.0, 1.15, .5], [-.4, 1.2, -.6], [-1.4, 1.5, -.3], [-1.2, 1.9, 1.0]],
  climb: [[-9.0, .8, 1.2], [-7.2, 1.2, .6], [-5.6, 2.0, .9], [-4.6, 3.0, 1.9], [-3.4, 3.9, 1.7], [-2.0, 4.6, .6], [-.4, 5.0, -.4]],
};
const curve = P => { const at = t => { const i = Math.min(P.length - 2, Math.floor(t)), u = t - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const out = [P[0]]; let was = P[0], left = STEP; for (let t = .01; t <= P.length - 1; t += .01) { const q = at(t), l = Math.hypot(q[0] - was[0], q[1] - was[1], q[2] - was[2]); left -= l; if (left <= 0) { out.push(q); left += STEP; } was = q; } return out; };
export const MOTES = Object.fromEntries(Object.entries(ROADS).map(([k, P]) => [k, curve(P)]));

// ---------- places a flight can be led through (for the bot)
export const GATES = [OUT, [-4.2, 1.9, 1.6], [4.6, 1.9, 1.4], [0, 4.2, -1], [-4.6, 2.3, -3.4], [4.6, 2.3, -3.4], [0, 2.6, -4.2], [-3.5, 1.46, -1.1], [-1.1, 1.5, -1.0], [.4, 1.5, -.5]];
const seen = new Map(), key = p => p.map(v => v.toFixed(2)).join(); /** the same as clear, remembered: for two places that never move */
export const open = (a, b, r = .17) => { const k = key(a) + '|' + key(b); if (!seen.has(k)) seen.set(k, clear(a, b, r)); return seen.get(k); };
