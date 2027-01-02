// From the rules to what is seen: the birds, the midges, the drops, the cars, the camera.
import * as THREE from 'three';
import { G, SUN, SUN_COL, GB, rng, lerp, clamp, sstep, WATER_Y } from './common.js';
import { Swallow, Chick, nest, softMaterial, stand, SIZE, CUP } from './bird.js';
import { saloon, bus, PAINT } from './cars.js';
import { WIRES } from './props.js';
import { Game, Bot, carAt, TIME, NEED, DT } from './game.js';
import { solid, clear, ground, plants, NEST, DOOR, wet, EDGE } from './world.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ease = (dt, k) => 1 - Math.exp(-dt * k);

// ---------- everything small and bright: one cloud of squares that always face the eye
const SPECKS = 900;
class Specks {
  constructor() { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = new THREE.InstancedBufferAttribute(new Float32Array(SPECKS * 4), 4).setUsage(THREE.DynamicDrawUsage); this.b = new THREE.InstancedBufferAttribute(new Float32Array(SPECKS * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', this.a); g.setAttribute('iB', this.b); this.n = 0;
    // iA: place and size; iB: colour and kind (0 lit speck, 1 soft glow, 2 drop, 3 scrap of leaf or feather)
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { ...G, uPx: { value: .001 } },
      vertexShader: 'attribute vec4 iA,iB; varying vec2 vU; varying vec4 vB; varying float vF,vK; uniform float uPx; uniform vec3 uSun; void main(){ vec4 v=viewMatrix*vec4(iA.xyz,1.); float s=max(iA.w,-v.z*uPx*(iB.w<.5?1.6:iB.w<1.5?6.:.6)); if(iB.w<.5) s=min(s,-v.z*.0075); vK=min(1.,iA.w/s*1.6); vU=position.xy; if(iB.w>2.5){ float a=iA.x*31.+iA.z*17.+iA.y*9.; vU=mat2(cos(a),-sin(a),sin(a),cos(a))*vU; } vB=iB; vF=pow(max(dot(normalize(iA.xyz-cameraPosition),uSun),0.),5.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }',
      fragmentShader: 'varying vec2 vU; varying vec4 vB; varying float vF,vK; uniform float uDusk; void main(){ float r=length(vU); if(r>1.) discard; float k=vB.w,a; vec3 c=vB.rgb; if(k<.5){ a=smoothstep(1.,.35,r)*(.35+.65*vK); c*=1.+2.2*vF; } else if(k<1.5){ a=pow(1.-r,2.4)*.62*mix(.5,1.,vK); } else if(k<2.5){ a=smoothstep(1.,.7,r)*.8; c*=.35+1.5*smoothstep(.6,.0,length(vU-vec2(-.3,.3)))+1.2*vF; } else { a=smoothstep(1.,.8,length(vec2(vU.x,vU.y*3.6)))*.95; c*=.7+.6*step(.04,abs(vU.y)); } gl_FragColor=vec4(c/(1.+max(c.r,max(c.g,c.b))),a); }' });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 200; this.u = m.uniforms; }
  clear() { this.n = 0; } put(x, y, z, s, r, g, b, k) { if (this.n >= SPECKS) return; const i = this.n++ * 4, A = this.a.array, B = this.b.array; A[i] = x; A[i + 1] = y; A[i + 2] = z; A[i + 3] = s; B[i] = r; B[i + 1] = g; B[i + 2] = b; B[i + 3] = k; }
  done() { this.mesh.geometry.instanceCount = this.n; for (const q of [this.a, this.b]) { q.clearUpdateRanges(); q.addUpdateRange(0, this.n * 4); q.needsUpdate = true; } }
}

