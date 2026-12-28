import * as THREE from 'three';
import { G, NOISE, LIGHT, CUBE_LOD, fsMat, pass, lerp, clamp, hsh } from './common.js';
import { Q } from './quality.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const h3 = (i, j, k) => hsh(i + k * 57, j + k * 131);
export function vn3(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let f = x - i, g = y - j, h = z - k; f *= f * (3 - 2 * f); g *= g * (3 - 2 * g); h *= h * (3 - 2 * h); const L = (k) => lerp(lerp(h3(i, j, k), h3(i + 1, j, k), f), lerp(h3(i, j + 1, k), h3(i + 1, j + 1, k), f), g); return lerp(L(k), L(k + 1), h); }

// the folded roof: underside height
export const FOLD = [[-2.85, 2.5], [-2.175, 2.95], [-1.5, 2.5], [-.825, 2.95], [-.15, 2.5], [.525, 2.95], [1.2, 2.5], [1.875, 2.95], [2.55, 2.5], [3.0, 2.8]];
export const under = x => { for (let i = 0; i < 9; i++) if (x <= FOLD[i + 1][0] || i === 8) return lerp(FOLD[i][1], FOLD[i + 1][1], (x - FOLD[i][0]) / (FOLD[i + 1][0] - FOLD[i][0])); };
export const ROOF = { t: .1442, z0: -2.5, z1: .6 }, LW = { x0: -2.5, x1: -2.32, z0: -2.28, z1: 0 }, BW = { z0: -2.28, z1: -2.12 }, FIN = { x0: 2.3, x1: 2.51, zb: -2.28, a: .04, b: -1.12, H: 2.62 };
export const finZ = y => lerp(FIN.a, FIN.b, y / FIN.H);
const R = .032;
const lines = (L, step) => { const a = [0, R / 3, R * .66, R], n = Math.max(1, Math.round((L - 2 * R) / step)); for (let i = 1; i < n; i++) a.push(R + (L - 2 * R) * i / n); a.push(L - R, L - R * .66, L - R / 3, L); return a.map(x => x / L); };
const wear = (p, base, amp) => { const a = vn3(p.x * 7 + 3, p.y * 7, p.z * 7), b = vn3(p.x * 23, p.y * 23 + 9, p.z * 23), c = vn3(p.x * 60, p.y * 60, p.z * 60 + 5); return base + amp * Math.max(0, a - .55) * 4.2 * (.4 + b) + (b - .5) * .5 + (c - .5) * .35; };
function roundP(p, fn, planes, k0, k1) {
  const d = V(0, 0, 0); for (const q of planes) { const s = q.d - q.n.dot(p); if (s < R) d.addScaledVector(q.n, R - Math.max(s, 0)); }
  const l = d.length(); if (l <= R * 1.001) return { p, n: fn, e: 0 };
  const k = Math.max(.1, wear(p, k0, k1)), r = d.clone().multiplyScalar(R / l - 1), m = clamp((l - R) / (R * .4142)); const n = fn.clone().lerp(d.clone().divideScalar(l), Math.min(1, .35 + k * .6) * m).normalize();
  return { p: p.clone().addScaledVector(r, k), n, e: m };
}

