// The rules go sixty times a second, the screen as often as it likes. Here everything that moves is put, for the time of one picture, between where the last two steps had it; without that a car jerks against the camera on a screen of 90 or 120 pictures a second. The rules never see it. No three.js.
import { wrap } from './world.js';
/** What runs evenly and what turns. `lean` is not here: the picture itself writes it. */
const EVEN = ['x', 'y', 'z', 's', 'step', 'roll', 'crank', 'th'], TURNS = ['a', 'p', 'steer'], KEYS = [...EVEN, ...TURNS], N = KEYS.length;
/** Farther than this in one step nobody goes: it was put somewhere else. Metres. */
const LEAP = 1.5, num = v => typeof v === 'number' ? v : NaN;

export class Between {
  constructor() { this.past = new Map(); this.n = 0; this.out = []; }
  /** All that moves, each with what it is known by: a train is a new object at every step. */
  each(g, f) {
    const m = g.me, t = g.toys, on = m.on; f(m, m); if (g.ride) f(g.ride, g.ride); if (on) { f(on, on); if (on.q) f(on.q, on.q); }
    for (const c of g.traffic) f(c, c); for (const c of g.loose) if (c !== g.ride) f(c, c); for (const p of g.people) f(p, p); for (const q of g.trains) f(q, `train ${q.id}`);
    for (const q of g.trams) { if (q !== g.ride) f(q, q); if (q.at) for (let i = 0; i < q.at.length; i++) f(q.at[i], (q.at_ ||= [0, 1, 2, 3].map(k => ({ k })))[i]); }
    for (const l of [t.stones, t.snow.balls, t.ball.list, t.birds.birds, t.sled.list]) for (const o of l) if (o !== on) f(o, o); for (const q of t.list) for (const k of q.seats) f(k, k);
  }
  /** Before a step: where everything is now. */
  keep(g) {
    const n = ++this.n; this.each(g, (o, key) => { let p = this.past.get(key); if (!p) this.past.set(key, p = { n, v: new Float64Array(N), now: new Float64Array(N) }); p.n = n; for (let i = 0; i < N; i++) p.v[i] = num(o[KEYS[i]]); });
    if (!(n % 600)) for (const [k, p] of this.past) if (p.n < n) this.past.delete(k);
  }
  /** Draws with everything `k` of the way from the last step but one to the last, and puts it all back. */
  show(g, k, draw) {
    if (this.n && k < 1) this.each(g, (o, key) => {
      const p = this.past.get(key), { v, now } = p || {}; if (!p || p.n !== this.n || p.o) return; for (let i = 0; i < N; i++) now[i] = num(o[KEYS[i]]); for (let i = 0; i < 3; i++) if (Math.abs(now[i] - v[i]) > LEAP) return; /* by its place only: `s` begins anew in every street, and is then left as it is */
      p.o = o; this.out.push(p); for (let i = 0; i < N; i++) { const d = i < EVEN.length ? now[i] - v[i] : wrap(now[i] - v[i]); if (d && Math.abs(d) < LEAP) o[KEYS[i]] = now[i] - d * (1 - k); } // what is not there is NaN, and NaN is left alone
    });
    try { return draw(); } finally { for (const p of this.out) { for (let i = 0; i < N; i++) if (p.now[i] === p.now[i]) p.o[KEYS[i]] = p.now[i]; p.o = null; } this.out.length = 0; }
  }
}
