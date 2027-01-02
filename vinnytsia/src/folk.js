// The people of residents.js, alive: who is where, what the day asks of each, how they get there, what they remember and what they say of it. Rules only: no picture, no model, and never the dice of the game.
// Far from the player somebody is a place and a time. Within NEAR metres they are a body that sim.js moves like any passer-by, and this file only tells it where to go; nobody appears closer than CLOSE metres.
// The trams are those of sim.js everywhere: far from the player they run by their timetable, and she gets into the one that really comes to her stop.
// One person is always exactly one of: `in` a place, on a `walk`, at a stop (`wait`), in a `tram`, in a `car`. The seams where a passer-by used to be lost are told here by sim.js and guests.js:
// boarded and halt (tram), drove, parked and nocar (car), inside, onward and the counter (shops). Whoever dies as a body lives on as a time (gone).
import { B, along, clamp, inside, rnd, roadAt, tramAt } from './world.js';
import { reachable } from './law.js';
import { door, find, footway, side } from './nav.js';
import { atHour, clock, feast } from './time.js';
import { isOpen } from './hours.js';
import { stand } from './life.js';
import { RESIDENTS, SPOTS } from './residents.js';
import { shopOf } from './rooms.js';
const { hypot: hyp, sin, cos, round, max, min } = Math, MIN = 6e4, DAY = 864e5, NEAR = 215, CLOSE = 45, OUT = 262, ID = 9e6, QUIET = ['residential', 'unclassified', 'living_street', 'service'];
const far = (a, b) => hyp(a.x - b.x, a.z - b.z), hm = h => { const m = round(h * 60); return `${m / 60 | 0}:${String(m % 60).padStart(2, '0')}`; }, cap = s => s[0].toUpperCase() + s.slice(1), q = s => `«${s.replace(/["“”«»]([^"“”«»]*)["“”«»]/g, '„$1“')}»`;
/** No lessons: the winter and the summer holidays of schools. */
export const BREAK = c => c.month === 11 && c.of >= 24 || c.month === 0 && c.of <= 10 || c.month > 4 && c.month < 8;
const ERRAND = ['food', 'cafe', 'pharmacy', 'bank', 'post', 'church', 'sport', 'culture', 'care', 'market', 'books'], OWN = ['work', 'school', 'visit'];

/** The house of [OpenStreetMap way, x, z]: by the number of the way and the place, wherever a bake has put it in its list. When the way is gone from the map, the house that stands there now. */
export function houseOf([way, x, z]) { let best = null; for (const h of B.homes) if (h.id === way % 9973) { const d = hyp(h.x - x, h.z - z); if (d < 60 && (!best || d < best.d)) best = { d, h }; } if (!best) for (const h of B.homes) { const d = hyp(h.x - x, h.z - z); if (!best || d < best.d) best = { d, h }; } return best ? best.h : null; }
/** One of the four shops by its kind (a real place of the map, see rooms.js), or the named place of a kind that lies nearest to a point. */
export function placeOf(ref) { if (typeof ref === 'string') return shopOf(ref); const [kind, x, z] = ref; let best = null; for (const p of B.poi) if (p.kind === kind && !p.shop && p.name?.[0]) { const d = hyp(p.x - x, p.z - z); if (!best || d < best.d) best = { d, p }; } return best ? best.p : null; }

/** One resident: the record, the person the game knows (`p`), and where they are now. */
class One {
  constructor(folk, r) { Object.assign(this, { f: folk, r, id: r.id }); this.clear(); }
  /** As at the beginning of a game: nothing of any hour is left in her. Who she is and where she lives stay. */
  clear() { Object.assign(this, { where: 'in', as: 'home', place: null, b: null, t: null, c: null, o: null, leg: null, trip: null, moves: [], k: 0, date: -1, mem: [], done: [], last: null, since: 0, car: null, lot: null, stolen: false, next: 0, aimless: 0 }); }
  get g() { return this.f.g; }
  get now() { return this.f.now; }
  // --- what sim.js and guests.js ask and tell
  /** Is this the tram she waits for? */
  takes(t) { return !!this.trip?.ride?.opts.some(o => o.n === t.line); }
  /** She got into a tram at its door. */
  boarded(t, p) { const T = this.trip; T.waited = max(0, this.g.t - (p.since ?? this.g.t)); T.ref = B.transit[t.line].ref; T.kind = t.kind; T.rode = this.now; Object.assign(this, { b: null, where: 'tram', t, o: T.ride.opts.find(o => o.n === t.line) || T.ride.opts[0], leg: null }); }
  /** She drives off in her car: sim.js has made a car of the traffic of it, and she is in it until she leaves it. */
  drove(c) { const T = this.trip; c.who = this; Object.assign(this, { b: null, where: 'car', c, leg: null, car: null, lot: null, aimless: 0 }); T.by = 'car'; T.drove = this.now; this.g.aim(c, T.to, this.f.street(T.to)); }
  /** The car she came for is gone or was moved, and she walks: the same body goes on. */
  nocar(p) { const T = this.trip; T.by = 'foot'; T.nocar = true; Object.assign(this, { car: null, lot: null, stolen: true }); this.note('nocar'); if (!this.f.walk(this, { x: p.x, z: p.z }, 'arrive', false, {}, p)) { p.dead = true; this.b = null; } }
  /** Her car stands at the kerb (`k`): she gets out and walks to the door. */
  parked(k, out) { Object.assign(this, { c: null, car: k, lot: { x: k.x, z: k.z } }); k.kept = true; this.f.walk(this, { ...out, by: 'car' }, 'arrive', false); }
  /** After a crash she stands beside the car for a while. */
  crashed(p) { this.b = p; this.note('crash'); }
  /** May she go in though the door is shut to guests? Whoever works or learns there, or is expected. */
  key() { return OWN.includes(this.trip?.why); }
  /** Does she come to stand behind this counter? */
  shift(R) { return this.trip?.why === 'work' && this.trip.to.poi === R.poi; }
  /** She is through the door of a shop one can walk into, and her body stays. */
  inside() { this.f.arrive(this, true); }
  /** Out of a shop, or sent away from a shut door: where now? True when she has a way. */
  onward(p) { return this.f.onward(this, p); }
  /** At the end of a way that ends at no door: there a walk turns back. */
  reached(p) { if (this.where === 'walk' && this.leg?.then === 'arrive') this.f.arrive(this, true); return this.f.onward(this, p); }
  /** She walks and gets no nearer: another way round from where she stands; the third time the clock takes her on. */
  stuck(p) { const way = (p.tries = (p.tries || 0) + 1) < 3 && this.leg && footway(p, p.to); if (way && way.length > 1) Object.assign(p, { way, k: 1, mark: -1, idle: 0, stuck: 0 }); else p.dead = true; }
  /** Something happened to her that she will remember. */
  note(kind, more = {}) { const l = this.mem.at(-1); if (l && l.kind === kind && this.now - l.t < 5000) return; this.mem.push({ kind, t: this.now, ...more }); if (this.trip) (this.trip.notes ||= []).push(kind); if (this.mem.length > 24) this.mem.shift(); }
  /** What the player did to her in the last three hours, the newest first. */
  sore() { return this.mem.findLast(m => (m.kind === 'pushed' || m.kind === 'knocked' && m.me || m.kind === 'hey') && this.now - m.t < 3 * 36e5) || null; }
  tell(k, talk) { return TOLD[k] ? TOLD[k](this, talk) : null; }
}

