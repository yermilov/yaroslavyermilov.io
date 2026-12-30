// A box for used clothes: a blue steel body on four legs under a small roof, an open mouth with a drum in it, a handle, and what is written on it.
// Local frame: +z is its front, y from the ground. The words on the front are those of the real boxes; the four pictures are our own drawings, and the name and mark of the network are left out.
import * as T from 'three';
import { Shape, canvas, plain, texture } from './kit.js';
import { BOX } from './boxes.js';

const { w: W, d: D, h: H, leg: L, roof: R } = BOX, X = W / 2, Z = D / 2, TOP = L + H, BLUE = '#1d4b82', DARK = '#142f55', EDGE = '#28598f', ROOF = '#3a6ba2', S = 1024;
/** Heights on the front, from below: the door, the pictures, the band with the words, the sill, the mouth. */
const Y = { door: .84, pics: 1.09, band: 1.34, sill: 1.40, mouth: TOP - .05 }, DEEP = .34;
/** The sheet: [x, y, width, height] of each piece on it. */
const PIECE = { band: [0, 0, 1024, 250], label: [0, 256, 1024, 180], pics: [0, 442, 1024, 262], side: [0, 710, 512, 314], row: [512, 710, 512, 131] };

/** A dress, trousers, a shoe and a shirt, each in a square of 100. */
const DRAW = [
  g => { g.fillStyle = '#ee6f86'; g.beginPath(); for (const [x, y] of [[36, 14], [42, 14], [50, 25], [58, 14], [64, 14], [63, 44], [78, 84], [22, 84], [37, 44]]) g.lineTo(x, y); g.fill(); g.fillStyle = '#c94f68'; g.fillRect(37, 43, 26, 5); },
  g => { g.fillStyle = '#7a5138'; g.beginPath(); for (const [x, y] of [[32, 14], [68, 14], [72, 86], [55, 86], [50, 36], [45, 86], [28, 86]]) g.lineTo(x, y); g.fill(); g.fillStyle = '#573722'; g.fillRect(32, 14, 36, 6); },
  g => { g.fillStyle = '#6cbb45'; g.beginPath(); g.moveTo(18, 34); g.quadraticCurveTo(34, 40, 44, 56); g.quadraticCurveTo(60, 66, 84, 68); g.lineTo(84, 76); g.lineTo(50, 76); g.quadraticCurveTo(34, 66, 27, 54); g.lineTo(25, 80); g.lineTo(20, 80); g.fill(); },
  g => { g.fillStyle = '#f0a63c'; g.beginPath(); for (const [x, y] of [[36, 16], [50, 24], [64, 16], [86, 32], [77, 48], [68, 42], [68, 86], [32, 86], [32, 42], [23, 48], [14, 32]]) g.lineTo(x, y); g.fill(); g.strokeStyle = '#a96b16'; g.lineWidth = 2; g.beginPath(); g.moveTo(50, 24); g.lineTo(50, 86); g.stroke(); },
];
function sheet() {
  const [c, g] = canvas(S), word = (s, x, y, px, color, wide) => { g.fillStyle = color; g.font = `700 ${px}px "Arial Narrow",Arial,sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; const k = wide / g.measureText(s).width; g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(s, 0, 0); g.restore(); };
  g.fillStyle = '#f3f4f3'; g.fillRect(0, 0, S, S);
  word('ЗАЛИШТЕ РЕЧІ', 40, 130, 150, '#23265e', 610); word('ТУТ', 690, 130, 190, '#d3243f', 294);
  word('ПОКЛАДІТЬ СВОЇ РЕЧІ СЮДИ', 60, 310, 66, '#23242c', 900); word('ТА ПІДНІМІТЬ РУЧКУ ДОГОРИ', 60, 390, 66, '#23242c', 900);
  for (const [x, y, w, h] of [PIECE.pics, PIECE.row]) DRAW.forEach((draw, i) => { const q = w / 4, e = h * .05; g.fillStyle = '#3f86c8'; g.beginPath(); g.roundRect(x + i * q + e, y + e, q - 2 * e, h - 2 * e, h * .08); g.fill(); g.save(); g.translate(x + (i + .5) * q - h * .44, y + h * .06); g.scale(h * .0088, h * .0088); draw(g); g.restore(); });
  word('ОДЯГ', 60, 770, 78, '#23265e', 210); word('ВЗУТТЯ', 60, 862, 78, '#23265e', 300); word('ТЕКСТИЛЬ', 60, 954, 78, '#23265e', 390);
  return texture(c);
}

function body() {
  const s = new Shape(), t = .035; for (const x of [-1, 1]) for (const z of [-1, 1]) s.box(.06, L + .3, .06, x * (X - .07), (L - .3) / 2, z * (Z - .07), BLUE).box(.13, .02, .13, x * (X - .07), .012, z * (Z - .07), EDGE);
  // up to the sill it is solid; above, two sides, a back and the slanting floor of the mouth
  s.box(W, Y.sill - L, D, 0, (L + Y.sill) / 2, 0, BLUE); for (const x of [-1, 1]) s.box(t, TOP - Y.sill, D, x * (X - t / 2), (TOP + Y.sill) / 2, 0, BLUE); s.box(W, TOP - Y.sill, t, 0, (TOP + Y.sill) / 2, -Z + t / 2, BLUE);
  s.box(W - 2 * t, TOP - Y.sill, t, 0, (TOP + Y.sill) / 2, Z - DEEP, DARK).box(W, .05, .05, 0, TOP - .025, Z - .025, EDGE).box(.022, TOP - Y.sill - .05, DEEP - .06, 0, (TOP + Y.sill) / 2 - .02, Z - DEEP / 2, EDGE);
  { const a = [Y.sill + .01, Z - .06], b = [Y.sill + .15, Z - DEEP + .01]; s.quad([-X + t, a[0], a[1]], [X - t, a[0], a[1]], [X - t, b[0], b[1]], [-X + t, b[0], b[1]], DARK); }
  // the roof: a ridge along the front, a lip over the mouth
  const E = .035, f = Z + .05, r = TOP + R, e = X + E, k = -.06; s.quad([-e, TOP, f], [e, TOP, f], [e, r, k], [-e, r, k], ROOF).quad([e, TOP, -Z - E], [-e, TOP, -Z - E], [-e, r, k], [e, r, k], ROOF).tri([e, TOP, f], [e, TOP, -Z - E], [e, r, k], BLUE).tri([-e, TOP, -Z - E], [-e, TOP, f], [-e, r, k], BLUE).quad([-e, TOP, -Z - E], [e, TOP, -Z - E], [e, TOP, f], [-e, TOP, f], DARK).box(2 * e, .035, .02, 0, TOP - .012, f, EDGE);
  // rims, the door with its two locks, and the handle over the words
  s.box(W + .01, .03, .03, 0, Y.sill, Z + .012, EDGE).box(W, .022, .03, 0, Y.pics + .012, Z + .01, EDGE).box(W - .06, Y.door - L - .06, .018, .01, (L + Y.door) / 2, Z + .006, BLUE).box(W - .06, .012, .02, .01, Y.door - .02, Z + .008, DARK).box(.012, Y.door - L - .06, .02, -X + .045, (L + Y.door) / 2, Z + .008, DARK);
  for (const [y, h] of [[.74, .075], [.5, .045]]) s.box(.2, h, .07, -X + .06, y, Z + .03, EDGE); for (const x of [-.1, .13]) s.box(.045, .53, .016, x, 1.155, Z + .05, BLUE).box(.045, .016, .06, x, 1.415, Z + .03, BLUE); s.box(.21, .045, .014, .015, 1.235, Z + .052, BLUE).box(.42, .03, .035, .015, .9, Z + .062, EDGE);
  return s.geometry();
}
function written() {
  const p = [], n = [], t = [], put = (k, a, b, c, d) => { const [x, y, w, h] = PIECE[k], u = [(x + 1) / S, (x + w - 1) / S], v = [1 - (y + h - 1) / S, 1 - (y + 1) / S], A = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], B = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], N = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]], l = Math.hypot(...N); for (const [q, i, j] of [[a, 0, 0], [b, 1, 0], [c, 1, 1], [a, 0, 0], [c, 1, 1], [d, 0, 1]]) { p.push(...q); n.push(N[0] / l, N[1] / l, N[2] / l); t.push(u[i], v[j]); } };
  const front = (k, y0, y1, z = Z + .006, e = .045) => put(k, [-X + e, y0, z], [X - e, y0, z], [X - e, y1, z], [-X + e, y1, z]); front('band', Y.pics + .025, Y.band); front('pics', Y.door, Y.pics);
  { const a = [Y.sill + .03, Z - .085], b = [Y.sill + .15, Z - DEEP + .035]; put('label', [-X + .09, a[0], a[1]], [X - .09, a[0], a[1]], [X - .09, b[0], b[1]], [-X + .09, b[0], b[1]]); }
  for (const s of [-1, 1]) { const x = s * (X + .004), z = Z - .02; put('side', [x, 1.2, s * z], [x, 1.2, -s * z], [x, TOP - .03, -s * z], [x, TOP - .03, s * z]); put('row', [x, .84, s * z], [x, .84, -s * z], [x, 1.07, -s * z], [x, 1.07, s * z]); }
  const g = new T.BufferGeometry(); for (const [k, a, m] of [['position', p, 3], ['normal', n, 3], ['uv', t, 2]]) g.setAttribute(k, new T.Float32BufferAttribute(a, m)); return g;
}
const dry = m => { m.defines.DRY = ''; return m; }; // under the roof: no snow lies on the words in the mouth
let M; /** The body and what is written on it, as [geometry, material] each. Made once and kept. */
export const clothesBox = () => M ||= [[body(), plain({ roughness: .5, metalness: .15, side: T.DoubleSide })], [written(), dry(new T.MeshStandardMaterial({ map: sheet(), roughness: .6 }))]];
