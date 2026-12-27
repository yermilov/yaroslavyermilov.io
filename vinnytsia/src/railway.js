// The railway in the east of the city: ballast, sleepers and rails of the main lines and of the station. It lies on the ground and on its own bridge; the main lines are as high as the trains run (world.js, bed), side tracks cross streets on the level.
import * as T from 'three';
import { B, along, bed, deck, ht, project, roadAt, span } from './world.js';
import { Shape, plain, share } from './kit.js';
import { beam } from './site.js';
import { TEX } from './tex.js';

const STEP = 5, { max, hypot, floor } = Math;
let runs = null;
/** Every line in steps of five metres, dealt out to the squares: key -> [[{ x, z, a }, …], …]. A step belongs to the square its middle is in. */
const deal = () => { const out = new Map(); for (const l of B.railway || []) { const q = []; let left = 0; for (let i = 0; i + 3 < l.length; i += 2) { const X = l[i + 2] - l[i], Z = l[i + 3] - l[i + 1], d = hypot(X, Z); for (; left < d; left += STEP) q.push({ x: l[i] + X * left / d, z: l[i + 1] + Z * left / d }); left -= d; } q.push({ x: l.at(-2), z: l.at(-1) });
  q.forEach((p, i) => { const a = q[max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)]; p.a = Math.atan2(b.x - a.x, b.z - a.z); p.s = i * STEP; }); let key = null, run = null; for (let i = 0; i + 1 < q.length; i++) { const k = `${floor((q[i].x + q[i + 1].x) / 2 / B.tile)}_${floor((q[i].z + q[i + 1].z) / 2 / B.tile)}`; if (k !== key) { key = k; run = [q[i]]; if (!out.has(k)) out.set(k, []); out.get(k).push(run); } run.push(q[i + 1]); } } return out; };

