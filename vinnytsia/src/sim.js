// The rules: walking, driving, tram, boat, traffic, passers-by, places. No picture and no clock of its own:
// game.step(input) moves everything by 1/60 s. input = { go, turn, run, brake, use, back, look } (look: where the camera faces).
import { B, along, clamp, deck, finished, floor, ht, inside, project, push, rnd, roadAt, squares, wrap } from './world.js';
import { PLACES } from './places.js';
export const DT = 1 / 60;
const sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
export const side = (q, o) => ({ x: q.x - cos(q.a) * o, z: q.z + sin(q.a) * o });       // o metres to the right of a heading
export const TRAM = { len: 20.6, cars: [0, 7, 14], wide: 2.2 };
const PACE = { primary: 13, secondary: 11, tertiary: 10, unclassified: 8, residential: 7.5, living_street: 5, trunk: 13, motorway: 13 };

export class Game {
  constructor({ cars = 34, people = 60, seed = 1 } = {}) {
    this.t = 0; this.seed = seed; this.events = []; this.found = new Set(); this.carried = 0; this.ride = null; this.still = 0;
    this.places = PLACES.map(([key, lat, lon, r, uk, en, fuk, fen]) => ({ key, x: (lon - B.origin[1]) * 111320 * cos(B.origin[0] * Math.PI / 180), z: -(lat - B.origin[0]) * 111320, r, name: [uk, en], fact: [fuk, fen] }));
    const T = this.places[0], q = this.onRoad(T.x + 40, T.z + 45);
    this.me = { x: q.x, z: q.z, y: q.y, a: q.a, v: 0, vy: 0, step: 0, air: false };
    const s = side({ x: q.x - sin(q.a) * 5, z: q.z - cos(q.a) * 5, a: q.a }, q.e.w / 4 + 1.6); this.me.x = s.x; this.me.z = s.z; this.me.y = floor(s.x, s.z, q.y + 1);
    const p = side(q, q.e.w / 4 + (q.e.one ? q.e.w / 4 : 0) + 1); this.loose = [{ kind: 'car', type: 0, paint: 3, mine: true, x: p.x, z: p.z, y: floor(p.x, p.z, q.y + 1), a: q.a, vx: 0, vz: 0, steer: 0 }];
    for (const [lat, lon] of [[49.23372, 28.48330], [49.22845, 28.47120], [49.23760, 28.47560]]) { const p = this.shore((lon - B.origin[1]) * 72680, -(lat - B.origin[0]) * 111320); if (p) this.loose.push({ kind: 'boat', x: p.x, z: p.z, y: 0, a: p.a, vx: 0, vz: 0, steer: 0, home: p }); }
    this.trams = B.rail.flatMap((l, i) => [.12, .62].map((k, n) => ({ kind: 'tram', id: i * 2 + n, line: i, s: l.len * k + 21, v: 0, hold: 0, door: 0, on: 8, next: 0, bell: 0 })));
    this.waiting = B.rail.map(l => l.stops.map(() => 4));
    for (const t of this.trams) this.placeTram(t);
    this.traffic = []; this.wantCars = cars; this.busy = new Map();
    this.people = []; this.wantPeople = people;
    for (let i = 0; i < cars * 80 && this.traffic.length < cars; i++) this.spawnCar(40, 280);
    for (let i = 0; i < people * 80 && this.people.length < people; i++) this.spawnWalker(6, 130);
  }
  rand() { this.seed = (this.seed * 16807 + 7) % 2147483647; return this.seed / 2147483647; }
  say(kind, more) { this.events.push({ kind, ...more }); }
  get at() { return this.ride || this.me; }

  onRoad(x, z) {
    const at = (X, Z, long) => { const { e, s } = roadAt(X, Z, e => e.cls !== 'service' && !e.bridge && e.len > long); if (!e) return null; const q = along(e, clamp(s, 3, Math.max(3, e.len - 3))), p = side(q, e.one ? 0 : e.w / 4); return finished(p.x, p.z, 8) ? { ...p, a: q.a, y: floor(p.x, p.z, q.y + 1), e } : null; };
    let r = at(x, z, 0); for (let k = 1; !r && k < 100; k++) for (let i = 0; i < 8 && !r; i++) r = at(x + sin(i * .785) * k * 20, z + cos(i * .785) * k * 20, 8); return r;
  }
  /** A mooring near a point: deep enough for a boat, dry land beside it. */
  shore(x, z) {
    let best = null; for (let r = 0; r < 160; r += 3) for (let k = 0; k < 24; k++) { const X = x + sin(k * .2618) * r, Z = z + cos(k * .2618) * r; if (ht(X, Z) > -1.05 || deck(X, Z)) continue; for (let n = 0; n < 16; n++) { const a = n * .3927; if (ht(X + sin(a) * 6.5, Z + cos(a) * 6.5) > .3 && ht(X + sin(a + 1.57) * 4, Z + cos(a + 1.57) * 4) < -.7 && ht(X - sin(a + 1.57) * 4, Z - cos(a + 1.57) * 4) < -.7) return { x: X, z: Z, a: a + Math.PI / 2 }; } } return best;
  }

