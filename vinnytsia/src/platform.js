// Life on the platforms: who waits for the train, who gets in and who gets out. They come and go by the door of the station and by the stairs of the underpass.
import { B, clamp, finished, onQuay } from './world.js';
import { around, person } from './life.js';
import { station } from './sights.js';
import { calls, doorsOf } from './trains.js';
const { hypot: hyp, round } = Math, NEAR = 250;

/** How near two straight pieces of a way come to each other. */
const apart = (a, b, c, d) => { const far = (p, q, r) => { const X = r[0] - q[0], Z = r[1] - q[1], t = clamp(((p[0] - q[0]) * X + (p[1] - q[1]) * Z) / (X * X + Z * Z || 1), 0, 1); return hyp(p[0] - q[0] - X * t, p[1] - q[1] - Z * t); }, side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0 ? 0 : Math.min(far(a, c, d), far(b, c, d), far(c, a, b), far(d, a, b)); };

export class Platform {
  constructor(game) { this.g = game; this.next = 0; this.count = 0; this.full = false; this.off = new Map(); this.plan = station(B); this.lamps = (B.trains?.quay || []).map(q => q[2]); }
  /** The platform of every train of the timetable: nobody waits where none calls. */
  get used() { return this.used_ ||= calls().map(t => { const n = {}; for (const d of doorsOf(t)) { const k = this.on(d.x, d.z); if (k >= 0) n[k] = (n[k] || 0) + 1; } return +Object.keys(n).sort((a, b) => n[b] - n[a])[0]; }).filter(k => k >= 0); }
  /** The platform a point is on: its number, or -1. */
  on(x, z) { let best = -1, least = 20; this.lamps.forEach((l, k) => l.forEach(([X, Z]) => { const d = hyp(X - x, Z - z); if (d < least) { least = d; best = k; } })); return best; }
  /** From one point of a platform to another, along its middle but beside the lamps. */
  path(k, a, b) {
    const l = this.lamps[k], near = p => l.reduce((n, q, i) => hyp(q[0] - p.x, q[1] - p.z) < hyp(l[n][0] - p.x, l[n][1] - p.z) ? i : n, 0), i = near(a), j = near(b), d = i < j ? 1 : -1, way = [[a.x, a.z]], X = b.x - a.x, Z = b.z - a.z, L = X * X + Z * Z || 1;
    for (let n = i; n !== j + d; n += d) { const [x, z, h] = l[n], t = ((x - a.x) * X + (z - a.z) * Z) / L, o = (this.g.rand() < .5 ? -1 : 1) * (.7 + this.g.rand() * .5), p = [x - Math.cos(h) * o, z + Math.sin(h) * o]; if (t > .02 && t < .98 && onQuay(...p)) way.push(p); } way.push([b.x, b.z]); return way;
  }
  /** Does the straight way from one point to the other keep clear of the walls round the stairs? */
  free(a, b, r = .45) { return !this.plan.walls.some(([p, q]) => apart([a.x, a.z], [b.x, b.z], p, q) < r); }
  /** A place to stand and wait: away from the edge, from posts and from others. */
  spot(k) {
    const g = this.g, l = this.lamps[k].filter(q => hyp(q[0] - this.plan.x, q[1] - this.plan.z) < 150); if (!l.length) return null;
    for (let n = 0; n < 12; n++) { const [x, z, h] = l[g.rand() * l.length | 0], f = (g.rand() - .5) * 24, o = (g.rand() - .5) * 5, X = x + Math.sin(h) * f - Math.cos(h) * o, Z = z + Math.cos(h) * f + Math.sin(h) * o; if (![[.8, 0], [-.8, 0], [0, .8], [0, -.8]].every(([a, b]) => onQuay(X + a, Z + b)) || !g.empty(X, Z) || g.people.some(p => hyp(p.x - X, p.z - Z) < .9) || this.plan.walls.some(([a, b]) => hyp((a[0] + b[0]) / 2 - X, (a[1] + b[1]) / 2 - Z) < 2)) continue; return { x: X, z: Z }; } return null;
  }
  who() { const l = this.homes ||= around('homes', this.plan.x, this.plan.z, 1400), h = l[this.g.rand() * l.length | 0]; return h ? person(h.n, this.g.rand() * 8 | 0) : null; }

