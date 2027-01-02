// Houses of one square: photographed plaster, brick and roofs, windows with real depth and rooms behind them drawn in the shader, eaves, cornices, balconies, chimneys, shop signs.
import * as T from 'three';
import { gateAt, holes, ht, inside, rnd } from './world.js';
import { col, share } from './kit.js';
import { TEX } from './tex.js';
import { Front, paint } from './front.js';
import { bays, known, plan } from './soborna.js';
import { ROOMS } from './rooms.js';
import { BOARD, LOW, height, sheet, signsOf } from './signs.js';
import { DEEP, floorOf, low, pieces, stand, street } from './level.js';

const PLASTER = ['#d9c79c', '#d3b286', '#c39b84', '#ddd3bf', '#aebcad', '#cdb9a6', '#c9ae72', '#b07c65', '#9fb3ba', '#d8c8b2', '#b8a392', '#c4c8bd', '#cfc0a4', '#bfa98c'].map(col), PANEL = ['#d6d1c6', '#cbc4b6', '#dedad0', '#c6b59f', '#d3c4b0'].map(col);
const HOME = ['#e4d6bd', '#d9c19a', '#efe8da', '#c7b9a4', '#b98468', '#a9705a', '#d8cdb8', '#cdd2c8'].map(col), SHED = ['#a79d8f', '#8f8a82', '#a08669', '#8d6350', '#9aa19a'].map(col), MODERN = ['#c9ccce', '#8c9094', '#d9d2c6'].map(col);
const ROOF = ['#74463a', '#6b4a3e', '#63666a', '#7d5440', '#58615b', '#6a4038', '#766d63', '#565250', '#7f7a72', '#5e6a72'].map(col), pick = (a, s) => a[rnd(s) * a.length | 0], WHITE = col('#ece6d8');