export class Folk {
  constructor(game) {
    this.g = game; this.places = new Map(); this.rides = new Map(); this.n = 0; this.list = RESIDENTS.map(r => new One(this, r)); this.by = new Map(this.list.map(S => [S.id, S]));
    for (const S of this.list) { const h = houseOf(S.r.home); S.home = this.keep('home' + h.n, () => ({ ...door(h), home: h, key: 'home' })); }
    for (const S of this.list) { const r = S.r, w = r.work?.[0] && this.spot(S, r.work[0].at); S.p = { id: ID + r.id, n: S.home.home.n, home: S.home.home, woman: !!r.woman, age: r.age, name: r.name, job: r.job, mood: r.mood, pace: r.pace, at: w?.poi || null }; }
    for (const S of this.list) this.settle(S); this.was = this.now;
  }
  get now() { return this.g.now + this.g.t * 1000; }
  /** How many of them are bodies in the street now: the crowd of passers-by is not made smaller by them. (Those in a shop are counted with its guests.) */
  get out() { let n = 0; for (const S of this.list) if (S.b && !S.b.in) n++; return n; }
  /** How many of them sit in this tram: they get out at their own stops, and nobody else gets out in their place. */
  aboard(t) { let n = 0; for (const S of this.list) if (S.t === t) n++; return n; }
  keep(key, make) { let v = this.places.get(key); if (v === undefined) this.places.set(key, v = make()); return v; }
  /** A place a record names: the home of another resident (a number), a shop or a kind of place (a key of SPOTS). Null when the map has none. */
  spot(S, ref) { if (typeof ref === 'number') return this.by.get(ref)?.home || null; return this.keep(ref, () => { const p = SPOTS[ref] && placeOf(SPOTS[ref]); return p ? { x: p.x, z: p.z, poi: p, ...(p.shop && { nx: p.nx, nz: p.nz }), key: ref } : null; }); }
  /** Where a walk or the dog turns back: before the house of another resident, and not through its door. */
  turn(id) { const h = this.by.get(id)?.home; return h ? this.keep('turn' + id, () => ({ x: h.x, z: h.z, bare: true, key: 'turn' })) : null; }
  study(ref) { return Array.isArray(SPOTS[ref]) && SPOTS[ref][0] === 'study'; }
  /** Does she learn at this place of her record, or work there? A teacher works at her school. The day and what she says of her job both ask here. */
  learns(r, w) { return this.study(w.at) && r.job !== 'teacher'; }

