// The eye of the game: behind the walker or the car, over the shoulder in a talk, slowly round the water tower in the menu.
import * as T from 'three';
import { floor, ht, inside, wrap } from './world.js';
import { ROOMS, local } from './rooms.js';

/** May the eye be here, close to a shop one can walk into? Not in its walls, not behind something tall, and from the street into the room only through the door. */
const free = (R, x, y, z, shut) => {
  const [u, v] = local(R, x, z), d = R.door, h = y - R.y, line = Math.abs(u - d.u) < d.w / 2 - .13; if (u < -.3 || u > R.W + .3 || v < -R.T - .2 || v > R.D + .3) return true; if (v < 0) return !shut && line && h < Math.min(2.2, d.y1 - (R.y - R.g)) - .1;
  return u > .22 && u < R.W - .22 && (v > .22 || line) && v < R.D - .22 && h > .15 && h < R.H - .22 && !R.solid.some(b => b[4] > h - .14 && u > b[0] - .15 && u < b[1] + .15 && v > b[2] - .15 && v < b[3] + .15);
};
/** How much of the way from a to b is free, 0 to 1; `keep`: do not look through the door from the other side of it. */
const seen = (a, b, keep) => { const R = ROOMS.find(R => Math.hypot(R.cx - a.x, R.cz - a.z) < R.r + 7); if (!R) return 1; const at = local(R, a.x, a.z)[1], shut = keep && (at > .35 || at < -R.T - .9), l = a.distanceTo(b), n = Math.ceil(l / .09); for (let i = 1; i <= n; i++) { const k = i / n; if (!free(R, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k, shut)) return Math.max(0, (i - 1) / n - .05 / l); } return 1; }, P = new T.Vector3();

