// Life inside the shops and cafes of rooms.js: who stands behind the counter, who drops in from the street, what they do there and where they go next. Only the room nearest to the player lives; the others wait.
import { around, person } from './life.js';
import { door, footway } from './nav.js';
import { KINDS, ROOMS, local, roomAt, spot, stepTo, turned, wayIn } from './rooms.js';
import { clamp, floor, rnd, wrap } from './world.js';
import { crowd, hoursAt, isOpen } from './hours.js';
const DT = 1 / 60, { sin, cos, hypot: hyp, abs, PI } = Math, NEAR = 45, FAR = 58;

export class Guests {
  constructor(game) { this.g = game; this.R = null; this.next = 0; this.look = 0; this.fresh = false; this.shown = undefined; }
  /** The page tells which room its picture shows (`shown`); until it is there the door stays shut. The rules alone wait for no picture. */
  get dark() { return this.shown !== undefined && this.shown !== this.R; }
  /** Is this shop working at this hour? */
  works(R) { return isOpen(R.poi, this.g.clock); }
  /** How full this shop is now, 0 to 1 (hours.js). */
  full(R) { return crowd(R.poi, this.g.clock, this.g.sky); }
  list(R = this.R) { return this.g.people.filter(p => p.in?.R === R && !p.dead); }

