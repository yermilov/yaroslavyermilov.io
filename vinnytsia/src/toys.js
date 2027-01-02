// Small pleasures without a score: the swings of the yards and flat stones that skip over the water, and the door to the others: benches (bench.js), snowballs and sleds (snow.js), balls (ball.js), pigeons (pigeons.js). The rules only, no three.js; the picture is in toybox.js and playbox.js.
import { SWING, clamp, deck, finished, floor, ht, inside, roadAt, squares, touch, wrap } from './world.js';
import { Ball } from './ball.js';
import { Bench } from './bench.js';
import { Pigeons } from './pigeons.js';
import { Sled, Snow } from './snow.js';
const { sin, cos, hypot: hyp, abs, PI } = Math, DT = 1 / 60;
const G = 9.8 / SWING.rope, HIGH = 1.08, WATER = -.03;
/** Where a seat hangs when it is still. */
export const seatAt = (q, k) => ({ x: q.x - cos(q.a) * k.o, z: q.z + sin(q.a) * k.o });
/** How high a seat would rise from what it has now, in radians. */
export const reachOf = k => Math.acos(clamp(1 - (k.w * k.w / 2 + G * (1 - cos(k.th))) / G, -1, 1));

export class Toys {
  constructor(game) { this.g = game; this.stones = []; this.rings = []; this.toss = null; this.next = 0; this.list = []; this.look = 0; this.seed = 7; this.bench = new Bench(this); this.snow = new Snow(this); this.sled = new Sled(this); this.ball = new Ball(this); this.birds = new Pigeons(this); this.more = [this.bench, this.snow, this.sled, this.ball, this.birds]; }
  /** Their own dice: what they do changes nothing in the traffic, and the replays of the checks stay as they were. */
  rand() { this.seed = (this.seed * 16807 + 7) % 2147483647; return this.seed / 2147483647; }

  tick(i) {
    const { g } = this, m = g.me; if (g.t >= this.look) { this.look = g.t + .5; const near = (f, r) => { const l = []; for (const s of squares.values()) for (const q of f(s)) if (hyp(q.x - g.at.x, q.z - g.at.z) < r) l.push(q); return l; }; this.list = near(s => s.swings, 90); for (const t of this.more) t.gather?.(near); }
    if (m.on && (g.ride || m.fall || hyp(m.x - m.on.x, m.z - m.on.z) > .5)) m.on = null; // knocked off, or put somewhere else
    for (const q of this.list) for (const k of q.seats) this.sway(q, k, m.on?.k === k ? m.on : null, i);
    if (m.on?.k && i.brake) this.off(true); this.fly(); for (const t of this.more) t.tick(i);
  }

  // --- swings
  /** The free seat beside the player, or null. */
  near() { const m = this.g.me; let best = null; for (const q of this.list) for (const k of q.seats) { const p = seatAt(q, k), d = hyp(p.x - m.x, p.z - m.z); if (d < 1.5 && (!best || d < best.d)) best = { d, what: { kind: 'swing', q, k } }; } for (const t of this.more) { const n = t.near?.(); if (n && (!best || n.d < best.d)) best = n; } return best; }
  /** What one may do where there is nothing to take hold of, or null. A snowball in the hand comes first, a new one last. */
  idle() { const s = this.snow.idle(); return s?.kind === 'snowball' ? s : this.birds.idle() || (!this.snow.make && this.shore() ? { kind: 'stone' } : s); }
  /** The player is carried off: nothing that was begun goes on. */
  clear() { this.toss = null; for (const t of this.more) t.clear?.(); this.g.me.on = null; }
  /** One sits down facing the way one looks. */
  sit({ q, k }) { const m = this.g.me, p = seatAt(q, k), dir = cos(m.a - q.a) < 0 ? -1 : 1; Object.assign(m, p, { y: ht(p.x, p.z), a: wrap(q.a + (dir < 0 ? PI : 0)), v: 0, vy: 0, air: false, leap: null, on: { q, k, dir, lean: 0, ...p } }); k.w *= .4; this.g.say('swing', p); }
  /** A pendulum with a little friction. Whoever sits on it helps it along by leaning the way it goes: forwards on the way forwards, backwards on the way back; leaning against it slows it. */
  sway(q, k, on, i) {
    const was = k.w; let acc = -G * sin(k.th) - .16 * k.w; if (on) { const go = clamp(i.go || 0, -1, 1), lean = go * on.dir, A = reachOf(k); if (lean * k.w > 0 || A < .06) acc += lean * .46 * clamp((HIGH - A) / .25, 0, 1); else acc += lean * .34; on.lean += (-go - on.lean) * .09; } else acc += sin(this.g.t * .9 + q.x + k.o * 3) * clamp(this.g.sky.wind || 0, 0, 14) * .006; // an empty one stirs in the wind
    k.w += acc * DT; k.th += k.w * DT; if (was * k.w < 0 && abs(k.th) > .16) this.g.say('creak', { x: q.x, z: q.z, up: k.th > 0, k: abs(k.th) });
  }
  /** Off the swing: from a slow one as from a chair, from a fast one through the air, the way it was going. */
  off(jump) {
    const { g } = this, m = g.me; if (!m.on.k) return this[m.on.kind].off(); const { q, k, dir } = m.on, L = SWING.rope, f = k.w * L * cos(k.th), up = k.w * L * sin(k.th), s = sin(q.a), c = cos(q.a), D = L * sin(k.th), [x0, z0] = [m.x, m.z], free = (x, z) => !inside(x, z) && g.dry(x, z, m.y) && !touch(x, z, .3, m.y, true).length; m.on = null;
    if (hyp(f, up) < .9) { const p = [.7, -.7, 1.1, -1.1].map(o => [m.x + s * o * dir, m.z + c * o * dir]).find(p => free(...p)); if (p) [m.x, m.z] = p; m.y = floor(m.x, m.z, m.y + .5); }
    else { const x = m.x + s * D, z = m.z + c * D; if (free(x, z)) { m.x = x; m.z = z; m.y = Math.max(ht(x, z), q.y + SWING.bar - L * cos(k.th) - .5); } m.air = true; m.vy = up + (jump ? 1.5 : 0); m.leap = { x: s * f, z: c * f }; }
    g.say('leap', { x: m.x, z: m.z, dx: m.x - x0, dz: m.z - z0, v: hyp(f, up) });
  }

