// The rules: walking, driving, trams, boats, traffic, people and their errands. No picture and no clock of its own:
// game.step(input) moves everything by 1/60 s. input = { go, turn, run, brake, use, back, look } (look: where the camera faces).
import { B, along, clamp, deck, finished, floor, ht, inside, keep, lamp, lane, project, push, rnd, roadAt, squareAt, squares, state, touch, tramAt, walk, way, wrap } from './world.js';
import { SIZE, dent, fixed, height, meet, pair, slide, strike, weigh } from './body.js';
import { crossed, cycleway, door, find, footway, side } from './nav.js';
import { around, person, stand, stopNear, trip } from './life.js';
import { SKIES, busy, clock } from './time.js';
import { choose, isOpen, openSoon } from './hours.js';
const EARLY = ['work', 'shift', 'school', 'staff'];
import { Guests } from './guests.js';
import { ROOMS } from './rooms.js';
import { boxes, carriages, coming, onTheWay, tracksAt } from './trains.js';
import { Platform } from './platform.js';
export { bot, route, side } from './nav.js';
export const DT = 1 / 60;
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
export const TRAM = { len: 20.6, cars: [0, 7, 14], wide: 2.2 };
/** What runs on a line: half length, half width, weight, how fast; `axle`: the axles of a bus behind its nose, `doors`: its doors before and behind its middle. */
export const LINER = { tram: { L: 3.35, W: 1.12, m: 26000, pace: 11, top: 15.5 }, trolley: { L: 5.95, W: 1.25, m: 11500, pace: 12, top: 16, axle: [2.98, 9.19], doors: [4.87, -1.6] }, bus: { L: 3.6, W: 1.16, m: 9200, pace: 12.5, top: 19, axle: [1.31, 5.16], doors: [1.34, -2.52] } };
/** Trams, trolleybuses and buses: they follow a line. */
export const liner = c => c?.line !== undefined;
const PACE = { primary: 14, secondary: 12.5, tertiary: 11, unclassified: 9, residential: 8, living_street: 4.5, trunk: 15, motorway: 15, service: 4 };
const QUIET = ['residential', 'unclassified', 'living_street', 'service'];
/** Is a circle within a box-shaped body? The way out: { nx, nz, deep } or null. */
export function boxed(b, x, z, r) {
  const X = x - b.x, Z = z - b.z, s = sin(b.a), c = cos(b.a), f = X * s + Z * c, o = -X * c + Z * s, F = b.L - .15, W = b.W, df = Math.abs(f) - F, dw = Math.abs(o) - W; if (df > r || dw > r) return null;
  let nf, no, deep; if (df > 0 && dw > 0) { const l = hyp(df, dw); if (l > r) return null; nf = df / l * Math.sign(f); no = dw / l * Math.sign(o); deep = r - l; } else if (df > dw) { nf = Math.sign(f) || 1; no = 0; deep = r - df; } else { nf = 0; no = Math.sign(o) || 1; deep = r - dw; }
  return { nx: s * nf - c * no, nz: c * nf + s * no, deep };
}

/** What stays with a car when it parks, is taken or drives off: its look, its number plate, its dents. */
const same = c => ({ type: c.type, paint: c.paint, dents: c.dents, look: c.look, tag: c.tag ?? c.id ?? c.x });
export class Game {
  constructor({ cars = 34, people = 70, seed = 1, now = Date.UTC(2026, 5, 17, 9), sky = SKIES.clear, trams = 2, buses = 1 } = {}) {
    this.t = 0; this.seed = seed; this.events = []; this.carried = 0; this.ride = null; this.still = 0; this.ids = 0; this.now = now; this.sky = sky; this.clock = clock(now); this.busy = busy(this.clock, sky); this.known = new Map(); this.talk = null; this.hall = null; this.inner = new Guests(this);
    const q = this.onRoad(-313, -282);
    this.me = { x: q.x, z: q.z, y: q.y, a: q.a, v: 0, vy: 0, step: 0, air: false };
    this.trains = []; this.beside_ = null; this.wagons = []; this.horned = new Map(); this.traffic = []; this.loose = []; this.trams = []; this.rolling = []; this.people = []; this.racked = new Set(); this.awake = new Set(); let p; for (let d = 0; d < 80; d += 2) { p = side({ x: q.x + sin(q.a) * d, z: q.z + cos(q.a) * d, a: q.a }, q.e.w / 4 + (q.e.one ? q.e.w / 4 : 0) + 1); if (this.empty(p.x, p.z)) break; } this.loose.push(this.newCar({ type: 1, paint: 4, mine: true, x: p.x, z: p.z, a: q.a }));
    for (const o of [2.4, 3, 3.6, -2.4, 0]) { const at = d => side({ x: p.x + sin(q.a) * d, z: p.z + cos(q.a) * d, a: q.a }, o), s = at(-4); Object.assign(this.me, { x: s.x, z: s.z, y: floor(s.x, s.z, q.y + 1) }); if ([-4, -2, 0, 2, 4, 6, 8].every(d => { const n = at(d); return !this.solid(n.x, n.z, .4, this.me.y, this.me); })) break; } // beside it, with room to walk
    for (const [x, z] of [[640, -205], [-240, 378], [80, -640]]) { const p = this.shore(x, z); if (p) this.loose.push(weigh({ kind: 'boat', x: p.x, z: p.z, y: 0, a: p.a, steer: 0, home: p })); }
    let n = 0; this.trams = B.transit.flatMap((l, i) => { const many = l.kind === 'tram' ? trams : trams && buses && Math.max(1, Math.round(l.len / 2600 * buses)); return Array.from({ length: many }, (_, k) => ({ kind: l.kind, id: n++, line: i, s: Math.min(l.len - 30, l.len * (k + .2 + .6 * rnd(i)) / many + 21), v: 0, hold: 0, door: 0, on: 6 + rnd(i * 3 + k) * 20 | 0, next: 0, bell: 0, shift: 0, fresh: true })); });
    for (const t of this.trams) this.placeTram(t);
    this.platform = new Platform(this); this.taken = new Map(); this.rollTrains(); this.rollTrams(null, true); this.maxCars = cars; this.maxPeople = people; this.count();
    for (let i = 0; i < this.wantCars * 60 && this.traffic.length < this.wantCars; i++) this.spawnCar(40, 300);
    for (let i = 0; i < this.wantPeople * 20 && this.people.length < this.wantPeople; i++) this.spawnPerson(true);
  }
  rand() { this.seed = (this.seed * 16807 + 7) % 2147483647; return this.seed / 2147483647; }
  say(kind, more) { this.events.push({ kind, ...more }); }
  get at() { return this.ride || this.me; }
  newCar(o) { const c = weigh({ kind: 'car', type: 0, paint: 3, steer: 0, v: 0, ...o }); c.y = floor(c.x, c.z, (o.y ?? 1e3) + 1); c.g = c.y; return c; }
  /** What time and weather mean for the streets. Called when either changes. */
  /** Cars left all over the city must not pile up: the far ones go, and beyond two dozen the farthest first. The player's own car, the one being driven and the ones somebody is walking to stay. */
  tidy() {
    const m = this.at, far = c => hyp(c.x - m.x, c.z - m.z), old = this.loose.filter(c => c.kind === 'car' && !c.mine && !c.kept && c !== this.ride && far(c) > 60).sort((a, b) => far(b) - far(a)); let extra = this.loose.filter(c => c.kind === 'car').length - 24;
    const go = new Set(); for (const c of old) if (far(c) > 420 || extra > 0) { go.add(c); extra--; } if (go.size) { this.loose = this.loose.filter(c => !go.has(c)); for (const c of go) this.awake.delete(c); }
  }
  count() { this.racks(); this.clock = clock(this.now + this.t * 1000); this.busy = busy(this.clock, this.sky); this.wantCars = this.maxCars && Math.round(this.maxCars * clamp(this.busy.cars, .2, 1)); this.wantPeople = this.maxPeople && Math.round(this.maxPeople * clamp(this.busy.people, .16, 1)); this.cyclists = (this.sky.temp > 6 ? .15 : this.sky.temp > -4 ? .06 : .02) * (1 - .8 * clamp(this.sky.rain || 0, 0, 1)) * (this.sky.snow > .3 ? .4 : 1) * (this.clock.h > 6 && this.clock.h < 22 ? 1 : .3); this.grip = this.sky.cover > .5 || this.sky.snow > .4 ? .42 : this.sky.wet > .3 ? .74 : 1; }

  /** Bicycles stand by shops, cafés and schools of the squares around us, always the same ones. */
  racks() {
    const far = this.loose.filter(c => c.kind === 'bike' && c !== this.ride && !c.mine && hyp(c.x - this.at.x, c.z - this.at.z) > 460); if (far.length) { this.loose = this.loose.filter(c => !far.includes(c)); for (const c of far) this.awake.delete(c); }
    for (const c of this.loose) if (c.kind === 'bike' && !c.mine && c !== this.ride && !(Math.abs(c.vx || 0) + Math.abs(c.vz || 0) > .3) && (roadAt(c.x, c.z).gap < .3 || tramAt(c.x, c.z) < 1.8)) { if ((c.lain = (c.lain || this.t)) < this.t - 25 && hyp(c.x - this.at.x, c.z - this.at.z) > 25) { c.lain = 0; this.aside(c); } } else c.lain = 0; // a bicycle left lying on the roadway or the rails is carried to the side by somebody within half a minute: nobody drives round it for an hour
    for (const k of this.racked) if (!squares.has(k)) this.racked.delete(k);
    for (const [key, s] of squares) { if (this.racked.has(key) || hyp(s.x0 + B.tile / 2 - this.at.x, s.z0 + B.tile / 2 - this.at.z) > 420) continue; this.racked.add(key);
      const seat = q => rnd(q.x * .731 + q.z * .317), good = q => seat(q) - (['sport', 'study', 'culture', 'cafe'].includes(q.kind) ? .5 : 0), here = around('poi', s.x0 + B.tile / 2, s.z0 + B.tile / 2, B.tile * .71, q => squareAt(q.x, q.z) === s).sort((a, b) => good(a) - good(b)); let n = 0;
      for (const q of here.slice(0, 6)) if (n < 2 && this.leaveBike(q.x, q.z, seat(q) * 6.283, { paint: seat(q) * 97 % 8 | 0 })) n++;
    }
  }
  /** Puts a bicycle on the pavement near a point, or nowhere when there is no room. */
  leaveBike(x, z, a, more) { for (const r of [1.4, 2.2, 3.2]) for (let k = 0; k < 8; k++) { const X = x + sin(a + k * .785) * r, Z = z + cos(a + k * .785) * r; if (ROOMS.some(R => hyp(R.step.x - X, R.step.z - Z) < 1.9)) continue; if (inside(X, Z) || ht(X, Z) < .3 || !finished(X, Z, 6) || roadAt(X, Z).gap < .7 || touch(X, Z, .8, ht(X, Z)).length || this.loose.some(c => hyp(c.x - X, c.z - Z) < 1.6)) continue; const c = weigh({ kind: 'bike', x: X, z: Z, a: a + k * .785 + 1.57, y: ht(X, Z), g: ht(X, Z), v: 0, steer: 0, ...more }); this.loose.push(c); return c; } return null; }
  onRoad(x, z) {
    const at = (X, Z, long) => { const { e, s } = roadAt(X, Z, e => e.cls !== 'service' && !e.bridge && e.len > long); if (!e) return null; const q = along(e, clamp(s, 3, Math.max(3, e.len - 3))), p = side(q, e.one ? 0 : e.w / 4); return finished(p.x, p.z, 8) ? { ...p, a: q.a, y: floor(p.x, p.z, q.y + 1), e } : null; };
    let r = at(x, z, 0); for (let k = 1; !r && k < 100; k++) for (let i = 0; i < 8 && !r; i++) r = at(x + sin(i * .785) * k * 20, z + cos(i * .785) * k * 20, 8); return r;
  }
  /** A mooring near a point: deep enough for a boat, dry land beside it. */
  shore(x, z) {
    for (let r = 0; r < 160; r += 3) for (let k = 0; k < 24; k++) { const X = x + sin(k * .2618) * r, Z = z + cos(k * .2618) * r; if (ht(X, Z) > -1.05 || deck(X, Z)) continue; for (let n = 0; n < 16; n++) { const a = n * .3927; if (ht(X + sin(a) * 6.5, Z + cos(a) * 6.5) > .3 && ht(X + sin(a + 1.57) * 4, Z + cos(a + 1.57) * 4) < -.7 && ht(X - sin(a + 1.57) * 4, Z - cos(a + 1.57) * 4) < -.7) return { x: X, z: Z, a: a + Math.PI / 2 }; } } return null;
  }

  step(i) {
    if (i.stop) { const c = this.ride, car = c?.kind === 'car' || c?.kind === 'bike', v = c?.v || 0; i = { ...i, go: car ? (v > .5 ? -1 : v < -.5 ? 1 : 0) : c ? 0 : i.go, brake: !!c && !car }; } // the one button that only stops
    this.look = i.look ?? this.at.a; this.t += DT; const c = this.ride, m = this.me; if (this.t > (this.nextCount || 0)) { this.nextCount = this.t + 5; this.count(); this.tidy(); }
    if (i.use) this.use(); if (i.back) this.rescue('asked');
    if (this.talk) { const p = this.talk.p; if (this.ride || p.dead || p.fall || hyp(p.x - m.x, p.z - m.z) > 4.5) this.endTalk('left'); else { i = { ...i, go: 0, turn: 0, run: false, brake: false }; if (!m.sit) m.a += wrap(Math.atan2(p.x - m.x, p.z - m.z) - m.a) * .12; } }
    if (m.hold && (this.ride || this.t - m.since > 420)) m.hold = null;
    if (m.sit) { if (this.ride || !this.hall || !this.talk && Math.hypot(i.go, i.turn) > .3) this.inner.up(); } else if (!this.ride) this.walk(i); if (!this.ride) 0; else if (this.ride === c) c.kind === 'car' ? this.drive(c, i) : c.kind === 'boat' ? this.sail(c, i) : c.kind === 'bike' ? this.pedal(c, i) : 0;
    this.rollTrains(); this.rollTrams(i); this.moveCars(); this.moveLoose(); this.inner.tick(); this.platform.tick(); this.movePeople();
    if (this.ride) { m.x = this.ride.x; m.z = this.ride.z; m.y = this.ride.y; m.a = this.ride.a; }
  }