  tick() {
    const { g } = this, m = g.me, at = g.at; if (g.t >= this.look) {
      this.look = g.t + .4; let best = null; for (const R of ROOMS) { const d = hyp(R.step.x - at.x, R.step.z - at.z) - (R === this.R ? FAR - NEAR : 0); if (d < NEAR && (!best || d < best.d)) best = { d, R }; }
      if (this.R && (this.R !== best?.R || !ROOMS.includes(this.R))) this.leave(); if (best && best.R !== this.R) this.enter(best.R);
    }
    g.hall = g.ride ? null : roomAt(m.x, m.z); const R = this.R; if (!R) return; const hours = this.works(R), open = hours && !this.dark; if (this.fresh && !this.dark) { this.fresh = false; if (hours) this.fill(R); } const all = this.list(R), guests = all.filter(p => !p.staff);
    if ((open || g.folk && !this.dark) && !R.host) this.host(R, open); if (!open && R.host && !R.host.res && !guests.length && g.hall !== R) { R.host.dead = true; R.host = null; } /* one of the thirty goes when the shift ends, by the door */ R.lit = hours || !!R.host || g.hall === R; R.shut = !open && g.hall !== R; // after hours the last guests still come out, nobody goes in
    if (R.shut && !g.ride && m.v > .3 && g.t > (this.told || 0) && hyp(R.step.x - m.x, R.step.z - m.z) < 1.3) { this.told = g.t + 9; g.say('closed', { R, h: hours ? null : hoursAt(R.poi, g.clock).next }); } // h: the minute of the day at which it opens again, as the map has its hours
    // the door opens before whoever comes, and falls shut behind them
    const [dx, dz] = spot(R, R.door.u, -R.T / 2); let go = 0; for (const p of R.shut || g.ride ? all : [m, ...g.people]) { const d = hyp(p.x - dx, p.z - dz); if (d < 1.55 && (d < .75 || p.v > .2 && (dx - p.x) * sin(p.a) + (dz - p.z) * cos(p.a) > -.4)) go = 1; } const was = R.leaf; R.leaf = clamp(R.leaf + (go ? 2.6 : -1.1) * DT, 0, 1); if (go && was < .12 && R.leaf >= .12) g.say('shopdoor', { x: dx, z: dz });
    if (!open) for (const p of guests) if (p.in.wait > 14) p.in.wait = 4 + g.rand() * 10; // closing time
    if (open && g.t > this.next && !g.talk) { this.next = g.t + 14 + g.rand() * 22; const room = R.kind === 'cafe' ? Math.min(8, R.seats.length - 3) : 5; if (guests.length < room * clamp(.2 + this.full(R) * 1.1, .25, 1)) this.call(R); }
    for (const s of R.seats) if (s.who && s.who !== m && (s.who.dead || s.who.in?.seat !== s && s.who.in?.aim !== s)) s.who = null; if (R.line && (R.line.dead || R.line.in?.R !== R)) R.line = null;
  }
  /** Whoever serves here: one of the thirty of residents.js whose shift it is, also before the door opens; when none of them is due, the same passer-by every day. */
  host(R, open = true) {
    const S = this.g.folk?.staffFor(R); if (S) { const [u, v, a] = R.staff[0], [x, z] = spot(R, u, v), here = { x, z, poi: R.poi }; R.host = S.b = this.g.addPerson(S.p, 'staff', here, here, [[x, z]], { res: S, staff: R, in: { R, wait: 3, face: a, spot: 0 }, a: turned(R, a) }); return; } if (!open || this.g.folk?.due(R)) return;
    const { g } = this, l = around('homes', R.step.x, R.step.z, 900).sort((a, b) => a.n - b.n), job = KINDS[R.kind].job; let p = null; for (let k = 0; k < 400 && l.length && !p; k++) { const q = person(l[(rnd(R.id * .37 + k) * l.length) | 0].n, rnd(R.id * .91 + k * 1.7) * 8 | 0); if (q.age > 19 && q.age < 62 && (q.job === job || k > 300)) p = q; } if (!p) return;
    const [u, v, a] = R.staff[0], [x, z] = spot(R, u, v), here = { x, z, poi: R.poi }; R.host = g.addPerson({ ...p, job, at: R.poi, mood: p.mood === 'grumpy' ? 'kind' : p.mood }, 'staff', here, here, [[x, z]], { staff: R, in: { R, wait: 3, face: a, spot: 0 }, a: turned(R, a) });
  }
  enter(R) {
    const { g } = this; this.R = R; R.live = true; R.host = null; R.line = null; for (const s of R.seats) if (s.who !== g.me) s.who = null; this.next = g.t + 5; this.fresh = true;
  }
  /** Whoever was there before we came. */
  fill(R) {
    const { g } = this; this.host(R); const top = Math.round((R.kind === 'cafe' ? 7 : 3.5) * clamp(.15 + this.full(R), .2, 1)); /* a café at its fullest hour has seven at the tables when we come, a shop three or four */
    const own = g.folk ? g.folk.guestsIn(R) : []; for (let i = 0; i < top + own.length; i++) { const S = own[i], p = S ? S.p : this.somebody(R); /* those of the thirty who are here by the clock come first: they are surely here */ if (!p) continue; const free = R.seats.filter(s => !s.who && s.n !== 'stool'), sit = (R.kind === 'cafe' || R.kind === 'bakery') && free.length && g.rand() < .85, q = sit ? free[g.rand() * free.length | 0] : null, look = R.look[g.rand() * R.look.length | 0]; if (!q && (!look || this.list(R).some(o => o.in.goal === look))) continue; const [u, v] = q ? [q.u, q.v] : look, [x, z] = spot(R, u, v), here = { x, z, poi: R.poi };
      const o = g.addPerson(p, R.poi.kind, here, here, [[x, z]], { in: { R, plan: q ? [] : [['till']], goal: look }, ...(S && { res: S }) }); if (S) S.b = o; if (q) { this.sit(o, q); o.hold = null; o.in.wait = 15 + g.rand() * 150; } else { o.in.wait = 2 + g.rand() * 8; o.in.face = look[2]; o.a = turned(R, look[2]); } }
  }
  /** The clock was moved: whoever is in the room belongs to another hour, and it is filled again for this one. */
  again() { const R = this.R, { g } = this; if (!R) return; const l = this.list(R); for (const p of l) p.dead = true; g.people = g.people.filter(p => !l.includes(p)); /* nobody of the other hour walks out into this one */ this.leave(); this.enter(R); }
  leave() { const R = this.R; for (const p of this.list(R)) if (p.near > 30 || p.staff || !this.out(p)) p.dead = true; R.host = R.line = null; R.live = false; R.leaf = 0; for (const s of R.seats) if (s.who !== this.g.me) s.who = null; this.R = null; }
  somebody(R) { const { g } = this, l = around('homes', R.step.x, R.step.z, 800); for (let k = 0; k < 12 && l.length; k++) { const p = person(l[g.rand() * l.length | 0].n, g.rand() * 8 | 0); if (p.age > 13 && !g.people.some(o => o.id === p.id)) return p; } return null; }
  /** Asks a passer-by who is on foot nearby to drop in. */
  call(R) {
    const { g } = this, l = g.people.filter(p => !p.in && !p.res && !p.bike && !p.dog && !p.stop && !p.wait && !p.board && !p.talk && !p.crash && !p.fall && !p.gate && !p.drive && p.age > 13 && p.k < p.way.length && !p.after && p.to?.poi?.shop !== R.place); let best = null; for (const p of l) { const d = hyp(p.x - R.step.x, p.z - R.step.z); if (d > 6 && d < 80 && (!best || d < best.d)) best = { d, p }; } if (!best) return;
    const p = best.p, way = g.free(p, R.step); if (way) Object.assign(p, { after: { to: p.to, why: p.why }, why: R.poi.kind, from: { x: p.x, z: p.z }, to: { ...R.step, poi: R.poi }, way, k: 1, mark: -1, back: false, idle: 0 });
  }
  /** Somebody has come to the door of a shop: true when they go in as people do. */
  take(p) {
    const R = p.to?.poi?.shop && this.R?.place === p.to.poi.shop ? this.R : null; if (!R || p.drive || p.stop) return false; if (p.res?.shift(R)) { if (this.dark) return false; p.in = { R, plan: [['post']], path: [[R.door.u, -R.T / 2], [R.door.u, .55]], k: 0 }; p.k = p.way.length; p.stuck = 0; p.res.inside(); return true; } /* whoever works here has the key */ if (!this.works(R) || this.dark) { if (!this.works(R)) p.res?.note('shut'); /* a room that is only not shown yet is not a shut door: of that she says nothing */ this.home(p); return true; } const n = R.look.length, { g } = this, looks = R.kind === 'cafe' || !n ? [] : Array.from({ length: 1 + (g.rand() * 3 | 0) }, () => ['look', g.rand() * n | 0]);
    p.in = { R, plan: [...looks, ['till'], ...R.seats.length && (R.kind === 'cafe' || R.kind === 'bakery') && g.rand() < .7 ? [['sit']] : []], path: [[R.door.u, -R.T / 2], [R.door.u, .55]], k: 0 }; p.k = p.way.length; p.stuck = 0; p.res?.inside(); return true;
  }
  sit(p, s) { const [x, z] = spot(p.in.R, s.u, s.v); s.who = p; Object.assign(p, { x, z, a: turned(p.in.R, s.a), v: 0, sit: true }); Object.assign(p.in, { seat: s, aim: null, face: s.a, path: null }); }
  rise(p) { const s = p.in.seat; if (!s) return; const [x, z] = spot(p.in.R, ...s.out); s.who = null; Object.assign(p, { x, z, sit: false }); p.in.seat = null; }
  /** Out of the door and on with what they were doing. */
  out(p) { const R = p.in?.R; if (!R) return false; if (p.in.seat) this.rise(p); p.in = null; p.sit = false; p.x = R.step.x; p.z = R.step.z; return this.home(p); }
  /** Her time here is over (folk.js): from behind the counter, or from the table, out by the door. Not while the player waits for what they ordered. */
  dismiss(p) { const I = p.in; if (!I || I.going || I.mine || I.order > 0) return; if (p.staff) { const R = I.R; if (R.host === p) R.host = null; p.staff = null; p.in = { R, plan: [], going: true }; return; } I.going = true; I.plan = []; if (I.wait > 2) I.wait = 2; }
  home(p) { if (p.res) { if (!p.res.onward(p)) p.dead = true; return true; } /* one of the thirty knows where to be next */ const { g } = this, back = p.after; p.after = null; p.why = back?.why || 'home'; const from = { x: p.x, z: p.z }, near = hyp(p.home.x - p.x, p.home.z - p.z) < 900 ? { ...door(p.home), home: p.home } : null; for (const to of [back?.to, near]) { const way = to && g.free(from, to); if (way) { Object.assign(p, { from, to, way, k: 1, mark: -1, idle: 0, back: false, tries: 0, stuck: 0, fails: 0 }); return true; } } Object.assign(p, { from, to: from, way: [[p.x, p.z]], k: 1, idle: 6 }); return true; }

