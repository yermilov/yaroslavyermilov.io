// Who lives in this city: every resident follows from the house and a number, the same every day. What they are up to depends on the hour, the day and the weather.
import { B, finished, ht, rnd, roadAt } from './world.js';
import { door } from './nav.js';
import { off } from './time.js';
import { choose, isOpen, openLately, openSoon } from './hours.js';
const hyp = Math.hypot, pick = (a, r) => a[Math.min(a.length - 1, r * a.length | 0)];

// --- residents
export const NAMES = [ // [male, female] by age: up to 29, 30 to 59, 60 and more
  [[['Максим', 'Maksym'], ['Артем', 'Artem'], ['Данило', 'Danylo'], ['Назар', 'Nazar'], ['Матвій', 'Matvii'], ['Тимофій', 'Tymofii'], ['Владислав', 'Vladyslav'], ['Богдан', 'Bohdan']], [['Софія', 'Sofiia'], ['Анастасія', 'Anastasiia'], ['Злата', 'Zlata'], ['Вероніка', 'Veronika'], ['Дарина', 'Daryna'], ['Соломія', 'Solomiia'], ['Єва', 'Yeva'], ['Поліна', 'Polina']]],
  [[['Андрій', 'Andrii'], ['Олександр', 'Oleksandr'], ['Сергій', 'Serhii'], ['Віталій', 'Vitalii'], ['Роман', 'Roman'], ['Юрій', 'Yurii'], ['Тарас', 'Taras'], ['Ігор', 'Ihor'], ['Дмитро', 'Dmytro']], [['Олена', 'Olena'], ['Наталя', 'Natalia'], ['Ірина', 'Iryna'], ['Тетяна', 'Tetiana'], ['Оксана', 'Oksana'], ['Юлія', 'Yuliia'], ['Світлана', 'Svitlana'], ['Марина', 'Maryna'], ['Катерина', 'Kateryna']]],
  [[['Микола', 'Mykola'], ['Василь', 'Vasyl'], ['Іван', 'Ivan'], ['Петро', 'Petro'], ['Володимир', 'Volodymyr'], ['Анатолій', 'Anatolii'], ['Степан', 'Stepan']], [['Галина', 'Halyna'], ['Людмила', 'Liudmyla'], ['Надія', 'Nadiia'], ['Марія', 'Mariia'], ['Ганна', 'Hanna'], ['Ніна', 'Nina'], ['Валентина', 'Valentyna'], ['Любов', 'Liubov']]],
];
/** key: [he, she, en, where one works, from, to] */
export const JOBS = {
  seller: ['продавець', 'продавчиня', 'shop assistant', ['shop', 'market', 'food'], 9, 19], barista: ['бариста', 'бариста', 'barista', ['cafe'], 8, 20], pharmacist: ['фармацевт', 'фармацевтка', 'pharmacist', ['pharmacy'], 8, 20], teacher: ['учитель', 'учителька', 'teacher', ['study'], 8, 15], banker: ['касир у банку', 'касирка в банку', 'bank teller', ['bank'], 9, 18],
  cook: ['кухар', 'кухарка', 'cook', ['cafe'], 10, 22], mechanic: ['автомеханік', 'автомеханікиня', 'car mechanic', ['car'], 9, 18], barber: ['перукар', 'перукарка', 'hairdresser', ['care'], 9, 19], postman: ['оператор на пошті', 'операторка на пошті', 'postal clerk', ['post'], 8, 19], guide: ['працівник культури', 'працівниця культури', 'culture worker', ['culture'], 10, 18],
  coach: ['тренер', 'тренерка', 'coach', ['sport'], 7, 21], coder: ['програміст', 'програмістка', 'programmer', null, 10, 19], builder: ['будівельник', 'будівельниця', 'builder', null, 8, 17], taxi: ['таксист', 'таксистка', 'taxi driver', null, 6, 23], tram: ['водій трамвая', 'водійка трамвая', 'tram driver', null, 5, 23],
};
const WORK = Object.keys(JOBS);
export function person(n, k) {
  const id = n * 8 + k, h = B.homes[n], r = q => rnd(id * .7391 + q * 13.17), woman = r(1) < .53, a = r(2), age = a < .13 ? 9 + r(3) * 9 | 0 : a < .33 ? 18 + r(3) * 12 | 0 : a < .74 ? 30 + r(3) * 30 | 0 : 60 + r(3) * 24 | 0, gen = age < 30 ? 0 : age < 60 ? 1 : 2;
  const job = age < 18 ? 'pupil' : age < 22 && r(5) < .7 ? 'student' : age > 62 && r(5) < .85 ? 'retired' : WORK[r(6) * WORK.length | 0];
  return { id, n, home: h, woman, age, name: pick(NAMES[gen][woman ? 1 : 0], r(4)), job, mood: r(7) < .2 ? 'grumpy' : r(7) < .45 ? 'chatty' : r(7) < .6 ? 'shy' : 'kind', pace: (age > 65 ? .85 : age < 18 ? 1.45 : 1.25) + r(8) * .35 };
}
/** Where a person works or studies: one real place, the same every day. */
export function workplace(p) {
  if (p.at !== undefined) return p.at; const kinds = p.job === 'pupil' || p.job === 'student' ? ['study'] : JOBS[p.job]?.[3]; if (!kinds) return p.at = null; const l = B.poi.filter(q => kinds.includes(q.kind) && hyp(q.x - p.home.x, q.z - p.home.z) < 2600); return p.at = l.length ? pick(l, rnd(p.id * .317)) : null;
}