export class View {
  constructor(cam, phone) { Object.assign(this, { cam, phone, a: 0, turn: 0, up: 0, idle: 9, shake: 0, fov: 60, eye: new T.Vector3(), aim: new T.Vector3(), t: 0, side: 0, close: false }); }
  get heading() { return this.a + this.turn; }
  place(dt, game, menu) {
    const { cam, eye, aim } = this, c = game.ride, hall = c ? null : game.hall, sit = !c && game.me.sit, m = game.me, k = c?.kind, v = Math.abs(c?.v || 0), snap = dt >= 1; this.t += Math.min(dt, .1); this.idle += dt; if (this.idle > 2.2 && (v > 2 || !c) && !(k === undefined && this.phone)) { const q = 1 - Math.exp(-dt * 1.6); if (c) this.turn -= this.turn * q; this.up -= this.up * q; }
    if (menu) { const s = Math.sin(this.t * .05) * .22 + .1, w = cam.aspect > 1.1, r = w ? 46 : 64, { x, z, y } = menu; eye.set(x - Math.cos(s) * r, y + 11, z + r * .62 + Math.sin(s) * r); cam.position.copy(eye); cam.fov = w ? 52 : 62; cam.lookAt(x + (w ? -9 : 0), y + (w ? 17 : 10), z - (w ? 11 : 0)); cam.updateProjectionMatrix(); this.a = Math.atan2(x - eye.x, z - eye.z); this.turn = 0; return; }
    const talk = game.talk?.p; let head = c ? m.a : this.a; if ((k === 'car' || k === 'bike') && v > 3 && c.v > 0) head = Math.atan2(c.vx, c.vz); if (k === 'car' && c.v < -2 && this.idle > 1) head = m.a; if (talk) head = Math.atan2(talk.x - m.x, talk.z - m.z) + .32;
    this.a = snap ? head : c || talk ? this.a + wrap(head - this.a) * (1 - Math.exp(-dt * (k === 'boat' ? 2.4 : talk ? 3.5 : 5))) : this.a; if (talk) { this.turn -= this.turn * Math.min(1, dt * 4); this.up -= this.up * Math.min(1, dt * 4); }
    const a = this.heading, far = talk ? sit ? 1.9 : 2.5 : hall ? sit ? 1.7 : 2.7 : { car: 6.2 + v * .05, tram: 25, trolley: 15.5, bus: 11.5, bike: 4.6 + v * .06, boat: 7.4 }[k] || 4.1, up = (talk ? 1.75 : { car: 2.15, tram: 7.6, trolley: 5.6, bus: 4.8, bike: 2.1, boat: 2.7 }[k] || (hall ? sit ? 1.45 : 1.85 : 1.95)) + this.up * far * .8, tall = cam.aspect < .8 ? 1.25 : 1; aim.set(m.x, m.y + ({ car: 1.1, tram: 3, trolley: 2.6, bus: 2.3, bike: 1.35, boat: .9 }[k] || (sit ? 1.12 : talk ? 1.28 : 1.42)), m.z); if (m.fall) aim.y -= .7;
    this.side += ((talk ? .55 : hall ? .30 : 0) - this.side) * (snap ? 1 : 1 - Math.exp(-dt * 5)); let D = far * tall; const dx = -Math.sin(a), dz = -Math.cos(a); for (let s = 1; s <= D + .4; s += .4) if (inside(aim.x + dx * s, aim.z + dz * s) && ht(aim.x, aim.z) + 14 > aim.y) { D = Math.max(1.3, s - .9); break; } let X = aim.x + dx * D - Math.cos(a) * this.side, Z = aim.z + dz * D + Math.sin(a) * this.side, Y = Math.max(m.y + up * (.6 + .4 * D / far), floor(X, Z, m.y + 2) + .7, .5); { const q = seen(aim, P.set(X, Y, Z), true); if (q < 1) { P.lerpVectors(aim, P.clone(), Math.max(q, .02)); X = P.x; Y = P.y; Z = P.z; } }
    if (snap) eye.set(X, Y, Z); else { const q = 1 - Math.exp(-dt * (D < far - 1 ? 14 : 11)); eye.x += (X - eye.x) * q; eye.z += (Z - eye.z) * q; eye.y += (Y - eye.y) * (1 - Math.exp(-dt * 7)); } if (inside(eye.x, eye.z)) { eye.x = X; eye.z = Z; }
    let open = seen(aim, eye); if (open < 1) { const q = seen(aim, P.set(X, Y, Z)); if (q > open) { eye.copy(P); open = q; } eye.lerpVectors(aim, P.copy(eye), Math.max(open, .02)); } this.close = !c && eye.distanceTo(aim) < .72;
    this.shake *= Math.exp(-dt * 7); cam.position.copy(eye); cam.position.x += Math.sin(this.t * 61) * this.shake; cam.position.y += Math.sin(this.t * 53) * this.shake; const lead = c ? 4 : 1.5, level = aim.y - this.up * 1.5 + (c ? .1 : .12);
    // on an upright phone the talk takes the lower half and the buttons the top: the face of the other belongs at a quarter of the height
    { let want = 0; if (talk && tall > 1) { const X = aim.x + Math.sin(a) * lead - Math.cos(a) * this.side, Z = aim.z + Math.cos(a) * lead + Math.sin(a) * this.side, face = talk.y + (talk.sit ? 1.18 : 1.58), up = Math.atan2(face - eye.y, Math.hypot(talk.x - eye.x, talk.z - eye.z)) - Math.atan(.48 * Math.tan(cam.fov * Math.PI / 360)); want = eye.y + Math.tan(up) * Math.hypot(X - eye.x, Z - eye.z) - level; } this.dip = snap ? want : (this.dip || 0) + (want - (this.dip || 0)) * (1 - Math.exp(-dt * 5)); }
    cam.lookAt(aim.x + Math.sin(a) * lead - Math.cos(a) * this.side, level + this.dip, aim.z + Math.cos(a) * lead + Math.sin(a) * this.side);
    const f = (talk ? hall ? 46 : 36 : hall ? 68 : 57) + (k === 'car' ? Math.min(16, v * .55) : k === 'bike' ? Math.min(8, v * .7) : 0) + (cam.aspect < .8 ? talk ? 16 : 10 : 0); this.fov = snap ? f : this.fov + (f - this.fov) * Math.min(1, dt * 3); cam.fov = this.fov; cam.updateProjectionMatrix();
  }
}
