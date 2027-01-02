// Sitting on a bench of the street, and the day that runs while one sits there. The rules only, no three.js.
import { floor, inside, touch } from './world.js';
const { sin, cos, hypot: hyp, min } = Math, DT = 1 / 60;
/** How many times faster the clock goes while the button is held: an afternoon becomes evening in half a minute. How high the seat is, and how far from its middle one sits. */
export const RUSH = 720, SEAT = .49, ASIDE = .45;

export class Bench {
  constructor(toys) { this.toys = toys; this.g = toys.g; this.list = []; this.next = 0; }
  gather(near) { this.list = near(s => s.benches, 30); }
  /** Where one sits on this side of the bench. */
  spot(b, o) { return { x: b.x - cos(b.a) * o, z: b.z + sin(b.a) * o }; }
  near() { const m = this.g.me; let best = null; for (const b of this.list) if (Math.abs(b.y - m.y) < 1) for (const o of [-ASIDE, ASIDE]) { const p = this.spot(b, o), d = hyp(p.x - m.x, p.z - m.z); if (d < 1.3 && (!best || d < best.d)) best = { d, what: { kind: 'bench', toy: this, b, o } }; } return best; }
  use({ b, o }) { const m = this.g.me, p = this.spot(b, o); Object.assign(m, p, { y: b.y, a: b.a, v: 0, vy: 0, air: false, leap: null, on: { kind: 'bench', b, o, ...p, rush: 0, ran: false, free: false } }); this.g.say('sit', { ...p, bench: true }); }
  off() {
    const { g } = this, m = g.me, { b, o } = m.on; this.halt(); m.on = null; for (const f of [.62, .8, 1, -.9]) for (const k of [o, 0, -o, o * 2.6]) { const x = b.x - cos(b.a) * k + sin(b.a) * f, z = b.z + sin(b.a) * k + cos(b.a) * f; if (inside(x, z) || !g.dry(x, z, m.y) || touch(x, z, .3, m.y, true).length || g.solid(x, z, .3, m.y, m)) continue; Object.assign(m, { x, z, y: floor(x, z, m.y + .5) }); g.say('rise', { x, z }); return; } g.say('rise', { x: m.x, z: m.z });
  }
  /** The clock goes at its own pace again. What moves by the timetable or by the clock of its day is set to where the new hour has it, all at once. */
  halt() { const o = this.g.me.on; if (o?.ran) { o.ran = false; this.g.rush = false; this.g.anew(); this.g.say('later'); } }
  tick(i) {
    const { g } = this, o = g.me.on; if (o?.kind !== 'bench') { if (g.rush) { g.rush = false; g.anew(); } return; } const still = hyp(i.go || 0, i.turn || 0) < .3; if (still) o.free = true; else if (o.free) return this.off(); // who came with the key held down does not get up at once
    const held = !!(i.brake || i.stop); o.rush += ((held ? 1 : 0) - o.rush) * .05; if (held) { o.ran = g.rush = true; } else if (o.ran && o.rush < .03) this.halt(); if (!o.ran) { o.rush = 0; return; }
    const ms = DT * 1e3 * (RUSH - 1) * min(1, o.rush); g.now += ms; g.later += ms; if (g.t > this.next) { this.next = g.t + .05; g.glance(); }
  }
  clear() { this.halt(); }
}