  step(i) {
    if (i.stop) { const c = this.ride, car = c?.kind === 'car', v = c?.v || 0; i = { ...i, go: car ? (v > .5 ? -1 : v < -.5 ? 1 : 0) : c ? 0 : i.go, brake: !!c && !car }; } // the one button that only stops
    this.t += DT; const c = this.ride, m = this.me;
    if (i.use) this.use(); if (i.back) this.rescue('asked');
    if (!this.ride) this.walk(i); else if (this.ride === c) c.kind === 'car' ? this.drive(c, i) : c.kind === 'boat' ? this.sail(c, i) : 0;
    for (const t of this.trams) this.rollTram(t, t === this.ride ? i : null);
    for (const l of this.loose) if (l !== this.ride) { l.vx *= .96; l.vz *= .96; if (l.kind === 'boat') { l.y = 0; } }
    this.moveCars(); this.movePeople();
    if (this.ride) { m.x = this.ride.x; m.z = this.ride.z; m.y = this.ride.y; m.a = this.ride.a; }
    for (const p of this.places) if (!this.found.has(p.key) && hyp(p.x - m.x, p.z - m.z) < p.r && (p.key !== 'kempa' || (!this.ride && ht(m.x, m.z) > .2))) { this.found.add(p.key); this.say('place', { place: p, left: this.places.length - this.found.size }); }
  }

  // --- on foot
  walk(i) {
    const m = this.me, l = Math.min(1, hyp(i.go, i.turn)), v = l * (i.run ? 6.4 : 3.4);
    if (l > .05) { const a = i.look + Math.atan2(-i.turn, i.go); m.a += wrap(a - m.a) * .22; }
    m.v += (v - m.v) * .18; const x = m.x + sin(m.a) * m.v * DT, z = m.z + cos(m.a) * m.v * DT;
    const [nx, nz] = this.solid(x, z, .32, m.y) || [x, z]; if (this.dry(nx, nz, m.y)) { m.x = nx; m.z = nz; } else m.v = 0;
    const g = floor(m.x, m.z, m.y + .5); if (i.brake && !m.air) { m.vy = 4.4; m.air = true; }
    m.vy -= 12 * DT; m.y += m.vy * DT; if (m.y <= g || (!m.air && m.y - g < .5)) { m.y = g; m.vy = 0; m.air = false; } m.step += m.v * DT;
  }
  dry(x, z, y) { return finished(x, z, 3) && (ht(x, z) > .06 || (deck(x, z) && y > 2)); }
  /** Walls, trunks, and the cars and trams that stand or drive here. */
  solid(x, z, r, y) {
    let hit = push(x, z, r, y); if (hit) [x, z] = hit;
    const off = (cx, cz, k) => { const X = x - cx, Z = z - cz, d = hyp(X, Z); if (d < r + k && d > 1e-3) { x = cx + X / d * (r + k); z = cz + Z / d * (r + k); hit = [x, z, X / d, Z / d]; } };
    const body = (c, long, k) => { if (Math.abs(c.x - x) < 6 && Math.abs(c.z - z) < 6) for (const t of long) off(c.x + sin(c.a) * t, c.z + cos(c.a) * t, k); };
    for (const s of squares.values()) if (x > s.x0 - 5 && x < s.x0 + B.tile + 5 && z > s.z0 - 5 && z < s.z0 + B.tile + 5) for (const c of s.parked) if (!c.gone) body(c, [-1.25, 0, 1.25], .85);
    for (const c of this.loose) if (c !== this.ride && c.kind === 'car') body(c, [-1.25, 0, 1.25], .85);
    for (const c of this.traffic) if (Math.abs((c.y || 0) - y) < 3) body(c, [-1.25, 0, 1.25], .85);
    for (const t of this.trams) if (t !== this.ride) for (const q of t.at) if (Math.abs(q.x - x) < 6 && Math.abs(q.z - z) < 6 && Math.abs(q.y - y) < 3) body(q, [-3, -1.5, 0, 1.5, 3], 1.1);
    return hit;
  }

