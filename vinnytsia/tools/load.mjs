// The baked city in node, for the checks.
import { readFileSync, readdirSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import * as W from '../src/world.js';
const dir = join(dirname(fileURLToPath(import.meta.url)), '../../apps/web/public/lab/vinnytsia/tiles');
export function load() { const CITY = { base: W.setBase, far() {}, square: v => W.addSquare(...v) }, run = f => new Function('CITY', readFileSync(join(dir, f), 'utf8'))(CITY); run('base.js'); for (const f of readdirSync(dir)) if (/^-?\d+_-?\d+\.js$/.test(f)) run(f); return W; }
