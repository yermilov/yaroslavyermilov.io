// The water tower of 1911, after a phone video of 30.12.2026 and public photographs (looked at, not copied). A stretched octagon: +z is the side with the door, +x the narrow side.
import * as T from 'three';
import { Shape, canvas, plain, texture } from './kit.js';
import { Site, flag, lit, mid } from './site.js';
import { ht } from './world.js';
import { TURN } from './yard.js';

const BRICK = '#97614a', DEEP = '#7b4835', PALE = '#a87054', PINK = '#d8a19b', WHITE = '#eadcd6', IRON = '#2b2a2b', GOLD = '#d7a22e', K = Math.SQRT2 - 1;
/** Half sizes of the plan: X, Z to the four main walls, A, N half the wide and the narrow wall. */
const plan = (X, Z, A) => ({ X, Z, A, N: A + Z - X }), BODY = plan(7.05, 4.1, 4.85), TOP = plan(2.6, 1.7, 1.75);
/** The corners of the plan moved out by d. */
const ring = ({ X, Z, A, N }, d) => { const a = A + K * d, n = N + K * d, x = X + d, z = Z + d; return [[-a, z], [a, z], [x, n], [x, -n], [a, -z], [-a, -z], [-x, -n], [-x, n]]; };
const band = (S, p, y, q, Y, c) => { for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; S.quad([p[i][0], y, p[i][1]], [p[j][0], y, p[j][1]], [q[j][0], Y, q[j][1]], [q[i][0], Y, q[i][1]], c); } };
const loft = (S, P, steps, c) => { for (let i = 0; i + 1 < steps.length; i++) band(S, ring(P, steps[i][0]), steps[i][1], ring(P, steps[i + 1][0]), steps[i + 1][1], c); };
/** The eight walls from the door on: turn, middle, half width, how it is laid out: 2 wide, 1 narrow, 0 slanting. */
const WALLS = Array.from({ length: 8 }, (_, i) => { const { X, Z, A, N } = BODY, a = i * Math.PI / 4, s = Math.sin(a), c = Math.cos(a), r = i % 4 ? X : Z; return { i, a, x: i % 2 ? Math.sign(s) * (A + X) / 2 : s * r, z: i % 2 ? Math.sign(c) * (Z + N) / 2 : c * r, h: i % 2 ? Math.hypot(X - A, Z - N) / 2 : i % 4 ? N : A, kind: i % 2 ? 0 : i % 4 ? 1 : 2 }; });

/** A band of an arch: radii r to R round (x, y), from the plane z back to b. */
function arch(S, x, y, r, R, z, b, c, n = 10, from = 0, to = Math.PI) {
  for (let i = 0; i < n; i++) { const t = from + (to - from) * i / n, u = from + (to - from) * (i + 1) / n, p = (k, s, d) => [x + Math.cos(s) * k, y + Math.sin(s) * k, d]; S.quad(p(r, t, z), p(R, t, z), p(R, u, z), p(r, u, z), c).quad(p(R, t, z), p(R, t, b), p(R, u, b), p(R, u, z), c).quad(p(r, u, z), p(r, u, b), p(r, t, b), p(r, t, z), c); }
}
/** The wall over an arch: from x - w to x + w and from the springing y up to Y, with the round opening r cut out of it, its edge going back to b. */
function over(S, x, y, w, Y, r, z, b, c, n = 8) {
  for (let i = 0; i < n; i++) { const p = k => { const t = Math.PI * k / n; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; }, [a, e] = p(i), [d, f] = p(i + 1); S.quad([d, f, z], [a, e, z], [a, Y, z], [d, Y, z], c).quad([a, e, z], [d, f, z], [d, f, b], [a, e, b], c); }
  if (w > r) for (const s of [-1, 1]) S.quad([x + (s < 0 ? -w : r), y, z], [x + (s < 0 ? -r : w), y, z], [x + (s < 0 ? -r : w), Y, z], [x + (s < 0 ? -w : r), Y, z], c);
}
/** A row of small arches on little brackets, as wide as the wall. */
const arcade = (S, h, y, Y, pitch, z, b, c, n) => { const k = Math.max(2, Math.round(h * 2 / pitch)), w = h / k; for (let i = 0; i < k; i++) { const x = -h + w * (2 * i + 1); over(S, x, y, w, Y, w * .74, z, b, c, n); } for (let i = 0; i <= k; i++) S.box(w * .5, .22, z - b, -h + w * 2 * i, y - .11, (z + b) / 2, c); };
const disc = (S, x, y, r, z, c, n = 20) => { for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, u = (i + 1) / n * 2 * Math.PI; S.tri([x, y, z], [x + Math.cos(t) * r, y + Math.sin(t) * r, z], [x + Math.cos(u) * r, y + Math.sin(u) * r, z], c); } };

