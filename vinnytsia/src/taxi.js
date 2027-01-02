// A taxi: the app in the phone calls a car, the car comes along real streets, and the player rides in it as a passenger. No picture here.
// On its way it is a car of the street traffic like any other (moveCars in sim.js), so it keeps its lane, its lights and gives way to a tram. At a kerb it is a
// parked car with a driver. What makes it a taxi is `cab`: it is never swept away with the far cars, and nobody but the player gets in.
import { B, along, clamp, floor, ht, inside, project, roadAt, touch, tramAt, way } from './world.js';
import { course, reach, side, usable } from './nav.js';
import { reachable, turns } from './law.js';
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot, DT = 1 / 60;
/** How fast a taxi gets on in the city, stops and lights included: metres a second. For the minutes in the app. */
export const PACE = 6.5;
/** How long it waits, how far one may walk away from it, and the shortest ride. */
export const PATIENCE = 300, AWAY = 600, SHORT = 120;

const good = e => e.cls !== 'service' && e.drive && !e.dirt && !e.bridge && e.len > 34 && usable(e);
/** The middle of a car that stands at the kerb: s metres along street e, for whoever drives it in the direction dir. */
const kerb = (e, s, dir) => { const q = along(e, s); if (dir < 0) q.a += Math.PI; return { ...side(q, e.w / 2 + 1.05), y: q.y, a: q.a }; };
/** May a car stop there, as far as the map knows: off the rails and the walls, not before a stop line, not in the mouth of another street. */
function able(e, s, dir) {
  const left = dir > 0 ? e.len - s : s, p = B.app.get(way(e, dir)); if (left < 13 || e.len - left < 13 || p && left < p.stop + 16) return false; const q = kerb(e, s, dir);
  if (ht(q.x, q.z) < .3 || tramAt(q.x, q.z) < 3.1 || roadAt(q.x, q.z, o => o !== e && o.cls !== 'service').gap < 1) return false;
  return [-1.9, 0, 1.9].every(t => [-.8, .8].every(o => { const w = side({ x: q.x + sin(q.a) * t, z: q.z + cos(q.a) * t, a: q.a }, o); return !inside(w.x, w.z); }));
}
/** The places nearest to a point where a taxi can stop, at most n of them, the nearest first: { e, s, dir, d }. */
export function kerbs(x, z, n = 14) {
  reach(); const near = [], out = []; for (const e of B.edges) if (good(e) && reachable(e)) { /* not inside a described crossing, where a driver does not stop */ const a = B.at[e.a], b = B.at[e.b]; near.push([Math.max(0, hyp((a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - z) - e.len / 2), e]); } near.sort((a, b) => a[0] - b[0]);
  for (const [least, e] of near) { if (out.length >= n && least > out[n - 1].d) break; const s0 = project(e, x, z).s; for (const dir of e.one ? [1] : [1, -1]) { let k = 0; for (const s of [0, 8, -8, 16, -16, 26, -26, 40, -40].map(o => clamp(s0 + o, 13, e.len - 13)).filter((s, i, l) => l.indexOf(s) === i)) { if (k > 1) break; if (!able(e, s, dir)) continue; const q = kerb(e, s, dir); out.push({ e, s, dir, d: hyp(q.x - x, q.z - z) }); k++; } } out.sort((a, b) => a.d - b.d); }
  return out.slice(0, n);
}
const metres = ({ steps, s1 }, k, s) => steps.slice(k).reduce((sum, [e, d], i, l) => sum + (i === l.length - 1 ? d > 0 ? s1 : e.len - s1 : e.len) - (i ? 0 : s), 0);
/** The way of a driver in street head.e to a kerb near a point, or null. It is worth driving on a little to stop nearer. `room` says whether a car fits there now; where it never does, the driver sees for himself. */
export function lead(g, head, to, room = () => true) {
  const l = kerbs(to.x, to.z).map(k => { const q = kerb(k.e, k.s, k.dir); return { ...k, x: q.x, z: q.z, cost: k.d * 4 }; }), free = l.filter(room); if (!l.length) return null;
  const w = course(head, free.length ? free : l, turns); if (w) w.long += head.before || 0; /* with the streets he drives in any case */ return w;
}

export class Taxi {
  /** state: null, 'seek' (no car yet), 'coming', 'waiting' at the kerb, 'riding', 'there'. */
  constructor(g) { Object.assign(this, { g, state: null, car: null, to: null, from: null, since: 0, stuck: 0, stood: 0, early: false }); }
  get aboard() { return !!this.car && this.g.ride === this.car; }
  tell(what) { this.g.say('taxi', { what }); }
  set(state) { this.state = state; this.since = this.g.t; this.stuck = this.stood = 0; }
  /** What the app says before one orders: { long: metres by street } or { no: why not }. */
  plan(to) {
    const { g } = this, p = this.aboard ? this.car : g.me; if (hyp(to.x - p.x, to.z - p.z) < SHORT) return { no: 'near' };
    const l = this.aboard && p.kind === 'traffic' ? [p] : kerbs(p.x, p.z, 12).map(a => { const q = kerb(a.e, a.s, a.dir); return { e: a.e, dir: a.dir, s: a.dir > 0 ? a.s : a.e.len - a.s, x: q.x, z: q.z, off: g.laneBeside(a.e, a.dir, q.x, q.z) }; }); for (const a of l) { const w = lead(g, g.begin(a), to); if (w) return { long: w.long }; } return { no: 'noway' }; /* from where it will set off, in the lane it will be in */
  }
  /** Is what plan() said of a place still true? `from`: where it was asked, { x, z, on }. Not when one has gone further than `far`, got in or out, or crossed the line where a ride is too short. */
  holds(said, from, to, far) { const p = this.aboard ? this.car : this.g.me; return from.on === this.aboard && hyp(p.x - from.x, p.z - from.z) <= far && hyp(to.x - p.x, to.z - p.z) < SHORT === (said.no === 'near'); }
  /** Where that is asked from now. */
  get here() { const p = this.aboard ? this.car : this.g.me; return { x: p.x, z: p.z, on: this.aboard }; }
  /** Calls a car, or tells the driver one sits with where to go. Says what is wrong, or nothing. */
  order(to) {
    const { g } = this, on = this.aboard; if (!on && this.state === 'there') this.release(); if (!on && this.state) return 'has'; if (!on && g.ride) return 'out'; if (g.me.swim) return 'wet'; const p = this.plan(to); if (p.no) return p.no;
    this.to = { x: to.x, z: to.z, name: to.name || null }; this.early = false; if (on && this.state === 'riding') this.anew(); else if (on) this.off(); else { this.from = { x: g.me.x, z: g.me.z }; this.set('seek'); } return '';
  }
  cancel() { if (['seek', 'coming', 'waiting'].includes(this.state)) this.release(); }
  /** The car goes its own way and is a taxi no more. */
  release() {
    let c = this.car; this.car = this.to = this.from = null; this.set(null); if (!c) return; if (c.kind === 'car') c = this.pull(c); if (!c) return; c.cab = false; c.pull = c.blink = 0; this.g.send(c, false);
  }
  /** From the kerb into the traffic again. */
  pull(c) {
    const { g } = this, r = roadAt(c.x, c.z, e => e.cls !== 'service' && e.drive); c.cab = c.kept = false; if (!r.e) return null; const i = g.loose.indexOf(c); if (i < 0) return null; g.loose.splice(i, 1); g.awake.delete(c);
    const dir = r.e.one || cos(along(r.e, r.s).a - c.a) > 0 ? 1 : -1, n = g.makeCar({ e: r.e, dir, s: dir > 0 ? r.s : r.e.len - r.s, type: c.type, paint: c.paint, dents: c.dents, look: c.look, tag: c.tag ?? c.id, x: c.x, z: c.z, y: c.y, a: c.a, v: 0, blink: -1 }); n.g = n.y; g.traffic.push(n); return n;
  }
  /** Sets off with the player. */
  off() { const { g } = this, c = this.pull(this.car); g.say('door', { x: g.me.x, z: g.me.z, off: true }); if (!c) return this.arrive(); c.cab = true; this.car = g.ride = c; this.set('riding'); this.steer(c); }
  /** The player has sat down in it. */
  boarded() { if (this.state === 'waiting') this.off(); }
  /** One asks the driver to stop where he can, or to drive on after all. */
  stop() { this.early = !this.early; this.tell(this.early ? 'stopping' : 'on'); this.anew(); return this.early; }
  /** The place he was driving to counts no more, from this very step on: or he parks there before he has a new way. */
  anew() { const c = this.car; this.g.forget(c); c.pull = c.blink = 0; /* or it would drive on beside the street, as near to the kerb as it had come */ this.redo = true; }
  /** Where the driver is going now. */
  get aim() { const c = this.car; return this.state !== 'riding' ? this.from : this.early ? { x: c.x + sin(c.a) * 45, z: c.z + cos(c.a) * 45 } : this.to; }
  /** Gives the driver his way, from behind the streets he is bound to. Not while he is on his way through a described crossing: there he has made up his mind. */
  steer(c) {
    const { g } = this; if (c.mv || c.was) return false; const from = g.begin(c), w = lead(g, from, this.aim, q => g.empty(q.x, q.z, c)); if (!w) return false; Object.assign(c, { way: [...from.led, ...w.steps], k: 0, end: w.s1, goal: { ...this.aim, poi: null, home: null } }); this.redo = false; return true;
  }
  /** Metres that are still to drive, by street. */
  left() { const c = this.car; if (!c?.way || c.kind !== 'traffic' || !c.way[c.k]) return null; return Math.max(0, metres({ steps: c.way, s1: c.end }, c.k, c.s)); }
  /** The line on the map: from the car to where it is going. */
  path() { const c = this.car, out = []; if (!c?.way || c.kind !== 'traffic') return out; for (let i = c.k; i < c.way.length; i++) { const [e, d] = c.way[i], a = i === c.k ? c.s : 0, b = i === c.way.length - 1 ? d > 0 ? c.end : e.len - c.end : e.len, n = Math.max(1, Math.ceil((b - a) / 12)); for (let k = 0; k <= n; k++) { const s = a + (b - a) * k / n, q = along(e, d > 0 ? s : e.len - s); out.push([q.x, q.z]); } } return out; }
  /** Looks for a car round the player that has a way here: out of sight, not too far. The first seconds only a near one will do. */
  seek() {
    const { g } = this, l = g.streets(), m = g.me; for (let i = 0; i < 6 && l.length; i++) {
      const e = l[g.rand() * l.length | 0], s = 6 + g.rand() * (e.len - 12), q0 = along(e, s), d = hyp(q0.x - m.x, q0.z - m.z), dir = e.one || g.rand() < .5 ? 1 : -1; if (!good(e) || d < 130 || d > 360 || B.app.has(way(e, dir)) || B.signal.get(e.a)?.rec || B.signal.get(e.b)?.rec || g.late(e, dir, dir > 0 ? e.len - s : s)) continue;
      const c = { e, dir, s: dir > 0 ? s : e.len - s, r: g.rand() }; c.off = g.offset(e, c.r, dir); const q = g.lane(c, c.s); if ([...g.bodies(q.x, q.z, 13)].length) continue; const w = lead(g, g.begin({ ...c, x: q.x, z: q.z }), this.from, q => g.empty(q.x, q.z)); if (!w || w.long > (g.t - this.since < 2 ? 700 : 2500)) continue;
      const n = g.makeCar({ ...c, type: g.rand() * 3 | 0, paint: 9, x: q.x, z: q.z, a: q.a, y: floor(q.x, q.z, q.y + 1), cab: true, way: w.steps, k: 0, end: w.s1, goal: { ...this.from, poi: null, home: null } }); n.g = n.y; g.traffic.push(n); this.car = n; this.set('coming'); this.tell('coming'); return true;
    }
    return false;
  }
  /** park() of the rules has brought it to the kerb, and it is the standing car k now. */
  /** The one that was coming can go no further: it stays there as any car does, and another is looked for. */
  leaves(c) { c.cab = false; if (this.car === c) { this.car = null; this.set('seek'); } }
  parked(k) { const { g } = this, on = this.aboard; k.cab = k.kept = true; k.blink = 0; this.car = k; if (on) g.ride = k; this.set(on ? 'there' : 'waiting'); this.tell(on ? this.early ? 'stopped' : 'there' : 'here'); }
  /** Puts it on along its way, at the next free piece of street: the way out of every jam. False when there is none before the end. */
  hop(c = this.car) {
    const { g } = this, l = c.way || []; for (let i = c.k; i < l.length; i++) { const [e, dir] = l[i], end = i === l.length - 1 ? (dir > 0 ? c.end : e.len - c.end) - 28 : e.len - 18, p = B.app.get(way(e, dir)); if (e.cls === 'service' || i > c.k && B.signal.get(dir > 0 ? e.a : e.b)?.rec && e.len < 40) continue;
      for (let s = i === c.k ? c.s + 12 : 8; s < end - (p ? p.stop + 22 : 0); s += 6) { if (g.late(e, dir, e.len - s)) break; const o = g.offset(e, c.r, dir), q = g.lane({ e, dir, off: o }, s); if ([...g.bodies(q.x, q.z, 10)].some(b => b !== c) || touch(q.x, q.z, 1.2, q.y).length) continue;
        const past = [...c.past || [], ...l.slice(c.k, i).map(p => way(...p))].slice(-3); g.afresh(c, way(e, dir)); Object.assign(c, { x: q.x, z: q.z, a: q.a, y: floor(q.x, q.z, q.y + 1), e, dir, s, off: o, k: i, past }); c.g = c.y; this.stuck = this.stood = 0; return true; } }
    return false;
  }
  /** Straight to the end of the ride. The squares there have to be loaded, as the page does it. */
  arrive() {
    const { g } = this, c = this.car, to = this.aim, l = kerbs(to.x, to.z, 40), free = l.find(k => { const q = kerb(k.e, k.s, k.dir); return g.empty(q.x, q.z, c); }) || l[0], q = free ? kerb(free.e, free.s, free.dir) : g.onRoad(to.x, to.z);
    const i = g.traffic.indexOf(c); if (i >= 0) g.traffic.splice(i, 1); const j = g.loose.indexOf(c); if (j >= 0) g.loose.splice(j, 1); g.yield_(c);
    const k = g.newCar({ type: c.type, paint: c.paint, dents: c.dents, look: c.look, tag: c.tag ?? c.id, x: q.x, z: q.z, a: q.a, y: q.y }); g.loose.push(k); g.ride = this.car = k; Object.assign(g.me, { x: k.x, z: k.z, y: k.y, a: k.a }); this.early = false; this.parked(k);
  }
  tick() {
    const { g } = this, s = this.state, m = g.me; if (!s) return; if (s === 'seek') { if (!this.seek() && g.t - this.since > 6) { this.release(); this.tell('none'); } return; }
    const c = this.car, there = g.traffic.includes(c) || g.loose.includes(c); if ((s === 'riding' || s === 'there') && g.ride !== c) { if (s === 'riding' || g.t - this.since > 4) this.release(); else if (!there) this.release(); return; } if (s === 'there') { this.since = g.t; return; }
    if (s !== 'riding') { if (!there) { this.car = null; this.set('seek'); return; } if (hyp(m.x - this.from.x, m.z - this.from.z) > AWAY) { this.release(); this.tell('away'); return; } if (s === 'waiting') { if (g.t - this.since > PATIENCE) { this.release(); this.tell('left'); } return; } }
    if (!there) return this.arrive(); /* lost with the player in it: whatever took it away, the ride ends where it was going */ if (c.hit !== undefined) return; if (c.way && c.way[c.k]?.[0] !== c.e) c.way = c.goal = null;
    if ((!c.way || !c.goal || this.redo) && g.t > (this.next || 0)) { this.next = g.t + .5; this.steer(c); }
    if (s === 'coming' && this.stuck > 1.5 && hyp(c.x - m.x, c.z - m.z) < 22) { g.traffic.splice(g.traffic.indexOf(c), 1); g.settle(c); return; } // the player stands in its way to the kerb, or as good as: it waits where it is
    // it stands and neither a light nor a queue before one is the reason; or it stands for minutes, whatever the reason
    this.stuck = c.v < .4 && !c.red && !c.q ? this.stuck + DT : Math.max(0, this.stuck - DT); this.stood = c.v < .4 ? this.stood + DT : Math.max(0, this.stood - DT * 4);
    if (c.lost || c.jam > 12 || this.stuck > 45 || /* a trolleybus at its stop takes half a minute */ this.stood > 110 && (c.way || !c.mv) /* on his way through a described crossing he may have none yet */) { this.stuck = this.stood = 0; if (c.way && this.hop(c)) this.hops = (this.hops || 0) + 1; else if (s === 'riding' && !this.aboard) this.release(); else if (s === 'riding') this.arrive(); else { g.yield_(c); g.traffic.splice(g.traffic.indexOf(c), 1); this.car = null; this.set('seek'); } }
  }
}
