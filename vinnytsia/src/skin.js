// Soft bodies: a field of distances turned into a closed skin (surface nets). field(x, y, z) returns [distance, anything the caller wants back].
const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], hyp = Math.hypot;
export const limb = (x, y, z, a, b, r0, r1) => { const qx = x - a[0], qy = y - a[1], qz = z - a[2], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], h = Math.min(1, Math.max(0, (qx * dx + qy * dy + qz * dz) / (dx * dx + dy * dy + dz * dz))); return hyp(qx - dx * h, qy - dy * h, qz - dz * h) - r0 - (r1 - r0) * h; };
export const egg = (x, y, z, c, r) => { const k = hyp((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]); return (k - 1) * Math.min(r[0], r[1], r[2]); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
/** Calls vertex(p, n, tag) for every point of the skin; gives back the triangles. */
export function skin(...a) { const it = skinning(...a); for (;;) { const q = it.next(); if (q.done) return q.value; } }
/** The same layer by layer, for work spread over frames. leap: how much of the distance to the skin may be jumped over along x; 0 for a field that is not sure of its distances. */
export function* skinning(field, lo, hi, d, vertex, leap = 0) {
  const [X, Y, Z] = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / d) + 1), id = (x, y, z) => x + X * (y + Y * z), S = new Float32Array(X * Y * Z), K = new Int32Array(S.length).fill(-1), tris = []; let n = 0; const f = (x, y, z) => field(x, y, z)[0];
  for (let z = 0; z < Z; z++) { for (let y = 0; y < Y; y++) for (let x = 0; x < X;) { const v = f(lo[0] + x * d, lo[1] + y * d, lo[2] + z * d); for (let k = Math.max(1, Math.floor(Math.abs(v) * leap / d)); k > 0 && x < X; k--) S[id(x++, y, z)] = v; } yield; }
  for (let z = 0; z < Z - 1; z++) { for (let y = 0; y < Y - 1; y++) for (let x = 0; x < X - 1; x++) {
    let c = 0, a = 0, b = 0, e = 0; for (const [i, j] of E) { const s = S[id(x + (i & 1), y + (i >> 1 & 1), z + (i >> 2))], t = S[id(x + (j & 1), y + (j >> 1 & 1), z + (j >> 2))]; if (s < 0 === t < 0) continue; const h = s / (s - t); c++; a += (i & 1) + ((j & 1) - (i & 1)) * h; b += (i >> 1 & 1) + ((j >> 1 & 1) - (i >> 1 & 1)) * h; e += (i >> 2) + ((j >> 2) - (i >> 2)) * h; }
    if (!c) continue; const p = [lo[0] + (x + a / c) * d, lo[1] + (y + b / c) * d, lo[2] + (z + e / c) * d], q = d * .5, N = [f(p[0] + q, p[1], p[2]) - f(p[0] - q, p[1], p[2]), f(p[0], p[1] + q, p[2]) - f(p[0], p[1] - q, p[2]), f(p[0], p[1], p[2] + q) - f(p[0], p[1], p[2] - q)], l = hyp(...N) || 1; K[id(x, y, z)] = n++; vertex(p, N.map(v => v / l), field(...p));
  } yield; }
  const AX = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]]];
  for (let z = 1; z < Z - 1; z++) for (let y = 1; y < Y - 1; y++) for (let x = 1; x < X - 1; x++) { const s = S[id(x, y, z)] < 0; for (const [a, u, v] of AX) { if (s === S[id(x + a[0], y + a[1], z + a[2])] < 0) continue; const k = (i, j) => K[id(x - i * u[0] - j * v[0], y - i * u[1] - j * v[1], z - i * u[2] - j * v[2])], q = [k(1, 1), k(0, 1), k(0, 0), k(1, 0)]; if (q.includes(-1)) continue; if (!s) q.reverse(); tris.push(q[0], q[1], q[2], q[0], q[2], q[3]); } }
  return tris;
}
