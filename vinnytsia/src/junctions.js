// Crossings with traffic lights, described by hand: one record each. No three.js, no code: world.js reads it.
//
// at, r    the crossing is every meeting of streets within r metres of this point (metres of the game: x east, z south)
// arms     the streets that lead away, by any short name: the heading one drives OUT along it, in degrees
//          (0 south, 90 east, 180 north, -90 west). A street of the map belongs to the arm it differs least from, 25 degrees at most.
// lanes    for every arm one may come IN by: its lanes from the left, and the arms each lane may leave by.
//          A way that no lane allows is forbidden. A lane that the map does not have is not invented: see `lanes` and `turn:lanes` there.
// stop     metres from the stop line to the first meeting of streets, by arm
// phases   [seconds of green, the ways that have it] in turn, a way written FROM>TO. After each: `amber` seconds, then `clear`
//          seconds of red for all. A way that is in the next phase too stays green. Trams and buses take the way their line takes.
// offset   seconds by which the whole programme is late, to tie neighbours together
//
// The places of lights, stop lines, lanes and forbidden turns are from OpenStreetMap. The PHASES ARE INVENTED:
// no open source tells how long a light in Vinnytsia is green, nor in what order.
export const JUNCTIONS = [
  { key: 'mahistratska', name: ['Соборна × Магістратська', 'Soborna × Mahistratska'], at: [318.5, -224], r: 14,
    arms: { W: -70, E: 109, NW: -121, slip: 152, SE: 64 },
    lanes: { W: ['E SE'], NW: ['E', 'SE'], slip: ['W'], E: ['W'] },   // from Mahistratska nobody turns right at the lights (the slip is for that), from the slip nobody turns left, from the east nobody turns back into SE
    stop: { W: 3, NW: 17, slip: 14, E: 9 }, amber: 3, clear: 2,   // the line from the east stands back: who turns left out of Mahistratska needs the room before it
    phases: [[26, 'W>E W>SE E>W'], [21, 'E>W'], [11, 'NW>E NW>SE slip>W']] },   // in the second nobody goes east: that is when the neighbour lets its side street out
  { key: 'koriatovychiv', name: ['Соборна × Князів Коріатовичів', 'Soborna × Kniaziv Koriatovychiv'], at: [362, -229], r: 22,
    arms: { W: -71, E: 109, S: 10, A: -129, M: -109 },                     // A: the short way from the crossing with Mahistratska, M: the way to Mahistratska
    lanes: { W: ['E'], E: ['W M'], S: ['E W M'], A: ['S'] },
    stop: { W: 4, E: 6, S: 5, A: 5 }, amber: 3, clear: 2,
    offset: 35,   // the same beat as its neighbour 21 m away, 38 s later: what one lets in, the other lets out, since two cars fit between them and no tram
    phases: [[16, 'S>E S>W S>M'], [14, 'W>E A>S'], [28, 'W>E E>W E>M A>S']] },
  { key: 'kalichanska', name: ['Калічанська площа', 'Kalichanska Square'], at: [-1160, -226], r: 36,
    arms: { W: -86, E: 94, S: -35 },
    lanes: { W: ['E', 'E'], E: ['S', 'W'], S: ['W', 'E', 'E'] },
    stop: { W: 24, E: 3, S: 9 }, amber: 3, clear: 2,   // the western line stands back so far because the rails of the trams that leave westwards cross the right lane there
    phases: [[20, 'W>E E>W E>S'], [12, 'E>W E>S S>E'], [24, 'S>E S>W']] },   // who turns left from the east gives way to those from the west, then has 12 s alone; the right turn from the south crosses only those from the west
];