export class Atlas { // panels unwrapped onto one sheet, `size` wide and as tall as they need, up to a square
  constructor(size) { this.S = size; this.panels = []; }
  add(o) { this.panels.push(o); }
  build() {
    const S = this.S, PAD = 5; for (const p of this.panels) { p.pw = Math.ceil(p.w * p.dens) + 2 * PAD; p.ph = Math.ceil(p.h * p.dens) + 2 * PAD; p.rot = p.ph > p.pw && p.ph > 700; if (p.rot) [p.pw, p.ph] = [p.ph, p.pw]; }
    const L = [...this.panels].sort((a, b) => b.ph - a.ph); let x = 0, y = 0, rowH = 0; const shelves = [];
    for (const p of L) { let s = shelves.find(s => s.x + p.pw <= S && p.ph <= s.h && p.ph > s.h * .55) || shelves.find(s => s.x + p.pw <= S && p.ph <= s.h); if (!s) { s = { x: 0, y, h: p.ph }; y += p.ph; shelves.push(s); } p.ax = s.x; p.ay = s.y; s.x += p.pw; }
    const wide = Math.max(...L.map(p => p.pw)); // a long board may not fit across a small sheet even when there is height to spare
    if (y > S || wide > S) { const k = Math.min(1, (S - 2 * PAD - 1) / (wide - 2 * PAD), y > S ? Math.sqrt(S / y) * .985 : 1); for (const p of this.panels) p.dens *= k; return this.build(); } const H = Math.min(S, Math.ceil(y / 64) * 64);
    const pos = [], nor = [], uv = [], part = [], idx = [], tan = [];
    for (const p of this.panels) { const b = pos.length / 3, nu = p.us.length, nv = p.vs.length;
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const u = p.us[i], v = p.vs[j], q = p.f(u, v, i, j); const [tu, tv] = q.uv || [u, v]; pos.push(q.p.x, q.p.y, q.p.z); nor.push(q.n.x, q.n.y, q.n.z); const fx = p.rot ? tv : tu, fy = p.rot ? tu : tv; uv.push((p.ax + PAD + fx * (p.pw - 2 * PAD)) / S, (p.ay + PAD + fy * (p.ph - 2 * PAD)) / H); part.push(p.part, q.e || 0); }
      for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) { const a = b + j * nu + i, c = a + nu; const A = V(...pos.slice(a * 3, a * 3 + 3)), B = V(...pos.slice(a * 3 + 3, a * 3 + 6)), C = V(...pos.slice(c * 3, c * 3 + 3)), D = V(...pos.slice(c * 3 + 3, c * 3 + 6)); const n = B.clone().sub(A).add(D).sub(C).cross(C.clone().sub(A).add(D).sub(B)); const f = n.x * nor[a * 3] + n.y * nor[a * 3 + 1] + n.z * nor[a * 3 + 2] < 0; f ? idx.push(a, c, a + 1, a + 1, c, c + 1) : idx.push(a, a + 1, c, a + 1, c + 1, c); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aPart', new THREE.Float32BufferAttribute(part, 2)); g.setIndex(idx); g.userData.sheet = [S, H]; return g;
  }
}
// a flat face of a convex solid: origin + u*a + v*b
function face(at, part, o, a, b, n, planes, dens, step = .07, k0 = .35, k1 = 1.6, warp) { const w = a.length(), h = b.length(); at.add({ part, w, h, dens, us: lines(w, step), vs: lines(h, step), f: (u, v) => { let p = o.clone().addScaledVector(a, u).addScaledVector(b, v); if (warp) p = warp(p, u, v); return roundP(p, n, planes, k0, k1); } }); }
const PL = (n, p) => ({ n, d: n.dot(p) });
export function box(at, part, a, b, dens, step, k0, k1, skip = '', rotY = 0) { // axis box between corners a and b
  const s = b.clone().sub(a), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), P = [PL(X, b), PL(X.clone().negate(), a), PL(Y, b), PL(Y.clone().negate(), a), PL(Z, b), PL(Z.clone().negate(), a)]; const f = (id, o, u, v, n) => { if (!skip.includes(id)) face(at, part, o, u, v, n, P, dens, step, k0, k1); };
  f('r', V(b.x, a.y, b.z), V(0, 0, -s.z), V(0, s.y, 0), X); f('l', V(a.x, a.y, a.z), V(0, 0, s.z), V(0, s.y, 0), X.clone().negate()); f('f', V(a.x, a.y, b.z), V(s.x, 0, 0), V(0, s.y, 0), Z); f('b', V(b.x, a.y, a.z), V(-s.x, 0, 0), V(0, s.y, 0), Z.clone().negate()); f('t', V(a.x, b.y, b.z), V(s.x, 0, 0), V(0, 0, -s.z), Y); f('d', V(a.x, a.y, a.z), V(s.x, 0, 0), V(0, 0, s.z), Y.clone().negate()); }