/** Brick above, blocks of plaster below, rough stone at the foot: drawn by the place on the wall, and gone where a joint is thinner than a pixel. */
const masonry = () => {
  const m = lit(plain({ roughness: .92, side: T.DoubleSide }), .62, 'vec3(1.,.62,.30)', 17.6, .15), was = m.onBeforeCompile;
  m.onBeforeCompile = s => { was(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vAt;float hT(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`).replace('#include <color_fragment>', `#include <color_fragment>
if(abs(vNn.y)<.5){vec2 t=normalize(vec2(vNn.z,-vNn.x)+1e-5);float low=1.-step(4.42,vAt.y),foot=1.-step(.78,vAt.y);vec2 size=mix(vec2(.27,.078),mix(vec2(.98,.445),vec2(.62,.40),foot),low),p=vec2(dot(vAt.xz,t)+20.,vAt.y-.78*low)/size;float row=floor(p.y);p.x+=.5*mod(row,2.)+foot*.35*hT(vec2(row,3.));vec2 c=vec2(floor(p.x),row),f=fract(p),e=min(f,1.-f)*size,w=fwidth(p)*size;
float wide=mix(.006,mix(.013,.03,foot),low),far=smoothstep(.6,.2,max(w.x/size.x,w.y/size.y)),line=1.-smoothstep(wide,wide+max(w.y,.004),min(e.x,e.y));
float pick=hT(c);diffuseColor.rgb*=1.+(pick-.5)*mix(.5,mix(.07,.7,foot),low)*far;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.27,.19),(1.-low)*far*.55*step(.90,hT(c+7.)));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.20,.155,.13),diffuseColor.rgb*.55,low),line*far*mix(.75,1.,low));
diffuseColor.rgb*=.93+.12*hT(floor(vAt.xy*.6+vAt.z))*(1.-low);}`); };
  m.customProgramCacheKey = () => 'tower masonry'; return m;
};

/** One wall in its own frame: x along it, y up, z = 0 in the plane of the plan. */
function side(W, S, B) {
  const F = new Shape(), Q = new Shape(), { a, h, kind } = W, bays = kind === 2 ? [-2.72, 0, 2.72] : [0], at = (f, x, y, z, ...o) => f(W.x + Math.cos(a) * x + Math.sin(a) * z, y, W.z - Math.sin(a) * x + Math.cos(a) * z, ...o), win = (x, y, z, w, H, o) => at((X, Y, Z) => S.win(X, Y, Z, w, H, { turn: a, frame: '#9b9a94', f: .06, deep: .05, ...o }), x, y, z);
  // the flat piers of the shaft: at the corners and between the windows, each with a stepped bracket, a white strip and a small column over it
  const e = h - .5 * K, pw = kind === 2 ? .86 : .5, piers = [-e + pw / 2, ...(kind === 2 ? [-1.36, 1.36] : []), e - pw / 2];
  piers.forEach((x, k) => { const w = kind === 2 && k % 3 ? .72 : pw; F.box(w, 8.4, .2, x, 8.7, -.58, BRICK);
    for (let j = 0; j < 4; j++) F.box(w * (.42 + .2 * j), .26, .2 + .07 * j, x, 12.62 + .26 * j, -.52 + .035 * j, j % 2 ? BRICK : DEEP);
    Q.box(w + .22, .1, .46, x, 13.68, -.36, WHITE); F.box(w + .12, .3, .4, x, 13.88, -.38, DEEP); Q.box(w + .3, .09, .5, x, 14.07, -.34, WHITE);
    F.box(w * .62, .2, .34, x, 14.2, -.36, DEEP).lathe([[.17, 14.3], [.15, 14.42], [.15, 15.86], [.22, 16]], 8, x, 0, -.3, PALE).box(w * .7, .2, .36, x, 16.06, -.34, DEEP);
    if (kind !== 2 || k % 3) { Q.box(.06, .78, .05, x, 12.85, -.16, IRON); for (const s of [-1, 1]) Q.quad([x - .1, 12.85 + s * .33, -.13], [x + .1, 12.85 + s * .33, -.13], [x + .03, 12.85 + s * .1, -.13], [x - .03, 12.85 + s * .1, -.13], IRON); } });
  // the shaft: two rows of windows, only in the main walls, and the third under the big arches
  if (kind) for (const x of bays) for (const [y, H] of [[5.3, 1.9], [9.05, 2]]) { win(x, y, -.62, .78, H); F.box(1.2, .24, .16, x, y + H + .2, -.6, PALE).box(1.12, .13, .3, x, y - .16, -.56, DEEP); }
  const r = kind === 2 ? .98 : kind ? 1.02 : .8, w = kind === 2 ? 1.36 : h - .42 * K;
  for (const x of bays) { over(F, x, 15.05, w, 16.75, r, -.42, -.7, BRICK, 10); for (const s of [-1, 1]) F.box(w - r, 1.1, .24, x + s * (w + r) / 2, 14.5, -.54, BRICK); arch(F, x, 15.05, r - .02, r + .26, -.34, -.45, PALE); if (kind) { win(x, 13.35, -.6, .74, 1.45, { arch: true }); F.box(1.05, .13, .26, x, 13.2, -.56, DEEP); arch(F, x, 14.8, .44, .62, -.55, -.68, PALE, 8); } }
  if (kind === 2) for (const s of [-1, 1]) F.box(h - 4.08, 2.8, .24, s * (h + 3.9) / 2, 15.35, -.54, BRICK);
  arcade(F, h - .3 * K, 16.95, 17.32, .62, -.16, -.5, BRICK, 5);
  // the upper storey: round windows under arched mouldings, blind arches on the slanting walls
  for (const x of bays) { const R = kind ? 1.05 : .72, y = kind ? 18.72 : 18.7; arch(F, x, y, R - .25, R, .12, -.26, PALE, 12); arch(F, x, y, R, R + .08, .2, -.26, DEEP, 12); for (const s of [-1, 1]) F.lathe([[.15, 17.68], [.11, 17.82], [.11, y - .2], [.16, y]], 8, x + s * (R - .12), 0, -.06, PALE);
    if (kind) { disc(Q, x, y, .62, -.21, '#cfc9bf'); const G = new Shape(); disc(G, x, y, .53, -.19, '#5a666f'); S.g.add(G, W.x, 0, W.z, a); arch(F, x, y, .62, .78, -.12, -.26, DEEP, 20, 0, 2 * Math.PI); } else over(F, x, y, .5, y + .5, .46, -.2, -.3, DEEP, 8); }
  F.box(h * 2 - .15, .14, .12, 0, 22.42, -.2, DEEP); if (kind === 2) for (const x of [-2.8, 2.8]) { win(x, 22.05, -.2, .56, 1.05, { arch: true }); arch(F, x, 23.08, .36, .54, -.1, -.26, PALE, 8); F.box(.86, .12, .24, x, 21.92, -.16, DEEP); }
  arcade(F, h - .2 * K, 24.95, 25.6, .98, -.04, -.26, BRICK, 7);
  // the clock: a red dial in a gilded ring with teeth
  if (kind) { arch(Q, 0, 22.9, .98, 1.24, .22, -.25, GOLD, 32, 0, 2 * Math.PI); for (let k = 0; k < 12; k++) { const t = k * Math.PI / 6 + Math.PI / 12, u = .16 / 1.3; const p = (R, s) => [Math.sin(t + s) * R, 22.9 + Math.cos(t + s) * R]; const [c, d, f, g] = [p(1.22, -u), p(1.22, u), p(1.42, u * .55), p(1.42, -u * .55)]; Q.quad([...c, .2], [...g, .2], [...f, .2], [...d, .2], GOLD).quad([...g, .2], [...g, -.2], [...f, -.2], [...f, .2], GOLD); } }
  // the base: deep slots of windows in pale surrounds, the door
  const slots = kind === 2 ? W.i ? [-2.62, 0, 2.62] : [-2.62, 2.62] : kind ? [0] : [];
  for (const x of slots) { const y = 1, H = 2, z = .13; Q.box(1.12, .42, .3, x, y + H + .21, z - .06, WHITE).box(.18, H, .28, x - .47, y + H / 2, z - .06, PINK).box(.18, H, .28, x + .47, y + H / 2, z - .06, PINK).box(1.1, .12, .34, x, y - .06, z, WHITE); at((X, Y, Z) => S.win(X, Y, Z, .7, H, { turn: a, frame: '#4a4645', glass: '#22262b', f: .04, deep: .03 }), x, y, z + .02); }
  if (!W.i) { const z = .5; Q.box(3.5, .9, .62, 0, 3.95, z - .31, PINK); for (const s of [-1, 1]) { Q.box(.62, 3.6, .56, s * 1.44, 1.75, z - .3, PINK).lathe([[.17, .5], [.12, .65], [.12, 2.05], [.18, 2.2]], 8, s * 1.06, 0, z - .02, PINK).box(.4, .2, .3, s * 1.08, 2.3, z - .06, WHITE);
      Q.box(.05, .34, .28, s * 1.5, 3.16, z + .1, IRON).box(.24, .06, .24, s * 1.5, 3.3, z + .24, IRON).box(.05, .16, .05, s * 1.5, 2.78, z + .24, IRON); S.g.box(.17, .34, .17, W.x + s * 1.5, 3.08, W.z + z + .24, '#d9a85a', { top: [1.35, 1.35] }); }
    over(Q, 0, 2.4, 1.14, 3.52, .9, z - .02, z - .5, PINK, 10); arch(Q, 0, 2.4, .9, 1.24, z + .08, z - .3, WHITE, 14); Q.box(.24, .42, .3, 0, 3.52, z + .02, WHITE);
    Q.box(3.8, .16, .86, 0, 4.4, z - .3, WHITE).box(4, .1, .96, 0, 4.52, z - .28, WHITE); for (const s of [1, -1]) Q.quad([-1.95, 4.57, z + .12], [1.95, 4.57, z + .12], [0, 5.16, z + .12], [0, 5.16, z + .12], PINK).quad([s * 2.05, 4.57, z + .2], [s * 2.05, 4.57, -.5], [0, 5.24, -.5], [0, 5.24, z + .2], IRON).quad([s * 2.05, 4.52, z + .2], [s * 2.05, 4.64, z + .2], [0, 5.26, z + .2], [0, 5.12, z + .2], WHITE);
    Q.box(1.78, 2.3, .1, 0, 1.25, .1, '#3a191e'); arch(Q, 0, 2.4, 0, .9, .14, .1, '#33201f', 10); for (const t of [.25, .5, .75]) Q.box(.05, .82, .05, Math.cos(t * Math.PI) * .42, 2.4 + Math.sin(t * Math.PI) * .42, .17, '#7a5a50', { tilt: 0 }); for (const x of [-.44, .44]) for (const [y, H] of [[.72, .8], [1.72, .8]]) Q.box(.58, H, .05, x, y, .16, '#4a2228'); Q.box(.04, 2.3, .05, 0, 1.25, .17, '#2c1216').box(2.1, .3, 1, 0, 0, z, '#77746f'); }
  B.add(F, W.x, 0, W.z, a); S.w.add(Q, W.x, 0, W.z, a);
}

export function tower(m) {
  const S = new Site(lit(plain({ roughness: .86, side: T.DoubleSide }), .5, 'vec3(1.,.72,.42)', 17.6, .15)), B = new Shape(), w = S.w, [x, z] = mid(m);
  loft(B, BODY, [[.3, -2], [.3, .72], [.2, .78]], '#625f5c'); loft(B, BODY, [[.2, .78], [-.04, 3.9]], PINK); loft(w, BODY, [[-.04, 3.86], [.06, 3.98], [.06, 4.1], [.2, 4.24], [.2, 4.38], [.12, 4.4]], WHITE); loft(w, BODY, [[.26, 4.38], [.26, 4.43], [-.7, 4.66]], '#35343a');
  loft(B, BODY, [[-.68, 4.5], [-.68, 16.8]], BRICK); loft(B, BODY, [[-.42, 16.7], [-.3, 16.74], [-.5, 16.75], [-.5, 17.3], [-.12, 17.32], [-.02, 17.42]], BRICK); loft(w, BODY, [[-.02, 17.42], [.1, 17.5], [.1, 17.58], [-.25, 17.72]], '#4a3a36');
  loft(B, BODY, [[-.26, 17.6], [-.26, 25.6], [0, 25.62], [0, 25.8], [.12, 25.95], [.12, 26.15], [.24, 26.32], [.24, 26.46]], BRICK); loft(w, BODY, [[.3, 26.46], [.3, 26.54], [-.2, 26.62]], '#39423f');
  { const p = ring(BODY, -.2), q = ring(TOP, 0), n = 6, at = t => p.map((a, i) => [0, 1].map(k => a[k] + (q[i][k] - a[k]) * t)), y = t => 26.6 + 3.3 * Math.sin(t * Math.PI / 2) ** .85; for (let i = 0; i < n; i++) band(w, at(i / n), y(i / n), at((i + 1) / n), y((i + 1) / n), i % 2 ? '#5d6f6c' : '#64766f'); }
  for (const W of WALLS) side(W, S, B);
  // small dormers at the foot of the lantern, three in one front on the wide sides
  for (const W of WALLS) if (W.kind) { const F = new Shape(), n = W.kind === 2 ? 3 : 1, a = W.a, z0 = W.kind === 2 ? 3.45 : 5.7, back = W.kind === 2 ? 1.5 : 2.8; for (let k = 0; k < n; k++) { const X = (k - (n - 1) / 2) * 1.12; arch(F, X, 28.35, .3, .56, 0, -back, BRICK, 10); for (const s of [-1, 1]) F.box(.26, 2, back, X + s * .43, 27.35, -back / 2, BRICK); F.box(.6, .7, .2, X, 27.15, -.12, BRICK); arch(F, X, 28.35, .54, .64, .07, -back, DEEP, 10); S.win(Math.sin(a) * (z0 - .12) + Math.cos(a) * X, 27.5, Math.cos(a) * (z0 - .12) - Math.sin(a) * X, .5, .82, { turn: a, arch: true, frame: '#b9b6ae', f: .05, deep: .04 }); } B.add(F, Math.sin(a) * z0, 0, Math.cos(a) * z0, a); }
  // the lantern: open on four sides between white columns
  loft(B, TOP, [[.12, 28], [.12, 30.9], [.24, 31.02], [.24, 31.2], [0, 31.3], [0, 35], [.16, 35.15], [.16, 35.4], [.34, 35.6], [.34, 35.9]], BRICK); loft(w, TOP, [[.42, 35.9], [.42, 36], [-.5, 36.5], [-1.2, 36.75]], '#5d6f6c');
  for (let i = 0; i < 8; i += 2) { const a = i * Math.PI / 4, r = i % 4 ? TOP.X : TOP.Z, F = new Shape(), W = new Shape(), G = new Shape(); G.box(.72, 2.75, .05, 0, 33.1, .03, '#1d2126'); S.g.add(G, Math.sin(a) * r, 0, Math.cos(a) * r, a); W.box(.06, 2.7, .06, 0, 33.1, .07, '#b9b6ae').box(.72, .06, .06, 0, 33.5, .07, '#b9b6ae'); for (const s of [-1, 1]) W.lathe([[.24, 31.3], [.2, 31.45], [.18, 34.3], [.26, 34.5]], 10, s * .56, 0, .1, '#dcd8cf'); F.box(1.7, .3, .34, 0, 34.68, .12, DEEP); w.add(W, Math.sin(a) * r, 0, Math.cos(a) * r, a); B.add(F, Math.sin(a) * r, 0, Math.cos(a) * r, a); }
  B.box(1.5, .9, 1, 0, 37, 0, BRICK); for (const s of [0, 1]) { const F = new Shape(); arch(F, 0, 37.3, .28, .62, .56, -.5, BRICK, 14, 0, 2 * Math.PI); disc(F, 0, 37.3, .3, .4, '#2a2625'); B.add(F, 0, 0, 0, s * Math.PI); } w.lathe([[.07, 37.8], [.05, 43]], 8, 0, 0, 0, '#4b4c4e').lathe([[0, 42.95], [.12, 43.05], [0, 43.2]], 8, 0, 0, 0, GOLD);
  const g = S.put(x, m.g, z, TURN); g.add(B.mesh(masonry()));
  const [c, k] = canvas(256), face = texture(c), draw = d => { k.fillStyle = '#b5432f'; k.beginPath(); k.arc(128, 128, 127, 0, 7); k.fill(); k.strokeStyle = k.fillStyle = '#f0c766'; k.lineWidth = 4; k.beginPath(); k.arc(128, 128, 118, 0, 7); k.stroke(); k.font = '600 34px Georgia,serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const t = i * Math.PI / 6; k.fillText(i, 128 + Math.sin(t) * 92, 130 - Math.cos(t) * 92); } for (const [t, l, w] of [[d % 720 / 360, 52, 11], [d % 60 / 30, 80, 7]]) { k.save(); k.translate(128, 128); k.rotate(t * Math.PI); k.beginPath(); k.moveTo(-w / 2, 16); k.lineTo(w / 2, 16); k.lineTo(w * .3, -l); k.lineTo(-w * .3, -l); k.fill(); k.restore(); } face.needsUpdate = true; }; draw(0);
  const M = new T.MeshStandardMaterial({ map: face, emissiveMap: face, emissive: '#fff', emissiveIntensity: .25, roughness: .5 }); for (const W of WALLS) if (W.kind) { const q = new T.Mesh(new T.CircleGeometry(1, 32), M); q.position.set(W.x + Math.sin(W.a) * .08, 22.9, W.z + Math.cos(W.a) * .08); q.rotation.y = W.a; g.add(q); }
  // the iron lids in the paving before the door
  const L = new Shape(); for (const [u, v] of [[14.5, 13.2], [19.5, 19.5]]) { const s = Math.sin(TURN), q = Math.cos(TURN), X = u * q + v * s, Z = v * q - u * s, y = ht(x + X, z + Z) - m.g + .02, at = (r, t) => [X + Math.sin(t) * r, y, Z + Math.cos(t) * r]; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, b = a + Math.PI / 12; L.quad(at(.34, a), at(.34, b), at(.44, b), at(.44, a), '#565b5e').tri(at(0, 0), at(.34, a), at(.34, (a + b) / 2), '#4c5053').tri(at(0, 0), at(.34, (a + b) / 2), at(.34, b), '#232628'); } }
  const lids = L.mesh(plain({ roughness: .5, metalness: .4, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), false); lids.rotation.y = -TURN; g.add(lids);
  let last = 0; g.userData.set = h => { const d = Math.floor(h * 60 + 1e-6); if (d !== last) draw(last = d); }; // the hands show the hour of the game
  g.add(flag(0, 42.2, 0, -.9)); return g;
}
