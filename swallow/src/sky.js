import * as THREE from 'three';
import { G, SKYMAP, SKY_LOD, fsMat, pass, rng } from './common.js';
import { Q } from './quality.js';

function noise3(N = 64) { // tileable: r soft noise, g cells, b other soft noise, a fine cells
  const d = new Float32Array(N * N * N * 4), R = rng(77);
  const lat = (f) => { const a = new Float32Array(f * f * f); for (let i = 0; i < a.length; i++) a[i] = R(); return a; };
  const add = (ch, f, amp) => { const L = lat(f), s = f / N; const sm = t => t * t * t * (t * (t * 6 - 15) + 10); const ix = [], fx = []; for (let i = 0; i < N; i++) { const u = i * s, k = Math.floor(u); ix.push([k % f, (k + 1) % f]); fx.push(sm(u - k)); }
    let o = ch; for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) { const [x0, x1] = ix[x], [y0, y1] = ix[y], [z0, z1] = ix[z], a = fx[x], b = fx[y], c = fx[z]; const q = (X, Y, Z) => L[(Z * f + Y) * f + X];
      const e = (q(x0, y0, z0) * (1 - a) + q(x1, y0, z0) * a) * (1 - b) + (q(x0, y1, z0) * (1 - a) + q(x1, y1, z0) * a) * b, g = (q(x0, y0, z1) * (1 - a) + q(x1, y0, z1) * a) * (1 - b) + (q(x0, y1, z1) * (1 - a) + q(x1, y1, z1) * a) * b; d[o] += amp * (e * (1 - c) + g * c); } };
  add(0, 4, .5); add(0, 8, .28); add(0, 16, .15); add(0, 32, .07); add(2, 5, .5); add(2, 10, .28); add(2, 20, .15); add(2, 32, .07);
  const cells = (ch, f, amp) => { const P = []; for (let i = 0; i < f * f * f; i++) P.push([R(), R(), R()]); let o = ch; const s = f / N;
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) { const px = x * s, py = y * s, pz = z * s, cx = px | 0, cy = py | 0, cz = pz | 0; let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = P[(((cz + k + f) % f) * f + (cy + j + f) % f) * f + (cx + i + f) % f]; const a = cx + i + q[0] - px, b = cy + j + q[1] - py, c = cz + k + q[2] - pz, e = a * a + b * b + c * c; if (e < m) m = e; } d[o] += amp * (1 - Math.min(1, Math.sqrt(m))); } };
  cells(1, 5, .6); cells(1, 10, .4); cells(3, 9, .6); cells(3, 18, .4);
  // half floats: many phones cannot filter whole ones, and the sky would come out empty
  const t = new THREE.Data3DTexture(Uint16Array.from(d, THREE.DataUtils.toHalfFloat), N, N, N); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}

