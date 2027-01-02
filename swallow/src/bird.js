// The swallow, its nest and the four chicks. The bird is built anew every frame from its pose: 700 points cost nothing.
import * as THREE from 'three';
import { G, NOISE, LIGHT, GB, rng, lerp, clamp, sstep } from './common.js';
import { vn3 } from './shelter.js';
const TAU = Math.PI * 2;

/** kinds in aMat.y: 0 body, 1 wing, 2 tail, 3 mud, 4 down, 5 mouth, 6 eye. aMat.x is how much light comes through. */
export function softMaterial() { return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: G,
  vertexShader: 'attribute vec3 aCol; attribute vec4 aMat; varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=mat3(modelMatrix)*normal; vC=aCol; vM=aMat; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader: `varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; ${NOISE} ${LIGHT}
  void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float k=floor(vM.y+.5); bool top=dot(N,V)>0.; if(!top) N=-N; vec3 c=vC; float rough=.5,spec=.6,blue=0.,near=1.-smoothstep(.0008,.0042,length(fwidth(vO)));
    if(k<.5){ float n=vn(vO*vec3(900.,900.,300.)); c*=.8+.4*n; blue=vM.z; N=normalize(N+(vec3(n,vn(vO*700.+5.),0.)-.5)*.25*near); }
    else if(k<2.5){ float f=fract(vU.x),v=vU.y; float edge=smoothstep(.0,.10,f)*smoothstep(1.,.86,f); float shaft=smoothstep(.10,.03,abs(f-.72)); float barb=vn(vec3(vU.x*60.,v*22.+f*6.,1.));
      if(top){ c=mix(vec3(.012,.018,.046),vec3(.030,.030,.036),smoothstep(.35,.9,v)*(k<1.5?1.:.4)); blue=mix(1.,.35,smoothstep(.3,.9,v)); if(k<1.5){ float q=abs(f-.5)*.16; for(int i=0;i<3;i++){ float e=v-(.20+.15*float(i))+q; c*=1.-.55*smoothstep(-.035,0.,e)*smoothstep(.012,0.,e)*near; } } }
      else { c=k<1.5?mix(vec3(.52,.40,.29),vec3(.085,.078,.074),smoothstep(.22,.42,v+.10*vn(vec3(vU.x*2.,0.,0.)))):vec3(.060,.056,.056); rough=.7; }
      if(k>1.5&&vM.w>.5) c=mix(c,vec3(.50,.47,.43),smoothstep(.13,.08,length(vec2((f-.52)*.32,v-.62)))*(top?.55:.9));
      c*=mix(1.,.45+.65*edge,near*.9)*(1.-.35*shaft*near)*(.86+.28*barb); rough+=.1*(1.-edge); }
    else if(k<3.5){ vec3 q=vO*70.; vec4 w=worley(q); float h=smoothstep(.75,.1,w.x); c*=mix(.42,1.15,h)*(.75+.5*w.z)*(.8+.4*vn(vO*600.)); N=normalize(N+(vec3(vn(q*1.7),vn(q*1.7+9.),vn(q*1.7+4.))-.5)*.9); rough=.95; spec=.1; }
    else if(k<4.5){ float n=vn(vO*vec3(700.,260.,700.)); c*=.6+.8*n; N=normalize(N+(vec3(n,vn(vO*500.+3.),vn(vO*500.+8.))-.5)*.9); rough=.9; spec=.15; }
    else if(k<5.5){ rough=.45; spec=.5; } else { rough=.08; spec=1.6; }
    float nl=dot(N,uSun),sh=shadowSun(vP+uSun*.02,N*.1,1); vec3 S=uSunCol*sh; vec3 A=irr(vP,N,N),B=irr(vP,-N,N); float F; float sp=ggx(N,V,uSun,rough,.04,F)*spec; vec3 R=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),4.);
    vec3 o=c*(S*max(nl,0.)+A)+vC*vM.x*(S*(max(-nl,0.)*.9+.06)+B*.5)*vec3(1.05,.70,.45); vec3 env=skyRad(vec3(R.x,abs(R.y)*.7+.1,R.z),rough*8.);
    o+=env*(.03+.35*fr)*spec*(1.-blue*.3)+S*sp*max(nl,0.)*.9; o+=blue*vec3(.10,.23,.80)*(env*.22*(.35+fr)+S*pow(max(dot(N,normalize(V+uSun)),0.),14.)*.55);
    if(k<2.5) o+=uBirdLift*c*1.6*(A+.12);
    gl_FragColor=pack(fog(o,vP),clamp(lum(c*A)/max(lum(o),1e-4),0.,1.)*(k>2.5?1.:.3)); }` }); }

// ---------- the swallow: beak to -Z, up +Y, in metres of life, then SIZE times that
export const SIZE = 1.42;
const RINGS = [[-.0905, .0005, .0004, -.001], [-.083, .0032, .0028, -.0005], [-.0765, .0075, .0066, .0002], [-.069, .0125, .0118, .0012], [-.058, .0152, .0150, .002], [-.045, .0150, .0152, .001], [-.030, .0172, .0172, 0], [-.012, .0188, .0190, -.001], [.008, .0178, .0180, -.001], [.026, .0140, .0140, 0], [.041, .0092, .0088, .0012], [.054, .0052, .0040, .002]];
const L = .168, W = [[0, -.022, .037], [.2, -.030, .034], [.38, -.034, .029], [.52, -.028, .030], [.68, -.012, .036], [.84, .012, .044], [1, .050, .0545]], cut = (u, k) => { let i = 0; while (i < W.length - 2 && u > W[i + 1][0]) i++; const t = (u - W[i][0]) / (W[i + 1][0] - W[i][0]), a = W[Math.max(0, i - 1)][k], b = W[i][k], c = W[i + 1][k], d = W[Math.min(W.length - 1, i + 2)][k]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); };
const BLUE = [.011, .017, .045], RUST = [.36, .075, .028], CREAM = [.64, .52, .38], NIGHT = [.018, .020, .034];
const FEATHERS = 15, NS = FEATHERS * 4, NC = 5;
export class Swallow {
  constructor(mat) {
    const g = this.g = new GB(), n = 14; // body: rings of 14; the colours go with the place on it
    for (const [z, w, h, y] of RINGS) for (let k = 0; k <= n; k++) { const a = k / n * TAU, x = Math.cos(a), s = Math.sin(a), up = s > -.02, col = z < -.079 ? [.02, .018, .018] : z < -.071 ? RUST : up ? BLUE : z < -.047 ? RUST : z < -.034 ? NIGHT : CREAM; g.v([x * w, y + s * h, z], [x, s, z < -.06 ? -.5 : z > .03 ? .25 : 0], col, [k / n, z], [0, 0, up && z > -.071 ? 1 : 0, 0]); }
    for (let i = 0; i < RINGS.length - 1; i++) for (let k = 0; k < n; k++) { const a = i * (n + 1) + k; g.quad(a, a + 1, a + n + 2, a + n + 1); }
    for (const s of [-1, 1]) { const c = [s * .0122, .0052, -.0655]; g.grid(8, 5, (u, v) => { const a = u * TAU, b = v * Math.PI, q = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)]; return { p: q.map((e, i) => c[i] + e * .0026), n: q, c: [.006, .005, .005], m: [0, 6] }; }); }
    this.wing0 = g.count; for (const s of [-1, 1]) { const b = g.count; for (let i = 0; i <= NS; i++) for (let j = 0; j <= NC; j++) g.v([0, 0, 0], [0, 1, 0], [.23, .15, .10], [i / NS * FEATHERS * .9999, j / NC], [.24 * (j / NC), 1, 0, 0]); for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) { const a = b + i * (NC + 1) + j, q = [a, a + 1, a + NC + 2, a + NC + 1]; s > 0 ? g.quad(...q) : g.quad(...q.reverse()); } }
    this.tail0 = g.count; for (const s of [-1, 1]) for (let f = 0; f < 6; f++) { const b = g.count; for (let i = 0; i <= 6; i++) for (let j = 0; j < 2; j++) g.v([0, 0, 0], [0, 1, 0], [.26, .14, .08], [j ? .98 : .02, i / 6], [.35, 2, 0, f < 5 ? 1 : 0]); for (let i = 0; i < 6; i++) g.quad(b + i * 2, b + i * 2 + 1, b + i * 2 + 3, b + i * 2 + 2); }
    this.mesh = new THREE.Mesh(g.build(), mat); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.pos = this.mesh.geometry.attributes.position; this.nor = this.mesh.geometry.attributes.normal; this.pos.setUsage(THREE.DynamicDrawUsage); this.nor.setUsage(THREE.DynamicDrawUsage); this.phase = 0; this.beat = 0; this.pose({});
  }
  /** flap: angle of the beat, amp: how wide, fold 0..1, spread of the tail 0..1, bend of the tail, twist */
  pose({ flap = 0, amp = 0, fold = 0, spread = 0, bend = 0, twist = 0, sit = 0 }) {
    const P = this.pos.array, N = this.nor.array; let o = this.wing0 * 3;
    for (const s of [-1, 1]) { let x = .009, y = .0085, z = -.006; const start = o, up = Math.sin(flap), f1 = amp * .75 * up + .10 - fold * .12 + twist * s * .10, f2 = amp * .85 * Math.sin(flap - .95) - .05 - fold * .10, lift = amp * .30 * Math.max(0, Math.cos(flap)), w1 = .02 + fold * .86 + lift * .5 + sit * .55, w2 = .04 + fold * .42 + lift + sit * .20, ds = L / NS;
      for (let i = 0; i <= NS; i++) { const u = i / NS, w = sstep(.26, .52, u), a = w1 * (1 - w * .25) + w2 * w, b = f1 + f2 * w - .16 * u * u * (1 - amp * .5), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
        const fr = i % 4 / 2 - 1, tip = (.62 - fr * fr) * (.0030 + .0042 * u), l0 = cut(u, 1) * (1 - sit * .3), l1 = cut(u, 2) * (1 - sit * .3) + (u > .05 && u < .99 ? tip : 0);
        for (let j = 0; j <= NC; j++) { const v = j / NC, c = lerp(l0, l1, v), cam = .0055 * Math.sin(Math.PI * Math.pow(v, .7)) * (1 - u) - .0035 * v * (1 - u * .5); P[o] = s * (x - c * sa * cb); P[o + 1] = y + cam - c * sa * sb; P[o + 2] = z + c * ca; const slope = (.5 - v) * .28 * (1 - u * .6); N[o] = -s * sb; N[o + 1] = cb; N[o + 2] = -slope; o += 3; }
        x += ca * cb * ds; y += ca * sb * ds; z += sa * ds; } }
    for (const s of [-1, 1]) for (let f = 0; f < 6; f++) { const a = s * (.02 + f / 5 * lerp(.20, .62, spread)), len = f < 5 ? .046 + .0065 * f : .108, bx = s * f * .0006, ca = Math.cos(a), sa = Math.sin(a); for (let i = 0; i <= 6; i++) { const t = i / 6, w = f < 5 ? .0052 * (t < .85 ? 1 : .62) : lerp(.0050, .0008, sstep(.30, .72, t)); const d = t * len, dy = -.03 * bend * t * t - .004 * t * t + (5 - f) * .00035 + twist * s * f * .0011 * t; for (const e of [-1, 1]) { P[o] = bx + sa * d + e * w * ca * s; P[o + 1] = .0025 + dy; P[o + 2] = .044 + ca * d - e * w * sa * s; N[o] = s * f * .03; N[o + 1] = 1; N[o + 2] = .08 * bend; o += 3; } } }
    this.pos.needsUpdate = this.nor.needsUpdate = true;
  }
  /** Beats on its own: hard when it climbs, turns or carries, still when the wings are folded or it falls gently. */
  fly(dt, s) { const work = clamp(.34 + s.pitch * 1.25 + Math.abs(s.bank) * .30 + s.load * .30 - s.fold * 1.2 + (s.hover || 0), 0, 1), burst = clamp(work + .42 * Math.sin(this.beat * .9) - .12, 0, 1); this.beat += dt; this.amp = lerp(this.amp || 0, burst, 1 - Math.exp(-dt * 8)); this.phase += dt * lerp(26, 52, burst) * (s.hover ? 1.2 : 1);
    this.pose({ flap: this.phase, amp: this.amp * (s.hover ? 1.15 : .95), fold: s.fold, spread: clamp(Math.abs(s.bank) * .7 + (s.hover || 0) + Math.max(0, s.pitch) * .3), bend: s.pitch * .9 + (s.hover || 0), twist: s.bank }); }
  place(m) { this.mesh.matrix.copy(m); this.mesh.matrixWorld.copy(m); }
}
/** The place of a bird: where it is, where it looks, how it leans. */
export function stand(m, p, yaw, pitch, roll, size = SIZE) { const c = Math.cos(pitch), f = new THREE.Vector3(Math.sin(yaw) * c, Math.sin(pitch), -Math.cos(yaw) * c), r = new THREE.Vector3(Math.cos(yaw), 0, Math.sin(yaw)), u = new THREE.Vector3().crossVectors(r, f), a = Math.cos(roll), b = Math.sin(roll), R = r.clone().multiplyScalar(a).addScaledVector(u, -b), U = u.multiplyScalar(a).addScaledVector(r, b); m.makeBasis(R.multiplyScalar(size), U.multiplyScalar(size), f.multiplyScalar(-size)); m.setPosition(p[0], p[1], p[2]); return m; }

// ---------- the nest and those who sit in it
export const CUP = [.525, 2.475, -2.115];
export function nest(mat) {
  const g = new GB(), R = rng(5), mud = [.20, .145, .095], bump = (x, y, z) => (vn3(x * 46, y * 46, z * 46) - .4) * .020 + (vn3(x * 110, y * 110, z * 110) - .5) * .007, e = .004;
  const out = (u, v) => { const a = u * Math.PI, b = v * Math.PI * .5, r = Math.cos(b) ** .62; let x = Math.cos(a) * .128 * r, z = Math.sin(a) * .112 * r, y = .035 - Math.sin(b) * .135; const k = 1 + bump(x, y, z) / .11; return [x * k, y * (y < 0 ? k : 1), z * k]; }, inn = (u, v) => { const a = u * Math.PI, r = 1 - v; return [Math.cos(a) * .110 * r, .035 - .055 * Math.sin(v * 1.57) + (v < .05 ? .004 : 0), Math.sin(a) * .094 * r]; };
  for (const [f, flip] of [[out, 0], [inn, 1]]) g.grid(44, 22, (u, v) => { const p = f(u, v), a = f(Math.min(1, u + e), v), b = f(Math.max(0, u - e), v), c = f(u, Math.min(1, v + e)), d = f(u, Math.max(0, v - e)), A = a.map((q, i) => q - b[i]), B = c.map((q, i) => q - d[i]); let n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l); if (flip ? n[1] < 0 : n[0] * p[0] + n[2] * p[2] + (p[1] - .02) * n[1] < 0) n = n.map(q => -q); return { p, n, c: flip ? mud.map(q => q * .45) : mud, m: [0, 3] }; });
  for (let i = 0; i < 26; i++) { const a = R() * Math.PI, y = .03 - R() * .09, r = .118, p = [Math.cos(a) * r, y, Math.sin(a) * r * .9], d = [(R() - .5) * .09, -.02 - R() * .05, .012 + R() * .02]; g.tube([p, p.map((q, k) => q + d[k] * .5 + (k === 2 ? .006 : 0)), p.map((q, k) => q + d[k])], .0009, 4, [.46, .34, .16], [.1, 5]); }
  const m = new THREE.Mesh(g.build(), mat); m.position.set(...CUP); return m;
}
const ball = (g, c, r, col, m, sy = 1, sz = 1, nu = 14, nv = 9) => g.grid(nu, nv, (u, v) => { const a = u * TAU, b = v * Math.PI, q = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)]; return { p: [c[0] + q[0] * r, c[1] + q[1] * r * sy, c[2] + q[2] * r * sz], n: q, c: typeof col === 'function' ? col(q) : col, m }; });
export class Chick {
  constructor(mat, i) {
    this.i = i; this.group = new THREE.Group(); this.home = [CUP[0] + [-.078, -.027, .026, .078][i], CUP[1] + .048, CUP[2] + [.052, .066, .066, .052][i]]; this.group.position.set(...this.home); this.group.scale.setScalar(1.12);
    const h = new GB(); ball(h, [0, -.030, -.004], .027, [.15, .12, .11], [0, 4], 1.25, 1); ball(h, [0, 0, 0], .0225, q => q[2] > .35 && q[1] < .15 ? [.42, .19, .10] : [.085, .078, .085], [0, 4], .94, 1); const R = rng(20 + i); for (let k = 0; k < 16; k++) { const a = R() * TAU, r = R() * .013; h.ribbon([[Math.cos(a) * r, .019, Math.sin(a) * r - .004], [Math.cos(a) * r * 1.5, .026, Math.sin(a) * r * 1.5 - .005], [Math.cos(a) * r * 2.1, .031 + R() * .006, Math.sin(a) * r * 2.1 - .006]], t => .0006 * (1 - t * .7), [1, 0, 0], [.30, .28, .27], [.3, 4]); }
    this.head = new THREE.Mesh(h.build(), mat);
    // the mouth: a wide yellow rim round an orange throat; opened by stretching it
    const m = new GB(), N = 28, rim = (a, r, z) => { const c = Math.cos(a), s = Math.sin(a), k = 1 / (Math.abs(c) ** 1.35 + Math.abs(s) ** 1.35) ** (1 / 1.35); return [c * k * .0185 * r, s * k * .0175 * r, z]; };
    for (const [r0, z0, r1, z1, c0, c1] of [[.72, .010, 1, .024, [.70, .34, .05], [.86, .56, .10]], [1, .024, .84, .0265, [.92, .64, .13], [.92, .60, .11]], [.84, .0265, .30, .012, [.88, .24, .05], [.42, .045, .02]], [.30, .012, 0, .006, [.42, .045, .02], [.10, .010, .008]]]) m.grid(N, 1, (u, v) => { const a = u * TAU; return { p: rim(a, v ? r1 : r0, v ? z1 : z0), n: [Math.cos(a) * .4, Math.sin(a) * .4, .85], c: v ? c1 : c0, m: [.55, 5] }; });
    this.mouth = new THREE.Mesh(m.build(), mat); this.mouth.position.set(0, -.002, .003);
    const e = new GB(); for (const s of [-1, 1]) ball(e, [s * .0165, .006, .0125], .0038, [.007, .006, .006], [0, 6], 1, 1, 8, 6); this.eyes = new THREE.Mesh(e.build(), mat); this.group.add(this.head, this.mouth, this.eyes); this.open = 0; this.reach = 0; this.sleep = 0; this.gulp = 0;
  }
  /** near: 0..1 how close the parent is; sated: it has had enough and sleeps */
  live(dt, t, near, sated, turnTo) { const k = 1 - Math.exp(-dt * 7), i = this.i, call = .5 + .5 * Math.sin(t * 9.5 + i * 1.9) * Math.sin(t * 1.3 + i), want = sated ? 0 : clamp(near * 1.5) * (.82 + .18 * Math.sin(t * 21 + i)) + (1 - near) * .32 * Math.max(0, call - .35); this.gulp = Math.max(0, this.gulp - dt * 5); this.open += ((this.gulp > .35 ? .05 : want) - this.open) * (1 - Math.exp(-dt * 16)); this.reach += ((sated ? 0 : .25 + .75 * near) - this.reach) * k; this.sleep += ((sated ? 1 : 0) - this.sleep) * (1 - Math.exp(-dt * 1.6));
    const s = this.sleep, w = Math.sin(t * (13 + i) + i * 2) * .0022 * near * (1 - s); this.group.position.set(this.home[0] + w, this.home[1] + .026 * this.reach + .006 * s + Math.sin(t * 2.1 + i) * .0014, this.home[2] + .012 * this.reach + .016 * s); this.group.rotation.set(-.55 * this.reach * (1 - s) + .22 * s, turnTo * (1 - s) + (i - 1.5) * .22 * s, (i - 1.5) * .10 * s + Math.sin(t * 3 + i * 2) * .05 * (1 - s)); this.mouth.scale.set(1 - .12 * this.open, .13 + 1.0 * this.open, 1 + .15 * this.open); this.eyes.scale.set(1, 1 - .86 * s, 1); }
}