export class Show {
  constructor(scene, hard, rip) {
    this.scene = scene; this.rip = rip; this.ripAt = 0; const soft = this.soft = softMaterial(); this.R = rng(3);
    this.me = new Swallow(soft); this.mate = new Swallow(soft); this.specks = new Specks(); this.nest = nest(soft); this.chicks = [0, 1, 2, 3].map(i => new Chick(soft, i)); scene.add(this.me.mesh, this.mate.mesh, this.specks.mesh, this.nest, ...this.chicks.map(c => c.group));
    this.cars = [0, 1].map(() => { const m = PAINT.map(c => new THREE.Mesh(saloon(c), hard)); const b = new THREE.Mesh(bus(), hard), o = new THREE.Group(); o.add(...m, b); o.visible = false; for (const q of o.children) { q.visible = false; q.frustumCulled = false; } scene.add(o); return o; });
    // August: the others already gather on the wires
    const sit = new Swallow(soft), M = new THREE.Matrix4(), R = rng(12); this.row = []; for (const [w, t] of [[4, .30], [4, .335], [4, .38], [4, .47], [5, .55], [5, .575], [5, .64], [7, .42], [7, .45]]) { const p = WIRES[w](t), b = new Swallow(soft); b.pose({ fold: .6, sit: 1, spread: 0, bend: .4 }); const yaw = (R() < .5 ? 0 : Math.PI) + (R() - .5) * .5; b.home = [p[0], p[1] + .052, p[2]]; b.yaw = yaw; b.place(stand(M, b.home, yaw, .62, (R() - .5) * .1, SIZE)); scene.add(b.mesh); this.row.push(b); }
    this.bits = []; this.calm = false; this.cam = { p: V3(0, 3, 4), look: V3(), fov: 60, up: 0 }; this.m = new THREE.Matrix4(); this.reset();
  }
  reset() { this.bits.length = 0; this.cut = true; this.gone = []; this.shake = 0; this.feedK = 0; this.endK = 0; this.mateGame = new Game(77); this.mateBot = new Bot(.55); this.mateGame.p = [3.4, 5.2, -4.2]; this.mateLeft = 0; this.wingDrop = 0; for (const b of this.row) { b.off = 0; b.mesh.visible = true; } for (const r of this.rip.value) r.z = -99; for (const c of this.chicks) { c.sleep = 0; } }

  ripple(x, z, a) { this.rip.value[this.ripAt++ % 8].set(x, z, G.uTime.value, a); }
  burst(n, p, v, spread, col, size, kind, life = .7, grav = 6) { for (let i = 0; i < n; i++) { const r = () => this.R() - .5; this.bits.push({ p: [p[0] + r() * .06, p[1] + r() * .05, p[2] + r() * .06], v: [v[0] + r() * spread, v[1] + r() * spread + spread * .2, v[2] + r() * spread], c: col, s: size * (.6 + this.R() * .8), k: kind, t: 0, life: life * (.6 + this.R() * .7), g: grav, f: 0 }); } }
  hear(e, g) {
    if (e.type === 'catch') { this.gone.push({ p: e.p, t: 0 }); }
    if (e.type === 'sip') { this.ripple(e.p[0], e.p[2], .05); const f = g.dir; this.burst(12, [e.p[0], WATER_Y + .01, e.p[2]], [f[0] * 1.5, .9, f[2] * 1.5], 1.3, [.9, .72, .62], .006, 2, .5, 7); }
    if (e.type === 'bump') { this.shake = 1; this.burst(e.car ? 9 : 5, e.p, e.n.map(q => q * .7), 1.1, [.06, .065, .10], .016, 3, 1.5, 1.1); this.burst(Math.min(16, e.lost * 2), e.p, [0, .3, 0], 1.6, [1.9, 1.15, .42], .006, 0, 1.1, .4); }
    if (e.type === 'give') this.chicks[e.chick].gulp = 1; if (e.type === 'gust') this.shake = Math.max(this.shake, .35);
    if (e.type === 'back' || (this.calm && e.type === 'home')) this.cut = true; if (e.type === 'off') { this.cut = true; this.feedK = 0; } // from the nest straight behind the bird: turning the eye round in there makes one dizzy
  }

