// Small things every part of the picture uses: a triangle collector with colours, canvases, and the uniforms and shader pieces all materials share.
// Every lit material here knows its place in the world, gets wet, gathers snow, stands in the light of street lamps and fades into the sky behind it.
import * as T from 'three';
const v = value => ({ value });
export const U = {
  time: v(0), sun: v(new T.Vector3(-.62, .44, .5).normalize()), key: v(new T.Color()), amb: v(new T.Color(1, 1, 1)), night: v(0), lit: v(.5), shops: v(1), leaf: v(1), gold: v(0), grass: v(1),
  wet: v(0), snow: v(0), rain: v(0), fall: v(0), wind: v(3), fog: v(.0003), tSky: v(null), tLamp: v(null), tGrd: v(null), lampBox: v(new T.Vector3(0, 0, .002)), grdBox: v(new T.Vector3(0, 0, .002)), tCol: v(null), tNrm: v(null),
  // the room one can look into: its corner x, z, floor, and is it there; its axes; width, height, depth, thickness of the wall; how many lamps, windows, people, and is the eye inside
  rmA: v(new T.Vector4()), rmT: v(new T.Vector4(1, 0, 0, 1)), rmB: v(new T.Vector4(1, 1, 1, 1)), rmK: v(new T.Vector4()), rmL: v(Array.from({ length: 14 }, () => new T.Vector4())), rmW: v(Array.from({ length: 7 }, () => new T.Vector4())), rmP: v(Array.from({ length: 8 }, () => new T.Vector4())),
  rmDay: v(new T.Color()), rmWarm: v(new T.Color()), rmAmb: v(new T.Color()), rmGlow: v(0), tRm: v(null),
};
/** The uniforms every material with fog carries. A material with a patch of its own calls this from it. */
export const share = s => { for (const [k, u] of Object.entries({ uTime: 'time', uSun: 'sun', uKey: 'key', uAmb: 'amb', uN: 'night', uLit: 'lit', uShops: 'shops', uLeaf: 'leaf', uGold: 'gold', uGrass: 'grass', uWet: 'wet', uSnow: 'snow', uRain: 'rain', uWind: 'wind', uFog: 'fog', tSky: 'tSky', tLamp: 'tLamp', tGrd: 'tGrd', lampBox: 'lampBox', grdBox: 'grdBox', tCol: 'tCol', tNrm: 'tNrm', rmA: 'rmA', rmT: 'rmT', rmB: 'rmB', rmK: 'rmK', rmL: 'rmL', rmW: 'rmW', rmP: 'rmP', rmDay: 'rmDay', rmWarm: 'rmWarm', rmAmb: 'rmAmb', rmGlow: 'rmGlow', tRm: 'tRm' })) s.uniforms[k] = U[u]; };
export const col = c => c instanceof T.Color ? c : new T.Color(c);
export const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: false })]; };
export const texture = (c, srgb = true, aniso = 8) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t; };
export const NOISE = `
#ifndef NOISE_
#define NOISE_
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n2(p)*.5+n2(p*2.03+7.1)*.27+n2(p*4.1+3.7)*.15+n2(p*8.2+1.3)*.08;}
#endif
`;
/** The sky as one picture: around, and up with more room near the horizon. The lower half holds the light the ground throws back. */
export const SKYUV = `
#ifndef SKYUV_
#define SKYUV_
vec2 skyUv(vec3 d){return vec2(atan(d.x,d.z)*.1591549+.5,.5+.5*sign(d.y)*sqrt(abs(d.y)));}
vec3 skyAt(sampler2D t,vec3 d){return texture2D(t,skyUv(d)).rgb;}
#endif
`;
export const RIPPLE = `
#ifndef RIPPLE_
#define RIPPLE_
/* rings of rain drops: the slope of the water */
vec2 drops(vec2 p,float t,float k){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(1.6+float(i)*1.1)+float(i)*7.3,c=floor(q),f=fract(q)-.5;vec2 r=h22(c);float a=fract(t*(.9+.5*r.x)+r.y);vec2 d=f-(r-.5)*.5;float l=length(d),w=l-a*.42;o+=step(1.-k,h12(c+floor(t*(.9+.5*r.x)+r.y)))*d/(l+.01)*sin(clamp(w*46.,-3.14,3.14))*(1.-a)*smoothstep(.07,.0,abs(w));}return o;}
#endif
`;
/** Inside a room: where a point is in it (along the wall, up, inwards), and how light falls there. ROOMCUT: the material leaves the room empty; INSIDE: it can stand in it and takes its light. */
const ROOM = `
#if defined(INSIDE)||defined(ROOMCUT)
uniform vec4 rmA,rmT,rmB,rmK;
vec3 roomP(vec3 p){vec2 d=p.xz-rmA.xy;return vec3(dot(d,rmT.xy),p.y-rmA.z,-dot(d,rmT.zw));}
float roomIn(vec3 q){vec3 s=step(vec3(-.06,-.12,-rmB.w-.4),q)*step(q,vec3(rmB.x+.06,rmB.y+.06,rmB.z+.06));return rmA.w*s.x*s.y*s.z*smoothstep(-rmB.w,.05,q.z);}
#endif
#ifdef INSIDE
uniform vec4 rmL[14],rmW[7],rmP[8];uniform vec3 rmDay,rmWarm,rmAmb;uniform sampler2D tRm;
/* q, n: point and normal in the room; e: towards the eye; a: roughness; sp: what a mirror there would show */
vec3 roomLight(vec3 q,vec3 n,vec3 e,float a,out vec3 sp){
 vec3 r=reflect(-e,n),s=(mix(vec3(0.),rmB.xyz,step(0.,r))-q)/(r+sign(r)*1e-4+1e-5),day=vec3(0.),lamp=vec3(0.);float t=max(0.,min(s.x,min(s.y,s.z))),a2=max(a*a*a*a,.0008);vec3 h=q+r*t;float back=smoothstep(.05,.0,h.z),soft=.03+a*t*.75,sky=0.;
 for(int i=0;i<7;i++){if(float(i)>=rmK.y)break;vec4 w=rmW[i];vec2 m=vec2(w.x+w.y,w.z+w.w)*.5;vec3 d=vec3(mix(clamp(q.xy,w.xz,w.yw),m,.55),-.12)-q;float l=dot(d,d),A=(w.y-w.x)*(w.w-w.z),k=inversesqrt(l);day+=A*max(0.,-d.z*k)*max(0.,(dot(n,d)*k+.22)/1.22)/(3.14*l+A);vec2 b=abs(h.xy-m)-vec2(w.y-w.x,w.w-w.z)*.5;sky+=smoothstep(soft,-soft,b.x)*smoothstep(soft,-soft,b.y);}
 float hot=0.;for(int i=0;i<14;i++){if(float(i)>=rmK.x)break;vec4 L=rmL[i];vec3 d=L.xzy-q;float l=dot(d,d),k=inversesqrt(l),p=abs(L.w)/(l+.22);d*=k;if(L.w<0.)p*=.05+1.9*smoothstep(.30,.80,d.y);lamp+=p*max(0.,(dot(n,d)+.12)/1.12);float x=max(0.,dot(n,normalize(d+e))),z=x*x*(a2-1.)+1.;hot+=min(a2/(z*z)*.08,30.)*p*step(0.,dot(n,d));}
 vec3 f=min(q,rmB.xyz-q),c=mix(1.-.42*exp(-max(f,0.)*vec3(3.,3.,3.)),vec3(1.),abs(n));float dim=c.x*c.y*c.z;vec2 v=vec2(1.);if(n.y>.6&&q.y<.06){v=texture2D(tRm,vec2(q.x/rmB.x,q.z/rmB.z)).rg;dim*=.45+.55*v.x;for(int i=0;i<8;i++){if(float(i)>=rmK.z)break;vec2 o=q.xz-rmP[i].xy;float z=1.-.62*exp(-dot(o,o)*11.);v*=z;dim*=z;}}
 vec3 amb=rmAmb*(.82+.18*n.y*(q.y<rmB.y*.5?1.:-1.));sp=mix(amb*.85,rmDay*(.55+.45*smoothstep(-.1,.4,r.y)),clamp(sky,0.,1.)*back)*mix(1.,dim,.7)+rmWarm*hot*v.y;
 return rmDay*day*v.x+rmWarm*lamp*v.y+amb*dim;}
#endif
`;
const C = T.ShaderChunk;
C.fog_pars_vertex = `#ifdef USE_FOG
varying float vFogDepth;varying vec3 vWp;
#endif`;
C.fog_vertex = `#ifdef USE_FOG
vFogDepth=-mvPosition.z;{vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWp=(modelMatrix*wq).xyz;}
#endif`;
C.fog_pars_fragment = `#ifdef USE_FOG
varying float vFogDepth;varying vec3 vWp;
uniform sampler2D tSky,tLamp,tGrd;uniform vec3 lampBox,grdBox,uSun,uAmb,uKey;uniform float uTime,uN,uLit,uShops,uWet,uSnow,uRain,uFog,uLeaf,uGold,uGrass,uWind;
float gMirror=0.,gDry=0.;vec3 gWn=vec3(0.,1.,0.);${NOISE}${SKYUV}
float groundAt(vec2 p){return texture2D(tGrd,clamp((p-grdBox.xy)*grdBox.z+.5,.004,.996)).r;}
/* light of street lamps, headlights and shop windows, seen from above: it lies on the ground and climbs the walls beside it */
vec3 lampLight(vec3 p,vec3 n){vec2 q=(p.xz+n.xz*2.3-lampBox.xy)*lampBox.z+.5,e=smoothstep(vec2(.5),vec2(.44),abs(q-.5));float k=e.x*e.y;if(k<=0.)return vec3(0.);float h=p.y-groundAt(p.xz);return texture2D(tLamp,q).rgb*k*exp(-max(0.,h-1.5)*.17)*smoothstep(12.,7.,h)*(.66+.34*n.y);}
vec3 airAt(vec3 d){return skyAt(tSky,normalize(vec3(d.x,max(d.y,0.)*.6+.012,d.z)));}
vec3 inAir(vec3 c,vec3 p){vec3 d=p-cameraPosition;float l=length(d);d/=max(l,.001);float k=1.-exp(-pow(l*uFog,1.15)*exp(-max(0.,min(p.y,cameraPosition.y)-45.)*.008));gMirror*=1.-k;return mix(c,airAt(d),k);}${ROOM}
#endif`;
{ // light and shade in a room lie close to the eye: more looks into the shadow map, so that no grain is seen
  const a = C.shadowmap_pars_fragment, i = a.indexOf('shadow = (\n'), j = a.indexOf(') * 0.2;', i); if (i < 0 || j < 0) throw Error('three.js changed its shadows'); C.shadowmap_pars_fragment = `${a.slice(0, i)}\n#ifdef INSIDE\nshadow=0.;for(int i=0;i<14;i++)shadow+=texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(i,14,phi)*radius*.9,shadowCoord.z));shadow/=14.;\n#else\n${a.slice(i, j + 8)}\n#endif\n${a.slice(j + 8)}`; }
