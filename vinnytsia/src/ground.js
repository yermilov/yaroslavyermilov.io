// The ground of one finished square: a mesh every 4 m and a painted picture of streets, lawns and marks; and the paper rim around the city.
import * as T from 'three';
import { B, along, deck, ht, rnd, squares } from './world.js';
import { NOISE, U, canvas, texture } from './kit.js';

const patch = (m, kind) => {
  m.userData.kind = kind; m.onBeforeCompile = s => {
    s.uniforms.tK = { value: kind }; s.uniforms.uN = U.night;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wP;uniform sampler2D tK;float gRough=.92;${NOISE}`).replace('#include <map_fragment>', `#include <map_fragment>
{vec3 k=texture2D(tK,vMapUv).rgb;vec2 p=wP.xz;float d=length(cameraPosition-wP),n1=smoothstep(42.,8.,d),n2_=smoothstep(170.,30.,d);
float a=n2(p*.33),b=n2(p*1.7),c=n2(p*9.),e=h12(floor(p*38.));
vec3 g=diffuseColor.rgb;g*=1.+(a-.5)*.42*n2_+(b-.5)*.38*n2_+(n2(p*vec2(17.,23.))-.5)*.75*n1;g=mix(g,g*vec3(1.16,1.08,.72),smoothstep(.55,.8,n2(p*.12))*.6);
vec2 t=p*vec2(2.5,5.);t.x+=step(1.,mod(t.y,2.))*.5;vec2 f=fract(t);float j=smoothstep(.0,.05,f.x)*smoothstep(.0,.09,f.y);vec3 v=diffuseColor.rgb*(1.+(h12(floor(t))-.5)*.22*n1+(a-.5)*.1)*mix(1.,.72+.28*j,n1);
vec3 s=diffuseColor.rgb*(1.+(e-.5)*.2*n1+(c-.5)*.1*n1+(a-.5)*.16+(b-.5)*.08);vec2 pq=p*vec2(.22,.31)+.35*vec2(b,c);float patch_=step(.86,h12(floor(pq)));s*=1.-.13*patch_*n2_;
float w=k.r+k.g+k.b+.001;diffuseColor.rgb=(g*k.r+v*k.g+s*k.b)/w+diffuseColor.rgb*max(0.,1.-w);gRough=mix(.96,.8,k.b/w)-.12*k.b*smoothstep(.6,.8,b);}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=gRough;');
  }; m.customProgramCacheKey = () => 'ground'; return m;
};
const AREAS = [['#7b8c50', '#f00'], ['#65763f', '#f00'], ['#b9a894', '#0f0'], ['#6f9c58', '#f00'], ['#75757a', '#00f'], ['#d8c698', '#800'], ['#8d6a5a', '#f00'], ['#b08468', '#800'], ['#a39a88', '#770']];

