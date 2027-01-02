// What snow on the ground is good for: snowballs, and the sleds that stand on the hills. The rules only, no three.js.
import { clamp, deck, finished, floor, ht, inside, met, railAt, roadAt, touch, tramAt, wrap } from './world.js';
import { HILLS } from './hills.js';
import { boxed } from './body.js';
const { sin, cos, hypot: hyp, abs, min, max, asin, atan, atan2 } = Math, DT = 1 / 60;
/** How white the ground is, 0 to 1: the same number the picture has. */
export const white = w => max(w.cover || 0, (w.snow || 0) * .45);
/** Enough to make something of it. */
export const LIES = .3, lies = w => white(w) > LIES;
/** Seconds to press a snowball, and how fast it flies. */
export const PRESS = .9, FLING = 15;

export class Snow {
  constructor(toys) { this.toys = toys; this.g = toys.g; this.have = false; this.make = null; this.balls = []; this.marks = []; this.bursts = []; }
  /** May one stoop for snow here? On open ground, not on a roadway, the rails or a bridge. */
  ground() { const m = this.g.me; return !this.g.hall && !m.air && !m.swim && ht(m.x, m.z) > .15 && m.y < ht(m.x, m.z) + .25 && !deck(m.x, m.z) && roadAt(m.x, m.z).gap > .3 && tramAt(m.x, m.z) > 1.4 && railAt(m.x, m.z) > 2.5; }
  /** What the button does when there is nothing else to do: throw the ball one has, or press one, while standing. */
  idle() { const { g } = this; if (this.make || this.toys.toss) return null; if (this.have) return { kind: 'snowball', toy: this }; return g.me.v < .6 && lies(g.sky) && this.ground() ? { kind: 'snow', toy: this } : null; }
  use({ kind }) { const { g } = this, m = g.me; if (kind === 'snow') { g.bag.take(null); this.make = { t: g.t }; g.say('scoop', { x: m.x, z: m.z }); } else if (this.have && !this.toys.toss) this.toys.toss = { t: g.t, a: g.look ?? m.a, gone: false, snow: true }; }
  /** Seconds since one stooped, or -1. */
  get stoop() { return this.make ? this.g.t - this.make.t : -1; }
  /** The ball leaves the hand: to where one looks, or at whoever walks just there. How high, the arm knows; they walk on, and the arm is no machine. */
  loose(a) {
    const { g } = this, m = g.me; if (!lies(g.sky)) return void (this.have = false); /* the snow went in this very step */ const r = () => this.toys.rand() - .5, x = m.x - cos(a) * .3 + sin(a) * .4, y = m.y + 1.5, z = m.z + sin(a) * .3 + cos(a) * .4; this.have = false; let best = null, least = .17;
    for (const p of g.people) { const d = hyp(p.x - x, p.z - z); if (p.in || p.fall || p.gate || d < 1.5 || d > 20) continue; const k = abs(wrap(atan2(p.x - x, p.z - z) - a)) + d * .003; if (k < least) { least = k; best = p; } }
    const rise = (d, to) => .5 * asin(min(1, 9.8 * d / FLING ** 2)) + atan((to - y) / d); let up; if (best) { a = atan2(best.x - x, best.z - z); up = rise(hyp(best.x - x, best.z - z), best.y + 1.25); } else { /* uphill the hand throws higher, or the ball would go into the slope under the wall */ let d = 1.5; const X = d => x + sin(a) * d, Z = d => z + cos(a) * d; while (d < 11 && !met(X(d - .5), Z(d - .5), X(d), Z(d), ht(X(d), Z(d)) + 1)) d += .5; up = rise(d, ht(X(d), Z(d)) + 1.5); } a += r() * .11; up += r() * .05; const v = FLING * cos(up);
    this.balls.push({ x, y, z, vx: sin(a) * v, vy: FLING * sin(up), vz: cos(a) * v, t: g.t }); g.say('throw', { x: m.x, z: m.z });
  }
  /** It breaks. `n`: the wall it broke on. */
  burst(p, n = null) { const { g } = this; p.done = true; this.bursts.push({ x: p.x, y: p.y, z: p.z, t: g.t, nx: n?.nx || 0, nz: n?.nz || 0 }); if (this.bursts.length > 8) this.bursts.shift(); if (n) { this.marks.push({ x: p.x, y: p.y, z: p.z, nx: n.nx, nz: n.nz, t: g.t, k: .8 + this.toys.rand() * .5, r: this.toys.rand() * 6.28 }); if (this.marks.length > 40) this.marks.shift(); } g.say('splat', { x: p.x, z: p.z, wall: !!n }); this.toys.birds.scare(p.x, p.z, 4); }
  /** Who was hit stops, looks round, laughs and brushes the snow off. Nobody takes it ill, and whoever rides a bicycle rides on. */
  hit(p) { const { g } = this; p.snowed = g.t; p.cross = max(p.cross || 0, p.bike ? 0 : 2.8); g.say('laugh', { p, x: p.x, z: p.z }); }
  tick() {
    const { g } = this, m = g.me; if (this.make) { if (g.ride || g.talk || g.hall || m.on || m.fall || m.swim || m.air || m.v > 1.4) this.make = null; else if (g.t - this.make.t > PRESS) { this.make = null; this.have = true; g.say('packed', { x: m.x, z: m.z }); } } if (this.have && (g.ride || g.talk || g.hall || m.on || m.fall || m.swim || g.bag.hand || !lies(g.sky))) { this.have = false; if (this.toys.toss?.snow && !this.toys.toss.gone) this.toys.toss = null; } // also the one the arm is already swinging
    for (const p of this.balls) {
      const x = p.x, z = p.z; p.vy -= 9.8 * DT; p.x += p.vx * DT; p.y += p.vy * DT; p.z += p.vz * DT; if (g.t - p.t > 6 || !finished(p.x, p.z, 1)) { p.done = true; continue; }
      const who = g.people.find(q => !q.in && !q.gate && abs(q.x - p.x) < .36 && abs(q.z - p.z) < .36 && p.y > q.y + .1 && p.y < q.y + 1.85); if (who) { this.burst(p); this.hit(who); continue; }
      const w = met(x, z, p.x, p.z, p.y); if (w) { Object.assign(p, { x: w.x, z: w.z }); this.burst(p, w); continue; }
      let car = null; for (const c of g.bodies(p.x, p.z, 7)) if (p.y > (c.y || 0) + .2 && p.y < (c.y || 0) + (c.L > 3 ? 2.9 : 1.45) && c.kind !== 'bike' && boxed(c, p.x, p.z, .05)) car = c; if (car) { this.burst(p); continue; }
      const t = touch(p.x, p.z, .06, p.y).find(h => h.post && p.y < ht(p.x, p.z) + (h.post.high || 6)); if (t) { this.burst(p); continue; }
      const y = floor(p.x, p.z, p.y + .3); if (inside(p.x, p.z) ? p.vy < 0 : p.y < y + .04) { if (!inside(p.x, p.z) && y < .02 && p.y < .05) { p.done = true; this.toys.rings.push({ x: p.x, z: p.z, t: g.t, k: .8, v: 0, a: 0 }); g.say('plop', { x: p.x, z: p.z, n: 0 }); } else if (inside(p.x, p.z)) p.done = true; /* on a roof */ else { p.y = y + .05; this.burst(p); } }
    }
    if (this.balls.some(p => p.done)) this.balls = this.balls.filter(p => !p.done); if (this.bursts.length && g.t - this.bursts[0].t > .9) this.bursts.shift(); if (this.marks.length && (g.t - this.marks[0].t > 240 || white(g.sky) < .05)) this.marks.shift();
  }
  clear() { this.make = null; this.have = false; }
}