  // --- on foot
  walk(i) {
    const m = this.me; if (m.fall) return this.tumble(m);
    const l = Math.min(1, hyp(i.go, i.turn)), v = l * (i.run ? 6.4 : 3.2); if (l > .05) { const a = i.look + Math.atan2(-i.turn, i.go); m.a += wrap(a - m.a) * .2; }
    m.v += (v - m.v) * (this.grip < .5 ? .07 : .16); const x = m.x + sin(m.a) * m.v * DT, z = m.z + cos(m.a) * m.v * DT, [nx, nz] = this.solid(x, z, .32, m.y, m) || [x, z];
    if (this.dry(nx, nz, m.y)) { m.x = nx; m.z = nz; } else m.v = 0;
    const g = floor(m.x, m.z, m.y + .5); if (i.brake && !m.air) { m.vy = 4.2; m.air = true; }
    m.vy -= 9.8 * DT; m.y += m.vy * DT; if (m.y <= g || (!m.air && m.y - g < .5)) { if (m.air && m.vy < -3) this.say('land', { hard: -m.vy }); m.y = g; m.vy = 0; m.air = false; } m.step += m.v * DT;
  }
  dry(x, z, y) { return finished(x, z, 3) && (ht(x, z) > .06 || (!!deck(x, z) && y > 2)); }
  /** Cars, trams and boats around a point, as bodies. Standing cars of a square come with `slot` set. */
  * bodies(x, z, r) {
    const near = o => Math.abs(o.x - x) < r && Math.abs(o.z - z) < r;
    for (const c of this.traffic) if (near(c)) yield c; for (const c of this.loose) if (near(c)) yield c;
    for (const s of squares.values()) if (x > s.x0 - r && x < s.x0 + B.tile + r && z > s.z0 - r && z < s.z0 + B.tile + r) for (const c of s.parked) if (!c.gone && near(c)) { if (!c.m) { weigh(Object.assign(c, { kind: 'parked', y: ht(c.x, c.z) })); } yield c; }
    for (const t of this.rolling) for (const q of t.body) if (near(q)) yield q; for (const q of this.wagons) if (near(q)) yield q;
  }
  /** Is there room for a car? */
  empty(x, z, but = null) { if (touch(x, z, 1, 1e3).length) return false; for (const b of this.bodies(x, z, 6)) if (b !== but && hyp(b.x - x, b.z - z) < 5) return false; return true; }
  /** Walls, trunks, and whatever stands or drives here, for somebody on foot. */
  solid(x, z, r, y, who) {
    let hit = push(x, z, r, y); if (hit) [x, z] = hit;
    for (const b of this.bodies(x, z, 7)) if (Math.abs((b.y || 0) - y) < 2.2 && b !== who) { const k = boxed(b, x, z, r); if (!k) continue; x += k.nx * k.deep; z += k.nz * k.deep; hit = [x, z, k.nx, k.nz]; }
    for (const p of this.people) if (p !== who && p.near < 6 && !p.fall) { const X = x - p.x, Z = z - p.z, d = hyp(X, Z); if (d < r + .26 && d > 1e-3) { const k = (r + .26 - d) * .6; x += X / d * k; z += Z / d * k; hit = [x, z, X / d, Z / d]; if (who === this.me) { p.sx = (p.sx || 0) - X / d * .5; p.sz = (p.sz || 0) - Z / d * .5; if (who.v > 4.5) this.shout(p, 'careful'); } } }
    if (who === this.me) for (const s of squares.values()) if (s === squareAt(x, z)) for (const b of s.bins) { const X = b.x - x, Z = b.z - z, d = hyp(X, Z); if (d < r + .25 && d > 1e-3) { weigh(b); b.sq = s; b.vx += X / d * who.v * .8; b.vz += Z / d * who.v * .8; this.awake.add(b); } }
    return hit;
  }
  /** Knocked down: fly, slide, lie, get up. The same for the player and for passers-by. */
  tumble(p) {
    const f = p.fall; f.t += DT; if (f.up > 0 || p.y > floor(p.x, p.z, p.y + .5) + .02) { f.up -= 9.8 * DT; p.y += f.up * DT; const g = floor(p.x, p.z, p.y + .5); if (p.y < g) { p.y = g; f.up = f.up < -2.5 ? -f.up * .25 : 0; f.vx *= .7; f.vz *= .7; } } else { const v = hyp(f.vx, f.vz), k = Math.max(0, v - 7 * DT) / (v || 1); f.vx *= k; f.vz *= k; p.y = floor(p.x, p.z, p.y + .5); }
    const x = p.x + f.vx * DT, z = p.z + f.vz * DT, h = push(x, z, .3, p.y); if (h) { f.vx *= .4; f.vz *= .4; } const X = h ? h[0] : x, Z = h ? h[1] : z; if (this.dry(X, Z, p.y)) { p.x = X; p.z = Z; } p.v = 0;
    if (f.t > f.rest && hyp(f.vx, f.vz) < .3) f.rise = (f.rise || 0) + DT / 1.1; if (f.rise >= 1) { p.fall = null; if (p !== this.me) { p.cross = 5; this.shout(p, 'hurt'); this.clear(p); } }
  }
  knock(p, vx, vz, hard) { if (p.fall) return; if (p.bike) { const c = weigh({ kind: 'bike', x: p.x, z: p.z, a: p.a, y: p.y, g: p.y, v: 0, steer: 0, vx: vx * .8, vz: vz * .8, paint: p.uid % 8 }); this.loose.push(c); this.lay(c); this.dismount(p); if (p !== this.me) p.left = c; } p.fall = { t: 0, vx, vz, up: Math.min(4.5, hard * .32), rest: 1.1 + Math.min(1.6, hard * .12), way: Math.atan2(vx, vz), side: this.rand() < .5 ? 1 : -1 }; p.hop = 0; this.say(p === this.me ? 'fell' : 'knock', { x: p.x, z: p.z, hard }); }

  /** A cyclist goes on by foot, to the same door. */
  /** Whoever was knocked off a bicycle gets up and takes it off the roadway and the rails: left there, it stops every bus behind it for good. */
  clear(p) { const c = p.left; p.left = null; if (c) this.aside(c); }
  aside(c) { if (c.mine || c === this.ride || !this.loose.includes(c) || roadAt(c.x, c.z).gap >= .7 && tramAt(c.x, c.z) >= 2) return; for (const r of [2, 3.5, 5, 7, 9, 12, 16]) for (let k = 0; k < 12; k++) { const X = c.x + sin(k * .524) * r, Z = c.z + cos(k * .524) * r; if (inside(X, Z) || ht(X, Z) < .3 || roadAt(X, Z).gap < .7 || tramAt(X, Z) < 2 || touch(X, Z, .8, ht(X, Z)).length) continue; Object.assign(c, { x: X, z: Z, y: ht(X, Z), g: ht(X, Z), vx: 0, vz: 0, v: 0, w: 0 }); return; } this.loose.splice(this.loose.indexOf(c), 1); this.awake.delete(c); }
  dismount(p) { p.bike = false; p.pace = person(p.n, p.id % 8).pace; const way = footway(p, p.to); if (way) Object.assign(p, { way, k: 1, mark: -1, idle: 0, stuck: 0 }); }

  // --- getting in and out
  near() {
    const m = this.me; if (m.fall) return null; let best = null; const take = (what, d, lim) => { if (d < lim && (!best || d < best.d)) best = { what, d }; };
    const s = this.inner.seat(); if (s) take(s.what, s.d + .25, 1.6);
    for (const p of this.people) if (p.near < 3 && !p.fall && !p.gate && (p.in?.R || null) === this.hall) { const a = Math.abs(wrap(Math.atan2(p.x - m.x, p.z - m.z) - m.a)); take(p, hyp(p.x - m.x, p.z - m.z) + a * .5 - .4, 2.6); }
    for (const c of this.loose) { const k = boxed(c, m.x, m.z, 9); take(c, k ? 9 - k.deep : 99, c.kind === 'boat' ? 6 : 1.7); }
    for (const c of this.bodies(m.x, m.z, 6)) if (c.kind === 'parked') { const k = boxed(c, m.x, m.z, 3); take(c, k ? 3 - k.deep : 99, 1.6); }
    for (const t of this.rolling) if (t.v < 3) for (const q of t.body) if (t.kind === 'tram') take(t, hyp(q.x - m.x, q.z - m.z) - 2.5, 3.4); else { const k = boxed(q, m.x, m.z, 3); take(t, k ? 3 - k.deep : 99, 1.9); }
    return best;
  }
  use() {
    const m = this.me;
    if (this.ride) {
      const c = this.ride, out = c.kind === 'boat' ? this.land(c) : this.beside(c);
      if (c.kind !== 'boat' && Math.abs(liner(c) ? c.v : hyp(c.vx, c.vz)) > 4) { if (!liner(c) || !c.auto) return this.say('fast'); c.ask = !c.ask; return this.say(c.ask ? 'ask' : 'stay'); } if (liner(c)) c.ask = false;
      if (!out) return this.say('noland'); if (liner(c)) { c.hold = 5; c.mine = false; }
      Object.assign(m, out, { v: 0, vy: 0, air: false }); this.ride = null; return this.say('out', { what: c });
    }
    if (this.talk) return this.endTalk('bye'); const n = this.near(); if (!n) return m.sit ? this.inner.up() : undefined; let c = n.what;
    if (c.kind === 'person') return this.startTalk(c); if (c.kind === 'seat') return this.inner.down(c);
    if (c.kind === 'parked') c = this.unpark(c); c.owner = null;
    if (liner(c)) { c.mine = true; c.hold = 0; c.door = 0; c.idle = 9; } if (c.kind === 'bike') { c.mine = true; c.down = 0; c.v = 0; }
    this.ride = c; this.still = 0; c.drown = 0; this.say('in', { what: c });
  }
  /** A car that stood in its place all day begins a life of its own. */
  unpark(c) { c.gone = true; this.say('taken', { car: c }); const n = this.newCar({ ...same(c), x: c.x, z: c.z, a: c.a, y: c.y, vx: c.vx, vz: c.vz, w: c.w }); this.loose.push(n); return n; }
  beside(c) {
    const y = c.y ?? 0, w = c.kind === 'tram' ? 1.9 : (liner(c) ? LINER[c.kind].W : c.W) + .55;
    for (const t of [0, 1.5, -1.5, 4, -4]) for (const o of [-w, w, -w - 1, w + 1, w + 2.4, -w - 2.4]) { const p = side({ x: c.x + sin(c.a) * t, z: c.z + cos(c.a) * t, a: c.a }, o); if (!inside(p.x, p.z) && this.dry(p.x, p.z, y + .5) && Math.abs(floor(p.x, p.z, y + .6) - y) < 1.6 && !push(p.x, p.z, .3, y)) return { ...p, y: floor(p.x, p.z, y + .6), a: c.a }; }
    const q = this.onRoad(c.x, c.z), p = side(q, 3); return { x: p.x, z: p.z, y: floor(p.x, p.z, q.y + 1), a: q.a };
  }
  land(c) { for (let r = 2; r < 10; r += 1) for (let k = 0; k < 16; k++) { const x = c.x + sin(k * .3927) * r, z = c.z + cos(k * .3927) * r; if (ht(x, z) > .35 && !inside(x, z)) return { x, z, y: ht(x, z), a: k * .3927 }; } return null; }
  /** The one way out of every stuck place: back to the nearest street, or to the mooring. */
  rescue(why) {
    const c = this.ride; if (liner(c)) return; this.still = 0; this.me.fall = null;
    if (c?.kind === 'boat') Object.assign(c, { x: c.home.x, z: c.home.z, a: c.home.a, vx: 0, vz: 0, w: 0 });
    else { const q = this.onRoad(this.at.x, this.at.z); q.lane = { x: q.x, z: q.z }; if (!q.e.one && Math.abs(wrap(q.a - this.at.a)) > 1.6) { const p = side(q, -q.e.w / 2); q.x = p.x; q.z = p.z; q.a += Math.PI; } const more = c ? [0, 7, -7, 14, -14, 21, -21].map(d => ({ x: q.x + sin(q.a) * d, z: q.z + cos(q.a) * d })).filter(p => this.empty(p.x, p.z, c) && roadAt(p.x, p.z).gap < 0) : [side(q, 3), side(q, -3)], p = [...more, q, q.lane].find(p => !inside(p.x, p.z) && this.dry(p.x, p.z, q.y)) || q.lane, y = floor(p.x, p.z, q.y + 1); Object.assign(c || this.me, { x: p.x, z: p.z, y, a: q.a, vy: 0 }, c ? { vx: 0, vz: 0, w: 0, steer: 0, g: y, drown: 0 } : { v: 0 }); }
    this.say(c?.kind === 'boat' ? 'moor' : 'back', { why });
  }

  // --- blows
  /** Everything a moving body runs into in this step: walls and posts, other bodies, bins, people. */
  bump(b, by) {
    const mine = b === this.ride, tell = (hard, x, z) => { if (hard > .9) this.say('bump', { hard, x, z, mine: mine || by === this.ride }); };
    const h = fixed(b, (v, post, x, z) => {
      if (post?.kind === 'lamp' && v > 7.5 && b.m > 900) { post.down = { a: Math.atan2(b.vx, b.vz), t: this.t }; b.vx *= .72; b.vz *= .72; dent(b, x, z, v * .8); this.say('post', { post, hard: v, x, z, mine }); return 'gives'; }
      if (!post || post.kind !== 'raft') { dent(b, x, z, v); tell(v, x, z); } return ''; });
    for (const o of this.bodies(b.x, b.z, 8)) if (o !== b && !(b.part && o.part)) {
      if (o.kind === 'parked') { if (Math.abs(o.y - (b.y || 0)) > 2 || !meet(b, o)) continue; const v = hyp(b.vx, b.vz); if (v < .5) { const c = meet(b, o); b.x += c.nx * c.deep; b.z += c.nz * c.deep; continue; } const n = this.unpark(o); pair(b, n, tell); this.awake.add(n); continue; }
      if (b.kind === 'boat' !== (o.kind === 'boat')) continue; const hard = pair(b, o, tell); if (hard > .5) this.wake(o, hard, b);
    }
    if (b.kind !== 'boat') for (const s of squares.values()) if (b.x > s.x0 - 3 && b.x < s.x0 + B.tile + 3 && b.z > s.z0 - 3 && b.z < s.z0 + B.tile + 3) for (const o of s.bins) if (Math.abs(o.x - b.x) < 3.4 && Math.abs(o.z - b.z) < 3.4 && o !== b) { weigh(o); o.sq = s; if (pair(b, o, tell) > .3) { o.vy = 1.5 + this.rand() * 1.5; o.w = (this.rand() - .5) * 9; this.awake.add(o); } }
    if (b.m > 200) for (const p of this.people) if (p.near < 60 && !p.gate) this.run(b, p); if (b.m > 200 && !this.ride) this.run(b, this.me);
    return h;
  }
  /** A vehicle and somebody on foot. */
  run(b, p) { if (Math.abs(p.x - b.x) > 5 || Math.abs(p.z - b.z) > 5 || Math.abs((p.y || 0) - (b.y || 0)) > 1.6) return; const k = boxed(b, p.x, p.z, .3); if (!k) return; const v = b.vx * k.nx + b.vz * k.nz; if (!p.fall) { p.x += k.nx * k.deep; p.z += k.nz * k.deep; } if (v > 2.4) { if (!p.fall && b.m < 9e3) { b.vx *= .94; b.vz *= .94; } this.knock(p, b.vx * .75 + k.nx * 1.5, b.vz * .75 + k.nz * 1.5, v); } }
  wake(o, hard, by) { if (o.kind === 'traffic') { o.hit = 0; o.hard = Math.max(o.hard || 0, hard); o.by = by === this.ride ? 'me' : 'other'; } else if (!o.part) this.awake.add(o); }
  moveLoose() {
    for (const b of this.awake) { if (b === this.ride || b.dead) { this.awake.delete(b); continue; }
      if (b.kind === 'boat') { b.vx *= .985; b.vz *= .985; b.w *= .97; b.x += b.vx * DT; b.z += b.vz * DT; b.a += b.w * DT; this.bump(b); if (hyp(b.vx, b.vz) < .05) this.awake.delete(b); continue; }
      const rest = slide(b, DT, (b.kind === 'bin' ? .55 : .9) * this.grip); height(b, DT, b.L < 1 ? .1 : 1.35); if (b.kind === 'bin') { b.tilt = Math.min(1.57, (b.tilt || 0) + hyp(b.vx, b.vz) * DT * 2.2); b.stirred = true; const h = push(b.x, b.z, .24, b.y); if (h) { [b.x, b.z] = h; b.vx *= -.3; b.vz *= -.3; } } else this.bump(b);
      if (ht(b.x, b.z) < -.3 && !deck(b.x, b.z)) { b.vx *= .9; b.vz *= .9; } if (rest && !b.air) { b.vx = b.vz = b.w = 0; this.awake.delete(b); }
    }
  }