const FRAG = /* glsl */`
precision highp sampler3D; uniform sampler3D tN; uniform vec3 uSun; ${SKYMAP}
const float RE=6371.,HB=1.25,HT=2.35;
vec3 clear(vec3 d){ float h=max(d.y,0.); float sa=max(dot(normalize(d.xz),normalize(uSun.xz)),-1.)*.5+.5; float g=max(dot(d,uSun),0.);
  vec3 far=mix(vec3(.40,.38,.46),vec3(1.25,.66,.27),pow(sa,3.2)); far=mix(far,vec3(.66,.45,.38),pow(1.-sa,2.)*.8);
  vec3 mid=mix(vec3(.25,.34,.50),vec3(.66,.52,.42),pow(sa,4.)); vec3 zen=vec3(.10,.17,.33);
  vec3 c=mix(far,mid,smoothstep(.0,.17,h)); c=mix(c,zen,smoothstep(.12,.75,h));
  c+=vec3(1.5,.74,.27)*pow(g,14.)*.55+vec3(2.6,1.5,.62)*pow(g,120.)*1.0; return c; }
float dens(vec3 p,float h,bool hi){ // p in km, h = share of the layer height
  vec2 q=p.xz; float along=dot(q,normalize(uSun.xz));
  float w=texture(tN,vec3(q*.021+vec2(.31,.12),.37)).r*.62+texture(tN,vec3(q*.057,.71)).b*.38;
  float cov=.60-smoothstep(3.2,9.,along)*.17-smoothstep(9.,26.,along)*.06+smoothstep(0.,-20.,along)*.03; cov+=(w-.5)*1.45; { float sd=length(vec2(along-9.2,dot(q,vec2(-uSun.z,uSun.x))/length(uSun.xz)+.4)/vec2(3.4,1.5)); cov-=.30*exp(-sd*sd); }
  float prof=smoothstep(0.,.16,h)*smoothstep(1.,.35,h); vec3 r=p*vec3(.21,.34,.21); float n=texture(tN,r).r*.46+texture(tN,r*2.1+.3).g*.54;
  float d=cov*prof*1.18-(1.-n)*.62; if(d<=0.) return 0.; if(hi){ d-=(1.-texture(tN,p*vec3(1.05,1.3,1.05)).a)*.20*(1.25-h)+(1.-texture(tN,p*2.7).a)*.105+(1.-texture(tN,p*6.1).g)*.045; } return max(d,0.)*13.; }
float hOf(vec3 p){ return (length(p+vec3(0.,RE,0.))-RE-HB)/(HT-HB); }
void main(){ vec3 d=skyDir(vUv); vec3 bg=clear(d); float g=dot(d,uSun);
  // thin high veil
  { float t=6.2/max(d.y+.03,.03); vec2 q=d.xz*t; float n=texture(tN,vec3(q*vec2(.018,.035),.2)).r*.6+texture(tN,vec3(q*vec2(.06,.11),.6)).b*.4; float v=smoothstep(.45,.8,n)*.55*exp(-t*.012); vec3 vc=mix(vec3(.46,.44,.52),vec3(1.35,.80,.46),pow(max(g*.5+.5,0.),5.)); bg=mix(bg,vc,v); }
  float b=RE*max(d.y,.0005); float t0=-b+sqrt(b*b+2.*RE*HB+HB*HB),t1=-b+sqrt(b*b+2.*RE*HT+HT*HT); t1=min(t1,t0+14.);
  float T=1.; vec3 L=vec3(0.); float dt=(t1-t0)/${Q.skySteps}.; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))); float dist=0.,wd=0.;
  float ph=mix((1.-.55*.55)/pow(1.+.55*.55-2.*.55*g,1.5),(1.-.0625)/pow(1.0625+.5*g,1.5),.45);
  vec3 sc=vec3(2.05,1.02,.46)*ph*1.05; 
  for(int i=0;i<${Q.skySteps};i++){ float t=t0+(float(i)+.2+j*.6)*dt; vec3 p=d*t; float h=hOf(p); float s=dens(p,h,true); if(s>.001){
      float o=0.,st=.10; vec3 l=p; for(int k=0;k<6;k++){ l+=uSun*st; o+=dens(l,hOf(l),k<2)*st; st*=1.75; }
      float ta=exp(-o*1.55)*.82+exp(-o*.30)*.18; float pw=1.-exp(-s*1.3)*.55;
      vec3 amb=mix(vec3(.088,.094,.138),vec3(.25,.31,.47),pow(clamp(h,0.,1.),1.4)); 
      vec3 c=sc*ta*pw+amb; float a=exp(-s*dt*2.1); L+=T*(1.-a)*c; wd+=T*(1.-a); dist+=T*(1.-a)*t; T*=a; if(T<.01) break; } }
  dist=wd>0.?dist/wd:0.; float hz=1.-exp(-max(dist-4.,0.)*.024); vec3 fogc=clear(normalize(vec3(d.x,max(d.y*.5,.015),d.z)));
  vec3 c=L+bg*T; c=mix(c,L+(1.-T)*0.+bg*T,0.); vec3 cl=wd>0.?L/wd:vec3(0.); cl=mix(cl,fogc,hz); c=cl*(1.-T)+bg*T;
  // the disc, softened by thin cloud
  c+=vec3(1.7,.86,.30)*(pow(max(g,0.),260.)*1.6+pow(max(g,0.),36.)*.42)*(.35+.65*T);
  float lo=exp(-max(d.y,0.)*55.); c=mix(c,clear(normalize(vec3(d.x,.012,d.z))),lo*.65);
  gl_FragColor=vec4(c,T); }`;