let wallM; const wallMaterial = () => {
  if (wallM) return wallM; const m = wallM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, shadowSide: T.DoubleSide }); // one side only: neighbours share 2000 walls, and two faces in one plane flicker
  m.onBeforeCompile = s => {
    share(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 f;attribute vec3 w;varying vec4 vF;varying vec3 vW,wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=f;vW=w;wN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <fog_pars_fragment>', `#include <fog_pars_fragment>
varying vec4 vF;varying vec3 vW,wN;float gG=0.,gRough=.9;vec2 gT=vec2(0.);vec3 gE=vec3(0);${TEX}
float bx(vec2 q,vec2 r,vec2 a){vec2 d=r-abs(q);return smoothstep(-a.x,a.x,d.x)*smoothstep(-a.y,a.y,d.y);}
float ln(float x,float w,float a){return smoothstep(w+a,max(0.,w-a),abs(x));}
/* what a shop sells: under .35 clothes, under .7 boxes, else shelves; a front with a sign says it in gS */
float gS=0.;float sort_(float H){return gS>.1?gS:fract(H*5.3);}
/* a room behind the glass: g on the glass, V to the eye, H its number */
vec3 room(vec2 g,vec2 r,vec3 V,float H,float shop){float w=shop>.5?r.x+.2:r.x+.7+.8*fract(H*3.),lo=shop>.5?-r.y-.35:-r.y-.8,hi=r.y+(shop>.5?.9:.45),D=shop>.5?5.5:2.6+2.4*fract(H*17.);vec3 d=vec3(-V.xy,max(V.z,.05));float a=((d.x>0.?w:-w)-g.x)/d.x,b=((d.y>0.?hi:lo)-g.y)/d.y,e=D/d.z,t=min(min(a,b),e);vec3 p=vec3(g,0.)+d*t;
float k=fract(H*7.7);vec3 wall=k<.3?vec3(.72,.62,.46):k<.55?vec3(.66,.68,.60):k<.8?vec3(.74,.56,.44):vec3(.58,.64,.70),c;if(shop>.5)wall=vec3(.78,.75,.70);
if(t==b)c=d.y>0.?vec3(.86,.84,.80):shop>.5?vec3(.46,.42,.38):vec3(.34,.22,.13);else{c=wall;vec2 q=t==e?vec2(p.x,p.y-lo):vec2(p.z,p.y-lo);float n=h12(floor(vec2(q.x/ (shop>.5?.9:1.1)+H*40.,shop>.5?q.y/.42:0.)));if(shop>.5){float F=sort_(H);if(q.y<1.95){vec2 g_=floor(q*vec2(9.,2.4)+H*9.);float s_=h12(g_),u_=h12(g_+7.);vec3 goods=mix(vec3(.62,.58,.52),F<.35?mix(vec3(.55,.22,.16),vec3(.80,.72,.50),u_):F<.7?mix(vec3(.16,.18,.22),vec3(.74,.70,.66),u_):mix(vec3(.24,.38,.34),vec3(.76,.62,.40),u_),.75);c=mix(vec3(.30,.27,.23),goods*(.55+.5*s_),step(.16,fract(q.y/.42))*step(.10,fract(q.x*9.+H*9.))*step(.18,s_));}}else if(q.y<(.7+1.2*n)&&n>.35)c=mix(vec3(.26,.17,.10),vec3(.50,.40,.30),fract(n*11.));else if(n>.75&&abs(fract(q.x/1.1+H*40.)-.5)<.26&&abs(q.y-1.7)<.3)c=vec3(.30,.36,.36)+.3*fract(n*19.);}
vec3 l=vec3(0.,hi-.35,D*.5);vec3 v=p-l;float s=shop>.5?1.15:1.5/(.55+dot(v,v)*.62);if(shop<.5&&length(vec2(length(cross(d,l-vec3(g,0.)))))<.16)s=9.;return c*s;}
/* what stands in a shop window close behind the glass: rgb and how solid it is */
vec4 display(vec2 g,vec2 r,float H,vec2 a){float F=sort_(H),y=g.y+r.y,n=max(1.,floor(r.x*2./(F<.35?.95:F<.7?.62:.8)+.5)),w=r.x*2./n,i=floor((g.x+r.x)/w),x=g.x+r.x-(i+.5)*w,h=h12(vec2(i+H*50.,3.7)),k=h12(vec2(i+H*50.,8.1));vec4 o=vec4(0.);
 vec3 cl=k<.2?vec3(.46,.10,.09):k<.4?vec3(.10,.16,.27):k<.55?vec3(.62,.52,.34):k<.7?vec3(.12,.24,.17):k<.85?vec3(.62,.60,.56):vec3(.07,.07,.08);
 if(F<.35){float b=y-.34,wd=b<.80?.05+.17*smoothstep(-.05,.75,b)*step(.12,b):b<1.02?.15:mix(.23,.17,smoothstep(1.02,1.42,b));float s=step(b,1.42)*step(0.,b)*smoothstep(wd+a.x,wd-a.x,abs(x));o=vec4(cl*(.75+.5*n2(vec2(x*40.,y*5.))),s);if(b<.35&&k>.5)o.rgb=vec3(.10,.09,.08);float hd=smoothstep(.10+a.x,.10-a.x,length(vec2(x,(b-1.58)*.8)))+bx(vec2(x,b-1.46),vec2(.045,.06),a);o=mix(o,vec4(.74,.68,.60,1.),clamp(hd,0.,1.)*step(.25,h));}
 else if(F<.7){float y0=.34;for(int j=0;j<3;j++){float fj=float(j),bw=w*(.42-.09*fj),bh=.15+.10*h12(vec2(i+fj,H*90.));if(j>1&&k>.5)break;float xo=(h12(vec2(i*3.+fj,H*21.))-.5)*w*.16;vec2 b_=vec2(x-xo,y-y0-bh);float s=bx(b_,vec2(bw,bh),a),m=h12(vec2(fj+i*3.,H*70.));vec3 cc=mix(cl,m<.5?vec3(.62,.50,.34):vec3(.70,.66,.58),step(.35,m));cc*=1.-.25*ln(b_.y-bh*.55,.012,a.y);cc=mix(cc,mix(vec3(.80,.77,.70),cl*.7,step(.6,m)),bx(b_+vec2(0.,bh*.15),vec2(bw*.45,bh*.38),a)*.85);cc*=1.-.35*bx(b_-vec2(bw*.86,0.),vec2(bw*.14,bh),a);o=mix(o,vec4(cc,1.),s);y0+=bh*2.;}}
 else{float s=0.;for(int j=0;j<2;j++){float fj=float(j);float y0=.36+fj*.62;o=mix(o,vec4(.42,.30,.19,1.),bx(vec2(x,y-y0+.03),vec2(w*.5,.02),a));float m=floor((x/w+.5)*5.),xx=(fract((x/w+.5)*5.)-.5)*w/5.,hh=.10+.16*h12(vec2(m+i*5.,fj+H*60.));vec3 cc=mix(cl,vec3(.70,.40,.14),h12(vec2(m+i*7.,fj+H*33.)));o=mix(o,vec4(cc,1.),bx(vec2(xx,y-y0-hh),vec2(w*.075,hh),a));}}
 o=mix(o,vec4(vec3(.44,.40,.35),1.),step(y,.34));return o;}
void hole(inout vec3 c,vec2 q,vec2 r,float d,vec2 a,vec3 L,vec3 V,float h,vec3 fr,float cross_,float arch,float on){
 float i=arch>.5?max(bx(q+vec2(0,r.x*.5),r-vec2(0,r.x*.5),a),smoothstep(r.x+a.x,r.x-a.x,length(q-vec2(0,r.y-r.x)))*step(0.,q.y-r.y+r.x)):bx(q,r,a);i*=on;if(i<.004)return;
 float far=clamp(1.5-max(a.x,a.y)*5.,0.,1.);vec2 g=q-V.xy/max(V.z,.18)*d*far;vec3 k;
 if(far>0.&&(abs(g.x)>r.x||g.y<-r.y||g.y>r.y))k=c*(g.y>r.y?.42:g.y<-r.y?.98:(g.x>r.x)==(L.x<0.)?.85:.5);
 else{vec2 s=g+L.xy/max(L.z,.12)*d;float sun=L.z>0.?bx(s,r,vec2(.05)):1.;float e=1.-bx(g,r-.075,a);if(cross_>.5)e=max(e,max(ln(g.x,.04,a.x),ln(g.y-r.y*.36,.035,a.y)));if(cross_>1.5)e=max(e,ln(abs(g.x)-r.x*.5,.03,a.x));if(cross_>2.5&&cross_<3.5)e=max(e,ln(mod(g.y+r.y,.52)-.26,.022,a.y));
  float cu=step(cross_,3.5)*step(.55,h)*smoothstep(r.x*.18,r.x*.3,abs(g.x)+.12*sin(g.y*2.+h*9.));vec3 gl=mix(vec3(.10,.125,.15),mix(vec3(.60,.56,.49),vec3(.5,.42,.36),fract(h*7.)),cu*.5);gl=mix(gl,gl*1.5+.03,smoothstep(-r.y,r.y,g.y)*.6);
  float H=fract(abs(h)*13.7+vF.w*.618),live=h<0.?mix(.22,1.,step(fract(vF.w*.618+.37),uShops)):step(H,uLit);/* uShops: the share of shop fronts open at this hour (hours.js); so many houses light theirs, always the same ones first: shopLit of hours.js is the same sum */vec3 in_=vec3(0.);if(h<0.){cu=0.;in_=far>.02?room(g,r,V,H,1.)*vec3(1.,.90,.74):vec3(.62,.50,.36);in_*=.62*mix(vec3(1.,.86,.66),vec3(.92,.97,1.),step(.72,fract(H*23.)));if(far>.02){vec2 a2=a*1.4;vec4 o=display(q-V.xy/max(V.z,.18)*.55,r+vec2(.25,0.),H,a2);in_=mix(in_,o.rgb*1.9,o.a);float P=h12(vec2(H,41.));if(P>.45){vec2 z=q-vec2((P-.72)*r.x*2.2,-r.y*.15);in_=mix(in_,mix(vec3(.85,.80,.70),P>.7?vec3(.60,.12,.08):vec3(.10,.24,.36),step(.10,z.y)+step(z.y,-.18)),bx(z,vec2(.21,.30),a)*.95);}}else in_*=.7;gl=in_*.05;}else if(live>.5&&uN>.01){vec3 warm=mix(vec3(1.,.60,.27),vec3(1.,.82,.60),fract(H*31.));if(H*31.-floor(H*31.)>.93)warm=vec3(.45,.62,1.);in_=(far>.02?mix(vec3(.55),room(g,r,V,H,0.),smoothstep(.02,.5,far)):vec3(.42))*warm;in_=mix(in_,warm*mix(vec3(.55,.48,.40),vec3(.60,.34,.22),step(.6,fract(H*5.)))*(.75+.25*sin(g.x*46.)),cu);}
  k=mix(gl,fr,e*far)*(L.z>0.?mix(.38,1.,sun):1.);gG=max(gG,i*(1.-e*far)*(1.-cu*.35));gE+=i*(1.-e*far)*live*in_*(h<0.?.38:.95)*max(uN,h<0.?.20:0.);}
 c=mix(c,k,i);}
void face(inout vec3 c){
 float u=vF.x,v=vF.y,k=vF.z,id=vF.w,l=vW.x,H=vW.y,fr=vW.z;vec2 a=vec2(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(v),dFdy(v))))*.7+.002;float D=length(cameraPosition-vWp),n1=smoothstep(45.,12.,D),far=clamp(1.4-max(a.x,a.y)*4.,0.,1.);
 vec3 N=normalize(wN),t=vec3(N.z,0,-N.x),e=normalize(cameraPosition-vWp),V=vec3(dot(e,t),e.y,dot(e,N)),L=vec3(dot(uSun,t),uSun.y,dot(uSun,N));if(V.z<0.){return;}
 float g1=fbm(vec2(u*.5+id,v*.22)),g2=n2(vec2(u*3.+id,v*.6));vec3 trim=mix(vec3(.90,.87,.80),c*1.18,.35);
 vec3 tc,tn;float mat_=k<.5?(h12(vec2(id,9.))<.6?9.:10.):k<1.5||k>2.5&&k<3.5?12.:h12(vec2(id,6.))>(k>3.5?.55:.5)?11.:k<2.5?(h12(vec2(id,8.))<.5?14.:12.):9.;if(D<150.){if(mat_==11.){tc=tone(vec2(u,v)*.62,11.);tn=bump(vec2(u,v)*.62,11.);}else if(mat_==14.){tc=tone(vec2(u,v)*.5,14.);tn=bump(vec2(u,v)*.5,14.);}else lay(vec2(u,v)*.34+id,mat_,tc,tn);float w_=smoothstep(150.,60.,D);c*=mix(vec3(1.),mix(vec3(dot(tc,vec3(.33))),tc,mat_==11.?.75:.35),(mat_==9.?.62:mat_==10.?.34*step(h12(vec2(id,12.)),.8)+.7*step(.8,h12(vec2(id,12.)))*smoothstep(3.6,1.2,v+2.*n2(vec2(u*.4,id))):.9)*w_);gT=tn.xy*(mat_==11.?.8:.5)*w_;}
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
  float n=max(1.,floor(l/5.+.5)),bw=l/n;vec2 q=vec2(mod(u,bw)-bw*.5,v);float ty=h12(vec2(id,6.));c*=.85+.3*g1;
  if(H>5.5)hole(c,q-vec2(0,H-1.6),vec2(bw*.36,.62),.12,a,L,V,h12(vec2(floor(u/bw),id))*.5,vec3(.45),2.,0.,step(3.,l));else if(l>4.&&h12(vec2(floor(u/bw),id+1.))>.5){float d=bx(q-vec2(0,1.15),vec2(1.25,1.1),a);c=mix(c,mix(vec3(.32,.38,.36),vec3(.45,.33,.26),h12(vec2(floor(u/bw),id)))*(1.-.2*step(.5,fract(q.x*2.))*n1),d);}c*=mix(.72,1.,smoothstep(0.,.8,v));}
 else if(k<3.5){ // glass and metal
  float n=max(1.,floor(H/3.4+.5)),fh=H/n,nb=max(1.,floor(l/1.7+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);c*=.95+.08*g1;hole(c,q-vec2(0,fh*.56),vec2(bw*.46,fh*.38),.09,a,L,V,h12(vec2(b+id,fl))*.54,vec3(.35,.36,.38),0.,0.,step(0.,v)*step(1.5,l));}
 else if(k<4.5){ // private houses
  float n=max(1.,floor(H/3.3+.5)),fh=H/n,nb=max(1.,floor(l/3.3+.5)),bw=l/nb,fl=floor(v/fh),b=floor(u/bw);vec2 q=vec2(mod(u,bw)-bw*.5,v-fl*fh);float hh=h12(vec2(b+id*.37,fl+id)),ty=h12(vec2(id,6.));c*=.9+.2*g1;
  float on=step(0.,v)*step(2.2,l)*step(.22,hh)*step(2.6,H);vec2 o=vec2(0,fh*.52),r=vec2(.58,.66);c=mix(c,vec3(.88,.86,.81),on*far*bx(q-o,r+.1,a)*step(.3,ty));hole(c,q-o,r,.14,a,L,V,hh,vec3(.87,.86,.83),1.,0.,on);c=mix(c,vec3(.43,.42,.41)*(.85+.3*g2),smoothstep(.5+a.y,.48,v));}
 c*=mix(.74,1.,smoothstep(-.2,3.2,v));}