  /** a: how far between two steps of the rules; was: the bird one step ago */
  update(g, was, a, dt, t) {
    const p = [0, 1, 2].map(i => lerp(was.p[i], g.p[i], a)), yaw = was.yaw + wrap(g.yaw - was.yaw) * a, pitch = lerp(was.pitch, g.pitch, a), bank = lerp(was.bank, g.bank, a), T = g.t; G.uTime.value = t; this.now = p;
    const feed = g.mode === 'feed', far = Math.hypot(p[0] - DOOR[0], p[1] - DOOR[1], p[2] - DOOR[2]), tumble = g.mode === 'tumble' ? g.wait / .5 : 0; if (g.brush > .3 && dt && this.R() < g.brush * .5 && g.v > 2) this.burst(1, p, [0, .4, 0], 1.0, this.R() < .4 ? [.75, .42, .03] : [.10, .16, .05], .014, 3, 1.0, 2.2);
    // the bird
    const roll = bank * lerp(.92, 1.15, g.fold) + tumble * 5.2 * (this.spin || 1); if (tumble > .95) this.spin = this.R() < .5 ? 1 : -1;
    // at the nest it holds on to the rim, half folded, and leans over it
    const c = sstep(0, 1, this.feedK), at = [lerp(p[0], CUP[0] + .02, c), lerp(p[1], CUP[1] - .085, c), lerp(p[2], CUP[2] + .205, c)]; this.me.fly(dt, { pitch, bank, load: g.n / 16, fold: Math.max(g.fold, .62 * c), hover: tumble * .8 + .35 * c * (1 - c) * 4 }); stand(this.m, at, yaw * (1 - c), lerp(pitch * .85, 1.02, c), roll); this.me.place(this.m); this.shade(p, this.m);
    // the other parent: the same rules with a bot at the keys, on an evening of its own
    const q = this.mateGame; this.mateLeft += dt; while (this.mateLeft > DT) { this.mateLeft -= DT; const h = this.mateBot.hands(q); q.t = Math.min(q.t, TIME * .5); q.step({ ...h, fold: false }); q.events.length = 0; if (q.n > 6) q.n = 0; } { const d = [q.p[0] - p[0], q.p[1] - p[1], q.p[2] - p[2]], l = Math.hypot(...d); if (l < 1.1) for (let i = 0; i < 3; i++) q.push[i] += d[i] / (l || 1) * dt * 9; } this.mate.fly(dt, { pitch: q.pitch, bank: q.bank, load: .2, fold: q.fold }); this.mate.place(stand(this.m, q.p, q.yaw, q.pitch * .85, q.bank * .92));
    // those on the wire: look about, and leave when somebody comes too close
    for (const [i, b] of this.row.entries()) { const h = b.home; if (!b.off && Math.hypot(h[0] - p[0], h[1] - p[1], h[2] - p[2]) < .75) b.off = 1e-3; if (b.off) { b.off += dt; const s = b.off, dir = i % 2 ? 1 : -1; if (s > 7) { b.mesh.visible = false; continue; } b.fly(dt, { pitch: .5, bank: .2, load: .5, fold: 0 }); const y = b.yaw + dir * Math.min(1.2, s * .8); b.place(stand(this.m, [h[0] + Math.sin(y) * s * s * .9, h[1] - .25 * Math.sin(Math.min(3.1, s * 3)) + s * s * .32, h[2] - Math.cos(y) * s * 2.4], y, .35, dir * .4)); } else b.place(stand(this.m, h, b.yaw + Math.sin(t * .6 + i * 2.4) * .16, .62 + .05 * Math.sin(t * 1.7 + i), .07 * Math.sin(t * .9 + i * 1.7))); }
    const near = clamp(1.25 - far / 3.4) * (g.n || feed ? 1 : .45); for (const c of this.chicks) c.live(dt, t, near, g.chicks[c.i] >= NEED, clamp(Math.atan2(p[0] - c.home[0], Math.max(.2, p[2] - c.home[2])), -.9, .9) * near);
    // cars
    let n = 0; for (const c of g.cars) { const s = carAt(c, T); if (Math.abs(s.x) > 95 || n > 1) continue; const o = this.cars[n], j = c.kind === 'bus' ? PAINT.length : c.tone; o.visible = true; o.children.forEach((m, i) => { m.visible = i === j; }); const rock = Math.sin(t * 7) * .004 * Math.min(1, s.v / 5); o.position.set(s.x, .045 + rock, s.z); o.rotation.set(0, s.d > 0 ? 0 : Math.PI, c.kind === 'bus' ? -.010 * (s.v > .1 && s.v < 10.9 ? 1 : 0) * s.d : 0); G.uCar.value[n].set(s.x, s.z, s.l - .05, s.w - .03); G.uCarH.value[n].set(s.h - .14, s.v * s.d * .10, 0, 0); n++; } for (; n < 2; n++) { this.cars[n].visible = false; G.uCar.value[n].set(0, 0, 0, 0); }
    // the evening
    const dusk = G.uDusk.value = sstep(.42, 1.02, T / TIME) * .92; G.uSunCol.value.copy(SUN_COL).multiply(new THREE.Color(lerp(1, .34, dusk), lerp(1, .17, dusk), lerp(1, .12, dusk)));
    this.small(g, dt, t, p); return p;
  }
  /** The two axes that turn a point of the shadow into parts of a wing and of a body. */
  shade(p, m) { const e = m.elements, k = SIZE, a = V3(e[0], e[1], e[2]).normalize().multiplyScalar(.165 * k * (1 - .45 * (this.me.foldNow || 0))), b = V3(-e[8], -e[9], -e[10]).normalize().multiplyScalar(.10 * k), S = SUN; a.addScaledVector(S, -a.dot(S)); b.addScaledVector(S, -b.dot(S)); const aa = a.dot(a) + 2e-4, bb = b.dot(b) + 2e-4, ab = a.dot(b), d = aa * bb - ab * ab; G.uBA.value.copy(a).multiplyScalar(bb / d).addScaledVector(b, -ab / d); G.uBB.value.copy(b).multiplyScalar(aa / d).addScaledVector(a, -ab / d); G.uBird.value.set(p[0], p[1], p[2], 1); }

