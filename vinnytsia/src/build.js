// Houses of one square: walls with real window depth drawn in the shader, roofs with eaves, cornices, balconies, chimneys, shop signs.
import * as T from 'three';
import { B, int16, rnd } from './world.js';
import { NOISE, U, canvas, col, texture } from './kit.js';

const PLASTER = ['#d9c79c', '#d3b286', '#c39b84', '#ddd3bf', '#aebcad', '#cdb9a6', '#c9ae72', '#b07c65', '#9fb3ba', '#d8c8b2', '#b8a392', '#c4c8bd', '#cfc0a4', '#bfa98c'].map(col), PANEL = ['#d6d1c6', '#cbc4b6', '#dedad0', '#c6b59f', '#d3c4b0'].map(col);
const HOME = ['#e4d6bd', '#d9c19a', '#efe8da', '#c7b9a4', '#b98468', '#a9705a', '#d8cdb8', '#cdd2c8'].map(col), SHED = ['#a79d8f', '#8f8a82', '#a08669', '#8d6350', '#9aa19a'].map(col), MODERN = ['#c9ccce', '#8c9094', '#d9d2c6'].map(col);
const ROOF = ['#74463a', '#6b4a3e', '#63666a', '#7d5440', '#58615b', '#6a4038', '#766d63', '#565250', '#7f7a72', '#5e6a72'].map(col), pick = (a, s) => a[rnd(s) * a.length | 0], WHITE = col('#ece6d8');

