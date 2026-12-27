// Breaks the rules on purpose, one line at a time, and looks whether the check that guards them turns red.
const HELP = `node tools/broken.mjs [LIST.json] [--named] [--limit 120]        run in the game's folder; LIST is tools/broken.json if you name none

LIST: [{ "file": "game.js", "from": "text that is there once", "to": "text that breaks it", "check": "part of the check's name" }, ...]
--named   the checks take a name (node tools/check.mjs "a wall stops"): run only the one that is meant, much faster
--limit   seconds one run may take

tools/check.mjs prints «ok   name: numbers» or «FAIL name: numbers» for every check and exits with 1 when one failed. The name is all before
the first colon and never changes, so whatever was measured stands after it. Every break is made in a copy, so the game itself stays as it is.
«caught»: that very check was green before and fails now. Everything else needs a look:
MISSED   the rule is broken and the check does not see it    CRASHED  the check never got to its answer, which proves nothing
HANGS    no end within the limit                             NO PLACE «from» is not in the file, more than once, or behind a link
RED      something fails before anything is broken           NO CHECK no check has that name, or more than one`;
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

const stop = m => { console.error(m); process.exit(2); }, args = process.argv.slice(2); let list = null, named = false, limit = 120;
while (args.length) { const a = args.shift(); if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0); } else if (a === '--named') named = true; else if (a === '--limit') { limit = Number(args.shift()); if (!(limit > 0)) stop('--limit needs seconds'); } else if (a.startsWith('-') || list) stop(`«${a}» was not expected. See --help.`); else list = a; }
const game = realpathSync('.'), up = dirname(game); if (!existsSync('tools/check.mjs')) stop('There is no tools/check.mjs here: run this in the folder of the game.');
let breaks; try { breaks = JSON.parse(readFileSync(list || 'tools/broken.json', 'utf8')); } catch (e) { stop(`The list cannot be read: ${e.message}`); }
if (!Array.isArray(breaks) || !breaks.length || breaks.some(b => ['file', 'from', 'to', 'check'].some(k => typeof b?.[k] !== 'string') || !b.from || !b.check || !existsSync(b.file) || relative(game, resolve(b.file)).startsWith('..'))) stop('Every entry needs file (one that is there, inside the game), from, to and check, all of them texts.');

const live = new Set(), root = realpathSync(mkdtempSync(join(tmpdir(), 'broken-'))), end = p => { try { process.kill(-p.pid, 'SIGKILL'); } catch { /* it is gone */ } }; // the check with all it started
process.on('exit', () => { live.forEach(end); rmSync(root, { recursive: true, force: true }); }); for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(130));
/** A copy of the game. What lies beside it, and its node_modules, are only linked: checks may read data from there. */
const copy = n => { const d = join(root, String(n)), g = join(d, basename(game)); mkdirSync(d); for (const f of readdirSync(up)) if (f !== basename(game)) symlinkSync(join(up, f), join(d, f)); cpSync(game, g, { recursive: true, verbatimSymlinks: true, filter: f => !['node_modules', '.git'].includes(basename(f)) }); if (existsSync(join(game, 'node_modules'))) symlinkSync(join(game, 'node_modules'), join(g, 'node_modules')); return g; };
const run = (cwd, check) => new Promise(ok => {
  const p = spawn(process.execPath, ['tools/check.mjs', ...(named ? [check] : [])], { cwd, stdio: ['ignore', 'pipe', 'pipe'], detached: true }); live.add(p); let out = '', late = false; const t = setTimeout(() => { late = true; end(p); }, limit * 1000);
  p.stdout.on('data', b => out += b); p.stderr.on('data', b => out += b); p.on('exit', () => { live.delete(p); clearTimeout(t); end(p); });
  p.on('close', code => ok({ code, late, lines: out.split('\n').map(l => /^(ok|FAIL)\s+(.*)/.exec(l)).filter(Boolean).map(([line, mark, text]) => ({ line, red: mark === 'FAIL', text, name: text.split(':')[0].trim() })), why: out.split('\n').find(l => /Error\b/.test(l)) || '' }));
});
async function each(todo, f) { const out = []; let i = 0; await Promise.all(Array.from({ length: Math.max(1, Math.min(6, availableParallelism() >> 1)) }, async () => { while (i < todo.length) { const k = i++; out[k] = await f(todo[k], k); } })); return out; }

const whole = copy('whole'), first = new Map(), asked = [...new Set(breaks.map(b => b.check))]; // the control: green before the break
if (named) await each(asked, async c => first.set(c, await run(whole, c))); else { const r = await run(whole, ''); for (const c of asked) first.set(c, r); }
let bad = 0; const told = await each(breaks, async (b, n) => {
  const was = first.get(b.check), red = was.lines.find(l => l.red); if (was.late) return ['HANGS', 'before anything is broken']; if (red || was.code !== 0) return ['RED', red?.line || was.why || `the checks end with ${was.code}`];
  const mine = was.lines.filter(l => l.name.includes(b.check)); if (mine.length !== 1) return ['NO CHECK', `${mine.length} have it in their name ${mine.map(l => `«${l.name}»`).join(' ')}`];
  const text = readFileSync(b.file, 'utf8'), k = text.split(b.from).length - 1; if (k !== 1) return ['NO PLACE', `${k} times in ${b.file}: ${b.from.slice(0, 80)}`];
  const g = copy(n), f = join(g, b.file); let real = ''; try { real = realpathSync(f); } catch { /* a link to what is not in the copy */ } if (real !== f || !f.startsWith(root + sep)) return ['NO PLACE', `${b.file} is a link: name the file it leads to`];
  writeFileSync(f, text.replace(b.from, () => b.to)); const r = await run(g, b.check), same = r.lines.filter(l => l.name === mine[0].name), l = same[0]; rmSync(dirname(g), { recursive: true, force: true });
  if (r.late) return ['HANGS', '']; if (same.length !== 1 || r.code !== 0 && r.code !== 1) return ['CRASHED', r.why || `${same.length} answers, exit code ${r.code}`]; if (l.red && r.code === 0) return ['MISSED', 'it prints FAIL, but tools/check.mjs still exits with 0']; return [l.red ? 'caught' : 'MISSED', l.line];
});
told.forEach(([w, note], i) => { if (w !== 'caught') bad++; console.log(`${w.padEnd(9)}${breaks[i].check}${note ? '  |  ' + note.slice(0, 200) : ''}`); });
console.log(`${told.length - bad} of ${told.length} caught`); process.exit(bad ? 1 : 0);
