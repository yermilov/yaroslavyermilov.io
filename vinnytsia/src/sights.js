// Monuments for the rules, without a picture (that is monuments.js).
/** How much room each takes on the ground: posts at [along, forward, radius]. */
const ROOM = { arch: L => [-1, 1].flatMap(s => [0, .5, 1].map(t => [s * (L * .32 + L * .16 * t), 0, 1.3])), grave: () => [[-1.9, -.2, 1.1], [0, -.3, 1.2], [1.9, -.2, 1.1]], tractor: () => [[0, -1.1, 1.5], [0, 1, 1.5]], tree: () => [[0, 0, 1.6]], family: () => [[0, 0, 1.8]], column: () => [[0, 0, 1.7]], cross: () => [[0, 0, 1.7]], bench: () => [[-.7, .05, .55], [0, .05, .55], [.7, .05, .55]], bust: () => [[0, 0, .6]], stele: () => [[-.7, -.3, .8], [.6, -.3, .8]] };
export const footprint = o => (ROOM[o.kind] || (() => [[0, 0, 1.05]]))(o.size).map(([u, v, r]) => [o.x + Math.cos(o.a) * u + Math.sin(o.a) * v, o.z - Math.sin(o.a) * u + Math.cos(o.a) * v, r]);

// --- the railway station: its own frame (u along the house, v out to the square) and everything in it one can bump into, for the rules and for the picture alike
/** A roof from its outline: the middle, the heading of its long side, half its length and half its width. */
export function roofBox(r) {
  let best = null; const n = r.length; for (let i = 0; i < n; i += 2) { const a = Math.atan2(r[(i + 2) % n] - r[i], r[(i + 3) % n] - r[i + 1]), s = Math.sin(a), c = Math.cos(a); let f0 = 1e9, f1 = -1e9, o0 = 1e9, o1 = -1e9; for (let k = 0; k < n; k += 2) { const f = r[k] * s + r[k + 1] * c, o = r[k] * c - r[k + 1] * s; f0 = Math.min(f0, f); f1 = Math.max(f1, f); o0 = Math.min(o0, o); o1 = Math.max(o1, o); } const L = (f1 - f0) / 2, W = (o1 - o0) / 2, f = (f0 + f1) / 2, o = (o0 + o1) / 2; if (L >= W && !(best && best.L * best.W <= L * W)) best = { x: f * s + o * c, z: f * c - o * s, a, L, W }; }
  return best;
}
/** The way down to the underpass: from u0 to u1, `open` tells at which end one steps in (1: u1), w: half the width inside, quay: the platform it stands on, or -1 for the square. */
const STAIRS = [{ u0: 6, u1: 15.2, v: 24.4, w: 1.5, open: 1, quay: -1 }, { u0: -15.2, u1: -6, v: 25.1, w: 1.5, open: -1, quay: -1 }, { u0: -6.9, u1: -.3, v: -40.45, w: 1.15, open: -1, quay: 1 }, { u0: -6.9, u1: -.3, v: -64.9, w: 1.15, open: -1, quay: 2 }];
/** The columns before the entrance, and where the doors to the square and to the first platform are. */
const PORCH = [[-3.4, 19], [5.4, 19], [-3.4, 25], [5.4, 25]], DOORS = [{ u: 1, v: 16.2, out: 1 }, { u: 1, v: -16.1, out: -1 }];
let kept = null;
/** The plan of the station from its mark in the data and the roofs around it; null when the city has none. */
export function station(B) {
  const m = B.marks.station, R = B.trains; if (!m || !R) return null; if (kept?.m === m) return kept; const r = m.rr, x = (r[0] + r[4]) / 2, z = (r[1] + r[5]) / 2, a = Math.atan2((r[0] + r[2]) / 2 - x, (r[1] + r[3]) / 2 - z), c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + u * c + v * s, z - u * s + v * c];
  const walls = [], posts = PORCH.map(([u, v]) => [...at(u, v), .22]); for (const q of STAIRS) { const w = q.w + .12, far = q.open > 0 ? q.u0 : q.u1, near = q.open > 0 ? q.u1 : q.u0; walls.push([at(near, q.v - w), at(far, q.v - w)], [at(far, q.v - w), at(far, q.v + w)], [at(far, q.v + w), at(near, q.v + w)], [at(near, q.v + w), at(near, q.v - w)]); }
  // roofs: in pairs along a long one, at the corners of a small one
  const roofs = R.roofs.map(r => { const b = roofBox(r), long = b.L > 12, n = long ? Math.round(b.L / 3.7) : 1, w = long ? 1.75 : b.W - .5, l = b.L - (long ? 2.4 : .7), feet = []; for (let i = 0; i <= n; i++) for (const o of [-w, w]) { const f = -l + 2 * l * i / n; feet.push([b.x + Math.sin(b.a) * f + Math.cos(b.a) * o, b.z + Math.cos(b.a) * f - Math.sin(b.a) * o, .1]); } posts.push(...feet); return { ...b, long, feet, n, w, l }; });
  const mouth = q => { const [X, Z] = at(q.open > 0 ? q.u1 + .5 : q.u0 - .5, q.v), d = q.open > 0 ? 1 : -1; return { x: X, z: Z, nx: c * d, nz: -s * d, down: true, quay: q.quay }; }, doors = DOORS.map((d, i) => { const [X, Z] = at(d.u, d.v + d.out * .6); return { x: X, z: Z, nx: s * d.out, nz: c * d.out, quay: i ? 0 : -1 }; });
  return kept = { m, x, z, a, at, walls, posts, roofs, stairs: STAIRS, porch: PORCH, ways: [...doors, ...STAIRS.map(mouth)] };
}