void plaster(inout vec3 c,vec2 p,float kind,float id){float D=length(cameraPosition-vWp),w_=smoothstep(150.,60.,D);vec3 tc,tn;if(kind>1.5){if(w_>0.){tc=tone(p*.62,11.);tn=bump(p*.62,11.);c*=mix(vec3(1.),mix(vec3(dot(tc,vec3(.33))),tc,.35),.95*w_);gT=tn.xy*.8*w_;}}else{if(w_>0.){lay(p*.34+id,9.,tc,tn);c*=mix(vec3(1.),vec3(dot(tc,vec3(.33))),.34*w_);gT=tn.xy*.4*w_;}
 if(kind>.5){float a=fwidth(p.y)+.002,far=clamp(1.4-a*6.,0.,1.),r=floor(p.y/.46),s=ln(fract(p.y/.46)*.46-.23,.215,a),j=ln(mod(p.x+.45*mod(r,2.),.9)-.45,.435,fwidth(p.x)+.002);c*=mix(1.,.72,far*(1.-min(s,j)));}}
 c*=.93+.14*fbm(vec2(p.x*.5+id,p.y*.22));c*=1.-.12*smoothstep(.45,.8,n2(vec2(p.x*3.+id,p.y*.6)));c*=mix(.76,1.,smoothstep(-.2,3.,p.y+(vWp.y-groundAt(vWp.xz)-p.y)));}
/* one opening of a front that was described by hand: vW half its size and what it is: glass bars, +10 arch, +30 round, +100 shop, +200 door, +300 gateway, +1000 wood, +2000 dark frame */
void pane(inout vec3 c){float D=length(cameraPosition-vWp),st=vW.z,wood=floor(st/1000.),m=mod(st,1000.),what=floor(m/100.),ar=step(9.5,mod(m,100.)),rnd_=step(29.5,mod(m,100.)),bars=floor(mod(m,10.)+.01),h=h12(vec2(vF.w,3.1));gS=what>.5&&what<1.5?fract(st):0.;vec2 q=vF.xy,r=vW.xy,a=vec2(length(vec2(dFdx(q.x),dFdy(q.x))),length(vec2(dFdx(q.y),dFdy(q.y))))*.7+.002;
 vec3 N=normalize(wN),t=vec3(N.z,0,-N.x),e=normalize(cameraPosition-vWp),V=vec3(dot(e,t),e.y,dot(e,N)),L=vec3(dot(uSun,t),uSun.y,dot(uSun,N)),fr=wood<.5?vec3(.86,.85,.82):wood<1.5?vec3(.17,.085,.045):wood<2.5?vec3(.13,.13,.14):vec3(.03,.12,.36),w=c;if(V.z<0.)return;plaster(w,q+vF.w,0.,1.);
 float in_=1.;if(rnd_>.5)in_=smoothstep(r.x+a.x,r.x-a.x,length(q));else if(ar>.5){float R=min(r.x,r.y*1.6);in_=max(step(q.y,r.y-R),smoothstep(R+a.x,R-a.x,length(vec2(q.x,q.y-r.y+R))));}
 c=mix(c,vec3(.72,.70,.66),.35);
 if(what<.5){vec3 k=c;if(rnd_>.5)hole(k,q,r*1.02,.18,a,L,V,h,fr,1.,0.,1.);else hole(k,q,r*1.01,.20,a,L,V,h,fr,bars,0.,1.);c=k;}
 else if(what<1.5)hole(c,q,r*1.01,.22,a,L,V,-.1-h*.8,fr,bars,0.,1.);
 else if(what<2.5){vec2 g=q-V.xy/max(V.z,.2)*.28;vec3 k;if(abs(g.x)>r.x||g.y>r.y)k=c*.55;else{vec2 p=vec2(abs(g.x)-r.x*.5,g.y);k=mix(vec3(.13,.060,.030),vec3(.060,.075,.055),step(.6,h))*(.85+.3*n2(vec2(g.x*50.,g.y*3.)));float up=step(r.y*.12,p.y);vec2 o=up>.5?vec2(0.,r.y*.52):vec2(0.,-r.y*.46),z=up>.5?vec2(r.x*.33,r.y*.34):vec2(r.x*.33,r.y*.36);float b=bx(p-o,z,a);k=mix(k,up>.5?vec3(.07,.085,.09):k*1.35,b);k*=1.-.6*ln(g.x,.012,a.x);k*=1.-.45*max(0.,bx(p-o,z+.03,a)-b);gG=max(gG,b*up*.9);gE+=b*up*vec3(1.,.72,.42)*.30*uN*step(fract(h*7.),.7);}c=k;}
 else{vec2 g=q-V.xy/max(V.z,.2)*2.6;float s=(abs(g.x)>r.x||g.y>r.y)?.30:.06;c=c*s+vec3(1.,.8,.55)*.05*uN;gRough=.95;}
 c=mix(w,c,in_);gG*=in_;gE*=in_;}`).replace('#include <color_fragment>', `#include <color_fragment>
{vec3 c=diffuseColor.rgb;float k=vF.z;if(k>-.5&&k<4.7)face(c);else if(k>4.7&&k<5.2)pane(c);else if(k>5.2&&k<5.65)plaster(c,vF.xy,vW.z,vF.w);
else if(k<-1.5){vec3 q,n;lay(vWp.xz*.3+vF.w,h12(vec2(vF.w,3.))<.6?15.:8.,q,n);c*=q*(.8+.4*fbm(vWp.xz*.35));gT=-n.xy*.5;}
else if(k<0.){float tile=step(.45,h12(vec2(vF.w,2.)));vec2 p=vF.xy*(tile>.5?.62:.40);vec3 q=tone(p,tile>.5?13.:14.),n=bump(p,tile>.5?13.:14.);c*=mix(vec3(dot(q,vec3(.33))),q,.4)*(.82+.34*fbm(vWp.xz*.5+vF.w));gT=n.xy*.8;gRough=tile>.5?.85:.55;}
else if(k>6.5){vec2 q=vF.xy;float bar=step(.8,fract(q.x*8.));float y=q.y;float r=max(max(bar,step(.9,y)),step(y,.1));r=max(r,step(abs(length(vec2(fract(q.x*2.)-.5,(y-.5)*.55))-.2),.035));if(r<.5)discard;}
else c*=.93+.12*n2(vWp.xz*2.+vWp.y);
if(k>-.5)gE+=c*(1.-gG)*uKey*vec3(1.,.84,.64)*.020*(1.-abs(normalize(wN).y)*.6);
diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(gRough,.05,gG);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.30,gG);').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(gG<.5&&vF.z>-3.&&vF.z<6.){vec3 N=normalize(wN),t=vF.z<-1.5?vec3(1,0,0):normalize(vec3(N.z,0.,-N.x)+1e-5),b=vF.z<-1.5?vec3(0,0,1):cross(N,t);normal=normalize((viewMatrix*vec4(normalize(N+t*gT.x+b*gT.y),0.)).xyz);}`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gE;');
  }; return m;
};