  // --- the day
  /** What somebody means to do on the day of an instant: visits in the order of the clock, each { to, from, until, why, by, flags }. Hours of the town's clock; the same person leaves a few minutes earlier or later from day to day. */
  visits(S, ms) {
    const c = clock(ms), r = S.r, jit = k => (rnd(r.id * 7.31 + c.date * .137 + k * 1.9) - .5) * .2, vs = [], day = String(c.day);
    (r.work || []).forEach((w, k) => { const to = this.spot(S, w.at); if (!to || !w.days.includes(day) || feast(c) || this.study(w.at) && BREAK(c)) return; vs.push({ to, from: w.from + jit(k), until: w.to + jit(k + 9), why: this.learns(r, w) ? 'school' : 'work', by: w.by || 'foot', flags: '', shift: w }); });
    (r.habits || []).forEach(([why, ref, days, hour, stay, flags = ''], k) => { const to = stay ? this.spot(S, ref) : this.turn(ref); if (!to || !days.includes(day)) return; const from = hour + jit(k + 20), v = { to, from, until: from + stay, why, by: 'foot', flags }; if (!vs.some(o => v.from < o.until + .1 && o.from < v.until + .1)) vs.push(v); });
    return vs.sort((a, b) => a.from - b.from);
  }
  /** The same as moves: when to leave for where. Between two visits that lie more than three quarters of an hour apart one goes home. */
  plan(S, ms) {
    const at = h => atHour(ms, h), vs = this.visits(S, ms), moves = []; let prev = null;
    for (const v of vs) {
      const direct = prev && v.from - prev.until < .75; if (prev && !direct) moves.push({ t: at(prev.until), to: S.home, why: 'home', by: prev.by, plan: at(prev.until) + this.est(S, prev.to, S.home, prev.by) });
      const from = direct ? prev.to : S.home; moves.push({ t: max(at(v.from) - this.est(S, from, v.to, v.by), prev ? at(prev.until) + (direct ? 0 : MIN) : -1e18), to: v.to, why: v.why, by: v.by, plan: at(v.from), v }); prev = v;
    }
    if (prev) moves.push({ t: at(prev.until), to: S.home, why: 'home', by: prev.by, plan: at(prev.until) + this.est(S, prev.to, S.home, prev.by) });
    S.moves = moves; S.k = 0; S.date = clock(ms).date; S.done = [];
  }
  /** Does somebody set out for this at all? Not for a walk in the rain, nor to a door that will be shut. */
  fits(S, mv) { const v = mv.v, w = this.g.sky; if (!v) return true; if (v.flags.includes('d') && (w.rain > .3 || w.snow > .5) || v.flags.includes('w') && w.temp < -8) return false; return !(ERRAND.includes(v.why) && v.to.poi && !isOpen(v.to.poi, clock(mv.plan))); }
  /** How somebody goes: whoever has a car takes it for anything far, when it stands where they are (`lot`; not given: the day is only being planned). Without it, by tram. */
  mode(S, a, b, by, lot) { return S.r.car && far(a, b) > 700 && (lot === undefined || lot && far(lot, a) < 150) ? 'car' : by === 'car' ? 'tram' : by; }
  /** How long a way takes, in ms: on foot by one's own pace, by tram with the wait, by car with the parking. */
  est(S, a, b, by, lot) { const d = far(a, b), m = this.mode(S, a, b, by, lot); return 1000 * (m === 'car' ? 90 + d * 1.5 / 9 : m === 'tram' && this.ride(a, b) ? 420 + d * 1.3 / (this.g.service ? 4 : 6) /* by the real timetable a tram makes some 14 km/h with its stops */ : 20 + d * 1.3 / S.r.pace); }
  /** By which tram from one place to another: the lines that call near both, in that order, and the stop to wait at. Null when walking is as good. */
  ride(a, b) {
    const key = `${round(a.x)},${round(a.z)},${round(b.x)},${round(b.z)}`; if (this.rides.has(key)) return this.rides.get(key); const all = [];
    B.transit.forEach((l, n) => { if (l.kind !== 'tram') return; let mine = null; l.stops.forEach((s, i) => { if (i > l.stops.length - 2) return; const da = hyp(s.x - a.x, s.z - a.z); if (da > 450) return; for (let j = i + 1; j < l.stops.length; j++) { const e = l.stops[j], cost = da + hyp(e.x - b.x, e.z - b.z); if (cost - da < 450 && (!mine || cost < mine.cost)) mine = { n, i, j, cost, s, e }; } }); if (mine) all.push(mine); });
    all.sort((p, q) => p.cost - q.cost); let r = null; const o = all[0];
    if (o && hyp(o.e.x - o.s.x, o.e.z - o.s.z) > 300 && o.cost < far(a, b) * .9) { const spot = stand(B.transit[o.n], o.i, along, inside); r = { opts: all.filter(p => p.cost < o.cost + 40 && far(stand(B.transit[p.n], p.i, along, inside), spot) < 30).map(({ n, i, j }) => ({ n, i, j })), A: { n: o.n, i: o.i, d: 0, s: o.s, spot } }; }
    this.rides.set(key, r); return r;
  }
  /** Where everybody is when the game begins, from the clock alone: the day is gone through up to this instant. Whoever is on the way then walks. */
  settle(S) {
    const now = this.now; this.plan(S, now); Object.assign(S, { place: S.home, where: 'in', as: 'home', since: now - 36e5 }); let lot = S.r.car ? S.home : null;
    for (; S.k < S.moves.length; S.k++) {
      const mv = S.moves[S.k]; if (mv.t > now) break; if (mv.to === S.place || !this.fits(S, mv)) continue; const by = this.mode(S, S.place, mv.to, mv.by, lot), car = by === 'car', dur = this.est(S, S.place, mv.to, car ? 'car' : 'foot', lot);
      if (now < mv.t + dur) { S.trip = { mv, to: mv.to, from: S.place, why: mv.why, by: car ? 'car' : 'foot', plan: mv.plan, t0: mv.t }; if (car) Object.assign(S, { where: 'car', c: null, t1: mv.t + dur }); else Object.assign(S, { where: 'walk', leg: { from: S.place, to: mv.to.bare ? { x: mv.to.x, z: mv.to.z } : { ...mv.to }, then: 'arrive', t0: mv.t, t1: mv.t + dur } }); S.k++; lot = car ? null : lot; break; }
      S.last = { by: by === 'tram' && !this.ride(S.place, mv.to) ? 'foot' : by, at: mv.t + dur, to: mv.to, from: S.place, why: mv.why, notes: [], late: 0, took: dur / MIN, clock: true }; /* how she came here is known from the clock, what happened on the way is not: she tells no more than that */
      if (car) lot = mv.to; Object.assign(S, { place: mv.to, as: mv.why, since: mv.t + dur }); if (mv.v) S.done.push({ to: mv.to, why: mv.why, at: mv.t + dur });
    }
    S.lot = lot;
  }