  // --- stones
  /** Is there water to throw at where the player looks? Close by, not from the middle of a street, nothing before it, and wide enough for a stone to skip. */
  shore() {
    const { g } = this, m = g.me, a = g.look ?? m.a, s = sin(a), c = cos(a); if (g.hall || m.air || m.swim || m.y > 3.4 || deck(m.x, m.z) || roadAt(m.x, m.z).gap < .3) return false;
    for (let d = .8; d < 9; d += .8) { const x = m.x + s * d, z = m.z + c * d; if (inside(x, z) || touch(x, z, .1, m.y).length) return false; if (ht(x, z) < -.15) return [3, 6, 9].every(e => ht(x + s * e, z + c * e) < WATER && finished(x + s * e, z + c * e)); } return false;
  }
  /** A ring on the water round somebody who swims or wades; `calm`: without drops. */
  ripple(x, z, k, calm = false) { this.rings.push({ x, z, t: this.g.t, k, v: 0, a: 0, calm }); }
  throw() { const { g } = this; if (g.t < this.next) return; this.next = g.t + .8; this.toss = { t: g.t, a: g.look ?? g.me.a, gone: false }; }
  fly() {
    const { g } = this, m = g.me, o = this.toss; if (o) { const t = g.t - o.t; if (g.ride || g.talk || g.hall || m.on || m.fall || m.swim) this.toss = null; else { if (m.v < .4) m.a += wrap(o.a - m.a) * .25; if (t > .3 && !o.gone) { o.gone = true; if (o.snow) this.snow.loose(o.a); else { const a = o.a + (g.rand() - .5) * .07, v = 11 + g.rand() * 3.6 + m.v * .5; this.stones.push({ x: m.x - cos(o.a) * .4 + sin(o.a) * .45, y: m.y + 1.02, z: m.z + sin(o.a) * .4 + cos(o.a) * .45, vx: sin(a) * v, vy: .2 + g.rand() * .7, vz: cos(a) * v, n: 0, t: g.t }); g.say('throw', { x: m.x, z: m.z }); } } if (t > .62) this.toss = null; } }
    for (const p of this.stones) {
      p.vy -= 9.8 * DT; p.x += p.vx * DT; p.y += p.vy * DT; p.z += p.vz * DT; const g0 = ht(p.x, p.z), v = hyp(p.vx, p.vz);
      if (g0 > WATER) { if (p.y < g0 + .03 || inside(p.x, p.z)) { p.done = true; g.say('tap', { x: p.x, z: p.z }); } continue; } if (p.y > .02 || p.vy > 0) continue;
      const flat = Math.atan2(-p.vy, v), skips = v > 3 && flat < .66; this.rings.push({ x: p.x, z: p.z, t: g.t, k: skips ? .55 + v * .025 : 1, v: skips ? v : 0, a: Math.atan2(p.vx, p.vz) });
      if (!skips) { p.done = true; g.say('plop', { x: p.x, z: p.z, n: p.n }); continue; } // too slow or too steep: it goes under
      const keep = .75 + g.rand() * .12; p.n++; p.vx *= keep; p.vz *= keep; p.vy = Math.max(.5, -p.vy * (.58 + g.rand() * .14)); p.y = .02; g.say('skip', { x: p.x, z: p.z, n: p.n });
    }
    if (this.stones.some(p => p.done || g.t - p.t > 9)) this.stones = this.stones.filter(p => !p.done && g.t - p.t <= 9); if (this.rings.length && g.t - this.rings[0].t > 3.2) this.rings.shift();
  }
}