class Mesher {
  constructor(eaves = false) { this.eaves = eaves; this.rooms = []; this.awnings = []; this.floors = []; this.p = []; this.n = []; this.c = []; this.f = []; this.w = []; }
  v(p, n, c, f, w) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c.r, c.g, c.b); this.f.push(f[0], f[1], f[2], f[3]); this.w.push(w[0], w[1], w[2]); }
  /** A flat piece. uv: distance along `axis` and up from `base`; the normal is turned up when `up` is set. */
  tri(a, b, d, c, kind, id, axis = null, base = 0) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map(v => v / l); if (n[1] < 0) { [b, d] = [d, b]; n = n.map(v => -v); }
    const s = Math.hypot(n[0], n[2]) || 1; for (const q of [a, b, d]) this.v(q, n, c, [axis ? q[0] * axis[0] + q[2] * axis[1] : 0, (q[1] - base) / s, kind, id], [0, 0, 0]);
    if (this.eaves && kind === -1) for (const q of [a, d, b]) this.v(q, n.map(v => -v), c, [axis ? q[0] * axis[0] + q[2] * axis[1] : 0, (q[1] - base) / s, kind, id], [0, 0, 0]); // the underside shows from the street
  }
  quad(q, n, c, uv, kind, id, w = [0, 0, 0]) { const put = (o, n) => { for (const i of o) this.v(q[i], n, c, [uv[i][0], uv[i][1], kind, id], w); }; if (kind < 6) return put([0, 1, 2, 0, 2, 3], n); // awnings, ledges and railings are seen from both sides
    const [a, b, , d] = q, u = b.map((v, i) => v - a[i]), t = d.map((v, i) => v - a[i]), out = (u[1] * t[2] - u[2] * t[1]) * n[0] + (u[2] * t[0] - u[0] * t[2]) * n[1] + (u[0] * t[1] - u[1] * t[0]) * n[2] > 0; put(out ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2], n); put(out ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3], n.map(v => -v)); }
  box(x0, y0, z0, x1, y1, z1, c, kind = 6, id = 0) { const P = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], o = [[0, 0], [0, 0], [0, 0], [0, 0]]; for (const [a, n] of [[[[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [0, 0, 1]], [[[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], [0, 0, -1]], [[[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], [1, 0, 0]], [[[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], [-1, 0, 0]], [[[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], [0, 1, 0]]]) this.quad(a.map(v => P(...v)), n, c, o, kind, id); }
  mesh() { const g = new T.BufferGeometry(); for (const [k, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['f', this.f, 4], ['w', this.w, 3]]) g.setAttribute(k, new T.Float32BufferAttribute(a, s)); const m = new T.Mesh(g, wallMaterial()); m.castShadow = m.receiveShadow = true; return m; }
}
/** The ring moved outwards by d with sharp corners (limited). */
export function grow(a, d) {
  const n = a.length / 2, out = []; for (let i = 0; i < n; i++) { const h = (i + n - 1) % n, j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], N = (p, q) => { const X = a[q * 2] - a[p * 2], Z = a[q * 2 + 1] - a[p * 2 + 1], l = Math.hypot(X, Z) || 1; return [-Z / l, X / l]; }, [p, q] = [N(h, i), N(i, j)], k = Math.max(.35, 1 + p[0] * q[0] + p[1] * q[1]); out.push(x + (p[0] + q[0]) / k * d, z + (p[1] + q[1]) / k * d); } return out;
}
const paintOf = (wall, id) => pick(wall === 0 ? PLASTER : wall === 1 ? PANEL : wall === 2 ? SHED : wall === 3 ? MODERN : HOME, id);
const pts = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(new T.Vector2(a[i], a[i + 1])); return o; };

function house(M, S, b, sq, no) {
  const key = sq.key, from = M.p.length, first = S.length;
  const F = known(b[7], b[0]); if (F?.f.own) return; // its model stands in marks.js
  const [a, h0, g0, roof0, wall0, extra, front, id] = b, own = S.own.get(no) || [], roof = F?.f.flat ? 0 : roof0, h = F ? F.f.h : stand(a, h0, g0, own), wall = F ? F.f.kind ?? 0 : wall0, n = a.length / 2, top = g0 + h, old = wall === 0 && h > 5.5, drawn = new Set(); if (F?.f.floors) for (const g of sq.gates || []) if (g.b === no) g.top = Math.min(g.top, g0 + F.f.floors[0] - .43); if (F) plan(a, front, F).forEach((e, w) => { drawn.add(e.i); const room = ROOMS.find(R => R.key === key && R.place.way === F.way && R.place.wall === w); if (room) M.rooms.push([room, room.drawn = new Mesher()]); new Front(M, S, { ...e, g: g0, room, drawn: room?.drawn, signs: own.filter(q => q.e === e.i) }, e.f, id + e.i).build(); const H = holes(sq, no, e.i); if (H.length) drawnGate(M, S, from, first, e, H, g0, paint(e.f.ground || e.f.wall)); for (const m of sq.mural || []) if (m[0] === no && m[1] === e.i) { const x = a[e.i * 2], z = a[e.i * 2 + 1], j = (e.i + 1) % (a.length / 2), X = a[j * 2] - x, Z = a[j * 2 + 1] - z, w = Math.hypot(X, Z), [y0, y1] = muralHeight(sq, m); clear(M, S, from, first, { x, z, t: [X / w, Z / w], n: [-Z / w, X / w] }, [m[2], m[3], .02, 1.9, y1, y0]); } });
  const wc = F ? paint(F.f.wall) : paintOf(wall, id), rc = F?.f.roof ? paint(F.f.roof) : roof ? pick(ROOF, id + .5) : col(wall === 2 ? '#77726a' : '#807a72'), sum = wall === 1 && h > 24;
  // a plain wall on a street counts its storeys from that street (level.js), the other walls of the house from where its longest such wall does
  const steps = new Map(), pierced = i => holes(sq, no, i).length || (sq.mural || []).some(m => m[0] === no && m[1] === i); let floor = g0, long = 0;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], X = a[j * 2] - x, Z = a[j * 2 + 1] - z, l = Math.hypot(X, Z), w = { x, z, t: [X / l, Z / l], n: [-Z / l, X / l] }; if (l < 1 || drawn.has(i) || !front.includes(i) && !own.some(q => q.e === i)) continue;
    const p = pierced(i) ? [[0, l, Math.max(g0, Math.min(top - 3, floorOf(street(w, 0, l))))]] : pieces(w, l, beat(wall, l, h)[1], g0, top); steps.set(i, p); if (!F && l > long) { long = l; floor = p.reduce((s, [u, v, y]) => s + (v - u) * y, 0) / l; } }
  for (const p of steps.values()) if (p.length === 1 && Math.abs(p[0][2] - floor) < .25) p[0][2] = floor; // two walls that meet at a corner keep their windows in line
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], X = a[j * 2], Z = a[j * 2 + 1], l = Math.hypot(X - x, Z - z); if (l < .05) continue; const N = [-(Z - z) / l, 0, (X - x) / l], f = front.includes(i) ? 1 : 0;
    if (drawn.has(i)) { S.glow.push([(x + X) / 2 + N[0] * 1.6, (z + Z) / 2 + N[2] * 1.6, Math.atan2(N[0], N[2]), l, id + i]); continue; }
    const H = holes(sq, no, i), W = { x, z, l, t: [(X - x) / l, (Z - z) / l], n: [N[0], N[2]] }; const painted = (sq.mural || []).filter(m => m[0] === no && m[1] === i); const P = steps.get(i) || [[0, l, floor]], y0 = P[0][2]; if (H.length || painted.length) cutWall(M, W, H, { g0: y0, h: top - y0, low: g0 - DEEP, wall, id, f, wc }, painted); else if (F?.f.blind && !f) M.quad([[x, g0 - DEEP, z], [X, g0 - DEEP, Z], [X, top, Z], [x, top, z]], N, paint(F.f.blind), [[0, -DEEP], [l, -DEEP], [l, h], [0, h]], 5.5, id, [l, h, F.f.blind === F.f.wall ? 0 : 2]); // no windows: a brick wall to the neighbour
    else for (const [u, v, y] of P) { if (f) M.floors.push([W, u, v, y, top]); const A = on(W, u, 0, 0), B = on(W, v, 0, 0), e = v - u, lo = g0 - DEEP - y, hi = top - y; M.quad([[A[0], g0 - DEEP, A[2]], [B[0], g0 - DEEP, B[2]], [B[0], top, B[2]], [A[0], top, A[2]]], N, wc, [[0, lo], [e, lo], [e, hi], [0, hi]], wall, id, [e, hi, f]); }
    if (f && l > 6 && (h > 5.5 || wall === 1)) S.glow.push([(x + X) / 2 + N[0] * 1.6, (z + Z) / 2 + N[2] * 1.6, Math.atan2(N[0], N[2]), l, id]);
    if (f && l > 6 && (old || wall === 1)) for (const [k, [u, v, y]] of P.entries()) { const A = on(W, u, 0, 0), B = on(W, v, 0, 0); if (top - y > 5.5 || wall === 1) dress(M, { x: A[0], z: A[2], X: B[0], Z: B[2], l: v - u, N, g0: y, h: top - y, id: id + i + k * 17, old }); }
    for (const q of own) if (q.e === i) { const w = Math.min(q.w, l - .2) / 2, c = Math.max(w + .1, Math.min(l - w - .1, q.at)), up = Math.max(...street(W, c - w, c + w)); let over = 0; for (const [u, v, g] of H) if (c + w > u - .4 && c - w < v + .4) over = Math.max(over, g.top); const at = Math.max(P.find(p => c <= p[1] + .01)[2], Math.max(g0, Math.min(top - LOW, up))), y = height(top - at, over && over - at); if (y !== null) hang(M, S, { x, z, t: W.t, N, g0: at, id: id + i }, c, w, y, q); } // the places the map has on this wall; over a gateway the board goes above it, and where the wall ends lower than that there is none
    for (const [, , u, v, , y] of painted) clear(M, S, from, first, W, [u - .1, v + .1, .02, 1.9, y + .1]);
    for (const [u, v, g] of H) { clear(M, S, from, first, W, [u - .4, v + .4, .02, 1.9, g.top + .55]); portal(M, W, u, v, g, g0, wall === 0 || wall === 4 ? wc.clone().lerp(WHITE, .5) : wc.clone().multiplyScalar(.82), wc, wall === 0 && h > 5); }
  }
  const eave = roof ? wall === 4 || wall === 2 ? .42 : .5 : 0, axis = (p, q) => { const l = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1; return [(q[0] - p[0]) / l, (q[2] - p[2]) / l]; };
  if (old || wall === 1 || (!roof && wall !== 2)) { // cornice, or the lip of a flat roof
    const o = old ? .34 : .12, up = old ? .5 : .3, g = grow(a, o), c = old ? wc.clone().lerp(WHITE, .6) : wc.clone().multiplyScalar(.8), hi = roof ? top + .02 : top + .45;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [a[i * 2], a[i * 2 + 1]], Q = [a[j * 2], a[j * 2 + 1]], C = [g[i * 2], g[i * 2 + 1]], D = [g[j * 2], g[j * 2 + 1]], l = Math.hypot(Q[0] - A[0], Q[1] - A[1]); if (l < .05 || drawn.has(i)) continue; const N = [-(Q[1] - A[1]) / l, 0, (Q[0] - A[0]) / l], z0 = [[0, 0], [0, 0], [0, 0], [0, 0]];
      M.quad([[A[0], top - up, A[1]], [Q[0], top - up, Q[1]], [D[0], top - up * .4, D[1]], [C[0], top - up * .4, C[1]]], [N[0] * .7, -.7, N[2] * .7], c, z0, 6, id); M.quad([[C[0], top - up * .4, C[1]], [D[0], top - up * .4, D[1]], [D[0], hi, D[1]], [C[0], hi, C[1]]], N, c, z0, 6, id); M.quad([[C[0], hi, C[1]], [D[0], hi, D[1]], [Q[0], hi, Q[1]], [A[0], hi, A[1]]], [0, 1, 0], c, z0, 6, id); }
  }
  const cap = (r, y, c, kind) => { const s = pts(r); for (const f of T.ShapeUtils.triangulateShape(s, [])) M.tri(...f.map(i => [s[i].x, y, s[i].y]), c, kind, id); };
  if (roof === 1 && extra) {
    let q = [0, 1, 2, 3].map(i => [extra[i * 2], extra[i * 2 + 1]]); if (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) < Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) q = [q[1], q[2], q[3], q[0]];
    const mx = (q[0][0] + q[2][0]) / 2, mz = (q[0][1] + q[2][1]) / 2, w = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]), L = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), ax = [(q[1][0] - q[0][0]) / L, (q[1][1] - q[0][1]) / L], cr = [(q[2][0] - q[1][0]) / w, (q[2][1] - q[1][1]) / w], rh = Math.min(6, w * (wall === 2 ? .18 : wall === 4 ? .34 : .27)), hip = wall !== 2 && rnd(id + .2) < .6 ? Math.min(.46, w * .5 / L) : 0, e = top - eave * rh / (w / 2);
    const P = (u, v, y) => [mx + ax[0] * u + cr[0] * v, y, mz + ax[1] * u + cr[1] * v], hl = L / 2 + (hip ? eave : .3), hw = w / 2 + eave, R = L / 2 - L * hip + (hip ? 0 : .3), A = P(-hl, -hw, e), Q = P(hl, -hw, e), C = P(hl, hw, e), D = P(-hl, hw, e), r0 = P(-R, 0, top + rh), r1 = P(R, 0, top + rh);
    M.tri(A, Q, r1, rc, -1, id, ax, e); M.tri(A, r1, r0, rc, -1, id, ax, e); M.tri(C, D, r0, rc, -1, id, ax, e); M.tri(C, r0, r1, rc, -1, id, ax, e);
    if (hip) { M.tri(Q, C, r1, rc, -1, id, cr, e); M.tri(D, A, r0, rc, -1, id, cr, e); } else for (const s of [-1, 1]) { const u = s * L / 2, a0 = P(u, -w / 2 * s, top), a1 = P(u, w / 2 * s, top), a2 = P(u, 0, top + rh), N = [ax[0] * s, 0, ax[1] * s]; for (const v of ax[1] * cr[0] > ax[0] * cr[1] ? [a0, a1, a2] : [a1, a0, a2]) M.v(v, N, wc, [0, 0, 6, id], [0, 0, 0]); }
    if (wall === 4 || wall === 0) for (let i = 0; i < (wall === 0 && L > 16 ? 3 : 1); i++) { const c = P((rnd(id + i + .3) - .5) * L * .6, (rnd(id + i + .6) - .5) * w * .4, 0); M.box(c[0] - .32, top + rh * .4, c[2] - .32, c[0] + .32, top + rh + .75, c[2] + .32, col('#9a5f4a')); }
  } else if (roof === 2) {
    let cx = 0, cz = 0; for (let i = 0; i < n; i++) { cx += a[i * 2] / n; cz += a[i * 2 + 1] / n; } const g = grow(a, eave), w = Math.sqrt(Math.abs(T.ShapeUtils.area(pts(a)))), rh = Math.min(5, w * .3); let star = true; for (let i = 0; i < n; i++) { const j = (i + 1) % n; if ((g[i * 2] - cx) * (g[j * 2 + 1] - cz) - (g[i * 2 + 1] - cz) * (g[j * 2] - cx) >= 0 === (T.ShapeUtils.area(pts(a)) < 0)) star = false; }
    if (star) for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = [g[i * 2], top - .15, g[i * 2 + 1]], Q = [g[j * 2], top - .15, g[j * 2 + 1]]; M.tri(A, Q, [cx, top + rh, cz], rc, -1, id, axis(A, Q), top); } else ring(M, g, inset(a), top, 1.6, rc, id, cap);
  } else if (roof === 3 && extra) ring(M, grow(a, eave), extra, top, old ? 2.6 : 1.9, rc, id, cap);
  else { cap(a, top + .02, rc, -2); if (h > 8 && wall !== 2) { const c = T.ShapeUtils.triangulateShape(pts(a), []), k = Math.min(3, 1 + n / 8 | 0); for (let i = 0; i < k; i++) { const f = c[rnd(id + i) * c.length | 0]; if (!f) break; const x = (a[f[0] * 2] + a[f[1] * 2] + a[f[2] * 2]) / 3, z = (a[f[0] * 2 + 1] + a[f[1] * 2 + 1] + a[f[2] * 2 + 1]) / 3, s = sum ? 2.2 : 1.1; M.box(x - s, top, z - s, x + s, top + (sum ? 2.6 : 1.4), z + s, wc.clone().multiplyScalar(.85)); } } }
}
const inset = a => grow(a, -2.2);

