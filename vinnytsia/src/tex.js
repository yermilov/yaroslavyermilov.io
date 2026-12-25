// Photographed surfaces (Poly Haven, CC0) as two stacks of pictures on the graphics card: colour, and slope with height.
import * as T from 'three';
import { U } from './kit.js';
export const L = { asphalt: 0, asphalt2: 1, pavers: 2, slabs: 3, cobble: 4, grass: 5, forest: 6, trail: 7, gravel: 8, plaster: 9, plaster2: 10, brick: 11, concrete: 12, tiles: 13, iron: 14, felt: 15, snow: 16, bark: 17 };
/** For fragment shaders: colour as a factor around 1, and slope with height; both without a visible repeat. */
export const TEX = `
#ifndef TEX_
#define TEX_
precision highp sampler2DArray;uniform sampler2DArray tCol,tNrm;
vec3 tone(vec2 p,float l){return texture(tCol,vec3(p,l)).rgb*2.5;}
vec3 bump(vec2 p,float l){vec3 n=texture(tNrm,vec3(p,l)).rgb;return vec3(n.xy*2.-1.,n.z);}
void lay(vec2 p,float l,out vec3 c,out vec3 n){float k=smoothstep(.38,.62,n2(p*.17+l));const mat2 r=mat2(.8,.6,-.6,.8);vec2 q=r*p*.77+17.3;c=mix(tone(p,l),tone(q,l),k);vec3 b=bump(q,l);b.xy=b.xy*r;n=mix(bump(p,l),b,k);}
#endif
`;
const bytes = b64 => { const b = atob(b64), v = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); return new Blob([v], { type: 'image/jpeg' }); };
export async function surfaces(list, phone, aniso) {
  const N = phone ? 256 : 512, n = list.length, out = [0, 1].map(() => new Uint8Array(N * N * 4 * n));
  await Promise.all(list.flatMap((pair, i) => pair.map(async (b, k) => { const im = await createImageBitmap(bytes(b)), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, N, N); out[k].set(g.getImageData(0, 0, N, N).data, i * N * N * 4); im.close(); })));
  out.forEach((d, k) => { const t = new T.DataArrayTexture(d, N, N, n); t.format = T.RGBAFormat; t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (!k) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; U[k ? 'tNrm' : 'tCol'].value = t; });
}