export async function makeSky(renderer, rest) {
  const W = Q.sky, H = W / 4, mk = () => new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, wrapS: THREE.RepeatWrapping }), rt = mk(), raw = mk(); raw.texture.minFilter = THREE.LinearFilter;
  const m = fsMat(FRAG, { tN: { value: noise3() }, uSun: G.uSun });
  raw.scissorTest = true;
  const n = 16; for (let i = 0; i < n; i++) { raw.scissor.set(Math.floor(W * i / n), 0, Math.ceil(W / n), H); renderer.autoClear = false; pass(renderer, m, raw); renderer.autoClear = true; await rest(); }
  rt.texture.generateMipmaps = true; pass(renderer, fsMat(`uniform sampler2D t; void main(){ vec2 e=vec2(${1 / W},${1 / H}); vec4 s=vec4(0.); float w=0.; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ float k=exp(-float(i*i+j*j)*.42); s+=min(texture(t,vUv+vec2(i,j)*e),vec4(2000.))*k; w+=k; } gl_FragColor=s/w; }`, { t: { value: raw.texture } }), rt); raw.dispose();
  m.uniforms.tN.value.dispose(); m.dispose(); G.tSky.value = rt.texture;
  // irradiance of sky and ground as spherical harmonics
  const w = 96, h = 32, s = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, depthBuffer: false });
  pass(renderer, fsMat(`uniform sampler2D tSky; void main(){ gl_FragColor=min(textureLod(tSky,vUv,${6 - SKY_LOD}.),vec4(6.)); }`, { tSky: G.tSky }), s);
  const px = new Float32Array(w * h * 4); renderer.readRenderTargetPixels(s, 0, 0, w, h, px); s.dispose();
  const c = Array.from({ length: 9 }, () => [0, 0, 0]);
  const basis = (x, y, z) => [.282095, .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)];
  const put = (x, y, z, r, g, b, dw) => { const B = basis(x, y, z); for (let k = 0; k < 9; k++) { c[k][0] += r * B[k] * dw; c[k][1] += g * B[k] * dw; c[k][2] += b * B[k] * dw; } };
  const avg = [0, 0, 0];
  for (let j = 0; j < h; j++) { const v0 = j / h, v1 = (j + 1) / h, e0 = v0 * v0 * Math.PI / 2, e1 = v1 * v1 * Math.PI / 2, e = (e0 + e1) / 2, dw = (Math.sin(e1) - Math.sin(e0)) * 2 * Math.PI / w;
    for (let i = 0; i < w; i++) { const a = (i + .5) / w * 2 * Math.PI - 2.74, o = (j * w + i) * 4, x = Math.sin(a) * Math.cos(e), y = Math.sin(e), z = -Math.cos(a) * Math.cos(e); put(x, y, z, px[o], px[o + 1], px[o + 2], dw); for (let k = 0; k < 3; k++) avg[k] += px[o + k] * dw * y / Math.PI; } }
  // ground half: lit by that sky and by the low sun
  const alb = [.13, .115, .075], sun = [G.uSunCol.value.r, G.uSunCol.value.g, G.uSunCol.value.b], gr = avg.map((q, k) => alb[k] * (q + sun[k] * .156 * .6)); const M = 24;
  for (let j = 0; j < M; j++) for (let i = 0; i < 48; i++) { const y = -(j + .5) / M, r = Math.sqrt(1 - y * y), a = (i + .5) / 48 * 2 * Math.PI; put(r * Math.sin(a), y, r * Math.cos(a), gr[0], gr[1], gr[2], 2 * Math.PI / 48 / M); }
  const A = [1, 2 / 3, 2 / 3, 2 / 3, .25, .25, .25, .25, .25], K = [.282095, .488603, .488603, .488603, 1.092548, 1.092548, .315392, 1.092548, .546274];
  for (let k = 0; k < 9; k++) G.uSH.value[k].set(...c[k].map((q, i) => q * A[k] * K[k] * [1.42, 1.58, 1.75][i]));
  return { avg, rt };
}

export const skyMesh = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { tSky: G.tSky, uPack: G.uPack, uSun: G.uSun, uDusk: G.uDusk },
  vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.999999; }',
  fragmentShader: `uniform sampler2D tSky; uniform float uPack,uDusk; uniform vec3 uSun; varying vec3 vD; ${SKYMAP} void main(){ vec3 d=normalize(vD); vec4 q=textureLod(tSky,skyUV(vec3(d.x,max(d.y,.003),d.z)),0.); vec3 c=q.rgb; { float s=dot(d,uSun)*.5+.5; c*=mix(vec3(1.),mix(vec3(.50,.50,.66),vec3(.92,.50,.40),pow(s,3.)),uDusk); c*=mix(1.,.45,uDusk*smoothstep(.985,.9999,s)); } if(uPack>.5) c+=mix(vec3(1500.,900.,380.),vec3(26.,7.,1.6),smoothstep(.0,.75,uDusk))*smoothstep(.999962,.999980,dot(d,uSun))*pow(clamp(q.a,0.,1.),.7); gl_FragColor=uPack<.5?vec4(c,1.):vec4(c/(1.+max(c.r,max(c.g,c.b))),0.); }` })); m.frustumCulled = false; m.renderOrder = 100; return m; };
