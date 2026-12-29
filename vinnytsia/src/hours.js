// When a place is open and how full it is. The hours are those of the map where it has them; where it has none we take what such
// a place usually keeps, and say that it is a guess. How full a place is was never measured by anybody: it is worked out here from
// the kind of place, the hour, the day and the weather. No picture here.
import { B, clamp, rnd } from './world.js';
import { feast, off } from './time.js';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = 1440, MS = 864e5;
const span = (names, a, b) => { const i = names.indexOf(a), j = b ? names.indexOf(b) : i, n = names.length, on = Array(n).fill(false); if (i < 0 || j < 0) return null; for (let k = i; ; k = (k + 1) % n) { on[k] = true; if (k === j) break; } return on; };

/** One `opening_hours` of OpenStreetMap as rules in turn, or null when it says something we do not read.
 *  A rule: { on: seven days from Sunday, ph: on public holidays, nth: which such weekday of the month (-1 the last) or 0, months: twelve or null,
 *  spans: [[from, to]] in minutes of the day, `to` past 1440 when it runs over midnight, none when shut, add: beside the rules before it }. */
export function parse(text) {
  const s = String(text).replace(/"[^"]*"/g, ' ').replace(/\s*,\s*/g, ',').replace(/\s+/g, ' ').trim(), rules = []; if (!s) return null;
  for (const part of s.split(';')) {
    const l = part.trim().replace(/(\d),(?=[A-Z])/g, '$1\n').split('\n'); if (!l[0]) continue; // a comma before a day begins a rule that adds: «Mo-Fr 07:00-22:00, Sa 09:00-21:00»
    for (let k = 0; k < l.length; k++) {
      let r = l[k].trim(), months = null; if (r === '24/7') { rules.push({ on: Array(7).fill(true), ph: true, nth: 0, months: null, spans: [[0, DAY]], add: k > 0 }); continue; } /* also as the first of several: «24/7; PH off» */ const m = /^([A-Z][a-z]{2})(?:-([A-Z][a-z]{2}))?:? /.exec(r); if (m) { months = span(MONTHS, m[1], m[2]); if (!months) return null; r = r.slice(m[0].length); }
      const d = /^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:\[-?[1-5]\])?(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)(?: |$)/.exec(r); let on = Array(7).fill(!d), ph = !d, nth = 0;
      if (d) { if (d[1].endsWith(',')) return null; for (const q of d[1].split(',')) { const [, a, n, b] = /^([A-Za-z]+)(?:\[(-?\d)\])?(?:-([A-Za-z]+))?$/.exec(q); if (a === 'PH') { if (n || b) return null; ph = true; continue; } const got = span(DAYS, a, b); if (!got || n && (b || d[1].includes(','))) return null; if (n) nth = +n; on = on.map((v, i) => v || got[i]); } r = r.slice(d[0].length); }
      const spans = []; if (r !== 'off' && r !== 'closed') { if (!r) return null; for (const q of r.split(',')) { const t = /^(\d\d?):(\d\d)-(\d\d?):(\d\d)$/.exec(q); if (!t || +t[1] > 24 || +t[3] > 26 || +t[2] > 59 || +t[4] > 59) return null; const from = t[1] * 60 + +t[2]; let to = t[3] * 60 + +t[4]; if (from >= DAY) return null; if (to === DAY - 1) to = DAY; /* «00:00-23:59» is how some write the whole day */ if (to <= from) to += DAY; spans.push([from, to]); } }
      rules.push({ on, ph, nth, months, spans, add: k > 0 });
    }
  }
  return rules.length ? rules : null;
}

/** The calendar day with this number (days since 1970, as clock() of time.js counts them). */
export const dayOf = date => { const d = new Date(date * MS), of = d.getUTCDate(), month = d.getUTCMonth(); return { date, day: d.getUTCDay(), of, month, last: new Date(Date.UTC(d.getUTCFullYear(), month + 1, 0)).getUTCDate() }; };
const fits = (r, D) => (!r.months || r.months[D.month]) && (r.ph && feast(D) || r.on[D.day] && (!r.nth || (r.nth > 0 ? Math.ceil(D.of / 7) === r.nth : Math.ceil((D.last - D.of + 1) / 7) === -r.nth)));
/** When the place is open on that day: [[from, to]]. A later rule for the same day replaces the earlier ones, as the map means it.
 *  A night that runs past midnight stays whole even when the next day has a rule of its own («Fr,Sa 22:00-05:00; Su off» is open on Sunday at two):
 *  that is what whoever wrote it means, though the letter of the specification would cut it at midnight. No schedule of the city differs by this today. */