  // --- getting in and out
  near() {
    const m = this.me; let best = null; const take = (what, d, lim) => { if (d < lim && (!best || d < best.d)) best = { what, d }; };
    for (const c of this.loose) take(c, hyp(c.x - m.x, c.z - m.z), c.kind === 'boat' ? 9 : 3.6);
    for (const s of squares.values()) if (Math.abs(s.x0 + 200 - m.x) < 210 && Math.abs(s.z0 + 200 - m.z) < 210) for (const c of s.parked) if (!c.gone) take(c, hyp(c.x - m.x, c.z - m.z), 3.2);
    for (const t of this.trams) if (t.v < 3) for (const q of t.at) take(t, hyp(q.x - m.x, q.z - m.z) - 2.5, 3.4);
    return best;
  }
  use() {
    const m = this.me;
    if (this.ride) {
      const c = this.ride, out = c.kind === 'boat' ? this.land(c) : this.beside(c);
      if (c.kind !== 'boat' && Math.abs(c.kind === 'tram' ? c.v : hyp(c.vx, c.vz)) > 4) return this.say('fast');
      if (!out) return this.say('noland'); if (c.kind === 'tram') { c.hold = 5; c.mine = false; }
      Object.assign(m, out, { v: 0, vy: 0, air: false }); this.ride = null; return this.say('out', { what: c });
    }
    const n = this.near(); if (!n) return; let c = n.what;
    if (c.gone === false) { c.gone = true; this.say('taken', { car: c }); c = { kind: 'car', type: c.type, paint: c.paint, x: c.x, z: c.z, y: ht(c.x, c.z), a: c.a, vx: 0, vz: 0, steer: 0 }; this.loose.push(c); if (this.loose.length > 14) { const k = this.loose.findIndex(l => l.kind === 'car' && !l.mine && l !== c); if (k >= 0) this.loose.splice(k, 1); } }
    if (c.kind === 'tram') { c.mine = true; c.hold = 0; c.door = 0; }
    this.ride = c; this.still = 0; this.say('in', { what: c });
  }
  beside(c) {
    const y = c.y ?? 0, w = c.kind === 'tram' ? 2.2 : 1.6;
    for (const t of [0, 1.5, -1.5, 4, -4]) for (const o of [-w, w, -w - 1, w + 1, w + 2.4, -w - 2.4]) { const p = side({ x: c.x + sin(c.a) * t, z: c.z + cos(c.a) * t, a: c.a }, o); if (!inside(p.x, p.z) && this.dry(p.x, p.z, y + .5) && Math.abs(floor(p.x, p.z, y + .6) - y) < 1.6) return { ...p, y: floor(p.x, p.z, y + .6), a: c.a }; }
    const q = this.onRoad(c.x, c.z), p = side(q, 3); return { x: p.x, z: p.z, y: floor(p.x, p.z, q.y + 1), a: q.a };
  }
  land(c) { for (let r = 2; r < 10; r += 1) for (let k = 0; k < 16; k++) { const x = c.x + sin(k * .3927) * r, z = c.z + cos(k * .3927) * r; if (ht(x, z) > .35 && !inside(x, z)) return { x, z, y: ht(x, z), a: k * .3927 }; } return null; }
  /** The one way out of every stuck place: back to the nearest street, or to the mooring. */
  rescue(why) {
    const c = this.ride; if (c?.kind === 'tram') return; this.still = 0;
    if (c?.kind === 'boat') Object.assign(c, { x: c.home.x, z: c.home.z, a: c.home.a, vx: 0, vz: 0 });
    else { const q = this.onRoad(this.at.x, this.at.z); q.lane = { x: q.x, z: q.z }; if (!q.e.one && Math.abs(wrap(q.a - this.at.a)) > 1.6) { const p = side(q, -q.e.w / 2); q.x = p.x; q.z = p.z; q.a += Math.PI; } const p = [...(c ? [] : [side(q, 3), side(q, -3)]), q, q.lane].find(p => !inside(p.x, p.z) && this.dry(p.x, p.z, q.y)) || q.lane; Object.assign(c || this.me, { x: p.x, z: p.z, y: floor(p.x, p.z, q.y + 1), a: q.a }, c ? { vx: 0, vz: 0, steer: 0 } : { v: 0 }); }
    this.say(c?.kind === 'boat' ? 'moor' : 'back', { why });
  }

