// The city from above, the way one looks at it in a game about building cities: drag to move, closer and farther, turn, and touch a house to learn what is known about it.
import * as T from 'three';
import { B, clamp, ht, wrap } from './world.js';
import { blocksOf } from './build.js';
import { LOOKS, houseAt, rankOf } from './truth.js';
import { dispose } from './kit.js';

const FOV = 30, NEAR = 70, FAR = 1500, R = 1300, P = new T.Vector3(), V = new T.Vector3();
export class Above {
  constructor(sc, cam) { Object.assign(this, { sc, cam, on: false, at: { x: 0, z: 0, y: -1e3, a: 0, v: 0 }, look: null, picked: null, tints: new Map(), group: new T.Group() }); this.group.visible = false; sc.add(this.group); this.pin = new T.Group(); sc.add(this.pin); this.now = { x: 0, z: 0, d: 90, a: 0, up: .5 }; this.want = { ...this.now }; }
  /** Rises from the street at x, z, looking the way a. */
  start(x, z, a) { this.on = true; this.now = { x, z, d: 60, a, up: .42 }; this.want = { x, z, d: 430, a, up: .86 }; this.group.visible = true; this.keep(); }
  stop() { this.on = false; this.group.visible = false; this.pick(null); this.show(null); }
  keep() { const w = this.want, [x0, x1, z0, z1] = B.box; w.x = clamp(w.x, x0 + 20, x1 - 20); w.z = clamp(w.z, z0 + 20, z1 - 20); w.d = clamp(w.d, NEAR, FAR); w.up = clamp(w.up, .42, 1.45); }
  zoom(f, px, py) { const w = this.want, d = w.d; w.d = clamp(d * f, NEAR, FAR); if (px !== undefined) { const p = this.ground(px, py), k = 1 - w.d / d; if (p && Math.hypot(p.x - w.x, p.z - w.z) < d * 2.5) { w.x += (p.x - w.x) * k; w.z += (p.z - w.z) * k; } } this.keep(); }
  turn(a, up = 0) { this.want.a += a; this.want.up += up; this.keep(); }
  /** Moves by parts of what one sees: right and forward. */
  move(r, f) { const { a, d } = this.now, w = this.want, s = Math.sin(a), c = Math.cos(a); w.x += (s * f - c * r) * d; w.z += (c * f + s * r) * d; this.keep(); }
  /** The hand takes the ground and pulls it: what was under the finger stays there. */
  pull(x0, y0, x1, y1) { const p = this.ground(x0, y0), q = this.ground(x1, y1); if (!p || !q) return; let x = p.x - q.x, z = p.z - q.z; const l = Math.hypot(x, z), most = this.now.d * .6; if (l > most) { x *= most / l; z *= most / l; } const w = this.want, n = this.now; w.x += x; w.z += z; this.keep(); n.x += x; n.z += z; n.x = clamp(n.x, B.box[0], B.box[1]); n.z = clamp(n.z, B.box[2], B.box[3]); this.aim(); }
  ray(px, py) { const { cam } = this; V.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(cam).sub(cam.position).normalize(); return V; }
  /** Where a point of the window meets the ground, taken as flat at the middle of the picture. */
  ground(px, py) { const v = this.ray(px, py), e = this.cam.position, y = this.y || 0; if (v.y > -.02) return null; const t = (y - e.y) / v.y; return { x: e.x + v.x * t, z: e.z + v.z * t }; }
  /** The first house, or the ground, that one sees at a point of the window. */
  hit(px, py) { const v = this.ray(px, py).clone(), e = this.cam.position; if (v.y > -.02) return null; for (let t = Math.max(0, (this.y + 110 - e.y) / v.y); t < 6000; t += 1.2) { P.copy(e).addScaledVector(v, t); const h = houseAt(P.x, P.z, P.y); if (h) return { x: P.x, z: P.z, house: h }; if (P.y < ht(P.x, P.z)) return { x: P.x, z: P.z, house: null }; } return null; }
  aim() { const { cam, now: n } = this, y = this.y = Math.max(0, ht(n.x, n.z)), c = Math.cos(n.up) * n.d, wide = cam.aspect < .8 ? 44 : FOV; cam.position.set(n.x - Math.sin(n.a) * c, y + Math.sin(n.up) * n.d + 2, n.z - Math.cos(n.a) * c); cam.fov = wide; cam.near = Math.max(1, n.d * .12); cam.lookAt(n.x, y + 2, n.z); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); Object.assign(this.at, { x: n.x, z: n.z, a: n.a }); }
  place(dt) { const n = this.now, w = this.want, k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 6); for (const i of ['x', 'z', 'up', 'a']) n[i] += (w[i] - n[i]) * k; n.d *= Math.pow(w.d / n.d, k); if (Math.abs(n.a) > 7) { const t = wrap(n.a) - n.a; n.a += t; w.a += t; } this.aim(); }
  /** Marks one house: a red shell round it. */
  pick(h) { this.picked = h; for (const o of [...this.pin.children]) { this.pin.remove(o); dispose(o); } if (!h) return; const m = blocksOf([{ ...h.b, h: h.h }], () => '#d8512f', .8); m.material = pinM(); this.pin.add(m); }
  /** The air is thinner from high above, or one would see nothing but haze. */
  get thin() { return this.on ? 1 / (1 + this.now.d / 70) : 1; }
  /** Puts plain houses in the colours of what is known of them in place of the real ones, or takes them away. */
  show(look) { if (look === this.look) return; this.look = look; for (const o of this.tints.values()) if (o) { this.group.remove(o); dispose(o); } this.tints.clear(); }
  /** The squares whose houses are painted now. */
  get painted() { return this.on && this.look ? this.tints : new Map(); }
  /** One more square of painted houses, if one is due. */
  work() {
    if (!this.look || !this.on) return false; const T0 = B.tile, { x, z } = this.now, off = k => { const [i, j] = k.split('_').map(Number); return Math.hypot(i * T0 + T0 / 2 - x, j * T0 + T0 / 2 - z); }; for (const [k, o] of this.tints) if (off(k) > R + 500) { if (o) { this.group.remove(o); dispose(o); } this.tints.delete(k); }
    let best = null, least = R; for (const k in B.far) if (!this.tints.has(k)) { const d = off(k); if (d < least) { least = d; best = k; } } if (!best) return false; const m = blocksOf(B.far[best].blocks, (b, n) => LOOKS[this.look][rankOf(this.look, best, n)][0]); if (m) { m.castShadow = m.receiveShadow = true; this.group.add(m); } this.tints.set(best, m); return true;
  }
}
let pinMat; const pinM = () => pinMat ||= new T.MeshBasicMaterial({ color: '#ff5a30', transparent: true, opacity: .5, depthWrite: false, toneMapped: false, fog: false });