C.clipping_planes_fragment += `
#if defined(USE_FOG)&&defined(ROOMCUT)
{vec3 q=roomP(vWp);if(rmA.w>.5&&q.x>-.03&&q.x<rmB.x+.03&&q.z>-rmB.w&&q.z<rmB.z+.03&&q.y>-3.&&q.y<rmB.y)discard;}
#endif`;
C.fog_fragment = `#ifdef USE_FOG
#ifdef GLOWS
gl_FragColor.rgb*=exp(-length(vWp-cameraPosition)*uFog);
#else
#ifdef INSIDE
gl_FragColor.rgb=mix(inAir(gl_FragColor.rgb,vWp),gl_FragColor.rgb,roomIn(roomP(vWp))*rmK.w);
#else
gl_FragColor.rgb=inAir(gl_FragColor.rgb,vWp);
#endif
#endif
#if defined(OPAQUE)
gl_FragColor.a=1.+gMirror;
#endif
#endif`;
C.emissivemap_fragment += `
#if defined(USE_FOG)&&defined(STANDARD)
gWn=transformDirectionByInverseViewMatrix(normal,viewMatrix);
#ifdef INSIDE
gDry=max(gDry,roomIn(roomP(vWp)));
#endif
#ifndef DRY
{float up=gWn.y,w=uWet*(1.-gDry)*(1.-metalnessFactor)*smoothstep(-.4,.35,up);diffuseColor.rgb*=mix(1.,.58,w);roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.34),w*smoothstep(.2,.9,up));
if(uSnow>.01){float s=n2(vWp.xz*3.1)*.5+n2(vWp.xz*.7)*.5,k=smoothstep(.5,.86,up+(s-.5)*.3)*smoothstep(0.,.22,uSnow-.55*s*(1.-uSnow))*(1.-gDry);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),k);roughnessFactor=mix(roughnessFactor,.82,k);metalnessFactor*=1.-k;gMirror*=1.-k;}}
#endif
#endif`;
C.lights_fragment_maps += `
#if defined(USE_FOG)&&defined(USE_ENVMAP)&&defined(STANDARD)
{vec3 r=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);float low=smoothstep(-.12,.42,r.y+.004*max(0.,vWp.y-6.)),k=mix(.30,1.,low);radiance*=mix(vec3(1.,.97,.93)*k,vec3(1.),low);
#ifdef USE_CLEARCOAT
clearcoatRadiance*=k;
#endif
}
#endif`;
C.aomap_fragment += `
#if defined(USE_FOG)&&defined(STANDARD)
#ifdef INSIDE
{vec3 q=roomP(vWp);float k=roomIn(q);if(uN>.001)reflectedLight.directDiffuse+=material.diffuseColor*lampLight(vWp,gWn)*(1.-k);if(k>.001){vec3 e=normalize(cameraPosition-vWp),sp,l;e=vec3(dot(e.xz,rmT.xy),e.y,-dot(e.xz,rmT.zw));vec3 n=vec3(dot(gWn.xz,rmT.xy),gWn.y,-dot(gWn.xz,rmT.zw));l=roomLight(q,n,e,roughnessFactor,sp);vec3 f=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);f+=(max(vec3(1.-roughnessFactor),f)-f)*pow(1.-max(0.,dot(n,e)),5.);reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,material.diffuseColor*l,k);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,sp*f,k);}}
#else
if(uN>.001)reflectedLight.directDiffuse+=material.diffuseColor*lampLight(vWp,gWn);
#endif
#endif`;
T.Material.prototype.onBeforeCompile = share;
/** Light that is added to the picture. The picture's alpha stays: above 1 it says how much of a mirror the ground is. */
export const glowing = m => Object.assign(m, { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });

export class Shape {
  constructor() { this.p = []; this.n = []; this.c = []; this.e = null; }
  v(p, n, c, e) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c.r, c.g, c.b); if (e) (this.e ||= []).push(...e); }
  tri(a, b, d, c, e) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; c = col(c); this.v(a, n, c, e?.[0] || e); this.v(b, n, c, e?.[1] || e); this.v(d, n, c, e?.[2] || e); return this; }
  quad(a, b, d, f, c) { return this.tri(a, b, d, c).tri(a, d, f, c); }
  /** A box by its middle; top: how much narrower and shorter the upper side is. */
  box(w, h, l, x, y, z, c, { top = [1, 1], turn = 0, tilt = 0 } = {}) {
    const X = w / 2, Y = h / 2, Z = l / 2, q = [[-X, -Y, -Z], [X, -Y, -Z], [X, -Y, Z], [-X, -Y, Z], [-X * top[0], Y, -Z * top[1]], [X * top[0], Y, -Z * top[1]], [X * top[0], Y, Z * top[1]], [-X * top[0], Y, Z * top[1]]].map(([a, b, d]) => { const b2 = b * Math.cos(tilt) - d * Math.sin(tilt), d2 = b * Math.sin(tilt) + d * Math.cos(tilt); return [x + a * Math.cos(turn) + d2 * Math.sin(turn), y + b2, z - a * Math.sin(turn) + d2 * Math.cos(turn)]; });
    for (const [a, b, d, f] of [[4, 7, 6, 5], [0, 1, 2, 3], [0, 4, 5, 1], [2, 6, 7, 3], [1, 5, 6, 2], [3, 7, 4, 0]]) this.quad(q[a], q[b], q[d], q[f], c); return this;
  }
  /** A turned body: profile [[radius, height], ...] from the bottom up, `n` sides, smooth or faceted. */
  lathe(profile, n, x, y, z, c, { smooth = true, turn = 0, sx = 1, sz = 1 } = {}) {
    c = col(c); for (let i = 0; i + 1 < profile.length; i++) for (let k = 0; k < n; k++) {
      const [r0, h0] = profile[i], [r1, h1] = profile[i + 1], a = turn + k / n * 2 * Math.PI, b = turn + (k + 1) / n * 2 * Math.PI, at = (r, h, t) => [x + Math.sin(t) * r * sx, y + h, z + Math.cos(t) * r * sz], P = [at(r0, h0, a), at(r0, h0, b), at(r1, h1, b), at(r1, h1, a)];
      if (!smooth) { this.quad(P[0], P[1], P[2], P[3], c); continue; }
      const dh = h1 - h0, dr = r0 - r1, l = Math.hypot(dh, dr) || 1, N = t => [Math.sin(t) * dh / l, dr / l, Math.cos(t) * dh / l]; const [A, B] = [N(a), N(b)];
      for (const [q, m] of [[P[0], A], [P[1], B], [P[2], B], [P[0], A], [P[2], B], [P[3], A]]) this.v(q, m, c);
    } return this;
  }
  /** Copy of another shape, turned and moved. */
  add(s, x = 0, y = 0, z = 0, turn = 0, k = 1) { const C = Math.cos(turn), S = Math.sin(turn); for (let i = 0; i < s.p.length; i += 3) { const [a, b, d] = [s.p[i] * k, s.p[i + 1] * k, s.p[i + 2] * k], [n, m, o] = [s.n[i], s.n[i + 1], s.n[i + 2]]; this.p.push(x + a * C + d * S, y + b, z - a * S + d * C); this.n.push(n * C + o * S, m, -n * S + o * C); this.c.push(s.c[i], s.c[i + 1], s.c[i + 2]); } return this; }
  geometry() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; }
  mesh(m, shadow = true) { const k = new T.Mesh(this.geometry(), m); k.castShadow = shadow; k.receiveShadow = true; return k; }
}
export const plain = (o = {}) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, ...o });
/** Free what a removed part of the scene held on the graphics card. */
export const dispose = g => g.traverse(o => { o.geometry?.dispose(); if (o.userData.own) { o.material.map?.dispose(); o.userData.also?.dispose(); o.material.dispose(); } o.isInstancedMesh && o.dispose(); });
