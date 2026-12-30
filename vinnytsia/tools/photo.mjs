// The game from where a photograph was taken, beside that photograph. The places, cameras, hours and seasons are in photos.json; the photographs stay outside the repository.
const HELP = `node tools/photo.mjs PLACE OUT [view ...]        PLACE is a key of tools/photos.json; without views all of them, one after another

PHOTOS=DIR   a folder of "photos.mjs get" (files end in _<number on Commons>.jpg): OUT/pair_<view>.jpg gets the photograph on the left or above, the game beside it
GAME=DIR     another build of the page, for a picture of how it was before
A view: { photo: number of the picture on Commons or null for an angle nobody photographed, size, eye: the seven numbers of SAN.eye, hour, sky, at }`;
import { spawnSync } from 'node:child_process'; import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), all = JSON.parse(readFileSync(join(here, 'photos.json'), 'utf8'));

/** Inside shot.mjs: one view. The walker stands seven metres behind the camera, or their own back is in the picture. */
export default async ({ run, shot }) => { const [place, name] = process.env.VIEW.split('/'), { eye: e, hour, sky, at } = all[place][name], d = Math.hypot(e[3] - e[0], e[5] - e[2]), x = e[0] - (e[3] - e[0]) / d * 7, z = e[2] - (e[5] - e[2]) / d * 7;
  await run(`document.body.className='play';document.head.append(Object.assign(document.createElement('style'),{textContent:'body *{visibility:hidden!important}#g{visibility:visible!important}'}));1`);
  await run(`(async()=>{SAN.ht=SAN.floorAt;SAN.day(${hour},${JSON.stringify(sky)},${Date.parse(at)});await SAN.still(g=>{g.ride=null;Object.assign(g.me,{x:${x},z:${z},y:SAN.floorAt(${x},${z})})},1);await SAN.still(null,40);SAN.eye(${e});SAN.hud()})()`); await shot(name); };

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stop = m => { console.error(m); process.exit(2); }, [place, out, ...only] = process.argv.slice(2); if (!place || !out || place.startsWith('-')) stop(HELP);
  const views = Object.hasOwn(all, place) ? all[place] : stop(`No place «${place}»: ${Object.keys(all).join(', ')}`), odd = only.find(n => !Object.hasOwn(views, n)); if (odd !== undefined) stop(`No view «${odd}» of ${place}: ${Object.keys(views).join(', ')}`); mkdirSync(out, { recursive: true });
  const photos = process.env.PHOTOS ? readdirSync(process.env.PHOTOS) : []; let bad = 0; const made = (r, file, what) => { if (r.status === 0 && existsSync(file)) return true; console.error(`${what}: ${r.error?.message || (r.signal ? 'stopped by ' + r.signal : r.status ? 'ended with ' + r.status : 'no picture came')}`); bad++; return false; };
  for (const [name, v] of Object.entries(views)) { if (only.length && !only.includes(name)) continue; const [w, h] = v.size, own = join(out, name + '.jpg'), pair = join(out, `pair_${name}.jpg`); for (const f of [own, pair]) rmSync(f, { force: true }); // a picture of the last run must not pass for one of this
    const r = spawnSync(process.execPath, [join(here, 'shot.mjs'), process.env.GAME || join(here, '../../apps/web/public/lab/vinnytsia'), out, fileURLToPath(import.meta.url), `${w}x${h}`, `step&at=${v.at}`], { env: { ...process.env, VIEW: `${place}/${name}` }, stdio: 'inherit' }); if (!made(r, own, name)) continue;
    if (!v.photo || !process.env.PHOTOS) continue; const f = photos.find(p => p.endsWith(`_${v.photo}.jpg`)); if (!f) { console.error(`${name}: no photograph ${v.photo} in ${process.env.PHOTOS}, it is at https://commons.wikimedia.org/?curid=${v.photo}`); bad++; continue; }
    const fit = i => `[${i}:v]scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:-1:-1,setsar=1,format=yuv420p[p${i}]`, q = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(process.env.PHOTOS, f), '-i', own, '-filter_complex', `${fit(0)};${fit(1)};[p0][p1]${w > h ? 'vstack' : 'hstack'}`, '-frames:v', '1', '-q:v', '3', pair], { stdio: 'inherit' }); made(q, pair, `pair of ${name}`); }
  process.exit(bad ? 1 : 0);
}
