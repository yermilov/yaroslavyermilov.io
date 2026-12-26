// The railway in the east of the city: ballast, sleepers and rails of the main lines and of the station. It lies on the ground, streets cross it on the level.
import * as T from 'three';
import { B, ht, roadAt } from './world.js';
import { share } from './kit.js';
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

/** The tracks of one square, or null. */
export function railwayOf(key) {
  runs ||= deal(); const l = runs.get(key); if (!l) return null; const P = [], N = [], W = [], quad = (a, b, n0, n1, wa, wb) => { for (const [p, n, w] of [[a[0], n0, wa[0]], [b[1], n1, wb[1]], [a[1], n1, wa[1]], [a[0], n0, wa[0]], [b[0], n0, wb[0]], [b[1], n1, wb[1]]]) { P.push(...p); N.push(...n); W.push(...w); } };
  for (const run of l) { const cut = run.map(p => { const c = Math.cos(p.a), s = Math.sin(p.a), at = o => [p.x + c * o, p.z - s * o], h = o => ht(...at(o)), road = roadAt(p.x, p.z).gap < 1.2, y = road ? h(0) - .14 : max(h(0), h(-1.4), h(1.4)) + .05, r = road ? h(0) + .015 : y + .15; return { at: (o, k) => { const [x, z] = at(o); return [x, k, z]; }, y, r, low: o => h(o) - (road ? .3 : .08), n: (o, k) => [c * o, k, -s * o], s: p.s }; });
    for (let i = 0; i + 1 < cut.length; i++) { const a = cut[i], b = cut[i + 1], strip = (o0, f0, o1, f1, n0, n1, kind) => quad([a.at(o0, f0(a)), a.at(o1, f1(a))], [b.at(o0, f0(b)), b.at(o1, f1(b))], a.n(...n0), a.n(...n1), [[o0, a.s, kind], [o1, a.s, kind]], [[o0, b.s, kind], [o1, b.s, kind]]), top = q => q.y, up = [0, 1];
      strip(-2.5, q => q.low(-2.5), -1.6, top, [-.5, .86], [-.2, .98], 0); strip(-1.6, top, 1.6, top, up, up, 0); strip(1.6, top, 2.5, q => q.low(2.5), [.2, .98], [.5, .86], 0);
      for (const o of [-.76, .76]) { const r = q => q.r, foot = q => q.y - .01; strip(o - .037, foot, o - .037, r, [-1, 0], [-1, 0], 1); strip(o - .037, r, o + .037, r, up, up, 2); strip(o + .037, r, o + .037, foot, [1, 0], [1, 0], 1); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('w', new T.Float32BufferAttribute(W, 3)); const m = new T.Mesh(g, material()); m.receiveShadow = true; m.name = 'railway'; return m;
}
