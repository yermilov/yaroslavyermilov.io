import * as THREE from 'three';
import { G, NOISE, GB, rng, lerp, clamp } from './common.js';
import { Q } from './quality.js';
import { Atlas, box, bakeSurface, bakedMaterial, SHADE, FIN } from './shelter.js';
import { CAR_GLSL } from './cars.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const WOOD = /* glsl */`
void surf(vec3 p,vec3 n,float part,float e,out vec3 alb,out float rough,out float h,out float ao){
  vec3 q=vec3(p.x*1.6+part*13.,p.y*26.,p.z*26.); float w=fbm(vec3(p.x*2.,p.y*7.,p.z*7.)+part*5.,3); float g1=fbm(q+w*3.,4),g2=fbm(q*vec3(3.,4.5,4.5),3),ln=fbm(vec3(p.x*5.,p.y*190.,p.z*190.)+part,3);
  vec3 wd=mix(vec3(.155,.120,.085),vec3(.40,.315,.215),g1*.75+g2*.35-.05); wd*=.62+.7*ln; float gray=fbm(p*vec3(2.,9.,9.)+part*3.,4); wd=mix(wd,vec3(lum3(wd))*vec3(1.02,1.,.95),smoothstep(.35,.65,gray)*.65);
  float cr=smoothstep(.70,.80,fbm(vec3(p.x*1.1,p.y*42.,p.z*42.)+part*7.,3)); wd*=1.-.78*cr; h=ln*.0012+g2*.0010-cr*.0035;
  float c=fbm(vec3(p.x*4.2,p.y*16.,p.z*16.)+part*9.,5)*.80+(fbm(vec3(p.x*26.,p.y*80.,p.z*80.),3)-.5)*.42+(fbm(p*1.3+part*2.,2)-.5)*.35+e*.13; float bare=smoothstep(.475,.49,c),rim=smoothstep(.45,.475,c)*(1.-bare);
  vec3 gr=mix(vec3(.030,.115,.058),vec3(.085,.215,.115),fbm(p*vec3(7.,20.,20.)+4.,3)); gr=mix(gr,vec3(.26,.34,.24),smoothstep(.60,.8,g2)*.4); gr*=.85+.3*ln; gr=mix(gr,gr*1.5,rim*.6);
  float old=smoothstep(.60,.66,fbm(vec3(p.x*6.,p.y*30.,p.z*30.)+50.+part,4)); wd=mix(wd,vec3(.36,.39,.31)*(.7+.5*ln),old*.35);
  alb=mix(gr,wd,bare); alb*=1.-.38*smoothstep(.52,.49,c)*bare; h+=(1.-bare)*.0011; rough=mix(.48,.86,bare); ao=1.-cr*.5; alb*=.86+.25*vn(p*300.);
}`.replace('void surf', 'float lum3(vec3 c){ return dot(c,vec3(.3,.6,.1)); }\nvoid surf');

export function bench(renderer) {
  const at = new Atlas(Q.wood), dens = 600; const x0 = -1.98, x1 = 1.02;
  box(at, 1, V(x0, .405, -1.93), V(x1, .45, -1.60), dens, .05, .35, 1.5); const g1 = at.build(); // seat board
  const at2 = new Atlas(Q.wood); box(at2, 2, V(x0 + .02, -.055, -.017), V(x1 - .01, .055, .017), dens, .05, .35, 1.5); box(at2, 3, V(x0 + .035, -.055, -.017), V(x1 - .025, .055, .017), dens, .05, .35, 1.5); const g2 = at2.build();
  const m1 = bakedMaterial(bakeSurface(renderer, g1, WOOD)), m2 = bakedMaterial(bakeSurface(renderer, g2, WOOD)); const grp = new THREE.Group(); grp.add(new THREE.Mesh(g1, m1));
  // two back boards: split the second sheet by part and tilt it
  const pos = g2.attributes.position, nor = g2.attributes.normal, part = g2.attributes.aPart, v = V(0, 0, 0); for (let i = 0; i < pos.count; i++) { const k = part.getX(i) > 2.5 ? 1 : 0, M = new THREE.Matrix4().makeRotationX(-.16); v.fromBufferAttribute(pos, i).applyMatrix4(M); pos.setXYZ(i, v.x, v.y + (k ? .755 : .605), v.z - (k ? 2.035 : 2.012)); v.fromBufferAttribute(nor, i).applyMatrix4(M); nor.setXYZ(i, v.x, v.y, v.z); } pos.needsUpdate = nor.needsUpdate = true; g2.computeBoundingSphere();
  grp.add(new THREE.Mesh(g2, m2)); return grp;
}

// painted metal, chrome, rubber, leather, poles: vertex colour + (roughness, metal, kind)
export function hardMaterial() {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: G, vertexShader: 'attribute vec3 aCol; attribute vec4 aMat; varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=mat3(modelMatrix)*normal; vC=aCol; vM=aMat; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vP,vN,vC,vO; varying vec4 vM; varying vec2 vU; ${NOISE} ${SHADE}
      void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 Ng=N; vec3 c=vC; float r=vM.x,m=vM.y,k=floor(vM.z+.5); float px=length(fwidth(vP)); float d=1.-smoothstep(.0015,.006,px); vec3 glow=vec3(0.);
        float a=fbm(vO*22.,3),b=mix(.5,fbm(vO*95.,3),d); vec3 rust=mix(vec3(.13,.052,.020),vec3(.27,.125,.045),b);
        if(k<.5){ float t=smoothstep(.66,.73,a*.6+b*.4)*.6; c=mix(c,rust*.6,t); r=mix(r+.14*a,.9,t); c=mix(c,vec3(.15,.12,.09),smoothstep(.45,.80,a)*.10+max(N.y,0.)*.06); }
        else if(k<1.5){ float t=smoothstep(.50,.66,a*.55+b*.45)*.85; c=mix(c,rust*.8,t); m=mix(m,.1,t); r=mix(r+b*.15,.85,t); }
        else if(k<2.5){ c*=.75+.5*b; c=mix(c,vec3(.20,.16,.115),smoothstep(.35,.7,a)*.45); if(vM.w>.5){ float s=abs(fract(vU.y*62.)-.5),e=abs(fract(vU.x*8.)-.5); float g=smoothstep(.10,.2,s)*smoothstep(.08,.16,e); c*=.45+.55*g; } }
        else if(k<3.5){ c*=.68+.55*a; c=mix(c,c*.45,smoothstep(.55,.7,b)*.6); r+=.2*b; }
        else if(k<4.5){ vec2 q=fract(vU*vec2(10.,6.))-.5; c*=.7+.6*smoothstep(.5,.1,length(q)); }
        else if(k<5.5){ c=rust*(.7+.8*a); }
        else if(k<6.5){ float g=fbm(vec3(vO.x*30.,vO.y*1.4,vO.z*30.),4),g2=fbm(vec3(vO.x*110.,vO.y*3.,vO.z*110.),3); c*=.45+.75*g+.35*g2; c*=1.-.6*smoothstep(.66,.74,g2); c=mix(c,vec3(.05,.042,.035),smoothstep(1.4,.0,vO.y)*.5); N=normalize(N+(vec3(g2,0.,g)-.5)*.5); }
        ${CAR_GLSL}
        N=normalize(N+(vec3(vn(vO*300.),vn(vO*300.+7.),vn(vO*300.+13.))-.5)*.22*d*(k>2.5&&k<3.5?1.6:.5));
        float lc=step(.5,uLocal)*step(-2.6,vP.x)*step(vP.x,2.6)*step(vP.z,.3)*step(-2.2,vP.z); vec4 o=shadeStd(vP,N,Ng,V,c,clamp(r,.05,1.),m,1.,lc,1.); gl_FragColor=pack(o.rgb+glow,o.a); }` });
}

