// node tools/pack.mjs [--dev]     src/ -> one script beside the page, in the site's public folder. The tiles are put there by bake.py.
import { build } from 'esbuild'; import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(here, '../apps/web/public/lab/vinnytsia'), dev = process.argv.includes('--dev'); mkdirSync(out, { recursive: true });
await build({ entryPoints: [join(here, 'src/main.js')], bundle: true, format: 'iife', target: ['chrome100', 'safari16', 'firefox110'], minify: !dev, legalComments: 'none', footer: { js: `/*! three.js ${JSON.parse(readFileSync(join(here, 'node_modules/three/package.json'), 'utf8')).version}\n${readFileSync(join(here, 'node_modules/three/LICENSE'), 'utf8').trim()}

${/^## Horse chestnut[^]*?(?=\n## |$(?![^]))/m.exec(readFileSync(join(here, 'models/NOTICE.md'), 'utf8'))[0].trim()}\n*/` }, charset: 'utf8', outfile: join(out, 'game.js'), logLevel: 'warning' });
copyFileSync(join(here, 'index.html'), join(out, 'index.html')); console.log(`game.js ${statSync(join(out, 'game.js')).size >> 10} KB -> ${out}`);
