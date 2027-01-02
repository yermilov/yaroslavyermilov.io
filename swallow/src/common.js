import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { Q } from './quality.js';

// blur levels below were chosen for a sky 8192 wide and a cube of 256: smaller ones have fewer of them
export const SKY_LOD = Math.log2(8192 / Q.sky), CUBE_LOD = Math.log2(256 / Q.cube);

const el = 9 * Math.PI / 180, az = 22.5 * Math.PI / 180;            // 9 deg up, west-south-west
export const SUN = new THREE.Vector3(-Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
export const WATER_Y = -0.052;                                       // level of the puddle

// uniforms shared by reference between every material
export const G = {
  uSun: { value: SUN }, uSunCol: { value: new THREE.Color(2.05, 1.13, 0.62) },
  tSky: { value: null }, uSH: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) },
  tSh0: { value: null }, mSh0: { value: new THREE.Matrix4() }, pSh0: { value: new THREE.Vector4() },
  tSh1: { value: null }, mSh1: { value: new THREE.Matrix4() }, pSh1: { value: new THREE.Vector4() },
  tGI: { value: null }, giMin: { value: new THREE.Vector3() }, giDim: { value: new THREE.Vector3() }, giCell: { value: 0.1 },
  tLocal: { value: null }, uLocal: { value: 0 },
  uFogK: { value: 1 }, uPack: { value: 1 },
  // what moves: time, the end of the day 0..1, the bird with the two axes that turn its shadow into numbers, two cars (x, z, half length, half width) and (height, speed with sign)
  uTime: { value: 0 }, uDusk: { value: 0 }, uBird: { value: new THREE.Vector4(0, -9, 0, 0) }, uBA: { value: new THREE.Vector3() }, uBB: { value: new THREE.Vector3() }, uBirdLift: { value: 0 },
  uCar: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, uCarH: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] },
};
export const SUN_COL = G.uSunCol.value.clone();

export const NOISE = /* glsl */`
uvec3 pcg3(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 h33(vec3 p){ return vec3(pcg3(uvec3(ivec3(floor(p))+ivec3(20000))))*(1./4294967295.); }
float h13(vec3 p){ return h33(p).x; }
float h12(vec2 p){ return h33(vec3(p,7.)).x; }
vec3 h32(vec2 p){ return h33(vec3(p,3.)); }
float vn(vec3 p){ vec3 i=floor(p),f=p-i; f=f*f*f*(f*(f*6.-15.)+10.);
  float a=mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y);
  float b=mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y);
  return mix(a,b,f.z); }
float fbm(vec3 p,int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn(p); n+=a; a*=.5; p=p*2.03+vec3(17.3,9.1,4.7);} return s/n; }
float ridge(vec3 p,int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*(1.-abs(2.*vn(p)-1.)); n+=a; a*=.5; p=p*2.07+vec3(7.3,19.1,2.7);} return s/n; }
vec4 worley(vec3 p){ vec3 i=floor(p),f=p-i; float a=9.,b=9.; vec3 id=vec3(0.); for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z); vec3 o=h33(i+g); vec3 r=g+o-f; float d=dot(r,r); if(d<a){b=a;a=d;id=o;}else if(d<b)b=d; } return vec4(sqrt(a),sqrt(b),id.xy); }
`;

export const SKYMAP = /* glsl */`
#define PI 3.14159265
vec2 skyUV(vec3 d){ float e=asin(clamp(d.y,-1.,1.)); return vec2(fract((atan(d.x,-d.z)+2.74)/(2.*PI)), sqrt(max(e,0.)/(PI*.5))); }
vec3 skyDir(vec2 uv){ float a=uv.x*2.*PI-2.74, e=uv.y*uv.y*PI*.5; return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e)); }
`;