// --- lists by place
const by = (list, key) => { if (B[key]) return B[key]; const m = B[key] = new Map(); for (const v of list) { const k = Math.floor(v.x / 200) * 1024 + Math.floor(v.z / 200); (m.get(k) || m.set(k, []).get(k)).push(v); } return m; };
/** Everything of a list within r metres of a point. */
export function around(what, x, z, r, ok = null) { const m = by(B[what], what + 'By'), out = []; for (let i = Math.floor((x - r) / 200); i <= Math.floor((x + r) / 200); i++) for (let j = Math.floor((z - r) / 200); j <= Math.floor((z + r) / 200); j++) for (const v of m.get(i * 1024 + j) || []) if (hyp(v.x - x, v.z - z) < r && (!ok || ok(v))) out.push(v); return out; }

// --- why people are out at this hour: [reason, weight]
const ERRAND = { shop: ['shop', 'market'], food: ['food'], cafe: ['cafe'], pharmacy: ['pharmacy'], bank: ['bank'], post: ['post'], church: ['church'], sport: ['sport'], culture: ['culture'], care: ['care'], study: ['study'] };
export function reasons(c, w) {
  const h = c.h, week = !off(c), bump = (a, b, m) => { let d = Math.abs(h - m); d = Math.min(d, 24 - d); return a + b * Math.exp(-((d / 1.3) ** 2)); }, dry = 1 - .8 * (w?.rain || 0), out = {
    work: week ? bump(1, 60, 7.8) + (h > 9 && h < 17 ? 8 : 0) : bump(.5, 10, 8.6), school: week && h > 7 && h < 15 ? bump(0, 30, 7.9) + bump(0, 16, 13.8) : 0, home: week ? bump(5, 60, 17.9) + bump(0, 25, 21) : 12 + bump(0, 25, 19), shop: h > 8.5 && h < 20 ? 14 + (week ? 0 : 14) : 0, food: h > 7 && h < 22 ? 14 + bump(0, 14, 18.5) : 1, cafe: h > 8 && h < 22 ? 9 + (week ? bump(0, 9, 13) : 10) : 0,
    pharmacy: h > 8 && h < 21 ? 4 : .5, bank: week && h > 9 && h < 17.5 ? 4 : 0, post: h > 8 && h < 19 ? 4 : 0, church: (c.day === 0 || c.month === 11 && c.of === 25) && h > 7 && h < 12 ? 16 : h > 8 && h < 19 ? 1.5 : 0, sport: h > 6.5 && h < 21 ? 4 + bump(0, 8, 18.8) : 0, culture: h > 11 && h < 19 ? (week ? 2 : 8) : 0, care: h > 9 && h < 19 ? 3 : 0,
    dog: (bump(1, 9, 7.2) + bump(0, 9, 20.5)) * (.4 + .6 * dry), stroll: (h > 9 && h < 22 ? (week ? 5 : 18) : .6) * dry * (w && w.temp < 0 ? .5 : 1), shift: h > 21 || h < 6 ? 10 : 0, late: h > 21.5 || h < 5 ? 12 : 0 };
  return Object.entries(out).filter(v => v[1] > 0);
}
export const draw = (list, r) => { let sum = 0; for (const v of list) sum += v[1]; r *= sum; for (const v of list) if ((r -= v[1]) < 0) return v[0]; return list[0][0]; };
const spotOf = v => v.kind ? { x: v.x, z: v.z, poi: v, ...v.shop && { nx: v.nx, nz: v.nz } } : { ...door(v), home: v };

/** A trip that begins or ends near a point: { p, why, from, to, way } or null. `rand` gives the numbers.
 *  Nobody sets out for a shut door: an errand goes to a place that is open, the fuller the likelier; work to one that is open or opens within an hour and a half; and whoever comes from a place left it while it was open or just after. */