export const spansOn = (rules, D) => { let now = []; for (const r of rules) if (fits(r, D)) now = r.add ? [...now, ...r.spans] : r.spans; return now; };

/** What a kind of place usually keeps in Ukraine, where the map says nothing: a guess, and shown as one. */
export const USUAL = {
  cafe: '09:00-22:00', food: '08:00-21:00', shop: '10:00-19:00', market: '09:00-20:00', pharmacy: '08:00-20:00', bank: 'Mo-Fr 09:00-18:00', post: 'Mo-Fr 09:00-18:00; Sa 09:00-15:00', study: 'Mo-Fr 08:00-17:00',
  culture: 'Tu-Su 10:00-18:00', church: '07:00-19:00', sport: '07:00-22:00', care: '09:00-19:00', car: 'Mo-Sa 09:00-18:00', fuel: '24/7', hotel: '24/7', park: '24/7',
};
const TABLE = new Map(), table = (text, known) => { const k = (known ? '+' : '?') + text; let S = TABLE.get(k); if (!S) TABLE.set(k, S = { text, known, rules: parse(text), at: -1, st: null }); return S; };
/** The hours a place keeps: { text, known, rules }. `known` is false when they are the usual ones of its kind. */
export function hoursOf(p) { if (p.keeps) return p.keeps; const text = typeof p.hours === 'number' ? B.hours?.[p.hours] : p.hours, own = text ? table(text, true) : null; return p.keeps = own?.rules ? own : table(USUAL[p.kind] || USUAL.shop, false); }

/** Is it open at this moment of the clock? { open, known, always, till, next }, minutes counted from this day's midnight:
 *  `till` when it shuts (1440 and more: after midnight, 2880 and more: on a later day), `next` when it opens again (null: not within a week), `always` when it does not shut within a week. */
export function hoursAt(p, c) {
  const S = hoursOf(p), m = Math.floor(c.h * 60 + 1e-6), key = c.date * DAY + m; if (S.at === key) return S.st;
  const days = [-1, 0, 1, 2, 3, 4, 5, 6, 7].map(k => spansOn(S.rules, dayOf(c.date + k)).map(([a, b]) => [a + k * DAY, b + k * DAY])).flat().sort((a, b) => a[0] - b[0]); let till = null, next = null;
  for (const [a, b] of days) if (a <= m && m < b || till !== null && a <= till && b > till) till = Math.max(till ?? 0, b); // what follows without a gap is one opening: «10:00-24:00» today and «00:00-02:00» tomorrow
  if (till === null) next = days.find(([a]) => a > m)?.[0] ?? null;
  S.at = key; return S.st = { open: till !== null, known: S.known, always: till !== null && till >= 8 * DAY, till, next };
}
export const isOpen = (p, c) => hoursAt(p, c).open;
/** Open now, or until a little while ago: whoever walks away from a door came out of it. */
export const openLately = (p, c, min = 30) => { if (isOpen(p, c)) return true; const h = c.h - min / 60; return isOpen(p, h >= 0 ? { ...c, h } : { ...c, h: h + 24, date: c.date - 1 }); };
/** Open now or within so many minutes: whoever works there comes before the door opens. */
export const openSoon = (p, c, min = 90) => { const s = hoursAt(p, c); return s.open || s.next !== null && s.next - c.h * 60 <= min; };

