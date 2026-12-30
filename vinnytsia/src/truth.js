// What is known about every house of the city and what is made up: where its height comes from and where its front does. The map and the view from above show it in colour.
import { B, finished, within2 } from './world.js';
import { known } from './soborna.js';
import { streetOf } from './life.js';
import { SIGHTS } from './talk.js';

/** From the surest to a plain guess: colour, [words], [the same for one house]. */
export const LOOKS = {
  height: [['#17605a', ['Поверхи видно на фото', 'Storeys counted on a photo']], ['#55a08a', ['Записано на карті OpenStreetMap', 'Written in OpenStreetMap']], ['#dfae52', ['Виміряно зі супутника, приблизно', 'Measured by satellite, roughly']], ['#a3978a', ['Ніхто не знає: взято звичайну', 'Nobody knows: a usual one']]],
  front: [['#17605a', ['За фотографіями цього будинку', 'From photographs of this house']], ['#dfae52', ['Бачили лише раз або збоку', 'Seen only once or from the side']], ['#a3978a', ['Вигадано за типом будинку', 'Made up from the kind of house']]],
};
let marks = null, sums = null; export const setTruth = v => { marks = v; sums = null; }; export const hasTruth = () => !!marks;
/** How high the models of the landmarks reach, spires and all: `h` of the map is only the plain block in their place. above.mjs measures the models. */
const TOPS = { station: 21.7, savoy: 26.4, tower: 43.2, capuchin: 22.9, cathedral: 40.5, nicholas: 21.1 };
/** The landmarks were built one by one from photographs, so they are known too: the name of the one this house is, or ''. */
export const landmark = b => b.mark ??= Object.keys(B.marks).find(k => { const m = B.marks[k]; let x = 0, z = 0; for (let i = 0; i < b.a.length; i += 2) { x += b.a[i] / b.a.length * 2; z += b.a[i + 1] / b.a.length * 2; } return m.r && within2(m.r, x, z); }) || '';
/** Which line of LOOKS the house n of a square of B.far belongs to. */
export function rankOf(look, key, n) {
  const b = B.far[key].blocks[n], F = known(b.id, b.a), seen = F ? F.f.seen ?? 2 : landmark(b) ? 2 : 0; if (look === 'front') return 2 - seen; if (seen) return 0; const m = +(marks?.[key]?.[n] ?? 0); return m > 1 ? 1 : m ? 2 : 3;
}
/** How many houses stand on each line. */
export function counts(look) { if (!sums) { sums = { height: [0, 0, 0, 0], front: [0, 0, 0] }; for (const key in B.far) for (let n = 0; n < B.far[key].blocks.length; n++) for (const l in sums) sums[l][rankOf(l, key, n)]++; } return sums[look]; }

const boxOf = b => b.box ||= [0, 1].flatMap(o => { let lo = 1e9, hi = -1e9; for (let i = o; i < b.a.length; i += 2) { lo = Math.min(lo, b.a[i]); hi = Math.max(hi, b.a[i]); } return [lo, hi]; }), tall = b => known(b.id, b.a)?.f.h ?? TOPS[landmark(b)] ?? b.h;
/** The house over this point, or null; a square's houses reach over its edge. With y only a house at least that high. */
export function houseAt(x, z, y = -1e9) {
  const T = B.tile, I = Math.floor(x / T), J = Math.floor(z / T); for (let i = I - 1; i <= I + 1; i++) for (let j = J - 1; j <= J + 1; j++) { const key = `${i}_${j}`, l = B.far[key]?.blocks; if (l) for (let n = 0; n < l.length; n++) { const b = l[n], q = boxOf(b); if (x > q[0] && x < q[1] && z > q[2] && z < q[3] && y < b.g + tall(b) + 1 && within2(b.a, x, z)) return { key, n, b, h: tall(b) }; } } return null;
}
const floorsOf = (n, en) => en ? `${n} ${n === 1 ? 'storey' : 'storeys'}` : `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'поверх' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'поверхи' : 'поверхів'}`;
/** The card of one house: { name, size, height, front } as [Ukrainian, English], what is open to all inside it, and whether a street that one can walk is there. Not before the marks have come. */
export function card({ key, n, b, h }) {
  const [x0, x1, z0, z1] = boxOf(b), x = (x0 + x1) / 2, z = (z0 + z1) / 2, F = known(b.id, b.a), rh = rankOf('height', key, n), rf = rankOf('front', key, n), s = SIGHTS().find(p => within2(b.a, p.x, p.z)), street = streetOf(x, z, 120), num = F?.f.floors && rh === 0 ? F.f.floors.length : rh === 1 && +marks[key][n] === 2 ? Math.max(1, Math.round((b.h - 1.5) / 3)) : 0, m = rh > 1 ? '≈ ' : '', r = Math.round(h);
  return { x, z, street: finished(x, z, 30), rh, rf, name: s?.name || street || ['Будинок', 'House'], size: [0, 1].map(e => `${num ? floorsOf(num, e) + ', ' : ''}${m}${r} ${e ? 'm' : 'м'}${landmark(b) ? e ? ' to the top of our model' : ' до верху нашої моделі' : ''}`), height: LOOKS.height[rh][1], front: LOOKS.front[rf][1], inside: B.poi.filter(p => p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1 && within2(b.a, p.x, p.z)).slice(0, 3).map(p => p.name) };
}