  // --- every step of the game
  /** The clock was moved (the player chose another hour on the page): everybody is where that hour has them, and nothing of the other hour is left in the street or in the memory. */
  reset() {
    const g = this.g, ours = c => c.tag > ID && c.tag <= ID + this.list.length; if (g.ride && ours(g.ride)) { delete g.ride.tag; g.ride.kept = false; } /* a car of theirs that the player sits in is nobody's from now on: its owner begins the new hour with his own, and there are never two with one plate */
    for (const S of this.list) { if (S.b) S.b.dead = true; if (S.c) S.c.who = null; if (S.t) S.t.on = max(0, S.t.on - 1); g.known.delete(S.p.id); }
    g.people = g.people.filter(p => !p.res); for (const c of g.traffic) if (ours(c)) { c.dead = true; g.yield_(c); } g.traffic = g.traffic.filter(c => !c.dead); for (let i = g.loose.length - 1; i >= 0; i--) if (ours(g.loose[i])) { g.awake.delete(g.loose[i]); g.loose.splice(i, 1); } /* at once, before the game moves anybody, and by what they are and not by who still knows of them: every body of the thirty and every car with one of their plates, also one the player took and left somewhere. A car is retired as sim.js retires one: it is dead, and the crossing it held is given up at once (to sim.js a crossing that a dead car holds is free anyhow, but nothing of the other hour is to be left, and no tram has to come by first to take it over) */
    g.inner.again(); for (const S of this.list) { S.clear(); this.settle(S); }
  }
  tick() {
    const g = this.g, now = this.now, m = g.at; if (Math.abs(now - this.was - 1000 / 60) > 9e4) this.reset(); this.was = now; if (++this.n % 90 === 0) this.cars();
    for (const S of this.list) {
      const b = S.b; if (b) { if (b.dead) this.gone(S, b); else if (S.where !== 'in') { if (b.wait && S.where === 'walk') { S.where = 'wait'; S.since = now; } else if (S.where === 'wait' && !b.board && now - S.since > 25 * MIN) this.afoot(S, b); continue; } }
      if (S.where === 'in') {
        if (S.date !== g.clock.date && S.k >= S.moves.length) this.plan(S, now); const mv = S.moves[S.k]; if (!mv || now < mv.t) continue;
        if (S.b) { const b = S.b; if (b.in && !(b.staff && g.hall === b.staff)) g.inner.dismiss(b); continue; } /* a body in a shop walks out by the door, and is told where to go once it stands in the street. Whoever serves does not walk off while the player stands in the shop: she stays until the next one comes to the counter, or until the player is gone */
        S.k++; if (mv.to !== S.place && this.fits(S, mv)) this.depart(S, mv);
      } else if (S.where === 'walk') {
        const l = S.leg; if (now >= l.t1) { if (l.then === 'wait') { S.where = 'wait'; S.since = now; } else this.arrive(S); continue; }
        if (now > S.next) { S.next = now + 2500; const d = far(this.at(S), m); if (d < NEAR && d > CLOSE && !this.walk(S, null, l.then, false)) S.next = now + 15000; }
      } else if (S.where === 'wait') {
        const R = S.trip.ride, st = R.A; if (now - S.since > 25 * MIN) { this.afoot(S, null); continue; }
        for (const t of g.trams) { const o = R.opts.find(o => o.n === t.line); if (o && Math.abs(t.s - B.transit[t.line].stops[o.i].s - B.transit[t.line].nose) < 10 && (!t.live || t.door > .5)) { t.on++; S.boarded(t, { since: g.t - (now - S.since) / 1000 }); break; } }
        if (S.where === 'wait' && now > S.next) { S.next = now + 2500; const d = far(st.spot, m); if (d < NEAR && d > CLOSE) this.stand(S); }
      } else if (S.where === 'tram') {
        const t = S.t, l = B.transit[t.line]; if (t.gone || t.line !== S.o.n) this.off(S, t, null); /* it turned round with her in it: out at the end of the line */ else if (!t.live && t.s > l.stops[S.o.j].s + l.nose - 3) this.off(S, t, l.stops[S.o.j]);
        else if (t.live && t.s > l.stops[S.o.j].s + l.nose + 45) { S.note('missed'); if (S.o.j < l.stops.length - 1) S.o = { ...S.o, j: S.o.j + 1 }; else this.off(S, t, null); } /* the doors never opened at her stop: the next one */
      } else if (S.where === 'car') {
        const c = S.c; if (!c) { if (now >= S.t1) this.kerb(S); continue; } if (c.dead) { this.lostCar(c); continue; } if (c.goal || c.hit !== undefined) { S.aimless = 0; continue; }
        if (++S.aimless % 150 === 0 && !g.aim(c, S.trip.to, this.street(S.trip.to)) && S.aimless >= 3000 && far(c, m) > 340) this.lostCar(c); /* the car stood the wrong way round, or lost its way at a crossing: from the next street she looks for it again, and far from all eyes the clock drives on */
      }
    }
  }
  /** Where somebody who walks unseen is by now: so far along the straight line as the time says. */
  at(S) { const l = S.leg, k = min(1, max(0, (this.now - l.t0) / max(1, l.t1 - l.t0))); return { x: l.from.x + (l.to.x - l.from.x) * k, z: l.from.z + (l.to.z - l.from.z) * k, k }; }
  /** A spot to step out of: a door has its side, a place of the map gets the side of its street. */
  step(p) { if (p.nx !== undefined && (p.nx || p.nz) || p.bare) return p; if (!p.out) { const r = roadAt(p.x, p.z), o = r.e && along(r.e, r.s), d = o ? hyp(o.x - p.x, o.z - p.z) : 0; p.out = d > .5 ? { nx: (o.x - p.x) / d, nz: (o.z - p.z) / d } : { nx: 0, nz: 0 }; } return { ...p, ...p.out }; }

