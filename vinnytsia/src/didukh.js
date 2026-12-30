// The didukh before the water tower: a trunk of straw with twelve arms, one for each month, wreaths of ears, a star, and the ring of bales round it.
// After a phone video of 30.12.2026 and public photographs of 22.12.2026 (looked at, not copied). Local frame: +z looks to the tower, y from the ground.
import * as T from 'three';
import { Shape, canvas, col, plain, share, texture } from './kit.js';
import { ht, rnd } from './world.js';
import { BALE, CRATE, DIDUKH, PALLET, RING } from './yard.js';

const { PI, cos, hypot, max, min, sin } = Math, TAU = 2 * PI, UP = [0, 1, 0];
const plus = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k], unit = v => { const l = hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Two directions across D. */
const across = D => { const X = unit(cross(Math.abs(D[1]) > .9 ? [1, 0, 0] : UP, D)); return [X, cross(D, X)]; };
let dice = 0; const r = (a = 0, b = 1) => a + (b - a) * rnd(++dice * 1.618);

// --- pictures: straw that lies side by side, straw in a bale, and a sheet of five cards: wheat, wheat, rye with its awns, a tuft of straw, straws strewn about
const straw = () => { const [c, g] = canvas(512); g.fillStyle = '#4a3016'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 330; i++) { const x = r(0, 512), w = r(4, 8), y = r(-200, 512), l = i < 90 ? 900 : r(120, 420), h = r(29, 36), s = r(42, 56), v = r(33, 57); for (const o of [-512, 0, 512]) for (const q of [-512, 0, 512]) { if (x + o < -9 || x + o > 521 || y + q > 512 || y + q + l < 0) continue; g.fillStyle = `hsl(${h},${s}%,${v * .5}%)`; g.fillRect(x + o, y + q, w, l); g.fillStyle = `hsl(${h},${s}%,${v}%)`; g.fillRect(x + o + w * .18, y + q, w * .62, l); g.fillStyle = `hsl(${h + 3},${s}%,${v + 13}%)`; g.fillRect(x + o + w * .3, y + q, w * .2, l); } } return tiled(c); };
const hay = () => { const [c, g] = canvas(512); g.fillStyle = '#4d3617'; g.fillRect(0, 0, 512, 512); g.lineCap = 'round'; for (let i = 0; i < 2300; i++) { const x = r(0, 512), y = r(0, 512), l = r(26, 120), a = (r() + r() + r() - 1.5) * 1.15, k = i / 2300, X = cos(a) * l, Y = sin(a) * l, w = r(1.6, 4.4), h = r(30, 38), s = r(36, 54), v = 22 + 38 * k + r(-8, 9); for (const o of [-512, 0, 512]) for (const q of [-512, 0, 512]) { if (max(x, x + X) + o < -5 || min(x, x + X) + o > 517 || max(y, y + Y) + q < -5 || min(y, y + Y) + q > 517) continue; for (const [d, e, f] of [[1.4, .5, w + 1.6], [0, 1, w]]) { g.strokeStyle = `hsl(${h},${s}%,${v * e}%)`; g.lineWidth = f; g.beginPath(); g.moveTo(x + o, y + q + d); g.lineTo(x + o + X, y + q + Y + d); g.stroke(); } } } return tiled(c); };
const tiled = c => { const t = texture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
function ear(g, x, y, a, L, W, light, awn) {
  g.save(); g.translate(x, y); g.rotate(a); const h = r(28, 35), n = 10, blob = (X, Y, w, l, t, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(X, Y, w, l, t, 0, TAU); g.fill(); };
  for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, Y = -L * r(.05, .95); g.strokeStyle = `hsl(${h + 4},42%,${r(40, 70) * light}%)`; g.lineWidth = r(1.2, 2.2); g.beginPath(); g.moveTo(s * W * .2, Y); g.lineTo(s * W * r(.5, 1), Y - awn * r(.6, 1)); g.stroke(); }
  blob(0, -L * .5, W * .36, L * .5, 0, `hsl(${h},50%,${17 * light}%)`); for (let i = n - 1; i >= 0; i--) for (const s of [-1, 1]) { const k = 1 - .5 * (i / n) ** 2, Y = -L * (i + .6) / (n + .5), v = r(38, 62) * light; blob(s * W * .24 * k, Y, W * .17 * k, L / n * .8, s * .5, `hsl(${h + r(-3, 3)},44%,${v}%)`); blob(s * W * .3 * k, Y - L * .012, W * .06 * k, L / n * .5, s * .5, `hsl(${h + 4},48%,${min(86, v + 17)}%)`); }
  g.restore();
}
const CELLS = 5;
/** The sheet as data: a canvas forgets the colour of what is clear, and every ear would get a black edge. */
function cards() {
  const W = 256 * CELLS, H = 512, [c, g] = canvas(W, H), line = (x, y, X, Y, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); }; g.lineCap = 'round';
  // how far out, how long, how light: the back ones first
  const EARS = [[[-.3, .80, .72], [.27, .86, .74], [.02, 1, .8], [-.13, .84, 1], [.16, .74, 1.05]], [[.31, .76, .74], [-.24, .94, .76], [.12, .98, .84], [-.05, .78, 1.05]], [[-.26, .82, .75], [.24, .88, .8], [-.02, .97, 1]]];
  for (let k = 0; k < CELLS; k++) { g.save(); g.beginPath(); g.rect(k * 256 + 2, 0, 252, H); g.clip(); g.translate(k * 256 + 128, 508);
    if (k < 3) for (const [a, far, light] of EARS[k]) { const L = (k === 2 ? 165 : 205) * r(.92, 1.08), R = (k === 2 ? 400 : 480) * far - L; for (const o of [-3, 3]) line(o * 3 + sin(a) * 30, 0, sin(a) * R + o, -cos(a) * R, r(4, 6), `hsl(33,48%,${r(30, 48) * light}%)`); ear(g, sin(a) * R, -cos(a) * R, a * 1.3 + r(-.06, .06), L, k === 2 ? 44 : 56, light, k === 2 ? 105 : 34); }
    else if (k === 3) for (let i = 0; i < 26; i++) { const x = r(-34, 34), a = r(-.42, .42), y = r(-120, 0), l = r(180, 420); for (const [e, w] of [[.5, 6.5], [1, 4]]) line(x, y, x + sin(a) * l, y - cos(a) * l, w, `hsl(${30 + i % 7},48%,${(40 + i * 7 % 26) * e}%)`); }
    else for (let i = 0; i < 15; i++) { const x = r(-95, 95), y = r(-440, -40), a = r(0, PI), l = r(50, 130); for (const [e, w] of [[.55, 4.6], [1, 3]]) line(x - sin(a) * l * .4, y - cos(a) * l, x + sin(a) * l * .4, y + cos(a) * l, w, `hsl(${31 + i % 7},46%,${(44 + i * 7 % 24) * e}%)`); }
    g.restore(); }
  const d = g.getImageData(0, 0, W, H).data, v = new Uint8Array(d.length); for (let i = 0; i < d.length; i += 4) { const a = d[i + 3], k = a > 40 ? 1 : 0; v[i] = k ? d[i] : 138; v[i + 1] = k ? d[i + 1] : 98; v[i + 2] = k ? d[i + 2] : 54; v[i + 3] = a; }
  const t = new T.DataTexture(v, W, H); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

