// When trams, trolleybuses and buses leave: the game's own timetable, made after the real one. No picture here.
// What is taken from the real one (depo.vn.ua, 29.12.2026; marshrutky as of 10.12.2026) is for each line, each way and each kind of day
// the first and the last run, how many leave in every hour and how many minutes they are on the way. The minutes in between are ours.
import { off } from './time.js';
import { RUNS } from './runs.js';

const DAY = 1440;
/** The runs of a line that begin on such a day: minutes after midnight, in order. `day`: 0 a working day, 1 a day off. An hour of the table keeps its number of runs, and inside it they are spread evenly. */
const kept = new Map();
export function departures(kind, ref, way, day) {
  const key = `${kind} ${ref} ${way} ${day}`; let l = kept.get(key); if (l) return l; kept.set(key, l = []);
  const r = RUNS[`${kind} ${ref}`]?.[way]?.[day]; if (!r) return l; const [first, last, , from, n] = r, all = n.reduce((a, b) => a + b, 0); if (all < 2) { if (all) l.push(first); return l; }
  // how many have left by a moment: a line that climbs by n over each hour, between the first run and the last
  const at = [[first, 0]]; let sum = 0; n.forEach((k, i) => { sum += k; const end = Math.min(last, (from + i + 1) * 60); if (end > at.at(-1)[0]) at.push([end, sum]); else at.at(-1)[1] = sum; }); const top = at.at(-1)[1];
  for (let k = 0, i = 1; k < all; k++) { const want = top * k / (all - 1); while (i < at.length - 1 && at[i][1] < want) i++; const [t0, a] = at[i - 1], [t1, b] = at[i]; l.push(b > a ? t0 + (t1 - t0) * Math.min(1, (want - a) / (b - a)) : t1); }
  return l;
}
/** Minutes a run takes from end to end, on such a day. */
export const minutes = (kind, ref, way, day) => RUNS[`${kind} ${ref}`]?.[way]?.[day]?.[2] || 0;
/** Every run that is on its way at a moment of the clock (time.js): { way, day: 0 for one that began today and -1 for one of yesterday, k: its number that day, u: 0..1 how far it has come }. */
export function under(kind, ref, way, c) {
  const out = []; for (const back of [0, 1]) { const d = back ? { ...c, day: (c.day + 6) % 7, ...eve(c) } : c, free = off(d) ? 1 : 0, now = c.h * 60 + back * DAY, long = minutes(kind, ref, way, free); if (!long) continue; departures(kind, ref, way, free).forEach((t, k) => { if (t <= now && now < t + long) out.push({ way, day: -back, k, u: (now - t) / long }); }); } return out;
}
/** The day before, as far as `off` asks: the month and the day of the month. */
const eve = c => { const y = new Date(c.date * 864e5 - 864e5); return { date: c.date - 1, month: y.getUTCMonth(), of: y.getUTCDate() }; }, morrow = c => { const y = new Date(c.date * 864e5 + 864e5); return { date: c.date + 1, day: (c.day + 1) % 7, month: y.getUTCMonth(), of: y.getUTCDate() }; };
/** Minutes until the next run of a line is due at a place `u` (0..1) of its way, if nothing holds it up; null when none comes within `soon` minutes. */
export function due(kind, ref, way, u, c, soon = 24 * 60) {
  let best = null; for (const [shift, d] of [[-DAY, { ...c, day: (c.day + 6) % 7, ...eve(c) }], [0, c], [DAY, { ...c, ...morrow(c) }]]) { const free = off(d) ? 1 : 0, long = minutes(kind, ref, way, free); if (long) for (const t of departures(kind, ref, way, free)) { const w = t + shift + long * u - c.h * 60; if (w >= 0 && w <= soon && (best === null || w < best)) best = w; } } return best;
}
/** The run of today that is next to set out within `soon` minutes and that `had(k)` does not know yet: { k: its number, wait: minutes until then }, or null. One that should have left up to three minutes ago still counts. */
export function next(kind, ref, way, c, soon, had = () => false) { const k = departures(kind, ref, way, off(c) ? 1 : 0).findIndex((t, k) => t >= c.h * 60 - 3 && !had(k)), t = k < 0 ? 1e9 : departures(kind, ref, way, off(c) ? 1 : 0)[k] - c.h * 60; return t <= soon ? { k, wait: Math.max(0, t) } : null; }
