// A ball lies on every sports ground with goals: one runs it along with the feet, kicks it, and it bounces off fences, walls and posts. The rules only, no three.js. Nobody counts the goals.
import { GOAL, deck, floor, ht, inside, met, touch, wrap } from './world.js';
import { boxed } from './body.js';
import { white } from './snow.js';
const { sin, cos, hypot: hyp, abs, min, max } = Math, DT = 1 / 60;
export const BALL = .11, FOOT = .44;
const BOUNCE = .62;
/** A place as a goal sees it: o to its side, f behind its line. */
export const seenBy = (q, x, z) => { const X = x - q.x, Z = z - q.z; return [-X * cos(q.a) + Z * sin(q.a), X * sin(q.a) + Z * cos(q.a)]; };

export class Ball {
  constructor(toys) { this.toys = toys; this.g = toys.g; this.all = new Map(); this.list = []; this.kick = null; }
  gather(near) {
    const { g } = this, l = near(s => s.pitches, 150); for (const q of l) { const k = `${q.x | 0},${q.z | 0}`; if (!this.all.has(k)) this.all.set(k, this.home({ q })); } const o = g.at; this.list = []; this.goals = l.flatMap(q => q.goals);
    for (const [k, b] of this.all) { const d = hyp(b.x - o.x, b.z - o.z); if (l.includes(b.q) || d < 150) this.list.push(b); else this.all.delete(k); if (d > 25 && g.t - b.t > 12 && (this.out(b) > 1 || b.netted)) this.home(b); } // somebody brings a lost ball back once nobody is looking for it
  }
  /** Where it lies until somebody comes: beside the middle of its ground. */
  home(b) { return Object.assign(b, { x: b.q.x, z: b.q.z, y: ht(b.q.x, b.q.z) + BALL, vx: 0, vy: 0, vz: 0, t: -1e3, wet: 0, netted: false }); }
  /** How far outside its ground it lies, metres. */
  out(b) { const [o, f] = seenBy(b.q, b.x, b.z); return max(abs(o) - b.q.W / 2, abs(f) - b.q.L / 2); }
  near() { const m = this.g.me; let best = null; for (const b of this.list) { const d = hyp(b.x - m.x, b.z - m.z); if (d < 1.25 && abs(b.y - BALL - m.y) < .7 && (!best || d < best.d)) best = { d, what: { kind: 'ball', toy: this, b } }; } return best; }
  /** Is there a ball before the feet? Then one looks past oneself at it. */
  get close() { const m = this.g.me; return !m.on && this.list.some(b => abs(b.x - m.x) < 4 && abs(b.z - m.z) < 4); }
  use({ b }) { const { g } = this; if (!this.kick) this.kick = { t: g.t, b, a: g.look ?? g.me.a, done: false }; }
  /** Seconds since the leg went back, or -1. */
  get leg() { return this.kick ? this.g.t - this.kick.t : -1; }
  tick(i) {
    const { g } = this, m = g.me, k = this.kick; if (k) { const t = g.t - k.t; if (g.ride || g.talk || m.on || m.fall || m.swim) this.kick = null; else { if (m.v < 2) m.a += wrap(k.a - m.a) * .3; if (t > .16 && !k.done) { k.done = true; const b = k.b; if (hyp(b.x - m.x, b.z - m.z) < 1.9 && abs(b.y - BALL - m.y) < 1) this.shoot(b, k.a, i.run || m.v > 4); } if (t > .5) this.kick = null; } }
    for (const b of this.list) this.move(b);
  }
  /** Where one looks, harder after a run-up; never twice quite the same. */
  shoot(b, a, hard) { const { g, toys } = this, r = () => toys.rand() - .5; a += r() * .09; const v = (hard ? 18 : 12.5) + r() * 2, up = .15 + toys.rand() * .12; Object.assign(b, { vx: sin(a) * v * cos(up), vz: cos(a) * v * cos(up), vy: v * sin(up), t: g.t, shot: g.t, netted: false }); b.y = max(b.y, ht(b.x, b.z) + BALL + .01); g.say('kick', { x: b.x, z: b.z, hard }); toys.birds.scare(b.x, b.z, 5); }
  back(b, nx, nz, e, kind) { const n = b.vx * nx + b.vz * nz; if (n >= 0) return; b.vx -= (1 + e) * n * nx; b.vz -= (1 + e) * n * nz; b.vx *= .94; b.vz *= .94; if (-n > .8) this.g.say(kind, { x: b.x, z: b.z, hard: -n }); }
  move(b) {
    const { g } = this, m = g.me, snow = white(g.sky) > .25; if (!g.ride && !m.on && !m.fall && !m.swim && !g.hall && !(this.kick && !this.kick.done) && !(g.t - b.shot < .4) /* the same feet neither stop nor turn what they have just kicked */ && abs(b.y - BALL - m.y) < .6) { // the feet: it runs on a little faster than he does, more the way he goes than the way it lies
      const X = b.x - m.x, Z = b.z - m.z, d = hyp(X, Z); if (d < FOOT && m.v > .3) { const s = sin(m.a), c = cos(m.a), nx = d > .01 ? X / d : s, nz = d > .01 ? Z / d : c; let dx = s * .8 + nx * .2, dz = c * .8 + nz * .2; const l = hyp(dx, dz) || 1; dx /= l; dz /= l; if (b.vx * dx + b.vz * dz < m.v * 1.1) { const v = m.v * 1.22 + .5; b.vx = dx * v; b.vz = dz * v; if (g.t - b.t > .2) g.say('touch', { x: b.x, z: b.z, v: m.v }); b.t = g.t; b.netted = false; } } else if (d < .34 && hyp(b.vx, b.vz) > .4) { b.vx *= .25; b.vz *= .25; b.t = g.t; } }
    const y0 = ht(b.x, b.z), low = b.y < y0 + BALL + .012, v0 = hyp(b.vx, b.vz); if (low && v0 < .12 && abs(b.vy) < .2) { const c = g.t - b.t < 6 || this.out(b) > 0 ? this.car(b) : null; if (!c && y0 > -.1) { b.vx = b.vz = b.vy = 0; b.y = y0 + BALL; return; } }
    const x0 = b.x, z0 = b.z; if (!low) { b.vy -= 9.8 * DT; const k = 1 - .012 * hyp(b.vx, b.vy, b.vz) * DT; b.vx *= k; b.vz *= k; } else { const e = .6, gx = (ht(b.x + e, b.z) - ht(b.x - e, b.z)) / 1.2, gz = (ht(b.x, b.z + e) - ht(b.x, b.z - e)) / 1.2, steep = hyp(gx, gz); if (steep > .05) { b.vx -= 6.5 * gx * DT; b.vz -= 6.5 * gz * DT; } const v = hyp(b.vx, b.vz), k = max(0, v - (snow ? 2.6 : .75) * DT - .05 * v * DT) / (v || 1); b.vx *= k; b.vz *= k; } // on grass and sand it rolls far, in snow it sticks
    b.x += b.vx * DT; b.z += b.vz * DT; b.y += b.vy * DT; const w = met(x0, z0, b.x, b.z, b.y); if (w) { b.x = w.x + w.nx * (BALL + .01); b.z = w.z + w.nz * (BALL + .01); this.back(b, w.nx, w.nz, .58, 'thud'); } else if (v0 > .05) for (const h of touch(b.x, b.z, BALL, b.y)) if (h.post && b.y < y0 + (h.post.high || 9)) { b.x += h.nx * h.deep; b.z += h.nz * h.deep; this.back(b, h.nx, h.nz, .55, h.post.kind === 'goal' ? 'clang' : 'thud'); } else if (h.wall && h.deep < BALL * 1.5 && met(b.x, b.z, b.x - h.nx * .3, b.z - h.nz * .3, b.y)) { b.x += h.nx * h.deep; b.z += h.nz * h.deep; this.back(b, h.nx, h.nz, .5, 'thud'); }
    if (inside(b.x, b.z)) { b.x = x0; b.z = z0; b.vx *= -.4; b.vz *= -.4; } for (const q of this.goals || []) if (abs(q.x - b.x) < 3 && abs(q.z - b.z) < 3) this.goal(b, q, x0, z0); this.car(b); this.body(b);
    const y = (b.y > 1.5 ? floor(b.x, b.z, b.y) : deck(b.x, b.z) ? floor(b.x, b.z, b.y + .4) : ht(b.x, b.z)) + BALL; if (y < BALL - .05) { if (b.y < .05) { if (!b.wet) { this.toys.ripple(b.x, b.z, .7); g.say('plop', { x: b.x, z: b.z, n: 0 }); } b.wet += DT; b.y += (.03 - b.y) * .2; b.vy = 0; b.vx *= .97; b.vz *= .97; if (b.wet > 5) this.home(b); } return; } b.wet = 0;
    if (b.y < y) { b.y = y; if (b.vy < -.9) { const hard = -b.vy; b.vy = hard * (snow ? .25 : BOUNCE); b.vx *= .96; b.vz *= .96; if (hard > 1.4) g.say('bounce', { x: b.x, z: b.z, hard }); } else b.vy = 0; } else if (low && b.vy <= 0 && b.y < y + .05) b.y = y; // it follows the ground, and does not hop down every slope
  }
  /** The frame, the bar and the net: from before it goes in and hangs in the net, from behind and from the side it only makes the net swing. */
  goal(b, q, x0, z0) {
    const [o, f] = seenBy(q, b.x, b.z), [o0, f0] = seenBy(q, x0, z0), H = GOAL.half, y = b.y - q.y, s = sin(q.a), c = cos(q.a), set = (O, F) => { b.x = q.x - cos(q.a) * O + s * F; b.z = q.z + s * O + c * F; }; if (f0 <= 0 && f > 0 && abs(o) < H) { if (abs(y - GOAL.high) < BALL + .05) { set(o, -.02); this.back(b, -s, -c, .6, 'clang'); b.vy += y > GOAL.high ? 1.5 : -1; return; } if (y < GOAL.high) { b.netted = true; this.g.say('goal', { x: b.x, z: b.z, v: hyp(b.vx, b.vz) }); } return; }
    if (y > GOAL.high || f <= 0) return; const was = f0 > 0 && f0 < GOAL.deep && abs(o0) < H; if (was) { const F = b.vx * s + b.vz * c, O = -b.vx * c + b.vz * s; if (f > GOAL.deep - .12 && F > 0) { set(o, GOAL.deep - .12); b.vx -= F * s * 1.06; b.vz -= F * c * 1.06; b.vx *= .5; b.vz *= .5; b.vy *= .4; if (F > 2) this.g.say('net', { x: b.x, z: b.z, hard: F }); } if (abs(o) > H - .12 && O * o > 0) { set(Math.sign(o) * (H - .12), min(f, GOAL.deep - .12)); b.vx += O * c; b.vz -= O * s; b.vx *= .6; b.vz *= .6; } }
    else if (f < GOAL.deep && abs(o) < H) { b.x = x0; b.z = z0; b.vx *= -.2; b.vz *= -.2; }
  }
  /** A car or a tram that meets it kicks it harder than any foot. */
  car(b) { for (const c of this.g.bodies(b.x, b.z, 7)) { if (c.kind === 'bike' || b.y > (c.y || 0) + 1.5) continue; const k = boxed(c, b.x, b.z, BALL); if (!k) continue; const vx = c.vx ?? sin(c.a) * (c.v || 0), vz = c.vz ?? cos(c.a) * (c.v || 0); b.x += k.nx * k.deep; b.z += k.nz * k.deep; b.vx -= vx; b.vz -= vz; this.back(b, k.nx, k.nz, .5, 'thud'); b.vx += vx; b.vz += vz; b.t = this.g.t; return c; } return null; }
  /** Off somebody's legs. */
  body(b) { for (const p of this.g.people) if (p.near < 60 && !p.in && abs(p.x - b.x) < .35 && abs(p.z - b.z) < .35 && b.y < p.y + 1.8) { const X = b.x - p.x, Z = b.z - p.z, d = hyp(X, Z) || 1; if (d < .33) this.back(b, X / d, Z / d, .2, 'touch'); } }
  clear() { this.kick = null; }
}
