// What is said aloud. The lines that never change were spoken once, in Ukrainian, by four voices (tools/voices.mjs) and lie in voice/ as classic scripts, because the frame
// of the site has no origin and cannot fetch. A line is put together of such phrases; one with an hour, a price, a street or a shop filled in has a part nobody spoke, and stays a babble.
import { SPOKEN } from './spoken.js';

/** The voices, each a bit of a number in SPOKEN. A boy speaks with the voice of a woman, only higher, as in cartoons. */
export const VOICES = ['woman', 'man', 'granny', 'grandad'];
export const voiceOf = p => p.age >= 60 ? p.woman ? 'granny' : 'grandad' : p.woman || p.age < 14 ? 'woman' : 'man';
/** How fast, and so how high, a voice is played for this person: people of one voice are not one person. */
export const pitchOf = p => (p.age < 14 ? 1.14 : p.age < 18 ? 1.05 : p.age < 30 ? 1.02 : 1) * (.95 + (p.id * 7 % 11) * .01);
/** The name of a phrase: FNV-1a of its letters. */
export const key = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193); return (h >>> 0).toString(36); };
/** The phrases a line consists of, the longest first, as keys; null when this voice never spoke a part of it. */
export function phrases(line, voice, spoken = SPOKEN) {
  const w = line.trim().split(/(?<=[.!?…:])\s+/), bit = 1 << VOICES.indexOf(voice), out = [];
  for (let i = 0; i < w.length;) { let j = w.length; while (j > i && !(spoken[key(w.slice(i, j).join(' '))] & bit)) j--; if (j === i) return null; out.push(key(w.slice(i, j).join(' '))); i = j; }
  return out;
}

const wait = new Map(); globalThis.SPEAK = (k, s) => { wait.get(k)?.(s); };
/** One phrase as the bytes of an mp3; null when it does not come. */
export const load = (voice, k, limit = 4) => new Promise(ok => {
  const name = `${voice}/${k}`, s = document.createElement('script'), end = v => { clearTimeout(late); s.onload = s.onerror = null; s.remove(); wait.delete(name); ok(v); }, late = setTimeout(() => end(null), limit * 1e3);
  wait.set(name, b => { const t = atob(b), u = new Uint8Array(t.length); for (let i = 0; i < u.length; i++) u[i] = t.charCodeAt(i); end(u.buffer); }); s.onload = s.onerror = () => end(null); s.src = `voice/${name}.js`; document.head.append(s);
});