  /** Out of the place she is in, for the next thing of her day. */
  depart(S, mv) { const from = S.place; S.trip = { mv, to: mv.to, from, why: mv.why, by: this.mode(S, from, mv.to, mv.by, S.stolen ? null : S.lot), plan: mv.plan, t0: this.now }; this.start(S, this.step(from), far(from, this.g.at) < NEAR); }
  /** The first stage of a way from a point: to the car, to the stop, or all the way on foot. `seen`: as a body; `body`: somebody who stands in the street already. False when she has no way there as a body, and goes on as a time. */
  start(S, from, seen, body = null) {
    const T = S.trip, g = this.g, c = S.car;
    if (T.by === 'car') { if (!seen && !body) { S.leg = { to: { x: from.x, z: from.z } }; this.away(S); return true; } if (c && c !== g.ride && g.loose.includes(c) && this.walk(S, from, 'drive', !body, { car: c }, body)) return true; T.by = 'tram'; } /* seen, and her car is not there to be seen: today without it */
    if (T.by === 'tram' && (!(T.ride = this.ride(from, T.to)) || g.service && !T.ride.opts.some(o => g.service.comes(o.n, o.i, 25)))) { T.by = 'foot'; T.ride = null; } // no line there, or none before the first tram and after the last
    if (this.walk(S, from, T.by === 'tram' ? 'wait' : 'arrive', !body, {}, body, seen)) return true; if (body) body.dead = true; S.b = null; return false;
  }
  /** A stage on foot. With `from` it begins there, as a body when the player is near (`seen`), otherwise as a time; without `from` the one who walks unseen becomes a body where she is by now. False when no way was found for a body: the time goes on. */
  walk(S, from, then, gate, more = {}, body = null, seen = true) {
    const g = this.g, T = S.trip, now = this.now, fresh = !!from; let aim, extra = {};
    if (then === 'wait') { const st = T.ride.A, k = (rnd(S.id * 3.7) - .5) * 5; aim = { x: st.spot.x + sin(st.spot.a) * k, z: st.spot.z + cos(st.spot.a) * k }; extra = { stop: st, final: { ...T.to } }; }
    else if (then === 'drive') { const c = more.car || S.car; if (!c) return false; aim = { x: c.x + cos(c.a) * 1.5, z: c.z - sin(c.a) * 1.5 }; extra = { car: c, drive: { ...T.to }, final: { ...T.to } }; }
    else aim = T.to.bare ? { x: T.to.x, z: T.to.z } : { ...T.to };
    if (fresh) S.leg = { from: { x: from.x, z: from.z }, to: aim, then, t0: now, t1: now + 1000 * (15 + hyp(aim.x - from.x, aim.z - from.z) * 1.3 / S.r.pace) };
    S.where = 'walk'; if (!seen && !body) return true; const l = S.leg, full = g.free(l.from, aim) || footway(l.from, aim); if (!full || full.length < 2) return false;
    let way = full; if (!fresh) { let len = 0; const L = full.map((v, i) => i ? len += hyp(v[0] - full[i - 1][0], v[1] - full[i - 1][1]) : 0), s = len * this.at(S).k, i = max(1, L.findIndex(v => v >= s)), u = clamp((s - L[i - 1]) / max(.01, L[i] - L[i - 1]), 0, 1); way = [[full[i - 1][0] + (full[i][0] - full[i - 1][0]) * u, full[i - 1][1] + (full[i][1] - full[i - 1][1]) * u], ...full.slice(i)]; if (hyp(way[0][0] - g.at.x, way[0][1] - g.at.z) < CLOSE || inside(way[0][0], way[0][1])) return false; } /* never out of thin air before somebody's eyes, nor out of a wall */
    const src = fresh ? { ...from } : { x: way[0][0], z: way[0][1] };
    if (body) Object.assign(body, { from: src, to: aim, way, k: 1, mark: -1, idle: 0, back: false, tries: 0, stuck: 0, fails: 0, why: T.why, stop: null, wait: null, board: null, drive: null, final: null, car: null, after: null, dog: T.why === 'dog', pace: S.r.pace * (T.why === 'stroll' || T.why === 'dog' ? .72 : 1), ...extra });
    else { const p = S.b = g.addPerson(S.p, T.why, src, aim, way, { res: S, ...extra }); if (gate && fresh && src.nx !== undefined && (src.nx || src.nz)) { p.gate = 1; p.x -= src.nx * 1.3; p.z -= src.nz * 1.3; p.a = Math.atan2(src.nx, src.nz); g.say('door', { x: p.x, z: p.z }); } }
    if (extra.car) extra.car.kept = true; return true;
  }
  /** At her stop, as a body: when the player comes near while she waits there. */
  stand(S) { const g = this.g, st = S.trip.ride.A, k = (rnd(S.id * 3.7) - .5) * 5, x = st.spot.x + sin(st.spot.a) * k, z = st.spot.z + cos(st.spot.a) * k; S.b = g.addPerson(S.p, S.trip.why, { x, z, a: st.spot.a + Math.PI / 2 }, { x, z }, [[x, z]], { res: S, stop: st, wait: st, since: g.t - (this.now - S.since) / 1000, final: { ...S.trip.to } }); }
  /** No tram came: she walks. */
  afoot(S, body) { const T = S.trip, p = body || S.leg.to; T.by = 'foot'; T.ride = null; S.note('notram'); if (!this.walk(S, { x: p.x, z: p.z }, 'arrive', false, {}, body, !!body) && body) { body.dead = true; S.b = null; } }
  /** Out of the tram: at her stop (`st`), or where the line ended. As a body when the player can see it. */
  off(S, t, st, k = 0) {
    const g = this.g, T = S.trip, l = B.transit[S.o.n], e = st || l.stops.at(-1), spot = stand(l, l.stops.indexOf(e), along, inside); T.rode = (this.now - T.rode) / 1000; S.t = null; t.on = max(0, t.on - 1);
    if (t.live && far(t, g.at) < OUT && this.walk(S, { ...g.stepOut(t, k), tram: T.ref, by: T.kind }, 'arrive', false)) return; this.walk(S, { x: spot.x, z: spot.z }, 'arrive', false, {}, null, false);
  }
  /** A tram stands at a stop with its doors open: whoever wanted this stop gets out. Told by sim.js. */
  halt(t, stop) { let k = 0; for (const S of this.list) if (S.where === 'tram' && S.t === t && S.o.n === t.line && stop >= S.o.j) this.off(S, t, B.transit[t.line].stops[stop], k++); }

