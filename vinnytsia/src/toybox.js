// What the small pleasures of toys.js look like: frames, chains and boards of the swings, flying stones, and the drops where a stone touches the water. The rings on the water are drawn with its mirror, in post.js.
import * as T from 'three';
import { SWING, rnd } from './world.js';
import { Shape, col, plain } from './kit.js';

const { sin, cos, PI } = Math, PAINT = ['#2f6c96', '#c9971f', '#3d7d4c', '#a8402f'], { bar, rope, wide, foot } = SWING;
/** A pipe from one place to another. */
export const pipe = (s, a, b, r, c, n = 8) => { const d = new T.Vector3(...b).sub(new T.Vector3(...a)).normalize(), u = new T.Vector3(...(Math.abs(d.y) > .9 ? [1, 0, 0] : [0, 1, 0])).cross(d).normalize(), v = d.clone().cross(u), C = col(c), N = k => { const t = k / n * 2 * PI; return u.clone().multiplyScalar(cos(t)).addScaledVector(v, sin(t)).toArray(); }, at = (p, m) => p.map((x, i) => x + m[i] * r); for (let k = 0; k < n; k++) { const m = N(k), q = N(k + 1); for (const [p, w] of [[a, m], [a, q], [b, q], [a, m], [b, q], [b, m]]) s.v(at(p, w), w, C); } };
const FRAMES = []; const frame = k => FRAMES[k] ||= (() => { const s = new Shape(), c = PAINT[k]; pipe(s, [-wide - .06, bar, 0], [wide + .06, bar, 0], .038, c); for (const x of [-wide, wide]) { for (const z of [-foot, foot]) { pipe(s, [x, -.3, z * 1.12], [x, bar, 0], .032, c); s.box(.16, .1, .16, x, .0, z, '#8d8980'); } pipe(s, [x, .62, -foot * .74], [x, .62, foot * .74], .024, c); } for (const o of [-SWING.apart, SWING.apart]) for (const e of [-.23, .23]) s.box(.05, .10, .10, o + e, bar - .01, 0, '#5b5d5c'); return s; })();
/** The part of a swing that stands still, into the steel of its square. */
export const frameOf = (s, q) => s.add(frame(q.paint), q.x, q.y, q.z, q.a);

export class Toybox {
  constructor(sc) {
    const b = new Shape(); for (const x of [-.23, .23]) for (let i = 0; i < 34; i++) { const y = -.03 - i * .0525; i % 2 ? b.box(.007, .058, .024, x, y - .026, 0, '#6d6f6e') : b.box(.024, .058, .007, x, y - .026, 0, '#767877'); } b.box(.54, .035, .20, 0, -rope, 0, '#8a5a34').box(.54, .012, .012, 0, -rope + .012, .101, '#a8774b'); for (const x of [-.23, .23]) b.box(.03, .05, .22, x, -rope - .005, 0, '#4d4f4f');
    const p = new Shape(); p.lathe([[0, -.013], [.036, -.010], [.048, 0], [.036, .010], [0, .013]], 9, 0, 0, 0, '#77736b', { sz: .8 }); const d = new Shape(); d.lathe([[0, -.5], [.42, -.2], [.42, .2], [0, .6]], 5, 0, 0, 0, '#cfd8da');
    const many = (g, m, n) => { const k = new T.InstancedMesh(g, m, n); k.count = 0; k.frustumCulled = false; k.castShadow = k.receiveShadow = true; sc.add(k); return k; }; this.seats = many(b.geometry(), plain({ roughness: .6, metalness: .2 }), 64); this.stones = many(p.geometry(), plain({ roughness: .9 }), 12); this.drops = many(d.geometry(), plain({ roughness: .15 }), 160); this.drops.castShadow = false; this.o = new T.Object3D();
  }
  draw(toys, rings, eye) {
    const { o } = this, big = (x, z, n, k) => Math.min(k, Math.max(1, Math.hypot(x - eye.x, z - eye.z) / n)) /* what is far away is drawn larger, or nobody would see it */, t = toys.g.t, put = (m, i) => { o.updateMatrix(); m.setMatrixAt(i, o.matrix); }; let n = 0; o.scale.setScalar(1);
    for (const q of toys.list) for (const k of q.seats) if (n < 64) { o.position.set(q.x - cos(q.a) * k.o, q.y + bar, q.z + sin(q.a) * k.o); o.rotation.set(-k.th, q.a, 0, 'YXZ'); put(this.seats, n++); } this.seats.count = n; n = 0;
    for (const p of toys.stones) if (n < 12) { o.scale.setScalar(big(p.x, p.z, 8, 3)); o.position.set(p.x, p.y, p.z); o.rotation.set(.12, (t - p.t) * 31, 0, 'YXZ'); put(this.stones, n++); } this.stones.count = n; n = 0;
    for (const r of toys.rings) { const a = t - r.t; if (a > .7 || r.calm) continue; const N = r.v ? 9 : 14; for (let i = 0; i < N && n < 160; i++) { const h = j => rnd(r.t * 7.3 + i * 3.1 + j), up = (r.v ? .9 : 1.5) * (.5 + h(0)), w = r.v ? r.a + (h(1) - .5) * 1.7 : h(1) * 2 * PI, s = r.v ? .4 + h(2) * r.v * .16 : .2 + h(2) * .6, y = up * a - 4.9 * a * a; if (y < 0) continue; o.position.set(r.x + sin(w) * s * a, y, r.z + cos(w) * s * a); o.rotation.set(0, 0, 0); o.scale.setScalar((.010 + h(3) * .016) * big(r.x, r.z, 6, 4)); put(this.drops, n++); } } this.drops.count = n;
    for (const m of [this.seats, this.stones, this.drops]) m.instanceMatrix.needsUpdate = true; const l = toys.rings.slice(-rings.at.length); l.forEach((r, i) => rings.at[i].set(r.x, r.z, t - r.t, r.k)); rings.n = l.length;
  }
}
