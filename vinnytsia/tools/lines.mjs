// Every line of the people that never changes, with the voices that may have to say it. Taken out of the source itself, so a new line is found by itself:
// `node tools/check.mjs "has a voice"` turns red until `node tools/voices.mjs` has spoken it.
import { readFileSync } from 'node:fs';
import { VOICES, voiceOf } from '../src/speech.js'; import { RESIDENTS } from '../src/residents.js'; import { PLACES } from '../src/places.js'; import { ADVICE } from '../src/goods.js'; import { JOBS, NAMES } from '../src/life.js'; import { HOLIDAYS } from '../src/time.js';
const src = f => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8'), cap = s => s[0].toUpperCase() + s.slice(1), said = new Map();
const add = (s, who = VOICES) => { s = s.trim(); if (!said.has(s)) said.set(s, new Set()); for (const v of who) said.get(s).add(v); }, OLD = ['granny', 'grandad'], GROWN = ['woman', 'man'];
/** What he says and what she says; a boy says his words with the voice of a woman. */
const both = (m, f, boys = true) => { add(m, ['man', 'grandad', ...boys ? ['woman'] : []]); add(f, ['woman', 'granny']); };
/** What a woman says instead, as talk.js has it. */
const HERS = [['Живий, цілий', 'Жива, ціла'], ['не побачив', 'не побачила'], ['Радий бачити', 'Рада бачити'], ['Прийшов завчасно', 'Прийшла завчасно'], ['Їхав собі', 'Їхала собі'], ['винен я', 'винна я']];
/** Lines that only some can say. */
const ONLY = { 'Я ще в школі.': GROWN, 'На пенсії. Маю нарешті час на місто й онуків.': OLD, 'Своє вже відпрацювали. Тепер садок і шахи.': OLD };

for (const text of [src('talk.js').split('const RUDE')[1], src('folk.js')]) for (const [, s] of text.matchAll(/(?:\[|add\()'([^'\\]*[а-яіїєґ][^'\\]*[.!?…])', ?'/gi)) { const h = HERS.find(([m]) => s.includes(m)); if (h) both(s, s.replace(...h)); else add(s, ONLY[s]); }
for (const l of Object.values(ADVICE)) for (const [, [s]] of l) add(s);
for (const d of ['Доброї ночі', 'Доброго ранку', 'Добрий день', 'Добрий вечір']) { add(`${d}!`); add(`${d}. Тільки швидко.`); add(`Е-е… ${d.toLowerCase()}.`); }
for (const s of ['Слухаю.', 'Чим допомогти?', 'О, знову ти!', 'Зберемося з друзями.', 'Ось тут поруч:', 'Знаєш таке місце:']) add(s);
for (const v of ['трамвай', 'тролейбус', 'автобус']) { add(`Чекаю на ${v}.`); add(`Йду на ${v}.`); }
for (const h of HOLIDAYS) add(`${h[2][0]}!`);
for (const [, , , , name, , fact] of PLACES) add(`${name}. ${fact}`);
both('Отут я не мастак.', 'Отут я не мастачка.'); add('Може, підказати дорогу?'); add('Студент.', ['man']); add('Студентка.', ['woman']);
both('Сьогодні ще нікуди не ходив.', 'Сьогодні ще нікуди не ходила.', false); both('Трамвая так і не дочекався, пішов пішки.', 'Трамвая так і не дочекалась, пішла пішки.', false); both('Ледве з-під коліс вискочив. А так нічого.', 'Ледве з-під коліс вискочила. А так нічого.', false);
for (const [k, [m, f, , kinds]] of Object.entries(JOBS)) if (!kinds) { const s = k === 'coder' ? 'Працюю з дому, тому виходжу хоч повітрям подихати.' : 'Робота не з легких, але своя.'; both(`${cap(m)}. ${s}`, `${cap(f)}. ${s}`, false); }
const called = (name, voice) => { if (OLD.includes(voice)) add(`Кличте мене ${voice === 'granny' ? 'пані' : 'пан'} ${name}.`, [voice]); { /* at sixty one has the old voice and not yet the «пан» */ add(`Мене звати ${name}. Приємно!`, [voice]); add(`${name}. А хто питає?`, [voice]); } add(`${name}…`, [voice]); };
NAMES.forEach((g, age) => g.forEach((l, woman) => l.forEach(([name]) => { called(name, voiceOf({ age: [20, 40, 70][age], woman })); if (!age && !woman) called(name, voiceOf({ age: 9, woman })); })));
for (const r of RESIDENTS) { const v = voiceOf(r), k = Object.keys(r.kin || {})[0], o = k && RESIDENTS.find(o => o.id === +k), t = cap(r.title[0]); called(r.name[0], v); add(r.bio[0], [v]); if (o) add(`${cap(r.kin[k][0])}: ${o.name[0]}.`, [v]); if (!r.work) add(r.job === 'retired' ? `${t}. Маю час на місто.` : `${t}. Працюю з дому.`, [v]); }
/** [the line, its voices] */
export const LINES = [...said].map(([s, v]) => [s, VOICES.filter(k => v.has(k))]);
