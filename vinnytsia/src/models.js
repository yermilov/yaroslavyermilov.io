// Models made by others, packed by models/pack.py: typed arrays squeezed into one string, and pictures that go to the graphics card as one stack.
import * as T from 'three';
const TYPE = { i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array, f4: Float32Array, u4: Uint32Array }, bytes = b64 => { const b = atob(b64), v = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); return v; };
/** All arrays of a file by name; the bytes of one kind lie together in it, so they are put back in their places here. */
export async function arrays(d) {
  const raw = new Uint8Array(await new Response(new Blob([bytes(d.z)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()), out = {};
  for (const [k, [type, at, n]] of Object.entries(d.head)) { const A = TYPE[type], w = A.BYTES_PER_ELEMENT, v = new Uint8Array(n * w); for (let b = 0; b < w; b++) for (let i = 0, s = at + b * n; i < n; i++) v[i * w + b] = raw[s + i]; out[k] = new A(v.buffer); } return out;
}
/** Numbers that lie x x x y y y z z z -> x y z x y z, times k. */
export const mixed = (a, size, k, A = Float32Array) => { const n = a.length / size, v = new A(a.length); for (let i = 0; i < n; i++) for (let c = 0; c < size; c++) v[i * size + c] = a[c * n + i] * k; return v; };
export const steps = a => { const v = new Uint16Array(a.length); let s = 0; for (let i = 0; i < a.length; i++) v[i] = s += a[i]; return v; };
/** Pictures of one size as layers. The fourth channel: red of a second picture `alpha.src` cut at `alpha.at(layer)`, or whatever `alpha.make(pixels, N)` writes there. */
export async function stack(list, N, aniso, alpha = null, srgb = true) {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), out = new Uint8Array(N * N * 4 * list.length); c.width = c.height = N; const load = b => createImageBitmap(new Blob([bytes(b)])), extra = alpha?.src && await load(alpha.src);
  for (let i = 0; i < list.length; i++) { const im = await load(list[i]); g.drawImage(im, 0, 0, N, N); im.close(); const d = g.getImageData(0, 0, N, N).data; if (extra) { const r = alpha.at(i); if (r) { g.drawImage(extra, ...r, 0, 0, N, N); const m = g.getImageData(0, 0, N, N).data; for (let k = 0; k < d.length; k += 4) d[k + 3] = m[k]; } else for (let k = 3; k < d.length; k += 4) d[k] = 0; } alpha?.make?.(d, N); out.set(d, i * N * N * 4); }
  extra?.close(); const t = new T.DataArrayTexture(out, N, N, list.length); t.format = T.RGBAFormat; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
}
/** How much lighter or darker a point is than the cloth around it, for painting folds in another colour: half means the same. */
export function folds(d, N) {
  const K = N >> 4, sum = new Float32Array(K * K), n = new Float32Array(K * K), L = new Float32Array(N * N), at = (x, y) => { const s = n[y * K + x]; return s ? sum[y * K + x] / s : 0; };
  for (let i = 0; i < N * N; i++) { const v = ((d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 765) ** 2.2; L[i] = v; if (v > .0006) { const k = (i / N >> 4) * K + (i % N >> 4); sum[k] += v; n[k]++; } }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = Math.min(K - 1.001, Math.max(0, (x + .5) / 16 - .5)), v = Math.min(K - 1.001, Math.max(0, (y + .5) / 16 - .5)), a = u | 0, b = v | 0; let t = 0, w = 0; for (const [i, j, k] of [[a, b, (1 - u + a) * (1 - v + b)], [a + 1, b, (u - a) * (1 - v + b)], [a, b + 1, (1 - u + a) * (v - b)], [a + 1, b + 1, (u - a) * (v - b)]]) { const q = at(i, j); if (q) { t += q * k; w += k; } } d[(y * N + x) * 4 + 3] = w ? Math.min(255, Math.max(0, (L[y * N + x] + .004) / (t / w + .004) * 127.5)) : 127; }
}
