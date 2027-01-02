// What a hill for a sled is. One rule for the tool that looks for them (tools/hills.mjs) and for the check that they are still there.
import { deck, finished, ht, inside, railAt, roadAt, span, touch, tramAt } from './world.js';
const { sin, cos, abs } = Math;
/** How long the clear lane is at least, and how far it falls. */
export const HILL = { long: 45, drop: 6 };
/** Is the lane from x, z the way `a` free for `L` metres, and does it only go down? */
export function lane(x, z, a, L) {
  for (let d = -2; d <= L; d += 1.5) for (const o of [0, -1.6, 1.6, -3.2, 3.2]) { const X = x + sin(a) * d - cos(a) * o, Z = z + cos(a) * d + sin(a) * o; if (!finished(X, Z, 30) || inside(X, Z) || ht(X, Z) < .5 || deck(X, Z) || span(X, Z) || roadAt(X, Z).gap < .5 || railAt(X, Z) < 4 || tramAt(X, Z) < 3 || abs(o) < 3 && touch(X, Z, .7, ht(X, Z)).length) return false; }
  let last = ht(x, z); for (let d = 3; d <= L; d += 3) { const y = ht(x + sin(a) * d, z + cos(a) * d); if (y > last + .15) return false; last = y; } return true;
}
