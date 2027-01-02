// The pigeons of the squares: they walk about and peck, come flying to crumbs, step aside for whoever walks and take off all together before whoever runs. The rules only, no three.js.
import { clamp, deck, ht, inside, roadAt, roof, touch, tramAt, wrap } from './world.js';
import { sunAt } from './time.js';
const { sin, cos, hypot: hyp, abs, min, max, atan2 } = Math, DT = 1 / 60;
/** How many live on one square, how many come where none lives, and what of a baker's goods they like. */
export const FLOCK = 20, GUESTS = 12, BREAD = new Set(['bun', 'sour', 'rye', 'baguette', 'croissant']);

export class Pigeons {
  constructor(toys) { this.toys = toys; this.g = toys.g; this.birds = []; this.crumbs = []; this.home = null; this.dark = false; this.up = 0; this.wheel = null; }
  gather(near) {
    const { g } = this, o = g.at; this.dark = sunAt(g.now + g.t * 1e3)[1] < -.07; if (this.dark) { for (const b of this.birds) if (b.st !== 'gone') this.leave(b); this.home = null; } // at night they sleep under the roofs
    else { const l = near(s => s.flocks, 150), best = l.sort((a, b) => hyp(a.x - o.x, a.z - o.z) - hyp(b.x - o.x, b.z - o.z))[0]; if (best && best !== this.home && (!this.home || hyp(this.home.x - o.x, this.home.z - o.z) > 170 || !this.birds.length)) { this.home = best; this.birds = this.birds.filter(b => hyp(b.x - o.x, b.z - o.z) < 90); for (let n = this.birds.length; n < FLOCK; n++) { const p = this.place(best.x, best.z, 7) || best; this.birds.push(this.bird(p.x, p.z)); } } else if (!best && this.home) this.home = null; }
    this.birds = this.birds.filter(b => !(b.st === 'gone' && (b.y > ht(b.x, b.z) + 24 || g.t - b.t > 14)) && hyp(b.x - o.x, b.z - o.z) < 240);
    if (this.home && this.birds.length < FLOCK && !this.dark && this.toys.rand() < .5) this.come(this.home.x, this.home.z, 1); // who was lost comes back one by one
  }
  bird(x, z, y = ht(x, z)) { const r = () => this.toys.rand(); return { x, y, z, vx: 0, vy: 0, vz: 0, a: r() * 6.28, v: 0, st: 'walk', t: this.g.t, wait: r() * 4, tx: x, tz: z, peck: 0, step: r() * 9, flap: r() * 6, open: 0, k: r(), crumb: null, go: 0, look: 0 }; }
  /** May a pigeon stand here? */
  free(x, z) { return ht(x, z) > .1 && !deck(x, z) && !inside(x, z) && roadAt(x, z).gap > .6 && tramAt(x, z) > 2 && !touch(x, z, .25, ht(x, z)).length; }
  place(x, z, r, from = 0) { for (let k = 0; k < 14; k++) { const a = this.toys.rand() * 6.28, d = from + Math.sqrt(this.toys.rand()) * (r - from), X = x + sin(a) * d, Z = z + cos(a) * d; if (this.free(X, Z)) return { x: X, z: Z }; } return null; }
  /** `n` more of them come flying from behind the roofs. */
  come(x, z, n) { const from = this.toys.rand() * 6.28; for (let i = 0; i < n; i++) { const a = from + (this.toys.rand() - .5) * .7, d = 62 + this.toys.rand() * 20, X = x + sin(a) * d, Z = z + cos(a) * d, b = this.bird(X, Z, max(ht(X, Z), roof(X, Z)) + 12 + this.toys.rand() * 5); b.open = 1; this.land(b, x, z); this.birds.push(b); } }
  // --- crumbs
  bread() { const h = this.g.bag.hand; return h && !this.g.bag.act && BREAD.has(h.id) ? h : null; }
  idle() { const { g } = this, m = g.me; return this.bread() && !this.toys.toss && !g.hall && !m.air && !m.swim && m.v < 1.5 && this.free(...this.before()) ? { kind: 'crumbs', toy: this } : null; }
  /** Where the crumbs fall: two steps before one, where one looks. */
  before() { const m = this.g.me, a = this.g.look ?? m.a; return [m.x + sin(a) * 2.1, m.z + cos(a) * 2.1]; }
  /** A piece of the bread in the hand is crumbled and thrown on the ground before one. */
  use() {
    const { g, toys } = this, m = g.me, a = g.look ?? m.a; if (this.dark) return g.say('asleep'); const [X, Z] = this.before(); if (!this.free(X, Z) || !g.bag.crumble()) return; toys.toss = { t: g.t, a, gone: true, crumbs: true }; this.crumbs.push({ x: X, z: Z, y: ht(X, Z), n: 3, t: g.t + .35 }); for (let i = 0; i < 8; i++) { const x = X + (toys.rand() - .5) * 2.2, z = Z + (toys.rand() - .5) * 2.2; if (this.free(x, z)) this.crumbs.push({ x, z, y: ht(x, z), n: 3, t: g.t + .35 }); } if (this.crumbs.length > 45) this.crumbs.splice(0, this.crumbs.length - 45);
    g.say('crumble', { x: m.x, z: m.z }); const here = this.birds.filter(b => b.st !== 'gone' && hyp(b.x - X, b.z - Z) < 150); for (const b of here) { const d = hyp(b.x - X, b.z - Z); if (d > 12 && b.st === 'walk') { b.go = g.t + .5 + d * .012 + toys.rand() * 2.2; b.to = [X, Z]; } else if (b.st !== 'walk') this.land(b, X, Z); } if (here.length < 9) this.come(X, Z, GUESTS - min(GUESTS, here.length));
  }
  // --- fear
  /** Something loud or fast at x, z: everybody within `r` and whoever stands near them takes off. */
  scare(x, z, r) { if (!this.birds.some(b => b.st === 'walk' && !b.from && hyp(b.x - x, b.z - z) < r)) return; const { g, toys } = this, l = this.birds.filter(b => b.st === 'walk' && !b.from /* who is about to fly up already is not told again, or nobody would ever start */ && hyp(b.x - x, b.z - z) < r + 9); let cx = 0, cz = 0; for (const b of l) { cx += b.x / l.length; cz += b.z / l.length; b.go = g.t + hyp(b.x - x, b.z - z) * .035 + toys.rand() * .12; b.from = [x, z]; b.to = null; } this.wheel = { x: cx, z: cz, d: toys.rand() < .5 ? 1 : -1, r: 13 + toys.rand() * 7, h: 9 + toys.rand() * 5, t: g.t, end: g.t + 7 + toys.rand() * 5 }; this.up = g.t; g.say('flock', { x: cx, z: cz, n: l.length }); }
  take(b) { const { toys } = this; b.st = 'fly'; b.t = this.g.t; b.crumb = null; b.go = 0; b.peck = 0; const a = b.from ? atan2(b.x - b.from[0], b.z - b.from[1]) + (toys.rand() - .5) * .9 : toys.rand() * 6.28, v = 2.5 + toys.rand() * 2; b.vx = sin(a) * v; b.vz = cos(a) * v; b.vy = 3.4 + toys.rand() * 1.2; b.a = a; b.r = .75 + toys.rand() * .5; b.h = (toys.rand() - .5) * 4; if (b.to) this.land(b, ...b.to); b.from = b.to = null; }
  land(b, x, z) { const p = this.place(x, z, 2.6, .5) || this.place(x, z, 7) || this.place(x, z, 20); if (!p) return this.leave(b); b.st = 'land'; b.t = this.g.t; b.tx = p.x; b.tz = p.z; }
  leave(b) { if (b.st === 'walk') this.take(b); b.st = 'gone'; b.t = this.g.t; b.crumb = null; }
  /** Where they come down again: at the crumbs if nobody runs there, else at home, but not at anybody's feet. */
  ground() { const { g } = this, m = g.at, c = this.crumbs[0]; if (c && (hyp(c.x - m.x, c.z - m.z) > 6 || g.me.v < 1.5 && !g.ride)) return [c.x, c.z]; const h = this.home || this.wheel; if (hyp(h.x - m.x, h.z - m.z) > 11) return [h.x, h.z]; const p = this.place(h.x, h.z, 26, 14); return p ? [p.x, p.z] : [h.x, h.z]; }
  tick() {
    const { g, toys } = this; if (!this.birds.length && !this.crumbs.length) return; const m = g.at, r = g.ride, v = r ? max(abs(r.v || 0), hyp(r.vx || 0, r.vz || 0)) : g.me.on?.kind === 'sled' ? abs(g.me.on.v) : g.me.v || 0, n = g.ghost ? 0 : r ? v > 2 ? 9 : 2.5 : v > 4.4 ? 6.5 : 0; if (n) this.scare(m.x, m.z, n); // a walker they only step aside for
    if (++this.n % 12 === 0 && this.birds.length) { const c = this.birds[this.n / 12 % this.birds.length | 0]; if (c.st === 'walk') for (const o of g.traffic) if (abs(o.x - c.x) < 5 && abs(o.z - c.z) < 5 && o.v > 2) { this.scare(o.x, o.z, 6); break; } }
    if (this.wheel && g.t > this.wheel.end) { const [x, z] = this.ground(); for (const b of this.birds) if (b.st === 'fly') this.land(b, x + (toys.rand() - .5) * 5, z + (toys.rand() - .5) * 5); this.wheel = null; }
    for (const b of this.birds) b.st === 'walk' ? this.walk(b, g.ghost ? null : m, v) : this.fly(b); if (this.crumbs.some(c => c.n <= 0 || g.t - c.t > 150)) this.crumbs = this.crumbs.filter(c => c.n > 0 && g.t - c.t <= 150);
  }
  n = 0;
  walk(b, m, v) {
    const { g, toys } = this; if (b.go && g.t > b.go) return this.take(b); b.open += (0 - b.open) * .12; b.y = ht(b.x, b.z); const X = m ? b.x - m.x : 99, Z = m ? b.z - m.z : 99, d = hyp(X, Z); let want = 0; b.peck = max(0, b.peck - DT);
    if (d < (v > .4 ? 1.7 : .8)) { b.tx = b.x + X / d * 1.6; b.tz = b.z + Z / d * 1.6; want = 1.15 + v * .25; b.crumb = null; b.peck = 0; b.wait = .2; }
    else {
      if (b.crumb && (b.crumb.n <= 0 || !this.crumbs.includes(b.crumb))) b.crumb = null; if (!b.crumb && this.crumbs.length && !b.peck) { let least = 15; for (const c of this.crumbs) if (g.t > c.t) { const q = hyp(c.x - b.x, c.z - b.z) + toys.rand() * 2.5; if (q < least) { least = q; b.crumb = c; } } }
      if (b.crumb) { b.tx = b.crumb.x; b.tz = b.crumb.z; if (hyp(b.tx - b.x, b.tz - b.z) < .17) { if (!b.peck) { b.peck = .42; b.crumb.n--; if (toys.rand() < .3) g.say('peck', { x: b.x, z: b.z }); } } else want = .95; }
      else if (hyp(b.tx - b.x, b.tz - b.z) > .1) want = .34; else if ((b.wait -= DT) < 0) { b.wait = .6 + toys.rand() * 3.5; if (toys.rand() < .45) b.peck = .42; else { const h = this.home && hyp(this.home.x - b.x, this.home.z - b.z) < 40 ? this.home : b, p = this.place(h === b ? b.x : b.x + (h.x - b.x) * .3, h === b ? b.z : b.z + (h.z - b.z) * .3, 2.4); if (p) { b.tx = p.x; b.tz = p.z; } if (h === b && this.home && !this.crumbs.length && g.t - b.t > 14 && toys.rand() < .25) { b.to = [this.home.x, this.home.z]; b.go = g.t; } else if (!this.home && !this.crumbs.length && g.t - b.t > 25 && toys.rand() < .2) { this.leave(b); return; } } }
    }
    if (b.peck) want = 0; const q = atan2(b.tx - b.x, b.tz - b.z), turn = wrap(q - b.a); if (want) b.a = wrap(b.a + clamp(turn, -6 * DT, 6 * DT) * (want > 1 ? 1.8 : 1)); b.v += ((abs(turn) < 1.2 ? want : 0) - b.v) * .2; if (b.v > .02) { let x = b.x + sin(b.a) * b.v * DT, z = b.z + cos(b.a) * b.v * DT; for (const o of this.birds) if (o !== b && o.st === 'walk' && abs(o.x - x) < .24 && abs(o.z - z) < .24) { const e = hyp(x - o.x, z - o.z) || 1, k = max(0, .22 - e) * .15; x += (x - o.x) / e * k; z += (z - o.z) / e * k; } if (!inside(x, z) && ht(x, z) > .05) { b.step += hyp(x - b.x, z - b.z); b.x = x; b.z = z; } else { b.tx = b.x; b.tz = b.z; } }
  }
  fly(b) {
    const { g } = this, w = this.wheel || this.home || b, t = g.t - b.t; let X, Y, Z, k = 16; b.open += (1 - b.open) * .25;
    if (b.st === 'land') { const dx = b.tx - b.x, dz = b.tz - b.z, d = hyp(dx, dz), y = ht(b.tx, b.tz), v = min(11, .6 + d * 1.15), over = roof(b.x + b.vx * .5, b.z + b.vz * .5), h = max(y + min(14, max(0, d - 1.2) * .42), over > -900 ? over + 2.5 : -1e3); X = dx / (d || 1) * v; Z = dz / (d || 1) * v; Y = clamp((h - b.y) * 2.2, -5, 6); k = 26; if (t > 25) { b.x = b.tx; b.z = b.tz; b.y = y; } if (hyp(b.tx - b.x, b.tz - b.z) < .35 && b.y < y + .22) { Object.assign(b, { st: 'walk', t: g.t, y, v: .2, vx: 0, vy: 0, vz: 0, tx: b.x, tz: b.z, wait: .3 + this.toys.rand() }); return; } }
    else if (b.st === 'gone') { const a = b.a; X = sin(a) * 9; Z = cos(a) * 9; Y = 3.5; }
    else { const dx = b.x - w.x, dz = b.z - w.z, d = hyp(dx, dz) || 1, R = (w.r || 15) * (b.r || 1), D = w.d || 1, s = clamp((R - d) * .12, -1, 1), v = 9.5; X = (dx / d * s + -dz / d * D) * v; Z = (dz / d * s + dx / d * D) * v; const over = roof(b.x + b.vx * .6, b.z + b.vz * .6); Y = clamp((max(ht(b.x, b.z) + (w.h || 10) + (b.h || 0), over + 2.5) - b.y) * 1.4, -4, 5); if (t < .5) k = 9; }
    const ax = X - b.vx, ay = Y - b.vy, az = Z - b.vz, l = hyp(ax, ay, az), q = min(1, k * DT / (l || 1)); b.vx += ax * q; b.vy += ay * q; b.vz += az * q; b.x += b.vx * DT; b.y = max(ht(b.x, b.z), b.y + b.vy * DT); b.z += b.vz * DT; if (hyp(b.vx, b.vz) > .5) { const a = atan2(b.vx, b.vz), da = wrap(a - b.a); b.bank = (b.bank || 0) + (clamp(-da * 5, -.9, .9) - (b.bank || 0)) * .08; b.a = wrap(b.a + da * .25); } b.flap += DT * (b.vy > 1 || t < 1.2 || b.st === 'land' && hyp(b.vx, b.vz) < 5 ? 62 : 44);
  }
}
