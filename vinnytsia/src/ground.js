// The ground: near us a mesh every 4 m with real surfaces chosen by a drawn plan of streets, pavements and lawns; far away one coarse sheet of the whole city.
import * as T from 'three';
import { B, along, deck, ht, knot, laid, rnd, trueStreet, within2 } from './world.js';
import { brink } from './law.js';
import { PAVED, TURN } from './yard.js';
import { RIPPLE, canvas, share, texture } from './kit.js';
import { TEX } from './tex.js';

/** Cracks in old asphalt: the borders between the cells round scattered points, straight pieces that fork, and here and there a piece is missing. The line where a noise has one value, drawn before, closed into loops like the contours of a map. px: metres in a pixel. */
const CRACK = `
float crack(vec2 p,float px){vec2 i=floor(p),f=fract(p),o=vec2(0),r=vec2(0);float m=9.,e=9.,who=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),d=g+h22(i+g)-f;float l=dot(d,d);if(l<m){m=l;r=d;o=g;}}
for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=o+vec2(float(x),float(y)),d=g+h22(i+g)-f,k=d-r;if(dot(k,k)<1e-4)continue;float l=dot(.5*(r+d),normalize(k));if(l<e){e=l;who=h12((i+o)+(i+g)+.5);}}
float w=.010+.006*who;return smoothstep(w+.42*px,w*.3,e)*min(1.,w/(.25*px+1e-4))*step(.42,who);}`;
const patch = (m, plan) => {
  m.defines.ROOMCUT = '';
  m.onBeforeCompile = s => {
    share(s); s.uniforms.tK = { value: plan };
    s.fragmentShader = s.fragmentShader.replace('#include <fog_pars_fragment>', `#include <fog_pars_fragment>\nuniform sampler2D tK;vec2 gTilt=vec2(0.);float gRough=.9;${TEX}${RIPPLE}${CRACK}`).replace('#include <map_fragment>', `
{vec3 k=texture2D(tK,vMapUv).rgb,tint=texture2D(map,vMapUv).rgb;vec2 p=vWp.xz;float D=length(cameraPosition-vWp),near=smoothstep(60.,14.,D),mid=smoothstep(260.,60.,D);
float big=n2(p*.045),mdm=n2(p*.31),fw=.5*fwidth(k.r)+.5*fwidth(k.g)+.5*fwidth(k.b)+.04;
float r=smoothstep(.5-fw,.5+fw,k.r),v=smoothstep(.5-fw,.5+fw,k.g),e=smoothstep(.5-fw*1.6,.5+fw*1.6,k.b+(n2(p*2.3)-.5)*.5*step(.03,k.b));
vec3 c0,n0,c1,n1,g,gn;float grow=uGrass;
lay(p*.42,5.,c0,n0);lay(p*.36,6.,c1,n1);float bald=smoothstep(.45,.75,n2(p*.21)*.6+n2(p*1.3)*.4+(.45-grow*.45));g=mix(c0*mix(vec3(.120,.098,.052),vec3(.066,.098,.028),grow)*(.75+.5*mdm),c1*vec3(.082,.064,.042),bald*(1.-.55*grow));gn=mix(n0,n1,bald*.7);g*=mix(vec3(1.),tint*4.2,.45);
vec3 c=g,n=gn;float rough=.95,dry=0.,flatness=0.;
if(e>.003){vec3 q,w;lay(p*.45,8.,q,w);vec3 z=q*tint*.62*(.8+.4*mdm);c=mix(c,z,e);n=mix(n,w,e);rough=mix(rough,.92,e);}
if(v>.003){vec3 q,w;float plaza=step(tint.b*1.02,tint.r*.78),laid=smoothstep(.35,.65,k.b)*step(r,.5);if(plaza>.5)lay(p*.40,4.,q,w);else{q=tone(p*.52,2.);w=bump(p*.52,2.);}vec3 z=q*tint*(.80+.4*big)*(.9+.2*mdm);
if(laid>.01){/* small blocks: brown ones in rows, grey ones two and two */vec2 g0=mat2(${[Math.cos(TURN), Math.sin(TURN), -Math.sin(TURN), Math.cos(TURN)].map(v => v.toFixed(4))})*p,u,i,f,px=vec2(length(fwidth(g0)));float grey=step(tint.r*.62,tint.b);vec2 size;if(grey>.5){vec2 b=floor(g0/.42);f=fract(g0/.42);if(mod(b.x+b.y,2.)>.5)f=f.yx;float half_=floor(f.y*2.);f.y=fract(f.y*2.);i=b*3.+vec2(half_,half_*2.);size=vec2(.42,.21);}else{size=vec2(.21,.14);u=g0/size;u.x+=.5*mod(floor(u.y),2.);i=floor(u);f=fract(u);}
vec2 e2=min(f,1.-f)*size;float lod=smoothstep(.5,.12,px.x/size.y),h=h12(i),joint=1.-smoothstep(.006,.014+px.x*.7,min(e2.x,e2.y));vec3 s=tint*(1.02+mix(.42,.55,grey)*(h-.5)*lod)*(1.+.42*step(.93,h12(i+5.))*lod*(1.-.6*grey))*(.80+.34*big)*(.90+.2*mdm);s*=mix(.86,1.-.62*joint,lod);z=mix(z,s,laid);w=mix(w,vec3((f-.5)*-.35*lod*(1.-joint),.5),laid);}
c=mix(c,z,v);n=mix(n,w,v);rough=mix(rough,.84,v);flatness=max(flatness,v*.35);}
if(r>.003){vec3 q,w,q2,w2;lay(p*.33,0.,q,w);lay(p*.29,1.,q2,w2);float old=smoothstep(.42,.6,n2(p*.07+3.)*.7+n2(p*.5)*.3),cut=step(.90,h12(floor(p*vec2(.13,.21)+.03*mdm)));vec3 z=mix(q,q2,old)*tint*(.74+.42*big+.16*mdm)*(1.-.10*cut);w=mix(w,w2,old);
float split=near*old*smoothstep(.50,.62,n2(p*.33+17.));if(split>.02)z*=1.-.45*split*crack(p*.42+(vec2(n2(p*3.1),n2(p*3.1+9.))-.5)*.22,fwidth(p.x)+fwidth(p.y));float sett=smoothstep(.4,.6,k.b);if(sett>.01){/* cobbles in rows across the street */vec2 u=mat2(.968,.25,-.25,.968)*p*vec2(4.6,6.6);u.x+=.5*mod(floor(u.y),2.)+.3*n2(p*1.7);u.y+=.25*n2(p*2.1+5.);vec2 i=floor(u),f=fract(u)-.5;float h=h12(i),lod=smoothstep(.55,.12,max(length(dFdx(u)),length(dFdy(u)))),d=max(abs(f.x)*1.02,abs(f.y)*1.06),joint=smoothstep(.36,.49,d);vec3 s=tint*(1.05+.55*(h-.5)*lod)*mix(vec3(1.),vec3(1.10,1.02,.92),h12(i+3.)*.6)*(.84+.3*big)*mix(.78,1.-.62*joint,lod);z=mix(z,s,sett);w=mix(w,vec3(-f*.6*lod*smoothstep(.1,.45,d),.5),sett);}c=mix(c,z,r);n=mix(n,w,r);rough=mix(rough,.80,r);flatness=max(flatness,r);}
c*=1.-.16*mid*(1.-near)*0.;diffuseColor.rgb=c;gTilt=-n.xy*(.9+.3*near)*mix(1.,.7,flatness);gRough=rough;
float low=smoothstep(.52,.72,n2(p*.13+31.)*.62+n2(p*.61)*.38+(.5-n.z)*.22)*flatness,pool=smoothstep(.34,.62,uWet*(.55+low*.75)-.16)*step(.2,uWet)*low*(1.-uSnow),film=uWet*flatness*(1.-uSnow*.8);
diffuseColor.rgb*=mix(1.,.62,pool);gTilt*=(1.-pool)*(1.-.25*film);gRough=mix(gRough,.12,pool);gMirror=max(film*(.60+.10*n.z),pool);if(uSnow>.01&&r>.01){float tr=smoothstep(.94,.84,k.r)*r,sl=smoothstep(.35,.75,n2(p*vec2(.35,.35))*.6+n2(p*2.7)*.4);gDry=clamp(tr*(.55+.45*sl)+r*.42*sl,0.,1.);diffuseColor.rgb*=1.-.35*gDry;gRough=mix(gRough,.55,gDry);}
if(pool>.02&&uRain>.01)gTilt+=drops(p*2.,uTime,min(1.,uRain*1.3))*.25*pool*near;
float far_=smoothstep(150.,205.,max(abs(p.x-lampBox.x),abs(p.y-lampBox.y)));if(uN>0.)totalEmissiveRadiance+=c*vec3(1.,.72,.42)*uN*far_*(r*.55+v*.4+.03);}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 q=transformDirectionByInverseViewMatrix(normal,viewMatrix);normal=normalize((viewMatrix*vec4(normalize(q+vec3(gTilt.x,0.,gTilt.y)),0.)).xyz);}');
  }; m.customProgramCacheKey = () => 'ground'; return m;
};
// lawn, wood, plaza, pitch, parking, sand, bed, playground, works: the paint, and the kind of surface: red asphalt, green paving, blue gravel, black grass
const AREAS = [['#6d7a4a', '#000'], ['#56603c', '#000'], ['#a9886a', '#0f0'], ['#5f8a4a', '#000'], ['#5e5e62', '#f00'], ['#c9b68a', '#00f'], ['#7a5a4c', '#000'], ['#a08a68', '#00f'], ['#8a847a', '#00f']];

/** The square of the water tower: brown blocks, the red border of the walks, the grey walks. Green and blue together on the plan are laid blocks. */
const LAID = ['#8d7566', '#83635b', '#81837f'], home = a => { let n = 0; for (let i = 0; i < a.length; i += 2) { const x = a[i], z = a[i + 1], X = a[(i + 2) % a.length], Z = a[(i + 3) % a.length], l = Math.hypot(X - x, Z - z) || 1; for (const s of [-1, 1]) { const p = (x + X) / 2 + (Z - z) / l * s, q = (z + Z) / 2 - (X - x) / l * s; if (within2(a, p, q)) n += laid(p, q) ? 1 : -1; } } return n > 0; }; // a square is cut along the tiles: a piece belongs if the points a metre inside its edges do

/** Draws the plan in small steps so that the game does not stop: a generator, `yield` after each piece of work. */
export function* paint(s, P) {
  const T0 = B.tile, [ct, g] = canvas(P / 2), [ck, q] = canvas(P), kt = P / 2 / T0, kk = P / T0; g.setTransform(kt, 0, 0, kt, -s.x0 * kt, -s.z0 * kt); q.setTransform(kk, 0, 0, kk, -s.x0 * kk, -s.z0 * kk);
  const path = (a, st = 2) => { for (const c of [g, q]) { c.beginPath(); for (let i = 0; i < a.length; i += st) c[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); } }, stroke = (w, c, kind) => { g.lineWidth = w; g.strokeStyle = c; g.stroke(); if (kind) { q.lineWidth = w; q.strokeStyle = kind; q.stroke(); } };
  for (const c of [g, q]) c.lineCap = c.lineJoin = 'round'; g.fillStyle = '#7c7d5c'; g.fillRect(s.x0, s.z0, T0, T0); q.fillStyle = '#000'; q.fillRect(s.x0, s.z0, T0, T0);
  for (const [kind, a, holes] of s.area) { path(a); for (const h of holes) for (const c of [g, q]) { for (let i = 0; i < h.length; i += 2) c[i ? 'lineTo' : 'moveTo'](h[i], h[i + 1]); c.closePath(); } const own = kind === 2 && home(a); g.fillStyle = own ? LAID[0] : AREAS[kind][0]; q.fillStyle = own ? '#0ff' : AREAS[kind][1]; g.fill('evenodd'); q.fill('evenodd'); }
  for (const [kind, a, tint] of PAVED) { path(a); g.fillStyle = tint; q.fillStyle = AREAS[kind][1]; g.fill(); q.fill(); }
  yield; for (const b of s.b) if (b[4] !== 2 && b[4] !== 4) { path(b[0]); for (const c of [g, q]) c.closePath(); stroke(4.2, '#8d877d', '#0f0'); } else if (b[4] === 4) { path(b[0]); for (const c of [g, q]) c.closePath(); stroke(2.2, '#8a8478', '#0f0'); }
  yield; const walks = [], near = streets(s, 25), stones = near.filter(e => trueStreet(e, along(e, e.len / 2).x)); for (const e of stones) { path(e.p, 3); stroke(e.w + 17, '#97908a', '#0f0'); } /* here the pavement goes on to the walls */ for (const [kind, w, a] of s.path) { if (kind === 3 && deck((a[0] + a.at(-2)) / 2, (a[1] + a.at(-1)) / 2)) continue; /* it lies on the bridge, not in the hollow */ path(a); if (kind === 1) stroke(w, '#9a8a6a', '#00f'); else if (laid((a[0] + a.at(-2)) / 2, (a[1] + a.at(-1)) / 2)) walks.push([w, a]); else stroke(w + .2, kind === 2 ? '#a19c92' : '#9a9286', '#0f0'); }
  for (const [more, c] of [[2.6, LAID[1]], [.2, LAID[2]]]) for (const [w, a] of walks) { path(a); stroke(w + more, c, '#0ff'); } // a grey walk with a red border over the brown blocks of the square
  for (const e of near) if (e.cls !== 'service' && !e.dirt) { path(e.p, 3); stroke(e.w + 5, e.rank < 5 ? '#97908a' : '#8f8980', '#0f0'); }
  yield; for (const e of near) { path(e.p, 3); if (e.dirt) stroke(e.w, '#8f8066', '#00f'); else stroke(e.w, e.cls === 'service' ? '#626164' : e.rank < 5 ? '#4a4b50' : '#55555a', '#f00'); }
  for (const e of stones) { path(e.p, 3); stroke(e.w, '#7b7974', '#f0f'); }
  for (const e of near) if (e.cls !== 'service' && !e.dirt) for (const o of e.w > 9 ? [-e.w * .37, -e.w * .13, e.w * .13, e.w * .37] : [-e.w * .22, e.w * .22]) { path(shift(e, o)); stroke(.8, 'rgba(24,24,28,.14)', stones.includes(e) ? '#cc00ff' : '#cc0000'); }
  for (const l of B.lines) if (passes(l.p, s, 10)) { path(l.p, 3); stroke(2.2, 'rgba(120,112,104,.55)'); if (stones.length) { q.globalCompositeOperation = 'darken'; q.lineWidth = 1.9; q.strokeStyle = '#ff0'; q.stroke(); q.globalCompositeOperation = 'source-over'; } } // between the rails there are smooth slabs, no cobbles
  yield; return [ct, ck];
}
const passes = (p, s, r) => { for (let i = 0; i < p.length; i += 3) if (p[i] > s.x0 - r && p[i] < s.x0 + B.tile + r && p[i + 1] > s.z0 - r && p[i + 1] < s.z0 + B.tile + r) return true; return false; };
export const streets = (s, r) => (B.by.get(s.key) || []).filter(e => { if (e.bridge) { const q = along(e, e.len / 2); if (deck(q.x, q.z)) return false; } return r > 0 ? true : passes(e.p, s, r); }).sort((a, b) => b.rank - a.rank);
/** A street's middle line moved o metres to the right, without its first a and last b metres. */
export function shift(e, o, a = 0, b = 0) { const out = [], n = Math.max(1, Math.ceil((e.len - a - b) / 4)); for (let i = 0; i <= n; i++) { const q = along(e, a + (e.len - a - b) * i / n); out.push(q.x - Math.cos(q.a) * o, q.z + Math.sin(q.a) * o); } return out; }

let paintM; const white = () => paintM ||= (() => { const m = new T.MeshStandardMaterial({ color: '#d5d3cb', roughness: .7, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }); m.onBeforeCompile = s => { share(s); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'if(n2(vWp.xz*7.)*.6+n2(vWp.xz*1.1)*.4<.30)discard;diffuseColor.rgb*=.72+.4*n2(vWp.xz*3.);').replace('#include <opaque_fragment>', 'gMirror=max(gMirror,uWet*.5*(1.-uSnow));\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'white'; return m; })();
/** Lanes, stop lines and crossings: thin white pieces that lie on the ground. */
function lines(s) {
  const p = [], T0 = B.tile, mine = (x, z) => x >= s.x0 && x < s.x0 + T0 && z >= s.z0 && z < s.z0 + T0, piece = (x, z, a, l, w) => { if (!mine(x, z)) return; const n = Math.ceil(l / 1.4), S = Math.sin(a), C = Math.cos(a), at = (f, o) => { const X = x + S * f - C * o, Z = z + C * f + S * o; return [X, ht(X, Z) + .012, Z]; }; for (let i = 0; i < n; i++) { const f0 = l * (i / n - .5), f1 = l * ((i + 1) / n - .5), A = at(f0, -w / 2), Q = at(f0, w / 2), D = at(f1, w / 2), E = at(f1, -w / 2); p.push(...A, ...Q, ...D, ...A, ...D, ...E); } };
  for (const e of streets(s, 0)) if (e.rank < 5 && e.len > 22) {
    const cut = n => knot(n) ? 9 : 0, a = cut(e.a), b = cut(e.b); if (e.len - a - b < 8) continue; const line = (o, dash, w = .13) => { const step = dash ? dash[0] + dash[1] : 4; for (let d = a; d + (dash ? dash[0] : 4) <= e.len - b; d += step) { const l = dash ? dash[0] : 4.05, c = along(e, d + l / 2); piece(c.x - Math.cos(c.a) * o, c.z + Math.sin(c.a) * o, c.a, l, w); } };
    if (e.one) { const n = Math.max(1, Math.round(e.w / 3.4)); for (let i = 1; i < n; i++) line((i / n - .5) * e.w, [3, 5]); } else if (e.w > 12.4) { line(-.16); line(.16); line(e.w / 4, [3, 5]); line(-e.w / 4, [3, 5]); } else line(0, [3, 5]);
    // the line where the driver stops, over the lanes that come up to the light: the whole street where it is one-way
    if (B.signal.get(e.a) !== B.signal.get(e.b)) for (const d of e.one ? [1] : [1, -1]) { const n = d > 0 ? e.b : e.a, g = B.signal.get(n); if (!g || g.rec) continue; const l = brink(e.id * 2 + (d > 0 ? 1 : 0)) - .2, c = along(e, d > 0 ? e.len - l : l), o = e.one ? 0 : d * e.w / 4; piece(c.x - Math.cos(c.a) * o, c.z + Math.sin(c.a) * o, c.a + Math.PI / 2, e.one ? e.w - .5 : e.w / 2 - .5, .38); }
  }
  // a described crossing has its stop lines where its record puts them, over the lanes that lead in
  for (const J of B.cross) for (const p of J.in.values()) { const e = p.e, c = along(e, p.d > 0 ? e.len - p.stop : p.stop), w = e.one ? e.w - .5 : e.w / 2 - .5, o = e.one ? 0 : p.d * e.w / 4; piece(c.x - Math.cos(c.a) * o, c.z + Math.sin(c.a) * o, c.a + Math.PI / 2, w, .38); }
  for (const q of s.prop) if (q[0] === 'zebra') { const [, x, z, a, w] = q; for (let o = -w / 2 + .5; o < w / 2 - .2; o += 1) piece(x + Math.cos(a) * o, z - Math.sin(a) * o, a, 3.8, .5); }
  if (!p.length) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); const n = new Float32Array(p.length); for (let i = 1; i < n.length; i += 3) n[i] = 1; g.setAttribute('normal', new T.BufferAttribute(n, 3)); const m = new T.Mesh(g, white()); m.receiveShadow = true; m.renderOrder = 1; return m;
}

export function* groundOf(s, P, aniso) {
  const n = s.n, p = new Float32Array(n * n * 3), N = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), ix = new Uint32Array((n - 1) ** 2 * 6), D = 4; let k = 0;
  for (let j = 0; j < n; j++) { for (let i = 0; i < n; i++) { const o = j * n + i, x = s.x0 + i * D, z = s.z0 + j * D, y = s.y[o] / 50; p.set([x, y, z], o * 3); const l = i ? s.y[o - 1] / 50 : ht(x - D, z), r = i < n - 1 ? s.y[o + 1] / 50 : ht(x + D, z), u = j ? s.y[o - n] / 50 : ht(x, z - D), d = j < n - 1 ? s.y[o + n] / 50 : ht(x, z + D), h = Math.hypot(l - r, 2 * D, u - d); N.set([(l - r) / h, 2 * D / h, (u - d) / h], o * 3); uv.set([i / (n - 1), 1 - j / (n - 1)], o * 2); if (i < n - 1 && j < n - 1) { ix.set([o, o + n, o + 1, o + 1, o + n, o + n + 1], k); k += 6; } } if (j % 34 === 33) yield; }
  yield; const [ct, ck] = yield* paint(s, P), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(new T.BufferAttribute(ix, 1));
  const G = new T.Group(), plan = texture(ck, false, aniso), m = new T.Mesh(g, patch(new T.MeshStandardMaterial({ map: texture(ct, true, aniso), roughness: .9 }), plan)); m.receiveShadow = true; m.userData.own = true; m.userData.also = plan; G.add(m); yield; const l = lines(s); if (l) G.add(l); return G;
}
/** The whole city from far away: streets, woods and yards on a coarse sheet; squares that stand in detail are left out. */
export function wide(phone) {
  const [x0, x1, z0, z1] = B.rim, W = x1 - x0, H = z1 - z0, k = (phone ? 1536 : 3072) / W, [cv, g] = canvas(Math.round(W * k), Math.round(H * k)); g.setTransform(k, 0, 0, k, -x0 * k, -z0 * k); g.fillStyle = '#75765a'; g.fillRect(x0, z0, W, H); g.lineCap = g.lineJoin = 'round';
  for (let i = 0; i < 2600; i++) { const r = 14 + rnd(i) * 60; g.fillStyle = ['rgba(96,104,62,.16)', 'rgba(140,128,98,.14)', 'rgba(84,92,56,.16)', 'rgba(150,142,120,.12)'][i % 4]; g.beginPath(); g.arc(x0 + rnd(i + .1) * W, z0 + rnd(i + .2) * H, r, 0, 7); g.fill(); }
  const line = (a, st) => { g.beginPath(); for (let i = 0; i < a.length; i += st) g[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); }; for (const [kind, a] of B.land) { line(a, 2); g.fillStyle = AREAS[kind][0]; g.fill(); } for (const e of B.edges) { line(e.p, 3); if (e.cls !== 'service') { g.lineWidth = e.w + 4; g.strokeStyle = '#8f8980'; g.stroke(); } } for (const e of B.edges) { line(e.p, 3); g.lineWidth = Math.max(3, e.w); g.strokeStyle = e.dirt ? '#8f8066' : '#55555a'; g.stroke(); }
  const G = B.ground, p = [], uv = [], ix = []; for (let j = 0; j < G.h; j++) for (let i = 0; i < G.w; i++) { const x = G.x0 + i * G.step, z = G.z0 + j * G.step; p.push(x, G.y[j * G.w + i] / 50 - .05, z); uv.push((x - x0) / W, 1 - (z - z0) / H); if (i < G.w - 1 && j < G.h - 1) { const o = j * G.w + i; ix.push(o, o + G.w, o + 1, o + 1, o + G.w, o + G.w + 1); } }
  const nx = Math.round(W / B.tile), nz = Math.round(H / B.tile), d = new Uint8Array(nx * nz), done = new T.DataTexture(d, nx, nz, T.RedFormat); done.needsUpdate = true; const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(p, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(ix); ge.computeVertexNormals();
  const m = new T.Mesh(ge, new T.MeshStandardMaterial({ map: texture(cv), roughness: .95 })); m.material.onBeforeCompile = s => { share(s); s.uniforms.tDone = { value: done }; s.fragmentShader = s.fragmentShader.replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\nuniform sampler2D tDone;').replace('#include <map_fragment>', `if(texture2D(tDone,vec2(vMapUv.x,1.-vMapUv.y)).r>.5)discard;{vec3 c=texture2D(map,vMapUv).rgb;c*=c*2.1;c*=.8+.4*n2(vWp.xz*.08)*(.7+.6*n2(vWp.xz*.5));float street=1.-smoothstep(.02,.07,max(c.r,c.g)-c.b*.92);c=mix(c,c*mix(vec3(1.25,1.02,.72),vec3(1.),uGrass),1.-street);diffuseColor.rgb=c;if(uN>0.)totalEmissiveRadiance+=c*vec3(1.,.70,.40)*uN*street*.6;}`); }; m.receiveShadow = false;
  return { m, done(key, on) { const [i, j] = key.split('_').map(Number), a = i - Math.round(x0 / B.tile), b = j - Math.round(z0 / B.tile); d[b * nx + a] = on ? 255 : 0; done.needsUpdate = true; } };
}
/** The river and the ponds: one sheet at height 0. The mirror on it is made in post.js. */
export function water() {
  const [x0, x1, z0, z1] = B.rim, g = new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), boat = { value: new T.Vector4() };
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: '#000', roughness: 1 })); m.material.defines.DRY = ''; m.material.onBeforeCompile = s => { share(s); s.uniforms.boat = boat; s.fragmentShader = s.fragmentShader.replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>\nuniform vec4 boat;').replace('#include <map_fragment>', `{vec2 p=vWp.xz,b=p-boat.xy;float al=dot(b,vec2(sin(boat.z),cos(boat.z))),off=dot(b,vec2(cos(boat.z),-sin(boat.z))),back=-al;float foam=boat.w*smoothstep(-1.,1.,back)*exp(-back*.09)*smoothstep(1.5+back*.05,.2,abs(off));
diffuseColor.rgb=mix(vec3(.014,.022,.018)*(.8+.5*fbm(p*.03)),vec3(.55),clamp(foam*(.4+.8*n2(p*2.6-uTime)),0.,.8));gMirror=1.-clamp(foam,0.,.8);}`); }; m.receiveShadow = true; return { m, boat: boat.value };
}