  tick() {
    const { g } = this; if (!this.plan || g.t < this.next) return; this.next = g.t + .5; const m = g.at, here = hyp(m.x - this.plan.x, m.z - this.plan.z) < NEAR; this.count = 0; if (!here) { this.full = false; this.off.clear(); return; }
    const wait = g.people.filter(p => p.rail && !p.dead), want = g.maxPeople && round(16 * clamp(g.busy.people, .15, 1)); this.count = wait.length;
    for (let n = this.full ? 1 : want; n > 0 && wait.length < want; n--) { // at first they stand there already, later they come one by one
      const k = this.used[g.rand() * this.used.length | 0], s = this.spot(k), p = this.who(); if (!s || !p || !finished(s.x, s.z, 6)) continue; const from = this.full ? this.plan.ways.find(w => w.quay === k) : s, way = this.full ? this.path(k, from, s) : [[s.x, s.z]], o = g.addPerson(p, 'trip', from, s, way, { rail: { k, a: 0 } }); if (this.full) this.enter(o, from); wait.push(o); } this.full = true;
    for (const t of g.trains) if (t.stands !== undefined && t.kind !== 'goods') { const o = this.off.get(t.id) || this.off.set(t.id, { doors: doorsOf(t).map(d => ({ ...d, k: this.on(d.x, d.z) })), left: g.maxPeople && round((t.kind === 'local' ? 14 : 8) * clamp(g.busy.people, .15, 1)) }).get(t.id); if (!o.doors.length || t.left < 6) continue;
      for (const p of wait) if (!p.rail.door && !p.talk && !p.fall) { const l = o.doors.filter(d => d.k === p.rail.k && this.free(p, d)); if (!l.length) continue; const d = l.reduce((a, b) => hyp(a.x - p.x, a.z - p.z) < hyp(b.x - p.x, b.z - p.z) ? a : b), far = hyp(d.x - p.x, d.z - p.z); if (t.stands > 2 && far / p.pace + 3 < t.left && g.rand() < .3) p.rail.door = { x: d.x, z: d.z, t: t.id }; }
      if (o.left > 0 && t.stands > 2 && t.left > 12) { const l = o.doors.filter(d => hyp(d.x - this.plan.x, d.z - this.plan.z) < 120), d = l[g.rand() * l.length | 0], p = this.who(), to = d && this.plan.ways.find(w => w.quay === d.k); o.left--; if (d && p && to && !g.people.some(q => hyp(q.x - d.x, q.z - d.z) < .7)) { const n = g.addPerson(p, 'home', { x: d.x, z: d.z, train: t.kind }, to, this.path(d.k, d, to)); n.y = d.y; } } }
    for (const id of this.off.keys()) if (!g.trains.some(t => t.id === id)) this.off.delete(id);
  }
  /** Out of a door or up the stairs. */
  enter(p, w) { p.gate = 1; p.x -= w.nx * 1.3; p.z -= w.nz * 1.3; p.a = Math.atan2(w.nx, w.nz); }
  /** What somebody who waits does now: [where to, how fast], null while they stand, or 'in' once they are in the train. */
  step(p) {
    const r = p.rail; if (r.door) { const t = this.g.trains.find(t => t.id === r.door.t); if (!t || t.stands === undefined || t.left < 1.5) { r.door = null; return null; } if (hyp(r.door.x - p.x, r.door.z - p.z) < .5) return 'in'; return [[r.door.x, r.door.z], p.pace * 1.3]; }
    if (p.k < p.way.length) { const q = p.way[p.k]; if (hyp(q[0] - p.x, q[1] - p.z) < .6) p.k++; return [q, p.pace]; } return null;
  }
}
