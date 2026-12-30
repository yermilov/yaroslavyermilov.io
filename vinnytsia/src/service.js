// Which trams, trolleybuses and buses are out now: the timetable (timetable.js) sends them out one by one and takes them off at the end of the line. Rules only, no picture.
// Near the player a driver drives as the street lets him (sim.js); far away the vehicle is where its time says, and one that was held up catches up little by little.
import { B, clamp } from './world.js';
import { due, minutes, next, under } from './timetable.js';
import { clock, off } from './time.js';
const { hypot: hyp, abs, max } = Math, START = 22, SEEN = 430;

export class Service {
  constructor(game) { this.g = game; this.n = 0; this.begun = new Map(); this.soon = new Map(); this.was = null; }
  /** The instant of the game in seconds. */
  get now() { return this.g.now / 1000 + this.g.t; }
  way(i) { return i < B.transit[i].back ? 0 : 1; }
  /** The metres of a line that a run goes, from where it sets out to its end. */
  span(l) { return l.len - 1 - START; }
  /** How far along its line the timetable wants it now. */
  want(t) { return START + clamp((this.now - t.t0) / t.long, 0, 1) * this.span(B.transit[t.line]); }
  /** Metres a second by the timetable. */
  pace(t) { return this.span(B.transit[t.line]) / t.long; }
  /** Called every few seconds (Game.count): whoever is due sets out. When somebody moved the clock, everything stands where the new hour has it; only what the player sits in stays. */
  tick() {
    const g = this.g, now = this.now, c = clock(now * 1000), all = !this.was || abs(now - this.was[0] - (g.t - this.was[1])) > 90; this.was = [now, g.t]; this.soon.clear();
    if (all) { this.begun.clear(); for (const t of g.trams) if (t !== g.ride) this.retire(t); else this.anchor(t); }
    for (const [key, end] of this.begun) if (now > end + 120) this.begun.delete(key);
    B.transit.forEach((l, i) => { for (const r of under(l.kind, l.ref, this.way(i), c)) {
      const key = this.key(i, c.date + r.day, r.k); if (this.begun.has(key)) continue; const long = this.long(i, c, r.day), t = this.make(i, now - r.u * long, long); if (all) { if (hyp(t.x - g.at.x, t.z - g.at.z) < SEEN) { this.apart(t); if (t.s <= START + 12 && this.crowds(t)) continue; /* no room behind it at the terminus: it sets out after the other */ } t.starts = true; }
      else { t.s = START; g.placeTram(t); if (hyp(t.x - g.at.x, t.z - g.at.z) < SEEN && (!g.room(t) || this.crowds(t))) continue; /* somebody stands there, or another line set out from there this very second: it follows as soon as there is room */ t.starts = true; }
      this.begun.set(key, now + (1 - r.u) * long); g.trams.push(t);
    } });
    // passers-by do not wait for what will not come: at once when the clock was moved, otherwise after seven minutes; the thirty have their own patience (folk.js)
    for (const p of g.people) { const s = p.wait || p.stop; if (s && !p.res && (!p.board || p.board.gone) && !p.dead && (all || p.wait && g.t - p.since > 420) && !this.comes(s.n, s.i)) { Object.assign(p, { stop: null, wait: null, final: null, board: null }); if (!(p.gate > 0)) g.inner.home(p); /* whoever is just coming out of a door walks as far as the stop and turns back there */ } }
  }
  key(i, date, k) { return `${i} ${date} ${k}`; }
  /** Seconds on the way for a run of line i that began today (`back` 0) or yesterday (-1). */
  long(i, c, back = 0) { const l = B.transit[i], d = back ? clock(c.ms - 864e5) : c; return 60 * minutes(l.kind, l.ref, this.way(i), off(d) ? 1 : 0) || this.span(l) / 4; }
  make(i, t0, long) { const g = this.g, id = this.n++, t = { kind: B.transit[i].kind, id, line: i, s: 0, t0, long, v: 0, hold: 0, door: 0, on: 6 + (id * 7.3 % 1 + id * 3 % 20) | 0, next: 0, bell: 0, shift: 0, fresh: true }; t.s = this.want(t); g.placeTram(t); return t; }
  /** Does it stand in another one? Far away they are only times and may pass through each other. */
  crowds(t, among = this.g.trams) { return among.some(o => o !== t && o.at.some(a => t.at.some(b => hyp(a.x - b.x, a.z - b.z) < 12 && abs(a.y - b.y) < 4))); }
  /** The trams whose picture may stand round `o`: all that are bodies, and of the far ones, which are only times, none that would be drawn inside another. */
  drawn(o, far) { const l = this.g.trams.filter(t => t.kind === 'tram' && !t.gone && hyp(t.x - o.x, t.z - o.z) < far), out = l.filter(t => t.live); for (const t of l) if (!t.live && !this.crowds(t, out)) out.push(t); return out; }
  /** Near the player none may begin inside another, neither when all are laid out at once nor when one comes into view (sim.js): it stands so much further back. */
  apart(t, among) { for (let k = 0; k < 12 && t.s > START + 12 && this.crowds(t, among); k++) { t.s -= 12; this.g.placeTram(t); } }
  /** From now on its time is that of the place where it is. */
  anchor(t) { t.long ||= this.long(t.line, clock(this.now * 1000)); t.t0 = this.now - (t.s - START) / this.pace(t); }
  /** Far from the player: along its line as the timetable has it. Late or early by a hundred metres it makes that up in a minute or two; by more than six hundred (the player drove it, or it stood in a jam) it stays late. */
  roll(t, dt) { t.hold = max(0, t.t0 - this.now); if (t.hold) return; /* it waits at the terminus for its minute, seen or not */ const lag = this.want(t) - t.s; if (abs(lag) > 600) this.anchor(t); t.s += clamp(this.pace(t) + (abs(lag) > 600 ? 0 : lag / 60), 0, 12) * dt; if (t.s > B.transit[t.line].len - 1.5) this.end(t); }
  /** At the end of its line. Whoever the player sees turns round when the next run of the way back is about to leave; everybody else is off the street, and that run finds a vehicle of its own. True when it goes on. */
  end(t) {
    const g = this.g, i = B.transit[t.line].back, l = B.transit[i], c = clock(this.now * 1000), n = t.live ? next(l.kind, l.ref, this.way(i), c, 1.5, k => this.begun.has(this.key(i, c.date, k))) : null; if (!n) { this.retire(t); return false; }
    g.about(t); g.placeTram(t); if (!g.room(t) || this.crowds(t)) { this.retire(t); return false; } t.long = this.long(i, c); t.t0 = this.now + n.wait * 60; t.hold = n.wait * 60; this.begun.set(this.key(i, c.date, n.k), t.t0 + t.long); return true;
  }
  /** Off the street: whoever sat in it gets out by the clock (folk.js), and nobody gets in any more. */
  retire(t) { const g = this.g; g.yield_(t); g.trams = g.trams.filter(o => o !== t); if (t.live) g.rolling = g.rolling.filter(o => o !== t); Object.assign(t, { gone: true, live: false, door: 0, body: null }); }
  /** Minutes until the timetable has line n at its stop i; null when it does not run at all. */
  due(n, i) { const l = B.transit[n], key = `${n} ${i}`; let v = this.soon.get(key); if (v === undefined) this.soon.set(key, v = due(l.kind, l.ref, this.way(n), clamp((l.stops[i].s + l.nose - START) / this.span(l), 0, 1), this.g.clock)); return v; }
  /** Does it call at that stop within so many minutes? */
  comes(n, i, within = 10) { const v = this.due(n, i); return v !== null && v <= within; }
}