// --- archways: the way through a house to its yard
const FLAT = [[0, 0], [0, 0], [0, 0], [0, 0]], on = (W, u, o, y) => [W.x + W.t[0] * u + W.n[0] * o, y, W.z + W.t[1] * u + W.n[1] * o];
/** How the shader divides a plain wall of this kind: a storey and a bay, in metres. */
const beat = (wall, l, h) => { const [H, w] = [[3.75, 2.7], [2.85, 3.15], [9, 5], [3.4, 1.7], [3.3, 3.3]][wall], n = Math.max(1, Math.floor(h / H + .5)), m = Math.max(1, Math.floor(l / w + .5)); return [h / n, l / m]; };
/** A plain wall with ways through it. Round a hole it has no windows: whole bays and whole storeys stay blank, so that none is cut in two. */
/** From where to where a mural goes up its wall; on a front described by hand it keeps to whole floors, so that no window is cut in half. */
export function muralHeight(sq, [b, k, , , y0, y1]) { const B = sq.b[b], F = known(B[7], B[0]); if (!F?.f.floors || !plan(B[0], B[6], F).some(e => e.i === k)) return [y0, y1]; const at = [0]; for (const f of F.f.floors) at.push(at.at(-1) + f); return [B[2] + at[1] + .12, B[2] + at.filter(v => v < y1 - B[2] + 1.6).at(-1) - .12]; }
function cutWall(M, W, H, { g0, h, low, wall, id, f, wc }, painted = []) {
  const { l } = W, N = [W.n[0], 0, W.n[1]], [fh, bw] = beat(wall, l, h), blank = wall === 1 ? 2.4 : 1.4, put = (u, v, y0, y1, plain) => { if (v - u > .01 && y1 - y0 > .01) M.quad([on(W, u, 0, y0), on(W, v, 0, y0), on(W, v, 0, y1), on(W, u, 0, y1)], N, wc, [[u, y0 - g0], [v, y0 - g0], [v, y1 - g0], [u, y1 - g0]], wall, id, plain ? [blank, h, 0] : [l, h, f]); };
  const B = []; for (const [u, v, g] of H) { const q = { a: Math.max(0, Math.floor((u - .3) / bw) * bw), b: Math.min(l, Math.ceil((v + .3) / bw) * bw), y: Math.min(g0 + h, g0 + Math.ceil((g.top + .3 - g0) / fh) * fh), H: [[u, v, g.top]] }, p = B.at(-1); if (p && q.a < p.b + .01) { p.b = Math.max(p.b, q.b); p.y = Math.max(p.y, q.y); p.H.push(...q.H); } else B.push(q); }
  for (const [, , u, v] of painted) B.push({ a: Math.max(0, Math.floor(u / bw) * bw), b: Math.min(l, Math.ceil(v / bw) * bw), y: g0 + h, H: [] }); B.sort((p, q) => p.a - q.a); // a wall with a mural has no windows behind it
  let u = 0; for (const q of B) { put(u, q.a, low, g0 + h); put(q.a, q.b, q.y, g0 + h); let p = q.a; for (const [a, b, top] of q.H) { put(p, a, low, q.y, true); put(Math.max(p, a), b, top, q.y, true); p = Math.max(p, b); } put(p, q.b, low, q.y, true); u = q.b; } put(u, l, low, g0 + h);
}
/** Takes away what was drawn since `from` inside a box before a wall: along it, outwards, and up to a height. What crosses the box is cut at its sides. */
function clear(M, S, from, first, W, [u0, u1, o0, o1, y1, y0 = -1e3]) {
  const planes = [q => q.u - u0, q => u1 - q.u, q => q.o - o0, q => o1 - q.o, q => y1 - q.p[1], q => q.p[1] - y0], P = M.p.splice(from), N = M.n.splice(from), C = M.c.splice(from), F = M.f.splice(from / 3 * 4), V = M.w.splice(from), give = q => M.v(q.p, q.n, { r: q.c[0], g: q.c[1], b: q.c[2] }, q.f, q.w), three = l => { for (let i = 2; i < l.length; i++) { give(l[0]); give(l[i - 1]); give(l[i]); } };
  const mix = (a, b, t) => { const m = (x, y) => x.map((v, i) => v + (y[i] - v) * t); return { p: m(a.p, b.p), n: m(a.n, b.n), c: m(a.c, b.c), f: m(a.f, b.f), w: m(a.w, b.w), u: a.u + (b.u - a.u) * t, o: a.o + (b.o - a.o) * t }; };
  for (let i = 0; i < P.length; i += 9) { let l = [0, 3, 6].map(k => { const j = i + k, p = P.slice(j, j + 3), X = p[0] - W.x, Z = p[2] - W.z; return { p, n: N.slice(j, j + 3), c: C.slice(j, j + 3), f: F.slice(j / 3 * 4, j / 3 * 4 + 4), w: V.slice(j, j + 3), u: X * W.t[0] + Z * W.t[1], o: X * W.n[0] + Z * W.n[1] }; });
    if (planes.some(d => l.every(q => d(q) <= 1e-4))) { three(l); continue; } for (const d of planes) { const inn = [], out = []; l.forEach((a, k) => { const b = l[(k + 1) % l.length], p = d(a), q = d(b); (p >= 0 ? inn : out).push(a); if (p > 0 && q < 0 || p < 0 && q > 0) { const m = mix(a, b, p / (p - q)); inn.push(m); out.push(m); } }); if (out.length > 2) three(out); l = inn; if (l.length < 3) break; } }
  for (let i = S.length - 1; i >= first; i--) { const q = S[i][0].map(p => [(p[0] - W.x) * W.t[0] + (p[2] - W.z) * W.t[1], (p[0] - W.x) * W.n[0] + (p[2] - W.z) * W.n[1], p[1]]); if (q.some(p => p[0] < u1) && q.some(p => p[0] > u0) && q[0][1] > -.5 && q[0][1] < 2 && Math.min(...q.map(p => p[2])) < y1 && Math.max(...q.map(p => p[2])) > y0) S.splice(i, 1); }
}
/** The same in a front that was described by hand, where the ceiling stays under the first floor: the whole bay gives way to plain wall with the opening in it. */
function drawnGate(M, S, from, first, e, H, g0, c) {
  const W = { x: e.x, z: e.z, l: e.l, t: e.t, n: e.n }, N = [e.n[0], 0, e.n[1]], y1 = g0 + e.f.floors[0] - .13, edge = e.f.edge ?? .35, row = bays(e.f, 0, edge, e.l - edge); for (const [u, v, g] of H) {
    const cut = row.filter(b => b.m + b.bw / 2 > u - .3 && b.m - b.bw / 2 < v + .3), a = Math.max(0, Math.min(u - .4, ...cut.map(b => b.m - b.bw / 2))), b = Math.min(e.l, Math.max(v + .4, ...cut.map(b => b.m + b.bw / 2))), top = Math.min(g.top, y1 - .3), hi = Math.max(y1, top), put = (p, q, lo, up) => { if (q - p > .01 && up - lo > .01) M.quad([on(W, p, .03, lo), on(W, q, .03, lo), on(W, q, .03, up), on(W, p, .03, up)], N, c, [[p, lo - g0], [q, lo - g0], [q, up - g0], [p, up - g0]], 5.4, 7); };
    clear(M, S, from, first, W, [a, b, -.6, 1.9, hi]); put(a, u, g0 - DEEP, hi); put(v, b, g0 - DEEP, hi); put(u, v, top, hi); portal(M, W, u, v, { ...g, top }, g0, paint(e.f.trim || '#e6e0d2'), c, true); }
}
/** The frame of the opening; in old houses its head is round. */
function portal(M, W, u, v, g, g0, trim, wc, old) {
  { const [x, , z] = on(W, (u + v) / 2, .5, 0); if (v - u < 1.9 || u < .24 || v > W.l - .24 || gateAt(x, z) || inside(x, z)) return; } // at a corner, or where the way goes on under the next house, there is only the hole
  const N = [W.n[0], 0, W.n[1]], w = v - u, m = (u + v) / 2, rise = old && w < 6 ? Math.min(w * .32, 1.2) : 0, y = g.top - rise, k = .24, d = .08, R = w / 2, n = 12, lo = g0 - 1.5, arc = (r, h) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [m + Math.cos(a) * r, y + Math.sin(a) * h]; }), face = (q, o, c, N_ = N, kind = 6) => M.quad(q.map(([a, b]) => on(W, a, o, b)), N_, c, kind === 6 ? FLAT : q.map(([a, b]) => [a, b - g0]), kind, 7);
  for (const [a, b, s] of [[u - k, u, -1], [v, v + k, 1]]) { face([[a, lo], [b, lo], [b, y], [a, y]], d, trim); const e = s < 0 ? a : b; M.quad([on(W, e, 0, lo), on(W, e, d, lo), on(W, e, d, y), on(W, e, 0, y)], [W.t[0] * s, 0, W.t[1] * s], trim, FLAT, 6, 7); }
  if (!rise) { face([[u - k, y], [v + k, y], [v + k, y + k], [u - k, y + k]], d, trim); M.quad([on(W, u - k, 0, y + k), on(W, v + k, 0, y + k), on(W, v + k, d, y + k), on(W, u - k, d, y + k)], [0, 1, 0], trim, FLAT, 6, 7); return; }
  const A = arc(R, rise), Q = arc(R + k, rise + k); for (let i = 0; i < n; i++) { const [a, b, p, q] = [A[i], A[i + 1], Q[i], Q[i + 1]]; face([a, b, q, p], d, trim); face([a, b, [b[0], g.top + .01], [a[0], g.top + .01]], .012, wc, N, 5.4); // the corner between the round head and the ceiling
    const x = (a[0] + b[0]) / 2 - m, t = Math.hypot(x / R / R, .8 / rise) || 1; M.quad([on(W, a[0], d, a[1]), on(W, b[0], d, b[1]), on(W, b[0], -.3, b[1]), on(W, a[0], -.3, a[1])], [-W.t[0] * x / R / R / t, -.8 / rise / t, -W.t[1] * x / R / R / t], wc.clone().multiplyScalar(.7), FLAT, 6, 7); face([a, b, [b[0], g.top + .01], [a[0], g.top + .01]], -.3, wc.clone().multiplyScalar(.6), [-N[0], 0, -N[2]]); }
}
/** Walls, ceiling and floor of the ways through; the further from daylight, the darker. */
function passages(M, S, s) {
  for (const g of s.gates || []) {
    const a = g.wall, n = a.length / 2, id = s.b[g.b][7], g0 = s.b[g.b][2], F = known(id, s.b[g.b][0]), wc = (F ? paint(F.f.ground || F.f.wall) : paintOf(s.b[g.b][4], id)).clone().lerp(col('#cfc8ba'), .45), mouth = g.side.map((q, i) => q < 0 ? null : [a[i * 2], a[i * 2 + 1], a[(i * 2 + 2) % a.length], a[(i * 2 + 3) % a.length]]).filter(Boolean);
    const shade = (x, z) => { let d = 30; for (const [p, q, P, Q] of mouth) { const X = P - p, Z = Q - q, t = Math.max(0, Math.min(1, ((x - p) * X + (z - q) * Z) / (X * X + Z * Z || 1))); d = Math.min(d, Math.hypot(x - p - X * t, z - q - Z * t)); } return .30 + .70 * Math.exp(-d / 3); }, dim = (c, k) => ({ r: c.r * k, g: c.g * k, b: c.b * k }), out = [];
    for (let i = 0; i < n; i++) { const x = a[i * 2], z = a[i * 2 + 1], X = a[(i * 2 + 2) % a.length] - x, Z = a[(i * 2 + 3) % a.length] - z, l = Math.hypot(X, Z), m = Math.max(1, Math.ceil(l / 1.3)), N = [Z / l, 0, -X / l]; if (l < .01) continue; for (let k = 0; k < m; k++) { const p = [x + X * k / m, z + Z * k / m], q = [x + X * (k + 1) / m, z + Z * (k + 1) / m]; out.push(p); if (g.side[i] >= 0) continue;
      const lo = Math.min(g0 - 1, ht(...p) - .5), c = [q, p, p, q].map(v => dim(wc, shade(...v))), P = [[q[0], lo, q[1]], [p[0], lo, p[1]], [p[0], g.top, p[1]], [q[0], g.top, q[1]]], uv = [[-l * (k + 1) / m, lo - g0], [-l * k / m, lo - g0], [-l * k / m, g.top - g0], [-l * (k + 1) / m, g.top - g0]]; for (const j of [0, 1, 2, 0, 2, 3]) M.v(P[j], N, c[j], [...uv[j], 5.4, id], [0, 0, 0]); } }
    const pt = out.map(p => new T.Vector2(...p)), tar = col('#77757a'), lid = wc.clone().multiplyScalar(.8); for (const f of T.ShapeUtils.triangulateShape(pt, [])) { let [p, q, r] = f.map(i => out[i]); if ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) < 0) [q, r] = [r, q]; for (const v of [p, q, r]) M.v([v[0], g.top, v[1]], [0, -1, 0], dim(lid, shade(...v)), [0, 0, 6, id], [0, 0, 0]); for (const v of [p, r, q]) M.v([v[0], ht(...v) + .05, v[1]], [0, 1, 0], dim(tar, shade(...v)), [0, 0, -2, id], [0, 0, 0]); }
    for (const [x, z, X, Z] of mouth) S.glow.push([(x + X) / 2, (z + Z) / 2, 0, 3]);
  }
}
function ring(M, out, inn, top, rh, rc, id, cap) { const o = pts(out), i = pts(inn), all = [...o, ...i]; for (const f of T.ShapeUtils.triangulateShape(o, [i])) { const q = f.map(k => [all[k].x, k < o.length ? top - .15 : top + rh, all[k].y]), low = f.filter(k => k < o.length); const e = low.length > 1 ? [all[low[1]].x - all[low[0]].x, all[low[1]].y - all[low[0]].y] : [1, 0], l = Math.hypot(...e) || 1; M.tri(...q, rc, -1, id, [e[0] / l, e[1] / l], top); } cap(inn, top + rh, rc.clone().multiplyScalar(.85), -2); }