/** Triangles with a place in a picture. `o`: where what is being built stands, [x, y, z, turn]. */
class Sheaf {
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.o = [0, 0, 0, 0]; }
  v(p, n, u, v, k) { const [x, y, z, a] = this.o, C = cos(a), S = sin(a); this.p.push(x + p[0] * C + p[2] * S, y + p[1], z - p[0] * S + p[2] * C); this.n.push(n[0] * C + n[2] * S, n[1], n[2] * C - n[0] * S); this.t.push(u, v); this.c.push(k, k, k * (.9 + .1 * k)); }
  /** Four corners, each [place, normal, u, v, light]. */
  quad(a, b, c, d) { for (const q of [a, b, c, a, c, d]) this.v(...q); return this; }
  /** A bundle of straw from A to B. k0: how dark it begins, under the wreath it comes out of. */
  tube(A, B, r0, r1, n = 9, k0 = .62) {
    const D = plus(B, A, -1), l = hypot(...D), [X, Y] = across(unit(D)), m = max(1, Math.round(TAU * r0 / .3)), v0 = r(), at = (i, e) => { const t = i / n * TAU, N = plus(plus([0, 0, 0], X, cos(t)), Y, sin(t)); return [plus(e ? B : A, N, e ? r1 : r0), N, i / n * m + v0, v0 + e * l / .55, e ? .98 : k0]; };
    for (let i = 0; i < n; i++) this.quad(at(i, 0), at(i + 1, 0), at(i + 1, 1), at(i, 1)); return this;
  }
  /** One card of the sheet: from P along D, l long and w wide, S across it; it hangs down by `droop` in its outer half. N: where it takes its light from. */
  card(P, D, S, l, w, cell, N, k = 1, droop = .35) {
    const M = plus(P, D, l * .55), E = plus(M, unit(plus(D, UP, -droop)), l * .45), u = [(cell + .016) / CELLS, (cell + .984) / CELLS], e = (q, s, v, f) => [plus(q, S, s * w / 2), N, u[s > 0 ? 1 : 0], v, f * k];
    return this.quad(e(P, -1, 1, .38), e(P, 1, 1, .38), e(M, 1, .45, .86), e(M, -1, .45, .86)).quad(e(M, -1, .45, .86), e(M, 1, .45, .86), e(E, 1, .01, 1.12), e(E, -1, .01, 1.12));
  }
  /** A wreath of n cards round a bundle of radius R at P that goes along D; they stand off it by a0 to a1. */
  wreath(P, D, R, l, n, a0, a1, { cell = () => r() < .22 ? 2 : r() < .5 ? 0 : 1, droop = .45, wide = .6, thick = .08 } = {}) {
    const [X, Y] = across(D); for (let i = 0; i < n; i++) { const t = i * 2.39996 + r(-.2, .2), q = r(), a = a0 + (a1 - a0) * q, N = plus(plus([0, 0, 0], X, cos(t)), Y, sin(t)), d = unit(plus(plus([0, 0, 0], D, cos(a)), N, sin(a))), side = unit(cross(d, unit(plus(N, [r(-1, 1), r(-1, 1), r(-1, 1)], .55)))), L = l * r(.82, 1.15);
      this.card(plus(plus(P, N, R * .75), D, (.5 - q) * thick), d, side, L, L * wide, cell(), unit(plus(plus(d, N, .5), UP, .3)), .72 + .28 * max(0, .4 + .6 * d[1]) + r(-.17, .13), droop); } return this;
  }
  /** A bale or a heap: a box with soft edges and a rough skin. */
  bale(L, W, H, s) {
    const h = [L / 2, H / 2, W / 2], soft = .05, put = q => { const a = q.map((v, i) => Math.sign(v) * min(Math.abs(v), h[i] - soft)), n = unit(plus(q, a, -1)), e = soft + (rnd(q[0] * 71.3 + q[1] * 37.7 + q[2] * 53.1 + s) - .5) * .05; return [plus(a, n, e), n]; };
    for (const [i, j, k] of [[0, 1, 2], [2, 1, 0], [0, 2, 1]]) for (const f of [-1, 1]) { const m = max(3, Math.round(h[i] * 9)), n = max(3, Math.round(h[j] * 9)), cut = (a, m, H) => a ? a < m ? ((a - 1) / (m - 2) * 2 - 1) * (H - soft) : H : -H, at = (a, b) => { const q = [0, 0, 0]; q[i] = cut(a, m, h[i]); q[j] = cut(b, n, h[j]); q[k] = f * h[k]; const [p, N] = put(q); return [p, N, q[i] / .62 + s, q[j] / .62 + s * 1.7, j === 1 ? .66 + .36 * b / n : f > 0 ? 1.05 : .4]; }; const near = (k === 2) === (f > 0); for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) near ? this.quad(at(a, b), at(a + 1, b), at(a + 1, b + 1), at(a, b + 1)) : this.quad(at(a, b), at(a, b + 1), at(a + 1, b + 1), at(a + 1, b)); }
    return this;
  }
  mesh(m, cast = true) { const g = new T.BufferGeometry(); for (const [k, a, n] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.t, 2], ['color', this.c, 3]]) g.setAttribute(k, new T.Float32BufferAttribute(a, n)); const q = new T.Mesh(g, m); q.castShadow = cast; q.receiveShadow = true; return q; }
}