let wallM; const wallMaterial = () => {
  if (wallM) return wallM; const m = wallM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: T.DoubleSide });
  m.onBeforeCompile = s => {
    s.uniforms.uN = U.night; s.uniforms.uL = U.sun;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 f;attribute vec3 w;varying vec4 vF;varying vec3 vW,wP,wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=f;vW=w;wP=position;wN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vF;varying vec3 vW,wP,wN;uniform float uN;uniform vec3 uL;float gG=0.;vec3 gE=vec3(0);${NOISE}
float bx(vec2 q,vec2 r,vec2 a){vec2 d=r-abs(q);return smoothstep(-a.x,a.x,d.x)*smoothstep(-a.y,a.y,d.y);}
float ln(float x,float w,float a){return smoothstep(w+a,max(0.,w-a),abs(x));}
void hole(inout vec3 c,vec2 q,vec2 r,float d,vec2 a,vec3 L,vec3 V,float h,vec3 fr,float cross_,float arch,float on){
 float i=arch>.5?max(bx(q+vec2(0,r.x*.5),r-vec2(0,r.x*.5),a),smoothstep(r.x+a.x,r.x-a.x,length(q-vec2(0,r.y-r.x)))*step(0.,q.y-r.y+r.x)):bx(q,r,a);i*=on;if(i<.004)return;
 float far=clamp(1.5-max(a.x,a.y)*5.,0.,1.);vec2 g=q-V.xy/max(V.z,.18)*d*far;vec3 k;
 if(far>0.&&(abs(g.x)>r.x||g.y<-r.y||g.y>r.y))k=c*(g.y>r.y?.42:g.y<-r.y?.98:(g.x>r.x)==(L.x<0.)?.85:.5);
 else{vec2 s=g+L.xy/max(L.z,.12)*d;float sun=L.z>0.?bx(s,r,vec2(.05)):1.;float e=1.-bx(g,r-.075,a);if(cross_>.5)e=max(e,max(ln(g.x,.04,a.x),ln(g.y-r.y*.36,.035,a.y)));if(cross_>1.5)e=max(e,ln(abs(g.x)-r.x*.5,.03,a.x));
  float cu=step(.55,h)*smoothstep(r.x*.18,r.x*.3,abs(g.x)+.12*sin(g.y*2.+h*9.));vec3 gl=mix(vec3(.10,.125,.15),mix(vec3(.60,.56,.49),vec3(.5,.42,.36),fract(h*7.)),cu*.5);gl=mix(gl,gl*1.5+.03,smoothstep(-r.y,r.y,g.y)*.6);
  if(h<0.){vec2 w=g+V.xy/max(V.z,.18)*-.5;float b=h12(floor(w*vec2(2.6,1.9))+floor(h*-50.)),y=smoothstep(r.y,-r.y,g.y);vec3 goods=mix(vec3(.42,.30,.18),mix(vec3(.55,.52,.46),vec3(.30,.36,.38),fract(b*9.)),step(.5,b));gl=mix(vec3(.13,.115,.10),goods*(.45+.5*b),step(.38,b)*step(-r.y*.98,g.y)*step(g.y,r.y*(.1+.7*fract(b*5.)))*.85)*(.65+.5*y);cu=0.;}
  k=mix(gl,fr,e*far)*(L.z>0.?mix(.38,1.,sun):1.);gG=max(gG,i*(1.-e*far)*(1.-cu*.35));float lit=h<0.?1.:step(.62,fract(h*13.7));gE+=i*(1.-e*far)*lit*mix(vec3(1.,.62,.28),vec3(1.,.8,.55),fract(h*5.))*(.35+.65*fract(h*31.))*(cu>.5?.55:1.)*uN;}
 c=mix(c,k,i);}
void face(inout vec3 c){
 float u=vF.x,v=vF.y,k=vF.z,id=vF.w,l=vW.x,H=vW.y,fr=vW.z;vec2 a=vec2(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(v),dFdy(v))))*.7+.002;float D=length(cameraPosition-wP),n1=smoothstep(45.,12.,D),far=clamp(1.4-max(a.x,a.y)*4.,0.,1.);
 vec3 N=normalize(wN),t=vec3(N.z,0,-N.x),e=normalize(cameraPosition-wP),V=vec3(dot(e,t),e.y,dot(e,N)),L=vec3(dot(uL,t),uL.y,dot(uL,N));if(V.z<0.){return;}
 float g1=fbm(vec2(u*.5+id,v*.22)),g2=n2(vec2(u*3.+id,v*.6));vec3 trim=mix(vec3(.90,.87,.80),c*1.18,.35);
 if(k<.5){ // old town: plaster
  float n=max(1.,floor(H/3.75+.5)),fh=H/n,nb=max(1.,floor(l/2.7+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);float on=step(0.,v)*step(1.5,l),hh=h12(vec2(b+id*.37,fl+id)),st=h12(vec2(id,4.));
  c*=.92+.17*g1;c*=1.-.1*smoothstep(.45,.8,g2)*smoothstep(H*.6,0.,v);if(fl<.5&&H>6.&&st>.35)c*=1.-.2*far*ln(mod(v,.5)-.25,.02,a.y);
  float shop=fr*step(fl,.5)*step(5.5,H);if(shop>.5){float door=step(.7,h12(vec2(b,id+2.)));vec2 r=door>.5?vec2(.62,1.28):vec2(bw*.43,1.12);vec2 o=vec2(0,door>.5?1.36:1.62);c=mix(c,vec3(.2,.19,.18)+.25*h12(vec2(floor(b/2.),id)),bx(q-o,r+.1,a)*.85*on);hole(c,q-o,r,.22,a,L,V,door>.5?.2:-.1-hh*.8,vec3(.16,.15,.15),door>.5?0.:1.,0.,on);gE*=1.4;}
  else{float ar=step(.62,st)*step(n-1.5,fl)*step(1.5,n);vec2 r=vec2(min(.56,bw*.3),min(1.02,fh*.29)),o=vec2(0,fh*.5+.08);float tr=on*far*step(.25,st);
   c=mix(c,trim,tr*bx(q-o,r+.17,a));if(ar<.5)c=mix(c,trim*1.03,tr*bx(q-o-vec2(0,r.y+.34),vec2(r.x+.3,.085),a));c*=1.-.35*tr*bx(q-o-vec2(0,r.y+.22),vec2(r.x+.26,.035),a)*(1.-ar);c=mix(c,trim*1.02,tr*bx(q-o+vec2(0,r.y+.2),vec2(r.x+.24,.06),a));c*=1.-.3*tr*bx(q-o+vec2(0,r.y+.3),vec2(r.x+.2,.04),a);
   if(st>.7)c=mix(c,trim,tr*bx(q-o+vec2(0,r.y+.62),vec2(r.x,.2),a)*.6);hole(c,q-o,r,.24,a,L,V,hh,vec3(.86,.83,.77),1.,ar,on);}
  float s=mod(v+.09,fh)-.09;if(v>1.&&v<H-1.)c=mix(c,trim,ln(s,.09,a.y)*far*.9),c*=1.-.3*far*ln(s+.14,.04,a.y);
  if(st>.5&&l>5.)c=mix(c,trim,.85*far*step(v,H-.5)*step(.6,v)*(ln(u-.34,.26,a.x)+ln(u-l+.34,.26,a.x)));c=mix(c,vec3(.45,.43,.41)*(.85+.3*g2),smoothstep(.62+a.y,.6,v)*.8);}
 else if(k<1.5){ // panel blocks
  float n=max(1.,floor(H/2.85+.5)),fh=H/n,nb=max(1.,floor(l/3.15+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);float on=step(0.,v)*step(2.5,l),hh=h12(vec2(b+id*.37,fl+id)),blank=step(l,14.5)*step(.35,h12(vec2(id,floor(l))));
  c*=.93+.1*h12(vec2(b,fl+id))+.08*g1;c*=1.-.14*smoothstep(.4,.9,g2)*smoothstep(.2,1.,fract(v/fh));
  float bal=(1.-blank)*step(.5,fl)*step(.55,h12(vec2(mod(b,5.),id)))*step(12.,l);
  if(blank<.5&&bal<.5)hole(c,q-vec2(0,fh*.56),vec2(min(.8,bw*.36),.72),.16,a,L,V,hh,vec3(.88,.87,.84),1.,0.,on);
  c*=1.-.3*far*max(ln(q.y,.025,a.y),ln(abs(q.x)-bw*.5,.025,a.x));
  if(bal>.5){float gz=step(.42,hh);vec3 bc=mix(mix(vec3(.72,.70,.66),vec3(.55,.62,.66),hh),mix(vec3(.72,.55,.42),vec3(.62,.68,.55),fract(hh*9.)),step(.5,fract(hh*17.)));float w=bx(q-vec2(0,fh*.5),vec2(bw*.47,fh*.47),a)*on;if(w>.01){vec3 o=c;hole(c,q-vec2(0,fh*.7),vec2(bw*.46,fh*.27),gz>.5?.1:.9,a,L,V,hh,vec3(.84,.83,.8),gz>.5?2.:0.,0.,on);if(gz<.5)gG*=.3;c=mix(c,bc*(.92+.16*step(.5,fract(q.x*3.))*far),bx(q-vec2(0,fh*.24),vec2(bw*.47,fh*.21),a)*on);c*=1.-.4*far*ln(q.y-fh*.03,.05,a.y);}}
  c=mix(c,vec3(.42,.41,.4),smoothstep(.7+a.y,.68,v)*.7);if(fr>.5&&fl<.5&&blank<.5){hole(c,q-vec2(0,1.4),vec2(bw*.42,1.05),.2,a,L,V,-.1-hh*.8,vec3(.3),1.,0.,on);}}
 else if(k<2.5){ // sheds, garages, works
  float n=max(1.,floor(l/5.+.5)),bw=l/n;vec2 q=vec2(mod(u,bw)-bw*.5,v);float ty=h12(vec2(id,6.));c*=.85+.3*g1;if(ty<.5){c*=1.-.16*n1*step(.5,fract(u*4.));}else{vec2 br=vec2(u*4.+.5*step(1.,mod(v*13.,2.)),v*13.);c*=1.-.2*n1*max(ln(fract(br.x)-.03,.04,a.x*4.),ln(fract(br.y)-.06,.07,a.y*13.))+.12*(h12(floor(br))-.5)*n1;}
  if(H>5.5)hole(c,q-vec2(0,H-1.6),vec2(bw*.36,.62),.12,a,L,V,h12(vec2(floor(u/bw),id))*.5,vec3(.45),2.,0.,step(3.,l));else if(l>4.&&h12(vec2(floor(u/bw),id+1.))>.5){float d=bx(q-vec2(0,1.15),vec2(1.25,1.1),a);c=mix(c,mix(vec3(.32,.38,.36),vec3(.45,.33,.26),h12(vec2(floor(u/bw),id)))*(1.-.2*step(.5,fract(q.x*2.))*n1),d);}c*=mix(.72,1.,smoothstep(0.,.8,v));}
 else if(k<3.5){ // glass and metal
  float n=max(1.,floor(H/3.4+.5)),fh=H/n,nb=max(1.,floor(l/1.7+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);c*=.95+.08*g1;hole(c,q-vec2(0,fh*.56),vec2(bw*.46,fh*.38),.09,a,L,V,h12(vec2(b+id,fl))*.54,vec3(.35,.36,.38),0.,0.,step(0.,v)*step(1.5,l));}
 else if(k<4.5){ // private houses
  float n=max(1.,floor(H/3.3+.5)),fh=H/n,nb=max(1.,floor(l/3.3+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);float hh=h12(vec2(b+id*.37,fl+id)),ty=h12(vec2(id,6.));c*=.9+.2*g1;
  if(ty>.55){vec2 br=vec2(u*4.+.5*step(1.,mod(v*13.,2.)),v*13.);c*=1.-.17*n1*max(ln(fract(br.x)-.03,.04,a.x*4.),ln(fract(br.y)-.06,.07,a.y*13.))+.14*(h12(floor(br))-.5)*n1;}
  float on=step(0.,v)*step(2.2,l)*step(.22,hh)*step(2.6,H);vec2 o=vec2(0,fh*.52),r=vec2(.58,.66);c=mix(c,vec3(.88,.86,.81),on*far*bx(q-o,r+.1,a)*step(.3,ty));hole(c,q-o,r,.14,a,L,V,hh,vec3(.87,.86,.83),1.,0.,on);c=mix(c,vec3(.43,.42,.41)*(.85+.3*g2),smoothstep(.5+a.y,.48,v));}
 c*=mix(.74,1.,smoothstep(-.2,3.2,v));}`).replace('#include <color_fragment>', `#include <color_fragment>
{vec3 c=diffuseColor.rgb;float k=vF.z;if(k>-.5&&k<5.)face(c);
else if(k<-1.5){c*=.8+.4*fbm(wP.xz*.35);c*=.9+.2*n2(wP.xz*6.);}
else if(k<0.){float D=length(cameraPosition-wP),n1=smoothstep(110.,25.,D),x=fract(vF.x*2.1);float s=h12(vec2(vF.w,2.));c*=.82+.34*fbm(wP.xz*.5+vF.w);if(s>.4){c*=1.-.3*n1*smoothstep(.16,.0,abs(x-.5)-.02)+.1*n1*x;c*=1.-.16*n1*step(.9,fract(vF.y*2.6));}else c*=1.-.35*n1*smoothstep(.06,.02,abs(x-.5));c*=mix(.82,1.,smoothstep(0.,.7,vF.y));}
else if(k>6.5){vec2 q=vF.xy;float bar=step(.8,fract(q.x*8.));float y=q.y;float r=max(max(bar,step(.9,y)),step(y,.1));r=max(r,step(abs(length(vec2(fract(q.x*2.)-.5,(y-.5)*.55))-.2),.035));if(r<.5)discard;}
else c*=.93+.12*n2(wP.xz*2.+wP.y);
diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.07,gG);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.42,gG);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gE*1.5;');
  }; return m;
};