// --- how full: by kind, a level and bumps [hour, height, width in hours] for a working day and for a day off; `sun` counts only Sundays and feasts as days off, `out` stands in the open air
const FULL = {
  cafe: { work: [.22, [9, .3, 1.2], [13.2, .6, 1.3], [19.3, .65, 1.8]], rest: [.25, [11.5, .45, 1.6], [14.5, .55, 2], [19.5, .75, 2.2]] },
  food: { work: [.3, [8.3, .25, 1], [12.5, .25, 1.5], [18.3, .7, 1.6]], rest: [.3, [11.5, .65, 2.2], [17.5, .45, 2]] },
  shop: { work: [.2, [13, .25, 1.5], [17.8, .45, 1.6]], rest: [.25, [13.5, .7, 2.6]] },
  market: { work: [.3, [10, .35, 2], [17.8, .45, 1.8]], rest: [.3, [11.5, .7, 2.6], [16, .4, 2]] },
  pharmacy: { work: [.25, [9.5, .2, 1.5], [18, .35, 1.6]], rest: [.22, [12, .25, 2.5]] },
  bank: { work: [.3, [10.5, .45, 1.4], [15, .35, 1.6]], rest: [.2, [11, .3, 1.5]] },
  post: { work: [.3, [11, .35, 1.6], [17.5, .5, 1.4]], rest: [.3, [11.5, .45, 1.8]] },
  study: { work: [.1, [10.5, .85, 3]], rest: [.05, [11, .15, 2]] },
  church: { work: [.08, [8.5, .2, 1], [17.5, .15, 1]], rest: [.12, [9.5, .8, 1.5], [17.5, .2, 1]], sun: true },
  sport: { work: [.2, [7.8, .35, 1.1], [19, .75, 1.6]], rest: [.25, [11, .55, 2], [17.5, .4, 2]] },
  culture: { work: [.1, [14, .2, 2], [18.8, .5, 1.4]], rest: [.15, [13.5, .5, 2], [18.5, .65, 1.6]] },
  care: { work: [.3, [12, .25, 2], [17.8, .45, 1.6]], rest: [.3, [12.5, .6, 2.4]] },
  car: { work: [.3, [10.5, .4, 2], [16, .3, 2]], rest: [.2, [11.5, .35, 2]] },
  fuel: { work: [.15, [8.2, .45, 1.2], [18, .5, 1.6]], rest: [.15, [13, .4, 3]] },
  hotel: { work: [.2, [8.5, .3, 1.2], [20.5, .35, 2]], rest: [.2, [9.5, .35, 1.4], [20.5, .4, 2]] },
  park: { work: [.06, [13, .2, 2], [18.5, .5, 1.8]], rest: [.1, [14.5, .8, 3]], out: true },
};
/** How full a place is at this moment, 0 (nobody: shut) to 1 (as full as it gets). An estimate, never a count of real people. */
export function crowd(p, c, w) {
  if (!isOpen(p, c)) return 0; const k = FULL[p.kind] || FULL.shop, free = k.sun ? c.day === 0 || feast(c) : off(c), [base, ...bumps] = free ? k.rest : k.work; let v = base; for (const [m, a, s] of bumps) v += a * Math.exp(-(((c.h - m) / s) ** 2));
  const rain = w?.rain || 0, snow = w?.snow || 0, t = w ? w.temp : 10, air = k.out ? (1 - .85 * rain) * (1 - .45 * snow) * (t < -3 ? .45 : t < 6 ? .75 : 1) : (1 - .2 * rain) * (1 - .12 * snow) * (t < -8 ? .85 : 1);
  return clamp(v * air * (.62 + .38 * rnd(p.i * 7.13 + 3.1)), .02, 1); // some places are simply liked more than others, the same every day
}
/** 0 shut, 1 quiet, 2 moderately busy, 3 busy. */
export const level = v => v <= 0 ? 0 : v < .3 ? 1 : v < .55 ? 2 : 3;
/** One of the open places of a list, the fuller the likelier; null when all are shut. `rand` gives the number. */
export function choose(list, c, w, rand) { let sum = 0; const l = []; for (const p of list) { const v = crowd(p, c, w); if (v > 0) { l.push([p, v + .12]); sum += v + .12; } } if (!l.length) return null; let r = rand() * sum; for (const q of l) if ((r -= q[1]) < 0) return q[0]; return l[l.length - 1][0]; }

/** Which share of the shop fronts of the city is open now, 0 to 1: so many shop windows are lit. */
const FRONT = ['cafe', 'food', 'shop', 'market', 'pharmacy', 'bank', 'post', 'care'];
let fronts = null, of = 0, shareAt = -1, shareIs = 0;
export function share(c) { const key = c.date * DAY + Math.floor(c.h * 60 + 1e-6), same = fronts && of === B.poi.length; if (key === shareAt && same) return shareIs; if (!same) { fronts = B.poi.filter(p => FRONT.includes(p.kind)); of = B.poi.length; } let n = 0; for (const p of fronts) if (isOpen(p, c)) n++; shareAt = key; return shareIs = fronts.length ? n / fronts.length : 0; }
/** Are the shop windows of the house with this number lit, when this share of the shop fronts is open? The same sum as in the shader of build.js; the pool of light on the pavement goes with the windows. A front with no number is always lit. */
export const shopLit = (id, share) => id === undefined || Math.fround(Math.fround(id * .618 + .37) % 1) <= share;