export function shelterGeometry() {
  const at = new Atlas(Q.sheet), at2 = new Atlas(Q.sheet), Y0 = -.16;
  { // left end wall with the round opening
    const { x0, x1, z0, z1 } = LW, cz = -1.1, cy = 1.45, r0 = .45; const P = [PL(V(-1, 0, 0), V(x0, 0, 0)), PL(V(1, 0, 0), V(x1, 0, 0)), PL(V(0, 0, 1), V(0, 0, z1)), PL(V(0, 0, -1), V(0, 0, z0))];
    for (const s of [0, 1]) { const x = s ? x1 : x0, y1 = under(x) + .03, n = V(s ? 1 : -1, 0, 0), M = 112; const th = []; for (let i = 0; i <= M; i++) th.push(i / M * 2 * Math.PI); const cor = [[z0, Y0], [z1, Y0], [z1, y1], [z0, y1]].map(c => (Math.atan2(c[1] - cy, c[0] - cz) + 2 * Math.PI) % (2 * Math.PI)); for (const c of cor) { let k = 0; for (let i = 1; i < M; i++) if (Math.abs(th[i] - c) < Math.abs(th[k] - c)) k = i; th[k] = c; }
      const rb = t => { const c = Math.cos(t), q = Math.sin(t); return Math.min(c > 1e-6 ? (z1 - cz) / c : c < -1e-6 ? (z0 - cz) / c : 9, q > 1e-6 ? (y1 - cy) / q : q < -1e-6 ? (Y0 - cy) / q : 9); };
      const vs = [0, .012, .03, .06, .12, .2, .3, .4, .5, .6, .7, .8, .88, .93, .96, .98, 1];
      at.add({ part: 0, w: z1 - z0, h: y1 - Y0, dens: s ? 560 : 640, us: th.map(t => t / (2 * Math.PI)), vs, f: (u, v, i, j) => { const t = th[i], rr = lerp(r0, rb(t), v); const p = V(x, cy + Math.sin(t) * rr, cz + Math.cos(t) * rr), uvv = [(p.z - z0) / (z1 - z0), (p.y - Y0) / (y1 - Y0)];
        const o = roundP(p, n, P, .35, 1.7); const dl = rr - r0; if (dl < R) { const e = 1 - dl / R, k = clamp(wear(p, .35, .5), .2, .8); o.p.x -= n.x * R * .42 * e * e * k; const rn = V(0, -Math.sin(t), -Math.cos(t)); o.p.addScaledVector(rn, -R * .3 * e * k * (dl < 1e-5 ? 1 : .6)); o.n = n.clone().addScaledVector(rn, e).normalize(); o.e = Math.max(o.e, e); } o.uv = uvv; return o; } }); }
    const M = 112; at.add({ part: 0, w: 2 * Math.PI * r0, h: x1 - x0, dens: 420, us: Array.from({ length: M + 1 }, (_, i) => i / M), vs: [0, .06, .14, .3, .5, .7, .86, .94, 1], f: (u, v) => { const t = u * 2 * Math.PI, x = lerp(x0, x1, v), dl = Math.min(v, 1 - v) * (x1 - x0), s = v < .5 ? -1 : 1; let p = V(x, cy + Math.sin(t) * r0, cz + Math.cos(t) * r0); const rn = V(0, -Math.sin(t), -Math.cos(t)); let n = rn.clone(), e = 0; if (dl < R) { e = 1 - dl / R; const fx = V(s < 0 ? x0 : x1, p.y, p.z), k = clamp(wear(fx, .35, .5), .2, .8); p.addScaledVector(rn, -R * .3 * e * e * k); if (dl < 1e-5) p.x -= s * R * .42 * k; else p.x -= s * R * .25 * e * k; n.addScaledVector(V(s, 0, 0), e).normalize(); } return { p, n, e }; } });
    face(at, 0, V(x0, Y0, z1), V(x1 - x0, 0, 0), V(0, 2.99, 0), V(0, 0, 1), P, 460, .07, .35, 1.7, (p, u, v) => { p.y = lerp(Y0, under(p.x) + .03, v); return p; });
    face(at, 0, V(x1, Y0, z0), V(x0 - x1, 0, 0), V(0, 2.99, 0), V(0, 0, -1), P, 300, .07, .35, 1.7, (p, u, v) => { p.y = lerp(Y0, under(p.x) + .03, v); return p; });
  }
  { // back wall, outer face only (the inner one carries the mosaic)
    const { z0 } = BW; const P = [PL(V(0, 0, -1), V(0, 0, z0)), PL(V(1, 0, 0), V(FIN.x1, 0, 0)), PL(V(-1, 0, 0), V(LW.x0, 0, 0))];
    face(at2, 1, V(FIN.x1, Y0, z0), V(LW.x0 - FIN.x1, 0, 0), V(0, 3.0, 0), V(0, 0, -1), P, 380, .07, .35, 1.7, (p, u, v) => { p.y = lerp(Y0, under(p.x) + .03, v); return p; });
  }
  { // slanted fin
    const { x0, x1, zb } = FIN, sl = Math.hypot(FIN.H, FIN.a - FIN.b), n = V(0, (FIN.a - FIN.b) / sl, FIN.H / sl); const P = [PL(V(-1, 0, 0), V(x0, 0, 0)), PL(V(1, 0, 0), V(x1, 0, 0)), PL(n, V(0, 0, FIN.a))];
    for (const s of [0, 1]) { const x = s ? x1 : x0; face(at, 2, V(x, Y0, zb), V(0, 0, 2.4), V(0, 2.8, 0), V(s ? 1 : -1, 0, 0), P, s ? 480 : 560, .06, .35, 1.8, (p, u, v) => { const y = lerp(Y0, under(x) + .03, v); return V(x, y, lerp(zb, finZ(y), u)); }); }
    face(at, 2, V(x0, Y0, 0), V(x1 - x0, 0, 0), V(0, 3.05, 0), n, P, 600, .06, .35, 1.8, (p, u, v) => { const y = lerp(Y0, under(p.x) + .03, v); return V(p.x, y, finZ(y)); });
  }
  { // folded roof
    const { t, z0, z1 } = ROOF, D = z1 - z0;
    for (let i = 0; i < 9; i++) { const A = V(FOLD[i][0], FOLD[i][1], 0), B = V(FOLD[i + 1][0], FOLD[i + 1][1], 0), a = B.clone().sub(A), l = a.length(), up = V(-a.y / l, a.x / l, 0), dn = up.clone().negate(); const P = [PL(up, A.clone().add(V(0, t, 0))), PL(dn, A), PL(V(0, 0, 1), V(0, 0, z1)), PL(V(0, 0, -1), V(0, 0, z0))]; if (i === 0) P.push(PL(V(-1, 0, 0), A)); if (i === 8) P.push(PL(V(1, 0, 0), B));
      face(at2, 3, A.clone().setZ(z0), a, V(0, 0, D), dn, P, 400, .09, .3, 1.8); face(at2, 4, A.clone().add(V(0, t, z1)), a, V(0, 0, -D), up, P, 330, .09, .3, 1.8);
      const thin = [0, .12, .24, .5, .76, .88, 1]; for (const s of [0, 1]) { const n = V(0, 0, s ? 1 : -1), z = s ? z1 : z0; at.add({ part: 5, w: l, h: t, dens: 520, us: lines(l, .045).map(u => u), vs: thin, f: (u, v) => { const p = A.clone().addScaledVector(a, u); p.y += v * t; p.z = z; const q = roundP(p, n, [P[0], P[1], P[2], P[3], ...P.slice(4)], .3, 1.8); return q; } }); }
      if (i === 0 || i === 8) { const n = V(i ? 1 : -1, 0, 0), E = i ? B : A; at.add({ part: 5, w: D, h: t, dens: 520, us: lines(D, .06), vs: thin, f: (u, v) => { const p = V(E.x, E.y + v * t, z0 + u * D); return roundP(p, n, P, .3, 1.8); } }); } }
  }
  box(at, 6, V(-2.72, -.2, -2.3), V(2.74, 0, .13), 470, .06, .5, 1.6, 'dbl'); // floor slab
  for (const x of [-1.62, .62]) box(at, 7, V(x - .16, -.02, -2.0), V(x + .16, .405, -1.62), 460, .06, .4, 1.8, 'd');
  { // litter urn
    const prof = [[.245, -.03], [.252, .02], [.25, .2], [.243, .4], [.234, .6], [.226, .78], [.222, .83], [.214, .852], [.2, .858], [.186, .852], [.178, .835], [.172, .8], [.168, .6], [.166, .42]]; let L = [0]; for (let i = 1; i < prof.length; i++) L.push(L[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])); const T = L[L.length - 1], M = 56;
    at.add({ part: 8, w: 1.5, h: T, dens: 520, us: Array.from({ length: M + 1 }, (_, i) => i / M), vs: L.map(l => l / T), f: (u, v, i, j) => { const a = u * 2 * Math.PI, [r, y] = prof[j], q = prof[Math.min(j + 1, prof.length - 1)], o = prof[Math.max(j - 1, 0)]; const dr = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dr, dy); const c = Math.cos(a), s = Math.sin(a); const w = (vn3(c * 5 + 9, y * 9, s * 5) - .5) * .005 - Math.max(0, vn3(c * 4, y * 5, s * 4 + 4) - .70) * (y > .8 ? .06 : .01); const rr = r + w; return { p: V(-3.2 + c * rr, y + (y > .8 ? w * .7 : 0), .3 + s * rr), n: V(c * dy / l, -dr / l, s * dy / l), e: y > .8 ? .8 : 0 }; } });
  }
  return [at.build(), at2.build()];
}