class Mesher {
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.w = []; }
  v(p, n, c, f, w) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c.r, c.g, c.b); this.f.push(f[0], f[1], f[2], f[3]); this.w.push(w[0], w[1], w[2]); }
  /** A flat piece. uv: distance along `axis` and up from `base`; the normal is turned up when `up` is set. */
  tri(a, b, d, c, kind, id, axis = null, base = 0) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map(v => v / l); if (n[1] < 0) { [b, d] = [d, b]; n = n.map(v => -v); }
    const s = Math.hypot(n[0], n[2]) || 1; for (const q of [a, b, d]) this.v(q, n, c, [axis ? q[0] * axis[0] + q[2] * axis[1] : 0, (q[1] - base) / s, kind, id], [0, 0, 0]);
  }
  quad(q, n, c, uv, kind, id, w = [0, 0, 0]) { for (const i of [0, 1, 2, 0, 2, 3]) this.v(q[i], n, c, [uv[i][0], uv[i][1], kind, id], w); }
  box(x0, y0, z0, x1, y1, z1, c, kind = 6, id = 0) { const P = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], o = [[0, 0], [0, 0], [0, 0], [0, 0]]; for (const [a, n] of [[[[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [0, 0, 1]], [[[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], [0, 0, -1]], [[[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], [1, 0, 0]], [[[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], [-1, 0, 0]], [[[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], [0, 1, 0]]]) this.quad(a.map(v => P(...v)), n, c, o, kind, id); }
  mesh() { const g = new T.BufferGeometry(); for (const [k, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['f', this.f, 4], ['w', this.w, 3]]) g.setAttribute(k, new T.Float32BufferAttribute(a, s)); const m = new T.Mesh(g, wallMaterial()); m.castShadow = m.receiveShadow = true; return m; }
}
/** The ring moved outwards by d with sharp corners (limited). */
export function grow(a, d) {
  const n = a.length / 2, out = []; for (let i = 0; i < n; i++) { const h = (i + n - 1) % n, j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], N = (p, q) => { const X = a[q * 2] - a[p * 2], Z = a[q * 2 + 1] - a[p * 2 + 1], l = Math.hypot(X, Z) || 1; return [-Z / l, X / l]; }, [p, q] = [N(h, i), N(i, j)], k = Math.max(.35, 1 + p[0] * q[0] + p[1] * q[1]); out.push(x + (p[0] + q[0]) / k * d, z + (p[1] + q[1]) / k * d); } return out;
}
const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(new T.Vector2(a[i], a[i + 1])); return o; };

function house(M, S, b) {
  const [a, h, g0, roof, wall, extra, front, id] = b, n = a.length / 2, top = g0 + h, old = wall === 0 && h > 5.5;
  const wc = pick(wall === 0 ? PLASTER : wall === 1 ? PANEL : wall === 2 ? SHED : wall === 3 ? MODERN : HOME, id), rc = roof ? pick(ROOF, id + .5) : col(wall === 2 ? '#77726a' : '#807a72'), sum = wall === 1 && h > 24;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], X = a[j * 2], Z = a[j * 2 + 1], l = Math.hypot(X - x, Z - z); if (l < .05) continue; const N = [-(Z - z) / l, 0, (X - x) / l], f = front.includes(i) ? 1 : 0;
    M.quad([[x, g0 - 3, z], [X, g0 - 3, Z], [X, top, Z], [x, top, z]], N, wc, [[0, -3], [l, -3], [l, h], [0, h]], wall, id, [l, h, f]);
    if (f && l > 6 && (old || wall === 1)) dress(M, S, { x, z, X, Z, l, N, g0, h, id: id + i, old, wall }, wc);
  }
  const eave = roof ? wall === 4 || wall === 2 ? .42 : .5 : 0, axis = (p, q) => { const l = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1; return [(q[0] - p[0]) / l, (q[2] - p[2]) / l]; };
  if (old || wall === 1 || (!roof && wall !== 2)) { // cornice, or the lip of a flat roof
    const o = old ? .34 : .12, up = old ? .5 : .3, g = grow(a, o), c = old ? wc.clone().lerp(WHITE, .6) : wc.clone().multiplyScalar(.8), hi = roof ? top + .02 : top + .45;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [a[i * 2], a[i * 2 + 1]], Q = [a[j * 2], a[j * 2 + 1]], C = [g[i * 2], g[i * 2 + 1]], D = [g[j * 2], g[j * 2 + 1]], l = Math.hypot(Q[0] - A[0], Q[1] - A[1]); if (l < .05) continue; const N = [-(Q[1] - A[1]) / l, 0, (Q[0] - A[0]) / l], z0 = [[0, 0], [0, 0], [0, 0], [0, 0]];
      M.quad([[A[0], top - up, A[1]], [Q[0], top - up, Q[1]], [D[0], top - up * .4, D[1]], [C[0], top - up * .4, C[1]]], [N[0] * .7, -.7, N[2] * .7], c, z0, 6, id); M.quad([[C[0], top - up * .4, C[1]], [D[0], top - up * .4, D[1]], [D[0], hi, D[1]], [C[0], hi, C[1]]], N, c, z0, 6, id); M.quad([[C[0], hi, C[1]], [D[0], hi, D[1]], [Q[0], hi, Q[1]], [A[0], hi, A[1]]], [0, 1, 0], c, z0, 6, id); }
  }
  const cap = (r, y, c, kind) => { const s = pts(r); for (const f of T.ShapeUtils.triangulateShape(s, [])) M.tri(...f.map(i => [s[i].x, y, s[i].y]), c, kind, id); };
  if (roof === 1 && extra) {
    let q = [0, 1, 2, 3].map(i => [extra[i * 2], extra[i * 2 + 1]]); if (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) < Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) q = [q[1], q[2], q[3], q[0]];
    const mx = (q[0][0] + q[2][0]) / 2, mz = (q[0][1] + q[2][1]) / 2, w = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]), L = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), ax = [(q[1][0] - q[0][0]) / L, (q[1][1] - q[0][1]) / L], cr = [(q[2][0] - q[1][0]) / w, (q[2][1] - q[1][1]) / w], rh = Math.min(6, w * (wall === 2 ? .18 : wall === 4 ? .34 : .27)), hip = wall !== 2 && rnd(id + .2) < .6 ? Math.min(.46, w * .5 / L) : 0, e = top - eave * rh / (w / 2);
    const P = (u, v, y) => [mx + ax[0] * u + cr[0] * v, y, mz + ax[1] * u + cr[1] * v], hl = L / 2 + (hip ? eave : .3), hw = w / 2 + eave, R = L / 2 - L * hip + (hip ? 0 : .3), A = P(-hl, -hw, e), Q = P(hl, -hw, e), C = P(hl, hw, e), D = P(-hl, hw, e), r0 = P(-R, 0, top + rh), r1 = P(R, 0, top + rh);
    M.tri(A, Q, r1, rc, -1, id, ax, e); M.tri(A, r1, r0, rc, -1, id, ax, e); M.tri(C, D, r0, rc, -1, id, ax, e); M.tri(C, r0, r1, rc, -1, id, ax, e);
    if (hip) { M.tri(Q, C, r1, rc, -1, id, cr, e); M.tri(D, A, r0, rc, -1, id, cr, e); } else for (const s of [-1, 1]) { const u = s * L / 2, a0 = P(u, -w / 2 * s, top), a1 = P(u, w / 2 * s, top), a2 = P(u, 0, top + rh), N = [ax[0] * s, 0, ax[1] * s]; for (const v of [a0, a1, a2]) M.v(v, N, wc, [0, 0, 6, id], [0, 0, 0]); }
    if (wall === 4 || wall === 0) for (let i = 0; i < (wall === 0 && L > 16 ? 3 : 1); i++) { const c = P((rnd(id + i + .3) - .5) * L * .6, (rnd(id + i + .6) - .5) * w * .4, 0); M.box(c[0] - .32, top + rh * .4, c[2] - .32, c[0] + .32, top + rh + .75, c[2] + .32, col('#9a5f4a')); }
  } else if (roof === 2) {
    let cx = 0, cz = 0; for (let i = 0; i < n; i++) { cx += a[i * 2] / n; cz += a[i * 2 + 1] / n; } const g = grow(a, eave), w = Math.sqrt(Math.abs(T.ShapeUtils.area(pts(a)))), rh = Math.min(5, w * .3); let star = true; for (let i = 0; i < n; i++) { const j = (i + 1) % n; if ((g[i * 2] - cx) * (g[j * 2 + 1] - cz) - (g[i * 2 + 1] - cz) * (g[j * 2] - cx) >= 0 === (T.ShapeUtils.area(pts(a)) < 0)) star = false; }
    if (star) for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [g[i * 2], top - .15, g[i * 2 + 1]], Q = [g[j * 2], top - .15, g[j * 2 + 1]]; M.tri(A, Q, [cx, top + rh, cz], rc, -1, id, axis(A, Q), top); } else ring(M, g, inset(a), top, 1.6, rc, id, cap);
  } else if (roof === 3 && extra) ring(M, grow(a, eave), extra, top, old ? 2.6 : 1.9, rc, id, cap);
  else { cap(a, top + .02, rc, -2); if (h > 8 && wall !== 2) { const c = T.ShapeUtils.triangulateShape(pts(a), []), k = Math.min(3, 1 + n / 8 | 0); for (let i = 0; i < k; i++) { const f = c[rnd(id + i) * c.length | 0]; if (!f) break; const x = (a[f[0] * 2] + a[f[1] * 2] + a[f[2] * 2]) / 3, z = (a[f[0] * 2 + 1] + a[f[1] * 2 + 1] + a[f[2] * 2 + 1]) / 3, s = sum ? 2.2 : 1.1; M.box(x - s, top, z - s, x + s, top + (sum ? 2.6 : 1.4), z + s, wc.clone().multiplyScalar(.85)); } } }
}
const inset = a => grow(a, -2.2);
function ring(M, out, inn, top, rh, rc, id, cap) { const o = pts(out), i = pts(inn), all = [...o, ...i]; for (const f of T.ShapeUtils.triangulateShape(o, [i])) { const q = f.map(k => [all[k].x, k < o.length ? top - .15 : top + rh, all[k].y]), low = f.filter(k => k < o.length); const e = low.length > 1 ? [all[low[1]].x - all[low[0]].x, all[low[1]].y - all[low[0]].y] : [1, 0], l = Math.hypot(...e) || 1; M.tri(...q, rc, -1, id, [e[0] / l, e[1] / l], top); } cap(inn, top + rh, rc.clone().multiplyScalar(.85), -2); }