  // --- the player's car
  drive(c, i) {
    const fx = sin(c.a), fz = cos(c.a), road = roadAt(c.x, c.z), rough = road.gap > 2.8 && !deck(c.x, c.z), mu = 9.8 * (rough ? .62 : 1.02) * this.grip, air = c.air > .05;
    let f = c.vx * fx + c.vz * fz, s = -c.vx * fz + c.vz * fx; const top = rough ? 15 : 36, gas = i.go, f0 = f, lim = v => clamp(v, -mu * .95, mu * .95);
    if (!air) {
      if (gas > 0) f += lim(f < 0 ? 15 : 7.6 * gas * Math.max(0, 1 - (f / top) ** 2)) * DT; else if (gas < 0) f += f > .4 ? Math.max(-f, lim(15 * gas) * DT) : 4.6 * gas * Math.max(0, 1 + f / 8) * DT;
      f *= Math.exp(-DT * ((gas ? .035 : .28) + (rough ? .3 : 0))); if (i.brake) f -= clamp(f, -mu * .55 * DT, mu * .55 * DT); f -= clamp(c.slope || 0, -.35, .35) * 6 * DT; if (!gas && Math.abs(f) < .3 && Math.abs(c.slope || 0) < .2) f = 0;
    }
    const lock = .6 / (1 + (Math.abs(f) / 13) ** 1.5); c.steer += clamp(i.turn * lock - c.steer, -2.6 * DT, 2.6 * DT);
    // the front wheels ask for a turn, the tyres give what the surface allows; what is left over is the slide
    if (!air) { let want = -f / 2.6 * Math.tan(c.steer); const most = mu * 1.12 / Math.max(3, Math.abs(f)); want = clamp(want, -most, most); if (i.brake && Math.abs(f) > 5) want *= 1.75; c.w += clamp(want - c.w, -9 * DT * (.4 + this.grip), 9 * DT * (.4 + this.grip)); }
    c.a = wrap(c.a + c.w * DT); const gx = sin(c.a), gz = cos(c.a), vx = fx * f - fz * s, vz = fz * f + fx * s; f = vx * gx + vz * gz; s = -vx * gz + vz * gx;
    if (!air) s -= clamp(s, -mu * (i.brake ? .38 : 1.15) * DT, mu * (i.brake ? .38 : 1.15) * DT); c.skid = !air && (Math.abs(s) > 1.6 || (i.brake && Math.abs(f) > 6) || (gas < 0 && f > 3 && this.grip < .5)) ? 1 : 0; c.vx = gx * f - gz * s; c.vz = gz * f + gx * s;
    const X = c.x, Z = c.z; c.x += c.vx * DT; c.z += c.vz * DT; const fell = height(c, DT); if (fell > 1.2) { this.say('land', { hard: fell, car: true }); if (fell > 5) dent(c, c.x + gx * 2, c.z + gz * 2, fell * .7); }
    this.bump(c); this.edge(c);
    // springs under the body
    const ax = (f - f0) / DT, ay = -f * c.w; c.vp = (c.vp || 0) + ((clamp(-ax * .0055, -.07, .07) + fell * .02 - (c.dive || 0)) * 90 - (c.vp || 0) * 9) * DT; c.dive = (c.dive || 0) + c.vp * DT; c.vr = (c.vr || 0) + ((clamp(ay * .0085, -.09, .09) - (c.lean || 0)) * 80 - (c.vr || 0) * 8) * DT; c.lean = (c.lean || 0) + c.vr * DT;
    if (!deck(c.x, c.z) && ht(c.x, c.z) < -.25 && c.y < 1) { if (!c.drown) this.say('water', { hard: hyp(c.vx, c.vz) }); c.drown = (c.drown || 0) + DT; c.vx *= .965; c.vz *= .965; c.y = Math.max(c.y, -.75); if (c.drown > 1.7) return this.rescue('water'); } else c.drown = 0;
    c.v = c.vx * gx + c.vz * gz; c.roll = (c.roll || 0) + (i.brake ? 0 : c.v * DT); c.gas = Math.abs(gas); c.brakes = (gas < 0 && c.v > .5) || i.brake;
    this.still = Math.abs(gas) > .5 && hyp(c.x - X, c.z - Z) < .006 ? this.still + DT : 0; if (this.still > 3) this.rescue('stuck');
  }
  edge(c) { const [x0, x1, z0, z1] = B.box, x = clamp(c.x, x0 + 5, x1 - 5), z = clamp(c.z, z0 + 5, z1 - 5); if (x === c.x && z === c.z) return false; if (x !== c.x) c.vx *= -.3; if (z !== c.z) c.vz *= -.3; c.x = x; c.z = z; this.say('edge'); return true; }

  // --- bicycle
  pedal(c, i) {
    const fx = sin(c.a), fz = cos(c.a), road = roadAt(c.x, c.z), rough = road.gap > 3.4 && !deck(c.x, c.z), top = (i.run ? 10.8 : 7.4) * (rough ? .6 : 1), mu = 9.8 * .72 * this.grip; let f = c.vx * fx + c.vz * fz, s = -c.vx * fz + c.vz * fx; const gas = clamp(i.go, -1, 1), air = c.air > .05;
    if (!air) { if (gas > 0) f += (f < 0 ? 5 : (i.run ? 2.6 : 2) * gas * Math.max(0, 1 - (f / top) ** 2)) * DT; else if (gas < 0) f += f > .3 ? Math.max(-f, -Math.min(4.6, mu) * DT) : -1.6 * Math.max(0, 1 + f / 1.1) * DT; if (i.brake) f -= clamp(f, -Math.min(5.4, mu) * DT, Math.min(5.4, mu) * DT); f *= Math.exp(-DT * ((gas > 0 ? .02 : .13) + (rough ? .35 : 0) + (f > top ? .4 : 0))); f -= clamp(c.slope || 0, -.3, .3) * 5 * DT; if (!gas && Math.abs(f) < .25 && Math.abs(c.slope || 0) < .12) f = 0; }
    const lock = .8 / (1 + (Math.abs(f) / 4.2) ** 1.7); c.steer += clamp(i.turn * lock - c.steer, -3.4 * DT, 3.4 * DT); if (!air) { const most = mu * .8 / Math.max(1.2, Math.abs(f)), want = clamp(-f / 1.05 * Math.tan(c.steer), -most, most); c.w += (want - c.w) * .3; }
    c.a = wrap(c.a + c.w * DT); const gx = sin(c.a), gz = cos(c.a), vx = fx * f - fz * s, vz = fz * f + fx * s; f = vx * gx + vz * gz; s = -vx * gz + vz * gx; if (!air) s -= clamp(s, -mu * DT, mu * DT); c.vx = gx * f - gz * s; c.vz = gz * f + gx * s; const X = c.x, Z = c.z, v0 = hyp(c.vx, c.vz); c.x += c.vx * DT; c.z += c.vz * DT; const fell = height(c, DT, .5); if (fell > 1.2) this.say('land', { hard: fell });
    this.bump(c); this.edge(c); let blow = hyp(v0 * gx * Math.sign(f || 1) - c.vx, v0 * gz * Math.sign(f || 1) - c.vz); // what a wall or a car took away in this one step
    for (const p of this.people) if (p.near < 3 && !p.fall && !p.gate) { const k = boxed(c, p.x, p.z, .24); if (!k) continue; p.sx = (p.sx || 0) + k.nx * 1.2; p.sz = (p.sz || 0) + k.nz * 1.2; if (v0 > 5.5) { this.knock(p, c.vx * .5, c.vz * .5, v0 * .6); blow = Math.max(blow, v0 * .7); } else if (v0 > 1.5) this.shout(p, 'careful'); c.vx *= .9; c.vz *= .9; }
    c.v = c.vx * gx + c.vz * gz; c.roll = (c.roll || 0) + c.v * DT; if (gas > 0) c.crank = (c.crank || 0) + Math.max(1.2, c.v) * DT; c.lean = (c.lean || 0) + (clamp(Math.atan(-c.v * c.w / 9.8), -.6, .6) - (c.lean || 0)) * .14; c.gas = gas; c.brakes = gas < 0 && c.v > .5 || i.brake;
    if (blow > 3.4 || fell > 6) return this.spill(c, blow, v0 * gx, v0 * gz);
    if (!deck(c.x, c.z) && ht(c.x, c.z) < -.25 && c.y < 1) { if (!c.drown) this.say('water', { hard: v0 }); c.drown = (c.drown || 0) + DT; c.vx *= .94; c.vz *= .94; c.y = Math.max(c.y, -.5); if (c.drown > 1.2) return this.rescue('water'); } else c.drown = 0;
    this.still = Math.abs(gas) > .5 && hyp(c.x - X, c.z - Z) < .004 ? this.still + DT : 0; if (this.still > 3) this.rescue('stuck');
  }
  /** Off the saddle after a blow: the rider flies on, the bicycle falls over. */
  spill(c, hard, vx, vz) { const m = this.me; this.ride = null; Object.assign(m, { x: c.x, z: c.z, y: (c.y || 0) + .3, a: c.a, v: 0, vy: 0 }); const p = push(m.x, m.z, .34, m.y); if (p) [m.x, m.z] = p; this.lay(c); this.say('bump', { hard, x: c.x, z: c.z, mine: true }); this.knock(m, vx * .45, vz * .45, Math.min(9, hard)); this.say('out', { what: c }); }
  lay(c) { c.down = 1; c.lean = 0; c.steer = 0; c.w = (this.rand() - .5) * 3; c.v = 0; this.awake.add(c); }

  // --- boat
  sail(c, i) {
    const fx = sin(c.a), fz = cos(c.a); let f = c.vx * fx + c.vz * fz, s = -c.vx * fz + c.vz * fx;
    f += (i.brake ? 0 : i.go > 0 ? 5 * i.go : 2.6 * i.go) * DT; f *= Math.exp(-DT * (.28 + Math.abs(f) * .012 + (i.brake ? 1.5 : 0))); s *= Math.exp(-DT * 1.1);
    c.steer += (i.turn - c.steer) * .06; const want = -c.steer * (.25 + Math.min(1, Math.abs(f) / 7) * .75) * (f < -.3 ? -1 : 1); c.w += (want - c.w) * .12; c.a = wrap(c.a + c.w * DT); const gx = sin(c.a), gz = cos(c.a); c.vx = gx * f - gz * s; c.vz = gz * f + gx * s;
    const X = c.x, Z = c.z; c.x += c.vx * DT; c.z += c.vz * DT;
    for (const t of [2.2, -2, 0]) { const px = c.x + gx * t, pz = c.z + gz * t, d = ht(px, pz); if (d > -.45) { const nx = ht(px + 1.5, pz) - ht(px - 1.5, pz), nz = ht(px, pz + 1.5) - ht(px, pz - 1.5), l = hyp(nx, nz) || 1, k = Math.min(.25, (d + .45) * .5); c.x -= nx / l * k; c.z -= nz / l * k; const h = strike(c, null, px, pz, -nx / l, -nz / l, { bounce: .1, rub: .2 }); if (h > 1.4) this.say('bump', { hard: h, x: px, z: pz, mine: true }); } }
    this.bump(c); this.edge(c); if (ht(c.x, c.z) > -.1) { c.x = X; c.z = Z; c.vx *= -.2; c.vz *= -.2; } c.v = c.vx * gx + c.vz * gz; c.y = 0; c.g = 0;
  }