const sm01 = t => t * t * (3 - 2 * t);
export function bicycle() {
  const g = new GB(), BLK = [.016, .015, .015], P = [.30, 0, 0], CH = [.50, .47, .42], C = [.30, 1, 1], RUB = [.030, .027, .025], RB = [.85, 0, 2], ST = [.33, .30, .27], S = [.45, .8, 1];
  const arcPts = (c, r, a0, a1, n, z = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, z]; });
  const FA = [.60, .352], RA = [-.53, .352], BB = [-.07, .285]; const d2r = Math.PI / 180;
  function wheel(c, front) {
    const ring = (r, tr, seg, col, mat, sx = 1, prof) => { const n = 72; g.grid(n, seg, (u, v) => { const a = u * 2 * Math.PI, b = v * 2 * Math.PI, cr = Math.cos(b) * tr, sz = Math.sin(b) * tr * sx; return { p: [c[0] + Math.cos(a) * (r + cr), c[1] + Math.sin(a) * (r + cr), sz], n: [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)], c: col, u: [v, u * 2.1], m: mat }; }); };
    ring(.3335, .0185, 12, RUB, [.85, 0, 2, 1], 1.0); ring(.313, .0085, 8, [.40, .34, .28], [.42, .9, 1], 1.7);
    const hr = front ? .017 : .030, hz = front ? .032 : .036; g.tube([[c[0], c[1], -.055], [c[0], c[1], -hz], [c[0], c[1], -hz + .001], [c[0], c[1], -hz + .006], [c[0], c[1], -hz + .007], [c[0], c[1], hz - .007], [c[0], c[1], hz - .006], [c[0], c[1], hz - .001], [c[0], c[1], hz], [c[0], c[1], .055]], t => { const i = Math.round(t * 9); return [.008, .008, hr + .008, hr + .008, hr * .75, hr * .75, hr + .008, hr + .008, .008, .008][i]; }, 12, ST, [.5, .7, 1]);
    for (const s of [-1, 1]) g.tube([[c[0], c[1], s * .055], [c[0], c[1], s * .072]], .0095, 6, ST, [.5, .8, 1], true);
    const n = 36; for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, t = Math.floor(i / 2) % 2 ? 1 : -1, ar = i / n * 2 * Math.PI, ah = ar + t * 1.05; g.tube([[c[0] + Math.cos(ah) * (hr + .004), c[1] + Math.sin(ah) * (hr + .004), s * hz * .95], [c[0] + Math.cos(ar) * .307, c[1] + Math.sin(ar) * .307, s * .003]],   .00150, 4, [.42, .38, .33], [.45, .9, 1]); }
    { const a = -1.2; g.tube([[c[0] + Math.cos(a) * .306, c[1] + Math.sin(a) * .306, 0], [c[0] + Math.cos(a) * .272, c[1] + Math.sin(a) * .272, 0]], .003, 6, ST, S, true); } }
  function fender(c, a0, a1, r, w) { const n = 40; for (const o of [0, 1]) g.grid(n, 6, (u, v) => { const a = lerp(a0, a1, u), k = v * 2 - 1, dr = -Math.pow(Math.abs(k), 2.2) * .016 - o * .0014, rr = r + dr, nz = Math.sign(k) * Math.pow(Math.abs(k), 1.3) * .8, l = Math.hypot(1, nz), s = o ? -1 : 1; const tail = c === RA && a > 172 * d2r; return { p: [c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr, k * w], n: [s * Math.cos(a) / l, s * Math.sin(a) / l, s * nz / l], c: tail ? [.42, .39, .35] : BLK, m: tail ? [.42, .85, 1] : [.26, 0, 0] }; }); }
  const rod = (a, b, r = .004, col = BLK, m = P, s = 6) => g.tube([a, b], r, s, col, m, true);
  // rear half
  wheel(RA, false); fender(RA, 48 * d2r, 206 * d2r, .378, .029); for (const s of [-1, 1]) { rod([RA[0], RA[1], s * .062], [RA[0] + Math.cos(196 * d2r) * .372, RA[1] + Math.sin(196 * d2r) * .372, s * .027], .0026, ST, S); rod([RA[0], RA[1], s * .062], [RA[0] + Math.cos(150 * d2r) * .372, RA[1] + Math.sin(150 * d2r) * .372, s * .027], .0026, ST, S); }
  const seatTop = [-.265, .775], headB = [.397, .672], headT = [.338, .822];
  const tube = (a, b, r, s = 12) => g.tube([[a[0], a[1], 0], [b[0], b[1], 0]], r, s, BLK, P, true);
  tube(BB, seatTop, .0150); tube([-.258, .752], [.352, .786], .0140); tube(BB, [.388, .695], .0158); tube(headB, headT, .0185); rod([BB[0], BB[1], -.036], [BB[0], BB[1], .036], .023, BLK, P, 14);
  for (const p of [headB, headT]) g.tube([[p[0], p[1], 0], [p[0] - .006, p[1] + .015, 0]], .0225, 14, CH, C, true);
  for (const s of [-1, 1]) { g.tube([[-.258, .752, s * .012], [-.30, .69, s * .034], [RA[0], RA[1], s * .060]], .0072, 8, BLK, P); g.tube([[BB[0], BB[1], s * .022], [-.20, .302, s * .040], [RA[0], RA[1], s * .060]], .0088, 8, BLK, P); }
  // saddle post, saddle, springs
  g.tube([[seatTop[0], seatTop[1], 0], [-.303, .868, 0]], .0125, 10, CH, C); g.tube([[seatTop[0] + .003, seatTop[1] - .02, 0], [seatTop[0], seatTop[1] + .004, 0]], .0185, 12, CH, C, true);
  const sx = -.33, sy = .925, LEA = [.046, .020, .011];
  g.grid(22, 14, (u, v) => { const t = u, k = v * 2 - 1; const w = lerp(.104, .021, sm01(clamp((t - .20) / .55))) * Math.pow(Math.min(1, t / .20 + .001), .42) * (t > .93 ? Math.sqrt(Math.max(.03, (1 - t) / .07)) : 1); const a = k * 1.95; const ca = Math.cos(Math.min(Math.abs(a), 1.571)), side = Math.sin(Math.min(Math.abs(a), 1.571)) * Math.sign(a), drop = Math.max(0, Math.abs(a) - 1.571) * (.05 + .07 * sm01(clamp(t / .5))); const x = sx - .135 + t * .285, y = sy + .016 * Math.cos((t - .02) * 4.6) + ca * .034 - .010 - drop - (t > .9 ? (t - .9) * .10 : 0) - .008; return { p: [x, y, side * w], n: (() => { const n = [t < .06 ? -.8 : t > .93 ? .8 : 0, Math.max(.15, ca), side * .95]; const l = Math.hypot(...n); return n.map(q => q / l); })(), c: LEA, m: [.38, 0, 3] }; });
  for (const s of [-1, 1]) { const h = [], N = 60; for (let i = 0; i <= N; i++) { const a = i / N * 5 * 2 * Math.PI; h.push([sx - .098 + Math.cos(a) * .017, sy - .062 + i / N * .056, s * .066 + Math.sin(a) * .017]); } g.tube(h, .0030, 5, ST, S); rod([sx - .098, sy - .063, s * .066], [-.300, .868, s * .012], .0045, ST, S); rod([-.300, .868, s * .012], [sx + .135, sy - .012, s * .010], .0040, ST, S); } rod([sx - .098, sy - .063, -.075], [sx - .098, sy - .063, .075], .0045, ST, S);
  // rack
  { const y = .758; const loop = [[-.29, y, -.052], [-.60, y, -.060], [-.735, y, -.056], [-.75, y, 0], [-.735, y, .056], [-.60, y, .060], [-.29, y, .052]]; g.tube(loop, .0048, 6, BLK, P); for (const z of [-.022, .022]) rod([-.285, y, z], [-.745, y, z], .0036); for (const x of [-.31, -.46, -.61]) rod([x, y, -.055], [x, y, .055], .0036); for (const s of [-1, 1]) { rod([-.66, y, s * .058], [RA[0], RA[1] + .012, s * .066], .0042); rod([-.40, y, s * .057], [RA[0] + .01, RA[1] + .012, s * .066], .0040); rod([-.29, y, s * .050], [-.272, .735, s * .014], .0040); } g.tube([[-.42, y + .012, -.035], [-.66, y + .016, -.03], [-.67, y + .016, .03], [-.42, y + .012, .035]], .003, 5, ST, S); }
  // reflector
  { const a = 186 * d2r, c = [RA[0] + Math.cos(a) * .384, RA[1] + Math.sin(a) * .384 + .02, 0]; rod(c, [c[0] - .010, c[1] - .001, 0], .0245, [.30, .28, .25], S, 18); const e = g.v([c[0] - .0115, c[1], 0], [-1, 0, 0], [.42, .012, .010], [.5, .5], [.15, 0, 4]); const o = g.count; for (let i = 0; i <= 18; i++) { const t = i / 18 * 2 * Math.PI; g.v([c[0] - .0108, c[1] + Math.sin(t) * .0215, Math.cos(t) * .0215], [-1, 0, 0], [.42, .012, .010], [Math.cos(t) * .5 + .5, Math.sin(t) * .5 + .5], [.15, 0, 4]); } for (let i = 0; i < 18; i++) g.tri(e, o + i, o + i + 1); }
  // cranks, chain
  { const z = .044, n = 44; g.grid(n * 2, 1, (u, v, i) => { const a = u * 2 * Math.PI, r = v ? (i % 2 ? .090 : .0945) : .074; return { p: [BB[0] + Math.cos(a) * r, BB[1] + Math.sin(a) * r, z], n: [0, 0, 1], c: ST, m: S }; }); for (let k = 0; k < 5; k++) { const a = k / 5 * 2 * Math.PI + .3; rod([BB[0] + Math.cos(a) * .015, BB[1] + Math.sin(a) * .015, z], [BB[0] + Math.cos(a) * .078, BB[1] + Math.sin(a) * .078, z], .006, ST, S); }
    const ca = -100 * d2r; for (const s of [-1, 1]) { const a = s > 0 ? ca + Math.PI : ca, e = [BB[0] + Math.cos(a) * .168, BB[1] + Math.sin(a) * .168]; g.tube([[BB[0], BB[1], s * .058], [lerp(BB[0], e[0], .5), lerp(BB[1], e[1], .5), s * .062], [e[0], e[1], s * .066]], t => lerp(.0135, .0095, t), 8, ST, S, true); rod([BB[0], BB[1], s * .036], [BB[0], BB[1], s * .068], .016, ST, S, 10); const zc = s * .118; for (const q of [-1, 1]) g.grid(1, 1, (u, v) => ({ p: [e[0] + q * .031 + 0, e[1] + (v - .5) * .022, zc + (u - .5) * .088], n: [q, 0, 0], c: RUB, m: RB })); for (const q of [-1, 1]) { g.grid(1, 1, (u, v) => ({ p: [e[0] + q * lerp(.012, .031, v), e[1] + .011, zc + (u - .5) * .088], n: [0, 1, 0], c: RUB, m: RB })); g.grid(1, 1, (u, v) => ({ p: [e[0] + q * lerp(.012, .031, v), e[1] - .011, zc + (u - .5) * .088], n: [0, -1, 0], c: RUB, m: RB })); } rod([e[0], e[1], s * .07], [e[0], e[1], s * .165], .008, ST, S, 8); }
    const sp = .036; g.tube([[BB[0] - .005, BB[1] + .092, z], [RA[0], RA[1] + sp, z]], .0042, 4, [.10, .075, .055], [.6, .5, 1]); g.tube([[BB[0] - .005, BB[1] - .092, z], [lerp(BB[0], RA[0], .5), lerp(BB[1] - .092, RA[1] - sp, .5) - .008, z], [RA[0], RA[1] - sp, z]], .0042, 4, [.10, .075, .055], [.6, .5, 1]); g.tube(arcPts(RA, sp, Math.PI / 2, 1.5 * Math.PI, 8, z), .0042, 4, [.10, .075, .055], [.6, .5, 1]); }
  // front half, turned a little about the steering axis
  const mark = g.count; wheel(FA, true); fender(FA, 32 * d2r, 205 * d2r, .378, .028); for (const s of [-1, 1]) for (const a of [60, 192]) rod([FA[0], FA[1], s * .058], [FA[0] + Math.cos(a * d2r) * .372, FA[1] + Math.sin(a * d2r) * .372, s * .026], .0026, ST, S);
  for (const s of [-1, 1]) g.tube([[.403, .664, s * .018], [.412, .640, s * .046], [.455, .53, s * .050], [.512, .425, s * .052], [.560, .372, s * .054], [FA[0], FA[1], s * .056]], t => lerp(.0125, .0078, t), 10, BLK, P); g.tube([[.403, .664, -.050], [.403, .668, 0], [.403, .664, .050]], .014, 10, BLK, P, true);
  g.tube([[headT[0], headT[1], 0], [.302, .912, 0], [.299, .925, 0]], .0112, 10, CH, C); g.tube([[.299, .915, 0], [.335, .955, 0]], .0125, 10, CH, C, true); g.tube([[.335, .955, -.022], [.335, .955, .022]], .017, 12, CH, C, true);
  for (const s of [-1, 1]) { const q = [[.335, .955, 0], [.350, .962, .05], [.375, .985, .115], [.365, 1.008, .175], [.310, 1.018, .225], [.235, 1.012, .252], [.165, .998, .262], [.085, .980, .266]].map(p => [p[0], p[1], p[2] * s]); const cv = new THREE.CatmullRomCurve3(q.map(p => V(...p))); g.tube(cv.getPoints(28).map(p => p.toArray()), .0110, 10, CH, C, true); const gp = []; for (let i = 0; i <= 8; i++) gp.push(cv.getPoint(lerp(.80, 1.012, i / 8)).toArray()); g.tube(gp, t => .0158 + (t > .9 ? .002 : 0) + Math.sin(t * 60) * .0006, 12, [.045, .032, .026], [.6, 0, 2], true); }
  { const q = [[.335, .938, -.03], [.385, .955, -.115], [.36, .968, -.19], [.30, .972, -.235], [.22, .968, -.255]]; g.tube(q, .0042, 6, CH, C); g.tube([[.385, .955, -.11], [.42, .80, -.03], [.425, .70, -.03]], .0030, 5, CH, C); }
  { const c = [.30, 1.035, .218]; g.grid(16, 6, (u, v) => { const a = u * 2 * Math.PI, b = v * Math.PI / 2, r = .026; return { p: [c[0] + Math.cos(a) * Math.sin(b) * r, c[1] + Math.cos(b) * r * .8, c[2] + Math.sin(a) * Math.sin(b) * r], n: [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)], c: [.6, .57, .52], m: [.18, 1, 1] }; }); }
  { const ax = V(-.3746, .9272, 0).normalize(), o = V(.5397, .3277, 0), q = new THREE.Quaternion().setFromAxisAngle(ax, .17), v = V(0, 0, 0); for (let i = mark; i < g.count; i++) { v.set(g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]).sub(o).applyQuaternion(q).add(o); g.p[i * 3] = v.x; g.p[i * 3 + 1] = v.y; g.p[i * 3 + 2] = v.z; v.set(g.n[i * 3], g.n[i * 3 + 1], g.n[i * 3 + 2]).applyQuaternion(q); g.n[i * 3] = v.x; g.n[i * 3 + 1] = v.y; g.n[i * 3 + 2] = v.z; } }
  const geo = g.build(), th = 12 * d2r, yaw = 35 * d2r; // stand it against the inner face of the fin
  const M = new THREE.Matrix4().makeBasis(V(0, 0, -1), V(Math.sin(th), Math.cos(th), 0), V(Math.cos(th), -Math.sin(th), 0)); M.premultiply(new THREE.Matrix4().makeRotationY(yaw)); M.setPosition(1.685, .002, -.86); geo.applyMatrix4(M); return geo;
}