const WORDS = [['КАВА', '#3b2a20', '#f3e2c0'], ['АПТЕКА', '#1f6b45', '#ffffff'], ['КНИГИ', '#233a5e', '#f1e8d2'], ['КВІТИ', '#7a2b4a', '#ffe6ee'], ['ПЕКАРНЯ', '#a5581f', '#fff2da'], ['ПЕРУКАРНЯ', '#2a2a2e', '#f0d9b0'], ['ВЗУТТЯ', '#e9e1d2', '#7a2420'], ['ОПТИКА', '#f2f0ea', '#1d4f86'], ['ПРОДУКТИ', '#c23a2a', '#fff4d8'], ['ЦУКЕРНЯ', '#f1d3cf', '#7d2c3a'], ['СУВЕНІРИ', '#dfb43c', '#3a2a18'], ['МОРОЗИВО', '#cfe6ea', '#25506a'], ['ГОДИННИКИ', '#1e2b28', '#d8c48a'], ['ТКАНИНИ', '#5a3b6a', '#f2e6f6'], ['ВЕЛОСИПЕДИ', '#2e5b4e', '#eaf2dd'], ['КАНЦТОВАРИ', '#e3ddcf', '#2e4a78']];
let signM; const signs = () => { if (signM) return signM; const [c, g] = canvas(1024, 1024); WORDS.forEach(([w, b, t], i) => { const x = i % 2 * 512, y = (i >> 1) * 128; g.fillStyle = b; g.fillRect(x, y, 512, 128); g.strokeStyle = t; g.globalAlpha = .5; g.lineWidth = 4; g.strokeRect(x + 10, y + 10, 492, 108); g.globalAlpha = 1; g.fillStyle = t; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${w.length > 8 ? 62 : 76}px Georgia, serif`; g.fillText(w, x + 256, y + 68); }); const m = texture(c); signM = new T.MeshStandardMaterial({ map: m, emissiveMap: m, emissive: '#ffffff', emissiveIntensity: 0, roughness: .6 }); return signM; };
export const lightSigns = k => { signs().emissiveIntensity = k * .9; };
/** What hangs on a wall that looks at a busy street. */
function dress(M, S, w, wc) {
  const { x, z, X, Z, l, N, g0, h, id, old } = w, tx = (X - x) / l, tz = (Z - z) / l, at = (u, o, y) => [x + tx * u + N[0] * o, g0 + y, z + tz * u + N[2] * o], nb = Math.max(1, Math.floor(l / 2.7 + .5)), bw = l / nb, n = Math.max(1, Math.floor(h / 3.75 + .5)), fh = h / n, y0 = old ? Math.min(3.2, fh - .5) : 3.05;
  for (let b = 0; b < nb - 1;) { const k = 2 + (rnd(id + b * .7) * 2 | 0), e = Math.min(nb, b + k), u0 = b * bw + .15, u1 = e * bw - .15, r = rnd(id * 1.3 + b); if (r < .72 && u1 - u0 > 2.4) { const sw = Math.min(u1 - u0, 4.6), m = (u0 + u1) / 2, hh = .32, i = rnd(id * 3.1 + b) * WORDS.length | 0, uv = [i % 2 * .5, 1 - ((i >> 1) + 1) * .125], a = at(m - sw / 2, .16, y0 - hh), c = at(m + sw / 2, .16, y0 - hh), d = at(m + sw / 2, .16, y0 + hh), f = at(m - sw / 2, .16, y0 + hh); S.push([[a, c, d, f], N, uv]);
      M.quad([at(m - sw / 2, .02, y0 + hh), f, d, at(m + sw / 2, .02, y0 + hh)], [0, 1, 0], WHITE, [[0, 0], [0, 0], [0, 0], [0, 0]], 6, id); }
    if (rnd(id * 2.3 + b) < .3) { const c = pick(['#b5432f', '#2f6a55', '#d9a441', '#3c5a86', '#e8dfcc'].map(col), id + b), a = at(u0, .04, y0 - .42), q = at(u1, .04, y0 - .42), d = at(u1, 1.35, y0 - 1), f = at(u0, 1.35, y0 - 1); M.quad([f, d, q, a], [N[0] * .4, .9, N[2] * .4], c, [[0, 0], [0, 0], [0, 0], [0, 0]], 6, id); M.quad([at(u0, 1.35, y0 - 1.22), at(u1, 1.35, y0 - 1.22), d, f], N, c, [[0, 0], [0, 0], [0, 0], [0, 0]], 6, id); } b = e; }
  if (old && n > 1) for (let f = 1; f < n; f++) for (let b = 0; b < nb; b++) if (rnd(id + b * 5.1 + f * .7) < .16 && (b + f) % 2) { const m = (b + .5) * bw, y = f * fh + .22, W = .95, d = .85, dk = col('#2a2a2c'); const z0 = [[0, 0], [0, 0], [0, 0], [0, 0]]; M.quad([at(m - W, 0, y), at(m + W, 0, y), at(m + W, d, y), at(m - W, d, y)].reverse(), [0, 1, 0], WHITE, z0, 6, id); M.quad([at(m - W, d, y - .16), at(m + W, d, y - .16), at(m + W, d, y), at(m - W, d, y)], N, WHITE, z0, 6, id); M.quad([at(m - W, 0, y - .3), at(m + W, 0, y - .3), at(m + W, d, y - .16), at(m - W, d, y - .16)], [0, -1, 0], WHITE, z0, 6, id);
    M.quad([at(m - W, d, y), at(m + W, d, y), at(m + W, d, y + 1), at(m - W, d, y + 1)], N, dk, [[0, 0], [2 * W, 0], [2 * W, 1], [0, 1]], 7, id); for (const s of [-1, 1]) M.quad([at(m + W * s, 0, y), at(m + W * s, d, y), at(m + W * s, d, y + 1), at(m + W * s, 0, y + 1)], [tx * s, 0, tz * s], dk, [[0, 0], [d, 0], [d, 1], [0, 1]], 7, id); }
}
export function* housesOf(s) {
  const M = new Mesher(), S = [], g = new T.Group(); let k = 0; for (const b of s.b) { house(M, S, b); if (++k % 24 === 0) yield; }
  if (M.p.length) g.add(M.mesh()); yield;
  if (S.length) { const p = [], n = [], uv = []; for (const [q, N, [u, v]] of S) for (const i of [0, 1, 2, 0, 2, 3]) { p.push(...q[i]); n.push(...N); uv.push(u + (i === 1 || i === 2 ? .498 : .002), v + (i > 1 ? .123 : .002)); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); const m = new T.Mesh(G, signs()); m.receiveShadow = true; g.add(m); }
  return g;
}
/** The unfinished city: every house as a pale block. */
export function paper(data) {
  const v = int16(data), p = [], n = []; for (let i = 0; i < v.length;) {
    const k = v[i++], h = v[i++] / 10, g = v[i++] / 10, a = []; for (let j = 0; j < k * 2; j++) a.push(v[i++] / 8); const s = pts(a), t = g + h;
    for (let j = 0; j < k; j++) { const q = (j + 1) % k, x = a[j * 2], z = a[j * 2 + 1], X = a[q * 2], Z = a[q * 2 + 1], l = Math.hypot(X - x, Z - z) || 1; for (const c of [[x, g - 2, z], [X, g - 2, Z], [X, t, Z], [x, g - 2, z], [X, t, Z], [x, t, z]]) { p.push(...c); n.push(-(Z - z) / l, 0, (X - x) / l); } }
    for (const f of T.ShapeUtils.triangulateShape(s, [])) for (const c of T.ShapeUtils.area(f.map(j => s[j])) > 0 ? [f[0], f[2], f[1]] : f) { p.push(s[c].x, t, s[c].y); n.push(0, 1, 0); }
  }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); const m = new T.Mesh(G, new T.MeshStandardMaterial({ color: '#efe9dc', roughness: 1, side: T.DoubleSide })); m.receiveShadow = true; return m;
}