const GLOW = { value: 0 }, HUE = {}, hue = c => HUE[c] ||= col(c), inked = s => {
  share(s); s.uniforms.uGlow = GLOW; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBg,aFg;varying vec3 vBg,vFg;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBg=aBg;vFg=aFg;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBg,vFg;uniform float uGlow;').replace('#include <map_fragment>', 'vec3 ink=pow(mix(pow(vBg,vec3(.4545)),pow(vFg,vec3(.4545)),texture2D(map,vMapUv).r),vec3(2.2));diffuseColor.rgb*=ink;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=ink*uGlow;'); };
/** The boards glow a little after dark. Board and letters are mixed the way the eye sees them, not the way light adds up: else thin dark letters on a light board fade to grey a few steps away. */
export const lightSigns = k => { GLOW.value = k * 1.1; };
/** One name on its board: a thin frame and the letters, as large as the board lets them be. White is ink. */
function letters(g, name, x, y, w, h) { const o = h * .1, fit = w - h * .56; g.strokeStyle = '#808080'; g.lineWidth = Math.max(1.5, h * .035); g.strokeRect(x + o, y + o, w - 2 * o, h - 2 * o); let s = h * .6; g.font = `700 ${s}px Georgia, 'Times New Roman', serif`; const tw = g.measureText(name).width; if (tw > fit) g.font = `700 ${Math.max(h * .36, s * fit / tw)}px Georgia, 'Times New Roman', serif`; g.fillStyle = '#fff'; g.fillText(name, x + w / 2, y + h * .54, fit); }
/** The boards of a square in one mesh. Their names are written once into a sheet that belongs to this square and goes away with it: one byte a point, how much ink is there. The colours of board and letters come with the corners. `px`: points a metre. */
function boards(S, px) {
  const { AW, AH, CH, cells, list } = sheet(S.map(e => e[2]), px);
  const ink = new Uint8Array(AW * AH); if (typeof document !== 'undefined') { const cv = document.createElement('canvas'); cv.width = AW; cv.height = AH; const g = cv.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, AW, AH); g.textAlign = 'center'; g.textBaseline = 'middle'; for (const c of list) letters(g, c.name, c.x, c.y, c.w, CH); const src = g.getImageData(0, 0, AW, AH).data; for (let i = 0; i < ink.length; i++) ink[i] = src[i * 4]; cv.width = cv.height = 0; } // the checks build houses without a page: there the sheet stays blank, and the boards and their names are the same
  const t = new T.DataTexture(ink, AW, AH, T.RedFormat, T.UnsignedByteType); t.unpackAlignment = 1; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 8; t.needsUpdate = true;
  const p = [], n = [], uv = [], bg = [], fg = []; for (const [q, N, r] of S) { const c = cells.get(r.name + '|' + r.w), u0 = (c.x + .5) / AW, u1 = (c.x + c.w - .5) / AW, v0 = (c.y + CH - .5) / AH, v1 = (c.y + .5) / AH, B = hue(r.bg), F = hue(r.fg); for (const i of [0, 1, 2, 0, 2, 3]) { p.push(...q[i]); n.push(...N); uv.push(i === 1 || i === 2 ? u1 : u0, i > 1 ? v1 : v0); bg.push(B.r, B.g, B.b); fg.push(F.r, F.g, F.b); } }
  const G = new T.BufferGeometry(); for (const [k, a, d] of [['position', p, 3], ['normal', n, 3], ['uv', uv, 2], ['aBg', bg, 3], ['aFg', fg, 3]]) G.setAttribute(k, new T.Float32BufferAttribute(a, d));
  const M = new T.MeshStandardMaterial({ map: t, roughness: .88, envMapIntensity: .35 }); M.onBeforeCompile = inked; /* matt paint: a glossy board mirrors the sky and its dark letters turn pale */ const m = new T.Mesh(G, M); m.receiveShadow = true; m.userData.own = true; m.userData.signs = S.map(e => e[2].name); m.userData.sheet = [AW, AH]; return m;
}
/** A board on a plain wall, its middle `c` metres along it, `w` half its width: `q` says whose name is on it (signs.js). */
function hang(M, S, { x, z, t, N, g0, id }, c, w, y, q) { const v = BOARD / 2, at = (u, o, y) => [x + t[0] * u + N[0] * o, g0 + y, z + t[1] * u + N[2] * o], a = at(c - w, .16, y - v), b = at(c + w, .16, y - v), d = at(c + w, .16, y + v), f = at(c - w, .16, y + v), Z = [[0, 0], [0, 0], [0, 0], [0, 0]], dk = col('#3a3a3c');
  S.push([[a, b, d, f], N, q]); M.quad([at(c - w, .02, y + v), f, d, at(c + w, .02, y + v)], [0, 1, 0], WHITE, Z, 6, id); M.quad([at(c - w, .02, y - v), at(c + w, .02, y - v), b, a], [0, -1, 0], dk, Z, 6, id); for (const s of [-1, 1]) M.quad([at(c + w * s, .02, y - v), at(c + w * s, .16, y - v), at(c + w * s, .16, y + v), at(c + w * s, .02, y + v)], [t[0] * s, 0, t[1] * s], dk, Z, 6, id); }