/** Paints in small steps so that the game does not stop: a generator, `yield` after each piece of work. */
function* paint(s, P) {
  const T0 = B.tile, k = P / T0, [cv, g] = canvas(P), [ck, q] = canvas(P / 2); q.scale(.5, .5); const X = x => (x - s.x0) * k, Z = z => (z - s.z0) * k;
  const path = (a, st = 2) => { for (const c of [g, q]) { c.beginPath(); for (let i = 0; i < a.length; i += st) c[i ? 'lineTo' : 'moveTo'](X(a[i]), Z(a[i + 1])); } };
  const stroke = (w, c, kind, dash = null) => { g.lineWidth = w * k; g.strokeStyle = c; if (dash) g.setLineDash(dash.map(v => v * k)); g.stroke(); g.setLineDash([]); if (kind) { q.lineWidth = w * k; q.strokeStyle = kind; q.stroke(); } };
  for (const c of [g, q]) c.lineCap = c.lineJoin = 'round';
  g.fillStyle = '#8b8a66'; g.fillRect(0, 0, P, P); q.fillStyle = '#c00'; q.fillRect(0, 0, P, P);
  for (let i = 0; i < 420; i++) { const h = i + s.i * 77 + s.j * 991, r = (3 + rnd(h) * 16) * k; g.fillStyle = ['rgba(120,140,70,.13)', 'rgba(158,140,108,.15)', 'rgba(90,112,58,.12)', 'rgba(170,158,130,.13)'][i % 4]; g.beginPath(); g.arc(rnd(h + .1) * P, rnd(h + .2) * P, r, 0, 7); g.fill(); }
  yield;
  for (const [kind, a, holes] of s.area) { path(a); for (const h of holes) for (const c of [g, q]) { for (let i = 0; i < h.length; i += 2) c[i ? 'lineTo' : 'moveTo'](X(h[i]), Z(h[i + 1])); c.closePath(); } g.fillStyle = AREAS[kind][0]; q.fillStyle = AREAS[kind][1]; g.fill('evenodd'); q.fill('evenodd'); if (kind === 3) { path(a); g.closePath(); stroke(.18, '#e9efe0'); } }
  yield;
  const own = Object.values(B.marks).map(m => m.r).filter(a => a[0] > s.x0 - 60 && a[0] < s.x0 + T0 + 60 && a[1] > s.z0 - 60 && a[1] < s.z0 + T0 + 60), roofs = [...s.b.filter(b => b[1] > 3.5).map(b => b[0]), ...own];
  for (const b of s.b) if (b[4] !== 2 && b[4] !== 4) { path(b[0]); for (const c of [g, q]) c.closePath(); stroke(4.4, 'rgba(158,150,136,.85)', '#0b0'); }
  yield;
  const near = B.edges.filter(e => { if (e.bridge) { const q = along(e, e.len / 2); if (deck(q.x, q.z)) return false; } const p = e.p; for (let i = 0; i < p.length; i += 3) if (p[i] > s.x0 - 25 && p[i] < s.x0 + T0 + 25 && p[i + 1] > s.z0 - 25 && p[i + 1] < s.z0 + T0 + 25) return true; return false; }).sort((a, b) => b.rank - a.rank);
  for (const [kind, w, a] of s.path) { path(a); if (kind === 1) stroke(w, '#a4926f', '#700'); else stroke(w + .3, '#8f887c', '#0f0'), path(a), stroke(w, kind === 2 ? '#a9a49a' : '#b1a898', '#0f0'); }
  yield;
  for (const e of near) if (e.cls !== 'service') { path(e.p, 3); stroke(e.w + 5.4, '#8c857b', '#0f0'); } for (const e of near) if (e.cls !== 'service') { path(e.p, 3); stroke(e.w + 5, e.rank < 5 ? '#b3aa9c' : '#a8a092', '#0f0'); }
  yield;
  for (const e of near) { path(e.p, 3); stroke(e.w + .3, '#6d6a66', '#00f'); }
  for (const e of near) { path(e.p, 3); stroke(e.w, e.cls === 'service' ? '#6c6b6c' : e.rank < 5 ? '#4f5055' : '#5b5b5f', '#00f'); }
  yield;
  for (const e of near) if (e.cls !== 'service') for (const o of e.w > 9 ? [-e.w * .37, -e.w * .13, e.w * .13, e.w * .37] : [-e.w * .22, e.w * .22]) { path(shift(e, o, 2)); stroke(.9, 'rgba(30,30,34,.13)'); }
  for (const l of B.rail) { path(l.p, 3); stroke(2.3, 'rgba(112,106,99,.75)'); g.lineCap = 'butt'; for (const o of [-.62, -.38, .38, .62]) { path(shift(l, o)); stroke(.1, 'rgba(30,28,28,.35)'); } path(l.p, 3); stroke(2.2, 'rgba(40,38,36,.3)', null, [.09, 1.9]); g.lineCap = 'round'; }
  yield;
  const white = '#dcdad2'; for (const e of near) if (e.rank < 5 && e.len > 22) {
    const cut = n => B.out[n].length > 2 ? 8 : 0, a = cut(e.a), b = cut(e.b); if (e.len - a - b < 8) continue; const line = (o, dash, w = .15) => { path(shift(e, o, 1, a, b)); g.lineCap = 'butt'; stroke(w, white, null, dash); g.lineCap = 'round'; };
    const rail = B.rail.length && e.w >= 11.4 && e.w < 12.4; if (e.one) { if (e.w > 6) line(0, [3, 5]); } else if (e.w > 12.4) { line(-.14, null); line(.14, null); line(e.w / 4, [3, 5]); line(-e.w / 4, [3, 5]); } else if (!rail) line(0, a || b ? [3, 5] : [3, 5]);
  }
  for (const p of s.prop) if (p[0] === 'zebra') { const [, x, z, a, w] = p; for (let o = -w / 2 + .5; o < w / 2 - .2; o += 1) { g.save(); g.translate(X(x + Math.cos(a) * o), Z(z - Math.sin(a) * o)); g.rotate(-a); g.fillStyle = '#e4e1d8'; g.fillRect(-.25 * k, -1.9 * k, .5 * k, 3.8 * k); g.restore(); } }
  yield;
  g.lineJoin = 'miter'; for (const a of roofs) for (const [w, o] of [[3.4, .1], [1.7, .16], [.7, .22]]) { path(a); g.closePath(); g.lineWidth = w * k; g.strokeStyle = `rgba(38,32,30,${o})`; g.stroke(); }
  yield; return [cv, ck];
}
/** A street's middle line moved o metres to the right, without its first a and last b metres. */
export function shift(e, o, y = 1, a = 0, b = 0) { const out = [], n = Math.max(1, Math.ceil((e.len - a - b) / 4)); for (let i = 0; i <= n; i++) { const q = along(e, a + (e.len - a - b) * i / n); out.push(q.x - Math.cos(q.a) * o, q.z + Math.sin(q.a) * o); } return out; }