  // --- trams, trolleybuses and buses
  /** A point of the way a bus takes, moved over while it goes round something. */
  path(t, s) { const l = B.transit[t.line], q = lane(l, clamp(s, 0, l.len)); if (t.shift) { q.x += cos(q.a) * t.shift; q.z -= sin(q.a) * t.shift; } return q; }
  placeTram(t) {
    const l = B.transit[t.line], K = LINER[t.kind];
    if (t.kind === 'tram') t.at = TRAM.cars.map(d => { const f = along(l, clamp(t.s - d - .4, 0, l.len)), b = along(l, clamp(t.s - d - 6.6, 0, l.len)); return { x: (f.x + b.x) / 2, z: (f.z + b.z) / 2, y: (f.y + b.y) / 2, a: Math.atan2(f.x - b.x, f.z - b.z), p: Math.atan2(f.y - b.y, 6.2) }; });
    else { const f = this.path(t, t.s - K.axle[0]), b = this.path(t, t.s - K.axle[1]), a = Math.atan2(f.x - b.x, f.z - b.z), o = K.axle[0] - K.L, F = t.live ? floor(f.x, f.z, f.y + 1) : f.y, R = t.live ? floor(b.x, b.z, b.y + 1) : b.y, p = Math.atan2(F - R, K.axle[1] - K.axle[0]); t.steer = wrap(f.a - a); t.at = [{ x: f.x + sin(a) * o, z: f.z + cos(a) * o, y: F + Math.tan(p) * o, a, p }]; }
    const q = t.at[0]; t.x = q.x; t.z = q.z; t.y = q.y; t.a = q.a;
    if (t.live) t.body = t.at.map((q, k) => Object.assign(t.body?.[k] || { kind: t.kind, part: k + 1, L: K.L, W: K.W, m: K.m, I: 2e6, w: 0, tram: t }, { x: q.x, z: q.z, y: q.y, a: q.a, vx: sin(q.a) * t.v, vz: cos(q.a) * t.v, w: 0 }));
  }
  /** Is there room on the street for a bus that comes into view? */
  room(t) { const q = t.at[0], K = LINER[t.kind], b = { ...q, L: K.L + 2, W: K.W + .3 }; for (const o of this.bodies(q.x, q.z, K.L + 6)) if (o.tram !== t && meet(b, o)) return false; return hyp(q.x - this.me.x, q.z - this.me.z) > K.L + 4; }
  rollTrams(i, first = false) {
    const m = this.at; for (const t of this.trams) {
      const d = hyp(t.x - m.x, t.z - m.z), road = t.kind !== 'tram', was = t.live; if (road && !was && d < 400 && t !== this.ride) { if (first || d > 170) this.placeTram(t); t.live = (first || d > 170) && this.room(t); } else t.live = d < 420 || t === this.ride;
      if (t.live !== !!was) this.rolling = this.trams.filter(t => t.live); if (t.live) { if (!t.body) { if (road) t.v = 6; this.placeTram(t); } if (!first) this.rollTram(t, t === this.ride ? i : null); continue; }
      if (was) { t.shift = 0; t.round = 0; t.wait = 0; this.yield_(t); }
      const l = B.transit[t.line]; t.body = null; t.door = 0; t.v = 6; if (first) continue; t.s += 6 * DT; if (t.s > l.len - 1) this.turn(t); if ((this.ids + t.id + Math.round(this.t * 60)) % 30 === 0) this.placeTram(t); // far away only the timetable runs
    }
  }
  ring(t) { if (t.bell > this.t) return; t.bell = this.t + 2.5; if (t.kind === 'tram') this.say('bell', { x: t.x, z: t.z }); else if (t.block === this.at || t === this.ride) this.say('honk', { x: t.x, z: t.z }); }
  /** Gives back every crossing that it holds. */
  /** Takes a crossing without lights. Whoever has it keeps it while he moves; if he stands there for four seconds, the next one who has waited long may have it. (When everybody who had waited simply took it, four cars at one crossing took it from each other sixty times a second and nobody went.) */
  take(n, c) { if (this.taken.get(n) !== c) { this.taken.set(n, c); c.took = this.t; } }
  yield_(t) { for (const [n, h] of this.taken) if (h === t) this.taken.delete(n); }
  turn(t) { this.yield_(t); t.line = B.transit[t.line].back; t.s = 22; t.next = 0; t.served = -1; t.end = 0; t.n = 0; t.shift = 0; t.on = 4 + this.rand() * 9 | 0; }
  /** How far a bus may go before a red light, or a crossing that somebody else has taken. */
  allowed(t, l, ahead = 99) {
    let most = 999; t.red = t.held = false; t.n ||= 0; const now = this.now / 1000 + this.t, N = l.nodes || []; while (N[t.n] && N[t.n].s < t.s - 9) { const n = N[t.n++].n; if (this.taken.get(n) === t) this.taken.delete(n); }
    for (const p of this.passes(l)) { const left = p.stop - t.s; if (left < -1.5 || left > 60) continue; const c = state(p.J, p.key, now), can = left > t.v * t.v / (t.kind === 'tram' ? 4.4 : 5); /* whoever cannot stop any more is over the line within the three seconds of amber: at 11 m/s a tram has 27 m for either */ if (c === 'red' || can && (c === 'amber' || !this.mayGo(p.J.mv.get(p.key), p.J, t, (t.body?.length || 1) * LINER[t.kind].L))) { t.red = true; most = Math.min(most, left - .6); } }
    for (let k = t.n; k < N.length && N[k].s < t.s + 46; k++) { const { n, before, s, w, a, hold } = N[k], left = s - t.s, stop = left - w * .5 - 3.6, g = B.signal.get(n);
      if (g?.rec) continue; if (g) { if (B.signal.get(before) !== g && stop > -1.5) { const c = lamp(g, a, now); if (c === 'red' || c === 'amber' && stop > t.v * t.v / 5) { t.red = true; most = Math.min(most, stop - .4); } } }
      else if (hold && left > 0) { const h = this.taken.get(n), mine = left < Math.max(12, 5 + t.v * t.v / 6); /* a taken crossing is seen from as far as the brakes need, and a free one is taken from as far as it could no longer stop: at 12 m/s that is thirty metres and not twelve, or the bus ends up in the middle of it, nose to nose with whoever had it */ if (!mine && (!h || h === t)) continue; if (ahead < left - w * .5 - 1) { if (h === t) this.taken.delete(n); } /* somebody stands between it and the crossing: it is his to take first, or the two wait for each other for ever */ else if (!h || h === t || h.dead || h.hit !== undefined || h.v < .5 && this.t - h.took > (h.line === undefined ? 1.5 : t.wait > 5 ? 4 : 1e9)) { if (mine) this.take(n, t); } else { most = Math.min(most, stop); if (stop < 2) t.held = true; } } } // a car that took the crossing and stands there waits for the tram to pass: the tram does not wait for it (what really stands in its way it sees anyhow)
    return most;
  }
  /** Where a line goes through the described crossings: [{ J, key: the way FROM>TO it takes, stop: how far along the line its nose waits at red }]. Found once for each line. */
  passes(l) {
    return l.cross ||= B.cross.flatMap(J => { const out = [], near = (x, z) => J.nodes.some(n => hyp(B.at[n][0] - x, B.at[n][1] - z) < 9) || J.inner.some(e => project(e, x, z).d < 9); let s0 = -1;
      for (let s = 0; s <= l.len + 2; s += 2) { const q = along(l, Math.min(s, l.len)), on = s <= l.len && hyp(q.x - J.x, q.z - J.z) < J.r + 80 && near(q.x, q.z); if (on && s0 < 0) s0 = s; if (!on && s0 >= 0) { const a = along(l, Math.max(0, s0 - 4)).a, b = along(l, Math.min(l.len, s + 2)).a, by = (h, arms) => Object.entries(arms).map(([k, v]) => [k, Math.abs(wrap(v * Math.PI / 180 - h))]).sort((p, q) => p[1] - q[1])[0], from = by(wrap(a + Math.PI), J.arms), to = by(b, J.arms);
        if (from[1] < 1 && to[1] < 1 && from[0] !== to[0]) { let stop = s0 - 1, least = 6; for (const p of J.in.values()) if (p.arm === from[0]) { const o = side(along(p.e, p.d > 0 ? p.e.len - p.stop : p.stop), p.d * (p.offs.reduce((a, b) => a + b, 0) / (p.offs.length || 1))); for (let u = Math.max(0, s0 - 50); u < s0 + 12; u++) { const q = along(l, u), d = hyp(q.x - o.x, q.z - o.z); if (d < least) { least = d; stop = u; } } } out.push({ J, key: from[0] + '>' + to[0], stop, s0, s1: s - 2 }); } s0 = -1; } }
      return out; });
  }
  /** `hand`: the keys of the player who sits in it. Left alone for a moment, the driver goes on by the timetable. */
  rollTram(t, hand) {
    const l = B.transit[t.line], K = LINER[t.kind], road = t.kind !== 'tram', stop = l.stops.findIndex(s => s.s + l.nose > t.s - 2 && s.s < t.s + 400), next = l.stops[stop], gap = next ? next.s + l.nose - t.s : 999, v0 = t.v; if (hand) t.idle = hand.go || hand.brake ? 0 : (t.idle || 0) + DT; const i = hand && !(t.idle > 2.5) ? hand : null; if (hand && !i && !t.auto) this.say('auto'); t.auto = !!hand && !i;
    const bend = Math.abs(wrap(this.path(t, t.s + (road ? 7 : 12)).a - t.a)), pace = K.pace * (road && this.grip < .5 ? .72 : 1); let want = Math.max(road ? 3 : 0, pace - bend * (road ? 9 : 11)); if (road) want = Math.min(want, Math.max(4, pace - Math.abs(wrap(this.path(t, t.s + 20).a - t.a)) * 6));
    const ahead = this.ahead(t, 7 + Math.max(t.v * 1.9, t.v * t.v / (road ? 5.4 : 4.2))), far = t.free = this.allowed(t, l, ahead), lead = road && t.block ? Math.max(0, (t.block.vx || 0) * sin(t.a) + (t.block.vz || 0) * cos(t.a)) : 0;
    if (i) { t.v += (i.go > 0 && !i.brake ? 1.7 * i.go * Math.max(0, 1 - t.v / K.top) : i.go < 0 || i.brake ? -3.4 : -.12) * DT; if (t.v > 12 - bend * 9 && bend > .25) t.v -= 4 * DT; if (ahead < 24 && t.v > 1) this.ring(t); if (t.block?.tram && ahead < 3) t.v = Math.min(t.v, .5); }
    else { if (t.hold > 0) { t.hold -= DT; want = 0; } else if (next && gap < 45 && t.next !== stop + 1) want = Math.min(want, Math.max(gap > .6 ? .8 : 0, Math.sqrt(Math.max(0, 2 * 1.3 * (gap - .5))))); if (far < 99) want = Math.min(want, Math.sqrt(Math.max(0, 2.4 * far))); if (ahead < 99) { want = Math.min(want, Math.max(0, (ahead - 4) * .8 + lead * .9), Math.sqrt(Math.max(0, (road ? 5.4 : 4.2) * (ahead - 4.5) + lead * lead * .3))); /* never faster than its brakes can still stop it before whoever stands there */ if (ahead < 14 && t.v > 2 && !t.block?.tram) this.ring(t); } t.v += clamp(want - t.v, -(want < t.v - 3 ? (road ? 7 : 4.5) : road ? 4 : 3) * DT, 1.3 * DT); /* far too fast for what is ahead: an emergency stop, harder than a stop at a halt */ if (ahead < 99 && t.block && t.block.uid !== undefined && t.block !== this.me) t.v = Math.min(t.v, Math.max(2, Math.sqrt(20 * Math.max(0, ahead - (road ? 1.4 : 1))))); /* somebody steps out right before the bumper: the driver stands on the brake with everything there is, and what is left of the speed pushes and does not knock down */ if (next && gap < .8 && t.next !== stop + 1 && t.v < .9) { t.v = 0; t.hold = 8; t.next = stop + 1; } }
    t.v = Math.max(0, t.v); t.s += t.v * DT; t.jolt = (t.v - v0) / DT; t.roll = (t.roll || 0) + t.v * DT; t.brakes = t.v < v0 - 1e-4 || t.v < .3; t.wait = t.v < .1 && (ahead < 8 || t.held) && !t.red ? (t.wait || 0) + DT : 0; // also before a crossing that somebody took and does not leave
    if (road) { if (t.wait > 5 && t.block && !t.block.tram && !(lead > .5) && (t.block.kind === 'car' || t.block.kind === 'bike' || t.block.hit !== undefined)) t.round = 9; const to = t.round > 0 ? 2.9 : 0; if (t.round > 0) t.round -= DT; t.shift += clamp(to - t.shift, -1, 1) * DT * Math.min(1.4, .3 + t.v); if (Math.abs(t.shift) < .01 && !to) t.shift = 0; const c = next && t.next !== stop + 1 && gap < 60 || t.hold > 0 ? -1 : bend > .3 ? -Math.sign(wrap(this.path(t, t.s + 9).a - t.a)) : 0; t.blink = -c; }
    const here = next && Math.abs(gap) < 9 && t.v < .15; t.door += clamp((here ? 1 : 0) - t.door, -DT * 1.4, DT * 1.4);
    if (here && t.door > .95 && t.served !== stop) { t.served = stop; if (hand) { t.next = stop + 1; t.hold = Math.max(t.hold, i ? 0 : 7); } const off = Math.min(t.on, this.rand() * 3.6 | 0); t.on -= off; if (hyp(t.x - this.at.x, t.z - this.at.z) < 260) for (let k = 0; k < off; k++) this.alight(t, k); let n = 0; for (const p of this.people) if (p.wait && !p.board && hyp(p.x - t.x, p.z - t.z) < 45 && (p.wait.n === t.line || cos(p.wait.spot.a - t.a) > .5)) { p.board = t; n++; } if (n) t.hold = Math.max(t.hold, 9); if (hand) { const more = this.rand() * 3 | 0; this.carried += more; t.on += more; t.got = more; t.from = next; } else t.on += this.rand() * 3 | 0; }
    if (hand && t.ask && here && t.door > .9 && t.hold < 4) return this.use(); if (hand && t.from && !here && t.door < .3) { this.say('board', { n: t.got, stop: t.from }); t.from = null; } if (!hand) t.from = null; // told when the doors have closed: only then is it known who got in
    if (t.s > l.len - 1) { t.end = (t.end || 0) + DT; t.s = l.len - 1; t.v = 0; if (hand && t.end < DT * 1.5) this.say('terminus'); if (t.end > (hand ? 2 : .5)) { this.turn(t); if (hand) this.say('turn'); } }
    this.placeTram(t); if (t.v > .2) for (const b of t.body) this.shove(b, K.L + 4, t === this.ride, h => { t.v *= 1 - Math.min(.2, h * .012); });
    if (t.v > 1) for (const b of t.body) { for (const p of this.people) if (p.near < 80 && !p.gate) this.run(b, p); if (!this.ride) this.run(b, this.me); }
  }
  /** Something heavy on rails pushes whatever stands in its way; `felt` is told how hard. */
  shove(b, r, mine, felt) { for (const o of this.bodies(b.x, b.z, r)) if (!o.part) { if (o.kind === 'parked') { if (meet(b, o)) this.awake.add(this.unpark(o)); } else { const h = pair(b, o, (h, x, z) => h > .9 && this.say('bump', { hard: h, x, z, mine: mine || o === this.ride })); if (h > .5) { this.wake(o, h, mine ? this.ride : b); felt?.(h); } } } }
  /** The places before the doors where people get in and out. */
  doors(t, o = .4) { if (t.kind === 'tram') return t.at; const q = t.at[0], K = LINER[t.kind]; return K.doors.map(d => ({ ...side({ x: q.x + sin(q.a) * d, z: q.z + cos(q.a) * d, a: q.a }, K.W + o), a: q.a })); }
  /** How far the nose is from somebody on the way. */
  ahead(t, far) {
    let best = 99; const before = t.block; t.block = null; const road = t.kind !== 'tram', pts = [], from = road ? 1.4 : 1; for (let d = from; d < far; d += 1.5) { const q = this.path(t, t.s + d); pts.push([q.x, q.z, d]); }
    const test = (c, tram, r = tram ? 1.7 : road ? 1.95 : 2.2, who = c) => { /* a tram is 1.12 wide to each side and a car nearly one metre: nearer than their sum it would be clipped unseen */ if (Math.abs(c.x - t.x) > far + 12 || Math.abs(c.z - t.z) > far + 12 || Math.abs((c.y || 0) - t.y) > 4) return; for (const [x, z, d] of pts) if (hyp(x - c.x, z - c.z) < r) { if (d < best) { best = d; t.block = tram ? { ...c, tram } : who; } break; } };
    if (this.ride !== t) test(this.at); for (const c of this.loose) if ((c.kind === 'car' || road && c.kind === 'bike') && c !== this.ride) test(c); for (const c of this.traffic) { test(c); if (road) for (const k of [-1.7, 1.7]) test({ x: c.x + sin(c.a) * k, z: c.z + cos(c.a) * k, y: c.y }, null, 1.8, c); } for (const p of this.people) if (p.near < 420 && !p.gate && !p.board && (road || !p.fall)) { test(p, null, road ? 1.55 : 1.3); if (p.v > .6) for (const k of [1, 2]) test({ x: p.x + sin(p.a) * p.v * k, z: p.z + cos(p.a) * p.v * k, y: p.y }, null, road ? 1.3 : 1.1, p); } /* a tram brakes too for whoever is on its rails; and all of them for where he will be in a second or two */
    if ((t.wait || 0) > 18 && !(t.thru > 0)) { let o = before?.tram, least = t.id, n = 0; while (o && o !== t && n++ < 6) { least = Math.min(least, o.id); o = o.v < .1 && !(o.thru > 0) ? o.block?.tram : null; } if (o === t && least === t.id) t.thru = 8; } // a ring of trams and buses that wait for each other (a bus that turned over the rails, nose to nose with the tram): the one with the least number goes, and for these seconds it does not see the others. A queue is no ring, and nobody in it goes through the one before
    if (t.thru > 0) t.thru -= DT; else for (const o of this.rolling) if (o !== t) for (const q of o.body) for (const k of [-.84, 0, .84]) test({ x: q.x + sin(q.a) * k * q.L, z: q.z + cos(q.a) * k * q.L, y: q.y, vx: q.vx, vz: q.vz }, o, road && o.kind !== 'tram' ? 2.05 : 1.7); return best;
  }

