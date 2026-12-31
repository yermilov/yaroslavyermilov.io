// OPENROUTER_KEY_FILE=path node tools/voices.mjs [--dry] [--again "part of a line"] [--limit 3]     speaks every line of tools/lines.mjs that has no voice yet.
// ElevenLabs v4 through OpenRouter, $80 for a million letters: --dry tells the price and asks for nothing, --limit is the most dollars one run may spend.
// A line that is no longer in the source loses its files. Writes ../apps/web/public/lab/vinnytsia/voice/<voice>/<key>.js and src/spoken.js; pack.mjs after it. Needs ffmpeg.
import { spawnSync } from 'node:child_process'; import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { LINES } from './lines.mjs'; import { VOICES, key } from '../src/speech.js';
const NAME = { woman: 'jessica', man: 'roger', granny: 'matilda', grandad: 'bill' }, RATE = 24000, PRICE = 8e-5, DIR = fileURLToPath(new URL('../../apps/web/public/lab/vinnytsia/voice/', import.meta.url)), file = (v, s) => `${DIR}${v}/${key(s)}.js`;
const arg = k => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] ?? ''; }, dry = process.argv.includes('--dry'), again = arg('--again'), limit = +(arg('--limit') ?? 3); if (!(limit > 0) || again === '') { console.error('--limit needs dollars, --again a part of a line'); process.exit(2); }
/** Figures and foreign letters, as they are said. */
const ALOUD = [['Куди летиш?!', 'Куди летиш?'], ['1911 року', 'тисяча дев’ятсот одинадцятого року'], ['1870 року', 'тисяча вісімсот сімдесятого року'], ['1952-го', 'тисяча дев’ятсот п’ятдесят другого'], ['1746 року', 'тисяча сімсот сорок шостого року'], ['XVIII', 'вісімнадцятого'], ['XVII', 'сімнадцятого'], ['8 Березня', 'Восьме березня'], ['Roshen', 'Рошен'], ['«7AM»', '«Севен ей-ем»']];
export const aloud = s => { const t = ALOUD.reduce((a, [k, v]) => a.replaceAll(k, v), s); if (/[0-9A-Za-z]/.test(t)) throw Error(`nobody told how to say it: ${s}`); return t; };

const names = new Map(); for (const [s] of LINES) { const k = key(s), o = names.get(k); if (o) throw Error(`one key for two lines: «${o}» and «${s}»`); names.set(k, s); }
const todo = LINES.flatMap(([s, l]) => l.map(v => [s, v])).filter(([s, v]) => again !== null && s.includes(again) || !existsSync(file(v, s))), cost = todo.reduce((a, [s]) => a + aloud(s).length, 0) * PRICE;
console.log(`${todo.length} phrases to speak, about $${cost.toFixed(2)}`); if (dry) process.exit(0); if (cost > limit) { console.error(`more than --limit ${limit}`); process.exit(2); }

const sox = (args, input) => { const r = spawnSync('ffmpeg', ['-v', 'error', ...args], { input, maxBuffer: 1 << 28 }); if (r.status) throw Error(`ffmpeg: ${r.stderr}`); return r.stdout; };
/** No silence at the ends, one loudness for all, a small mp3. */
const tidy = mp3 => {
  const b = sox(['-i', 'pipe:0', '-ac', '1', '-ar', String(RATE), '-f', 'f32le', 'pipe:1'], mp3), a = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), W = 240, rms = []; for (let i = 0; i + W <= a.length; i += W) { let e = 0; for (let k = 0; k < W; k++) e += a[i + k] ** 2; rms.push(Math.sqrt(e / W)); }
  const top = Math.max(...rms), loud = rms.map((v, i) => [v, i]).filter(([v]) => v > top * .02).map(([, i]) => i); if (!(top > .001)) throw Error('silence'); const cut = a.slice(Math.max(0, (loud[0] - 3) * W), Math.min(a.length, (loud.at(-1) + 9) * W)), body = rms.filter(v => v > top * .1), k = .1 / Math.sqrt(body.reduce((s, v) => s + v * v, 0) / body.length);
  for (let i = 0; i < cut.length; i++) { const v = cut[i] * k, m = Math.abs(v); cut[i] = m < .6 ? v : Math.sign(v) * (.6 + .35 * Math.tanh((m - .6) / .35)); } return sox(['-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-b:a', '40k', '-map_metadata', '-1', '-write_xing', '0', '-f', 'mp3', 'pipe:1'], Buffer.from(cut.buffer));
};
/** Every request counts against the limit, a repeated one too: one that timed out may have been paid. */
let spent = 0; const speak = async (s, v, tries = 5) => {
  for (let n = 1; ; n++) { spent += aloud(s).length * PRICE; if (spent > limit) { todo.length = 0; throw Error(`--limit ${limit} is reached`); } const r = await fetch('https://openrouter.ai/api/v1/audio/speech', { method: 'POST', signal: AbortSignal.timeout(90e3), headers: { authorization: `Bearer ${secret}`, 'content-type': 'application/json' }, body: JSON.stringify({ model: 'elevenlabs/eleven-v4', input: aloud(s), voice: NAME[v], response_format: 'mp3', provider: { options: { elevenlabs: { language_code: 'uk' } } } }) }).catch(e => ({ ok: false, status: 0, text: () => e.message }));
    if (r.ok) return Buffer.from(await r.arrayBuffer()); if (n === tries || ![0, 402, 429, 500, 502, 503].includes(r.status)) throw Error(`${r.status} ${(await r.text()).slice(0, 200)}`); await new Promise(ok => setTimeout(ok, n * 3e3)); }
};
const secret = todo.length ? readFileSync(process.env.OPENROUTER_KEY_FILE || '', 'utf8').trim() : ''; for (const v of VOICES) mkdirSync(DIR + v, { recursive: true });
let done = 0, lost = 0; const work = async () => { for (let q; (q = todo.shift());) { const [s, v] = q; try { writeFileSync(file(v, s), `SPEAK('${v}/${key(s)}','${tidy(await speak(s, v)).toString('base64')}')\n`); if (++done % 50 === 0) console.log(done); } catch (e) { lost++; console.error(`${v} «${s}»: ${e.message}`); if (lost > 12) todo.length = 0; } } };
await Promise.all(Array.from({ length: 10 }, work));

const keep = new Set(LINES.flatMap(([s, l]) => l.map(v => file(v, s)))); for (const v of VOICES) for (const f of readdirSync(DIR + v)) if (!keep.has(`${DIR}${v}/${f}`)) rmSync(`${DIR}${v}/${f}`);
const spoken = LINES.map(([s, l]) => [key(s), l.reduce((a, v) => a | (existsSync(file(v, s)) ? 1 << VOICES.indexOf(v) : 0), 0)]).filter(q => q[1]).sort((a, b) => a[0] < b[0] ? -1 : 1);
writeFileSync(new URL('../src/spoken.js', import.meta.url), `// Made by tools/voices.mjs: the key of a phrase, and which voices (bits, in the order of VOICES in speech.js) have spoken it.\nexport const SPOKEN = ${JSON.stringify(Object.fromEntries(spoken)).replace(/"([a-z]\w*)":/g, '$1:')};\n`);
console.log(`${done} spoken, ${lost} lost`); process.exit(lost ? 1 : 0);
