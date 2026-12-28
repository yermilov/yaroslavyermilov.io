// A horse chestnut grown by TreeGen (MIT, see NOTICE.md) -> src/chestnut.js: one tree of height 1, small enough for a page.
//   git clone --branch v2.30.2 https://github.com/SamG-Coder/ProcThreeTree TREEGEN && (cd TREEGEN && npm install --ignore-scripts --omit=dev three@0.187.0)
//   node models/chestnut.mjs TREEGEN        needs cwebp (brew install webp)
// TreeGen's own tree has 153 000 triangles. We walk its growth grids and keep a few rings of every branch, and take its cards with twelve leaves each.
// The same cards carry bare twigs in winter, so they are kept as places, and the page chooses the picture.
import { execFileSync } from 'node:child_process'; import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const dir = process.argv[2]; if (!dir) { console.error('usage: node models/chestnut.mjs TREEGEN_DIR'); process.exit(2); }
const { ThreeJSTreeGen, createMeshLOD, generateMaps } = await import(pathToFileURL(resolve(dir, 'src/index.js')).href), { version } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
const recipe = { species: 'Horse Chestnut', seed: +(process.env.SEED || 11), branchCards: 'crossed', resolution: 1024 }, LEAVES = +(process.env.LEAVES || .028), RINGS = [[14, 10], [4, 5], [2, 3]]; // rings and sides of the trunk, a limb, a fork
const tree = new ThreeJSTreeGen(recipe), few = createMeshLOD(tree, LEAVES), H = tree.bounds.max.y, wood = tree.children[0].geometry, card = few.children[1].geometry;

// --- wood: rings of the growth grids; `bk` is where the bark's photograph lies, once round and nine times up, as on the other trees
const P = wood.attributes.position, N = wood.attributes.normal, grids = [], pos = [], nor = [], bk = []; let at = 0;
for (let i = 0; i < wood.lodGrids.length; i += 3) {
  const [rows, cols, level] = wood.lodGrids.slice(i, i + 3), [h, w] = [Math.min(rows, RINGS[level][0]), Math.min(cols, RINGS[level][1])], mid = r => { const c = [0, 0, 0]; for (let k = 0; k < cols; k++) for (let j = 0; j < 3; j++) c[j] += P.array[(at + r * (cols + 1) + k) * 3 + j] / cols; return c; }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); let up = mid(0)[1] / H * 9, last = mid(0);
  const round = Math.max(1, Math.round(far(last, [P.getX(at), P.getY(at), P.getZ(at)]) / H * 60)); grids.push(h, w);
  for (let y = 0; y <= h; y++) { const r = Math.round((y / h) ** (level ? 1 : 1.6) * rows), m = mid(r); up += far(m, last) / H * 9; last = m; for (let x = 0; x <= w; x++) { const v = at + r * (cols + 1) + Math.round(x * cols / w); pos.push(P.getX(v) / H, P.getY(v) / H, P.getZ(v) / H); nor.push(N.getX(v), N.getY(v), N.getZ(v)); bk.push(x / w * round, up); } }
  at += (rows + 1) * (cols + 1);
}

// --- cards: four corners each, which of the four pictures, and how deep in the crown it hangs
const Q = card.attributes.position, V = card.attributes.uv, C = card.attributes.color, corners = [], tile = [], shade = [], cards = Q.count / 4, grey = i => C.getX(i) * .3 + C.getY(i) * .59 + C.getZ(i) * .11;
if (!Number.isInteger(cards) || card.index.count !== cards * 6) throw Error('cards of another shape: the reduction must leave two triangles each');
for (let i = 0; i < cards; i++) { const u = (V.getX(i * 4) + V.getX(i * 4 + 1)) / 2, v = (V.getY(i * 4) + V.getY(i * 4 + 2)) / 2; tile.push((u > .5 ? 1 : 0) + (v > .5 ? 2 : 0)); for (let k = 0; k < 4; k++) { corners.push(Q.getX(i * 4 + k) / H, Q.getY(i * 4 + k) / H, Q.getZ(i * 4 + k) / H); shade.push(grey(i * 4 + k)); } }
const top = shade.slice().sort((a, b) => a - b)[shade.length * .98 | 0];

// --- the picture: how light a leaf is and where it ends, side by side in grey; the page gives the green, the gold and the brown
const map = generateMaps(tree.recipe, 'leaf').albedo.image, S = map.width / 2, px = map.data, two = Buffer.alloc(S * S * 2 * 3); let sum = 0, n = 0; const lum = i => px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11;
for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) { sum += lum(i); n++; } const mean = (x, y, f) => { let v = 0; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) v += f(((y * 2 + b) * S * 2 + x * 2 + a) * 4) / 4; return v; };
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { two.fill(Math.min(255, mean(x, y, lum) / (sum / n) * 178), (y * S * 2 + x) * 3, (y * S * 2 + x) * 3 + 3); two.fill(mean(x, y, i => px[i + 3]), (y * S * 2 + S + x) * 3, (y * S * 2 + S + x) * 3 + 3); }
const tmp = mkdtempSync(join(tmpdir(), 'chestnut-')); let webp; try { writeFileSync(join(tmp, 'a.ppm'), Buffer.concat([Buffer.from(`P6\n${S * 2} ${S}\n255\n`), two])); execFileSync('cwebp', ['-quiet', '-q', '78', join(tmp, 'a.ppm'), '-o', join(tmp, 'a.webp')]); webp = readFileSync(join(tmp, 'a.webp')); } finally { rmSync(tmp, { recursive: true, force: true }); }

const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64'), i16 = (a, k) => b64(Int16Array.from(a, v => { const q = Math.round(v * k); if (Math.abs(q) > 32767) throw Error('too far out'); return q; })), i8 = a => b64(Int8Array.from(a, v => Math.round(v * 127)));
const out = `// Made by models/chestnut.mjs with TreeGen ${version}: do not edit. Horse chestnut, seed ${recipe.seed}: ${grids.length / 2} branches, ${cards} cards.\nexport const TREE = ${JSON.stringify({ grids: b64(Uint8Array.from(grids)), pos: i16(pos, 25000), nor: i8(nor), bk: i16(bk, 1024), corners: i16(corners, 25000), tile: b64(Uint8Array.from(tile)), shade: b64(Uint8Array.from(shade, v => Math.max(0, Math.min(255, v / top * 255)))) }).replace(/"(\w+)":/g, '$1:')};\nexport const LEAF = '${webp.toString('base64')}';\n`;
const file = join(dirname(fileURLToPath(import.meta.url)), '../src/chestnut.js'); writeFileSync(file, out); let wt = 0; for (let i = 0; i < grids.length; i += 2) wt += grids[i] * grids[i + 1] * 2; console.log(`wood ${wt} triangles, cards ${cards * 2}, wide ${Math.max(...corners.filter((_, i) => i % 3 !== 1).map(Math.abs)).toFixed(2)}, picture ${webp.length >> 10} KB, file ${out.length >> 10} KB`);
