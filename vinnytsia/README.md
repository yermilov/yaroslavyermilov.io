# Vinnytsia, an open city

Source of the lab [/ua/lab/vinnytsia/](https://yaroslavyermilov.io/ua/lab/vinnytsia/): a 3D game in the browser
in which 10.8 × 8.4 km of Vinnytsia are built by code from open map data. There is no goal: walk, take any parked
car or a bicycle, drive the Zurich tram, a trolleybus or a bus along its real line, steer a boat, stop people and
talk to them, go into a grocery, a bakery, a cafe or a bookshop, buy something and sit down. The hour and the weather are those of
the real city at this moment. Trains call at the railway station, and people wait for them, get in and get out. Archways lead into the courtyards, and 28 monuments and 21 murals stand where they really are. Streets, houses, trees and sounds are computed here; the surfaces (asphalt,
plaster, brick) are CC0 photographs; people, vehicles, furniture and goods are free models, thinned and repainted, and the horse chestnut was grown by TreeGen
(`models/NOTICE.md`). The four shops are invented: their houses are real, the names and the insides are not. So is the timetable of the trains.
Photos on Wikimedia Commons were only looked at. Monuments and murals are our own simple drawings after the title
and the theme of the real work, not copies of it: the originals belong to their authors.

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci
tools/check.sh                             # the rules, with bots, in up to eight processes: about a minute. ALL=1 prints the numbers
node tools/check.mjs "tram"                # only the checks with this in their name
node tools/broken.mjs --named              # breaks the rules of tools/broken.json one by one in a copy: every check named there must turn red
HOURLY=1 node tools/cross.mjs 24           # a day of bots at the described crossings: red lights run, wrong lanes, blows, who waits how long. `node tools/cross.mjs 1 kali` for one of them, FROM=15 for the hour to start at, ALL=1 for every case
node tools/pack.mjs                        # src/ -> apps/web/public/lab/vinnytsia/{game.js,index.html}
G=../apps/web/public/lab/vinnytsia
node tools/shot.mjs $G OUT tools/play.mjs 1280x720                          # the real page, real keys
TOUCH=1 DPR=2 node tools/shot.mjs $G OUT tools/play.mjs 390x700 "lang=en&touch"
URL=http://localhost:4321/ua/lab/vinnytsia/ node tools/shot.mjs $G OUT tools/play.mjs 1280x800   # inside the site
node tools/shot.mjs $G OUT tools/shops.mjs 1440x810                        # into every shop with real keys: buy, sit, leave, the shut door at night; also TOUCH=1, ONLY=cafe
ONLY=0,5 node tools/shot.mjs $G OUT tools/fronts.mjs 960x640 step          # the houses described by hand, by their number in the list
DAY=rain+snow ONLY=soborna,drive node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step          # pictures by weather and place
TOUCH=1 node tools/shot.mjs $G OUT tools/sizes.mjs 390x700 lang=ua          # every button at 186 window sizes; also without TOUCH
node tools/shot.mjs $G OUT tools/speed.mjs 1920x1080 step                   # ms a frame, street, river, bridge, station and the four rooms; run it alone. ONLY=cafe, DAY='12,{like:"clear"}'
node tools/shot.mjs $G OUT tools/memory.mjs 640x360 step                   # three rounds of the city; memory must stay level
```

`?at=2026-07-01T18:00Z` after the page address moves the calendar, to see another season.

## How it is put together

| file | what it owns |
|---|---|
| `zone.json`, `bake.py`, `textures.py` | which part of the city; open data → `tiles/`; photographs → `tex.js` |
| `src/world.js`, `nav.js` | heights, walls, streets, squares in memory; ways for wheels and for feet |
| `src/junctions.js` | the crossings with traffic lights that are described by hand: lanes, stop lines, phases |
| `src/body.js` | anything that can be hit: weight, blows, friction, dents |
| `src/sim.js` | the rules at a fixed 1/60 s: walking, driving, cycling, trams, trolleybuses, buses, boat, traffic, people |
| `src/time.js`, `life.js`, `talk.js`, `places.js` | clock, sun, moon, weather; who lives where and why they are out; what they answer; eleven sights |
| `src/hours.js` | when each place is open (the hours of the map, or the usual ones as a guess) and how full it is by our estimate; which shop windows are lit; the words of the card on the map |
| `src/city.js` | brings squares in and out around the player, a few milliseconds a frame |
| `src/kit.js`, `tex.js`, `sky.js`, `post.js` | materials that get wet, snowed on and lit by lamps; surfaces; sky and light; mirrors, corners, glow, tone |
| `src/sights.js`, `monuments.js` | how much ground each monument takes; monuments, people of bronze and the pictures of the murals |
| `src/railway.js` | ballast, sleepers and rails, masts and the wire over the main lines; where a street crosses the tracks |
| `src/trains.js`, `platform.js` | the invented timetable (where every train is, from the clock alone), carriages and doors; who waits, gets in and gets out |
| `src/wagons.js` | what the trains look like and how they light the way |
| `src/site.js`, `station.js` | the kit all landmarks are built from; the station: house, porch, stairs, platforms, roofs |
| `src/ground.js`, `build.js`, `trees.js`, `things.js`, `marks.js` | ground and paint, houses, trees by season, street furniture, landmarks and bridges |
| `src/soborna.js`, `streets.js`, `front.js` | what the houses of Soborna and of other streets look like, one line for each; the builder that turns such a line into a front |
| `src/rooms.js`, `guests.js`, `goods.js`, `interior.js` | the four shops: walls, furniture, ways and hours; who comes in, buys and sits; what is sold and how one asks for it; their picture and light |
| `src/models.js`, `skin.js`, `people.js`, `cars.js`, `bikes.js`, `trams.js` | reading the packed models; bodies from distance fields (umbrellas, the dog); people and their clothes by weather; vehicles |
| `models/*.py` | free models → `cars.js`, `people.js` and `rooms.js` of the page (Blender, then `pack.py`) |
| `models/chestnut.mjs` | a tree of TreeGen → `src/chestnut.js`: places of its branches and leaves, and one picture; the page never loads TreeGen |
| `src/view.js`, `chart.js`, `panel.js`, `main.js`, `sound.js`, `words.js`, `index.html` | the page: camera, map, talk and weather panels, hands, sound, words |

`world`, `nav`, `body`, `sim`, `time`, `life`, `talk`, `rooms`, `guests`, `goods`, `sights`,
`trains` and `platform` never import three.js, so the checks run them without a
browser. The page's frame has no origin (`sandbox="allow-scripts"`), so tiles are classic scripts, not `fetch`.

## Making the city bigger

1. In `zone.json` widen `columns` or `rows`. A square is 400 m; column 0, row 0 starts at `origin`.
2. `python3 -m venv VENV && VENV/bin/pip install numpy scipy shapely rasterio pillow`, then
   `VENV/bin/python bake.py --cache CACHE`. The first run downloads the data, the next ones take two minutes.
3. `tools/check.sh`: every sight must be reachable, nothing may stand on a street.
   Trams need two track lines that meet at both ends. Without such a pair the city has no trams, and
   `check.mjs` fails.
4. Give a new landmark its OpenStreetMap way id in `landmarks` (`zone.json`), a function in `src/marks.js` and a
   row in `src/places.js`. Until then it stands as an ordinary house of the right size.
5. `node tools/pack.mjs`, then play it with `tools/play.mjs`.

The page loads `tex.js`, `base.js` (every street) and `far.js` (distant blocks) at the start, and then only the
squares around the player. A wider city makes the first files grow, but not the work in a frame.

The railway is main lines, sidings and the station's tracks. Branches into plants stay out.

## A crossing with traffic lights

Every traffic light of the map works: two streets that cross never have green together, after green come 3 s of
amber and 2 s when all stand, and people walk over while the street they cross has red. `check.mjs "no two streets"`
tells. That much is the same for all 91 of them, and it knows nothing of lanes.

Three crossings are described to the end, one record each in `src/junctions.js`: Soborna × Mahistratska,
Soborna × Kniaziv Koriatovychiv some 44 m further east, and Kalichanska Square where Soborna ends. A record is plain data:
the streets that lead away (`arms`, by heading), the lanes of every street one may come in by and where each lane may
go (`lanes`), how far the stop line stands back (`stop`), and the phases in turn (`phases`, each a time and the ways
that have green). `world.js` reads it into `B.cross` and works out the rest by itself: which ways cross or join
(`hostile`), who gives way to whom inside one phase (a left turn to those who come towards it, any turn to the people
it crosses), when each street may be walked over, and the path of every turn. A record that leaves a way without green,
a lane without an exit or a street without a time to walk over is refused: `check.mjs "every described crossing"`.

In `sim.js` a car picks its lane from where it is going about 75 m before the line, shows the blinker, waits behind
the line, and lets oncoming traffic and people pass before it turns. Trams, trolleybuses and buses obey the phase of
the way their line takes. The picture draws the stop lines where the record puts them.

Where no light decides it, the tram goes first: a car takes the rails some 20 m ahead of a moving tram for taken,
waits at its line while a tram comes whose rails cross its lane further in, and one that pulled over for a tram stays
at the kerb until it has passed. Two things here are shortcuts of a game and not how a street works: a car that
would drive deeper into the side of a bus stops at once, harder than a real car can, and trams and buses that wait for each other in a ring (a bus that
turned over the rails, nose to nose with a tram) are untied by letting the one with the least number drive through.

`node tools/cross.mjs 24` drives a whole day of bots past the three crossings and counts every light run, every turn
from a wrong lane or without a blinker, everybody touched and everybody who waited longer than three cycles; with
`HOURLY=1` it prints them hour by hour. `check.mjs` holds eight minutes of that for each crossing, and the stretches
in which the day once found something. Two counts are told in every sum and kept apart from the collisions: cars that
touch after both have left the crossing (its two ways out run together again: that corner is the next crossing's), and
a tram or bus in the place of another.

**The phases are invented.** Where the lights stand, how many lanes a street has and which turns are forbidden comes
from OpenStreetMap. How long a light is green and in what order is not in any open source, so the times here were
chosen to let the bots through, not measured in the street. No photographs were consulted for them.

To describe another crossing: find its lights in `B.lights`, write the record, run `node tools/cross.mjs 1 <key>` and
read what it complains about, then look from above (`ONLY=crossM,crossK,cross2,crossC` of `tools/look.mjs`). Lanes
squeeze to the right of tram rails by themselves where a street has them in its middle.

What is not there yet: the other 88 lights still know two directions and no lanes; a route does not yet know forbidden
turns outside these three; the hours when Soborna is closed to cars are not modelled.

And inside the three, what the rules cannot see yet. Who crosses whom is worked out from the lanes of the cars, so
where the way of a bus line or the rails of another tram cross a tram's rails inside a crossing, nobody gives way: at
Kalichanska a bus from the west and the tram that leaves westwards have green together and drive through each other,
and the western stop line stands 5 m before those rails cross its right lane. A lane that starts beside the rails and
is cut off by the tram's turn is not found either (the rule looks only for lanes that come to the rails from further
off). Cars that need the other side of a two-lane street change over only on the approach itself, bumper to bumper in
its mouth. A try at each of these on 28.12.2026 mended one case and broke another: a trolleybus waited for the tram
behind it, which waited for the trolleybus. What is needed is one model of where two ways cross, run together or run
side by side, the same for lanes and for lines; `sim.js rails()` is the stopgap it would replace.

## Trains

`trains` in `zone.json` lists the OpenStreetMap ways of the three lines trains run on, end to end, the bridges over and
under them, the platforms and the point where trains stop. `bake.py` gives a line one smooth height from end to end (at most 25 ‰), pulls
the ground after it, cuts the platforms 1.8 m from the middle of the track and keeps fences 2 m away: the map is a metre
off here and there. A train is a line in `PLAN` of `src/trains.js`: track, kind, second of the twenty minutes at which it
enters, speed, seconds at the platform. Two trains on one track must not meet: `check.mjs "trains keep apart"` tells.
Rails and trains are drawn at the height of the line (`bed` in `world.js`), never at the height of the ground.

What stays out on purpose: military, energy and government sites are neither named nor marked.

## An archway

A street or a path tagged `tunnel=building_passage` that crosses a house makes a hole in it (`archways` in `bake.py`, `gate` in a
tile). `world.js` opens the walls there and adds the walls of the passage, `build.js` draws it. Private ones stay shut.
`check.mjs archway` walks and drives through every one and tries to walk into its masonry.

## A monument or a mural

One line in `monuments` or `murals` of `zone.json`: OpenStreetMap id, kind, name in both languages (an empty name is not shown).
The place comes from the map, the look from `DRAW` or `PAINT` in `src/monuments.js`. `bake.py` turns a monument to the nearest
street, keeps trees off it, and finds the wall of a mural; that wall loses its windows behind the picture. Military monuments are
left out, like everything military. `check.mjs monument` and `check.mjs mural` try them.

## Giving a house its real face

A house is one line in `src/soborna.js` or `src/streets.js`: its OpenStreetMap way, colours, heights of the floors, and a
row of letters for each floor (`w` window, `p` pair, `s` shop, `D` door, `b` iron balcony after a letter, and so on).
`front.js` builds walls, windows, balconies, columns, gables and turrets from it. Look at public photographs of the
address, write the line, look at it with `tools/fronts.mjs`. `check.mjs "described by hand"` tells when a number, a side
or a letter is wrong. The rest of the city gets its fronts from the shader in `build.js`.

## Another kind of tree

Five kinds are grown in `src/trees.js`; the horse chestnut comes from TreeGen, because its crown closes where ours stay torn.
Every kind is wood and cards, one drawing each, plus its picture for the distance, so a new one is a line in `KINDS`, a share in `treeKind`
(`world.js`) and, if its trunk is thick, a width in `trunk`. For one more from TreeGen change the species and seed in `models/chestnut.mjs`.
Keep its `branchCards: 'crossed'`: a full crown of single leaves is 99 600 triangles, of such cards 8 200, and thinned to the 2 600 used here it still looks closed.
`node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step` with `ONLY=chestnut,chestnut2` shows it; for summer the query is
`"step&at=2026-07-11T12:00Z"`, since leaves or bare twigs are chosen when the page loads.

## A shop one can walk into

A room is one entry in `src/rooms.js`: the house (OpenStreetMap way), which wall and which door, width, depth and
height, floor and walls, hours, furniture with its places to stand and sit. `check.mjs` then tries it: the room fits the
house, one can walk to every seat and shelf and out again, guests come, buy and leave, nobody is locked in at night,
no car drives in. Goods and the words people use for them are in `src/goods.js`. A house with a room must not change its
walls one by one (`walls` in its line), because the hole for the door is cut in the common description.

## Opening hours and how full a place is

`bake.py` keeps the `opening_hours` of the map for every place that has one: each different way of writing them once
(`hours` in `tiles/base.js`), and a place holds its number. `src/hours.js` reads them in the browser: days and lists of days, several
spans a day, over midnight, `off`, public holidays (`PH`), the last Wednesday of a month, months. `check.mjs` reads every one of them
and prints those it cannot read (one of 430 on 29.12.2026: a rule that names a day and no hours). A place without hours, or with hours
nobody could read, gets what such a place usually keeps (`USUAL`); that is a guess, and the card on the map says «години невідомі».
One reading is ours and not the letter of the specification: a night that runs past midnight stays whole even when the next day has a
rule of its own («Fr,Sa 22:00-05:00; Su off» is open on Sunday at two). No schedule of the city differs by this today.

How many people are in a place was never measured by anybody, and we would not show real crowds if it were. `crowd()` works it out from
the kind of place, the hour, the day of the week and the weather; one place is always a little more liked than another. From it come the
light at the doors, how many guests sit in the four shops, where people go on their errands, and the size of the dot on the map. People
set out only for what is open, those who work somewhere come up to an hour and a half before the door opens (not in the four shops one
can walk into, where everybody is a guest), and whoever arrives after closing time turns round. So many shop windows of the streets are lit as shop fronts are open at that hour.

On the big map every place is a dot from a certain zoom on: brown when open, the bigger the fuller, a pale ring when shut. A touch shows
its name, what it is, until when it is open, and how full it is by our estimate. Places that `GUARDED` and `PRIVATE` of `bake.py` keep
out of the names are not among them.

## Data and licences

| what | from | licence |
|---|---|---|
| streets, houses, river, rails, names, opening hours | OpenStreetMap contributors | ODbL 1.0; the files in `tiles/` are a derived database under the same licence |
| building heights | GlobalBuildingAtlas (TU Munich) | CC BY-NC 4.0: **non-commercial use only** |
| trees | Meta and World Resources Institute, canopy height | CC BY 4.0 |
| relief | Copernicus GLO-30, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA | free, with this notice |
| weather now | Open-Meteo.com, asked by the visitor's browser every 15 minutes | CC BY 4.0, free for non-commercial use |
| surfaces, furniture and goods | Poly Haven | CC0 |
| people | Microsoft Rocketbox | MIT, text in `models/NOTICE.md` |
| horse chestnut | TreeGen by SamG-Coder and contributors | MIT, text in `models/NOTICE.md` |
| cars and buses | Comrade1280, Daniel Zhabotinsky, Vanya Dzhus, PolyLabs on Sketchfab; links in `models/NOTICE.md` | CC BY 4.0 |
| renderer | three.js | MIT |
