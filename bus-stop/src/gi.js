import * as THREE from 'three';
import { G, SKYMAP, NOISE, SKY_LOD, fsMat, pass } from './common.js';
import { Q as QUALITY } from './quality.js';
import { FOLD, ROOF, LW, BW, FIN } from './shelter.js';
// light bounced between the big surfaces, traced on the graphics card into a grid of six-sided probes
const dim = [92, 35, 70]; export const GI_DEPTH = dim[2] * 6; // six directions, one behind another
export async function bakeGI(renderer, rest) {
  const c = .1, min = [-4.7, -.1, -4.6]; const Q = []; const q = (o, a, b, alb, type = 0) => Q.push({ o, a, b, alb, type }); const cream = [.55, .49, .40], tan = [.42, .35, .26], grey = [.24, .22, .19], mos = [.20, .25, .22], fld = [.05, .062, .018];
  for (const x of [LW.x0, LW.x1]) q([x, -.1, LW.z0], [0, 0, 2.28], [0, 2.9, 0], cream, 1);
  q([LW.x0, -.1, BW.z1], [5.0, 0, 0], [0, 2.75, 0], mos); q([LW.x0, -.1, BW.z0], [5.0, 0, 0], [0, 2.75, 0], cream);
  for (const x of [FIN.x0, FIN.x1]) q([x, 0, FIN.zb], [0, 0, FIN.a - FIN.zb], [0, 2.62, 0], cream, 2);
  q([LW.x0, -.1, 0], [.18, 0, 0], [0, 2.85, 0], cream);
  for (let i = 0; i < 9; i++) for (const s of [0, 1]) q([FOLD[i][0], FOLD[i][1] + s * ROOF.t, ROOF.z0], [FOLD[i + 1][0] - FOLD[i][0], FOLD[i + 1][1] - FOLD[i][1], 0], [0, 0, ROOF.z1 - ROOF.z0], s ? grey : tan);
  q([-2.0, .43, -1.95], [3.0, 0, 0], [0, 0, .34], [.2, .19, .12]); q([-2.0, .54, -2.02], [3, 0, 0], [0, .28, -.04], [.2, .19, .12]);
  q([-60, -.1, -4.5], [120, 0, 0], [0, 1.4, 0], fld); q([-60, 1.3, -60], [120, 0, 0], [0, 0, 55.5], fld);
  const n = Q.length, arr = k => ({ value: Q.map(e => new THREE.Vector3(...e[k])) });
  const W = dim[0] * dim[1], H = dim[2] * 6, rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const m = fsMat(/* glsl */`uniform vec3 qo[${n}],qa[${n}],qb[${n}],qc[${n}]; uniform float qt[${n}]; uniform int NQ; const int NS=${QUALITY.probes}; uniform sampler2D tSky; uniform vec3 uSun,uSunCol; ${SKYMAP} ${NOISE}
    bool hitQ(int i,vec3 o,vec3 d,out float t){ vec3 a=qa[i],b=qb[i]; vec3 n=cross(a,b); float k=dot(n,d); if(abs(k)<1e-7) return false; vec3 r=qo[i]-o; t=dot(n,r)/k; if(t<.004) return false; vec3 p=o+d*t-qo[i]; float n2=dot(n,n); float u=dot(cross(p,b),n)/n2,v=dot(cross(a,p),n)/n2; if(u<0.||u>1.||v<0.||v>1.) return false; if(qt[i]>1.5) return u<1.-.5*v; if(qt[i]>.5){ vec3 h=p+qo[i]; return length(h.yz-vec2(1.45,-1.1))>.45; } return true; }
    bool occ(vec3 o,vec3 d){ float t; for(int i=0;i<NQ;i++) if(hitQ(i,o,d,t)) return true; return false; }
    float trace(vec3 o,vec3 d,out vec3 n,out vec3 a){ float T=1e9,t; int k=-1; for(int i=0;i<NQ;i++) if(hitQ(i,o,d,t)&&t<T){T=t;k=i;} if(k>=0){ n=normalize(cross(qa[k],qb[k])); a=qc[k]; if(dot(n,d)>0.) n=-n; if(k==2){ vec3 p=o+d*T; a=mix(vec3(.12,.20,.19),vec3(.34,.22,.06),smoothstep(.9,.5,length(p.xy-vec2(-1.7,2.35)))); a=mix(a,vec3(.03,.06,.16),smoothstep(1.0,.8,p.y)); } }
      if(d.y<-1e-4){ t=(-.01-o.y)/d.y; if(t>.004&&t<T){ T=t; n=vec3(0.,1.,0.); vec3 p=o+d*t; a=p.z>2.?vec3(.055,.052,.05):(p.z>.1||abs(p.x)>2.7?vec3(.12,.095,.065):vec3(.24,.205,.165)); if(p.z<-3.) a=vec3(.05,.055,.02); } } return T; }
    vec3 cosD(vec3 n,vec2 r){ float a=6.2831853*r.x,s=sqrt(r.y); vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t); return normalize(t*cos(a)*s+b*sin(a)*s+n*sqrt(1.-r.y)); }
    vec3 sky(vec3 d){ return min(textureLod(tSky,skyUV(d),${6 - SKY_LOD}.).rgb,vec3(3.)); }
    float fold(float x){ float u=mod(x+2.85,1.35)/.675; return 2.5+.45*(u<1.?u:2.-u); }
    void main(){ ivec2 g=ivec2(gl_FragCoord.xy); vec3 ci=vec3(g.x%${dim[0]},g.x/${dim[0]},g.y%${dim[2]}); int dr=g.y/${dim[2]}; vec3 P=vec3(${min[0]},${min[1]},${min[2]})+(ci+.5)*${c};
      vec3 N=dr==0?vec3(1,0,0):dr==1?vec3(-1,0,0):dr==2?vec3(0,1,0):dr==3?vec3(0,-1,0):dr==4?vec3(0,0,1):vec3(0,0,-1);
      bool in_=P.y<-.0||(P.x>${LW.x0}&&P.x<${LW.x1}&&P.z>${LW.z0}&&P.z<0.&&P.y<2.8&&length(P.yz-vec2(1.45,-1.1))>.45)||(P.z>${BW.z0}&&P.z<${BW.z1}&&abs(P.x)<2.5&&P.y<fold(P.x)+.1)||(P.x>${FIN.x0}&&P.x<${FIN.x1}&&P.z>${FIN.zb}&&P.y<2.6&&P.z<mix(.04,-1.12,P.y/2.62))||(P.x>-2.85&&P.x<3.&&P.z>-2.5&&P.z<.6&&P.y>fold(P.x)&&P.y<fold(P.x)+.145);
      if(in_){ gl_FragColor=vec4(0.); return; }
      vec3 S=vec3(0.); for(int i=0;i<NS;i++){ vec2 r=fract(vec2(float(i)*.7548776662+.31,(float(i)+.5)/float(NS))); vec3 o=P,d=cosD(N,r),th=vec3(1.),L=vec3(0.);
        for(int b=0;b<3;b++){ vec3 n,a; float t=trace(o,d,n,a); if(t>1e8){ L+=th*sky(d); break; } o+=d*t+n*.004; th*=a; float nl=dot(n,uSun); if(nl>0.&&!occ(o,uSun)) L+=th*uSunCol*nl; if(b==2){ L+=th*vec3(.09,.085,.09); break; } vec3 q=h33(vec3(float(i),float(b),5.)); d=cosD(n,q.xy); }
        S+=L; } gl_FragColor=vec4(S/float(NS),1.); }`, { qo: arr('o'), qa: arr('a'), qb: arr('b'), qc: arr('alb'), qt: { value: Q.map(e => e.type) }, tSky: G.tSky, uSun: G.uSun, uSunCol: G.uSunCol, NQ: { value: n } }); // a uniform on purpose: with a constant the compiler unrolls the loops, and the first start is 3.6 s longer
  rt.scissorTest = true; const K = 14; for (let i = 0; i < K; i++) { rt.scissor.set(0, Math.floor(H * i / K), W, Math.ceil(H / K)); renderer.autoClear = false; pass(renderer, m, rt); renderer.autoClear = true; await rest(); } rt.scissorTest = false;
  const px = new Float32Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); rt.dispose(); m.dispose();
  const [nx, ny, nz] = dim, out = new Uint16Array(nx * ny * nz * 6 * 4), hf = THREE.DataUtils.toHalfFloat;
  for (let z = 0; z < nz * 6; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const s = (z * W + y * nx + x) * 4, t = ((z * ny + y) * nx + x) * 4; for (let k = 0; k < 4; k++) out[t + k] = hf(px[s + k]); }
  const tex = new THREE.Data3DTexture(out, nx, ny, nz * 6); tex.format = THREE.RGBAFormat; tex.type = THREE.HalfFloatType; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  G.tGI.value = tex; G.giMin.value.set(...min); G.giDim.value.set(...dim); G.giCell.value = c; return tex;
}