  small(g, dt, t, p) {
    const s = this.specks, shine = 1 - .35 * G.uDusk.value; s.clear(); for (const r of g.roads) { const age = clamp((g.t - r.born) * 1.2) * clamp((30 - g.t + r.born) / 2); r.motes.forEach((m, i) => { if (!m.on) return; const [x, y, z] = m.p, pulse = 1 + .16 * Math.sin(t * 3 - i * .7); s.put(x, y, z, .105 * age * pulse, 5.2, 3.1, .85, 1); s.put(x, y, z, .016 * age * pulse, 7, 5, 2.2, 0); for (let k = 0; k < 9; k++) { const a = t * (1.7 + k * .37) + k * 2.1 + i, b = t * (2.3 - k * .21) + k * 1.3 + i * 2, w = .05 + .013 * k; s.put(x + Math.sin(a) * w, y + Math.sin(b * 1.3) * w * 1.1, z + Math.cos(b) * w, .0072 * age, 4.6, 3.0, 1.1, 0); } }); }
    for (const e of this.gone) { e.t += dt * 6.5; const k = Math.min(1, e.t) ** 2; for (let i = 0; i < 5; i++) { const a = i * 2.4 + e.t * 9, w = .06 * (1 - k); s.put(lerp(e.p[0], p[0], k) + Math.sin(a) * w, lerp(e.p[1], p[1], k) + Math.cos(a * 1.7) * w, lerp(e.p[2], p[2], k) + Math.cos(a) * w, .0075 * (1 - k * .6), 3.6, 2.4, 1.0, 0); } s.put(...e.p, .16 * (1 + e.t) * (1 - Math.min(1, e.t)), 1.8, 1.1, .4, 1); } this.gone = this.gone.filter(e => e.t < 1);
    for (const b of this.bits) { b.t += dt; b.v[1] -= b.g * dt; const drag = b.k > 2.5 ? Math.exp(-dt * 2.6) : 1; for (let i = 0; i < 3; i++) { b.v[i] *= drag; b.p[i] += b.v[i] * dt; } const f = ground(b.p[0], b.p[2]); if (b.p[1] < f) { if (b.k === 2 && !b.f && wet(b.p[0], b.p[2]) > 0 && this.R() < .2) this.ripple(b.p[0], b.p[2], .010); b.f = 1; b.p[1] = f + .003; b.v = [0, 0, 0]; if (b.k === 2) b.t = b.life; } const k = clamp((b.life - b.t) / (b.life * .4)); s.put(b.p[0], b.p[1], b.p[2], b.s * (b.k > 2.5 ? 1 : k), b.c[0] * (b.k > 2.5 ? 1 : 1), b.c[1], b.c[2], b.k); } this.bits = this.bits.filter(b => b.t < b.life);
    // dust and seeds in the low light, wherever the eye is
    for (let i = 0; i < 46; i++) { const c = this.cam.p, w = 7, q = k => (((this.dust(i, k) * w + t * [.22, .05, .10][k] * (1 + (i % 3) * .4) - [c.x, c.y, c.z][k]) % w) + w) % w - w / 2; const x = c.x + q(0), y = c.y + q(1), z = c.z + q(2); if (y > .1) s.put(x, y, z, .0028, .75 * shine, .50 * shine, .28, 0); } s.done();
  }
  dust(i, k) { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }

  /** The eye: behind the bird, beside the nest when it feeds, across the road at the end. calm (reduced motion): no shake, no roll, one lens, and it jumps where it would sweep. */
  camera(cam, g, p, dt, t, over) {
    // it turns at most 5 rad/s: a swallow never does, but a blow can throw it round at once
    const c = this.cam, feed = g.mode === 'feed', k = this.cut ? 1 : null, yaw = this.yaw = k ? g.yaw : this.yaw + clamp(wrap(g.yaw - this.yaw), -5 * dt, 5 * dt), cp = Math.cos(g.pitch), f = [Math.sin(yaw) * cp, Math.sin(g.pitch), -Math.cos(yaw) * cp], D = lerp(1.05, 1.42, g.fold), up = .37 - .10 * g.pitch; let E = V3(p[0] - f[0] * D, p[1] - f[1] * D * .75 + up, p[2] - f[2] * D), L = V3(p[0] + f[0] * 1.5, p[1] + f[1] * 1.3 + .10, p[2] + f[2] * 1.5);
    this.feedK += ((feed ? 1 : 0) - this.feedK) * (k ?? ease(dt, feed ? 5 : 4)); const w = sstep(0, 1, this.feedK); if (w > .001) { E.lerp(V3(CUP[0] + .44, 2.585, -1.52), w); L.lerp(V3(CUP[0] - .02, 2.485, CUP[2] + .12), w); }
    c.p.lerp(E, k ?? ease(dt, lerp(10, 8, w))); c.look.lerp(L, k ?? ease(dt, 13)); const back = c.p.clone().sub(V3(...p)), l = back.length() || 1, most = lerp(1.1, 1.75, g.fold) + 2 * w; if (l > most) back.multiplyScalar(most / l);
    // never through concrete: from the bird outwards as far as it is free
    let free = 0; const n = back.length(), d = back.clone().normalize(); for (let s = .12; s <= n + .01; s += .05) { if (solid(p[0] + d.x * s, p[1] + d.y * s, p[2] + d.z * s) < .10) break; free = s; } this.free = this.cut ? free : free < this.free ? free : Math.min(free, this.free + dt * 2.4); c.p.set(p[0] + d.x * Math.min(n, Math.max(this.free, .16)), p[1] + d.y * Math.min(n, Math.max(this.free, .16)), p[2] + d.z * Math.min(n, Math.max(this.free, .16)));
    const fl = Math.max(ground(c.p.x, c.p.z) + .11, plants(c.p.x, c.p.z) * .96 + .06); c.p.y = Math.max(c.p.y, fl); this.shake = Math.max(0, this.shake - dt * 2.6); const calm = this.calm, sh = calm ? 0 : this.shake ** 2 * .05; c.up += ((calm ? 0 : -g.bank * .10 * (1 - w)) - c.up) * (k ?? ease(dt, 6)); c.fov += (lerp(62, 76, calm ? .3 : g.fold * clamp((g.v - 4) / 4)) - 14 * w - c.fov) * (k ?? ease(dt, 5));
    const first = over && !this.endK; this.endK = over ? calm ? 1 : Math.min(1, this.endK + dt / 3.4) : 0; const z = sstep(0, 1, this.endK), at = c.p.clone(), to = c.look.clone(); let fov = c.fov; if (z > 0) { const a = calm ? 0 : t * .03; at.lerp(V3(-6.1 + Math.sin(a) * .4, 1.5, 2.7), z); to.lerp(V3(.2, 1.72, .15), z); fov = lerp(fov, 50, z); }
    cam.position.set(at.x + Math.sin(t * 47) * sh, at.y + Math.sin(t * 61) * sh, at.z); cam.up.set(Math.sin(c.up * (1 - z)), Math.cos(c.up), 0).applyAxisAngle(V3(0, 1, 0), -yaw * (1 - z)); cam.lookAt(to); cam.fov = fov; this.jumped = this.cut || (calm && first); this.cut = false;
  }
}
