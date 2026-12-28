// node tools/pack.mjs [--dev]     src/ -> scene.js and index.html in the site's public folder. The two posters are made by tools/pictures.mjs.
import { build } from 'esbuild'; import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(here, '../apps/web/public/lab/bus-stop'), three = join(here, 'node_modules/three'); mkdirSync(out, { recursive: true });
await build({ entryPoints: [join(here, 'src/main.js')], bundle: true, format: 'iife', target: ['chrome100', 'safari16', 'firefox110'], minify: !process.argv.includes('--dev'), legalComments: 'none', charset: 'utf8', outfile: join(out, 'scene.js'), logLevel: 'warning',
  footer: { js: `/*! three.js ${JSON.parse(readFileSync(join(three, 'package.json'), 'utf8')).version}\n${readFileSync(join(three, 'LICENSE'), 'utf8').trim()}\n*/` } });
copyFileSync(join(here, 'index.html'), join(out, 'index.html')); console.log(`scene.js ${statSync(join(out, 'scene.js')).size >> 10} KB -> ${out}`);