/** The four wires of every span, as functions of 0..1: somebody may want to sit on them. */
export const WIRES = [];
export function poles() {
  const g = new GB(), R = rng(9), wood = [.27, .205, .14], xs = [-41, -16, 9, 34, 59, 84, 109, 134, 159, 184, 209], tops = [];
  for (const x of xs) { const lx = (R() - .5) * .22, lz = (R() - .5) * .16, H = 6.5 + (R() - .5) * .2, far = x > 60; const f = t => [x + lx * t, -.2 + (H + .2) * t, -3.4 + lz * t]; const n = far ? 3 : 12; g.tube(Array.from({ length: n + 1 }, (_, i) => f(i / n)), t => lerp(.125, .085, t) * (1 + .02 * Math.sin(t * 40)), far ? 6 : 12, wood, [.85, 0, 6], true);
    const top = f(1), at = []; for (const [dy, s] of [[-.28, -1], [-.28, 1], [-.75, -1], [-.75, 1]].slice(0, 4)) { const y = top[1] + dy, k = lerp(0, 1, y / H), z = top[2] + s * .19; g.tube([[top[0], y - .05, top[2] + s * .07], [top[0], y - .05, z], [top[0], y + .02, z]], .010, 5, [.10, .07, .05], [.8, .3, 5]); g.tube([[top[0], y + .01, z], [top[0], y + .03, z], [top[0], y + .065, z], [top[0], y + .10, z], [top[0], y + .115, z]], t => [.02, .036, .026, .032, .015][Math.round(t * 4)], far ? 5 : 10, [.62, .62, .58], [.25, 0, 7], true); at.push([top[0], y + .075, z]); } tops.push(at); }
  for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < 4; k++) { const a = tops[i][k], b = tops[i + 1][k], sag = [.62, .70, .78, .66][k] + (R() - .5) * .12, n = 28, at = t => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)]; WIRES.push(at); g.tube(Array.from({ length: n + 1 }, (_, j) => at(j / n)), .0052, 4, [.035, .033, .033], [.6, .3, 7]); }
  return g.build();
}
