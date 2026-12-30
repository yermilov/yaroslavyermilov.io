// The boards on the walls. Every one is the name of a place of the map, on the house and at the spot the bake chose for it (`sign` of a square: place, house, wall, metres along it, width).
// Nothing here is invented but the board itself: its colours and its letters are ours, never anybody's logo. No three.js here: build.js and front.js hang what this file lists.
import { B } from './world.js';

/** Kinds of places that hang no board over the pavement. */
export const QUIET = new Set(['church', 'study', 'park']);
/** How high a board is, metres. */
export const BOARD = .54;
/** A wall lower than this hangs no board: a board wants some wall under it and over it. */
export const LOW = BOARD + .4;
/** Board and letters for each kind of place; `shop` serves every kind that has none of its own. A name picks one of them, so one name looks the same all over the city. */
const PAIRS = {
  shop: ['#233a5e #f1e8d2', '#7a2b4a #ffe6ee', '#2a2a2e #f0d9b0', '#e9e1d2 #7a2420', '#f2f0ea #1d4f86', '#dfb43c #3a2a18', '#5a3b6a #f2e6f6', '#2e5b4e #eaf2dd', '#e3ddcf #2e4a78', '#1e2b28 #d8c48a'],
  cafe: ['#3b2a20 #f3e2c0', '#f1d3cf #7d2c3a', '#2e3b34 #e9dcc0', '#6b3d24 #ffe9c7', '#cfe6ea #25506a'],
  food: ['#c23a2a #fff4d8', '#a5581f #fff2da', '#2f6a3f #fdf6dc', '#e9e1d2 #7a2420'],
  market: ['#2f6a3f #fdf6dc', '#a5581f #fff2da'],
  pharmacy: ['#1f6b45 #ffffff', '#f4f6f1 #1d6a43', '#2c7a55 #f3f0e4'],
  care: ['#eef2f0 #2a6a78', '#2a6a78 #f4f6f2'],
  bank: ['#1d3557 #f4f1e6', '#f1eee6 #1d3557', '#2b4a3a #f0ead6'],
  post: ['#e8e2d2 #2a3550', '#33425e #f3ecd8'],
  hotel: ['#2a2a2e #e8cf9a', '#4a2f2a #f1e3c4'],
  culture: ['#3a2630 #f0dcc0', '#ece4d2 #3a2630'],
  sport: ['#22405a #f2eee2', '#e9e5d8 #22405a'],
  car: ['#2a2d33 #e8e4da', '#e4e0d6 #8a2a22'], fuel: ['#2a2d33 #e8e4da', '#e4e0d6 #8a2a22'],
};
/** What a place puts in its window, for the shader, which knows three things: .17 clothes, .5 boxes, .85 shelves. A place that sells nothing gets shelves, the least wrong of the three. */
const SHOWS = { cafe: .85, pharmacy: .85, food: .5, market: .5 };
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };

/** The board of a place of the map, `w` metres wide: its name as the map has it, and our colours for it. */
export function signFor(p, w) { const l = PAIRS[p.kind] || PAIRS.shop, [bg, fg] = l[hash(p.name[0]) % l.length].split(' '); return { i: p.i, name: p.name[0], kind: p.kind, w, bg, fg }; }
/** What the window under or beside a board shows. */
export const shows = q => SHOWS[q.kind] ?? (q.kind === 'shop' ? [.85, .5, .17][hash(q.name) % 3] : .85);
/** The boards of a square: one for every place the bake gave a spot on a wall. A place one can walk into is not here: its board hangs over its own door. Nor is a place in a shed too low for a board. b: house, e: wall of its ring, at: metres along that wall to the middle of the board. */
export function signsOf(s) { const out = []; for (const [i, b, e, at, w] of s.sign || []) { const p = B.poi[i]; if (!p || QUIET.has(p.kind) || p.shop || !(s.b[b]?.[1] >= LOW)) continue; out.push({ ...signFor(p, w), b, e, at }); } return out; }
/** How high the middle of a board hangs on a plain wall `h` high, over the ground; `over`: the top of a gateway it has to clear. null when it does not fit under the eaves. */
export function height(h, over = 0) { const top = h - .12 - BOARD / 2, y = Math.max(Math.min(3.1, top), over ? over + .6 + BOARD / 2 : 0); return y > top + 1e-6 ? null : y; }
/** The sheet the names of a square are written on, `px` points a metre: where each name stands on it, a cell for every name and width. No side is longer than 2048 points, which every graphics card takes: a square with many names gets them smaller. */
export function sheet(list, px) {
  for (let k = px; ; k *= .9) {
    const CH = Math.round(BOARD * k), cells = new Map(); for (const q of list) { const key = q.name + '|' + q.w; if (!cells.has(key)) cells.set(key, { name: q.name, w: Math.max(CH, Math.round(q.w * k)) }); }
    const l = [...cells.values()].sort((a, b) => b.w - a.w), AW = Math.min(2048, Math.max(256, l[0]?.w || 0, 2 ** Math.ceil(Math.log2(Math.sqrt(l.reduce((n, c) => n + c.w + 2, 0) * (CH + 2)))))); let x = 0, y = 0; for (const c of l) { c.w = Math.min(c.w, AW); if (x + c.w > AW) { x = 0; y += CH + 2; } c.x = x; c.y = y; x += c.w + 2; }
    const AH = y + CH; if (AH <= 2048 || k < 24) return { AW, AH, CH, cells, list: l };
  }
}