let M; const material = () => M ||= (() => { const m = new T.MeshStandardMaterial({ roughness: .9 }); m.onBeforeCompile = s => { share(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 w;varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=w;');
  s.fragmentShader = s.fragmentShader.replace('#include <fog_pars_fragment>', `#include <fog_pars_fragment>\nvarying vec3 vW;float gRough=.95;${TEX}`).replace('#include <color_fragment>', `#include <color_fragment>
{float u=abs(vW.x),D=length(cameraPosition-vWp);vec3 c;if(vW.z>1.5){c=vec3(.50,.50,.49);gRough=.24;}else if(vW.z>.5){c=vec3(.085,.055,.038)*(.8+.4*n2(vWp.xz*3.));gRough=.8;}
else{vec3 g=tone(vWp.xz*.9,8.);c=vec3(.15,.135,.12)*g*(.75+.5*n2(vWp.xz*7.))*(.8+.4*n2(vWp.xz*.6));c*=mix(1.,.72,smoothstep(1.,.3,abs(u-.76)));float f=fract(vW.y/.6),e=fwidth(vW.y)/.6,k=(smoothstep(.0,.03+e,f)-smoothstep(.40,.43+e,f))*smoothstep(1.33,1.30,u);
k=mix(k,.40*step(u,1.3),smoothstep(.25,.9,e));vec3 b=vec3(.25,.235,.21)*(.75+.5*h12(vec2(floor(vW.y/.6),3.)))*(.85+.3*n2(vWp.xz*21.));c=mix(c*(1.-.35*smoothstep(1.45,1.2,u)*(1.-k)),b,k);}
diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vW.z>1.5?.85:0.;'); }; m.customProgramCacheKey = () => 'railway'; return m; })();

/** The tracks of one square, and the masts of the wire over them; null where there are none. */
export function railwayOf(key) { const g = new T.Group(), t = tracks(key), m = masts(key); if (t) g.add(t); if (m) g.add(m); return t || m ? g : null; }
function tracks(key) {
  runs ||= deal(); const l = runs.get(key); if (!l) return null; const P = [], N = [], W = [], quad = (a, b, n0, n1, wa, wb) => { for (const [p, n, w] of [[a[0], n0, wa[0]], [b[1], n1, wb[1]], [a[1], n1, wa[1]], [a[0], n0, wa[0]], [b[0], n0, wb[0]], [b[1], n1, wb[1]]]) { P.push(...p); N.push(...n); W.push(...w); } };
  for (const run of l) { const cut = run.map(p => { const c = Math.cos(p.a), s = Math.sin(p.a), at = o => [p.x + c * o, p.z - s * o], h = o => ht(...at(o)), up = span(p.x, p.z), base = bed(p.x, p.z), main = up || base !== ht(p.x, p.z), road = !main && !deck(p.x, p.z) && roadAt(p.x, p.z).gap < 1.2, y = road ? h(0) - .14 : main ? base + .05 : max(h(0), h(-1.4), h(1.4)) + .05, r = road ? h(0) + .015 : y + .15; return { at: (o, k) => { const [x, z] = at(o); return [x, k, z]; }, y, r, low: o => up ? base - .3 : h(o) - (road ? .3 : .08), n: (o, k) => [c * o, k, -s * o], s: p.s }; });
    for (let i = 0; i + 1 < cut.length; i++) { const a = cut[i], b = cut[i + 1], strip = (o0, f0, o1, f1, n0, n1, kind) => quad([a.at(o0, f0(a)), a.at(o1, f1(a))], [b.at(o0, f0(b)), b.at(o1, f1(b))], a.n(...n0), a.n(...n1), [[o0, a.s, kind], [o1, a.s, kind]], [[o0, b.s, kind], [o1, b.s, kind]]), top = q => q.y, up = [0, 1];
      strip(-2.5, q => q.low(-2.5), -1.6, top, [-.5, .86], [-.2, .98], 0); strip(-1.6, top, 1.6, top, up, up, 0); strip(1.6, top, 2.5, q => q.low(2.5), [.2, .98], [.5, .86], 0);
      for (const o of [-.76, .76]) { const r = q => q.r, foot = q => q.y - .01; strip(o - .037, foot, o - .037, r, [-1, 0], [-1, 0], 1); strip(o - .037, r, o + .037, r, up, up, 2); strip(o + .037, r, o + .037, foot, [1, 0], [1, 0], 1); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('w', new T.Float32BufferAttribute(W, 3)); const m = new T.Mesh(g, material()); m.receiveShadow = true; m.name = 'railway'; return m;
}
// --- the wire: concrete masts with an arm each where there are two tracks, a red lattice from mast to mast where there are more
const HIGH = 5.95, KEEP = 1.55, at = (m, o, y, f = 0) => [m[0] - Math.cos(m[2]) * o + Math.sin(m[2]) * f, y, m[1] + Math.sin(m[2]) * o + Math.cos(m[2]) * f]; let held = null, mastM;
function masts(key) {
  held ||= (() => { const m = new Map(); for (const v of B.trains?.masts || []) { const k = `${floor(v[0] / B.tile)}_${floor(v[1] / B.tile)}`; (m.get(k) || m.set(k, []).get(k)).push(v); } return m; })(); const l = held.get(key); if (!l) return null; const S = new Shape(), pole = '#a7a39b', red = '#8a3a30', grey = '#62686b', clay = '#7b4a38';
  for (const m of l) { const [x, z, a, f, g, count, wires] = m, y = bed(x, z), Y = y + HIGH, many = count > 2; for (const o of [f, g]) { const [X, , Z] = at(m, o, 0), e = ht(X, Z); S.lathe([[.21, e - .5 - y], [.21, e + .1 - y], [.13, many ? 8.5 : 8.9]], 10, X, y, Z, pole); }
    const down = o => { beam(S, at(m, o, Y + KEEP), at(m, o, Y + .05), .03, .03, grey); };
    if (many) { for (const h of [7.9, 8.5]) for (const d of [-.25, .25]) beam(S, at(m, f, y + h, d), at(m, g, y + h, d), .09, .09, red); const n = max(4, Math.round((g - f) / 1.1)); for (let i = 0; i < n; i++) { const o = f + (g - f) * i / n, q = f + (g - f) * (i + 1) / n; for (const d of [-.25, .25]) beam(S, at(m, o, y + (i % 2 ? 7.9 : 8.5), d), at(m, q, y + (i % 2 ? 8.5 : 7.9), d), .05, .05, red); beam(S, at(m, o, y + 7.9, -.25), at(m, q, y + 7.9, .25), .04, .04, red); }
      for (const [, o] of wires) { S.lathe([[.03, 0], [.09, .06], [.05, .12], [.09, .2], [.05, .26], [.09, .32], [.03, .4]], 8, ...(([X, , Z]) => [X, y + 7.5, Z])(at(m, o, 0)), clay); down(o); const s = o > (f + g) / 2 ? 1 : -1; beam(S, at(m, o + s * 1.2, Y + .55), at(m, o, Y + .08), .04, .04, grey); beam(S, at(m, o + s * 1.2, Y + .55), at(m, o + s * 1.2, y + 7.9), .04, .04, grey); } }
    else for (const [, o] of wires) { const p = Math.abs(o - f) < Math.abs(o - g) ? f : g, s = Math.sign(o - p), e = p + s * .3; beam(S, at(m, e, y + 6.2), at(m, o, Y + KEEP), .07, .07, grey); beam(S, at(m, e, y + 8.1), at(m, o, Y + KEEP), .05, .05, grey); for (const h of [6.2, 8.1]) { const t = .12, h2 = h + (HIGH + KEEP - h) * t; beam(S, at(m, e, y + h), at(m, e + (o - e) * t, y + h2), .16, .16, clay); } const k = .55, j = e + (o - e) * k; beam(S, at(m, j, y + 6.2 + (HIGH + KEEP - 6.2) * k), at(m, o + s * .2, Y + .3), .04, .04, grey); beam(S, at(m, o - s * .9, Y + .34), at(m, o, Y + .04), .035, .035, grey); } }
  const o = S.mesh(mastM ||= plain({ roughness: .75 })); o.name = 'masts'; return o;
}
/** The wires of the whole line: one the trains touch, one that carries it, the short ones between them. Under a street bridge they hang lower. */
export function wires() {
  const w = [], names = Object.keys(B.trains?.lines || {}); names.forEach((name, n) => { const l = B.track[name], hold = B.trains.masts.flatMap(m => m[6].filter(v => v[0] === n).map(v => { const [x, , z] = at(m, v[1], 0); return { x, z, s: project(l, x, z).s }; })).sort((a, b) => a.s - b.s);
    for (let i = 0; i + 1 < hold.length; i++) { const p = hold[i], q = hold[i + 1], d = q.s - p.s; if (d > 110 || d < 5) continue; const k = Math.ceil(d / 6); let a = null; for (let j = 0; j <= k; j++) { const t = j / k, x = p.x + (q.x - p.x) * t, z = p.z + (q.z - p.z) * t, over = deck(x, z), y = Math.min(along(l, p.s + d * t).y + HIGH, over ? over.y - 1.75 : 1e9), c = [x, y, z, Math.min(y + .4 + (KEEP - .4) * (2 * t - 1) ** 2, over ? over.y - 1.45 : 1e9)]; if (a) w.push(a[0], a[1], a[2], c[0], c[1], c[2], a[0], a[3], a[2], c[0], c[3], c[2]); if (j && j < k) w.push(c[0], c[1], c[2], c[0], c[3], c[2]); a = c; } } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(w, 3)); return new T.LineSegments(g, new T.LineBasicMaterial({ color: '#0c0d0e' }));
}