export function trip(x, z, c, w, rand, far = 260) {
  let why = draw(reasons(c, w), rand()); const homes = around('homes', x, z, far, h => ht(h.x, h.z) > .3), shops = around('poi', x, z, far), out = rand() < .55; if (!homes.length && !shops.length) return null;
  const any = l => l[rand() * l.length | 0], who = (h, ok) => { for (let k = 0; k < 8; k++) { const p = person(h.n, rand() * 8 | 0); if (!ok || ok(p)) return p; } return null; }, full = l => choose(l, c, w, rand), close = (kinds, h, r = 1000, ok = null) => { const l = around('poi', h.x, h.z, r, q => kinds.includes(q.kind) && (!ok || ok(q))); if (!l.length) return null; const n = ok ? [any(l), any(l), any(l)] : [full(l), full(l), full(l)].filter(Boolean); return n.sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0] || null; }, lately = q => openLately(q, c);
  let p, from, to;
  if (why === 'home' || why === 'late') { // from somewhere to their own door
    if (homes.length && (out || !shops.length)) { p = who(any(homes)); const q = p && close(['shop', 'food', 'cafe', 'study', 'market', 'bank', 'sport', 'care', 'culture'], p.home, 800, lately); if (!q) return null; from = q; to = p.home; } else { const q = any(shops.filter(lately)), l = q ? around('homes', q.x, q.z, 900) : []; if (!l.length) return null; p = who(any(l)); from = q; to = p.home; }
  } else if (why === 'work' || why === 'shift' || why === 'school') {
    const ok = why === 'school' ? q => q.job === 'pupil' || q.job === 'student' : q => JOBS[q.job]?.[3]; for (let k = 0; k < 6 && !p; k++) { const h = out && homes.length ? any(homes) : any(around('homes', x, z, 900)) || any(homes); p = h && who(h, q => ok(q) && workplace(q) && (out || hyp(q.at.x - x, q.at.z - z) < far)); } if (!p) return null; from = p.home; to = workplace(p); const back = why === 'school' && c.h > 12; if (back ? !lately(to) : !(to.shop ? isOpen(to, c) : openSoon(to, c))) return null; /* to.shop: one of the four shops one walks into, where nobody comes before the door opens */ if (back) [from, to] = [to, from];
  } else if (why === 'dog' || why === 'stroll') { if (!homes.length) return null; p = who(any(homes), q => q.age > 12); if (!p) return null; from = p.home; to = any(around('homes', x, z, 420)) || from; }
  else { const kinds = ERRAND[why]; if (out && homes.length) { p = who(any(homes)); from = p?.home; to = p && close(kinds, from); } else { to = full(shops.filter(q => kinds.includes(q.kind))); if (!to) return null; const h = around('homes', to.x, to.z, 700); if (!h.length) return null; p = who(any(h)); from = p?.home; } if (rand() < .4 && to) [from, to, why] = [to, from, 'home']; }
  if (!p || !from || !to || from === to) return null; const a = spotOf(from), b = spotOf(to), long = hyp(a.x - b.x, a.z - b.z); if (long < 25 || !finished(a.x, a.z, 6) || !finished(b.x, b.z, 6)) return null;
  return { p, why, from: a, to: b, long };
}
/** The pavement beside a stop. */
export function stand(l, i, along, inside) { const s = l.stops[i]; if (s.spot) return s.spot; const q = along(l, s.s); let o = 2.8, p; do p = { x: q.x - Math.cos(q.a) * o, z: q.z + Math.sin(q.a) * o }; while ((inside(p.x, p.z) || roadAt(p.x, p.z).gap < 1) && (o += .4) < 13); return s.spot = { ...p, a: q.a }; }
/** The nearest stop to a point, of any line or of one kind, and only one that `ok(n, i)` says yes to: { n: the line, i, d }. */
export function stopNear(x, z, lim, along, inside, kind = null, ok = null) { let best = null; B.transit.forEach((l, n) => (!kind || l.kind === kind) && l.stops.forEach((s, i) => { if (i > l.stops.length - 2 || hyp(s.x - x, s.z - z) > Math.min(lim, best?.d ?? lim) + 16 || ok && !ok(n, i)) return; const q = stand(l, i, along, inside), d = hyp(q.x - x, q.z - z); if (d < lim && (!best || d < best.d)) best = { n, i, d, s, spot: q }; })); return best; }
/** The street a point stands on, in both languages, or null. */
export function streetOf(x, z, r = 90) { let best = null; for (let k = 0; k < 3 && !best; k++) for (let i = 0; i < (k ? 8 : 1); i++) { const q = roadAt(x + Math.sin(i * .785) * k * r / 3, z + Math.cos(i * .785) * k * r / 3, e => B.names[e.name]?.[0]); if (q.e && (!best || q.gap < best.gap)) best = q; } return best ? B.names[best.e.name] : null; }
export function districtOf(x, z) { let best = null; for (const d of B.district) { const k = hyp(d[2] - x, d[3] - z); if (!best || k < best.k) best = { k, name: [d[0], d[1]] }; } return best && best.k < 1200 ? best.name : null; }