  // --- car
  drive(c, i) {
    const fx = sin(c.a), fz = cos(c.a), road = roadAt(c.x, c.z), rough = road.gap > 2.8 && !deck(c.x, c.z);
    let f = c.vx * fx + c.vz * fz, s = -c.vx * fz + c.vz * fx;                          // forward, and sideways to the right
    const top = rough ? 14 : 34, gas = i.go;
    if (gas > 0) f += (f < 0 ? 15 : 8.2 * gas * Math.max(0, 1 - (f / top) ** 2)) * DT; else if (gas < 0) f += (f > .5 ? 17 * gas : 5 * gas * Math.max(0, 1 + f / 8)) * DT;
    f *= Math.exp(-DT * ((gas ? .04 : .35) + (rough ? .25 : 0) + (i.brake ? .7 : 0)));
    const y1 = floor(c.x + fx * 1.4, c.z + fz * 1.4, c.y + .8), y0 = floor(c.x - fx * 1.4, c.z - fz * 1.4, c.y + .8); f -= clamp((y1 - y0) / 2.8, -.35, .35) * 5 * DT;
    if (!gas && Math.abs(f) < .25) f = 0;
    const lim = .62 / (1 + (Math.abs(f) / 12) ** 1.5); c.steer += clamp(i.turn * lim - c.steer, -2.4 * DT, 2.4 * DT);
    const grip = i.brake ? 1.7 : rough ? 5 : 9.5; c.a -= f / 2.6 * Math.tan(c.steer) * (i.brake ? 1.35 : 1) * DT; s *= Math.exp(-DT * grip); c.skid = Math.abs(s) > 2.2 || (i.brake && Math.abs(f) > 6) ? 1 : 0;
    const gx = sin(c.a), gz = cos(c.a), keep = Math.abs(f) > 6 && i.brake ? .55 : 0;   // with the hand brake the old direction lives on
    c.vx = gx * f - gz * s; c.vz = gz * f + gx * s; if (keep) { c.vx = c.vx * (1 - keep) + (fx * f - fz * s) * keep; c.vz = c.vz * (1 - keep) + (fz * f + fx * s) * keep; }
    const v0 = hyp(c.vx, c.vz), X = c.x, Z = c.z; c.x += c.vx * DT; c.z += c.vz * DT;
    let hard = 0; for (const t of [1.3, -1.3, 0]) {
      const px = c.x + sin(c.a) * t, pz = c.z + cos(c.a) * t, h = this.solid(px, pz, .92, c.y); if (!h) continue;
      const dx = h[0] - px, dz = h[1] - pz; c.x += dx; c.z += dz; const n = c.vx * h[2] + c.vz * h[3];
      if (n < 0) { hard = Math.max(hard, -n); c.vx -= h[2] * n * 1.25; c.vz -= h[3] * n * 1.25; c.vx *= .985; c.vz *= .985; c.a += clamp((sin(c.a) * h[3] - cos(c.a) * h[2]) * -t * Math.min(3, -n) * .02, -.05, .05); }
    }
    if (hard > 2) this.say('bump', { hard });
    if (!this.dry(c.x, c.z, c.y)) { if (!finished(c.x, c.z, 3)) this.say('edge'); else if (v0 > 3) this.say('water'); c.x = X; c.z = Z; c.vx *= -.3; c.vz *= -.3; }
    const y = floor(c.x, c.z, c.y + .8); c.y += (y - c.y) * Math.min(1, DT * 18); c.v = c.vx * sin(c.a) + c.vz * cos(c.a); c.roll = (c.roll || 0) + c.v * DT;
    this.still = Math.abs(gas) > .5 && hyp(c.x - X, c.z - Z) < .006 ? this.still + DT : 0; if (this.still > 3) this.rescue('stuck');
  }

  // --- boat
  sail(c, i) {
    const fx = sin(c.a), fz = cos(c.a); let f = c.vx * fx + c.vz * fz, s = -c.vx * fz + c.vz * fx;
    f += (i.brake ? 0 : i.go > 0 ? 5 * i.go : 2.6 * i.go) * DT; f *= Math.exp(-DT * (.28 + Math.abs(f) * .012 + (i.brake ? 1.5 : 0))); s *= Math.exp(-DT * 1.1);
    c.steer += (i.turn - c.steer) * .06; c.a -= c.steer * DT * (.25 + Math.min(1, Math.abs(f) / 7) * .75) * (f < -.3 ? -1 : 1); const gx = sin(c.a), gz = cos(c.a); c.vx = gx * f - gz * s; c.vz = gz * f + gx * s;
    let x = c.x + c.vx * DT, z = c.z + c.vz * DT;
    for (const t of [2.2, -2, 0]) { const px = x + gx * t, pz = z + gz * t, d = ht(px, pz); if (d > -.45) { const nx = ht(px + 1.5, pz) - ht(px - 1.5, pz), nz = ht(px, pz + 1.5) - ht(px, pz - 1.5), l = hyp(nx, nz) || 1, n = (c.vx * nx + c.vz * nz) / l, k = Math.min(.25, (d + .45) * .5); x -= nx / l * k; z -= nz / l * k; if (n > 0) { if (n > 2.5) this.say('bump', { hard: n }); c.vx -= nx / l * n * 1.2; c.vz -= nz / l * n * 1.2; } } const h = push(px, pz, .9, 0); if (h) { x += h[0] - px; z += h[1] - pz; const n = c.vx * h[2] + c.vz * h[3]; if (n < 0) { c.vx -= h[2] * n * 1.3; c.vz -= h[3] * n * 1.3; } } }
    if (!finished(x, z, 6)) { this.say('edge'); c.vx *= -.4; c.vz *= -.4; x = c.x; z = c.z; } if (ht(x, z) > -.1) { x = c.x; z = c.z; c.vx *= -.2; c.vz *= -.2; }
    c.x = x; c.z = z; c.v = f; c.y = 0;
  }