  /** One step of somebody inside. */
  step(p) {
    const { g } = this, I = p.in, R = I.R, turn = (a, k = .09) => { p.a += wrap(turned(R, a) - p.a) * k; }; p.y = floor(p.x, p.z, p.y + .5);
    if (p.talk) { p.v = 0; if (!p.sit) p.a += wrap(Math.atan2(g.me.x - p.x, g.me.z - p.z) - p.a) * .12; return; } if (p.staff) return this.serve(p);
    if (I.wait > 0) { I.wait -= DT; p.v *= .8; turn(I.face ?? 0); if (I.wait <= 0) { if (I.seat) this.rise(p); if (R.line === p) R.line = null; } return; }
    if (!I.path) { // what next?
      const job = I.plan.shift(); I.job = job?.[0] || 'out'; let to; if (I.job === 'till') { if (R.line && R.line !== p) { I.plan.unshift(job); I.wait = 1.2; return; } R.line = p; to = R.till; } else if (I.job === 'sit') { const l = R.seats.filter(s => !s.who); if (!l.length) return; const s = l[g.rand() * l.length | 0]; s.who = p; I.aim = s; to = s.out; } else if (I.job === 'look') { I.goal = R.look[job[1]]; to = I.goal; } else if (I.job === 'post') to = [R.staff[0][0], R.staff[0][1]]; else to = [R.door.u, .5];
      const [u, v] = local(R, p.x, p.z), way = wayIn(R, [u, v], to); I.path = way ? way.slice(1) : [to]; if (I.job === 'out') I.path.push([R.door.u, -R.T / 2], [R.door.u, -R.T - .9]); I.k = 0; if (!I.path.length) I.path.push(to);
    }
    const [tu, tv] = I.path[I.k], [X, Z] = spot(R, tu, tv), dx = X - p.x, dz = Z - p.z, d = hyp(dx, dz); if (d < (I.k < I.path.length - 1 ? .22 : .12)) { if (++I.k >= I.path.length) this.there(p); return; }
    p.v += (.95 - p.v) * .08; const s = Math.min(d, p.v * DT); let x = p.x + dx / d * s, z = p.z + dz / d * s; if (!(I.ghost > 0)) { const h = g.solid(x, z, .24, p.y, p, p); if (h) { x = h[0]; z = h[1]; } const m = g.me, D = hyp(x - m.x, z - m.z); if (!g.ride && !m.sit && D < .52 && D > .01) { x += (x - m.x) / D * (.52 - D); z += (z - m.z) / D * (.52 - D); } } else I.ghost -= DT;
    const went = hyp(x - p.x, z - p.z); p.stuck = went < s * .35 ? p.stuck + DT : Math.max(0, p.stuck - DT); if (p.stuck > 1.5) { p.stuck = 0; I.ghost = 1.2; } p.x = x; p.z = z; p.step += went; p.a += wrap(Math.atan2(dx, dz) - p.a) * .14;
  }
  there(p) {
    const { g } = this, I = p.in, R = I.R; I.path = null; p.v = 0; if (I.job === 'out') { p.in = null; this.home(p); return; }
    if (I.job === 'post') { const was = R.host; R.host = p; p.staff = R; p.in = { R, wait: 3, face: R.staff[0][2], spot: 0, order: was?.in?.order, mine: was?.in?.mine }; if (was && was !== p && !was.dead) { was.staff = null; was.in = { R, plan: [], going: true }; } return; } // behind the counter: whoever stood there goes home
    if (I.job === 'look') { I.wait = 3 + g.rand() * 8; I.face = I.goal[2]; } else if (I.job === 'sit') { const s = I.aim; I.aim = null; if (!s || s.who && s.who !== p) return; this.sit(p, s); I.wait = 45 + g.rand() * 150; if (R.kind === 'cafe') I.cup = true; }
    else if (I.job === 'till') { const h = R.host; I.face = h ? Math.atan2(...(([u, v], [a, b]) => [a - u, v - b])(local(R, p.x, p.z), R.staff[0])) : 0; I.wait = R.kind === 'cafe' ? 9 : 6; p.hold = I.plan.length && R.kind === 'cafe' ? 'cup' : KINDS[R.kind].give; if (h) h.in.order = I.wait; g.say('order', { p, R, x: p.x, z: p.z }); }
  }
  /** The player has asked for something: it is made or fetched, and handed over when they stand at the counter. */
  sell(p, v) { p.in.order = v[4] === 'cup' ? 7.5 : 4; p.in.mine = { v, t: this.g.t + 90 }; this.g.say('order', { p, R: p.in.R, x: p.x, z: p.z, mine: true }); }
  /** The one behind the counter: turns to whoever comes, goes to the machine or the shelf, wipes the counter. */
  serve(p) {
    const { g } = this, I = p.in, R = I.R, last = R.staff.length - 1, q = I.mine, m = g.me; if (q && (g.t > q.t || !(I.order > 1) && I.spot === 0 && p.v === 0 && g.hall === R && hyp(m.x - p.x, m.z - p.z) < 3.4)) { I.mine = null; if (g.t <= q.t) { m.hold = q.v[4]; m.since = g.t; m.item = q.v; g.say('served', { x: p.x, z: p.z, v: q.v }); g.shout(p, q.v[4] === 'cup' ? 'ready' : 'sold'); } }
    if (I.order > 0) { I.order -= DT; I.spot = I.order > 6 || I.order < 1.6 ? 0 : last; } else if ((I.wait -= DT) < 0) { I.wait = 6 + g.rand() * 14; I.spot = g.rand() < .65 ? 0 : g.rand() * (last + 1) | 0; }
    const [u, v, a] = R.staff[I.spot], [x, z] = spot(R, u, v), dx = x - p.x, dz = z - p.z, d = hyp(dx, dz); if (d > .06) { p.v += (.85 - p.v) * .1; const s = Math.min(d, p.v * DT); p.x += dx / d * s; p.z += dz / d * s; p.step += s; p.a += wrap(Math.atan2(dx, dz) - p.a) * .14; return; } p.v = 0;
    const me = g.hall === R && hyp(g.me.x - p.x, g.me.z - p.z) < 3.6 ? g.me : R.line; p.a += wrap((I.spot === 0 && me ? Math.atan2(me.x - p.x, me.z - p.z) : turned(R, a)) - p.a) * .08; }

  // --- the player
  /** A free seat within reach: { what, d } or null. */
  seat() { const { g } = this, R = g.hall; if (!R || g.me.sit) return null; let best = null; const [u, v] = local(R, g.me.x, g.me.z); for (const s of R.seats) if (!s.who) { const d = hyp(s.u - u, s.v - v), a = abs(wrap(turned(R, Math.atan2(s.u - u, v - s.v)) - g.me.a)); if (d < 1.15 && (!best || d + a * .2 < best.d)) best = { d: d + a * .2, what: { kind: 'seat', s, R } }; } return best; }
  down({ s, R }) { const m = this.g.me, [x, z] = spot(R, s.u, s.v); s.who = m; Object.assign(m, { x, z, a: turned(R, s.a), v: 0, vy: 0, air: false, sit: s }); this.g.say('sit', { x, z }); }
  up() { const m = this.g.me, s = m.sit, R = this.g.hall; m.sit = null; if (!s) return; s.who = null; if (R) [m.x, m.z] = spot(R, ...s.out); this.g.say('rise', { x: m.x, z: m.z }); }
}
