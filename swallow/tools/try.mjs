// node tools/try.mjs NAME SKILL [fold=never] [at=4]     one kind of player, twelve evenings
import { Game, Bot, TUNE } from '../src/game.js'; import { solid } from '../src/world.js';
const [n, s, ...kv] = process.argv.slice(2), o = Object.fromEntries(kv.map(k => k.split('=')).map(([a, b]) => [a, isNaN(b) ? b : +b]));
for (const k in o) if (k in TUNE) TUNE[k] = o[k];
const play = seed => { const g = new Game(seed), b = new Bot(+s, o), log = {}; let min = 9; while (!g.done) { g.step(b.hands(g)); min = Math.min(min, solid(...g.p)); for (const e of g.events.splice(0)) log[e.type] = (log[e.type] || 0) + 1; } return { g, log, min }; };
const r = Array.from({ length: 12 }, (_, i) => play(i + 1)), l = f => r.map(f).join(' '); console.log(n.padEnd(7), 'mean', (r.reduce((a, x) => a + x.g.fed, 0) / r.length).toFixed(0), 'fed', l(x => x.g.fed), '| happy', l(x => x.g.happy), '| caught', l(x => x.g.caught), '| bumps', l(x => x.g.bumps), '| trips', l(x => x.g.trips), '| back', l(x => x.log.back || 0), '| sip', l(x => x.log.sip || 0), '| min', Math.min(...r.map(x => x.min)).toFixed(3));