  // --- tram
  placeTram(t) { const l = B.rail[t.line]; t.at = TRAM.cars.map(d => { const f = along(l, clamp(t.s - d - .4, 0, l.len)), b = along(l, clamp(t.s - d - 6.6, 0, l.len)); return { x: (f.x + b.x) / 2, z: (f.z + b.z) / 2, y: (f.y + b.y) / 2, a: Math.atan2(f.x - b.x, f.z - b.z), p: Math.atan2(f.y - b.y, 6.2) }; }); const q = t.at[0]; t.x = q.x; t.z = q.z; t.y = q.y; t.a = q.a; }
  rollTram(t, i) {
    const l = B.rail[t.line], stop = l.stops.findIndex(s => s.s > t.s - 9 && s.s < t.s + 400), next = l.stops[stop], gap = next ? next.s + 7 - t.s : 999;
    let want = 10.5; const bend = Math.abs(wrap(along(l, Math.min(l.len, t.s + 12)).a - t.a)); want = Math.min(want, 11 - bend * 11);
    const ahead = this.ahead(t, 6 + t.v * 1.7);
    if (i) { t.v += (i.go > 0 && !i.brake ? 1.7 * i.go * Math.max(0, 1 - t.v / 15.5) : i.go < 0 || i.brake ? -3.4 : -.12) * DT; if (t.v > 12 - bend * 9 && bend > .25) { t.v -= 4 * DT; } if (ahead < 5 && t.v > 0) { t.v = Math.max(0, t.v - 7 * DT); this.say('bell'); } }
    else { if (t.hold > 0) { t.hold -= DT; want = 0; } else if (next && gap < 45 && t.next !== stop + 1) want = Math.min(want, Math.max(gap > .6 ? .8 : 0, Math.sqrt(Math.max(0, 2 * 1.3 * (gap - .5))))); if (ahead < 99) want = Math.min(want, Math.max(0, (ahead - 4) * .8)); t.v += clamp(want - t.v, -3 * DT, 1.3 * DT); if (next && gap < .8 && t.next !== stop + 1 && t.v < .9) { t.v = 0; t.hold = 7; t.next = stop + 1; } }
    t.v = Math.max(0, t.v); t.s += t.v * DT;
    const here = next && Math.abs(gap) < 9 && t.v < .15; t.door += clamp((here ? 1 : 0) - t.door, -DT * 1.4, DT * 1.4);
    if (here && t.door > .95) { if (t.served !== stop) { t.served = stop; const off = Math.min(t.on, 1 + this.rand() * 4 | 0), n = this.waiting[t.line][stop]; t.on += n - off; this.waiting[t.line][stop] = 0; if (i) { this.carried += n; this.say('board', { n, stop: next }); } } }
    this.waiting.forEach(w => w.forEach((n, k) => { if (n < 8 && this.rand() < .0006) w[k] = n + 1; }));
    if (t.s > l.len - 1) { if (!i || t.v < .3) { t.end = (t.end || 0) + DT; } t.s = l.len - 1; t.v = 0; if (t.end === undefined) t.end = 0; if (t.end > (i ? 2 : .5)) { t.line = 1 - t.line; t.s = 22; t.next = 0; t.served = -1; t.end = 0; if (i) this.say('turn'); } else if (i && t.end < DT * 1.5) this.say('terminus'); }
    if (this.trams.some(o => o !== t && o.line === t.line && o.s > t.s && o.s - t.s < 27)) { t.v = 0; t.s -= t.s > 24 ? .01 : 0; }
    this.placeTram(t);
  }
  /** How far a tram's nose is from somebody on its track. */
  ahead(t, far) {
    const l = B.rail[t.line]; let best = 99; t.block = null; const test = c => { if (Math.abs(c.x - t.x) > far + 6 || Math.abs(c.z - t.z) > far + 6 || Math.abs((c.y || 0) - t.y) > 4) return; for (let d = 1; d < far; d += 1.5) { const q = along(l, Math.min(l.len, t.s + d)); if (hyp(q.x - c.x, q.z - c.z) < 1.9) { if (d < best) { best = d; t.block = c; } break; } } };
    if (this.ride !== t) test(this.at); for (const c of this.loose) if (c.kind === 'car' && c !== this.ride) test(c); for (const c of this.traffic) test(c); return best;
  }

