// Bicycles: a town bicycle made of tubes. Frame, front part, wheels, cranks and pedals are drawn in one go each, however many there are.
import * as T from 'three';
import { Shape, col, plain, share } from './kit.js';

/** Where things are on a bicycle that stands at 0: height and place along it; people.js seats its rider by the same numbers. */
export const BIKE = { R: .345, rear: -.50, front: .57, bb: [.285, -.03], crank: .17, seat: [.885, -.25], grip: [.265, 1.03, .24], head: .42 };
const PAINT = ['#1d2f4a', '#6d1512', '#1c3a2a', '#c8c6be', '#141518', '#b7791c', '#2f6c86', '#5b2a4a'].map(col), DYE = '#ffffff', DARK = '#111214', STEEL = '#8d9194';
/** A tube through points. */
function tube(S, pts, r, c, n = 8) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); d.forEach((v, k) => { d[k] = v / l; }); const u = Math.abs(d[0]) > .9 ? [0, 1, 0] : [1, 0, 0], e = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], m = Math.hypot(...e); e.forEach((v, k) => { e[k] = v / m; }); const f = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], C = col(c), N = k => { const t = k / n * 2 * Math.PI; return e.map((v, j) => v * Math.cos(t) + f[j] * Math.sin(t)); };
    for (let k = 0; k < n; k++) { const p = N(k), q = N(k + 1), at = (o, v) => o.map((w, j) => w + v[j] * r); for (const [o, v] of [[a, p], [a, q], [b, q], [a, p], [b, q], [b, p]]) S.v(at(o, v), v, C); } } return S;
}
const arc = (z, y, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [0, y + Math.sin(t) * r, z + Math.cos(t) * r]; }), { R, rear, front, bb: [by, bz], seat: [sy, sz], grip: [gx, gy, gz] } = BIKE;
function frame() {
  const S = new Shape(), top = [0, .80, .425], low = [0, .68, .465], st = [0, .77, -.205]; tube(S, [[0, by, bz], st], .016, DYE); tube(S, [st, top], .014, DYE); tube(S, [[0, by, bz], low], .018, DYE); tube(S, [low, [0, .86, .405]], .020, DYE); for (const s of [-1, 1]) { tube(S, [[s * .02, by, bz], [s * .055, R, rear]], .009, DYE, 6); tube(S, [[s * .015, .76, -.20], [s * .055, R, rear]], .008, DYE, 6); tube(S, [[s * .055, R, rear], [s * .055, .74, rear - .02]], .005, DARK, 5); }
  tube(S, [st, [0, sy - .03, sz]], .012, STEEL); S.box(.135, .05, .12, 0, sy - .012, sz - .05, DARK, { top: [.85, .8] }); S.box(.075, .045, .16, 0, sy - .008, sz + .07, DARK, { top: [.6, .9] }); tube(S, arc(rear, R, R + .022, .15, 2.9, 9), .012, DYE, 5); S.box(.13, .012, .36, 0, .745, rear + .03, DARK); S.box(.05, .03, .02, 0, .72, rear - .17, '#8c0d0a');
  const c = arc(bz, by, .088, 0, 6.2832, 18).map(p => [-.045, p[1], p[2]]); tube(S, c, .006, STEEL, 4); for (const y of [.085, -.085]) tube(S, [[-.045, by + y, bz], [-.045, R + y * .42, rear]], .004, DARK, 4); return S.geometry();
}
function fore() { // turns with the handlebar about its own axis, which is at BIKE.head
  const S = new Shape(), h = BIKE.head; for (const s of [-1, 1]) { tube(S, [[s * .045, .66, .475 - h], [s * .05, R, front - h]], .010, DYE, 6); tube(S, [[0, gy + .02, .36 - h], [s * .13, gy + .03, .34 - h], [s * gx, gy, gz + .06 - h], [s * (gx + .01), gy - .005, gz - .05 - h]], .011, STEEL, 6); tube(S, [[s * gx, gy, gz + .06 - h], [s * (gx + .01), gy - .005, gz - .06 - h]], .017, DARK, 6); }
  tube(S, [[-.05, .66, .475 - h], [.05, .66, .475 - h]], .014, DYE, 6); tube(S, [[0, .84, .41 - h], [0, gy + .02, .36 - h]], .013, STEEL); tube(S, arc(front - h, R, R + .022, .2, 2.0, 7), .012, DYE, 5); S.box(.07, .07, .05, 0, .90, .47 - h, '#e8e2cf'); return S.geometry();
}
function wheel() { const S = new Shape(), n = 26, C = r => Array.from({ length: n + 1 }, (_, i) => [0, Math.sin(i / n * 6.2832) * r, Math.cos(i / n * 6.2832) * r]); tube(S, C(R - .015), .015, '#0d0d0e', 6); tube(S, C(R - .034), .008, '#a5a9ac', 5); tube(S, [[-.045, 0, 0], [.045, 0, 0]], .018, STEEL, 6); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832, b = a + (i % 2 ? .5 : -.5); tube(S, [[(i % 4 < 2 ? .03 : -.03), Math.sin(b) * .02, Math.cos(b) * .02], [0, Math.sin(a) * (R - .036), Math.cos(a) * (R - .036)]], .0016, '#9a9ea1', 3); } return S.geometry(); }
const cranks = () => { const S = new Shape(); tube(S, [[-.06, 0, 0], [.06, 0, 0]], .014, STEEL, 6); tube(S, [[.065, 0, 0], [.075, BIKE.crank, 0]], .010, STEEL, 6); tube(S, [[-.065, 0, 0], [-.075, -BIKE.crank, 0]], .010, STEEL, 6); return S.geometry(); }, pedal = () => new Shape().box(.085, .022, .075, 0, 0, 0, DARK).geometry();

