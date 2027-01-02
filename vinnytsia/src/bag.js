// What the player carries and what can be done with it: an umbrella to open, bread to eat, coffee to drink, a book to read. The rules only, no three.js; the panel is in panel.js, the hand in people.js.
import { READ, USES } from './goods.js';

/** One lift of the hand to the face, seconds, and the moment in it when the bite is taken. */
export const LIFT = 1.2, BITE = .5;
const DT = 1 / 60;
const ease = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Both hands hold on: to a swing, to a sled. On a bench they are free, as at a table. */
const tied = m => m.on && m.on.kind !== 'bench';
export const UMBRELLA = { key: 'umbrella', name: ['Парасолька', 'Umbrella'], verb: 'open', left: 0, all: 0 };

export class Bag {
  constructor(g) { this.g = g; this.list = [{ ...UMBRELLA }]; this.hand = null; this.open = false; this.act = null; }
  get umbrella() { return this.list[0]; }
  /** A thing from the counter: into the hand, and into the bag with others of its kind. */
  add(kind, v) {
    const key = `${kind} ${v[0]}`, u = USES[key] || USES[v[0]]; let it = this.list.find(i => i.key === key); if (!it) this.list.push(it = { key, id: v[0], name: v[1], carry: v[4], verb: u.verb, piece: u.piece, left: 0, all: u.parts || 0, page: -1 });
    it.left += u.parts || 0; this.take(it); return it;
  }
  /** Into the hand; null: everything back into the bag. There is one hand for it, so an open umbrella is folded. */
  take(it) { if (it === this.hand || it && !this.list.includes(it)) return; /* a row of the panel may outlive its thing by a moment */ this.act = null; if (this.open) this.fold(); this.hand = it; if (it) this.g.say('take', this.here({ it })); }
  /** The bite is broken off. What had its last bite already is gone, though the hand was still coming down. */
  stop() { this.act = null; const h = this.hand; if (h?.all && !h.left) this.hand = null; }
  /** Does with a thing what one does with it. Without a name: with the one in the hand. */
  use(it = this.hand) {
    const { g } = this, m = g.me; if (!it || this.act || !this.list.includes(it)) return; if (g.ride || tied(m) || m.fall || m.swim) return g.say('busy');
    if (it.verb === 'open') { if (this.open) return this.take(null); if (g.hall) return g.say('indoors'); this.take(it); this.open = true; return g.say('umbrella', this.here({ open: true })); }
    this.take(it); this.act = { it, t: 0, done: false }; if (it.verb === 'read') g.say('read', this.here({ it }));
  }
  /** A piece of the bread in the hand for the pigeons. False when there is none. */
  crumble() { const h = this.hand; if (!h || this.act || h.verb !== 'eat' || !h.left) return false; h.left--; if (!h.left) { this.list.splice(this.list.indexOf(h), 1); this.hand = null; } return true; }
  fold() { this.open = false; this.g.say('umbrella', this.here({ open: false })); }
  /** How high the hand is on its way to the face, 0 to 1. */
  get lift() { const a = this.act; return !a || a.it.verb === 'read' ? 0 : ease(0, .4, a.t) - ease(.8, LIFT, a.t); }
  tick() {
    const { g } = this, m = g.me; if (g.ride || tied(m) || m.fall || m.swim) { this.stop(); if (this.open || g.ride || m.swim) this.take(null); } if (this.open && g.hall) this.take(null); // both hands are needed there, and nobody walks into a shop under an open umbrella
    const a = this.act, [at, end] = a?.it.verb === 'read' ? [.12, .25] : [BITE, LIFT]; /* a page is turned faster than a bite is taken */ if (a) { a.t += DT; if (!a.done && a.t >= at) { a.done = true; this.bite(a.it); } if (a.t >= end) this.stop(); }
    m.hold = this.hand && !this.open ? this.hand.carry : null;
  }
  bite(it) {
    if (it.verb === 'read') it.page = (it.page + 1) % READ[it.id].length; else if (it.all) { it.left--; if (!it.left) this.list.splice(this.list.indexOf(it), 1); }
    this.g.say('used', this.here({ it, left: it.left }));
  }
  here(o) { const { x, z } = this.g.me; return { x, z, ...o }; }
}