  // --- traffic
  lane(c, s) { const e = c.e, q = along(e, c.dir > 0 ? s : e.len - s); if (c.dir < 0) q.a += Math.PI; return { ...side(q, c.off - (c.round > 0 ? 2.7 : 0) + (c.aside > 0 ? 2.6 : 0)), y: q.y, a: q.a }; }
  offset(e, r) { return e.one ? (e.w > 6 ? (r < .5 ? -1 : 1) * e.w / 4 : 0) : e.w > 12.4 ? (r < .5 ? e.w * .125 : e.w * .375) : e.w / 4; }
  ways(n, e) { return B.out[n].filter(([k]) => k !== e && k.p.length && this.open(k)); }
  open(e) { return e.ok ??= [0, e.len].every(s => { const q = along(e, s); return finished(q.x, q.z, 12); }); }
  spawnCar(from, to) {
    const m = this.at, list = this.cityEdges ||= B.edges.filter(e => e.cls !== 'service' && e.cls !== 'living_street' && e.len > 24 && this.open(e)), e = list[this.rand() * list.length | 0], dir = e.one || this.rand() < .5 ? 1 : -1, c = { kind: 'traffic', id: this.ids = (this.ids || 0) + 1, e, dir, s: this.rand() * e.len, r: this.rand(), v: 5, wait: 0, steer: 0 };
    c.off = this.offset(e, c.r); const q = this.lane(c, c.s), d = hyp(q.x - m.x, q.z - m.z); if (d < from || d > to || this.traffic.some(o => hyp(o.x - q.x, o.z - q.z) < 13)) return;
    c.type = this.rand() < .14 ? 2 : this.rand() * 2 | 0; c.paint = this.rand() * 9 | 0; Object.assign(c, { x: q.x, z: q.z, a: q.a, y: floor(q.x, q.z, q.y + 1) }); this.traffic.push(c);
  }
  moveCars() {
    const m = this.at, V = this.ride && this.ride.kind === 'car' ? Math.abs(this.ride.v || 0) : 0;
    if (this.traffic.length < this.wantCars && this.rand() < .2) this.spawnCar(150, 300);
    for (const c of this.traffic) {
      const e = c.e, left = e.len - c.s, look = 4.5 + c.v * .45;
      if (!c.next && left < 30) { const w = this.ways(c.dir > 0 ? e.b : e.a, e); if (w.length) { let k = 0, sum = 0; const wt = w.map(([n]) => n.rank < 5 ? 5 : 1), r = this.rand() * wt.reduce((a, b) => a + b); while (k < w.length - 1 && (sum += wt[k]) < r) k++; c.next = w[k]; } else if (!e.one) c.next = [e, -c.dir]; else c.lost = true; }
      let want = PACE[e.cls] || 7; const target = c.s + look <= e.len || !c.next ? this.lane(c, Math.min(e.len, c.s + look)) : this.lane({ e: c.next[0], dir: c.next[1], off: this.offset(c.next[0], c.r) }, Math.min(c.next[0].len, c.s + look - e.len));
      const da = wrap(Math.atan2(target.x - c.x, target.z - c.z) - c.a), d = Math.max(2, hyp(target.x - c.x, target.z - c.z));
      if (c.next && left < 22) { const turn = Math.abs(wrap(this.lane({ e: c.next[0], dir: c.next[1], off: 0 }, 2).a - this.lane(c, e.len).a)); if (turn > .3) want = Math.min(want, 4.2 + left * .3 * (turn > 1 ? 1 : 1.8)); }
      want = Math.min(want, 13 - Math.min(9, Math.abs(da) * 13));
      const n = c.dir > 0 ? e.b : e.a; if (B.out[n].length > 2 && left < 16) { const h = this.busy.get(n); if (!h || h === c || h.t !== undefined || !this.traffic.includes(h) || c.wait > 5) { if (left < 11) this.busy.set(n, c); } else want = Math.min(want, Math.max(0, (left - e.w * .5 - 4) * .8)); }
      if (c.hot && c.s > 9) { if (this.busy.get(c.hot) === c) this.busy.delete(c.hot); c.hot = null; }
      const seen = (o, long) => { const X = o.x - c.x, Z = o.z - c.z, f = X * sin(c.a) + Z * cos(c.a); if (f < 0 || f > 8 + c.v * 1.4 + long || Math.abs((o.y || 0) - c.y) > 3) return; const w = Math.abs(-X * cos(c.a) + Z * sin(c.a) - f * Math.tan(clamp(da, -.5, .5)) * .5); if (w < 1.75) want = Math.min(want, Math.max(0, (f - long - 3.6) * .85)); };
      if (c.wait > 6) c.bold = 3; else if (c.bold > 0) c.bold -= DT; // two cars turning past each other would wait for ever: the bolder one goes
      for (const o of this.traffic) if (o !== c && !(Math.abs(wrap(o.a - c.a)) > (c.bold > 0 ? .6 : 2.2) && (c.wait > 1 || c.bold > 0))) seen(o, 2.2); if (this.ride !== c) seen(this.ride || m, this.ride ? 2.2 : .8); if (c.round > 0) c.round -= DT; else { const w0 = want; for (const o of this.loose) if (o !== this.ride && o.kind === 'car') seen(o, 2.2); if (want < w0 && c.wait > 5) c.round = 5; }
      // nose to nose with a tram, which cannot steer: the car keeps right and creeps past; if even that fails, it is taken away
      if (this.trams.some(t => t.block === c && t.v < .6)) { c.jam = (c.jam || 0) + DT; if (c.jam > 2) c.aside = 5; } else if (c.jam > 0) c.jam -= DT * .5; if (c.aside > 0) { c.aside -= DT; want = Math.min(want, 3); }
      if (!(c.aside > 0)) for (const t of this.trams) if (Math.abs(t.x - c.x) < 45 && Math.abs(t.z - c.z) < 45) for (const q of t.at) for (const k of [-3, 0, 3]) seen({ x: q.x + sin(q.a) * k, z: q.z + cos(q.a) * k, y: q.y }, 1.6); for (const p of this.people) if (p.near < 40) seen(p, .6);
      c.v += clamp(want - c.v, -9 * DT, 2.6 * DT); if (c.v < .3 && want < .3) c.v = 0; c.wait = c.v < .4 ? c.wait + DT : 0; c.brakes = want < c.v - .4 || c.v < .3;
      c.a += clamp(2 * sin(da) / d * c.v, -1.6, 1.6) * DT; c.steer += (clamp(da, -.6, .6) - c.steer) * .1; c.x += sin(c.a) * c.v * DT; c.z += cos(c.a) * c.v * DT; c.s += c.v * DT * clamp(cos(da) + .1, .2, 1); c.roll = (c.roll || 0) + c.v * DT; c.y += (floor(c.x, c.z, c.y + 1.2) - c.y) * .3;
      if (c.s >= e.len) { if (c.next) { c.hot = n; c.s -= e.len; c.e = c.next[0]; c.dir = c.next[1]; c.off = this.offset(c.e, c.r); c.next = null; } else c.lost = true; }
      if (c.wait > 3 && !c.honked && hyp(m.x - c.x, m.z - c.z) < 11) { c.honked = true; this.say('honk', { x: c.x, z: c.z }); } if (c.v > 2) c.honked = false;
      if (hyp(c.x - m.x, c.z - m.z) > 340 || c.lost || c.jam > 14 || (c.wait > 25 && hyp(c.x - m.x, c.z - m.z) > 60) || ht(c.x, c.z) < 0 && !deck(c.x, c.z)) { c.dead = true; }
    }
    if (this.traffic.some(c => c.dead)) this.traffic = this.traffic.filter(c => !c.dead);
  }

