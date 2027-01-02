// The river by day in numbers and pictures: node tools/shot.mjs GAME OUT tools/river.mjs 1280x720 step     DAY as in look.mjs
// Dots: of the far water, the share of pixels much darker or lighter than both neighbours above and below, or left and right. Until 2.1.2027 it was 22 to 25%; now 1 to 8. The stripes along both edges are for the eye.
const DAY = process.env.DAY || '12,{like:"clear",cloud:.3,temp:9}', boat = more => `g=>{g.ride=g.loose.find(c=>c.kind==='boat');${more}}`;
const at = (x, y, z, X, Y, Z, f) => `(async()=>{await SAN.still(g=>{g.ride=null;Object.assign(g.me,{x:690,z:60,y:SAN.floorAt(690,60)})});SAN.eye(${x},${y},${z},${X},${Y},${Z},${f})})()`;
/** y0 to y1: rows of the picture, from above, that show water, x0 to x1 columns, all as shares. */
const measure = (x0, x1, y0, y1) => `(()=>{const gl=SAN.rd.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;SAN.pipe.draw(SAN.sc,SAN.cam);const b=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,b);const l=(x,y)=>{const i=((H-1-y)*W+x)*4;return b[i]*.3+b[i+1]*.59+b[i+2]*.11};let n=0,d=0;const odd=(a,p,q)=>Math.abs(a-p)>14&&Math.abs(a-q)>14&&(a-p)*(a-q)>0;for(let y=${y0}*H|0;y<${y1}*H;y++)for(let x=${x0}*W|0;x<${x1}*W;x++){const a=l(x,y);n++;if(odd(a,l(x-1,y),l(x+1,y))||odd(a,l(x,y-1),l(x,y+1)))d++;}return d/n*100})()`;
export default async ({ run, shot, log }) => {
  await run(`SAN.day(${DAY})`); let bad = 0; const dots = async (name, box, most) => { const v = await run(measure(...box)); if (v > most) bad++; log(`${v > most ? 'FAIL' : 'ok  '} ${name}: ${v.toFixed(2)}% of the far water are single dots (at most ${most})`); await shot(name); };
  await run(at(600, 9, -215, 585, 1, -420, 58)); await dots('bridge', [.02, .9, .6, .72], 6);
  await run(at(690, 14, 60, 560, 3, -180, 55)); await dots('bank', [.02, .28, .58, .72], 4);
  if (!process.env.DAY) { await run(`SAN.day(12,{like:"rain",temp:9})`); await run(at(600, 9, -215, 585, 1, -420, 58)); await dots('rain', [.02, .9, .6, .72], 8); await run(`SAN.day(${DAY})`); }
  await run(`SAN.still(${boat('')},1,{go:0})`); await dots('boat', [.05, .33, .46, .6], 12);
  if (!process.env.DAY) { await run(`SAN.day(12,{like:"rain",temp:9})`); await run(`SAN.still(${boat('')},1,{go:0})`); await dots('boat in rain', [.05, .33, .46, .6], 12); await run(`SAN.day(${DAY})`); }
  await run(`SAN.still(${boat('')},260,{go:1})`); await shot('wake'); await run(`(()=>{const c=SAN.game.ride,s=Math.sin(c.a),k=Math.cos(c.a);SAN.eye(c.x-s*2.4,c.y+2.3,c.z-k*2.4,c.x+s*.3,c.y,c.z+k*.3,60)})()`); await shot('inside');
  if (bad) throw Error(bad + ' views fail');
};