export class Bikes {
  constructor(sc, phone) {
    const m = plain({ roughness: .42, metalness: .25 }); m.onBeforeCompile = s => { share(s); s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb=min(color.r,min(color.g,color.b))>.98?instanceColor.rgb:color.rgb;'); }; m.customProgramCacheKey = () => 'bike'; this.n = phone ? 20 : 40; this.sc = sc;
    this.kit = Object.fromEntries([['frame', frame(), 1], ['fore', fore(), 1], ['wheel', wheel(), 2], ['crank', cranks(), 1], ['pedal', pedal(), 2]].map(([k, g, n]) => { const i = new T.InstancedMesh(g, m, this.n * n); i.setColorAt(0, PAINT[0]); i.castShadow = i.receiveShadow = true; i.frustumCulled = false; i.count = 0; sc.add(i); return [k, i]; })); this.o = new T.Object3D(); this.q = new T.Object3D(); this.M = new T.Matrix4();
  }
  /** list: { x, y, z, a, paint, lean, pitch, steer, crank (angle), roll (metres), down } */
  draw(list, eye) {
    const { frame, fore, wheel, crank, pedal } = this.kit, o = this.o, q = this.q, all = Object.values(this.kit); for (const b of list) b.eye = Math.hypot(b.x - eye.x, b.z - eye.z); list = list.filter(b => b.eye < 170).sort((a, b) => a.eye - b.eye).slice(0, this.n); for (const m of all) m.count = 0;
    const put = (m, x, y, z, rx = 0, ry = 0) => { q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.updateMatrix(); m.setMatrixAt(m.count, this.M.multiplyMatrices(o.matrix, q.matrix)); m.setColorAt(m.count++, this.hue); };
    for (const b of list) { this.hue = PAINT[b.paint % PAINT.length]; o.position.set(b.x, b.y + (b.down ? .06 : .005), b.z); o.rotation.set(b.pitch || 0, b.a, b.down ? 1.43 : b.lean || 0, 'YXZ'); o.updateMatrix(); const s = b.steer || 0, c = b.crank || 0, r = (b.roll || 0) / R, f = front - BIKE.head; put(frame, 0, 0, 0); put(fore, 0, 0, BIKE.head, 0, s); put(wheel, 0, R, rear, r); put(wheel, Math.sin(s) * f, R, BIKE.head + Math.cos(s) * f, 0, s); { q.rotateX(r); q.updateMatrix(); wheel.setMatrixAt(wheel.count - 1, this.M.multiplyMatrices(o.matrix, q.matrix)); } put(crank, 0, by, bz, c); for (const e of [1, -1]) put(pedal, e * .118, by + Math.cos(c) * BIKE.crank * e, bz + Math.sin(c) * BIKE.crank * e); }
    for (const m of all) { m.visible = m.count > 0; if (m.count) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; }
  }
}