/** What hangs on a wall that looks at a busy street: awnings and balconies. The boards are not here: they are the places of the map (signs.js). */
function dress(M, w) {
  const { x, z, X, Z, l, N, g0, h, id, old } = w, tx = (X - x) / l, tz = (Z - z) / l, at = (u, o, y) => [x + tx * u + N[0] * o, g0 + y, z + tz * u + N[2] * o], nb = Math.max(1, Math.floor(l / 2.7 + .5)), bw = l / nb, n = Math.max(1, Math.floor(h / 3.75 + .5)), fh = h / n, y0 = old ? Math.min(3.2, fh - .5) : 3.05;
  for (let b = 0; b < nb - 1;) { const k = 2 + (rnd(id + b * .7) * 2 | 0), e = Math.min(nb, b + k), u0 = b * bw + .15, u1 = e * bw - .15;
    if (rnd(id * 2.3 + b) < .3) { const c = pick(['#b5432f', '#2f6a55', '#d9a441', '#3c5a86', '#e8dfcc'].map(col), id + b), y = Math.max(y0, 3.12) /* 1.9 m are left under its edge */ + Math.max(0, ...[.6, 1.35].flatMap(o => street({ x, z, t: [tx, tz], n: [N[0], N[2]] }, u0, u1, o)).map(v => v - g0)), a = at(u0, .04, y - .42), q = at(u1, .04, y - .42), d = at(u1, 1.35, y - 1), f = at(u0, 1.35, y - 1); M.quad([f, d, q, a], [N[0] * .4, .9, N[2] * .4], c, [[0, 0], [0, 0], [0, 0], [0, 0]], 6, id); M.awnings.push(at((u0 + u1) / 2, 1.35, y - 1.22)); M.quad([at(u0, 1.35, y - 1.22), at(u1, 1.35, y - 1.22), d, f], N, c, [[0, 0], [0, 0], [0, 0], [0, 0]], 6, id); } b = e; }
  if (old && n > 1) for (let f = 1; f < n; f++) for (let b = 0; b < nb; b++) if (rnd(id + b * 5.1 + f * .7) < .16 && (b + f) % 2) { const m = (b + .5) * bw, y = f * fh + .22, W = .95, d = .85, dk = col('#2a2a2c'); const z0 = [[0, 0], [0, 0], [0, 0], [0, 0]]; M.quad([at(m - W, 0, y), at(m + W, 0, y), at(m + W, d, y), at(m - W, d, y)].reverse(), [0, 1, 0], WHITE, z0, 6, id); M.quad([at(m - W, d, y - .16), at(m + W, d, y - .16), at(m + W, d, y), at(m - W, d, y)], N, WHITE, z0, 6, id); M.quad([at(m - W, 0, y - .3), at(m + W, 0, y - .3), at(m + W, d, y - .16), at(m - W, d, y - .16)], [0, -1, 0], WHITE, z0, 6, id);
    M.quad([at(m - W, d, y), at(m + W, d, y), at(m + W, d, y + 1), at(m - W, d, y + 1)], N, dk, [[0, 0], [2 * W, 0], [2 * W, 1], [0, 1]], 7, id); for (const s of [-1, 1]) M.quad([at(m + W * s, 0, y), at(m + W * s, d, y), at(m + W * s, d, y + 1), at(m + W * s, 0, y + 1)], [tx * s, 0, tz * s], dk, [[0, 0], [d, 0], [d, 1], [0, 1]], 7, id); }
}
export function* housesOf(s, px = 112) {
  const M = new Mesher(true), S = [], g = new T.Group(); g.userData.hung = { boards: S, awnings: M.awnings, floors: M.floors }; S.glow = g.userData.glow = []; S.own = new Map(); for (const q of signsOf(s)) (S.own.get(q.b) || S.own.set(q.b, []).get(q.b)).push(q); let k = 0; for (const b of s.b) { house(M, S, b, s, k); if (++k % 24 === 0) yield; } passages(M, S, s); yield;
  if (M.p.length) g.add(M.mesh()); for (const [R, m] of M.rooms) { const o = m.mesh(); g.add(o); R.fake = [o]; delete R.drawn; } yield; // the drawn windows of a shop go away when its real room is there
  if (S.length) { g.add(boards(S, px)); yield; }
  return g;
}
/** The same houses from far away: plain blocks with the same walls and windows. With `tint` each is one flat colour and a shell `out` metres round the house. */
export function blocksOf(list, tint = null, out = 0) {
  const M = new Mesher(); for (const [no, b] of list.entries()) {
    const { a: a0, wall: wall0, id } = b, F = known(id, a0), [g, h0] = low(b, F); if (!tint && F?.f.own) continue; const a = tint ? grow(a0, out) : a0, h = h0 + out, wall = F ? F.f.kind ?? 0 : wall0, n = a.length / 2, top = g + h, wc = tint ? col(tint(list[no], no)) : F ? paint(F.f.wall) : paintOf(wall, id); let cx = 0, cz = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, x = a[i * 2], z = a[i * 2 + 1], X = a[j * 2], Z = a[j * 2 + 1], l = Math.hypot(X - x, Z - z); cx += x / n; cz += z / n; if (l < .1) continue; M.quad([[x, g - DEEP, z], [X, g - DEEP, Z], [X, top, Z], [x, top, z]], [-(Z - z) / l, 0, (X - x) / l], wc, [[0, -DEEP], [l, -DEEP], [l, h], [0, h]], tint ? 6 : wall, id, [l, h, 0]); }
    const s = pts(a), rc = tint ? wc.clone().lerp(WHITE, .22) : wall === 4 || wall === 0 && h < 14 ? pick(ROOF, id + .5) : col('#807a72'); if (wall === 4 || wall === 0 && n < 7) { const rh = Math.min(5, Math.sqrt(Math.abs(T.ShapeUtils.area(s))) * .28); for (let i = 0; i < n; i++) { const j = (i + 1) % n; M.tri([a[i * 2], top, a[i * 2 + 1]], [a[j * 2], top, a[j * 2 + 1]], [cx, top + rh, cz], rc, tint ? 6 : -1, id, [1, 0], top); } } else for (const f of T.ShapeUtils.triangulateShape(s, [])) M.tri(...f.map(i => [s[i].x, top, s[i].y]), rc, tint ? 6 : -2, id);
  }
  if (!M.p.length) return null; const m = M.mesh(); m.castShadow = false; m.receiveShadow = false; return m;
}
