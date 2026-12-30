// The blue boxes for used clothes that stand in the yards of the city since the end of November 2026: where they are. world.js makes them hold and names them, clothes.js draws them, the search of the map finds them.
// Places by the map of the network and one public photograph of each box (looked at, not copied), good to about four metres. A new one is one more line.
/** Width, depth and height of the walls, how high the legs are, how far the ridge of the roof is above the walls. */
export const BOX = { w: 1.05, d: .96, h: 1.76, leg: .1, roof: .21 };
const name = ['Бокс для вживаного одягу', 'Box for used clothes'], note = ['«Кошик добра»: сюди приносять чисті речі', '“Koshyk Dobra”: people bring clean things here'];
/** `a`: where its front looks, like every heading here (0 is south, a quarter turn is east). `twin`: it stands beside the one before it in the list and answers for the same thing (`of`), or the page would tell a pair twice. */
export const BOXES = [
  { x: 495.5, z: -1158.5, a: 2.88, at: ['Янгеля, 73', '73 Akademika Yangelya St'] },
  { x: 1750.8, z: -1324.9, a: 1.81, at: ['Стеценка, 5', '5 Stetsenka St'] },
  { x: -4513.4, z: 757, a: -1.8, at: ['Келецька, 71', '71 Keletska St'] },
  { x: -4919.5, z: 412, a: 1.54, at: ['Політехнічна, 9', '9 Polytehnichna St'] },
  { x: -5966.24, z: 36.48, a: 2.89, at: ['Стельмаха, 47', '47 Stelmakha St'] },
  { x: -5968.03, z: 36.02, a: 2.89, at: ['Стельмаха, 47', '47 Stelmakha St'], twin: true },
].map(b => ({ ...b, size: 0, note, name }));
BOXES.forEach((b, i) => { if (b.twin) b.of = BOXES[i - 1]; });
/** Its four corners on the ground, one after another round it: [[x, z], ...]. */
export const outline = ({ x, z, a }) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + Math.cos(a) * u * BOX.w / 2 + Math.sin(a) * v * BOX.d / 2, z - Math.sin(a) * u * BOX.w / 2 + Math.cos(a) * v * BOX.d / 2]);