  // --- passers-by: each walks along one line, on to the next one that begins where it ends
  lines() {
    if (this.walkLines) return this.walkLines; const out = [], ok = a => { for (let i = 0; i < a.length; i += 2) if (!finished(a[i], a[i + 1], 6) || ht(a[i], a[i + 1]) < .3 || inside(a[i], a[i + 1])) return false; return true; };
    const add = pts => { const run = [0], p = []; for (let i = 0; i < pts.length; i += 2) { p.push(pts[i], pts[i + 1], 0); if (i) run.push(run.at(-1) + hyp(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1])); } if (run.at(-1) > 14) out.push({ p, run, len: run.at(-1) }); };
    for (const e of B.edges) if (e.cls !== 'service' && !e.bridge && e.len > 24 && this.open(e)) for (const s of [-1, 1]) { const a = []; for (let d = 5; d < e.len - 4; d += 6) { const q = side(along(e, d), s * (e.w / 2 + 1.75)); a.push(q.x, q.z); } if (a.length > 5 && ok(a)) add(a); }
    for (const s of squares.values()) for (const [k, w, a] of s.path) if (k !== 3 && ok(a) && a.length > 3) add(a);
    this.ends = new Map(); out.forEach(l => [[0, 1], [l.len, -1]].forEach(([s, d]) => { const q = along(l, s), k = (q.x / 9 | 0) + '_' + (q.z / 9 | 0); (this.ends.get(k) || this.ends.set(k, []).get(k)).push([l, d]); }));
    return this.walkLines = out;
  }
  spawnWalker(from, to) { const m = this.at, l = this.lines(), n = l[this.rand() * l.length | 0]; if (!n) return; const s = this.rand() * n.len, q = along(n, s), d = hyp(q.x - m.x, q.z - m.z); if (d < from || d > to) return; this.people.push({ id: this.ids = (this.ids || 0) + 1, l: n, dir: this.rand() < .5 ? 1 : -1, s, v: 1.05 + this.rand() * .6, x: q.x, z: q.z, y: ht(q.x, q.z), a: q.a, step: 0, off: this.rand() * .8 - .4, hop: 0, hx: 0, hz: 0, near: d }); }
  movePeople() {
    const m = this.at, V = this.ride?.kind === 'car' ? hyp(this.ride.vx, this.ride.vz) : 0;
    if (this.people.length < this.wantPeople) this.spawnWalker(70, 170);
    for (const p of this.people) {
      p.near = hyp(p.x - m.x, p.z - m.z); p.s += p.v * p.dir * DT;
      if (p.s < 0 || p.s > p.l.len) { const q = along(p.l, clamp(p.s, 0, p.l.len)), o = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const k of this.ends.get(((q.x / 9 | 0) + i) + '_' + ((q.z / 9 | 0) + j)) || []) if (k[0] !== p.l) o.push(k); if (o.length && this.rand() < .85) { [p.l, p.dir] = o[this.rand() * o.length | 0]; p.s = p.dir > 0 ? 0 : p.l.len; } else { p.dir *= -1; p.s = clamp(p.s, 0, p.l.len); } }
      const q = along(p.l, p.s), a = q.a + (p.dir < 0 ? Math.PI : 0), t = side({ x: q.x, z: q.z, a }, .5 + p.off);
      if (V > 2.5 && p.near < 3.2 + V * .32 && p.hop <= 0) { const X = p.x - m.x, Z = p.z - m.z, f = X * sin(m.a) + Z * cos(m.a), o = -X * cos(m.a) + Z * sin(m.a); if (f > -1 && Math.abs(o) < 2.2) { const k = o < 0 ? -1 : 1; p.hop = 1.1; p.hx = -cos(m.a) * k; p.hz = sin(m.a) * k; this.say('hey', { x: p.x, z: p.z }); } }
      if (p.hop > 0) { p.hop -= DT; const k = p.hop > .55 ? 5.2 : 0; const h = [p.x + p.hx * k * DT, p.z + p.hz * k * DT]; if (!inside(h[0], h[1])) [p.x, p.z] = h; p.a += wrap(Math.atan2(p.hx, p.hz) - p.a) * .3; }
      else { const X = t.x - p.x, Z = t.z - p.z, d = hyp(X, Z), k = Math.min(d, (p.v + Math.min(2, d * .4)) * DT); if (d > .02) { p.x += X / d * k; p.z += Z / d * k; p.a += wrap((d > .5 ? Math.atan2(X, Z) : a) - p.a) * .12; } p.step += k; }
      p.y = ht(p.x, p.z); if (p.near > 200) p.dead = true;
    }
    if (this.people.some(p => p.dead)) this.people = this.people.filter(p => !p.dead);
  }
}