// ---------- what the concrete looks like ----------
const SURF = /* glsl */`
void surf(vec3 p,vec3 n,float part,float e,out vec3 alb,out float rough,out float h,out float ao){
  float big=fbm(p*1.1+part*3.7,4),mid=fbm(p*5.+3.,5),fine=fbm(p*34.,4),grit=vn(mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*p*150.),gr2=.5;
  vec4 ag=worley(p*70.); vec4 ag2=worley(p*115.+4.);
  vec3 con=mix(vec3(.215,.200,.182),vec3(.37,.345,.312),mid*.7+fine*.45-.05); con*=.86+.28*grit;
  float st=smoothstep(.52,.34,ag.x)*step(.45,ag.z), st2=smoothstep(.5,.3,ag2.x)*step(.5,ag2.z);
  con=mix(con,mix(vec3(.17,.155,.145),vec3(.52,.47,.40),ag.w),st*.55); con=mix(con,mix(vec3(.14,.13,.12),vec3(.55,.5,.44),ag2.w),st2*.4);
  h=-.0022+st*.0012+st2*.0006+(fine-.5)*.0035+(grit-.5)*.0006; rough=.86; ao=1.;
  // little blow holes
  float pit=0.; { vec4 w=worley(p*vec3(17.,11.,17.)+part); float r=.05+.20*w.w*w.w; pit=step(.66,w.z)*smoothstep(r,r*.55,w.x)*smoothstep(.40,.58,fbm(p*1.9+80.,3)); vec4 w2=worley(p*vec3(42.,30.,42.)+part*2.); pit=max(pit,step(.62,w2.z)*smoothstep(.26*w2.w,.1*w2.w,w2.x)*.8); }
  float y=p.y; float hor=dot(p.xz,vec2(1.,1.13));
  float sk=fbm(vec3(hor*17.,y*.7,part*5.),4), sk2=fbm(vec3(hor*48.,y*1.6,part*9.+2.),3), src=vn(vec3(hor*3.1,part*7.,1.5));
  vec3 paint=mix(vec3(.46,.410,.352),vec3(.63,.575,.510),big*.6+fine*.5); float pthick=.0024;
  float c=0.,T=.6; float low=smoothstep(.75,.0,y);
  if(part<2.5){ // walls and fin: old whitewash
    c=fbm(p*2.3+part*11.,6)*.74+(.5-worley(p*13.+part).x)*.16+(fbm(p*21.,3)-.5)*.16; vec3 wq=p+(vec3(fbm(p*14.,3),fbm(p*14.+5.,3),fbm(p*14.+9.,3))-.5)*.045; vec4 f8=worley(wq*vec3(13.,11.,13.)+part),f9=worley(wq*vec3(36.,30.,36.)+part*3.); c=fbm(p*2.6+part*11.,5)*.78-.015+(f8.z-.5)*.085+(f9.z-.5)*.060+(fbm(p*70.,2)-.5)*.025; c+=low*.17*(.4+vn(p*2.7))+e*.07+smoothstep(2.2,2.75,y)*.05; T=.475;
    if(part>1.5) c-=.030; if(part>.5&&part<1.5) c+=.012;
  } else if(part<3.5){ // underside of the roof: thin limewash on board-marked concrete
    float bd=p.x/.105; float bi=floor(bd); con*=.8+.45*h12(vec2(bi,3.)); h+=(h12(vec2(bi,8.))-.5)*.0022-smoothstep(.06,.0,abs(fract(bd)-.5)-.44)*0.; float gv=smoothstep(.45,.5,abs(fract(bd)-.5)); h-=gv*.0016; con*=1.-gv*.35;
    c=fbm(vec3(p.x*5.,p.y*5.,p.z*1.7)+31.,6)*.78+(.5-worley(p*vec3(15.,15.,9.)).x)*.13+(fbm(vec3(p.x*30.,p.y*30.,p.z*7.),3)-.5)*.20+e*.12+(h12(vec2(bi,5.))-.5)*.05; c+=smoothstep(2.62,2.5,p.y)*.07; T=.535; paint=mix(vec3(.47,.395,.285),vec3(.66,.58,.45),fine*.6+h12(vec2(bi,1.))*.35+big*.2); pthick=.0012;
  } else if(part<4.5){ c=fbm(p*3.,5)*.8+(fbm(p*22.,3)-.5)*.2; T=.44; paint=vec3(.47,.45,.42); pthick=.001; }
  else if(part<5.5){ c=fbm(p*7.+5.,5)*.72+(.5-worley(p*24.).x)*.20+(fbm(p*45.,3)-.5)*.22+e*.05; T=.50; }
  else { c=1.; T=0.; }
  float chip=smoothstep(T,T+.007,c), rim=smoothstep(T-.022,T,c)*(1.-chip), under_=smoothstep(T+.030,T+.004,c)*chip,edge_=smoothstep(T-.006,T+.002,c)*smoothstep(T+.013,T+.004,c);
  float cr=ridge(p*3.3+part,3); float crack=smoothstep(.955,.985,cr)*smoothstep(.45,.6,fbm(p*1.7+8.,2)); 
  if(part<2.5||(part>4.5&&part<5.5)){ // flecks and short vertical scars in the whitewash
    float dn=smoothstep(.36,.66,fbm(p*2.1+90.,4)); vec4 f1=worley(p*vec3(46.,25.,46.)+part*3.); float fk=step(1.-.55*dn,f1.z)*smoothstep(.30*f1.w+.06,.12*f1.w,f1.x); vec4 f2=worley(p*vec3(110.,62.,110.)+part); fk=max(fk,step(1.-.50*dn,f2.z)*smoothstep(.34,.12,f2.x)*.8); paint=mix(paint,mix(vec3(.33,.25,.17),vec3(.26,.235,.20),f1.w),fk*.80); h-=fk*.0013; { vec3 qs=p+(vec3(fbm(p*19.,3),fbm(p*19.+5.,3),fbm(p*19.+9.,3))-.5)*.05; vec4 f3=worley(qs*vec3(21.,12.,21.)+part*5.); float sc=step(1.-.62*smoothstep(.30,.62,fbm(p*1.3+33.,4)),f3.z)*smoothstep(.36*f3.w+.08,.20*f3.w+.02,f3.x); paint=mix(paint,mix(vec3(.30,.235,.165),con*.9,f3.w),sc*.78); h-=sc*.0016; } 
    paint*=.90+.20*vn(p*62.); paint=mix(paint,paint*vec3(.80,.72,.60),smoothstep(.52,.70,fbm(p*vec3(9.,5.,9.)+20.,4))*.45); h+=(fbm(p*85.,2)-.5)*.0016+(fbm(p*13.+8.,3)-.5)*.004; con*=part<.5?.74:.84; }
  // dirt held by the paint
  paint*=1.-.40*smoothstep(.42,.75,fine)*mid; paint=mix(paint,vec3(.36,.30,.22),(part>4.5?0.:1.)*smoothstep(.54,.80,sk)*.20*smoothstep(.35,.65,big)+(part>4.5?0.:1.)*smoothstep(.6,.85,sk2)*.10); paint=mix(paint,paint*vec3(.70,.66,.60),smoothstep(.50,.72,fbm(p*vec3(1.6,.9,1.6)+60.,5))*.55); paint*=.93+.14*grit; paint*=1.-rim*.25;
  h+=pthick*(1.-chip)+pthick*.5*rim*vn(p*60.); alb=mix(paint,con,chip); alb*=1.-under_*.38; alb*=1.-edge_*(part<2.5?.55:.35); ao*=1.-under_*.35; rough=mix(.72,.88,chip);
  pit*=part<5.5?1.:.6; h-=pit*.0032; alb*=1.-pit*.60; ao*=1.-pit*.5; h-=crack*.002; alb*=1.-crack*.55;
  if(part<2.5||(part>4.5&&part<5.5)){
    float ed_=part<5.?1.:0.; float d=2.72-y; 
    float s3=fbm(vec3(hor*62.,y*2.2,part*3.),3),s4=fbm(vec3(hor*27.,y*.55,part*4.+7.),3); float rs=smoothstep(.62,.78,src)*exp(-d*(1.+1.4*vn(vec3(hor*21.,part,3.))))*smoothstep(.42,.56,s4)*(.45+.75*smoothstep(.40,.60,s3))*ed_; vec3 rust=mix(vec3(.42,.17,.045),vec3(.55,.30,.10),sk2); alb=mix(alb,rust*(.55+.6*fine),clamp(rs*1.25,0.,.80)); alb*=1.-ed_*.35*smoothstep(.62,.72,src)*exp(-d*2.2)*smoothstep(.5,.62,s3);
    float dm=smoothstep(.45,.62,s4)*(.5+.7*s3)*exp(-d*1.6)*.85*ed_; if(part<.5) dm+=smoothstep(.40,.12,abs(p.z+1.1))*smoothstep(1.06,.98,y)*exp(-(1.05-y)*1.5)*smoothstep(.36,.6,sk)*.95; alb*=mix(vec3(1.),vec3(.40,.37,.32),clamp(dm,0.,.9));
    float dp=smoothstep(.62,.0,y+(mid-.5)*.55)*(part<3.?1.:0.); alb*=mix(vec3(1.),vec3(.50,.44,.36),dp*.8); rough=mix(rough,.55,dp*.5);
  }
  if(part>2.5&&part<3.5){ float s=smoothstep(.5,.72,fbm(vec3(p.x*3.,p.y*3.,p.z*.8)+3.,4)); alb*=mix(vec3(1.),vec3(.50,.43,.35),s*.75); float v=smoothstep(2.60,2.51,p.y)*smoothstep(.35,.6,mid); alb*=1.-v*.45; }
  // lichen and black algae where rain stays
  float li=0.; float lf=fbm(p*9.+40.,4)*.7+(.6-worley(p*32.).x)*.32;
  if(part>3.5&&part<5.5){ li=smoothstep(.50,.56,lf); float al=smoothstep(.48,.62,fbm(p*6.+70.,5)); alb=mix(alb,vec3(.115,.105,.09)*(.7+.8*grit),al*(part>4.5?.60:.55)); rough=mix(rough,.9,al); }
  if(part>7.5){ // urn: washed aggregate, lichen towards the rim
    vec4 a1=worley(p*92.+3.),a2_=worley(p*vec3(150.)+7.); float s1=smoothstep(.56,.40,a1.x),s2=smoothstep(.52,.36,a2_.x)*step(.3,a2_.z); vec3 bed=mix(vec3(.27,.235,.19),vec3(.38,.335,.275),mid); vec3 c1=mix(vec3(.26,.215,.17),vec3(.60,.545,.46),a1.z*a1.z*.6+a1.w*.4),c2=mix(vec3(.17,.14,.11),vec3(.60,.54,.45),a2_.w); alb=mix(bed*(.7+.6*grit),c2,s2*.8); alb=mix(alb,c1*(.85+.3*fine),s1*step(.28,a1.z)); h=max(s1*step(.28,a1.z)*.0030,s2*.0018)+(fine-.5)*.002; ao=mix(.62,1.,max(s1,s2)); rough=.86;
    float up=smoothstep(.40,.80,y+(mid-.5)*.5); alb=mix(alb,vec3(.085,.075,.055)*(.7+.7*grit),smoothstep(.46,.66,fbm(p*7.+3.,5))*up*.75); li=smoothstep(.43,.52,lf)*up; float ins=step(length(p.xz-vec2(-3.2,.3)),.195)*smoothstep(.85,.72,y); alb*=1.-.75*ins; alb*=mix(1.,.55,smoothstep(.30,.0,y+(mid-.5)*.3)); alb=mix(alb,vec3(.16,.17,.07),smoothstep(.22,.0,y+(mid-.5)*.2)*.4); }
  if(part>6.5&&part<7.5){ alb*=vec3(1.28,1.22,1.10); alb*=mix(1.,.6,smoothstep(.14,.0,y+(mid-.5)*.12)); }
  if(part<.5) li=max(li,smoothstep(.60,.66,lf)*smoothstep(1.9,2.7,y)*.6);
  vec3 lic=mix(vec3(.56,.30,.045),vec3(.50,.42,.17),step(.55,vn(p*13.))); lic=mix(lic,vec3(.42,.43,.36),step(.62,vn(p*7.+9.))); alb=mix(alb,lic*(.65+.6*fine),li*.85); h+=li*.0012*grit;
  if(part>3.5&&part<4.5){ float wt=smoothstep(.42,.6,fbm(p*2.+9.,3)); alb*=mix(1.,.74,wt); rough=mix(rough,.34,wt*.75); }
  if(part>5.5&&part<6.5){ // floor
    float d1=fbm(p*2.1+5.,5); alb=mix(vec3(.225,.195,.16),vec3(.33,.295,.245),mid*.6+d1*.5)*(.8+.35*fine)*(.88+.24*grit); alb=mix(alb,vec3(.17,.135,.095),smoothstep(.48,.72,fbm(p*3.7+20.,5))*.75); 
    float wt=smoothstep(.52,.66,fbm(p*1.5+2.,4)+smoothstep(-.9,.1,p.z)*.13-.03); alb*=mix(1.,.55,wt); rough=mix(.85,.32,wt); h*=mix(1.,.5,wt); h+=(d1-.5)*.012;
    float ck=smoothstep(.965,.99,ridge(p*vec3(1.1,1.,1.1)+2.,4)); alb*=1.-.6*ck; h-=ck*.004; vec4 lf2=worley(p*vec3(26.,1.,26.)); float cb=step(.80,lf2.z)*smoothstep(.22*lf2.w+.05,.12*lf2.w,lf2.x); alb=mix(alb,mix(vec3(.12,.10,.08),vec3(.42,.36,.28),lf2.w),cb*.8); h+=cb*.006; }
}`;
// renders surf() into the unwrapped sheet: colour + roughness, slope + occlusion
export function bakeSurface(renderer, geo, surf = SURF, mip = true) {
  const [W, H] = geo.userData.sheet;
  const o = { depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, anisotropy: 8 };
  const mk = (type) => new THREE.WebGLRenderTarget(W, H, { ...o, type }); const a = mk(THREE.UnsignedByteType), b = mk(THREE.HalfFloatType), t1 = mk(THREE.UnsignedByteType), t2 = mk(THREE.HalfFloatType); for (const t of [t1, t2]) { t.texture.minFilter = THREE.NearestFilter; t.texture.magFilter = THREE.NearestFilter; }
  const cam = new THREE.Camera(), sc = new THREE.Scene(); renderer.autoClear = true; const old = renderer.getClearAlpha(); renderer.setClearColor(0x000000, 0);
  for (const w of [0, 1]) { const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthTest: false, vertexShader: 'attribute vec2 aPart; varying vec3 vP,vN; varying vec2 vA; void main(){ vP=position; vN=normal; vA=aPart; gl_Position=vec4(uv*2.-1.,0.,1.); }',
      fragmentShader: `varying vec3 vP,vN; varying vec2 vA; ${NOISE} ${surf} void main(){ vec3 n=normalize(vN); vec3 a; float r,h,ao; float pt=floor(vA.x+.5); surf(vP,n,pt,vA.y,a,r,h,ao);
        ${w ? `vec3 dx=dFdx(vP),dy=dFdy(vP); vec3 a2; float r2,h1,h2,ao2; surf(vP+dx,n,pt,vA.y,a2,r2,h1,ao2); surf(vP+dy,n,pt,vA.y,a2,r2,h2,ao2); vec3 c1=cross(dy,n),c2=cross(n,dx); float det=dot(dx,c1); vec3 g=(c1*(h1-h)+c2*(h2-h))/(abs(det)<1e-12?1e-12:det); float l=length(g); g*=min(1.,1.6/max(l,1e-5)); gl_FragColor=vec4(g*.5+2.,ao+1.);` : 'gl_FragColor=vec4(sqrt(clamp(a,0.,1.)),clamp(r,.02,1.)*.98+.02);'} }` });
    const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; sc.clear(); sc.add(mesh); const T = w ? t2 : t1; renderer.setRenderTarget(T); renderer.clear(); renderer.render(sc, cam);
    // spread edge texels outwards so that small mips do not bleed black
    const dil = fsMat(`uniform sampler2D t; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 c=texelFetch(t,p,0); if(c.a<.01){ for(int r=1;r<=4&&c.a<.01;r++) for(int k=0;k<8;k++){ ivec2 o=ivec2(round(vec2(cos(float(k)*.7854),sin(float(k)*.7854))*float(r))); vec4 q=texelFetch(t,clamp(p+o,ivec2(0),ivec2(${W - 1},${H - 1})),0); if(q.a>.01){ c=q; break; } } if(c.a<.01) c=${w ? 'vec4(2.,2.,2.,2.)' : 'vec4(.6,.57,.5,.8)'}; } gl_FragColor=c; }`, { t: { value: T.texture } });
    const D = w ? b : a; D.texture.generateMipmaps = mip; pass(renderer, dil, D); T.dispose(); m.dispose(); }
  renderer.setClearColor(0x000000, old); return { col: a.texture, grad: b.texture };
}

