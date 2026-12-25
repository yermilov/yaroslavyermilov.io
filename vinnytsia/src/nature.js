// Sky, sun, water, trees.
import * as T from 'three';
import { B, ht, rnd } from './world.js';
import { NOISE, Shape, U, canvas, col, plain, texture } from './kit.js';

const SKY = `uniform vec3 d,hz,zn;uniform float nt,t;${NOISE}
vec3 skyAt(vec3 q,float clouds){float y=max(q.y,0.);float s=max(dot(q,d),0.);vec3 c=mix(hz,zn,1.-exp(-y*3.6));c=mix(c,hz*1.08,pow(s,3.)*.35*(1.-nt));c+=vec3(1.,.62,.3)*(pow(s,10.)*.28+pow(s,60.)*.35)*(1.-nt*.85);
vec3 dusk=mix(vec3(.62,.30,.22),vec3(.035,.055,.14),1.-exp(-y*5.));dusk+=vec3(.55,.2,.05)*pow(s,5.)*exp(-y*6.);c=mix(c,dusk,nt);
if(clouds>0.){vec2 p=q.xz/(y+.14)*1.25+t*.004;float k=fbm(p)+.25*fbm(p*3.1)-.12;float m=smoothstep(.5,.78,k)*smoothstep(.015,.2,y);vec3 lit=mix(vec3(.72,.70,.74),vec3(1.12,.98,.84),smoothstep(.85,.5,k)*.6+pow(s,4.)*.5);c=mix(c,mix(lit,vec3(.26,.16,.19),nt),m*.8*clouds);
if(nt>.3){vec2 g=floor(q.xz/(y+.3)*240.);c+=step(.9975,h12(g))*nt*smoothstep(.1,.4,y)*(1.-m)*.7;}}
return c;}`;
const uni = { d: U.sun, hz: U.haze, zn: U.zenith, nt: U.night, t: U.time };
export function sky() {
  const m = new T.Mesh(new T.SphereGeometry(4000, 40, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: uni, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;${SKY}
void main(){vec3 q=normalize(v);vec3 c=skyAt(q,1.);c+=vec3(1.,.8,.55)*pow(max(dot(q,d),0.),1400.)*9.*(1.-nt);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); m.frustumCulled = false; m.renderOrder = -1; return m;
}
/** The river: one sheet at height 0; the ground goes under it at the banks. */
export function water() {
  const [x0, x1, z0, z1] = B.rim, g = new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), boat = { value: new T.Vector4() }, tM = { value: null }, mir = { value: 0 }, res = { value: new T.Vector2(1, 1) };
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { ...uni, boat, tM, mir, res }, transparent: true, depthWrite: true, vertexShader: 'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `varying vec3 w;uniform vec4 boat;uniform sampler2D tM;uniform float mir;uniform vec2 res;${SKY}
void main(){vec3 e=cameraPosition-w;float D=length(e);e/=D;vec2 p=w.xz;float a=1./(1.+D*.007);vec2 g=vec2(0);vec2 q=p*.42+vec2(t*.05,t*.03);
for(int i=0;i<4;i++){float s=exp2(float(i));float n0=n2(q*s+t*.25*float(i)),nx=n2(q*s+vec2(.12,0)+t*.25*float(i)),nz=n2(q*s+vec2(0,.12)+t*.25*float(i));g+=vec2(nx-n0,nz-n0)*(i<2?1.:.75);}
vec2 b=p-boat.xy;float along=dot(b,vec2(sin(boat.z),cos(boat.z))),off=dot(b,vec2(cos(boat.z),-sin(boat.z)));float back=-along;float wake=boat.w*smoothstep(0.,2.,back)*exp(-back*.035)*smoothstep(1.6+back*.12,back*.06,abs(abs(off)-back*.27));float foam=boat.w*smoothstep(-1.,1.,back)*exp(-back*.09)*smoothstep(1.5+back*.05,.2,abs(off));
g+=vec2(cos(along*2.),sin(off*2.))*wake*.35;vec3 n=normalize(vec3(g.x*1.5*a,1.,g.y*1.5*a));float f=.03+.97*pow(1.-max(dot(e,n),0.),5.);vec3 r=reflect(-e,n);r.y=abs(r.y);vec3 s=skyAt(r,.6);if(mir>.5){vec2 u=gl_FragCoord.xy/res;u.x=1.-u.x;u+=vec2(-n.x*.16,-abs(n.z)*.05-n.z*.16)*clamp(30./D,.12,1.);u.y=min(u.y,.998);s=texture2D(tM,clamp(u,.002,.998)).rgb;}
s+=vec3(1.,.75,.45)*pow(max(dot(r,d),0.),260.)*4.*(1.-nt);vec3 deep=mix(vec3(.055,.095,.085),vec3(.01,.016,.03),nt);vec3 c=mix(deep*(1.+.5*fbm(p*.03)),s,f);c=mix(c,vec3(.75,.8,.8)*(1.-nt*.75),clamp(foam*(.4+.8*n2(p*2.6-t))+wake*.35,0.,.85));
float fog=1.-exp(-pow(D*.00042,1.6));c=mix(c,mix(hz,vec3(.2,.11,.12),nt),fog);gl_FragColor=vec4(c,.96);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); m.userData = { boat: boat.value, tM, mir, res }; return m;
}

// --- trees
const leafMap = (() => { let t; return () => t ||= (() => { const [c, g] = canvas(256); for (let i = 0; i < 620; i++) { const a = rnd(i) * 6.3, d = Math.sqrt(rnd(i + .2)) * (100 + 16 * rnd(i + .9)), l = 120 + rnd(i + .5) * 135 | 0; g.save(); g.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.rotate(rnd(i + .7) * 6.3); g.fillStyle = `rgb(${l},${l},${l * .85 | 0})`; g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(0, -7, 9, 0); g.quadraticCurveTo(0, 7, -8, 0); g.fill(); g.restore(); } return texture(c); })(); })();
/** Crown of leaf cards. spread(u) gives the radius at height u of the crown, both 0 to 1. */
function crown(cards, low, spread, size, seed) {
  const p = [], c = [], n = [], uv = [], v = new T.Vector3(), o = new T.Vector3(), m = new T.Matrix4(), e = new T.Euler();
  for (let i = 0; i < cards; i++) { const u = (i + .5) / cards, a = i * 2.39996 + seed, r = spread(u) * (.55 + .5 * Math.sqrt(rnd(i + seed))), x = Math.cos(a) * r, z = Math.sin(a) * r, y = low + u * (1 - low - size * .5), s = size * (.75 + .5 * rnd(i + seed + .6)); e.set((rnd(i + .3) - .5) * 2.2, rnd(i + .4 + seed) * 6.3, (rnd(i + .5) - .5) * 2.2); m.makeRotationFromEuler(e);
    for (const [X, Z] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { v.set(X * s, Z * s, 0).applyMatrix4(m); p.push(x + v.x, y + v.y, z + v.z); o.set(x + v.x * .6, (y - low - (1 - low) * .42 + v.y * .6) * .8 + .12, z + v.z * .6).normalize(); n.push(o.x, o.y, o.z); const d = Math.min(1.12, .5 + .62 * (r / (spread(u) + .001)) * (.55 + .5 * u)); c.push(d, d, d); uv.push(X * .5 + .5, Z * .5 + .5); } }
  const g = new T.BufferGeometry(); for (const [k, a, s] of [['position', p, 3], ['normal', n, 3], ['color', c, 3], ['uv', uv, 2]]) g.setAttribute(k, new T.Float32BufferAttribute(a, s)); return g;
}
function trunk(h, r, white) { const s = new Shape(), c = white ? '#cfc9bd' : '#5d4d3f'; s.lathe([[r * 1.5, 0], [r, .05], [r * .8, h * .6], [r * .35, h]], 7, 0, 0, 0, c); for (let i = 0; i < 5; i++) { const a = i * 1.256 + .4, y = h * (.45 + i * .1), l = .2 + rnd(i) * .08, X = Math.sin(a), Z = Math.cos(a), w = r * .4; s.quad([X * r * .3 - Z * w, y, Z * r * .3 + X * w], [X * r * .3 + Z * w, y, Z * r * .3 - X * w], [X * l + Z * w * .3, y + l * .9, Z * l - X * w * .3], [X * l - Z * w * .3, y + l * .9, Z * l + X * w * .3], c); } return s.geometry(); }
const KINDS = [ // crown, trunk, width by height, hue
  [() => crown(74, .24, u => .46 * Math.sin(Math.PI * Math.min(1, .12 + u * .86)) ** .7, .15, 1), () => trunk(.62, .024), h => Math.min(h * .95, 3.4 + h * .5), [.25, .36, .25]],
  [() => crown(66, .3, u => .42 * Math.sin(Math.PI * Math.min(1, .2 + u * .78)) ** .8, .16, 5), () => trunk(.66, .022), h => Math.min(h * .85, 3 + h * .45), [.215, .38, .28]],
  [() => crown(70, .1, u => .17 * Math.sin(Math.PI * Math.min(1, .1 + u * .85)) ** .6, .085, 9), () => trunk(.7, .017), h => h * .9, [.23, .36, .25]],
  [() => crown(90, .08, u => .27 * (1 - u) ** .85 + .02, .085, 3), () => trunk(.8, .018), h => h * .95, [.33, .3, .2]],
  [() => crown(70, .34, u => .3 * Math.sin(Math.PI * Math.min(1, .15 + u * .8)) ** .8, .12, 7), () => trunk(.8, .016, 1), h => Math.min(h * .8, 2.6 + h * .4), [.215, .42, .33]],
];
let made; const kinds = () => made ||= KINDS.map(([c, t, w, h]) => ({ crown: c(), trunk: t(), w, h }));
const sway = m => { m.onBeforeCompile = s => { s.uniforms.uT = U.time; s.uniforms.uS = U.leaf; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{vec3 o=instanceMatrix[3].xyz;float a=uT*1.1+o.x*.13+o.z*.17;transformed.xz+=vec2(sin(a),cos(a*.8))*.012*position.y*position.y+sin(uT*3.+position.x*22.+o.x)*.004;}
#endif`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n{float q=length(vViewPosition);if(q<5.&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(1.5,5.,q))discard;}').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(.20,.20,.05)*uS;').replace('#include <common>', '#include <common>\nuniform float uS;'); }; return m; };
let leafM, barkM; const mats = () => [leafM ||= sway(new T.MeshStandardMaterial({ map: leafMap(), alphaTest: .42, side: T.DoubleSide, vertexColors: true, roughness: .85 })), barkM ||= plain({ roughness: .95 })];
export function treesOf(s) {
  const g = new T.Group(), by = KINDS.map(() => []), t = s.t, [L, K] = mats(), o = new T.Object3D(), q = new T.Color();
  for (let i = 0; i < t.length; i += 3) { const r = rnd(t[i] * .7 + t[i + 1]), wet = ht(t[i], t[i + 1]) < 2.6; by[t[i + 2] > 13 && r < .16 ? 2 : r > .93 ? 3 : r > .8 ? 4 : wet || r > .45 ? 1 : 0].push(i); }
  by.forEach((l, k) => { if (!l.length) return; const d = kinds()[k], a = new T.InstancedMesh(d.crown, L, l.length), b = new T.InstancedMesh(d.trunk, K, l.length); l.forEach((i, n) => { const h = t[i + 2] * 1.08 + 1, w = d.w(h) * (.85 + rnd(i) * .32); o.position.set(t[i], ht(t[i], t[i + 1]) - .08, t[i + 1]); o.rotation.y = rnd(i + .4) * 6.3; o.scale.set(w, h, w); o.updateMatrix(); a.setMatrixAt(n, o.matrix); b.setMatrixAt(n, o.matrix); a.setColorAt(n, q.setHSL(d.h[0] + (rnd(i + .7) - .5) * .05, d.h[1] + (rnd(i + .2) - .5) * .12, d.h[2] + (rnd(i + .8) - .5) * .1)); }); a.castShadow = a.receiveShadow = b.castShadow = true; a.computeBoundingSphere(); b.computeBoundingSphere(); g.add(a, b); });
  return g;
}