export const LIGHT = /* glsl */`
uniform vec3 uSun,uSunCol; uniform sampler2D tSky,tSh0,tSh1; uniform vec3 uSH[9]; uniform mat4 mSh0,mSh1; uniform vec4 pSh0,pSh1;
uniform highp sampler3D tGI; uniform vec3 giMin,giDim; uniform float giCell; uniform samplerCube tLocal; uniform float uLocal,uFogK,uPack,uDusk,uTime,uBirdLift; uniform vec4 uBird,uCar[2],uCarH[2]; uniform vec3 uBA,uBB;
${SKYMAP}
vec3 skyRad(vec3 d,float lod){ vec3 c=textureLod(tSky,skyUV(vec3(d.x,max(d.y,.004),d.z)),max(lod-${SKY_LOD}.,0.)).rgb; float g=smoothstep(.0,-.06,d.y); return mix(c,vec3(.085,.075,.055),g); }
vec3 shIrr(vec3 n){ return max(vec3(0.), uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*(n.x*n.y)+uSH[5]*(n.y*n.z)+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*(n.x*n.z)+uSH[8]*(n.x*n.x-n.y*n.y)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 giTap(vec3 c,float dir){ c=clamp(c,vec3(.5),giDim-.5); return texture(tGI,vec3(c.x,c.y,c.z+dir*giDim.z)/vec3(giDim.xy,giDim.z*6.)); }
// the shadow of the swallow: wings swept back, a body, softer the farther it falls; and the shadow of a car: a box
float birdSh(vec3 P){ if(uBird.w<.5) return 1.; vec3 d=uBird.xyz-P; float t=dot(d,uSun); if(t<.06||t>16.) return 1.; vec3 q=-(d-uSun*t); float a=abs(dot(q,uBA)),b=dot(q,uBB); if(a>1.6||abs(b)>1.9) return 1.; float s=.05+.045*t; float wing=smoothstep(.17*(1.-a*.75)+s,.17*(1.-a*.75)-s,abs(b+.10-.55*a*a))*smoothstep(1.+s,1.-s,a),body=smoothstep(.11+s,.11-s,a)*smoothstep(1.+s,1.-s,abs(b)); return 1.-.86*max(wing,body)*exp(-t*.10); }
float carSh(vec3 P){ float r=1.; for(int i=0;i<2;i++){ vec4 c=uCar[i]; if(c.z<.1) continue; vec3 h=vec3(c.z,uCarH[i].x*.5,c.w),o=P-vec3(c.x,uCarH[i].x*.5+.16,c.y); if(all(lessThan(abs(o),h+vec3(.12,.09,.12)))) continue; vec3 n=o/uSun,k=abs(h/uSun); vec3 a=-n-k,b=-n+k; float x0=max(max(a.x,a.y),a.z),x1=min(min(b.x,b.y),b.z); r*=1.-smoothstep(.0,.28,x1-max(x0,.02))*step(.0,x1); } return r; }
float carAO(vec3 P,vec3 N){ float r=1.; for(int i=0;i<2;i++){ vec4 c=uCar[i]; if(c.z<.1) continue; vec2 q=abs(P.xz-c.xy)-c.zw; float d=length(max(q,0.))+min(max(q.x,q.y),0.); if(P.y<.2&&N.y>.4) r*=mix(.10,1.,smoothstep(-.55,.75,d)); else if(d>.02) r*=mix(.62,1.,smoothstep(0.,1.6,d)); } return r; }
// irradiance / pi. Inside the baked volume: traced light; outside: open sky
vec3 irr(vec3 P,vec3 N,vec3 Ng){
  vec3 q=(P+Ng*.075-giMin)/giCell; vec3 b=min(q,giDim-q); float w=clamp(min(b.x,min(b.z,giDim.y-q.y))/5.,0.,1.);
  vec3 s=shIrr(N); float ca=carAO(P,Ng); if(w<=0.) return s*ca;
  vec3 n2=N*N; vec4 a=giTap(q,N.x>0.?0.:1.)*n2.x+giTap(q,N.y>0.?2.:3.)*n2.y+giTap(q,N.z>0.?4.:5.)*n2.z;
  return mix(s,a.rgb/max(a.a,.05)*vec3(3.05,3.14,3.24),w)*ca; }
const vec2 VOG[16]=vec2[16](vec2(.176,0.),vec2(-.225,.206),vec2(.034,-.394),vec2(.285,.371),vec2(-.522,-.092),vec2(.494,-.314),vec2(-.166,.615),vec2(-.316,-.608),vec2(.685,.25),vec2(-.711,.295),vec2(.342,-.734),vec2(.255,.808),vec2(-.765,-.443),vec2(.897,-.197),vec2(-.548,.779),vec2(-.13,-.976));
float shTap(sampler2D t,vec2 uv,float z){ return step(z,texture(t,uv).r); }
float shadowStat(vec3 P,vec3 N,int q){
  float c=dot(N,uSun); vec3 Po=P+N*(.012+.02*(1.-abs(c)));
  vec4 s=mSh0*vec4(Po,1.); vec3 u=s.xyz; vec2 b=min(u.xy,1.-u.xy);
  float a=ign(gl_FragCoord.xy)*6.2831853; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));
  if(min(b.x,b.y)>.004&&u.z<1.){
    float z=u.z-.004/pSh0.z; float occ=0.,n=0.; float sr=q>1?.055:.03; vec2 k=1./pSh0.xy;
    if(q>1){ for(int i=0;i<8;i++){ vec2 o=R*VOG[i*2]*sr*k; float d=texture(tSh0,u.xy+o).r; if(d<z){occ+=d;n+=1.;} } if(n<.5) return 1.; float dist=(z-occ/n)*pSh0.z; sr=clamp(dist*.0075,.004,.055); } else sr=.012;
    float r=0.; int m=q>1?16:(q>0?6:3); for(int i=0;i<m;i++){ vec2 o=R*VOG[q>1?i:i*2+1]*sr*k; r+=shTap(tSh0,u.xy+o,z);} return r/float(m); }
  s=mSh1*vec4(P+N*.05,1.); u=s.xyz; b=min(u.xy,1.-u.xy); if(min(b.x,b.y)<=.002||u.z>=1.) return 1.;
  float z=u.z-.06/pSh1.z,r=0.; for(int i=0;i<4;i++) r+=shTap(tSh1,u.xy+R*VOG[i*3]*.05/pSh1.xy,z); return r*.25; }
float shadowSun(vec3 P,vec3 N,int q){ float m=birdSh(P)*carSh(P); return m<.02?0.:m*shadowStat(P,N,q); }
float ggx(vec3 N,vec3 V,vec3 L,float r,float f0,out float F){ vec3 H=normalize(V+L); float a=max(r*r,.002),a2=a*a; float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.02),vh=max(dot(V,H),0.);
  float d=nh*nh*(a2-1.)+1.; float D=a2/(PI*d*d); float k=a*.5; float G_=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.); F=f0+(1.-f0)*pow(1.-vh,5.); return D*G_*F*nl; }
vec3 envSpec(vec3 P,vec3 R,float r){ vec3 a=skyRad(R,r*9.); if(uLocal>.5){ vec3 l=textureLod(tLocal,vec3(-R.x,R.yz),max(r*7.5-${CUBE_LOD}.,0.)).rgb; return l; } return a; }
vec2 envBRDF(float r,float nv){ vec4 c=vec4(-1.,-.0275,-.572,.022)*r+vec4(1.,.0425,1.04,-.04); float a=min(c.x*c.x,exp2(-9.28*nv))*c.x+c.y; return vec2(-1.04,1.04)*a+c.zw; }
vec3 fog(vec3 c,vec3 P){ vec3 v=P-cameraPosition; float d=length(v); v/=d; float f=1.-exp(-max(d-12.,0.)*.0015*uFogK); vec3 h=textureLod(tSky,skyUV(normalize(vec3(v.x,.035,v.z))),${6 - SKY_LOD}.).rgb; return mix(c,h,f); }
// lit = colour; amb = share of it that is ambient (used by the screen-space occlusion)
vec4 pack(vec3 c,float amb){ c=max(c,vec3(0.)); return uPack<.5?vec4(c,1.):vec4(c/(1.+max(c.r,max(c.g,c.b))),amb); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
`;

