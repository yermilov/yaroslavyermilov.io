// The baked city in node, for the checks: all of it, or only what lies within `r` metres of a point, as the page has it.
import { readFileSync, readdirSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { inflateRawSync } from 'node:zlib'; import * as W from '../src/world.js';
const dir = join(dirname(fileURLToPath(import.meta.url)), '../../apps/web/public/lab/vinnytsia/tiles');
export const read = f => { let v; new Function('CITY', readFileSync(join(dir, f + '.js'), 'utf8'))(new Proxy({}, { get: () => (_, b) => { v = JSON.parse(inflateRawSync(Buffer.from(b, 'base64'))); } })); return v; };
export function load(only = () => true) { W.setBase(read('base')); W.setFar(read('far')); for (const f of readdirSync(dir)) if (/^-?\d+_-?\d+\.js$/.test(f) && only(f.slice(0, -3))) W.addSquare(f.slice(0, -3), read(f.slice(0, -3))); return W; }