/** A thin round stick of one colour. */
function stick(S, A, B, r0, r1, c, n = 4) { c = col(c); const [X, Y] = across(unit(plus(B, A, -1))), at = (i, e) => { const t = i / n * TAU, N = plus(plus([0, 0, 0], X, cos(t)), Y, sin(t)); return [plus(e ? B : A, N, e ? r1 : r0), N]; }; for (let i = 0; i < n; i++) { const q = [at(i, 0), at(i + 1, 0), at(i + 1, 1), at(i, 1)]; for (const j of [0, 1, 2, 0, 2, 3]) S.v(...q[j], c); } }
/** A smooth ball, n round and m high. */
function ball(S, P, R, n, m, c) { c = col(c); const at = (i, j) => { const t = i / n * TAU, e = j / m * PI, N = [sin(e) * sin(t), -cos(e), sin(e) * cos(t)]; return [plus(P, N, R), N]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; for (const k of j ? j < m - 1 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2] : [0, 2, 3]) S.v(...q[k], c); } }
/** A bunch of guelder-rose berries that hangs out of a wreath. */
const berries = (S, P, n = 16) => { for (let i = 0; i < n; i++) { const t = i * 2.4, q = .05 * Math.sqrt((i + .5) / n); ball(S, plus(P, [sin(t) * q, r(-.028, .028), cos(t) * q]), r(.0105, .0145), 5, 3, ['#d3260e', '#e2401c', '#b81a0c'][i % 3]); } };
/** A pigeon that sits or pecks: rings along its back, [forward, up, half its height, half its width], and two folded wings. */
const BIRD = [[-.175, .058, .005, .026], [-.12, .062, .012, .032], [-.075, .072, .032, .042], [-.02, .087, .053, .058], [.03, .098, .056, .06], [.068, .114, .046, .048], [.09, .138, .031, .033], [.105, .16, .026, .025], [.122, .17, .024, .022], [.139, .166, .016, .015], [.147, .16, .006, .006], [.164, .152, .002, .003]], COATS = [['#5b5c61', '#6d6e73', '#26262a', '#43434a'], ['#3a3a3e', '#333338', '#1c1c1f', '#303036'], ['#a39f9a', '#b4b0aa', '#4c4b4d', '#807b78'], ['#64544a', '#7a675b', '#3a2f29', '#54463f']];
function pigeon(S, x, y, z, turn, coat, pecks) {
  const [body, wing, dark, neck] = COATS[coat].map(col), n = 9, C = cos(turn), Q = sin(turn), to = (a, u, f) => [x + a * C + f * Q, y + u, z - a * Q + f * C], way = (a, u, f) => unit([a * C + f * Q, u, f * C - a * Q]), skin = (A, B, m, c) => { for (let k = 0; k < m; k++) for (const [q, j] of [[A, k], [B, k + 1], [A, k + 1], [A, k], [B, k], [B, k + 1]]) S.v(...q[j], c); };
  const ring = i => { let [f, u, h, w] = BIRD[i]; if (pecks && i > 4) { u = .1 - (i - 4) * .02; f += .013 * (i - 4); } return Array.from({ length: n + 1 }, (_, k) => { const t = k / n * TAU, a = sin(t), b = cos(t); return [to(a * w, u + b * h, f), way(a / w, b / h, 0)]; }); };
  for (let i = 0; i + 1 < BIRD.length; i++) skin(ring(i), ring(i + 1), n, i < 2 ? dark : i > 8 ? dark : i > 6 ? body : i > 4 ? neck : body);
  // a wing from the shoulder to beyond the root of the tail: light, with a dark bar and a dark tip
  const W = [[.055, .1, .012, .012], [.03, .1, .034, .02], [-.015, .098, .042, .022], [-.05, .09, .036, .02], [-.066, .087, .032, .019], [-.1, .078, .02, .014], [-.15, .068, .004, .005]]; for (const s of [-1, 1]) { const at = i => { const [f, u, h, w] = W[i]; return Array.from({ length: 7 }, (_, k) => { const t = k / 6 * TAU, a = sin(t), b = cos(t); return [to(s * (.043 - max(0, -.02 - f) * .22) + a * w, u + b * h, f), way(a / w, b / h, 0)]; }); }; for (let i = 0; i + 1 < W.length; i++) skin(at(i + 1), at(i), 6, i === 3 || i > 4 ? dark : wing); }
  for (const s of [-.02, .02]) stick(S, to(s, 0, .012), to(s, .05, .002), .0045, .0055, '#a0493d', 3);
}