/** How the sled slides: what rubs, on snow and on a cleared roadway, and what the air takes. */
const RUB = .035, BARE = .32, AIR = .011, W = .36, L = .62;
export class Sled {
  constructor(toys) { this.toys = toys; this.g = toys.g; this.list = []; this.left = null; this.trail = []; }
  gather() { const { g } = this, o = g.at; if (!lies(g.sky)) { this.list = []; this.left = null; this.trail.length = 0; return; } this.list = HILLS.filter(([x, z]) => hyp(x - o.x, z - o.z) < 170).map(([x, z, a]) => ({ x, z, a, y: ht(x, z), hill: true })); if (this.left && hyp(this.left.x - o.x, this.left.z - o.z) > 30) this.left = null; }
  /** The sleds that stand about: one on each hill, and the one he got off. That of the hill he slid from is back when he is. */
  get standing() { const m = this.g.me, on = m.on?.kind === 'sled' ? m.on : null, mine = on || this.left, l = this.list.filter(s => !mine?.from || hyp(s.x - mine.from.x, s.z - mine.from.z) > 1 || hyp(s.x - mine.x, s.z - mine.z) > 30); return this.left && !on ? [...l, this.left] : l; }
  near() { const m = this.g.me; let best = null; for (const s of this.standing) { const d = hyp(s.x - m.x, s.z - m.z); if (d < 1.5 && abs(s.y - m.y) < 1.2 && (!best || d < best.d)) best = { d, what: { kind: 'sled', toy: this, s } }; } return best; }
  use({ s }) { const m = this.g.me; this.left = null; this.trail.length = 0; Object.assign(m, { x: s.x, z: s.z, y: ht(s.x, s.z), a: s.a, v: 0, vy: 0, air: false, leap: null, on: { kind: 'sled', x: s.x, z: s.z, y: ht(s.x, s.z), a: s.a, v: 0, vy: 0, lean: 0, air: false, gone: 0, L, W, brake: false, from: { x: s.hill ? s.x : s.from?.x, z: s.hill ? s.z : s.from?.z } } }); this.g.say('sled', { x: s.x, z: s.z }); }
  leave(o) { this.left = { x: o.x, z: o.z, y: o.y, a: o.a, from: o.from, lean: 0 }; }
  /** Off it: at a walking pace one gets up, faster one rolls into the snow. */
  off() {
    const { g } = this, m = g.me, o = m.on; m.on = null; this.leave(o); if (abs(o.v) > 3.4) return g.knock(m, sin(o.a) * o.v * .55, cos(o.a) * o.v * .55, min(7, abs(o.v) * .6));
    for (const k of [.75, -.75, 1.1, -1.1, 0]) for (const f of [0, -.5, .5]) { const x = o.x - cos(o.a) * k + sin(o.a) * f, z = o.z + sin(o.a) * k + cos(o.a) * f; if (!inside(x, z) && g.dry(x, z, m.y) && !touch(x, z, .3, m.y, true).length) { Object.assign(m, { x, z, y: floor(x, z, m.y + .5) }); g.say('rise', { x, z }); return; } }
  }
  tick(i) {
    const { g } = this, m = g.me, o = m.on; if (o?.kind !== 'sled') return; if (!lies(g.sky)) { o.v = 0; this.off(); this.left = null; this.trail.length = 0; return; } /* another weather was chosen: no snow, no sled */ const s = sin(o.a), c = cos(o.a), e = .9, gx = (ht(o.x + e, o.z) - ht(o.x - e, o.z)) / (2 * e), gz = (ht(o.x, o.z + e) - ht(o.x, o.z - e)) / (2 * e), down = -(gx * s + gz * c), side = -(-gx * c + gz * s), road = roadAt(o.x, o.z).gap < 0, turn = clamp(i.turn || 0, -1, 1);
    o.brake = (i.go || 0) < -.2 || !!i.stop; o.lean += (turn - o.lean) * .09; if (!o.air) {
      o.v += 9.8 * down / hyp(1, down) * DT; if ((i.go || 0) > .2 && o.v < 1.7) o.v += 2.6 * DT; /* with the feet, to set off */ const rub = ((road ? BARE : RUB + .25 * max(0, .5 - white(g.sky))) + abs(o.lean) * .03 * min(1, abs(o.v) / 4) + (o.brake ? .34 : 0)) * 9.8 + AIR * o.v * o.v, was = o.v; o.v -= Math.sign(o.v) * min(abs(o.v), rub * DT); if (o.brake && was * o.v <= 0 || abs(o.v) < .35 && abs(down) < .07 && !((i.go || 0) > .2)) o.v *= o.brake || abs(o.v) < .06 ? 0 : .93; /* at a crawl it sticks */
      const k = min(1, abs(o.v) / 3.5); o.a = wrap(o.a - (o.lean * 1.15 * k * Math.sign(o.v || 1) + side * .9 * min(1, abs(o.v) / 3)) * DT); // leaning turns it, and by itself its nose goes down the slope
    }
    m.v = abs(o.v); /* whoever stands in the way hears how fast it comes */ let x = o.x + sin(o.a) * o.v * DT, z = o.z + cos(o.a) * o.v * DT; const h = g.solid(x, z, .38, o.y, m, { x: o.x, z: o.z }); m.v = 0;
    if (h) { const into = -(sin(o.a) * h[2] + cos(o.a) * h[3]) * o.v; if (into > 3) { this.leave(o); m.on = null; g.say('bump', { x: o.x, z: o.z, hard: into, mine: true }); return g.knock(m, sin(o.a) * o.v * .3 + h[2] * 1.5, cos(o.a) * o.v * .3 + h[3] * 1.5, into); } o.v *= abs(o.v) < .4 ? 0 : into > .2 ? .6 : .985; [x, z] = h; } // into a tree: off it. Along a fence: slower
    if (!g.dry(x, z, o.y)) { o.v = 0; x = o.x; z = o.z; } const y = floor(x, z, o.y + .6), fall = o.y + o.vy * DT - 4.9 * DT * DT; if (o.air || y < fall - .012) { o.air = true; o.vy -= 9.8 * DT; o.y += o.vy * DT; if (o.y <= y) { o.y = y; o.air = false; if (o.vy < -2.2) { g.say('land', { hard: -o.vy }); o.v *= .94; } o.vy = 0; } } else { o.vy = clamp((y - o.y) / DT, -9, 5); o.y = y; }
    o.gone += hyp(x - o.x, z - o.z); Object.assign(o, { x, z }); Object.assign(m, { x, z, y: o.y, a: o.a });
    const t = this.trail.at(-1); if (!o.air && abs(o.v) > .2 && (!t || hyp(t.x - x, t.z - z) > .4)) { this.trail.push({ x, z, a: o.a, y: ht(x, z), up: atan(-(gx * sin(o.a) + gz * cos(o.a))), road }); if (this.trail.length > 260) this.trail.shift(); }
  }
  clear() { const o = this.g.me.on; if (o?.kind === 'sled') this.leave(o); }
}
