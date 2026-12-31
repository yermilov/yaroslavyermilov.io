// The sky: air lit by the sun, clouds, moon, stars, the glow of the city at night; the sunlight; rain and snow in the air.
import * as T from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import { NOISE, SKYUV, U, glowing } from './kit.js';
import { moonAt, sunAt } from './time.js';
import { clamp } from './world.js';

const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const QUAD = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false;
/** Draws one picture with a shader over the whole target. */
export const paint = (rd, m, to) => { quad.material = m; rd.setRenderTarget(to); rd.render(quad, flat); };
export const pass = (uniforms, fragmentShader) => new T.ShaderMaterial({ uniforms, vertexShader: QUAD, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, fog: false });

// what is left of the sun's light at this height above the horizon
const through = s => { const deg = Math.asin(clamp(s, -1, 1)) * 57.3, m = 1 / (Math.max(0, s) + .15 * Math.pow(Math.max(.2, deg + 3.885), -1.253)); return [[.0464, .33], [.108, .33], [.265, .33]].map(([r]) => Math.exp(-(r + .055) * Math.min(m, 38))); };

export function heaven(rd, sc, phone) {
  const half = { type: T.HalfFloatType, depthBuffer: false, magFilter: T.LinearFilter, minFilter: T.LinearFilter, wrapS: T.RepeatWrapping, generateMipmaps: false }, tex = new T.WebGLRenderTarget(256, 128, half); U.tSky.value = tex.texture;
  const S = { sun: { value: new T.Vector3(0, 1, 0) }, moon: { value: new T.Vector3() }, lit: { value: 0 }, cloud: { value: 0 }, city: { value: 0 }, ground: { value: new T.Color() }, gray: { value: new T.Color() }, snow: U.snow, haze: { value: 0 } };
  const air = pass(S, `varying vec2 vUv;uniform vec3 sun,moon,ground,gray;uniform float lit,cloud,city,haze;
const vec3 R=vec3(5.8e-6,13.5e-6,33.1e-6);const float A=6371e3,O=6431e3;
vec2 ball(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1.,-1.);h=sqrt(h);return vec2(-b-h,-b+h);}
vec3 glow(vec3 d,vec3 s,float M){vec3 o=vec3(0,A+180.,0);vec2 e=ball(o,d,O);float L=e.y;vec2 g=ball(o,d,A);if(g.x>0.&&g.y>g.x)L=min(L,g.x);float mu=dot(d,s),pr=.0597*(1.+mu*mu),pm=.1194*(1.-.5776)*(1.+mu*mu)/pow(1.5776-1.52*mu,1.5);vec3 r=vec3(0),m=vec3(0);float dr=0.,dm=0.,x0=0.;
for(int i=0;i<20;i++){float q=(float(i)+1.)/20.,x1=L*q*q,ds=x1-x0;vec3 p=o+d*(x0+x1)*.5;x0=x1;float h=length(p)-A,a=exp(-h/8000.)*ds,b=exp(-h/1200.)*ds;dr+=a;dm+=b;vec2 gr=ball(p,s,A-900.);if(gr.y>gr.x&&gr.y>0.)continue;float l=ball(p,s,O).y/6.,lr=0.,lm=0.;for(int j=0;j<6;j++){float k=length(p+s*(float(j)+.5)*l)-A;lr+=exp(-k/8000.)*l;lm+=exp(-k/1200.)*l;}vec3 t=exp(-(R*(dr+lr)+vec3(M)*1.1*(dm+lm)+vec3(.65e-6,1.881e-6,.085e-6)*(dr+lr)*.9));r+=t*a;m+=t*b;}
return r*R*pr+m*M*pm;}
void main(){float v=(vUv.y-.5)*2.,y=v*abs(v),a=(vUv.x-.5)*6.2831853,c=sqrt(max(0.,1.-y*y));vec3 d=vec3(sin(a)*c,y,cos(a)*c);
if(y<0.){vec3 h=ground*(1.-.35*smoothstep(0.,-.5,y));gl_FragColor=vec4(h,1.);return;}
d=normalize(vec3(d.x,max(d.y,.004),d.z));vec3 q=glow(d,sun,6e-6+2.4e-5*haze)*23.;q+=dot(q,vec3(.25,.5,.25))*vec3(.22,.24,.26);
q+=glow(d,moon,8e-6)*.012*lit;float n=exp(-y*7.);q+=vec3(.0012,.0019,.0042)+city*mix(vec3(.004,.0042,.006),vec3(.060,.041,.024),n)*.55;
vec3 g=gray*(.72+.5*smoothstep(0.,.9,y))+city*mix(vec3(.030,.0265,.0275),vec3(.074,.056,.043),n)*.9;float k=smoothstep(.35,1.,cloud);g+=q*.12*(1.-k);
gl_FragColor=vec4(mix(q,g,k),1.);}`);

  const uni = { ...S, tSky: U.tSky, uTime: U.time, wind: U.wind, key: { value: new T.Color() }, sunny: { value: 0 }, moonny: { value: 0 }, stars: { value: 0 }, env: { value: 0 } };
  const dome = new T.Mesh(new T.SphereGeometry(4000, 48, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: uni, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform sampler2D tSky;uniform vec3 sun,moon,key,gray;uniform float lit,cloud,city,uTime,wind,sunny,moonny,stars,env;${NOISE}${SKYUV}
float puff(vec2 p){float a=0.,k=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){a+=k*n2(p);p=m*p+3.1;k*=.5;}return a;}
void main(){vec3 q=normalize(v);vec3 c=skyAt(tSky,vec3(q.x,q.y<0.?q.y:max(q.y,.004),q.z));if(q.y<0.){gl_FragColor=vec4(env>.5?c:skyAt(tSky,vec3(q.x,.004,q.z)),1.);return;}
float s=max(dot(q,sun),0.),clear=1.-smoothstep(.35,1.,cloud);vec2 p=q.xz/(q.y+.10)*1.1+vec2(uTime*.0016*wind,uTime*.0007*wind);float f=puff(p),edge=mix(.72,.36,cloud),d=smoothstep(edge,edge+.24,f)*smoothstep(.0,.12,q.y)*smoothstep(.04,.2,cloud);
if(env<.5){if(stars>0.){vec2 G=skyUv(q)*vec2(900.,420.),g=floor(G),o=(fract(G)-.5-.5*vec2(h12(g+5.),h12(g+9.))+.25)*vec2(max(.15,length(q.xz)),1.);float w=h12(g);c+=step(.9955,w)*stars*smoothstep(.20,.07,length(o))*(.4+1.8*pow(h12(g+3.),3.))*smoothstep(.03,.3,q.y)*(1.-d)*clear*vec3(.05,.055,.065);}
vec3 mx=normalize(cross(moon,vec3(0,1,0))),my=cross(mx,moon);vec2 m=vec2(dot(q,mx),dot(q,my))/.0062;float r=length(m);if(dot(q,moon)>0.&&r<1.){vec3 n=vec3(m,sqrt(1.-r*r));float ph=acos(clamp(lit*2.-1.,-1.,1.));float l=smoothstep(-.05,.2,dot(n,vec3(sin(ph),0.,cos(ph))));c+=moonny*l*(.7+.5*n2(m*3.))*vec3(.9,.86,.78)*(1.-d);}c+=moonny*.02*exp(-r*.09)*lit;}
float d2=smoothstep(edge,edge+.3,puff(p+sun.xz*.16+.02)),lt=clamp(1.-d2*.75,0.,1.);vec3 cc=gray*(.75+.35*lt)+key*(.028+.10*pow(s,6.))*lt+city*vec3(.045,.036,.032);cc=mix(cc,c,exp(-q.y*9.)*.75);
float heavy=smoothstep(.55,1.,cloud);c=mix(c,cc,d*(1.-heavy)*.92);c*=mix(1.,.80+.42*puff(p*.55+7.),heavy*smoothstep(.02,.3,q.y));
c+=key*sunny*(smoothstep(.99994,.99998,s)*30.+pow(s,900.)*.5+pow(s,60.)*.035)*(1.-d*.96)*clear;
gl_FragColor=vec4(c,1.);}` })); dome.frustumCulled = false; dome.renderOrder = -1; sc.add(dome);

  const sun = new SunLight('#ffffff', 1), pm = new T.PMREMGenerator(rd), es = new T.Scene(); sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1536 : 2560); Object.assign(sun.shadow.camera, { near: 1, far: phone ? 130 : 210 }); sun.shadow.bias = -.0002; sun.shadow.normalBias = .06; sun.shadow.radius = 2.2; sc.add(sun);
  let env = null, told = '';
  const sky = {
    dome, sun, tex, e: 1, light: 0,
    /** How far shadows are drawn: farther when one looks from high above. */
    reach(d) { sun.shadow.camera.far = Math.max(phone ? 130 : 210, d * 2); },
    /** Does `f` in the light that is not in the sky now: a sun or a moon where there is none, none where there is one. */
    other(f) { const v = sun.visible; sun.visible = !v; try { return f(); } finally { sun.visible = v; } },
    /** Sets sun, moon, clouds and everything that follows from them. Cheap when nothing changed enough to be seen. */
    set(ms, w, force) {
      const key = `${ms / 6e4 | 0} ${w.cloud} ${w.fog} ${w.snow} ${w.rain} ${w.cover} ${w.wet}`; if (key === told && !force) return false; told = key;
      const s = sunAt(ms), m = moonAt(ms), up = s[1], v = through(up), cl = smooth(.35, 1, w.cloud) * .985, day = smooth(-.105, .06, up), dusk = smooth(-.02, .16, up), night = 1 - smooth(-.06, .03 + .07 * w.cloud, up);
      S.sun.value.set(...s); S.moon.value.set(...m.at); S.lit.value = m.lit * smooth(-.05, .1, m.at[1]); S.cloud.value = Math.max(w.cloud, w.fog); S.haze.value = .25 + .5 * w.fog + .3 * (w.temp > 18 ? 1 : 0); S.city.value = night;
      const open = 1 - cl, I = 20 * smooth(-.012, .03, up) * open, g = 2.5 * Math.pow(Math.max(0, up), .8) + .16 * day; S.gray.value.setRGB(g * .93, g * .985, g * 1.06).multiplyScalar(1 - .35 * w.rain);
      const moonI = .10 * S.lit.value * open * night; if (I > .02 || moonI < .004) { sun.position.set(...(up > .01 ? s : [s[0], .01, s[2]])).normalize(); sun.color.setRGB(...v); sun.intensity = I; } else { sun.position.set(...m.at).normalize(); sun.color.setRGB(.62, .74, 1); sun.intensity = moonI; } sun.visible = sun.intensity > .003;
      U.sun.value.copy(sun.position); U.key.value.copy(sun.color).multiplyScalar(sun.intensity); uni.key.value.setRGB(...v).multiplyScalar(20 * smooth(-.03, .03, up)); uni.sunny.value = open; uni.moonny.value = (.4 + .6 * night) * smooth(.98, .6, w.cloud); uni.stars.value = night ** 3;
      const e = sun.intensity * Math.max(.02, sun.position.y) / Math.PI, sky0 = open * (.55 * day * Math.pow(Math.max(.03, up + .1), .5)) + g * cl; const snow = w.cover * .35; S.ground.value.setRGB(.17 + snow, .165 + snow, .15 + snow).multiplyScalar(e + sky0).add(new T.Color(.035, .025, .016).multiplyScalar(night));
      this.light = e + sky0; this.night = night; this.up = up; U.night.value = smooth(.25, .75, night); U.amb.value.setRGB(1, 1, 1).multiplyScalar(sky0 + .02);
      paint(rd, air, tex); rd.setRenderTarget(null); es.add(dome); const at = dome.position.clone(); dome.position.set(0, 0, 0); uni.env.value = 1; const old = env; env = pm.fromScene(es, 0, 1, 5000, { size: phone ? 64 : 128 }); uni.env.value = 0; old?.dispose(); sc.add(dome); dome.position.copy(at); sc.environment = env.texture; sc.environmentIntensity = 1; void dusk; return true;
    },
  };
  return sky;
}

/** Rain and snow: streaks and flakes in a box that goes with the eye. Lamps light them up. */
export function falling(sc, phone) {
  const N = phone ? 1600 : 5200, g = new T.InstancedBufferGeometry(), r = new Float32Array(N * 4); for (let i = 0; i < r.length; i++) r[i] = Math.random(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('r', new T.InstancedBufferAttribute(r, 4)); g.instanceCount = N;
  const u = { uTime: U.time, wind: U.wind, tLamp: U.tLamp, tGrd: U.tGrd, lampBox: U.lampBox, grdBox: U.grdBox, uAmb: U.amb, uN: U.night, snow: { value: 0 }, much: { value: 0 }, go: { value: new T.Vector3() }, rmA: U.rmA, rmT: U.rmT, rmB: U.rmB };
  const m = new T.ShaderMaterial({ uniforms: u, fog: false, toneMapped: false, side: T.DoubleSide, vertexShader: `attribute vec4 r;uniform float uTime,wind,snow,much,uN;uniform vec3 lampBox,grdBox,uAmb,go;uniform vec4 rmA,rmT,rmB;uniform sampler2D tLamp,tGrd;varying vec3 c;varying vec2 q;
void main(){vec3 B=vec3(34.,18.,34.);float v=mix(8.5+3.*r.w,1.1+.7*r.w,snow);vec3 w=vec3(wind*.32+.4,-v,wind*.12);vec3 p=r.xyz*B+w*uTime;if(snow>.5)p.xz+=vec2(sin(uTime*1.3+r.w*40.),cos(uTime*1.1+r.w*31.))*.35;vec3 e=cameraPosition+normalize(vec3(-viewMatrix[0][2],0.,-viewMatrix[2][2]))*9.;p=mod(p-e+B*.5,B)-B*.5+e;
float gr=texture2D(tGrd,(p.xz-grdBox.xy)*grdBox.z+.5).r;vec3 d=normalize(w-go*.5),to=normalize(cameraPosition-p),s=normalize(cross(d,to));float l=mix(.42+.3*r.w,.018,snow),k=mix(.0028,.014+.010*r.w,snow);float D=length(cameraPosition-p);k=max(k,D*.00055);vec3 x=p+s*position.x*k+(snow>.5?normalize(cross(to,s))*(position.y*2.-1.)*k:-d*position.y*l);
vec2 lq=(p.xz-lampBox.xy)*lampBox.z+.5;vec3 lit=texture2D(tLamp,lq).rgb*exp(-max(0.,p.y-gr-2.)*.1)*uN;c=uAmb*mix(.55,.9,snow)+lit*mix(.6,.5,snow);q=vec2(position.x,snow>.5?position.y*2.-1.:0.);
float on=step(r.w*.999,much)*step(gr-.3,p.y)*smoothstep(.6,2.2,D)*smoothstep(17.,11.,D);vec2 ro=p.xz-rmA.xy;float ru=dot(ro,rmT.xy),rv=-dot(ro,rmT.zw);if(rmA.w>.5&&ru>-.1&&ru<rmB.x+.1&&rv>-rmB.w-.05&&rv<rmB.z+.1)on=0.;gl_Position=projectionMatrix*viewMatrix*vec4(x,1.);if(on<=0.)gl_Position=vec4(2.,2.,2.,1.);q.y*=1.;c=c*on;}`, fragmentShader: `varying vec3 c;varying vec2 q;uniform float snow;void main(){float a=snow>.5?smoothstep(1.,.2,length(q)):(1.-abs(q.x))*.30;gl_FragColor=vec4(c,a);}` });
  glowing(m); const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 5; sc.add(o); return { o, set(w) { u.snow.value = w.snow > 0 ? 1 : 0; u.much.value = clamp((w.rain || w.snow) * 1.15, 0, 1); o.visible = u.much.value > .01; }, go: u.go.value };
}