  // --- trains
  /** The clock says where every train is (trains.js); here is what it meets. Only carriages near the player have a body. */
  rollTrains() {
    const m = this.at; this.trains = onTheWay(this.now + this.t * 1000); this.wagons = [];
    if (!this.beside_ || this.t > this.beside_.t + .5 || hyp(m.x - this.beside_.x, m.z - this.beside_.z) > 30) this.beside_ = { t: this.t, x: m.x, z: m.z, on: Object.entries(B.track).map(([track, l]) => ({ track, ...project(l, m.x, m.z) })).filter(q => q.d < 190) };
    for (const { track, s } of this.beside_.on) for (const t of this.trains) if (t.track === track && s > t.s - t.len - 190 && s < t.s + 190) {
      const l = carriages(t, s - 110, s + 110).flatMap(c => boxes(c, t.v)); this.wagons.push(...l); if (t.v < .05) continue;
      for (const b of l) { this.shove(b, b.L + 4, false); for (const p of this.people) if (p.near < 110 && !p.gate && !p.in) this.hurl(b, p, t.v); if (!this.ride) this.hurl(b, this.me, t.v); }
      const c = this.ride && this.ride.kind !== 'boat' ? this.ride : this.me, on = tracksAt(c.x, c.z, 2.7).find(q => q.track === track && q.s > t.s && t.till(q.s) < 8); if (on && Math.abs((c.y || 0) - on.y) < 2 && !(this.horned.get(t.no) > this.t)) { this.horned.set(t.no, this.t + 4); const n = along(B.track[track], t.s); this.say('horn', { x: n.x, z: n.z, left: t.till(on.s) }); }
    }
  }
  /** A train throws whoever it hits off the rails, never along them. */
  hurl(b, p, v) { const k = Math.abs(p.x - b.x) < 7 && Math.abs(p.z - b.z) < 7 && Math.abs((p.y || 0) - b.y) < 1.7 && boxed(b, p.x, p.z, .3); if (!k) return; const o = -(p.x - b.x) * cos(b.a) + (p.z - b.z) * sin(b.a), side = o < 0 ? -1 : 1, X = -cos(b.a) * side, Z = sin(b.a) * side; if (v < 2.4 || p.fall || k.nx * sin(b.a) + k.nz * cos(b.a) < .5) { p.x += k.nx * k.deep; p.z += k.nz * k.deep; if (p.fall) { p.fall.vx = X * 4; p.fall.vz = Z * 4; } return; } this.knock(p, X * 6 + b.vx * .3, Z * 6 + b.vz * .3, Math.min(v, 14)); }
  // --- traffic
  lane(c, s) { const e = c.e, q = along(e, c.dir > 0 ? s : e.len - s); if (c.dir < 0) q.a += Math.PI; return { ...side(q, c.off - (c.round > 0 ? 2.7 : 0) + (c.aside > 0 ? 2.6 : 0) + (c.pull || 0)), y: q.y, a: q.a }; }
  offset(e, r) { return e.one ? (e.w > 6 ? (r < .5 ? -1 : 1) * e.w / 4 : 0) : e.w > 12.4 ? (r < .5 ? e.w * .125 : e.w * .375) : e.w / 4; }
  /** The offset a car takes when it enters a street: its lane, if a described crossing is near; the same side of a wide one-way street while it goes through one; else by the width. `pk` counts the streets of its way through the crossing, 0 the one that leads in. */
  into(c, e, pk) { const m = c.mv, p = m?.ap; if (m && pk === 0 && p.e === e && e.len - p.stop < 75) return p.offs[c.ln]; if (m && pk > 0) return m.off[c.ln][pk]; const two = e => e.one ? e.w > 6 : e.w > 12.4; if (c.e && c.e !== e && c.off !== undefined && two(e) && two(c.e)) { const right = c.e.one ? c.off > 0 : c.off > c.e.w * .25; return e.one ? (right ? 1 : -1) * e.w / 4 : e.w * (right ? .375 : .125); } /* from two lanes into two lanes a car stays in its own: a crossing may have put it in the other one than it would have chosen, and a jump across at the next corner lands in the side of the bus there */ return this.offset(e, c.r); }
  /** ...and where it really drives s metres along that street: squeezed to the right where another carriageway runs too near on the left. */
  fit(c, e, pk, s, off) { return e.lo ? keep(e, s, off, c.mv && pk === 0 ? c.ln : off > 0 && e.w > 6 ? 1 : 0) : off; }
  /** How far to the right of the middle of street e, driven in direction dir, the point x, z lies. */
  lateral(e, dir, x, z) { const q = along(e, project(e, x, z).s), a = q.a + (dir < 0 ? Math.PI : 0); return -(x - q.x) * cos(a) + (z - q.z) * sin(a); }
  /** A driver who comes to a described crossing by approach p settles which way to go, and so which lane to take: the way of the route (it stands at place k there) if a lane allows it, else any allowed one. */
  pick(c, p, k, here) {
    if (c.way && c.goal && k === c.way.length - 1) { if ((c.dir > 0 ? c.end : p.e.len - c.end) < p.e.len - p.stop - 8) return; c.goal = null; c.way = null; } // a door beyond the stop line is no place to park
    let m = c.way && k !== undefined ? p.mv.find(m => m.steps.every(([e, d], i) => !i || c.way[k + i]?.[0] === e && c.way[k + i][1] === d)) : null;
    // a car that is put back on the street right before the line (after a bump) goes where the lane it stands in goes, whatever it had in mind
    let ln = -1, mv = p.mv; if (here && p.offs.length > 1 && (c.dir > 0 ? p.e.len - c.s : c.s) - p.stop < 25) { const t = this.lateral(p.e, p.d, c.x, c.z); ln = 0; p.offs.forEach((v, i) => { if (Math.abs(v - t) < Math.abs(p.offs[ln] - t)) ln = i; }); const fit = mv.filter(m => m.lanes.includes(ln)); if (fit.length) mv = fit; else ln = -1; if (m && ln >= 0 && !m.lanes.includes(ln)) m = null; }
    if (!m && mv.length) { if (c.way) { c.way = null; c.goal = null; c.again = true; } const w = mv.map(m => (m.ex.e.rank < 5 ? 4 : 1) * (m.turn === 'through' ? 2 : 1)); let r = this.rand() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++; m = mv[i]; }
    if (m) { c.mv = m; c.ln = ln >= 0 ? ln : m.lanes[Math.min(m.lanes.length - 1, c.r * m.lanes.length | 0)]; c.tk = m.tk[c.ln]; c.in = false; }
  }
  /** The lines through described crossings that car c is on, each with the metres it has gone past that stop line: the crossing it is leaving and the one it is coming to (two that stand close have both). `sure`: only where it has already crossed the line. */
  lines(c, sure) { const r = []; if (c.wk) { const m = c.wk.m; r.push([c.wk, m.from[m.steps.length - 1] + c.s]); } if (c.tk && c.pk >= 0 && (!sure || c.in || c.pk > 0)) r.push([c.tk, c.tk.m.from[c.pk] + c.s]); return r; }
  /** May a driver with green cross the stop line of crossing J now? Not while somebody whose way crosses his is still in the middle; not when cars stand where he must go; and whoever turns left lets through those who come towards him. */
  mayGo(m, J, c, L = c.L) {
    const now = this.now / 1000 + this.t;
    for (const o of this.traffic) { if (o === c || o.hit !== undefined) continue; const b = o.was?.J === J ? o.was : o.mv?.J === J && (o.pk > 0 || o.in) ? o.mv : null;
      if (b) { const z = b.meet.get(m.key); if (z && b.from[o.was ? b.steps.length - 1 : o.pk] + o.s < z[1] + o.L + 1.5 || o.v < .5 && m.steps.some(([e, d]) => e === o.e && d === o.dir)) return false; } // still before the place where the ways part
      else if (o.mv?.J === J && o.pk === 0 && m.gives.has(o.mv.key) && !o.hold && o.e.len - o.s - o.mv.ap.stop - o.L < Math.max(o.v, 4) * 6 + 6 && state(J, o.mv.key, now) !== 'red') return false;
      if (o.e === m.ex.e && o.dir === m.ex.d && o.v < .5 && o.s - o.L < 2 * L + 3) return false; }
    // a short way out that ends at the next stop line holds only so many: those who stand there and those who are on their way there
    const x = m.ex, q = B.app.get(way(x.e, x.d)); if (q && x.e.len - q.stop < 60) { let room = x.e.len - q.stop - 1; for (const o of this.traffic) if (o !== c && (o.e === x.e && o.dir === x.d ? !o.in && !(o.v > 2 && o.mv && state(q.J, o.mv.key, now + 6) === 'green' && state(q.J, o.mv.key, now) === 'green') : o.mv?.J === J && (o.pk > 0 || o.in) && o.mv.ex === x)) room -= 2 * o.L + 2.2; if (room < 2 * L + 2.2) { // no room behind the next stop line. A tram or a bus is longer than such a street: it goes when the street is empty and its light at the far end stays green long enough to drive straight through
        const p = c.line !== undefined && room > x.e.len - q.stop - 1.1 ? this.passes(B.transit[c.line]).find(p => p.J === q.J && p.stop > c.s) : null; if (!p || state(q.J, p.key, now) !== 'green' || state(q.J, p.key, now + 8) !== 'green') return false; } }
    for (const t of this.rolling) if (t !== c) for (const p of this.passes(B.transit[t.line])) if (p.J === J) { const left = p.stop - t.s, long = (t.body?.length || 1) * LINER[t.kind].L * 2 + 3; if (m.foes.has(p.key)) { const z = J.mv.get(p.key).meet.get(m.key); if (left < -.5 && -left - long < z[1] + 1.5) return false; if (left >= -.5 && m.gives.has(p.key) && left < Math.max(t.v, 4) * 6 + 6 && state(J, p.key, now) !== 'red') return false; }
      if (t.kind === 'tram' && c.line === undefined && c.ln !== undefined && m.tk[c.ln] && !J.mv.get(p.key)?.gives.has(m.key)) { /* not before a tram that turns left and waits for this very car */ const z = this.rails(m.tk[c.ln], B.transit[t.line], p); if (z && -left - long < z[1] + 2 && left < Math.max(t.v, 4) * 6 + 6 && (left < -.5 || state(J, p.key, now) !== 'red')) return false; } } // the tram goes first where its rails cross the lane inside the crossing, also when both have green from the same street. This knows the lanes of the cars only: a bus or another tram whose own way goes over those rails has no such rule yet, and neither has a lane that starts beside the rails and is cut off by the tram's turn
    return true;
  }
  /** Where a lane's line through a crossing comes within a car's width of the rails of a tram line: metres past the car's stop line, metres past the tram's. Nothing for a lane that lies on those rails from its line on: there one follows the other. */
  rails(tk, l, p) { tk.rail ||= new Map(); const k = B.transit.indexOf(l) + ':' + p.stop; if (tk.rail.has(k)) return tk.rail.get(k); const R = []; for (let s = Math.max(0, p.stop - 6); s < p.stop + 90 && s <= l.len; s += 1.5) { const q = lane(l, s); R.push([q.x, q.z, s - p.stop]); }
    const near = (P, d) => { let b = null; for (const r of R) { const h = hyp(P[0] - r[0], P[1] - r[1]); if (h < d) { d = h; b = r; } } return b; }; let z = null; if (!near(tk.pts[0], 2.6)) for (const P of tk.pts) { const r = near(P, 2.3); if (r) { z = [P[2] - 1, r[2] - 2]; break; } } tk.rail.set(k, z); return z; }
  open(e) { return e.ok ??= [0, e.len].every(s => { const q = along(e, s); return finished(q.x, q.z, 12); }); }
  /** Half the width of the widest street that meets street e at crossing n. */
  mouth(n, e) { let w = 0; for (const [k] of B.all[n]) if (k !== e && k.cls !== 'service') w = Math.max(w, k.w); return (w || e.w) / 2; }
  /** How far the way turns from the end of street e to the beginning of street k: more than zero is to the left. */
  bend(e, dir, k, d) { return wrap(this.lane({ e: k, dir: d, off: 0 }, Math.min(2, k.len)).a - this.lane({ e, dir, off: 0 }, e.len).a); }
  ways(n, e, dir) { const w = B.out[n].filter(([k]) => k !== e && k.p.length && this.open(k)); if (dir === undefined || w.length < 2) return w; const a = this.lane({ e, dir, off: 0 }, e.len).a, soft = w.filter(([k, d]) => Math.abs(wrap(this.lane({ e: k, dir: d, off: 0 }, Math.min(2, k.len)).a - a)) < 2.5); return soft.length ? soft : w; } // nobody turns back on himself where the two halves of a divided street meet, unless there is no other way
  streets() { const m = this.at, i = Math.floor(m.x / B.tile), j = Math.floor(m.z / B.tile), key = i + '_' + j; if (this.streetKey === key) return this.streetList; const all = new Set(); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const e of B.by.get((i + a) + '_' + (j + b)) || []) if (e.cls !== 'service' && e.cls !== 'living_street' && e.len > 24 && this.open(e)) all.add(e); this.streetKey = key; return this.streetList = [...all]; }
  makeCar(o) { const c = weigh({ kind: 'traffic', id: ++this.ids, v: 5, wait: 0, steer: 0, r: this.rand(), type: this.rand() < .1 ? 3 : this.rand() * 3 | 0, paint: this.rand() * 12 | 0, dents: [], ...o }); c.off = this.offset(c.e, c.r); return c; }
  spawnCar(from, to) {
    const m = this.at, list = this.streets(), wide = this.rand() < .7, e = list[this.rand() * list.length | 0]; if (!e || (wide && e.rank > 5)) return; const s = 4 + this.rand() * (e.len - 8), q0 = along(e, s), d0 = hyp(q0.x - m.x, q0.z - m.z); if (d0 < from || d0 > to) return; const dir = e.one || this.rand() < .5 ? 1 : -1, c = this.makeCar({ e, dir, s });
    const q = this.lane(c, dir > 0 ? s : c.s = e.len - s); if (this.traffic.some(o => hyp(o.x - q.x, o.z - q.z) < 13)) return; for (const b of this.bodies(q.x, q.z, 9)) if (b.part || b === this.ride || b.kind === 'car') return;
    Object.assign(c, { x: q.x, z: q.z, a: q.a, y: floor(q.x, q.z, q.y + 1) }); c.g = c.y; this.send(c, this.rand() < .3); this.traffic.push(c);
  }
  /** Gives a driver somewhere to go: a house or a shop nearby where the car will be left, or the far side of the city. */
  send(c, close) {
    const m = this.at; let to = null, goal = null;
    if (close) { const l = this.rand() < .5 ? around('homes', m.x, m.z, 300) : around('poi', m.x, m.z, 300, q => isOpen(q, this.clock)), h = l[this.rand() * l.length | 0]; /* nobody drives to a shut door */ if (h) { const d = h.kind ? { x: h.x, z: h.z } : door(h), r = roadAt(d.x, d.z, e => QUIET.includes(e.cls) && e.drive && e.len > 18 && !e.dirt); if (r.e && hyp(d.x - c.x, d.z - c.z) > 90) { goal = { ...d, poi: h.kind ? h : null, home: h.kind ? null : h }; to = along(r.e, clamp(r.s, 8, r.e.len - 8)); } } }
    if (!to) { const a = this.rand() * 6.283, r = 900 + this.rand() * 2200; to = { x: clamp(m.x + sin(a) * r, B.box[0] + 60, B.box[1] - 60), z: clamp(m.z + cos(a) * r, B.box[2] + 60, B.box[3] - 60) }; }
    const r = find(c.x === undefined ? along(c.e, c.s) : c, to); if (!r) return; const k = r.steps.findIndex(([e, d]) => e === c.e && d === c.dir); if (k < 0) return; c.way = r.steps; c.k = k; c.goal = goal; c.end = r.s1;
  }
  moveCars() {
    const m = this.at; if (this.traffic.length < this.wantCars && this.rand() < .12) this.spawnCar(150, 330);
    const V = this.ride?.kind === 'car' ? hyp(this.ride.vx, this.ride.vz) : 0; if (V > 0) this.ride.horn = Math.max(0, (this.ride.horn || 0) - DT);
    for (const c of this.traffic) {
      const far = hyp(c.x - m.x, c.z - m.z); if (c.hit !== undefined) { this.crashed(c, far); continue; }
      const e = c.e; { const s = project(e, c.x, c.z).s, t = c.dir > 0 ? s : e.len - s; if (t > c.s && t < c.s + 6) c.s = t; } // the count of metres never falls behind the car, or it would turn back for a point it has passed; and never goes back, or a car in a sharp corner would circle before the end of its street for ever
      const left = e.len - c.s, look = 4.5 + c.v * .45, n = c.dir > 0 ? e.b : e.a, n0 = c.dir > 0 ? e.a : e.b, last = c.way && c.k === c.way.length - 1;
      // a described crossing: the driver knows his way through it before he is there, and keeps to it
      if (c.was && (c.s > c.L + 3 || e !== c.was.ex.e)) { c.was = c.wk = null; if (c.again) { c.again = false; this.send(c, false); } }
      if (!c.mv) { const p = B.app.get(way(e, c.dir)); if (p) { this.pick(c, p, c.way ? c.k : undefined, true); c.pk = 0; } } const P = c.mv && c.pk === 0 ? c.mv.ap : null;
      if (P && left - P.stop < 75 && c.to !== P.offs[c.ln]) { c.to = P.offs[c.ln]; c.change = Math.abs(c.to - c.off) > 1.2 ? Math.sign(c.to - c.off) : 0; } if (c.change && Math.abs(c.to - c.off) < .3) c.change = 0; if (c.to !== undefined) { const to = this.fit(c, e, c.pk, c.s, c.to); if (to !== c.off) { const r = (c.wk || c.pk > 0 ? Math.min(5, c.v * .8) : Math.min(3, c.v * (e.lo ? (P ? .9 : .5) : P ? clamp(Math.abs(to - c.off) / Math.max(3, left - P.stop - 8), left - P.stop > 30 ? .12 : .3, .7) : .3))) * DT; /* a car that comes out of a side street thirty metres before the line still has to be in its lane there */ c.off += clamp(to - c.off, -r, r); } } // into its lane in good time, and never sideways while it stands; out of a turn in the middle of a crossing as fast as the wheel allows, to be in lane before the next stop line
      if (!c.next && left < 34 && c.mv && c.pk >= 0) c.next = c.mv.steps[c.pk + 1];
      if (!c.next && left < 34 && !(last && c.goal)) { const w = this.ways(n, e, c.dir), p = c.way?.[c.k + 1]; if (p && w.some(([k, d]) => k === p[0] && d === p[1])) c.next = p; else if (p && p[0].cls === 'service') c.next = p; else if (w.length) { c.way = null; let k = 0, sum = 0; if (e.one && e.w > 6 && w.length > 1 && Math.abs(c.off) > 1) { const ok = w.filter(([k, d]) => this.bend(e, c.dir, k, d) * c.off < .6 * Math.abs(c.off)); if (ok.length) { w.length = 0; w.push(...ok); } } /* from the left lane of a one-way street nobody turns right across the other lane, nor left from the right one */ const wt = w.map(([n]) => n.rank < 5 ? 5 : 1), r = this.rand() * wt.reduce((a, b) => a + b); while (k < w.length - 1 && (sum += wt[k]) < r) k++; c.next = w[k]; } else if (!e.one) c.next = [e, -c.dir]; else c.lost = true; if (c.next && !c.mv) { const p = B.app.get(way(c.next[0], c.next[1])); if (p) { this.pick(c, p, c.way ? c.k + 1 : undefined); c.pk = -1; } } }
      let want = (PACE[e.cls] || 7) * (.88 + c.r * .22) * (this.grip < .5 ? .7 : this.grip < .9 ? .9 : 1); const target = c.s + look <= e.len || !c.next ? this.lane(c, Math.min(e.len, c.s + look)) : this.lane({ e: c.next[0], dir: c.next[1], off: this.fit(c, c.next[0], c.mv ? c.pk + 1 : undefined, c.s + look - e.len, this.into(c, c.next[0], c.mv ? c.pk + 1 : undefined)) }, Math.min(c.next[0].len, c.s + look - e.len));
      const da = wrap(Math.atan2(target.x - c.x, target.z - c.z) - c.a), d = Math.max(2, hyp(target.x - c.x, target.z - c.z));
      if (c.next && left < 24) { const turn = wrap(this.lane({ e: c.next[0], dir: c.next[1], off: 0 }, 2).a - this.lane(c, e.len).a), t = Math.abs(turn); c.blink = t > .5 ? -Math.sign(turn) : 0; if (t > .3) want = Math.min(want, 4.2 + left * .3 * (t > 1 ? 1 : 1.8)); } else if (c.s > 7 && !(last && c.goal)) c.blink = 0;
      if (c.mv) { const m = c.mv, p = m.ap, near = c.pk > 0 || (c.pk < 0 ? left + p.e.len : left) - p.stop < 60; c.blink = c.change || (near ? (m.turn === 'left' ? -1 : m.turn === 'right' ? 1 : 0) : 0); } // first for the change of lane, then for the turn
      want = Math.min(want, 13 - Math.min(9, Math.abs(da) * 13));
      // traffic lights, and at the other crossings whoever came first
      const g = B.signal.get(n), stopAt = left - (e.w * .5 + 3.6), now = this.now / 1000 + this.t; c.red = c.hold = false; c.yield = undefined;
      if (c.mv && c.pk === -1 && !c.mv.minor) { const Q = c.mv.ap, to = left + Q.e.len - Q.stop - c.L - .5; if (to < 60) { const l = state(Q.J, c.mv.key, now); if (l === 'red' || l === 'amber' && to > c.v * c.v / (9 * Math.min(1, this.grip)) - .3) { c.red = true; want = Math.min(want, Math.sqrt(Math.max(0, 5 * (to - .3)))); } } } // the light is seen from the street before: some lines lie fifteen metres after a fork, and nobody stops from 40 km/h in that
      if (P && !c.in && left - P.stop < 40 && Math.abs(this.lateral(e, c.dir, c.x, c.z) - this.fit(c, e, 0, c.s, P.offs[c.ln])) > .8) want = Math.min(want, 4.5); // still on its way into its lane: slowly, to be in it at the line
      if (P) { const s = project(e, c.x + sin(c.a) * c.L, c.z + cos(c.a) * c.L).s, to = e.len - P.stop - (c.dir > 0 ? s : e.len - s) - .5; /* where the nose is, not where the count of metres says */ if (to < -.6) c.in = true; else if (!c.in && to < 60) { const l = c.mv.minor ? 'green' : state(P.J, c.mv.key, now), can = to > c.v * c.v / (9 * Math.min(1, this.grip)) - .3; if (l === 'red' || can && (l === 'amber' || (c.hold = !this.mayGo(c.mv, P.J, c)))) { c.red = true; want = Math.min(want, Math.sqrt(Math.max(0, 5 * (to - .3)))); } } }
      else if (g?.rec) { /* in the middle of a described crossing nobody stops for a light */ }
      else if (g && B.signal.get(n0) !== g && stopAt > -2.5) { const l = lamp(g, this.lane(c, Math.max(0, e.len - 6)).a, now); if (l === 'red' || (l === 'amber' && stopAt > c.v * c.v / 8)) { c.red = true; want = Math.min(want, Math.max(0, Math.sqrt(Math.max(0, 5 * (stopAt - .4))))); } }
      else if (!g && B.out[n].length > 2 && left < 16) { const h = this.taken.get(n); if (!h || h === c || h.dead || h.hit !== undefined || c.wait > 5 && h.v < .5 && this.t - h.took > 4 && h.line === undefined) { if (left < 11) this.take(n, c); } else want = Math.min(want, Math.max(0, (left - this.mouth(n, e) - c.L - 1.6) * .8)); } // waits with its nose out of the street it is about to cross, however wide that one is: a bus must get by
      // two lines of cars that have green together may still cross or join in the middle: whoever is deeper in goes on, the other stops before the place where the lines meet
      for (const [T, mine] of this.lines(c, false)) if (mine + c.L > -12) for (const o of this.traffic) if (o !== c && o.hit === undefined && (o.wk || o.tk)) for (const [U, his] of this.lines(o, true)) { const z = T.meet.get(U); if (!z) continue; const y = U.meet.get(T); if (mine - c.L > z[1] || his - o.L > (y[2] ? y[0] + 2 * c.L + 2 : y[1] + .5)) continue; const a = mine + c.L - z[0], b = his + o.L - y[0]; if (a > b || a === b && c.id < o.id || c.wait > 8 && c.id < o.id) continue; c.yield = o.id; want = Math.min(want, Math.sqrt(Math.max(0, 5 * (-a - 1)))); }
      if (c.hot !== undefined && c.s > 9) { if (this.taken.get(c.hot) === c) this.taken.delete(c.hot); c.hot = undefined; }
      const seen = (o, long, wide = 1.75) => { const X = o.x - c.x, Z = o.z - c.z, f = X * sin(c.a) + Z * cos(c.a); if (f < 0 || f > 8 + c.v * 1.5 + long || Math.abs((o.y || 0) - c.y) > 3) return; const w = Math.abs(-X * cos(c.a) + Z * sin(c.a) - f * Math.tan(clamp(da, -.5, .5)) * .5); if (w < wide) want = Math.min(want, Math.max(0, (f - long - 3.6) * .85)); };
      if (c.wait > 6 && !c.red) c.bold = 3; else if (c.bold > 0) c.bold -= DT; // two cars turning past each other would wait for ever: the bolder one goes
      let q = false; { const off = c.next ? this.fit(c, c.next[0], c.mv ? c.pk + 1 : undefined, 0, this.into(c, c.next[0], c.mv ? c.pk + 1 : undefined)) : 0, mine = c.mv && c.pk <= 0 ? c.mv.ap : null; for (const o of this.traffic) { if (o === c) continue; let gap = o.e === e && o.dir === c.dir ? (o.s > c.s && (Math.abs(o.off - c.off) < 2.3 || o.s - o.L < (e.tight || 0) || mine && c.pk === 0 && o.mv?.ap === mine && o.ln === c.ln || o.s - c.s < 16 && Math.abs(this.lateral(e, c.dir, o.x, o.z) - this.lateral(e, c.dir, c.x, c.z)) < o.W + c.W + .5) ? o.s - c.s : -1) : c.next && o.e === c.next[0] && o.dir === c.next[1] && (Math.abs(o.off - off) < 3 || o.s - o.L < (o.e.tight || 0) || mine && o.mv?.ap === mine && o.pk === 0 && o.ln === c.ln) ? left + o.s : -1; if (gap < 0 && c.tk && c.pk >= 0) { const T = c.tk, his = o.tk === T && o.pk >= 0 ? T.m.from[o.pk] + o.s : o.wk === T ? T.m.from[T.m.steps.length - 1] + o.s : -1e9, mine = T.m.from[c.pk] + c.s; if (his > mine) gap = his - mine; } /* through a described crossing: behind whoever is on the same line, however many short pieces of street lie between the two */ if (gap >= 0 && gap < 40) { const room = Math.max(0, gap - o.L - c.L - 1.5); want = Math.min(want, room * .9, Math.sqrt(7 * room)); if (room < 2.5 && (o.red || o.q)) q = true; } } } // behind whoever drives the same way in the same lane (lanes are more than three metres apart): a second apart. A lane is where a car is going; until it is really there it is also behind whoever it would touch
      for (const o of this.traffic) if (o !== c && Math.abs(o.x - c.x) < 40 && Math.abs(o.z - c.z) < 40 && !(o.hit === undefined && Math.abs(wrap(o.a - c.a)) > (c.bold > 0 ? .6 : 2.2) && (c.wait > 1 || c.bold > 0))) { /* a crashed car is never driven into, however long one has waited behind it */ seen(o, o.L, 1.75 + Math.min(.6, Math.abs(sin(o.a - c.a)) * o.L)); /* a car that stands askew to the lane (in the mouth of a fork) reaches into it with a corner */ if (Math.abs(sin(o.a - c.a)) > .45) for (const k of [-.8, .8]) seen({ x: o.x + sin(o.a) * k * o.L, z: o.z + cos(o.a) * k * o.L, y: o.y }, o.W); } /* a car that stands across the way is as long as it is: its tail in the lane counts */ if (this.ride !== c && !liner(this.ride)) seen(this.ride || m, this.ride ? 2.2 : .8, this.ride ? 1.75 : 1.4); if (c.round > 0) c.round -= DT; else { const w0 = want; for (const o of this.loose) if (o !== this.ride && (o.kind === 'car' || o.kind === 'bike')) seen(o, o.L + .1); if (want < w0 && c.wait > 4) c.round = 5; }
      // nose to nose with a tram, which cannot steer: the car keeps right and creeps past; if even that fails, it is taken away
      if (c.v < .5 && this.rolling.some(t => t.block === c && t.v < .6 && (t.kind === 'tram' ? !((c.red || c.q || c.hold || c.yield !== undefined) && cos(t.a - c.a) > .5) : cos(t.a - c.a) < .2 && !c.red))) { /* not the car that waits for its light on the rails with the tram behind it, nor the one that has just set off on green: both wait */ c.jam = (c.jam || 0) + DT; if (c.jam > 2) c.aside = 5; } else if (c.jam > 0) c.jam -= DT * .5; if (c.aside > 0) { c.aside -= DT; want = Math.min(want, 3); if (c.aside <= .5 && this.rolling.some(t => t.block !== c && t.body.some(q => hyp(q.x - c.x, q.z - c.z) < q.L + c.L + 4))) { c.aside = .5; want = 0; } /* and not back into the side of the tram it made way for: it stands at the kerb until that has passed */ else if (P && !c.in && left - P.stop < 8) want = 0; /* nor over a stop line from beside its lane */ }
      if (!(c.aside > 0)) for (const t of this.rolling) if (Math.abs(t.x - c.x) < 45 && Math.abs(t.z - c.z) < 45) for (const q of t.body) for (const k of q.L > 4 ? [-.9, -.45, 0, .45, .9] : [-.9, 0, .9]) seen({ x: q.x + sin(q.a) * k * q.L, z: q.z + cos(q.a) * k * q.L, y: q.y }, 1.6, cos(q.a - c.a) > .5 ? Math.max(1.75, q.W + c.W + .25) : 1.75); /* beside a tram or a bus that goes the same way a car needs the width of both: where the rails come into its lane it lets the tram go first */ if (!(c.aside > 0)) for (const t of this.rolling) if (t.kind === 'tram' && t.v > .3 && !t.mine && Math.abs(t.x - c.x) < 60 && Math.abs(t.z - c.z) < 60) { const F = this.path(t, t.s); if ((F.x - c.x) * sin(c.a) + (F.z - c.z) * cos(c.a) > c.L) for (const d of [5, 10, 15, 20]) if (d < (t.free ?? 999) - 1) { const q = this.path(t, t.s + d); seen({ x: q.x, z: q.z, y: t.y }, 1.6); } } /* and the rails ahead of a tram that moves are taken: where they cross the lane further on, as on Kalichanska Square, the car is there second. Not the rails of a tram that is behind, nor beyond the line it stops at */ if (far < 130) for (const p of this.people) if (!p.gate && Math.abs(p.x - c.x) < 24 && Math.abs(p.z - c.z) < 24) { seen(p, p.bike ? 1 : .6, p.bike ? 1.25 : c.wait > 7 ? 1 : 1.55); if (p.v > .6 && !(c.wait > 7)) seen({ x: p.x + sin(p.a) * p.v * 1.2, z: p.z + cos(p.a) * p.v * 1.2, y: p.y }, .6, 1.3); } /* and where he will be in a second: whoever walks into the lane is braked for before he is in it */
      // a bus that waits in the middle of its turn is wider than what the driver looks at: never deeper into its side
      for (const t of this.rolling) if (t.kind !== 'tram' && Math.abs(t.x - c.x) < 12 && Math.abs(t.z - c.z) < 12) { const next = { ...c, x: c.x + sin(c.a) * .6, z: c.z + cos(c.a) * .6 }; for (const q of t.body) if (Math.abs((q.y || 0) - c.y) < 2.2) { const d = meet(q, next)?.deep || 0; if (d > .05 && d > (meet(q, c)?.deep || 0)) { want = 0; c.v = Math.min(c.v, .4); } } }
      // nor into the lane of a bus that comes up from behind beside it: whoever turns right from the left lane lets it pass first, as one looks into the mirror
      if (c.v < 5) for (const t of this.rolling) if (t.kind !== 'tram' && t.v > 2 && Math.abs(t.x - c.x) < 22 && Math.abs(t.z - c.z) < 22) { const next = { ...c, x: c.x + sin(c.a) * .6, z: c.z + cos(c.a) * .6 }; for (const q of t.body) { const X = c.x - q.x, Z = c.z - q.z; if (Math.abs((q.y || 0) - c.y) > 2.2 || cos(q.a - c.a) < .5 || X * sin(q.a) + Z * cos(q.a) < 0 || Math.abs(X * cos(q.a) - Z * sin(q.a)) < q.W + .2) continue; /* it is behind us, goes our way, and we are beside its lane and not in it */ for (const k of [.5, 1, 1.5]) { const b = { ...q, x: q.x + sin(q.a) * t.v * k, z: q.z + cos(q.a) * t.v * k, W: q.W + .35 }, d = meet(b, next)?.deep || 0; if (d > .05 && d > (meet(b, c)?.deep || 0)) want = 0; } } } /* with its own brakes: it is slow already */
      if (last && c.goal && this.park(c, m)) continue;
      const v0 = c.v; c.v += clamp(want - c.v, -8 * this.grip * DT, 2.6 * DT); if (c.v < .3 && want < .3) c.v = 0; c.q = q || c.v < .4 && this.rolling.some(t => t.red && Math.abs(wrap(t.a - c.a)) < .6 && hyp(t.x - c.x, t.z - c.z) < 30); c.wait = c.v < .4 && !c.red && !c.q ? c.wait + DT : 0; /* whoever stands in a line before a red light waits, and is not stuck */ c.brakes = want < c.v - .4 || c.v < .3; c.dive = (c.dive || 0) + (clamp((v0 - c.v) / DT * .005, -.03, .05) - (c.dive || 0)) * .1;
      c.w = Math.abs(da) > 1.6 ? Math.sign(da) * Math.min(1.6, c.v * .6) : clamp(2 * sin(da) / d * c.v, -1.6, 1.6); /* a driver whose way lies behind him turns round on the spot: steering by the sine alone would carry him straight on, away from it */ c.a += c.w * DT; c.lean = (c.lean || 0) + (clamp(-c.v * c.w * .008, -.05, .05) - (c.lean || 0)) * .1; c.steer += (clamp(-da, -.6, .6) - c.steer) * .1; c.vx = sin(c.a) * c.v; c.vz = cos(c.a) * c.v; c.x += c.vx * DT; c.z += c.vz * DT; c.s += c.v * DT * clamp(cos(da) + .1, .2, 1); c.roll = (c.roll || 0) + c.v * DT; c.y += (floor(c.x, c.z, c.y + 1.2) - c.y) * .3; c.g = c.y;
      if (c.s >= e.len) { if (c.next) { c.hot = n; c.s -= e.len; if (c.way) c.k++; const m = c.mv, into = this.into(c, c.next[0], m ? c.pk + 1 : undefined); c.e = c.next[0]; c.dir = c.next[1]; if (m) c.pk++; c.change = 0; c.to = into; if (!m && c.e.one && c.e.w > 6 && c.way?.[c.k + 1]) { const t = this.bend(c.e, c.dir, ...c.way[c.k + 1]); if (Math.abs(t) > .6) c.to = -Math.sign(t) * c.e.w / 4; } /* whoever knows his next turn takes the lane for it as he comes into the street */ c.off = m ? clamp(this.lateral(c.e, c.dir, c.x, c.z), Math.min(c.to, c.e.one ? 1 - c.e.w / 2 : 1), Math.max(c.to, c.e.w / 2 - 1)) : this.fit(c, c.e, undefined, c.s, c.to); /* through a described crossing nobody jumps sideways, and on a street with two directions nobody aims at the half of those who come the other way */ if (m && c.pk >= m.steps.length - 1) { c.was = m; c.wk = c.tk; c.mv = c.tk = null; c.pk = undefined; c.in = false; } c.next = null; } else c.lost = true; }
      if (c.wait > 3 && !c.honked && hyp(m.x - c.x, m.z - c.z) < 11) { c.honked = true; this.say('honk', { x: c.x, z: c.z }); } if (c.v > 2) c.honked = false;
      if (far > 380 || c.lost || c.jam > 14 || (c.wait > 25 && far > 60) || (ht(c.x, c.z) < 0 && !deck(c.x, c.z))) c.dead = true;
    }
    if (this.traffic.some(c => c.dead)) this.traffic = this.traffic.filter(c => !c.dead);
  }
  /** Leave the car at the kerb by the door the driver came for. True when the car is no longer traffic. */
  park(c, m) {
    const stop = c.dir > 0 ? c.end : c.e.len - c.end, left = stop - c.s; if (left > 26) return false; c.blink = 1; const full = c.e.w / 2 + 1.05 - c.off; c.pull = clamp((26 - left) / 16, 0, 1) * full;
    const p = this.lane({ ...c, pull: full }, Math.min(c.e.len - 3, stop)); if (left > 3) { let free = !touch(p.x, p.z, 1.1, c.y).length && tramAt(p.x, p.z) > 2.9; if (free) for (const b of this.bodies(p.x, p.z, 5.6)) if (b !== c && hyp(b.x - p.x, b.z - p.z) < 5.4) { free = false; break; } if (!free && left < 14) { c.end += c.dir * 6; if (c.end < 6 || c.end > c.e.len - 6) { c.goal = null; c.pull = 0; c.way = null; c.blink = 0; } return false; } }
    const want = Math.sqrt(Math.max(0, 2.4 * left)); if (left > .25) { c.v = Math.min(c.v, want + .15); return false; }
    c.dead = true; const k = this.newCar({ ...same(c), x: c.x, z: c.z, a: c.a, y: c.y, owner: c.id }); k.since = this.t; this.loose.push(k);
    const homes = c.goal.home ? [c.goal.home] : around('homes', c.x, c.z, 900), h = homes[this.rand() * homes.length | 0]; if (h) { const who = person(h.n, this.rand() * 8 | 0), out = side({ x: c.x, z: c.z, a: c.a }, -c.W - .5), way = footway(out, c.goal); if (way) this.addPerson({ ...who, age: Math.max(21, who.age), job: who.age < 22 ? 'coder' : who.job }, c.goal.home ? 'home' : c.goal.poi.kind, { ...out }, c.goal, way, { car: k }); } this.say('door', { x: c.x, z: c.z }); return true;
  }
  /** After a blow a car slides like any other thing; then the driver gets over it and drives on. */
  crashed(c, far) {
    c.hit += DT; const rest = slide(c, DT, .9 * this.grip); height(c, DT); this.bump(c); this.edge(c); c.brakes = true; c.steer *= .95; if (!rest) { c.hit = Math.min(c.hit, 1); }
    if (c.hit > 1.8 && c.hard > 3.4 && !c.out && far < 70) { c.out = true; const p = side({ x: c.x, z: c.z, a: c.a }, -c.W - .55), h = around('homes', c.x, c.z, 1200)[0]; if (h && this.dry(p.x, p.z, c.y + .5) && !inside(p.x, p.z)) { const who = person(h.n, c.id % 8); c.driver = this.addPerson({ ...who, age: Math.max(24, who.age), job: who.age < 22 ? 'coder' : who.job }, 'crash', p, { x: c.x, z: c.z }, [[p.x, p.z]], { crash: c }); this.shout(c.driver, c.by === 'me' ? 'crash' : 'crash2'); } }
    const stay = c.driver && !c.driver.dead ? 24 : 2.6; if (c.hit < stay && far < 160) return; if (c.driver) { if (this.talk?.p === c.driver) return; c.driver.dead = true; c.driver = null; this.say('door', { x: c.x, z: c.z }); }
    const r = roadAt(c.x, c.z, e => e.cls !== 'service' && this.open(e)); if (!r.e || far > 200) { c.dead = far > 60; c.hit = 0; return; } const q = along(r.e, r.s), dir = r.e.one || cos(q.a - c.a) > 0 ? 1 : -1; Object.assign(c, { e: r.e, dir, s: dir > 0 ? r.s : r.e.len - r.s, off: this.offset(r.e, c.r), next: null, way: null, goal: null, pull: 0, v: 0, wait: 0, hard: 0, out: false, hot: undefined, mv: null, tk: null, wk: null, pk: undefined, was: null, in: false, to: undefined, again: false }); delete c.hit; this.send(c, false);
  }

  // --- people
  addPerson(p, why, from, to, way, more = {}) { const o = { ...p, self: p, kind: 'person', uid: ++this.ids, why, from, to, way, k: 1, v: 0, x: way[0][0], z: way[0][1], y: 0, a: way[1] ? Math.atan2(way[1][0] - way[0][0], way[1][1] - way[0][1]) : from.a || 0, step: this.rand() * 3, hop: 0, sx: 0, sz: 0, near: 0, pace: p.pace * (why === 'stroll' || why === 'dog' ? .72 : 1) * (this.sky.rain > .3 ? 1.12 : 1), dog: why === 'dog', stuck: 0, idle: 0, ...more }; if (o.bike) { o.dog = false; o.lean = 0; } o.y = floor(o.x, o.z, 1e3); o.near = hyp(o.x - this.at.x, o.z - this.at.z); this.people.push(o); return o; }
  spawnPerson(first = false) {
    const m = this.at, t = trip(m.x, m.z, this.clock, this.sky, () => this.rand()); if (!t) return; let { from, to } = t; const more = {}; if (t.long > 260 && t.long < 3200 && t.p.age > 11 && t.p.age < 67 && this.rand() < this.cyclists) more.bike = true;
    if (!more.bike && (t.long > 900 || (t.long > 350 && this.rand() < .6))) { // far: by tram or bus, or by car
      const goes = hyp(from.x - m.x, from.z - m.z) < 320, s = goes ? stopNear(from.x, from.z, 520, along, inside) : stopNear(to.x, to.z, 520, along, inside), car = goes && t.p.age > 21 && this.rand() < .8 ? this.ownCar(from) : null;
      if (car) { more.car = car; more.drive = to; more.final = to; to = { x: car.x - cos(car.a) * -1.5, z: car.z + sin(car.a) * -1.5 }; } else if (!s) { if (t.long > 900) return; } else if (goes) { if (this.people.filter(p => p.stop?.spot === s.spot).length > 6) return; more.stop = s; more.final = to; const k = (this.rand() - .5) * 7; to = { x: s.spot.x + sin(s.spot.a) * k, z: s.spot.z + cos(s.spot.a) * k }; } else from = { ...s.spot, stop: s };
    }
    if (from.poi?.shop && this.inner.R?.place === from.poi.shop) return; const way = more.bike ? cycleway(from, to) : this.free(from, to); if (!way) return; let k = 0; if (more.bike) more.pace = 4.1 + t.p.pace * .7;
    if (!more.car && this.rand() < .75 && !way.some(q => hyp(q[0] - m.x, q[1] - m.z) < 95)) return; // most of them pass by where somebody looks
    const d = hyp(from.x - m.x, from.z - m.z), at = i => hyp(way[i][0] - m.x, way[i][1] - m.z);
    if (first || d > 230 || (d > 60 && this.rand() < .3) || !from.nx || more.bike) { const lo = first ? 7 : 95, l = []; for (let i = 0; i < way.length - 1; i++) { const q = at(i); if (q > lo && q < 200 && !inside(way[i][0], way[i][1])) l.push(i); } if (!l.length) return; k = l[this.rand() * l.length | 0]; }
    const p = this.addPerson(t.p, t.why, from, to, way.slice(k), more); if (this.people.some(o => o !== p && o.id === p.id && o.why === p.why) || (this.known.get(p.id)?.uid && this.people.some(o => o.uid === this.known.get(p.id).uid))) { this.people.pop(); return; } if (p.car && p.drive) p.car.kept = true;
    if (!k && from.nx !== undefined) { p.gate = 1; p.x -= from.nx * 1.3; p.z -= from.nz * 1.3; p.a = Math.atan2(from.nx, from.nz); this.say('door', { x: p.x, z: p.z }); }
  }
  ownCar(from) { for (const c of this.bodies(from.x, from.z, 70)) if (!c.kept && !c.vx && (c.kind === 'parked' || (c.kind === 'car' && !c.mine && c !== this.ride && this.loose.includes(c) && this.t - (c.since || 0) > 40))) return c; return null; }
  alight(t, k) { const q = this.doors(t, .75)[k % (t.kind === 'tram' ? 3 : 2)], out = t.kind === 'tram' ? side(q, 1.9) : { x: q.x + sin(q.a) * k * .3, z: q.z + cos(q.a) * k * .3, a: q.a - Math.PI / 2 }, l = around('homes', q.x, q.z, 420), h = l[this.rand() * l.length | 0]; if (!h) return; const who = person(h.n, this.rand() * 8 | 0), shop = this.rand() < .3 ? choose(around('poi', q.x, q.z, 380), this.clock, this.sky, () => this.rand()) : null, to = shop ? { x: shop.x, z: shop.z, poi: shop } : { ...door(h), home: h }, way = footway(out, to); if (way && this.people.length < this.maxPeople + 12) this.addPerson(who, shop ? shop.kind : 'home', { ...out, tram: B.transit[t.line].ref, by: t.kind }, to, way); }
  shout(p, key) { if ((p.said || -9) > this.t - 3) return; p.said = this.t; this.say('shout', { p, key }); }
  startTalk(p) { this.talk = { p, t: this.t }; p.talk = true; const k = this.known.get(p.id); this.known.set(p.id, { uid: p.uid, times: (k?.times || 0) + 1, name: k?.name || false }); this.say('talk', { p, again: !!k }); }
  endTalk(why) { const t = this.talk; if (!t) return; t.p.talk = false; t.p.late = 2; this.talk = null; this.say('talked', { p: t.p, why }); }
  movePeople() {
    const m = this.at, car = this.ride && this.ride.kind !== 'boat' ? this.ride : null, V = car ? hyp(car.vx ?? 0, car.vz ?? 0) || Math.abs(car.v || 0) : 0; if (this.people.length < this.wantPeople + this.inner.list().length + this.platform.count && this.rand() < .16) this.spawnPerson();
    for (const p of this.people) {
      p.near = hyp(p.x - m.x, p.z - m.z); p.sx = (p.sx || 0) * .9; p.sz = (p.sz || 0) * .9; /* a push dies away in everybody, also in those who stand, sit or are indoors */ if (p.near > 260 && !p.talk) { p.dead = true; continue; } if (p.fall) { this.tumble(p); continue; } if (p.in) { this.inner.step(p); continue; }
      if (p.gate > 0) { p.gate -= DT / 1.5; p.v = .9; p.x += p.from.nx * .9 * DT; p.z += p.from.nz * .9 * DT; p.step += .9 * DT; p.y = floor(p.x, p.z, p.y + (p.from.down ? 2.2 : .5)) - (p.from.down ? Math.max(0, p.gate) * 1.7 : 0); if (p.gate <= 0) p.gate = 0; continue; }
      if (p.gate < 0) { p.gate -= DT; p.x -= (p.to.nx || 0) * .9 * DT; p.z -= (p.to.nz || 0) * .9 * DT; p.step += .9 * DT; if (p.to.down) p.y -= 1.15 * DT; if (p.gate < -1.4) { p.dead = true; p.gone = 'door'; } continue; }
      // out of the way of whatever comes too fast
      for (const c of car && V > 2.5 ? [car] : []) if (p.near < 3.2 + V * .34 && p.hop <= 0) { const X = p.x - c.x, Z = p.z - c.z, f = X * sin(c.a) + Z * cos(c.a), o = -X * cos(c.a) + Z * sin(c.a); if (f > -1 && Math.abs(o) < 2.1 && this.rand() < .16) { const k = o < 0 ? -1 : 1; p.hop = 1.1; p.hx = -cos(c.a) * k; p.hz = sin(c.a) * k; this.shout(p, 'hey'); } }
      if (p.hop > 0) { p.hop -= DT; const k = p.hop > .55 ? 5.2 : 0, h = this.solid(p.x + p.hx * k * DT, p.z + p.hz * k * DT, .28, p.y, p) || [p.x + p.hx * k * DT, p.z + p.hz * k * DT]; if (this.dry(h[0], h[1], p.y)) { p.x = h[0]; p.z = h[1]; } p.a += wrap(Math.atan2(p.hx, p.hz) - p.a) * .3; p.v = k; p.step += k * DT; p.y = floor(p.x, p.z, p.y + .5); continue; }
      let to = null, want = 0; if (p.board) { const t = p.board, bus = t.kind !== 'tram', q = this.doors(t).reduce((a, b) => hyp(a.x - p.x, a.z - p.z) < hyp(b.x - p.x, b.z - p.z) ? a : b); to = [q.x, q.z]; want = p.pace * 1.3; if (t.door > .3 && (hyp(q.x - p.x, q.z - p.z) < (bus ? .75 : 1.9) || !bus && Math.abs(-(p.x - q.x) * cos(q.a) + (p.z - q.z) * sin(q.a)) < 1.65 && Math.abs((p.x - q.x) * sin(q.a) + (p.z - q.z) * cos(q.a)) < 3.6)) { t.on++; p.dead = true; if (t === this.ride) { this.carried++; t.got = (t.got || 0) + 1; } continue; } if (t.door < .3) p.board = null; }
      else if (p.talk) p.a += p.bike ? 0 : wrap(Math.atan2(this.me.x - p.x, this.me.z - p.z) - p.a) * .14; else if (p.crash) { p.a += wrap(Math.atan2(m.x - p.x, m.z - p.z) - p.a) * .08; if (p.crash.dead || p.crash.hit === undefined) p.dead = true; }
      else if (p.rail) { const r = this.platform.step(p); if (r === 'in') { p.dead = true; p.gone = 'train'; continue; } if (r) [to, want] = r; else p.a += wrap(Math.PI / 2 * (p.uid % 2 ? 1 : -1) + this.platform.plan.a + Math.PI / 2 + sin(p.uid + this.t * .05) * .7 - p.a) * .04; }
      else if (p.wait) { p.a += wrap(p.wait.spot.a + Math.PI / 2 + sin(p.uid + this.t * .05) * .6 - p.a) * .04; if (this.t - p.since > 420) p.dead = p.near > 60; }
      else if (p.k < p.way.length) { if (this.idle(p)) continue; to = p.way[p.k]; want = p.pace; if (p.cross > 0) { p.cross -= DT; want = 0; if (p.near < 25) p.a += wrap(Math.atan2(m.x - p.x, m.z - p.z) - p.a) * .1; } if (p.late > 0) { p.late -= DT; want *= 1.2; } }
      else { if (p.bike) { p.bike = false; this.leaveBike(p.x, p.z, p.a, { paint: p.uid % 8 }); this.say('bike', { x: p.x, z: p.z }); this.dismount(p); continue; } if (p.stop && !p.wait) { p.wait = p.stop; p.since = this.t; continue; } if (p.drive) { this.leave(p); continue; } if (this.inner.take(p)) continue; if (p.to.poi && !(EARLY.includes(p.why) && !p.to.poi.shop ? openSoon(p.to.poi, this.clock) : isOpen(p.to.poi, this.clock))) { this.inner.home(p); continue; } /* it shut while they were on the way: they turn round at the door. Only whoever works or learns there comes before it opens; in the four shops one can walk into everybody is a guest, their seller is put there by guests.js */ if (p.to.nx !== undefined || p.to.poi) { p.gate = -.01; if (p.near < 30) this.say('door', { x: p.x, z: p.z }); if (p.to.nx === undefined) { const a = p.a; p.to = { ...p.to, nx: -sin(a), nz: -cos(a) }; } continue; } this.rest(p); continue; }
      let dx = 0, dz = 0; if (to) { dx = to[0] - p.x; dz = to[1] - p.z; const d = hyp(dx, dz), was = p.edge && p.way[p.k - 1]; p.edge = false; if (was && p.k < p.way.length - 1 && d < 4) { const ux = to[0] - was[0], uz = to[1] - was[1]; if ((dx * ux + dz * uz) / (hyp(ux, uz) || 1) < 1.3) p.k++; } /* whoever keeps to the edge of a roadway his path runs in has reached a point of it when he is level with it */ else if (d < (p.bike ? 2.4 : p.rail ? 0 : p.k < p.way.length - 1 ? 1.3 : p.to.poi && !p.stop && !p.drive ? 2.1 : .45) && !p.board || p.bike && p.k < p.way.length - 1 && d < 5 && dx * sin(p.a) + dz * cos(p.a) < 0) p.k++; if (d > .01) { dx /= d; dz /= d; }
        p.halt = p.near < 110 && want && !p.rail && this.beside_.on.length && !tracksAt(p.x, p.z, 2).length && coming(p.x + dx * 1.8, p.z + dz * 1.8, this.trains, 2.4, 9, p.y); if (p.halt) want = 0; // nobody steps before a train
        if (p.near < 130 && want) { // look before stepping on the road, or on the rails of the tram: those may lie beside the street, and whoever waits for his light on them is run over
          const svc = e => e.cls !== 'service', k = p.bike ? 1.3 + p.v * p.v / 7 : 1.3, pace = p.bike ? Math.max(2, p.v) : Math.max(.8, p.pace), h = roadAt(p.x, p.z, svc), g0 = roadAt(p.x + dx * k, p.z + dz * k, svc), off = h.gap >= -.2 || h.gap > -.9 && g0.gap < h.gap - .6 /* also who walks along the gutter, where a wall stands at the kerb, and then turns to go over */, rail = off && tramAt(p.x, p.z) >= 1.7 && tramAt(p.x + dx * k, p.z + dz * k) < 1.7; let g = g0; let ride = false; if (p.bike && h.gap < 0 && g.gap < 0 && g.e !== h.e) { const A = along(h.e, h.s).a; ride = Math.abs(dx * sin(A) + dz * cos(A)) > .8 && Math.abs(sin(along(g.e, g.s).a - A)) > .5; } const road = g.gap < 0 && off || ride; // a cyclist on the roadway looks too before he rides into a street that crosses his
          if (!p.bike && h.gap < .1 && h.gap > -2.4 && h.e) { const q = along(h.e, h.s), hx = sin(q.a), hz = cos(q.a); if (Math.abs(dx * hx + dz * hz) > .8) { const ox = p.x - q.x, oz = p.z - q.z, n = hyp(ox, oz) || 1; if (!this.solid(p.x + ox / n * .9, p.z + oz / n * .9, .28, p.y, p)) { dx += ox / n * .7; dz += oz / n * .7; const m = hyp(dx, dz) || 1; dx /= m; dz /= m; p.edge = true; } } } // whoever walks along a street keeps off its roadway: some pavements were drawn a step inside it, where the bus drives. Not where a wall stands at the kerb: there the roadway is all there is
          if (rail && !road) { const f = roadAt(p.x + dx * (k + 3.2), p.z + dz * (k + 3.2), svc); if (f.gap < 0) g = f; } // rails along the kerb: the street behind them is crossed in the same go
          const G = (road || rail) && g.gap < 0 && Math.min(g.s, g.e.len - g.s) < 30 ? B.signal.get(g.s < g.e.len / 2 ? g.e.a : g.e.b) : null;
          if (G && (p.lit || 0) < 150 && !walk(G, g.e, this.now / 1000 + this.t, g.e.w / pace + (road ? 1 : 3.5))) { want = 0; p.lit = (p.lit || 0) + DT; } // at a light nobody steps on the road until the cars that drive along it have red for as long as it takes to get over
          else if (road || rail) { let come = false, close = false; const lit = !!G && !p.bike, wide = (g.gap < 0 ? g.e.w : 0) + 6; // will he and a car be at the same place at the same time? d: how far he walks to its line, f: how far it drives to his
            for (const c of lit ? this.rolling : [...this.traffic, ...this.rolling, ...(car ? [car] : [])]) { if (lit && c.kind !== 'tram') continue; /* on his green only a tram is still looked for: its rails may lie outside what the light rules */ const v = Math.abs(c.v || 0), Rx = c.x - p.x, Rz = c.z - p.z; if (Math.abs(Rx) > 150 || Math.abs(Rz) > 150) continue; const hx = sin(c.a), hz = cos(c.a), det = -dx * hz + hx * dz, K = c.line !== undefined ? LINER[c.kind] : null, W = (K ? K.W : c.W || 1) + .5;
              if (v < 1 || Math.abs(det) < .25) { if (v > .3) { const X = p.x + dx * 2 - c.x, Z = p.z + dz * 2 - c.z, f = X * hx + Z * hz; if (f > -(c.L || 2) && f < (c.L || 2) + 3.5 && Math.abs(-X * hz + Z * hx) < W + .5) close = true; } continue; } // nor right before a car that creeps up to its line
              const d = (-Rx * hz + hx * Rz) / det, f = (dx * Rz - dz * Rx) / det; if (d < -.5 || d > wide) continue; const t0 = (f - (K ? 3 : c.L)) / v, t1 = (f + (K ? 2 * K.L * (c.body?.length || 1) : c.L)) / v, w0 = (d - W) / pace, w1 = (d + W) / pace; if (t1 < -.2 || t0 > 14) continue; if (t0 - 2.2 < w1 && t1 + .8 > w0) come = true; if (t0 - .9 < w1 && t1 + .3 > w0 && t0 < 5) close = true; }
            if (close || come && (p.held || 0) < 9) { want = 0; p.held = (p.held || 0) + DT; } } /* after nine seconds he stops waiting for a comfortable gap, but never steps right before a bumper */ else if (h.gap > .5 || p.bike) p.held = 0; if (h.gap < -.5 && !ride) p.lit = 0; } }
      // on the rails with a tram coming: off them by the shortest way, and not back until it has passed (the pavement along some streets is where the rails lie, and some lie between two tracks)
      if (p.near < 140 && !p.board && !p.fall) { const d0 = tramAt(p.x, p.z), T = []; if (d0 < 2.6) for (const t of this.rolling) if (t.kind === 'tram' && (t.v > .5 || t.block === p)) { const X = p.x - t.x, Z = p.z - t.z, f = X * sin(t.a) + Z * cos(t.a), s = -X * cos(t.a) + Z * sin(t.a); if (f < -2 - 2 * LINER.tram.L * (t.body?.length || 1) || f > Math.min(36, t.v * 4 + 8) || Math.abs(s) > 3.4) continue; T.push([t, s]); }
        if (T.length && d0 >= 2.1) { if (tramAt(p.x + dx * .7, p.z + dz * .7) < d0) want = 0; }
        else if (T.length) { const go = T.filter(([t]) => t.v > .5), side = (t, x, z) => -(x - t.x) * cos(t.a) + (z - t.z) * sin(t.a);
          let best = p.flee && this.t - p.flee[2] < 2 ? p.flee : null, score = -1; if (!best) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, ex = sin(a), ez = cos(a); for (const d of [2.4, 4.2, 6.5]) { const x = p.x + ex * d, z = p.z + ez * d; if (tramAt(x, z) < 2.1 || this.solid(x, z, .28, p.y, p)) continue; if (go.some(([t, s]) => { const c = side(t, x, z); return c * s < 0 && Math.abs(s) > .9 || Math.abs(c) < Math.abs(s); })) break; /* never across the track of a tram that is coming; across the other one is the way out for whoever walks between the two */ const sc = 10 - d + (roadAt(x, z, e => e.cls !== 'service').gap > .2 ? 6 : 0) + (ex * dx + ez * dz) * .5; if (sc > score) { score = sc; best = [ex, ez, this.t]; } break; } } // the nearest place clear of every rail, off the roadway if there is one, a little rather ahead than back
          if (!best && d0 < 1.45) { let far = d0 + .05; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, ex = sin(a), ez = cos(a), d = tramAt(p.x + ex * .8, p.z + ez * .8); if (d > far && !this.solid(p.x + ex * .8, p.z + ez * .8, .28, p.y, p)) { far = d; best = [ex, ez, this.t - 1.6]; } } } // no such place: at least out of reach of its side
          if (best) { dx = best[0]; dz = best[1]; p.flee = best; want = 1.9; } else if (go.length) want = 0; else want = Math.max(want, 1.4); } } // nowhere to go: he stands still while it passes; before one that waits for him he walks on
      if (p.bike) { const aim = to ? Math.atan2(dx, dz) : p.a, ex = sin(aim), ez = cos(aim); let da = wrap(aim - p.a), round = 0, near = 99; if (want) for (const o of [...this.traffic, ...this.rolling.flatMap(t => t.body), ...this.loose, ...this.people, this.at]) { if (o === p || Math.abs(o.x - p.x) > 12 || Math.abs(o.z - p.z) > 12 || o.kind === 'boat') continue; const X = o.x - p.x, Z = o.z - p.z;
        if (Math.abs(o.v || 0) < .4) { const f = X * ex + Z * ez, t = -X * ez + Z * ex, u = o.L ? o.a - aim : 0, r = o.L ? Math.abs(cos(u)) * o.L + Math.abs(sin(u)) * o.W : .3, b = o.L ? Math.abs(sin(u)) * o.L + Math.abs(cos(u)) * o.W : .3; if (f < -r || f - r > 4.5 || f - r > near || Math.abs(t) > b + .55) continue; near = f - r; round = Math.atan2(t < -b * .5 ? -(b + .7 + t) : b + .7 - t, Math.max(.6, near)); want = Math.min(want, near < 1.2 ? 1.3 : 2.4); } // what stands on the way is passed on the left
        else { const f = X * sin(p.a) + Z * cos(p.a), r = o.L || .3; if (f > 0 && f < 2.2 + r + p.v && Math.abs(-X * cos(p.a) + Z * sin(p.a)) < (o.W || .3) + .42) want = Math.min(want, Math.max(0, (f - r - 1.1) * 1.4)); } } da = wrap(da + round); const slow = !round && (p.k < 1 || p.k > p.way.length - 2 || Math.abs(da) > 1.1 || p.idle > .6); /* at the door and in a sharp turn a foot is on the ground */ if (slow) want = Math.min(want, 1.7); want *= 1 - .5 * Math.min(1, Math.abs(da)); p.v += clamp(want - p.v, -4 * DT, 1.3 * DT); const turn = clamp(da * 3.2, -1.9, 1.9) * (slow ? 1 : Math.min(1, p.v / 1.5)); p.a = wrap(p.a + turn * DT); if (!slow) { dx = sin(p.a); dz = cos(p.a); } p.lean += (clamp(-p.v * turn / 9.8, -.4, .4) - p.lean) * .1; p.steer = clamp(-turn / Math.max(1, p.v), -.5, .5); }
      else p.v += (want - p.v) * .1; const vx = dx * p.v + p.sx, vz = dz * p.v + p.sz; let x = p.x + vx * DT, z = p.z + vz * DT; if (p.near < 75 || inside(x, z)) { const h = this.solid(x, z, .28, p.y, p); if (h) { [x, z] = h; if (h[2] !== undefined && want) { if (!(p.slip > 0)) p.hand = h[3] * vx - h[2] * vz > 0 ? 1 : -1; p.slip = 1.6; } } } if (p.slip > 0) { p.slip -= DT; const h = Math.atan2(dx, dz) - p.hand * 1.25, X = x + sin(h) * 1.1 * DT, Z = z + cos(h) * 1.1 * DT; if (!inside(X, Z)) { x = X; z = Z; } } // round it on one side, without changing the mind
      p.shut = inside(x, z) || inside(p.x, p.z) ? (p.shut || 0) + DT : Math.max(0, (p.shut || 0) - DT * .3); if (p.shut > .35) { p.shut = 0; const q = p.way[Math.min(p.k, p.way.length - 1)]; if (p.k >= p.way.length - 1) { p.k = p.way.length; continue; } x = q[0]; z = q[1]; p.k++; } // nobody lives inside a wall
      const went = hyp(x - p.x, z - p.z); if (this.dry(x, z, p.y)) { p.x = x; p.z = z; } if (want > .3) { p.stuck = went < want * DT * .3 ? p.stuck + DT : Math.max(0, p.stuck - DT * 2); if (p.stuck > 1.6) { p.stuck = 0; if (p.k < p.way.length - 1) p.k++; p.fails = (p.fails || 0) + 1; if (p.fails > 5) p.dead = p.near > 40 || p.fails > 12; } }
      if (p.v > .15 && to && !p.bike) p.a += wrap(Math.atan2(dx, dz) - p.a) * .13; p.step += p.v * DT; p.y = floor(p.x, p.z, p.y + .5);
    }
    if (this.people.some(p => p.dead)) { for (const p of this.people) if (p.dead && p.drive && p.car) p.car.kept = false; this.people = this.people.filter(p => !p.dead); } // whoever is gone needs no car
  }
  /** A way on foot whose ends are not behind another house, or null. */
  free(from, to) { const w = footway(from, to); return w && !crossed(...w[0], ...w[1]) && !crossed(...w.at(-2), ...w.at(-1)) ? w : null; }
  /** Stands with nowhere to go: far from the player they are gone, close by they look round for a while and then set off for some door nearby. */
  rest(p) {
    p.v = 0; if (p.near > 25) { p.dead = true; return; } if ((p.idle += DT) < 6) return; p.idle = 0; p.tries = (p.tries || 0) + 1; const l = around('homes', p.x, p.z, 420), h = l[this.rand() * l.length | 0], to = h && { ...door(h), home: h }, way = to && this.free(p, to);
    if (way) Object.assign(p, { from: { x: p.x, z: p.z }, to, way, k: 0, mark: -1, back: false, tries: 0, why: p.why === 'dog' ? 'dog' : 'stroll' }); else if (p.tries > 3 && !this.ride && (p.x - this.at.x) * sin(this.look) + (p.z - this.at.z) * cos(this.look) < -10) p.dead = true; // walled in: gone once they are behind the camera, which stands some metres behind the player
  }
  /** Walks and gets no nearer, whatever the reason (a wall across the way, a fence, a crowd)? After five seconds: into the house if it is the last one, else back where they came from. Otherwise the city fills up with people who mark time, and nobody new comes out. */
  idle(p) {
    const q = p.way[p.k], d = hyp(q[0] - p.x, q[1] - p.z); if (p.mark !== p.k || d < p.least - .5) { p.mark = p.k; p.least = d; p.idle = 0; return false; } if (p.halt || p.cross > 0 || p.held > 0 && p.v < .3 || (p.idle += DT) < 5) return false; p.idle = 0;
    if (p.k > p.way.length - 2 && p.drive && d < 4) { p.k = p.way.length; return true; }
    if (p.k > p.way.length - 2 && d < 16 && !p.stop && !p.drive && (p.to.nx !== undefined || p.to.poi)) { p.to = { ...p.to, nx: (p.x - q[0]) / d, nz: (p.z - q[1]) / d }; p.k = p.way.length; return true; }
    if (p.drive) p.car.kept = false; const back = p.back ? [] : p.way.slice(0, p.k).reverse(), end = back.at(-1); Object.assign(p, { back: true, mark: -1, drive: null, car: null, stop: null, final: null, why: p.why === 'dog' ? 'dog' : 'stroll', to: !end ? { x: p.x, z: p.z } : hyp(end[0] - p.from.x, end[1] - p.from.z) < 2 ? p.from : { x: end[0], z: end[1] }, way: back.length ? back : [[p.x, p.z]], k: back.length ? 0 : 1 }); return true;
  }
  /** Somebody reached their own car: they get in and join the traffic. */
  leave(p) {
    p.dead = true; let c = p.car; c.kept = false; if (c.gone || c === this.ride || hyp(c.x - p.x, c.z - p.z) > 6 || (c.kind !== 'parked' && !this.loose.includes(c))) { const way = footway(p, p.final); if (way) this.addPerson(p.self, p.why, { x: p.x, z: p.z }, p.final, way); return; } // it is not there any more: on foot, then
    const r = roadAt(c.x, c.z, e => this.open(e)); if (!r.e) return; if (c.kind === 'parked') c = this.unpark(c); this.loose.splice(this.loose.indexOf(c), 1); const q = along(r.e, r.s), dir = r.e.one || cos(q.a - c.a) > 0 ? 1 : -1, n = this.makeCar({ e: r.e, dir, s: dir > 0 ? r.s : r.e.len - r.s, ...same(c), x: c.x, z: c.z, y: c.y, a: c.a, v: 0, blink: -1 }); n.g = n.y; this.traffic.push(n); this.say('door', { x: c.x, z: c.z, off: true });
    const w = find(n, p.drive); if (w) { const k = w.steps.findIndex(([e, d]) => e === n.e && d === n.dir); if (k >= 0) { n.way = w.steps; n.k = k; } }
  }
}
export { SIZE, project };