export const SHADE = /* glsl */`
${LIGHT}
vec4 shadeStd(vec3 P,vec3 N,vec3 Ng,vec3 V,vec3 alb,float rough,float metal,float ao,float loc,float cav){
  float nl=max(dot(N,uSun),0.); float sh=nl>0.&&dot(Ng,uSun)>-.05?shadowSun(P,Ng,2):0.; float F;
  float f0=mix(.04,.0,metal); float sp=ggx(N,V,uSun,max(rough,.12),.04,F); vec3 A=irr(P,N,Ng)*ao; vec3 dif=alb*(1.-metal);
  vec3 sun=uSunCol*sh; vec3 F0=mix(vec3(.04),alb,metal); float nv=max(dot(N,V),.02); vec2 eb=envBRDF(rough,nv); vec3 Rr=reflect(-V,N); float so=clamp(pow(nv+ao,exp2(-16.*rough-1.))-1.+ao,0.,1.);
  vec3 er=loc>.5?textureLod(tLocal,vec3(-Rr.x,Rr.yz),max(rough*7.-${CUBE_LOD}.,0.)).rgb:skyRad(Rr,rough*9.); vec3 es=er*(F0*eb.x+eb.y)*so*cav;
  vec3 amb=dif*A+es; vec3 dir=dif*sun*nl+sun*sp*(metal>.5?F0/.04:vec3(1.))*3.14159*.32; vec3 c=amb+dir; return vec4(fog(c,P),clamp(lum(amb)/max(lum(c),1e-4),0.,1.)); }
`;
export function bakedMaterial(tex, opt = {}) {
  return new THREE.ShaderMaterial({ side: THREE.FrontSide, uniforms: { ...G, tC: { value: tex.col }, tG: { value: tex.grad } }, defines: opt.defines || {},
    vertexShader: 'varying vec3 vP,vN; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vP,vN; varying vec2 vU; uniform sampler2D tC,tG; ${NOISE} ${SHADE}
      void main(){ vec4 c=texture(tC,vU),g=texture(tG,vU); vec3 Ng=normalize(vN),V=normalize(cameraPosition-vP); float px=length(fwidth(vP)),df=1.-smoothstep(.0012,.0045,px); vec3 gn=vec3(0.); if(df>.01){ vec3 vq=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*vP; float n1=vn(vq*430.),n2=vn(vq.yzx*430.+17.),n3=vn(vq.zxy*430.+31.),n4=vn(vq.yzx*190.+5.); c.rgb*=1.+((n1-.5)*.16+(n4-.5)*.16)*df; gn=(vec3(n1,n2,n3)-.5)*.34*df; } vec3 N=normalize(Ng-(g.rgb-2.)*2.*1.25+gn); if(dot(N,V)<.02) N=normalize(N+V*(.02-dot(N,V)));
        float in_=step(-2.31,vP.x)*step(vP.x,2.31)*step(-2.13,vP.z)*step(vP.y,2.96)*step(vP.z,.3); float fl=step(vP.y,.06)*step(.8,Ng.y); float cao=1.; if(fl>.5){ vec2 q=vP.xz,b0=vec2(1.989,-.426),b1=vec2(1.341,-1.351),dr=normalize(b1-b0); vec2 r0=q-b0,r1=q-b1,rm=q-b0-dr*clamp(dot(q-b0,dr),0.,1.13)-vec2(.07,-.03); float s0=length(vec2(dot(r0,dr)*.30,dot(r0,vec2(-dr.y,dr.x)))),s1=length(vec2(dot(r1,dr)*.30,dot(r1,vec2(-dr.y,dr.x)))); cao=(1.-.80*exp(-s0*s0*900.))*(1.-.80*exp(-s1*s1*900.))*(1.-.30*exp(-dot(rm,rm)*28.)); } vec4 o=shadeStd(vP,N,Ng,V,c.rgb*c.rgb*mix(1.,cao,.6),(c.a-.02)/.98,0.,(g.a-1.)*cao,in_*step(.5,uLocal),mix(.7,.38,fl)); gl_FragColor=pack(o.rgb,o.a); }` });
}