export function* groundOf(s, P, aniso) {
  const n = s.n, p = new Float32Array(n * n * 3), N = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), ix = new Uint32Array((n - 1) ** 2 * 6), D = 4; let k = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = j * n + i, x = s.x0 + i * D, z = s.z0 + j * D, y = s.y[o] / 50; p.set([x, y, z], o * 3); const l = i ? s.y[o - 1] / 50 : ht(x - D, z), r = i < n - 1 ? s.y[o + 1] / 50 : ht(x + D, z), u = j ? s.y[o - n] / 50 : ht(x, z - D), d = j < n - 1 ? s.y[o + n] / 50 : ht(x, z + D), h = Math.hypot(l - r, 2 * D, u - d); N.set([(l - r) / h, 2 * D / h, (u - d) / h], o * 3); uv.set([i / (n - 1), 1 - j / (n - 1)], o * 2); if (i < n - 1 && j < n - 1) { ix.set([o, o + n, o + 1, o + 1, o + n, o + n + 1], k); k += 6; } }
  yield; const [cv, ck] = yield* paint(s, P), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(new T.BufferAttribute(ix, 1));
  const m = new T.Mesh(g, patch(new T.MeshStandardMaterial({ map: texture(cv, true, aniso), roughness: .9 }), texture(ck, false, 4))); m.receiveShadow = true; m.userData.own = true; return m;
}
/** The part of the city that is not built yet: paper ground with the streets drawn on it. */
export function rim() {
  const [x0, x1, z0, z1] = B.rim, W = x1 - x0, H = z1 - z0, k = 2048 / W, [cv, g] = canvas(2048, Math.round(H * k)); g.fillStyle = '#e6dfd0'; g.fillRect(0, 0, cv.width, cv.height);
  g.strokeStyle = 'rgba(120,140,165,.28)'; g.lineWidth = 1; for (let x = x0; x <= x1; x += 100) { g.beginPath(); g.moveTo((x - x0) * k, 0); g.lineTo((x - x0) * k, cv.height); g.stroke(); } for (let z = z0; z <= z1; z += 100) { g.beginPath(); g.moveTo(0, (z - z0) * k); g.lineTo(cv.width, (z - z0) * k); g.stroke(); }
  g.lineCap = g.lineJoin = 'round'; for (const pass of [0, 1]) for (const e of B.edges) { if (e.cls === 'service' && !pass) continue; g.beginPath(); for (let i = 0; i < e.p.length; i += 3) g[i ? 'lineTo' : 'moveTo']((e.p[i] - x0) * k, (e.p[i + 1] - z0) * k); g.lineWidth = Math.max(1, (e.w + (pass ? 0 : 5)) * k); g.strokeStyle = pass ? '#c3bcb0' : '#f3eee2'; g.stroke(); }
  const G = B.ground, p = [], uv = [], ix = [], [a, b, c, d] = B.box; for (let j = 0; j < G.h; j++) for (let i = 0; i < G.w; i++) { const x = G.x0 + i * G.step, z = G.z0 + j * G.step; p.push(x, G.y[j * G.w + i] / 50 - .02, z); uv.push((x - x0) / W, 1 - (z - z0) / H); if (i < G.w - 1 && j < G.h - 1 && !(x >= a && x < b && z >= c && z < d)) { const o = j * G.w + i; ix.push(o, o + G.w, o + 1, o + 1, o + G.w, o + G.w + 1); } }
  const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(ix); ge.computeVertexNormals(); const m = new T.Mesh(ge, new T.MeshStandardMaterial({ map: texture(cv), roughness: 1 })); m.receiveShadow = true; return m;
}