  // --- her car: a thing of the street only while the player is near enough to see it, otherwise the place where it stands (`lot`)
  /** The quiet street a car is left in before a place: the nearest one within some two hundred metres that a car can reach and leave. What roadAt gives, or null. */
  street(to) { if (!B.reach) find(to, to); /* which streets lead anywhere is found out with the first way asked for */ const ok = e => QUIET.includes(e.cls) && e.drive && e.len > 18 && !e.dirt && reachable(e); let r = roadAt(to.x, to.z, ok); for (let k = 1; !r.e && k < 10; k++) for (let i = 0; i < 8 && !r.e; i++) r = roadAt(to.x + sin(i * .785) * k * 24, to.z + cos(i * .785) * k * 24, ok); return r.e ? r : null; }
  /** Where her car stands there: at the kerb, off the rails, with room. { x, z, a } or null. */
  lotAt(to) {
    const g = this.g, r = this.street(to); if (!r) return null; const w = r.e.w / 2 - 1.1;
    for (const d of [0, 7, -7, 14, -14, 21, -21, 28, -28]) { const s = r.s + d; if (s < 6 || s > r.e.len - 6) continue; const o = along(r.e, s), p = { ...side(o, w), a: o.a }; if (tramAt(p.x, p.z) > 2.9 && g.empty(p.x, p.z)) return p; }
    return null;
  }
  bring(S, p) { const g = this.g; S.car = g.newCar({ type: S.id % 3, paint: S.id * 5 % 12, tag: ID + S.id, x: p.x, z: p.z, a: p.a, kept: true }); /* the same car with the same plate every day */ S.car.since = g.t - 100; g.loose.push(S.car); return S.car; }
  drop(S) { const g = this.g, c = S.car; if (c && c !== g.ride) { const i = g.loose.indexOf(c); if (i >= 0) g.loose.splice(i, 1); g.awake.delete(c); } S.car = null; }
  cars() {
    const g = this.g, m = g.at; for (const S of this.list) if (S.r.car) { const c = S.car;
      if (c) { if (c === g.ride) { c.kept = false; Object.assign(S, { car: null, lot: null, stolen: true }); } /* the player drove off in it */ else if (!g.loose.includes(c)) S.car = null; else if (far(c, m) > 300 && S.leg?.then !== 'drive') this.drop(S); }
      else if (S.lot && !S.stolen && S.where !== 'car' && far(S.lot, m) < NEAR + 40) { const p = this.lotAt(S.lot), d = p ? far(p, m) : 0; if (d > CLOSE && d < NEAR + 40) this.bring(S, p); } }
  }
  /** She drives where nobody sees it: from here on only the clock drives. */
  away(S) { const T = S.trip, from = S.leg?.to || S.place; this.drop(S); Object.assign(S, { where: 'car', c: null, leg: null, lot: null, t1: this.now + 1000 * (90 + far(from, T.to) * 1.5 / 9) }); T.by = 'car'; T.drove = this.now; }
  /** Her car is no longer on the streets of the game, though she is in it. */
  lostCar(c, S = c.who) { if (!S || S.c !== c) return; c.who = null; c.dead = true; this.g.yield_(c); /* off the street with it: her car is not left to drive about without her */ S.c = null; S.t1 = this.now + 1000 * (60 + far(c, S.trip.to) * 1.5 / 9); }
  /** The clock has driven her to the door. Where the player could see it, the car stands at the kerb and she walks the last steps. */
  kerb(S) { const T = S.trip, g = this.g, p = far(T.to, g.at) < NEAR && this.lotAt(T.to); if (p && far(p, g.at) > CLOSE) { const c = this.bring(S, p); S.lot = { x: p.x, z: p.z }; if (this.walk(S, { ...side(p, -c.W - .5), by: 'car' }, 'arrive', false)) return; } this.arrive(S); }

  /** She is there. `seen`: her body stays (in a shop, or where a walk turns back). */
  arrive(S, seen = false) {
    const T = S.trip, now = this.now; if (!T) return; if (!seen) S.b = null; const rode = typeof T.rode === 'number' && T.rode < 1e5 ? T.rode : null;
    S.last = { by: T.by, ref: T.ref, kind: T.kind, waited: T.waited, rode, late: (now - T.plan) / MIN, at: now, to: T.to, from: T.from, why: T.why, notes: T.notes || [], took: (now - T.t0) / MIN, nocar: T.nocar };
    if (T.by === 'car' && !S.lot && !S.stolen) S.lot = T.to; if (T.mv?.v) S.done.push({ to: T.to, why: T.why, at: now }); Object.assign(S, { where: 'in', as: T.why, place: T.to, leg: null, t: null, c: null, trip: null, since: now });
  }
  /** Her body is gone from the streets: through a door, with a shop that nobody looks at any more, or too far from the player. She lives on as a place or as a time. */
  gone(S, b) {
    S.b = null; if (S.where === 'in' || S.where === 'tram' || S.where === 'car' || S.where === 'wait') return; const now = this.now, l = S.leg;
    if (b.gone === 'door' && l.then === 'arrive') return this.arrive(S); if (l.then === 'drive') { S.leg = { to: { x: b.x, z: b.z } }; return this.away(S); }
    S.leg = { from: { x: b.x, z: b.z }, to: l.to, then: l.then, t0: now, t1: now + 1000 * (10 + hyp(l.to.x - b.x, l.to.z - b.z) * 1.3 / S.r.pace) }; S.next = now + 4000;
  }
  /** Somebody stands in the street with nothing to do: out of a shop, sent away from a shut door, or at the turn of a walk. The next thing of the day if it is due within twenty minutes, otherwise home. */
  onward(S, p) {
    const now = this.now, notes = S.where !== 'in' && S.trip?.notes?.length ? [...S.trip.notes] : null; /* turned away before she got there: what happened on that way, the shut door first of all, goes with her on the way back */ if (S.where !== 'in') Object.assign(S, { where: 'in', as: 'street', place: { x: p.x, z: p.z, bare: true, key: 'street' }, leg: null, trip: null, since: now });
    else if (OWN.includes(S.as) && !(S.moves[S.k] && S.moves[S.k].t - now < 30 * MIN)) return false; /* put before the door of her work or her school with hours still to go (the shop is no longer looked at): back in */
    let mv = S.moves[S.k]; while (mv && (mv.to === S.place || !this.fits(S, mv) || mv.why === 'home' && S.moves[S.k + 1] && S.moves[S.k + 1].t - now < 20 * MIN)) mv = S.moves[++S.k];
    if (mv && mv.t - now < 20 * MIN) S.k++; else mv = { to: S.home, why: 'home', by: 'foot', plan: now + this.est(S, p, S.home, 'foot') };
    S.b = p; S.trip = { mv, to: mv.to, from: S.place, why: mv.why, by: this.mode(S, p, mv.to, mv.by, S.stolen ? null : S.lot), plan: mv.plan, t0: now, ...(notes && { notes }) }; return this.start(S, { x: p.x, z: p.z }, true, p);
  }
  // --- behind the counters and among the guests of the four shops (guests.js)
  /** Is she in the place she is in to work there? */
  duty(S) { return S.where === 'in' && S.as === 'work'; }
  /** The resident whose shift at this counter is on, and who is in the house but not in the room yet. */
  staffFor(R) { let best = null; for (const S of this.list) if (this.duty(S) && !S.b && S.place.poi === R.poi && (!best || S.since > best.since)) best = S; return best; }
  /** Is somebody of them on the way to this counter, or walking to it or away from it through the room? Then nobody else is put behind it. */
  due(R) { return this.list.some(S => S.trip?.why === 'work' && S.trip.to.poi === R.poi && S.where !== 'in' || this.duty(S) && S.b && S.place.poi === R.poi); }
  /** Residents who are in this shop as guests while nobody looked. */
  guestsIn(R) { return this.list.filter(S => S.where === 'in' && !S.b && S.place.poi === R.poi && S.as !== 'work'); }
}