export const fsq = new FullScreenQuad();
export function pass(renderer, mat, target, layer) { fsq.material = mat; renderer.setRenderTarget(target, layer || 0); fsq.render(renderer); renderer.setRenderTarget(null); }
export const FSV = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
export function fsMat(frag, uniforms = {}, extra = {}) { return new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: 'varying vec2 vUv;\n' + frag, uniforms, depthTest: false, depthWrite: false, ...extra }); }

// deterministic random
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hsh = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function vnoise(x, y) { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(hsh(i, j), hsh(i + 1, j), f), lerp(hsh(i, j + 1), hsh(i + 1, j + 1), f), g); }
export function vfbm(x, y, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; } return s / n; }
export { hsh };

// collects triangles with position, normal, colour, uv and four spare numbers
export class GB {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.m = []; this.i = []; }
  get count() { return this.p.length / 3; }
  v(p, n, c, u, m) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c[0], c[1], c[2]); this.u.push(u[0], u[1]); this.m.push(m[0], m[1], m[2] || 0, m[3] || 0); return this.count - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  grid(nu, nv, f, flip) { const s = this.count; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const r = f(i / nu, j / nv, i, j); this.v(r.p, r.n, r.c, r.u || [i / nu, j / nv], r.m); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j * (nu + 1) + i, b = a + 1, c = b + nu + 1, d = a + nu + 1; flip ? this.quad(a, d, c, b) : this.quad(a, b, c, d); } }
  tube(pts, rad, seg, col, mat, cap) { // pts: array of [x,y,z]
    const s = this.count, P = pts.map(p => new THREE.Vector3(...p)); let N = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(); let len = 0;
    const closed = cap === 'closed';
    for (let i = 0; i < P.length; i++) { const a = closed ? P[(i - 1 + P.length - (i === 0 ? 1 : 0)) % P.length] : P[Math.max(i - 1, 0)], b = closed ? P[(i + 1 + (i === P.length - 1 ? 1 : 0)) % P.length] : P[Math.min(i + 1, P.length - 1)]; T.subVectors(b, a).normalize();
      if (i === 0) { N.set(Math.abs(T.y) < .9 ? 0 : 1, Math.abs(T.y) < .9 ? 1 : 0, 0); N.addScaledVector(T, -N.dot(T)).normalize(); } else { N.addScaledVector(T, -N.dot(T)).normalize(); len += P[i].distanceTo(P[i - 1]); }
      B.crossVectors(T, N); const r = typeof rad === 'function' ? rad(i / (P.length - 1)) : rad, c = typeof col === 'function' ? col(i / (P.length - 1)) : col;
      for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), n = [N.x * x + B.x * y, N.y * x + B.y * y, N.z * x + B.z * y]; this.v([P[i].x + n[0] * r, P[i].y + n[1] * r, P[i].z + n[2] * r], n, c, [k / seg, len], mat); } }
    for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < seg; k++) { const a = s + i * (seg + 1) + k; this.quad(a, a + 1, a + seg + 2, a + seg + 1); }
    if (cap === true) for (const e of [0, P.length - 1]) { const o = s + e * (seg + 1), c0 = this.v([P[e].x, P[e].y, P[e].z], [T.x * (e ? 1 : -1), T.y * (e ? 1 : -1), T.z * (e ? 1 : -1)], typeof col === 'function' ? col(e ? 1 : 0) : col, [0, 0], mat); for (let k = 0; k < seg; k++) e ? this.tri(c0, o + k, o + k + 1) : this.tri(c0, o + k + 1, o + k); }
  }
  // flat strip following a path; w(t) half width, side = direction across
  ribbon(pts, w, side, col, mat, fold = 0) { const s = this.count, n = pts.length, P = pts.map(p => new THREE.Vector3(...p)), T = new THREE.Vector3(), S = new THREE.Vector3(), N = new THREE.Vector3(); const mid = fold !== 0, k = mid ? 3 : 2;
    for (let i = 0; i < n; i++) { T.subVectors(P[Math.min(i + 1, n - 1)], P[Math.max(i - 1, 0)]).normalize(); S.set(...side).addScaledVector(T, -T.dot(S)).normalize(); N.crossVectors(S, T).normalize(); const t = i / (n - 1), h = w(t), c = typeof col === 'function' ? col(t) : col;
      for (let j = 0; j < k; j++) { const x = mid ? j - 1 : j * 2 - 1, up = mid ? (Math.abs(x)) * h * fold : 0; const nn = [N.x - S.x * x * fold * .7, N.y - S.y * x * fold * .7, N.z - S.z * x * fold * .7]; const l = Math.hypot(...nn); this.v([P[i].x + S.x * h * x + N.x * up, P[i].y + S.y * h * x + N.y * up, P[i].z + S.z * h * x + N.z * up], nn.map(q => q / l), c, [x * .5 + .5, t], mat); } }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k - 1; j++) { const a = s + i * k + j; this.quad(a, a + 1, a + k + 1, a + k); } }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 4)); g.setIndex(this.i); return g; }
}