// --- words for the map
export const KIND = {
  cafe: ['Кафе чи ресторан', 'Café or restaurant'], food: ['Продукти', 'Groceries'], shop: ['Магазин', 'Shop'], market: ['Ринок чи торговий центр', 'Market or mall'], pharmacy: ['Аптека', 'Pharmacy'], bank: ['Банк', 'Bank'], post: ['Пошта', 'Post office'], study: ['Навчальний заклад', 'School or university'],
  culture: ['Заклад культури', 'Culture venue'], church: ['Храм', 'Place of worship'], sport: ['Спорт', 'Sport'], care: ['Салон краси', 'Beauty salon'], car: ['Автосервіс чи автомагазин', 'Car service or shop'], fuel: ['Заправка', 'Filling station'], hotel: ['Готель', 'Hotel'], park: ['Парк', 'Park'],
};
const UNTIL = [['неділі', 'Sunday'], ['понеділка', 'Monday'], ['вівторка', 'Tuesday'], ['середи', 'Wednesday'], ['четверга', 'Thursday'], ['п’ятниці', 'Friday'], ['суботи', 'Saturday']], FULLNESS = [null, ['За розрахунком зараз тихо', 'Quiet now, by our estimate'], ['За розрахунком людей помірно', 'Moderately busy now, by our estimate'], ['За розрахунком зараз людно', 'Busy now, by our estimate']];
const two = v => String(v).padStart(2, '0');
/** 21:00 for a minute of the day; 24:00 stays 24:00, what comes after midnight is told by its own hour. */
export const hm = m => { const v = m > DAY ? m % DAY : m; return `${two(v / 60 | 0)}:${two(v % 60)}`; };
/** What the map tells about a place: { name, kind, hours, full, open, known, level }, the texts as [Ukrainian, English]; `hours` and `full` may be null. */
export function tell(p, c, w) {
  const s = hoursAt(p, c), v = crowd(p, c, w), lv = level(v), late = s.open && !s.always && s.till - Math.floor(c.h * 60 + 1e-6) >= DAY, t = hm(s.open ? late ? s.till % DAY : s.till : (s.next ?? 0) % DAY), k = s.open ? late ? Math.floor(s.till / DAY) : 0 : Math.floor((s.next ?? 0) / DAY), wd = UNTIL[(c.day + k) % 7]; let hours; /* late: it shuts a day from now or later, and the hour alone would read as today's: the day is told too */
  if (!s.known) hours = p.kind === 'park' ? null : s.always || !s.open && s.next === null ? ['Години невідомі', 'Hours unknown'] : s.open ? late ? [`Години невідомі; зазвичай до ${wd[0]}, ${t}`, `Hours unknown; usually until ${wd[1]}, ${t}`] : [`Години невідомі; зазвичай до ${t}`, `Hours unknown; usually until ${t}`] : k ? ['Години невідомі; зазвичай о цій порі зачинено', 'Hours unknown; usually closed at this hour'] : [`Години невідомі; зазвичай з ${t}`, `Hours unknown; usually from ${t}`];
  else hours = s.always ? ['Цілодобово', 'Open round the clock'] : s.open ? late ? [`Відчинено до ${wd[0]}, ${t}`, `Open until ${wd[1]}, ${t}`] : [`Відчинено до ${t}`, `Open until ${t}`] : s.next === null ? ['Зачинено', 'Closed'] : k === 0 ? [`Зачинено до ${t}`, `Closed until ${t}`] : k === 1 ? [`Зачинено до завтра, ${t}`, `Closed until tomorrow, ${t}`] : [`Зачинено до ${wd[0]}, ${t}`, `Closed until ${wd[1]}, ${t}`];
  return { name: p.name, kind: KIND[p.kind] || KIND.shop, hours, full: FULLNESS[lv], open: s.open, known: s.known, level: lv };
}