// --- what a resident says: every line is [Ukrainian, English] and tells what she really does, did or means to do
const sx = (S, m, f) => S.r.woman ? f : m, kinOf = (S, id) => S.r.kin?.[id] || S.r.friends?.[id] || null;
/** A place in words: a shop by its name, a house by who lives there. */
const named = (S, to) => { if (!to) return null; if (to.poi) return [q(to.poi.name[0]), to.poi.name[1]]; if (to === S.home) return ['дім', 'home']; const o = S.f.list.find(o => o !== S && o.home === to && kinOf(S, o.id)); return o ? [`${o.r.name[0]}, ${kinOf(S, o.id)[0]}`, `${o.r.name[1]}, my ${kinOf(S, o.id)[1]}`] : null; };
const mins = n => { const m = max(1, round(n)); return [`${m} хв`, `${m} min`]; };
/** How the way goes or went, from what really happened on it. */
function road(S, L, going) {
  if (L.clock) return L.by === 'tram' ? ['Трамваєм.', 'By tram.'] : L.by === 'car' ? ['Автом.', 'By car.'] : ['Пішки.', 'On foot.']; /* nobody saw that way: how she came follows from the clock, how long it took and what happened does not */
  const out = [], add = (uk, en) => out.push([uk, en]), has = k => L.notes?.includes(k);
  if (L.by === 'tram' && L.ref) { const w = (L.waited || 0) / 60; add(`Трамваєм, маршрут ${L.ref}.`, `By tram, the number ${L.ref}.`); if (w > 6) add(`Трамвай спізнився: ${sx(S, 'стояв', 'стояла')} на зупинці ${mins(w)[0]}.`, `The tram was late: I stood at the stop for ${mins(w)[1]}.`); else add(w < 1.5 ? 'Підійшов одразу.' : `${sx(S, 'Чекав', 'Чекала')} ${mins(w)[0]}, нормально.`, w < 1.5 ? 'It came at once.' : `I waited ${mins(w)[1]}, that is fine.`); if (has('missed')) add('Ще й зупинку мою проїхали.', 'And it went past my stop.'); }
  else if (L.by === 'tram') add('Іду на трамвай.', 'I am going to the tram.');
  else if (L.by === 'car') add(going ? 'Автом.' : `Автом, ${mins(L.took || 5)[0]}.`, going ? 'By car.' : `By car, ${mins(L.took || 5)[1]}.`);
  else if (has('notram')) add(`Трамвая так і не ${sx(S, 'дочекався', 'дочекалась')}, ${sx(S, 'пішов', 'пішла')} пішки.`, 'The tram never came, so I walked.');
  else if (L.nocar) add('Авта на місці не було, довелося пішки.', 'My car was not where I left it, so I walked.');
  else add(going ? 'Пішки, тут недалеко.' : `Пішки, ${mins(L.took || 5)[0]}.`, going ? 'On foot, it is not far.' : `On foot, ${mins(L.took || 5)[1]}.`);
  if (has('crash')) add('І ще й аварія дорогою.', 'And a crash on the way, too.'); if (has('shut')) add('А там зачинено.', 'And it was shut.');
  if (has('knocked')) add('А дорогою мене збили з ніг. Досі не відійду.', 'And I was knocked off my feet on the way. I am still shaken.'); else if (has('pushed')) add('А ще мене хтось штовхнув на тротуарі. Чи не ти?', 'And somebody pushed me on the pavement. Was that you?'); else if (has('hey')) add('Ще й з-під коліс довелося тікати.', 'And I had to jump out from under the wheels.');
  else if (!going && L.late > 4 && !(L.by === 'tram' && (L.waited || 0) > 360)) add(`${sx(S, 'Спізнився', 'Спізнилась')} на ${mins(L.late)[0]}.`, `I was ${mins(L.late)[1]} late.`); else if (!going && L.by !== 'tram' && !has('crash') && !has('shut')) add('Без пригод.', 'Nothing happened.');
  return [0, 1].map(i => out.map(o => o[i]).join(' '));
}
/** What is still ahead today: the visits of the plan that she will really set out for. */
const ahead = S => S.moves.slice(S.k).filter(m => m.v && m.v.until > m.v.from && S.f.fits(S, m));
const TOLD = {
  trip(S) { const T = S.trip; if (T) return road(S, { by: T.by, ref: T.ref, waited: T.waited, notes: T.notes, nocar: T.nocar }, true); if (S.last) return road(S, S.last, false); return [`Сьогодні ще нікуди не ${sx(S, 'ходив', 'ходила')}.`, 'I have not been anywhere yet today.']; },
  about(S) { const k = Object.keys(S.r.kin || {})[0], o = k && S.f.by.get(+k); return o ? [`${S.r.bio[0]} ${cap(S.r.kin[k][0])}: ${o.r.name[0]}.`, `${S.r.bio[1]} My ${S.r.kin[k][1]} is ${o.r.name[1]}.`] : S.r.bio; },
  day(S) {
    const here = S.where === 'in' ? S.place : null, was = S.done.filter(d => d.to !== here).map(d => named(S, d.to)).filter(Boolean), next = ahead(S), duty = here && S.as === 'work' && S.moves[S.k], a = duty ? [`Я на роботі до ${hm(clock(duty.t).h)}.${was.length ? ` До того ${sx(S, 'був', 'була')}: ${was.map(n => n[0]).join(', ')}.` : ''}`, `I am at work till ${hm(clock(duty.t).h)}.${was.length ? ` Before that: ${was.map(n => n[1]).join(', ')}.` : ''}`] : was.length ? [`Сьогодні вже ${sx(S, 'був', 'була')}: ${was.map(n => n[0]).join(', ')}.`, `So far today: ${was.map(n => n[1]).join(', ')}.`] : ['День тільки починається.', 'The day has only begun.'];
    const b = next.length ? (n => [`Далі о ${hm(next[0].v.from)}: ${n ? n[0] : 'справи'}.`, `Next at ${hm(next[0].v.from)}: ${n ? n[1] : 'errands'}.`])(named(S, next[0].to)) : S.place === S.home && S.where === 'in' || S.trip?.to === S.home ? ['На сьогодні все.', 'That is all for today.'] : ['Далі додому, на сьогодні все.', 'Then home, that is all for today.']; return [0, 1].map(i => `${a[i]} ${b[i]}`);
  },
  yesterday(S) {
    const vs = S.f.visits(S, S.now - DAY).filter(v => v.until > v.from && !v.flags && !(ERRAND.includes(v.why) && v.to.poi && !isOpen(v.to.poi, clock(atHour(S.now - DAY, v.from))))), /* what the clock alone knows of yesterday: not the walks that depend on the weather, and no door that was shut */ w = vs.find(v => v.why === 'work' || v.why === 'school'), rest = vs.filter(v => v.why !== 'work' && v.why !== 'school').map(v => named(S, v.to)).filter(Boolean);
    const a = w ? w.why === 'school' ? [`Учора ${sx(S, 'був', 'була')} на заняттях до ${hm(w.shift.to)}.`, `Yesterday I had classes till ${hm(w.shift.to)}.`] : [`Учора ${sx(S, 'працював', 'працювала')} з ${hm(w.shift.from)} до ${hm(w.shift.to)}.`, `Yesterday I worked from ${hm(w.shift.from)} to ${hm(w.shift.to)}.`] : [`Учора ${S.r.work ? 'роботи' : 'справ'} не ${sx(S, 'мав', 'мала')}.`, S.r.work ? 'I had no work yesterday.' : 'I had nothing to do yesterday.'];
    const b = rest.length ? [`Ще ${sx(S, 'заходив', 'заходила')}: ${rest.map(n => n[0]).join(', ')}.`, `I also went to: ${rest.map(n => n[1]).join(', ')}.`] : ['А так удома.', 'Otherwise at home.']; return [0, 1].map(i => `${a[i]} ${b[i]}`);
  },
  job(S, talk) {
    const r = S.r, t = [cap(r.title[0]), cap(r.title[1])], w = r.work?.find(w => w.days.includes(String(S.g.clock.day))) || r.work?.[0], at = w && S.f.spot(S, w.at); if (!w || !at) return r.job === 'retired' ? [`${t[0]}. Маю час на місто.`, `${t[1]}. I have time for the town.`] : [`${t[0]}. Працюю з дому.`, `${t[1]}. I work from home.`];
    const n = named(S, at), here = !!talk.p.staff || far(talk.p, at) < 40; if (S.f.learns(r, w)) return [`${t[0]}. Вчуся тут: ${n[0]}.${BREAK(S.g.clock) ? ' Зараз канікули!' : ''}`, `${t[1]}. I study at ${n[1]}.${BREAK(S.g.clock) ? ' We are on holidays now!' : ''}`];
    return [`${t[0]}. Працюю ${here ? 'тут' : 'ось де'}: ${n[0]}, з ${hm(w.from)} до ${hm(w.to)}.`, `${t[1]}. I work ${here ? 'here, ' : 'at '}${n[1]}, from ${hm(w.from)} to ${hm(w.to)}.`];
  },
  where(S, talk) {
    const T = S.trip, p = talk.p; if (!T || p.staff || p.in || p.crash) return null; const n = named(S, T.to), tail = p.wait ? ['Чекаю на трамвай.', 'I am waiting for the tram.'] : p.stop ? ['Іду на трамвай.', 'I am walking to the tram.'] : p.drive ? ['Авто стоїть тут поруч.', 'My car is parked nearby.'] : p.from?.tram ? [`Щойно з трамвая, маршрут ${p.from.tram}.`, `I have just got off the number ${p.from.tram} tram.`] : p.from?.by === 'car' ? ['Щойно з авта.', 'I have just parked.'] : ['', ''], last = S.last?.to?.poi && S.last.to !== S.home && T.from === S.last.to ? S.last.to.poi.name : null;
    const head = T.why === 'dog' ? ['Вигулюю собаку. Точніше, це вона мене вигулює.', 'Walking the dog. Or rather, the dog is walking me.'] : T.why === 'stroll' ? ['Гуляю: до рогу й назад.', 'Out for a walk: to the corner and back.'] : T.to === S.home ? [`Додому.${last ? ` ${sx(S, 'Був', 'Була')} тут: ${q(last[0])}.` : ''}`, `Home.${last ? ` I was at ${last[1]}.` : ''}`]
      : T.why === 'work' ? [`На роботу: ${n[0]}.`, `To work: ${n[1]}.`] : T.why === 'school' ? [`На заняття: ${n[0]}.`, `To class: ${n[1]}.`] : T.why === 'visit' && n ? [`У гості: ${n[0]}.`, `To see ${n[1]}.`] : n && T.to.poi ? [`У справах: ${n[0]}.`, `On an errand: ${n[1]}.`] : null; return head && [0, 1].map(i => `${head[i]} ${tail[i]}`.trim());
  },
  mood(S) { const m = S.sore(); return !m ? null : m.kind === 'knocked' ? ['Як справи? Мене сьогодні збили з ніг. Здається, саме ти.', 'How am I? I was knocked off my feet today. By you, I believe.'] : m.kind === 'pushed' ? ['Було б краще, якби мене сьогодні не штовхали.', 'I would be better if I had not been pushed about today.'] : [`Ледве з-під коліс ${sx(S, 'вискочив', 'вискочила')}. А так нічого.`, 'I only just jumped out from under the wheels. Otherwise fine.']; },
};
/** The first words to somebody who pushed her or ran her down a while ago. */
export const greet = S => { const m = S.sore(); return !m || m.kind === 'hey' ? null : m.kind === 'knocked' ? ['А, це ж ти мене з ніг збив. Чого тобі?', 'Ah, you are the one who knocked me down. What do you want?'] : ['Це ж ти мене щойно штовхнув! Ну, кажи вже.', 'You are the one who pushed me just now! Well, go on.']; };