/** Shortest way by street, for the line on the map and for the bot: a list of [x, z]. */
export function route(from, to, walk = false) {
  const all = B.all ||= (() => { const o = Array.from({ length: B.nodes }, () => []); for (const e of B.edges) { o[e.a].push([e, 1]); o[e.b].push([e, -1]); } return o; })();
  const back = e => walk || !e.one, ok = e => e.fit ??= [0, e.len / 2, e.len].every(s => { const q = along(e, s); return finished(q.x, q.z, 8); }), a = roadAt(from.x, from.z, ok), z = roadAt(to.x, to.z, ok); if (!a.e) return []; let goal = z.e;
  if (!goal) { let d = 1e9; for (const e of B.edges) if (ok(e)) { const q = along(e, e.len / 2), k = hyp(q.x - to.x, q.z - to.z); if (k < d) { d = k; goal = e; } } }
  const dist = new Map(), prev = new Map(), open = []; const add = (n, d, p) => { if (d < (dist.get(n) ?? 1e9)) { dist.set(n, d); prev.set(n, p); open.push([d, n]); } };
  const g = project(goal, to.x, to.z).s, END = -1; add(a.e.b, a.e.len - a.s, [a.e, 1, null]); if (back(a.e)) add(a.e.a, a.s, [a.e, -1, null]);
  if (a.e === goal && (g >= a.s || back(goal))) add(END, Math.abs(g - a.s), [goal, g >= a.s ? 1 : -1, null]); // the last street, too, only the way it goes
  const done = new Set(); while (open.length && !done.has(END)) { let k = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i; const [d, n] = open.splice(k, 1)[0]; if (done.has(n)) continue; done.add(n); if (n === END) break; if (n === goal.a) add(END, d + g, [goal, 1, n]); if (n === goal.b && back(goal)) add(END, d + goal.len - g, [goal, -1, n]); for (const [e, dir] of all[n]) if (ok(e) && (dir > 0 || back(e))) add(dir > 0 ? e.b : e.a, d + e.len * (e.cls === 'service' ? 2.2 : 1), [e, dir, n]); }
  if (!done.has(END)) return walk ? [] : Object.assign(route(from, to, true), { against: true }); const steps = []; for (let n = END; n !== null;) { const p = prev.get(n); steps.unshift(p); n = p[2]; }
  const out = [], line = (e, dir, s0, s1) => { const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 5)); for (let i = 0; i <= n; i++) { const q = along(e, s0 + (s1 - s0) * i / n); if (dir < 0) q.a += Math.PI; const p = side(q, e.one ? 0 : Math.min(2.6, e.w / 4)); out.push([p.x, p.z]); } };
  steps.forEach(([e, dir], i) => line(e, dir, i ? (dir > 0 ? 0 : e.len) : a.s, i === steps.length - 1 ? g : dir > 0 ? e.len : 0)); return out;
}
/** A driver who uses only the keys a person has. */
export function bot(way) {
  let k = 0, slow = 0, rev = 0; return c => {
    while (k < way.length - 1 && hyp(way[k][0] - c.x, way[k][1] - c.z) < 4.5 + Math.abs(c.v || 0) * .45) k++;
    const da = wrap(Math.atan2(way[k][0] - c.x, way[k][1] - c.z) - c.a), f = way[Math.min(way.length - 1, k + 4)], db = Math.abs(wrap(Math.atan2(f[0] - c.x, f[1] - c.z) - c.a)), want = 12.5 - Math.min(9, (Math.abs(da) + db) * 7), d = hyp(way.at(-1)[0] - c.x, way.at(-1)[1] - c.z), last = k >= way.length - 2 && d < 7;
    slow = !last && Math.abs(c.v || 0) < .5 ? slow + 1 : 0; if (slow > 50) { rev = 75; slow = -40; } if (rev-- > 0) return { go: -1, turn: clamp(da * 2.4, -1, 1), brake: false, look: c.a, there: false };
    return { go: last ? (c.v > .4 ? -1 : 0) : (c.v || 0) < want ? .8 : (c.v || 0) > want + 1.5 ? -.7 : 0, turn: clamp(-da * 2.4, -1, 1), brake: false, look: c.a, there: last && Math.abs(c.v || 0) < 1.2 };
  };
}