export function didukh() {
  dice = 0; const G = new Sheaf(), E = new Sheaf(), H = new Sheaf(), F = new Sheaf(), S = new Shape(), W = new Shape(), base = ht(DIDUKH.x, DIDUKH.z), up = (x, z) => { const s = sin(DIDUKH.a), c = cos(DIDUKH.a); return ht(DIDUKH.x + c * x + s * z, DIDUKH.z - s * x + c * z) - base; }, perch = [];
  // the trunk: bundle over bundle, each comes out of a wreath
  const trunk = [[-.05, .4], [.42, .33], [.92, .285], [1.3, .26], [2.2, .225], [2.72, .195], [3.2, .15], [3.52, .125], [4.16, .08], [4.3, .06]]; for (let i = 0; i + 1 < trunk.length; i++) G.tube([0, trunk[i][0], 0], [0, trunk[i + 1][0], 0], trunk[i][1] * 1.04, trunk[i + 1][1], 14, .7);
  for (const [y, l, n] of [[.14, .5, 76], [.46, .46, 76], [.8, .4, 76]]) E.wreath([0, y, 0], UP, trunk[0][1] - y * .14, l, n, 1.7, 2.7, { droop: .5, cell: () => r() < .3 ? 3 : r() < .5 ? 0 : 1 });
  for (const [y, R, l, n] of [[1.24, .26, .25, 150], [2.2, .22, .23, 110], [2.72, .2, .22, 110], [3.2, .15, .21, 100], [3.5, .125, .2, 90], [4.14, .075, .25, 110]]) { E.wreath([0, y, 0], UP, R, l, n, .7, 2.3); for (let i = 0; i < 3; i++) { const t = r(0, TAU); if (y < 4) berries(S, [sin(t) * (R + l * .74), y + r(0, .1), cos(t) * (R + l * .74)]); } }
  // twelve arms in three tiers: height at the trunk, how steep, how far, turn of the first
  for (const [y0, rise, far, turn] of [[1.36, .57, 1.14, -.24], [1.94, .47, 1.13, -.77], [2.46, .47, 1.04, -.1]]) for (let i = 0; i < 4; i++) {
    const a = turn + i * PI / 2 + r(-.07, .07), e = rise + r(-.05, .05), D = [sin(a) * cos(e), sin(e), cos(a) * cos(e)], l = far / cos(e) * r(.96, 1.05), at = k => plus([0, y0, 0], D, l * k), M = at(.6), P = at(1);
    G.tube(at(.06), M, .16, .108, 10, .5).tube(at(.56), P, .1, .078, 9, .5).tube(P, plus(P, D, .06), .078, 0, 9, .4); E.wreath(M, D, .1, .21, 84, .5, 1.85).wreath(P, D, .05, .22, 108, 0, 2.05, { thick: .1 });
    for (const k of [.36, .84]) for (const o of [-.012, .012]) { const [X, Y] = across(D), R = k < .5 ? .137 : .093, q = at(k + o); for (let j = 0; j < 10; j++) { const p = t => plus(plus(q, X, cos(t) * R), Y, sin(t) * R); stick(S, p(j * TAU / 10), p((j + 1) * TAU / 10), .004, .004, '#7d6b4c', 3); } }
    for (const [q, n] of [[M, 1 + (r() < .4)], [P, r() < .75 ? 1 : 2]]) for (let j = 0; j < n; j++) { const t = a + r(-1.3, 1.3); berries(S, plus(q, unit([sin(t), r(-.1, .75), cos(t)]), .2), 14 + r(0, 8) | 0); }
    perch.push([...plus(P, UP, .15), a], [...plus(M, UP, .17), a + .6]); if ((i + y0 * 10 | 0) % 3) { const q = at(r(.45, .8)), h = r(.2, .34); stick(S, plus(q, UP, -.08), plus(q, UP, -h), .0025, .0025, '#4d4436', 3); ball(S, plus(q, UP, -h - .04), .046, 10, 7, i % 2 ? '#d98a1e' : '#c9781a'); }
  }
  // the star: a wreath of ears with a hole, and eight small sheaves for its rays, flat to the tower
  const O = [0, 4.52, 0]; for (let i = 0; i < 84; i++) { const t = i * TAU / 28 + r(-.1, .1), d = unit([sin(t), cos(t), (i % 2 ? 1 : -1) * r(.05, .9)]); E.card(plus(O, [sin(t), cos(t), 0], .085), d, unit(cross(d, [r(-.3, .3), r(-.3, .3), 1])), r(.13, .17), .085, i % 3 ? 0 : 1, unit(plus(d, [0, .3, i % 2 ? .9 : -.9])), r(.75, 1.05), .1); }
  for (let i = 0; i < 8; i++) { const t = i * PI / 4, d = [sin(t), cos(t), 0], l = i ? .36 : .38; G.tube(O, plus(O, d, l), .027, .021, 7, .8); for (let k = 0; k < 11; k++) { const a = k * 2.4, e = unit(plus(d, [cos(t) * sin(a), -sin(t) * sin(a), cos(a)], .42)); E.card(plus(O, d, l - .06), e, unit(cross(e, [sin(a), .3, cos(a)])), r(.13, .16), .075, k % 2, unit(plus(e, UP, .4)), 1, .05); } }
  // the ring, straw between it and the trunk, dry twigs
  for (const [i, [kind, x, z, turn]] of RING.entries()) { const y = up(x, z), w = c => `hsl(${r(26, 36)},${r(12, 26)}%,${c + r(-7, 7)}%)`, B = new Shape();
    if (kind === 'bale') { const [L, D, T_] = BALE; H.o = [x, y + PALLET + T_ / 2, z, turn]; H.bale(L, D, T_, i * .37); E.o = F.o = H.o; for (let k = 0; k < 44; k++) { const s = r() < .5 ? 1 : -1, top = r() < .55, q = [r(-L / 2, L / 2), top ? T_ / 2 - .02 : r(-T_ / 2, T_ / 2), s * (top ? r(.1, .5) * D : D / 2 - .02)]; E.card(q, unit([r(-1, 1), top ? r(.1, .5) : r(-.6, .3), s * r(.15, .6)]), unit([r(-1, 1), r(-.2, .2), r(-1, 1)]), r(.12, .24), r(.08, .15), 3, unit([0, top ? 1 : .3, s * .6]), top ? 1 : .8); } E.o = [0, 0, 0, 0];
      for (const o of [-.36, 0, .36]) { B.box(1.24, .02, .1, 0, PALLET - .01, o, w(56)); B.box(1.24, .018, .09, 0, .01, o, w(50)); for (const q of [-.56, 0, .56]) B.box(.13, .085, .1, q, .062, o, w(48)); } for (const q of [-.56, 0, .56]) B.box(.13, .018, .82, q, PALLET - .028, 0, w(54)); }
    else { const [L, D, T_] = CRATE; B.box(L - .06, T_ - .1, D - .06, 0, T_ / 2 - .05, 0, '#1f1812'); H.o = [x, y + T_ - .16, z, turn]; H.bale(L - .05, D - .05, .2, i * .37); for (let s = 0; s < 4; s++) for (let k = 0; k < 5; k++) { const o = (k - 2) * .106, a = s * PI / 2; B.box(.088, T_ - r(0, .02), .018, cos(a) * o + sin(a) * (L / 2 - .01), T_ / 2, -sin(a) * o + cos(a) * (L / 2 - .01), w(47), { turn: a }); } E.o = [x, y, z, turn]; for (let k = 0; k < 26; k++) E.card([r(-.2, .2), T_ - .08, r(-.2, .2)], unit([r(-1, 1), r(.2, .8), r(-1, 1)]), unit([r(-1, 1), 0, r(-1, 1)]), r(.16, .28), .14, 3, UP); E.o = [0, 0, 0, 0]; }
    W.add(B, x, y, z, turn); }
  const heap = (i, j) => { const t = j / 22 * TAU, [q, h] = [[.3, .36], [.8, .29], [1.4, .2], [2, .13], [2.4, .03]][i], e = q * (1 + .1 * sin(t * 3 + i)), x = sin(t) * e * 1.08, z = cos(t) * e * .8; return [[x, h * r(.75, 1.2) + up(x, z), z], unit([sin(t) * .25, 1, cos(t) * .25]), x / .62, z / .62, .8]; }; const rows = Array.from({ length: 5 }, (_, i) => Array.from({ length: 22 }, (_, j) => heap(i, j))); H.o = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) for (let j = 0; j < 22; j++) H.quad(rows[i][j], rows[i + 1][j], rows[i + 1][(j + 1) % 22], rows[i][(j + 1) % 22]);
  for (let i = 0; i < 150; i++) { const t = r(0, TAU), q = r(.4, 2.1), x = sin(t) * q * 1.1, z = cos(t) * q * .8; E.card([x, .3 - q * .13, z], unit([r(-1, 1), r(.05, .6), r(-1, 1)]), unit([r(-1, 1), r(-.2, .2), r(-1, 1)]), r(.2, .42), r(.12, .24), 3, UP, .95); }
  for (let i = 0; i < 26; i++) { const t = r(0, TAU), q = r(.7, 1.7); let p = [sin(t) * q * 1.15, .16, cos(t) * q * .8], d = unit([sin(t) * .5 + r(-.7, .7), 1, cos(t) * .3 + r(-.5, .5)]); for (let k = 0; k < 5; k++) { const e = plus(p, d, r(.1, .19)); stick(S, p, e, .007 - k * .001, .006 - k * .001, '#5b4031', 3); p = e; d = unit(plus(d, [r(-.7, .7), r(-.55, .2), r(-.7, .7)])); } }
  // what the wind and the birds have strewn over the paving
  for (let i = 0; i < 210; i++) { const t = r(0, TAU), q = 1 + r() ** 2 * .75, x = sin(t) * 3.05 * q, z = cos(t) * 2.35 * q, a = r(0, TAU), D = [sin(a), 0, cos(a)], l = r(.5, .9); F.o = [0, 0, 0, 0]; F.card([x, up(x, z) + .012 + i * 5e-5, z], D, [cos(a), 0, -sin(a)], l, l * r(.5, .9), 4, UP, r(.8, 1.05), 0); }
  perch.forEach(([x, y, z, a], i) => { if ([0, 3, 4, 8, 9, 13, 14, 16, 17, 20, 21, 22].includes(i)) pigeon(S, x, y, z, a + r(-1.4, 1.4), i % 7 === 0 ? 2 : i % 5 === 0 ? 3 : i % 2, false); }); const lie = PALLET + BALE[2]; for (const [x, z, a, coat, pecks] of [[-1.98, 1.8, 1.2, 2, 0], [-1.62 - .55, 1.95, .4, 3, 1], [1.15, 1.8, 2.2, 1, 1], [2.1, 1.75, -1.2, 0, 0], [.9, -1.85, 2.8, 0, 0], [2.7, .5, .3, 1, 1]]) pigeon(S, x, lie + .01, z, a, coat, !!pecks); pigeon(S, 2.78, CRATE[2], 1.9, -2.2, 0, false);

  // straw scatters the sun: where it looks away from it, it is not black but brown; at night the lit tower shines on it a little
  const a = straw(), b = hay(), stuff = (key, more, cut = false) => { const m = new T.MeshStandardMaterial({ roughness: .95, vertexColors: true, ...more }); m.customProgramCacheKey = () => key; m.onBeforeCompile = s => { share(s); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(uKey*.07*(1.-.6*max(0.,dot(gWn,uSun)))+uN*vec3(.038,.027,.015)*(1.+.6*dot(gWn,vec3(${sin(DIDUKH.a).toFixed(3)},0.,${cos(DIDUKH.a).toFixed(3)}))));`);
    if (cut) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <alphatest_fragment>', '{vec2 e=fwidth(vMapUv)*vec2(1280.,512.);diffuseColor.a*=1.+max(0.,log2(max(e.x,e.y)))*.42;}\n#include <alphatest_fragment>'); }; return m; }, sheet = stuff('ears', { map: cards(), alphaTest: .4, alphaToCoverage: true, side: T.DoubleSide }, true);
  const g = new T.Group(), wood = plain({ roughness: .9 }), fine = S.mesh(plain({ roughness: .7, defines: { STANDARD: '', DRY: '' } }), false); /* no snow lies on a bird */ g.add(G.mesh(stuff('straw', { map: a, bumpMap: a, bumpScale: 2, color: '#f0ece4' })), H.mesh(stuff('straw', { map: b, bumpMap: b, bumpScale: 2, color: '#f0ece4' })), E.mesh(sheet), F.mesh(sheet, false), W.mesh(wood), fine); g.userData.fine = fine;
  g.position.set(DIDUKH.x, base, DIDUKH.z); g.rotation.y = DIDUKH.a; g.name = 'didukh'; return g;
}
