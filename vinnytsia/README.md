# Vinnytsia, an open city

Source of the lab [/ua/lab/vinnytsia/](https://yaroslavyermilov.io/ua/lab/vinnytsia/): a 3D game in the browser
in which 10.8 × 8.4 km of Vinnytsia are built by code from open map data. There is no goal: choose one of six people to be, walk, take any parked
car or a bicycle, drive the Zurich tram, a trolleybus or a bus along its real line, steer a boat, stop people and
talk to them, go into a grocery, a bakery, a cafe or a bookshop (four real places of the map, in their real houses), buy something and sit down. Thirty invented people live on Soborna as themselves: the baker takes her tram to work, stands behind her counter and tells how the ride was. On the playgrounds of the map stand swings one can swing on, and flat stones skip over the
Southern Buh; nobody counts how high or how many times. One can swim in it, too. The hour and the weather are those of
the real city at this moment. Trains call at the railway station, and people wait for them, get in and get out. One can also rise above the city, move it by hand, turn it and come down in front of any house, and colour all 47 256 houses by what is really known of them. Archways lead into the courtyards, and 28 monuments and 21 murals stand where they really are. Streets, houses, trees and sounds are computed here; the surfaces (asphalt,
plaster, brick) are CC0 photographs; people, vehicles, furniture and goods are free models, thinned and repainted, and the horse chestnut was grown by TreeGen
(`models/NOTICE.md`). The four shops one can walk into are real places of the map, in the houses where the map has them, under its names and with its hours; their insides, their goods and prices and the people behind their counters are invented (see «A shop one can walk into»). The timetable of the trains is invented; trams, trolleybuses and buses go by the real one (see «Which tram is out now»).
Photos on Wikimedia Commons were only looked at. Monuments and murals are our own simple drawings after the title
and the theme of the real work, not copies of it: the originals belong to their authors.

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci
tools/check.sh                             # the rules, with bots, in up to eight processes: about a minute. ALL=1 prints the numbers
node tools/check.mjs "tram"                # only the checks with this in their name
node tools/broken.mjs --named              # breaks the rules of tools/broken.json one by one in a copy: every check named there must turn red
HOURLY=1 node tools/cross.mjs 24           # a day of bots at the described crossings: red lights run, wrong lanes, blows, who waits how long. `node tools/cross.mjs 1 kali` for one of them, FROM=15 for the hour to start at, ALL=1 for every case, REAL=1 with only the trams and buses of the real timetable, as on the page
node tools/lanes.mjs                       # asks OpenStreetMap whether the streets of the described crossings still have the lanes the records name (`map` in src/junctions.js); needs the network
node tools/walk.mjs                        # a robot walks all 600 km of footpaths, the bridges and the doors of the shops: every place that holds one up, in half a minute. AT=-271,510 for what is near a point, SAVE=1 after a repair
OPENROUTER_KEY_FILE=… node tools/voices.mjs # speaks the new lines of the people (paid; --dry tells the price); then `node tools/listen.mjs` hears them with whisper.cpp
node tools/pack.mjs                        # src/ -> apps/web/public/lab/vinnytsia/{game.js,index.html}
G=../apps/web/public/lab/vinnytsia
node tools/shot.mjs $G OUT tools/play.mjs 1280x720                          # the real page, real keys
TOUCH=1 DPR=2 node tools/shot.mjs $G OUT tools/play.mjs 390x700 "lang=en&touch"
URL=http://localhost:4321/ua/lab/vinnytsia/ node tools/shot.mjs $G OUT tools/play.mjs 1280x800   # inside the site
node tools/shot.mjs $G OUT tools/above.mjs 1280x800                        # the view from above and the coloured houses with real events, then their buttons at every window size; also TOUCH=1 390x640 touch, SWEEP=0
node tools/shot.mjs $G OUT tools/phone.mjs 1440x810                        # the phone: both apps, a taxi ordered, boarded, stopped, slept through; also TOUCH=1 390x640. PART=apps or PART=ride plays one half
node tools/shot.mjs $G OUT tools/bag.mjs 1280x800                          # the bag with real keys: umbrella, bread to the last crumb, a book; also TOUCH=1 390x700 touch and 350x556, the frame of the site on a phone
node tools/shot.mjs $G OUT tools/voice.mjs 1280x800                        # a talk and a shout as they are heard: words, babble, broken off, sound off; also lang=en
node tools/shot.mjs $G OUT tools/shops.mjs 1440x810                        # into every shop with real keys: buy, sit, leave, the shut door at night; also TOUCH=1, ONLY=cafe
ONLY=0,5 node tools/shot.mjs $G OUT tools/fronts.mjs 960x640 step          # the houses described by hand, by their number in the list
PHOTOS=DIR node tools/photo.mjs cathedral OUT                               # the game from where photographs of a finished place were taken, beside them (PLACES.md)
DAY=rain+snow ONLY=soborna,drive node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step          # pictures by weather and place
TOUCH=1 node tools/shot.mjs $G OUT tools/sizes.mjs 390x700 lang=ua          # every button at 186 window sizes; also without TOUCH. PART=phone and PART=map do the same for the apps on the phone, ONLY=riding one screen of them
LIMIT=500 TO=DIR node tools/shot.mjs $G OUT tools/pictures.mjs 960x600 'step&at=2026-07-11T12:00Z'   # the pictures of the phone (`pics/`), photographed in the game itself
LIMIT=560 node tools/shot.mjs $G OUT tools/folk.mjs 1280x720                # the baker's morning: door, stop, tram, counter, «Як дорога?»; also TOUCH=1 LANG_=en
node tools/shot.mjs $G OUT tools/speed.mjs 1920x1080 step                   # ms a frame, street, cathedral, river, bridge, station and the four rooms; run it alone. ONLY=cafe, DAY='12,{like:"clear"}'
node tools/shot.mjs $G OUT tools/memory.mjs 640x360 step                   # three rounds of the city; memory must stay level
LIMIT=130 node tools/shot.mjs $G OUT tools/moments.mjs 1280x720 at=2026-12-30T10:00Z   # the first time of a moment against the second: nightfall, sunrise, a street, a room; also at=…T20:00Z, begun by night. Run it alone
COLD=1 LIMIT=130 node tools/shot.mjs $G OUT tools/moments.mjs 1280x720 at=2026-12-30T10:00Z   # the same as on a first visit, when no cache knows our shaders; COLD=1 works with every script
```

`?at=2026-07-01T18:00Z` after the page address moves the calendar, to see another season.

## How it is put together

| file | what it owns |
|---|---|
| `zone.json`, `bake.py`, `textures.py` | which part of the city; open data → `tiles/`; photographs → `tex.js` |
| `src/world.js`, `nav.js` | heights, walls, streets, squares in memory; ways for wheels and for feet |
| `src/junctions.js` | the crossings with traffic lights that are described by hand: lanes, stop lines, phases, and what the map says of the lanes |
| `src/body.js` | anything that can be hit: weight, blows, friction, dents |
| `src/sim.js` | the rules at a fixed 1/60 s: walking, driving, cycling, trams, trolleybuses, buses, boat, traffic, people |
| `src/time.js`, `life.js`, `talk.js`, `places.js` | clock, sun, moon, weather; who lives where and why they are out; what they answer; eleven sights |
| `src/hours.js` | when each place is open (the hours of the map, or the usual ones as a guess) and how full it is by our estimate; which shop windows are lit; the words of the card on the map |
| `src/city.js` | brings squares in and out around the player, a few milliseconds a frame |
| `src/kit.js`, `tex.js`, `sky.js`, `post.js` | materials that get wet, snowed on and lit by lamps; surfaces; sky and light; mirrors, corners, glow, tone |
| `src/sights.js`, `monuments.js` | how much ground each monument takes; monuments, people of bronze and the pictures of the murals |
| `src/railway.js` | ballast, sleepers and rails, masts and the wire over the main lines; where a street crosses the tracks |
| `src/service.js`, `timetable.js`, `runs.js` | which trams, trolleybuses and buses are out at this minute; the game's timetable and its numbers, made after the real one |
| `src/trains.js`, `platform.js` | the invented timetable (where every train is, from the clock alone), carriages and doors; who waits, gets in and gets out |
| `src/wagons.js` | what the trains look like and how they light the way |
| `src/site.js`, `station.js` | the kit all landmarks are built from; the station: house, porch, stairs, platforms, roofs |
| `src/toys.js`, `toybox.js` | swings (where they stand: `swingsOf` in `world.js`) and skipping stones: the rules; their picture. The rings on the water are in `post.js` |
| `src/bag.js` | what the player carries and what can be done with it: the rules; their panel is in `panel.js`, the hand in `people.js` |
| `src/taxi.js` | the taxi the player calls: where it may stop, how it comes, waits, drives and gets out of a jam |
| `src/phone.js`, `uklon.js`, `maps.js`, `glyphs.js`, `dom.js` | the phone and its home screen; the taxi app; the map app with its search; their signs and colours; small tools for making a screen |
| `src/ground.js`, `build.js`, `trees.js`, `things.js`, `marks.js` | ground and paint, houses, trees by season, street furniture, landmarks and bridges |
| `src/tower.js`, `LANTERNS` and `TURN` in `src/yard.js`, `laid` in `src/world.js` | the water tower and its square: brown and grey blocks, posts with three lanterns, trees in low boxes |
| `src/didukh.js`, `DIDUKH` and `RING` in `src/yard.js`, `didukhStands` in `src/time.js` | the didukh before the tower, from 22 December to 6 January: `yule.on` in `world.js` tells the picture (`feast` in `city.js`), the collisions and the names whether it stands. It is put up once nobody and no car is on its place (`vacant` in `sim.js`). `?at=2026-12-30T10:00Z` shows it |
| `src/boxes.js`, `clothes.js` | the blue boxes for used clothes in the yards: one line for each (place, turn, address), which the walls, the names and the search of the map read; their picture |
| `src/cathedral.js`, `yard.js` | the cathedral with its wings, chapel, pavilion and terrace; the walls, steps, paving and young trees round it, which the rules know too |
| `NEWS.md` | what came into the game from the news of the city: the article, the place, the days, what we guessed, when to look again |
| `PLACES.md`, `tools/photos.json` | the places held against photographs, what still differs, what comes next; the cameras of those photographs |
| `src/soborna.js`, `streets.js`, `front.js` | what the houses of Soborna and of other streets look like, one line for each; the builder that turns such a line into a front |
| `src/signs.js` | the boards on the walls: the names of the places of the map at the spots the bake chose, our colours for them, what their windows show |
| `src/speech.js`, `spoken.js` | which phrases a line consists of and whose voice says it; the list of what was spoken, made by `tools/voices.mjs` |
| `src/residents.js`, `folk.js` | thirty invented people of Soborna who stay themselves: the list; their day, their way through tram, car and shop, what they remember and say |
| `src/heroes.js` | the six people one may walk as, chosen in the menu: body, height, clothes, colours, two sentences |
| `src/rooms.js`, `guests.js`, `goods.js`, `interior.js` | the four shops: which places of the map they are, walls, furniture and ways; who comes in, buys and sits; what is sold and how one asks for it; their picture and light |
| `src/models.js`, `skin.js`, `people.js`, `cars.js`, `bikes.js`, `trams.js` | reading the packed models; bodies from distance fields (umbrellas, the dog); people and their clothes by weather; vehicles |
| `models/*.py` | free models → `cars.js`, `people.js` and `rooms.js` of the page (Blender, then `pack.py`) |
| `models/chestnut.mjs` | a tree of TreeGen → `src/chestnut.js`: places of its branches and leaves, and one picture; the page never loads TreeGen |
| `src/truth.js`, `tools/truth.mjs` | what is known of a house and what was guessed: the marks, their colours and words; the tool that writes `tiles/truth.js` |
| `src/above.js` | the view from above: camera, hand, the house under a finger, houses in the colours of what is known |
| `src/chart.js` | the map itself: `Board` paints it for both apps, `Chart` keeps the mark, the way to it and the small round map |
| `src/view.js`, `panel.js`, `main.js`, `sound.js`, `words.js`, `index.html` | the page: camera, map, talk and weather panels, hands, sound, words |

`world`, `nav`, `body`, `sim`, `time`, `life`, `talk`, `rooms`, `guests`, `goods`, `sights`,
`trains`, `platform`, `bag`, `speech` and `yard` never import three.js, so the checks run them without a
browser. The page's frame has no origin (`sandbox="allow-scripts"`), so tiles are classic scripts, not `fetch`.

## Shader programs before they are needed

For three.js a scene with a sun (or a moon) and one without are two different scenes: every material gets another program when
`sky.set` puts the light out. On a computer that knew them the first nightfall stood still for 0.3 s, on a first visit for 6.6 s
(M3 Pro, 1280x720, 31.12.2026). Keeping the light on with no strength is no way out: a frame of the night then costs a third more.
So `main.js` makes the programs of both lights before they are needed:

- `make` asks for all programs of a thing at once, in the picture they will be used for (`pipe.hdr`: the target is part of a program).
- While the page loads it does so for what is in sight and for the light there is. The menu comes no later than before.
- `dusk` works under the menu: thing after thing in both lights, then one hidden draw with each program of the other light, because the
  first draw costs time too. It takes 3 s, on a first visit 12 to 15 s. `SAN.ready` tells when it is done.
- `fresh` does the same for squares, distant blocks and rooms that are built while one plays; they come into the scene when their
  programs are there. When the browser takes the picture away and gives it back (`webglcontextrestored`), `dusk` runs again. A new kind of thing that is added to the scene in the middle of the game should go through it too.

`tools/moments.mjs` fails when a change of light alone makes programs or holds the picture up. An iPhone was not measured.

## The hands on the page

One begins on the square before the water tower, 61 m from it and facing it (`START` in `main.js`; the rules take it as `at` and
otherwise begin beside the car, which the checks rely on). On foot the look comes round to where one walks, at up to 1.1 rad a
second: `view.js` turns it to the side the keys or the stick walk to (the rules keep the last hands in `game.hands`). A mouse or a finger on
the look stops it at once and for 0.7 s after, and it does not follow when one walks back, however little, because forward is counted
from the look and the two would chase each other.
A click beside the game lets go of the keys and stops nothing; only a hidden tab pauses. The button with four corners takes the whole
screen. It is there only where the browser allows it and the page is at least 480 px wide: an iPhone has no such thing, and inside
the site the frame has to carry `allowfullscreen` (`GameFrame.astro`, asked for by `Vinnytsia.astro`). The robot of `tools/play.mjs`
checks all four, but a headless browser refuses to go to the whole screen, so that step was only seen to be offered there.

In the menu one chooses whom to walk as (`src/heroes.js`). The one who is chosen stands on that square with the tower behind, at night in a
soft light, and the six portraits are taken by the game itself when it loads, so they wear what this weather asks for. Heroes differ in
looks alone; all of them are invented, and none is one of the thirty of Soborna. The menu of a pause offers them too. Nothing is
kept between visits. A new one is one more line of the list: `people.js` gives the picture a number below nought for the player (-1 is
the first), and their colours are uniforms, because only one hero is ever in the picture. The packed bodies have no old women.
`HERO=3 ... tools/look.mjs` takes the pictures as the fourth.

## Making the city bigger

1. In `zone.json` widen `columns` or `rows`. A square is 400 m; column 0, row 0 starts at `origin`.
2. `python3 -m venv VENV && VENV/bin/pip install numpy scipy shapely rasterio pillow`, then
   `VENV/bin/python bake.py --cache CACHE`. The first run downloads the data, the next ones take two minutes.
   Then `node tools/truth.mjs`: it asks Overpass which houses have a height or storeys written on the map.
3. `tools/check.sh`: every sight must be reachable, nothing may stand on a street.
   Trams need two track lines that meet at both ends. Without such a pair the city has no trams, and
   `check.mjs` fails.
4. Give a new landmark its OpenStreetMap way id in `landmarks` (`zone.json`), a function in `src/marks.js` and a
   row in `src/places.js`. Until then it stands as an ordinary house of the right size.
5. `node tools/pack.mjs`, then play it with `tools/play.mjs`.

The page loads `tex.js`, `base.js` (every street) and `far.js` (distant blocks) at the start, and then only the
squares around the player. A wider city makes the first files grow, but not the work in a frame.

The railway is main lines, sidings and the station's tracks. Branches into plants stay out.

## Which tram is out now

Every tram, trolleybus and bus on the page is one run of the timetable: it appears at the start of its line at its minute, drives to the
end and leaves the street. So 55 trams, 67 buses and 37 trolleybuses are out at eight on a working day, some twenty of each kind at
ten in the evening and none at three at night; a day off has its own numbers, and trolleybuses 1 and 13 do not run then.

The numbers in `src/runs.js` were read from <https://depo.vn.ua> on 29.12.2026 (marshrutky: its table as of 10.12.2026; bus 6, for its new end, on 31.12.2026). The site allows
its data to be used with a direct link, which stands under the game. Its table of minutes is not in this repository: we keep for each line,
way and kind of day the first and the last run, how many leave in every hour and the minutes on the way, and `timetable.js` spreads the runs
evenly inside the hour. Marshrutky publish no time on the way, so 14.5 km/h is assumed for them. Vehicles that come from the depot and
join their line half-way are left out. Five routes of the map (trolleybuses 6а and 8, buses 23А, 25 and 32А) are in no current timetable
and do not run here. Nothing is live: a real delay or a cancelled run is not known to the game.

Near the player a driver drives as the street lets him; far away the vehicle is where its time says, and one that is late or early by less
than 600 m makes it up at 12 m/s at most (`roll` in `service.js`). At the end of the line one the player can see turns round when a run of the
way back leaves within a minute and a half; the others are taken off. The one the player sits in always turns and goes on, by night too.
Passers-by walk to a stop only when something calls there within ten minutes, and whoever is asked at night names the first one.

The streets and stops of a line come from its relation in OpenStreetMap, and the map can be late: the city moves a line, and the relation
keeps the old streets for months. `MOVED` in `bake.py` says how such a line runs now: its new end, the stops and ways to add, and where it
turns round. A bake says so once the map has followed: then the stops and streets of the entry can go, but its `turn` stays, because a
line is led only from stop to stop and the way round lies beyond the last one. When a line gets longer its numbers in `runs.js` are
counted anew, because the minutes there are those of the whole line and the first run is that of its first stop. `check.mjs "bus 6 goes
on"` holds the one entry there is.

A tram, a trolleybus or a bus becomes a body only where there is room for one (`crowds`), so two lines that leave one terminus in the same
minute follow each other. For the same reason no car parks where a bus or a trolleybus sets out (`setsOut`): a car there would keep the
whole line at home. With these trams each of the three crossings was watched for an hour from 8:00 and from 17:00 on 30.12.2026
(`REAL=1`): no tram or bus stood longer than 113 s, two cars were touched, a walker was hit by a tram and another crossed on red, and
south of Kalichanska Square two trams touched, where that is known to happen (below).

`new Game({ timed: true })` switches this on, and the page does. Without it every line is filled evenly at any hour, which is what most checks
and the numbers of the crossings below were made with. `check.mjs "real timetable"` compares the hours with the counts of the site.
To renew the numbers the study's scripts are in the archive of juggernaut task f27829ff; a new bake that changes the order of `B.transit`
keeps them right as long as each line is followed by the line that leads back.

## A crossing with traffic lights

Every traffic light of the map works: two streets that cross never have green together, after green come 3 s of
amber and 2 s when all stand, and people walk over while the street they cross has red. `check.mjs "no two streets"`
tells. That much is the same for all 91 of them, and it knows nothing of lanes.

The map gives the place of a light and not whom it speaks to, and the way its street was drawn says nothing about
that. `faced` in `world.js` works it out: on a one-way street who drives along it, else who comes up to the crossing.
The pole stands on his right (on his left where the right has no room), off the footpaths, and the lenses look back at him; a light in the middle of a crossing, or on a two-way street far from any,
has lenses on both sides. `check.mjs "who drives up"` looks at the real lenses. By some streets the map has no
light, and there the driver still sees none.

Three crossings are described to the end, one record each in `src/junctions.js`: Soborna × Mahistratska,
Soborna × Kniaziv Koriatovychiv some 44 m further east, and Kalichanska Square where Soborna ends. A record is plain data:
the streets that lead away (`arms`, by heading), the lanes of every street one may come in by and where each lane may
go (`lanes`), how far the stop line stands back (`stop`), and the phases in turn (`phases`, each a time and the ways
that have green). Where OpenStreetMap tells the turns of a street's lanes (`turn:lanes`), the record carries that too,
with the number of the way (`map`). `world.js` reads it into `B.cross` and works out the rest by itself: which ways cross or join
(`hostile`), who gives way to whom inside one phase (a left turn to those who come towards it, any turn to the people
it crosses), when each street may be walked over, and the path of every turn. A record that leaves a way without green,
a lane without an exit or a street without a time to walk over is refused, and so is one whose lanes are not those of
the map: as many as the street has there, and, where `map` is given, the same turns from the same lanes, left to right:
`check.mjs "every described crossing"`.

Where two ways meet is worked out the same way for a lane of cars and for the line of a tram, a trolleybus or a bus.
Each gets a track through the crossing, the points it drives over from its stop line on (`J.tracks` for lanes,
`J.lines` for the lines of `B.transit`). Two tracks are one of three things to each other (`relate` in `world.js`).
They **cross or join**, and the metres of each where the other may be are written into both. They run **in one lane**
from the stop line on, and one follows the other. Or they run **side by side** and have nothing to settle. Of two
that meet, `gives(a, b)` tells who waits when both may go: everybody for the tram, a yard for everybody, and among
like ones the left turn for whoever comes towards it. Two that meet, come from different streets and neither of which
gives way must never have green together (`clash`; `check.mjs "no two streets"` goes through all of them). And
nobody's track may lead through the place where others wait behind their stop line (`queues`). That is how the record
of Kalichanska Square was found wrong: its western line stood where the rails of the trams that leave westwards cross
the right lane, and it stands 24 m back now.

In `sim.js` a car picks its lane from where it is going about 75 m before the line, shows the blinker, waits behind
the line, and lets oncoming traffic and people pass before it turns. Where the street with the lanes is short (29 m
before Kalichanska Square from the south) it takes its side on the street before that. Before it moves over it looks
over its shoulder: with a car, a bus or a tram beside it in that lane, or coming up in it, it stays where it is. Still
shut out where that street ends, or 25 m before the line, it goes where the lane it is in leads, as a driver does who
missed his lane: it takes a turn that lane allows, the street after the crossing with it, and steers from where it is.
Trams, trolleybuses and buses obey the phase of the way their line takes, wait at their line for a
tram whose way crosses theirs, and a bus drives up to the lights in a lane of the record, not between two. The picture
draws the stop lines where the record puts them.

Where no light decides it, the tram goes first: a car takes four seconds of a moving tram's way for taken and 20 m
at least (unless it could stop before those rails only by standing on its brakes and will be off them before the tram
comes: then it drives on), a bus or a trolleybus six seconds and 30 m at least (it is long and slow to be off the rails; one that can no longer stop
before them and will be over them with its whole length first drives on too), both
wait at their line while a tram comes whose rails cross their way further in, and a car that pulled over for a tram
stays at the kerb until it has passed. A car that comes out of a side street into the street of a bus, on a stretch
with no described crossing ahead, looks where the bus will be along its line in the next two seconds and lets it pass.
A bus looks at the corners of a car that stands askew beside its lane (stopped by the queue half-way into its own) and
stops before them. Whoever walks up to a street looks for a tram, a bus or a trolleybus along the line it really
drives, bends and all, and not straight ahead of its nose: in the curve south of the square walkers took a trolleybus
to pass elsewhere and stopped in its side. The look starts behind its tail, so its whole length counts while it is
over their way, at any speed, on their own green too; for one that stands there they wait nine seconds, as for any
gap, and then walk up to it. On their green a bus that still has the stop line of a light before it is trusted to
stop there; one that is past its line is looked for like anything else that comes. Two things here are shortcuts of a game and not how a street works: a car that
would drive deeper into the side of a bus stops at once, harder than a real car can, and trams and buses that wait for each other in a ring (a bus that
turned over the rails, nose to nose with a tram) are untied by letting the one with the least number drive through.

Where the rails of two tram lines run into one track or cross, one tram is in the place at a time. `joins` in
`world.js` finds those places from the lines themselves: it walks each line and looks for a stretch where another line
comes nearer than two trams side by side need (2.7 m) and then either ends on the very same rails (a join) or passes
right under them and goes apart again (a crossing). There are seventeen, nine joins and eight crossings, five of them
at the western terminus; the stretch of each line that belongs to a place begins where the two bodies would first touch.
A tram takes the place from as far off as its brakes need (`allowed` in `sim.js`), and any other stops a metre and a
half before its own stretch until the first has left with its whole length. A tram does not take a place that it stops
before anyway (a red light or a give-way at its line, somebody who stands on the rails, the halt it is braking for).
And a place is not for waiting in: a tram does not take one while another tram stands or drives within a tram's length
beyond it, nor while it cannot have a place further on from which its last car would still be in this one; and places
that follow so closely it takes together, or takes none. So no tram waits inside a place for a tram that waits for
it; the three crossings round the triangle of rails at Kalichanska Square would otherwise allow that, and at the
western terminus three trams that each held one place of two did. The tram the player drives is braked before a place
another tram has or that it could not leave, as it is behind a tram on its own rails, whatever the player does (a red
light it may still run); it has a place itself only while it moves, and a dwell the player drives away from is over. Only trams are
looked for beyond a place: behind a bus or a car that stands there a tram still waits with a car in the place. And
the rule knows where rails come together, not where they part: a tram that stands just past the points where two
lines part again, with its last car still beside the other branch, is not seen by a tram that takes that branch (so
it was before the rule; one such place is at the western terminus, thirteen metres past a join).

Two stricter forms were tried on 31.12.2026 and taken out, since the lights of Kalichanska Square count on a tram that
waits at its line. A tram that waited before a crossing because its light, just beyond it, was red stood 31 m short
of its line, the tram that turns left across it went first, and the bus beside it gave way to trams for three greens
(188 s in one of 20 noon replays). And a tram that kept the place while it stood at red six metres before it, where
the left turn from the east crosses the rails from the west, was waited for by the tram that had green, to which it
gave way itself: both stood for good, and the square with them. So west of the square a tram still waits for its
green with its last car on the crossing of the curve, as every tram did before there was a rule.

South of the square no light is asked at all: the trams that take the curve between the west and the south pass no
described stop line, and the curve of those that go out to the south crosses the track that comes in from the south
nine metres before it runs into the outbound one. That crossing, and not the join, is where trams met with nothing to
keep them apart. The rails are drawn as short straight pieces, and in two places a line turns so sharply that the pace
a driver wants came out as nothing, so a tram that stopped there for the one ahead never started again; it creeps on
at 1.5 m/s now.

`node tools/cross.mjs 24` drives a whole day of bots past the three crossings and counts every light run, every turn
from a wrong lane or without a blinker, everybody touched and everybody who waited longer than three cycles; with
`HOURLY=1` it prints them hour by hour. `check.mjs` holds eight minutes of that for each crossing, and the stretches
in which the day once found something. A rule of its own is not left to those eight minutes, in which every change
moves every car: it has a scene of two that are put there by hand (a bus at its line and the tram it gives way to, a
bus and a tram at rails with no light, a car and a tram there, a car that wants the lane another is in, a car out of
a side street and the bus it joins, fast and slow, a bus and a car that stands askew, a car shut out of its lane on the
approach itself, a walker a metre from the side of a trolleybus, two trams before every place where their rails run
together or cross, alone, with a third that stands beyond it or beyond the next, on the way to a halt, with the player
on the rails or at the controls, braking, with the power on or driving off from a halt, and three in a ring at the terminus). One count is told in every sum and
kept apart from the collisions: cars that touch after both have left the crossing (its two ways out run together
again: that corner is the next crossing's). A tram or bus in the place of another is a collision like any other,
except in the first minute, when the game has only just put them on their lines.

**The phases are invented.** Where the lights stand, how many lanes a street has, which lane turns where and which
turns are forbidden comes from OpenStreetMap. Five of the eleven approaches of the records have `turn:lanes` in the map, and when the
records were first compared with them, on 29.12.2026, two of the five were wrong: from the east into Kalichanska Square
and from the north-west into Mahistratska the map has `left|left;through` where the records had one lane for each turn.
The bake does not carry those tags, so each record names the way and what it says, the check holds the record to that,
and `node tools/lanes.mjs` asks the live map whether it still says so (last on 30.12.2026: all five agree). At
Koriatovychiv the map draws the right turn from the south as a slip road of its own, which the record has inside the
crossing; the third value of `map` says so. How long a light is green and in what order is not in any open source, so the times here were
chosen to let the bots through, not measured in the street. The three crossings were compared with satellite pictures
on 29.12.2026, as far as those show anything: zebras, painted islands and the tram curve at Kalichanska Square lie
where the map has them; lane arrows and stop lines cannot be read at that size, and nobody has compared the records
with pictures taken in the street. One difference was seen and left as it is: east of Koriatovychiv cars stand two
abreast on Soborna in each direction, where the map, and so the record, has one lane each way.

To describe another crossing: find its lights in `B.lights`, write the record, run `node tools/cross.mjs 1 <key>` and
read what it complains about, then look from above (`ONLY=crossM,crossK,cross2,crossC` of `tools/look.mjs`). Lanes
squeeze to the right of tram rails by themselves where a street has them in its middle.

What is not there yet: the other 88 lights still know two directions and no lanes; a route does not yet know forbidden
turns outside these three; the hours when Soborna is closed to cars are not modelled.

And inside the three, what bots still find. On 31.12.2026, with the rules as they are now, each crossing was watched
alone for a day of the game from midnight (`HOURLY=1 ALL=1 node tools/cross.mjs 24 mahi`, and so on).

Mahistratska, all 24 hours: 5,321 cars over its stop lines, 4,045 trams and buses, 461 walkers. Nobody ran a red
light. One car crossed the stop line outside the lanes of its way, at 16:47 (NW>E, on the approach from the
north-west). The run of 29.12.2026 had one such on the same approach at 11:37 (NW>SE), and that one was looked at:
the approach has fifteen metres from its beginning to the stop line, the car stood at the red line half-way through
its change into the right lane and crossed the line over a metre off the middle of it. A car that turns round south
of Kalichanska Square and has twenty metres to the stop line does the same: a change of lane that cannot be finished
on a very short approach is not mended. Seven contacts, each of a car within nine metres of the mouth of the slip
road (306,-241), at 7:57, 8:48, 14:26, 14:49, 15:10, 16:06 and 19:11. Longest wait of a car 97 s, of a tram or bus
109 s.

Koriatovychiv, all 24 hours: 8,067 cars, 4,030 trams and buses, 1,410 walkers. No car ran a red light or turned from
a wrong lane; three walkers stepped out on red at one kerb (358,-210) between 16 and 18 o'clock. Fifteen contacts:
six where its two ways out fork again and a car that has not finished its turn drives into the one ahead in the other
branch (a car looks where it steers, and for that second not where its nose points), eight in the mouth of the slip
road 40 m on, and one of a car with a tram at 18:19 (335,-225). Longest wait 132 s, of a tram or bus 96 s.

Kalichanska Square could not be watched for a day in one piece, and why is the main thing that day found. The cars
over its stop lines, hour by hour from 6 o'clock: 195, 352, 265, 79, 2, 19, 0. The cars of the game (it keeps up to 44
or so around the player, fewer at a quiet hour) end up on the service road south-east of the square, one lane wide and
open both ways (around -1120,-205; it comes out on the carriageway that leaves the square eastward, at -1116,-236).
Cars with no errand drive into it from both ends and stand nose to nose. In a run that starts at 8 o'clock, 8 of the
12 cars near the square stood there at 10, the first of them for forty minutes, and the square let 417, 196 and 88
cars through in its three hours, while its trams, buses and trolleybuses went on passing. The game of 30.12.2026 does
the same from the same start (355, 124 and 34 cars; at 10 o'clock 10 of 12 cars stood there, the first for a hundred
minutes), so this is older than the two lanes of the map and the rule for trams, and it is not mended. Whether the row
of standing cars also shuts the exit of the square is not established. What was seen: in the hour from 17 o'clock a
car and a bus touched at the mouth of that road (-1123,-236 at 17:26), and at 18 o'clock a trolleybus had stood
fifteen metres before the mouth for twelve minutes and the first car of the turn from the south to the east as long.

In the day from midnight the square then stopped altogether, and why was only half found. At 11:32 a car that turns
left from the east was let over its stop line and stood still inside the crossing. It counts as standing in a queue
before a red light, so its waiting time stays at nought and no rule that needs a wait acts on it; what it stood behind
was not found. The trolleybus behind it got no leave to cross again (88 minutes when the run was stopped in its hour
14). An exact repeat of the run showed at 11:50 a tram from the east and a bus from the west refused at their stop
lines as well, with lights that let them go, and on the carriageway that leaves the square eastward a row of standing
buses and trolleybuses that began more than 130 m east of the square, where the repeat did not look; the easternmost
one it saw had stood for seven and a half minutes. The queue rule is as old as these crossings in the game; it is not
mended. A run also gets slow as the cars stand: an hour of the game took over an hour of the machine.

So the rest of that day was watched in pieces that each start fresh: two hours from 11 o'clock (352 and 243 cars), two
from 13 (331 and 187), one hour each from 15, 16, 17 and 18 (326, 442, 360 and 344), two from 19 (279 and 7), three
from 21 (144, 16 and 1). What all of it showed at Kalichanska Square. No two trams touched or stood in each other's
place: in the night of the run of 29.12.2026 they did so five times where the rails south of the square cross and run
together, and the rule above came of that. A tram and a trolleybus did once (-1202,-201 at 10:40), and two buses or a
bus and a trolleybus three times in the square (4:26, 10:45, 18:11): only trams ask whether a place is free. Nobody
ran a red light; one car turned without its blinker, and one crossed the stop line outside its lane (S>E at 18:28, the
twenty-metre approach named above). Contacts of a car with a trolleybus, a bus or a tram: 7:04 (and a second vehicle
in it half a minute later), 11:39 and 12:37 in the square, 17:26 at the mouth above, 18:27 on the street south of the
square. Contacts of two cars at the mouth of the side street south of the square (-1190,-175): 13:20, 16:58, 17:44,
19:12, and at the mouth of the service road: 13:40, 16:09. In the hour from 17 o'clock two more cars touched after
both had left the crossing; the run was stopped before it said where. A tram or a trolleybus hit a walker nine times
(9:06, 12:04, 13:25, 13:34, 15:52, 18:00, 19:21, 19:40, 21:50), three of them at one spot on the street south of the
square (-1175,-199). The day from midnight had one more contact between 10 and 11 o'clock that its hourly line did not
name (it prints the first three). Four cars that had waited on the street south of the square were taken away by the
rescue rule (7:51, 16:12, two at 18:12). From 8:08 in the run that starts at 8 o'clock a bus from the west stood at
its stop line for eighteen minutes, and the first car beside it as long; the game of 30.12.2026 has the same bus
standing seventeen minutes. What refused it at each green was not traced. The first car from the west stood again for
five and a half minutes from 16:04 and for eleven from 18:15, then with a bus beside it. In the pieces from 11, 13, 19
and 21 o'clock the longest wait of a car was 177 s and of a tram or bus 143 s.

Some of what the runs of 29.12.2026 showed was not looked for again and still stands. Ten-minute stretches at 8, 16,
17 and 18 o'clock showed the queue from the west, and so did eight minutes from 15 o'clock: the check that keeps
eight minutes of bots at each crossing starts at noon at this one for that reason. Five minutes from 15 o'clock also
showed a cyclist who stands at the kerb south of the square and pulls out in front of a trolleybus that comes from
behind in his own lane: nobody on a bicycle looks over the shoulder yet. The check that replays a walker and a tram
on a curve starts at 16 o'clock for that reason, so that hour of the afternoon is watched by no check. On the street
south of the square, where rails cross with no light, a car that pulls away within ten metres of them while a tram
30 m off has only just started still stops with a corner in the tram's way (2 of 1,244 hand-placed meetings), and a
slow car that creeps out of the side street there from nine metres before its end still touches the bus on the
street in 9 of 114 hand-placed meetings: in six the bus is 6 m off and no rule could help, in three the car is too
late to see it, and after two of those both stand where they met and neither gets past (why they then stand is not
known yet).

Eight minutes at noon at Kalichanska were played with the same 28 seeds three times, and what is counted is a seed
with a contact, a wrong lane, a car taken away by the rescue rule or a wait of over three cycles. On the game of
30.12.2026, before the lanes and the rule for trams were changed: 7 of 28. With the two approaches set by the map and
nothing else: 11, and in four of them the first car from the west stood through more than three cycles (214 to
249 s), which it did in none before. With the rule for trams as well, as the game is on 31.12.2026: 12, three of them
that wait from the west (236 to 313 s). So the queue from the west got worse at noon when the left turn from the east
was given the two lanes it has in the street, and the rule for trams did not take it away; one seed more or fewer
either way is within what a seed does. Five minutes from 16 o'clock with ten seeds: 3 with such an event on the game
of 30.12.2026, 1 now.
The checks play one seed that passes, so they catch a rule that breaks and not the rate; when a change in the city
turns one of them red, count several seeds before and after.

So the three crossings do not yet pass a day without a contact, and what is missing is named here and not hidden: cars
that do not drive into a one-lane road another car is coming out of (in the run from 8 o'clock eight of the twelve
cars near Kalichanska Square stood in one two hours later), a car that stands inside a crossing and is not taken for
one in a queue, a bus that turns left and waits for the bus that comes straight on, a phase for the walkers at the
exits of the square, a green that the first car from the west can use while buses stand in the square behind the
eastern exit, a driver who also sees what is straight before his bumper while he turns, a change of lane that fits a
short approach, and somebody on a bicycle who looks back.

## A robot on foot

`tools/walk.mjs` holds the keys of a person and walks every footpath of the map (`path` in a tile), both pavements of the four bridges for cars there and
back, and through the doors of the shops, with the rules of `src/sim.js` and nothing of its own. The town is empty of people and traffic; parked cars
stay. It lists where one is stopped (`blocked`), has to step aside (`around`), is lifted or dropped by more than 19 cm (`step`, `fall`), stands in a wall
(`house`) or goes far below a bridge (`under`), each with its place in metres and what stood there. After a stop it is set down behind the thing and
goes on, so one run lists everything. It sees no picture, and it does not walk the pavements of ordinary streets nor up to the doors of houses.

What is known stands in `tools/walk.json`. A place that is not there makes the tool and `check.mjs "a robot walks"` (the middle of the city, about ten
seconds) fail. After a new bake run the tool, look at what is new, and only then write the list anew with `SAVE=1`. On 30.12.2026 it holds 30 places,
423 m of 602 km, down from 130 the day before:

- 15 paths lead into a house: the map draws a passage there and does not tag it.
- Four ends of a path meet the walls of the stairs to the underpass at the station, and two others meet a wall as well.
- One path runs into the water, one through a monument, and six times the ground jumps by 20 to 30 cm.

Three times one has to step round something: two bicycles and a sign. And a dirt path climbs to the side of the Chornovola Street bridge 9 m
before its end, where the railing already stands.

What keeps it so, each with its own check:

- A bridge for cars is a line in `bridges` of `zone.json`: the way of the map, `half` its width with the pavements, `min` the height of the road at its
  ends. `bake.py` levels the ground over the whole width of the deck where the bridge begins.
- A footbridge of the map that hangs 0.8 m or more over the ground gets a deck by itself (`foot` in `bridges` of `base.js`), straight from bank to bank.
- `gateways` in `bake.py` opens a fence as wide as the path where a path goes through it or ends right at it, and `trodden` in `src/world.js` parks no car on a path.
- One steps up onto a deck from less than `STEP` below it. Whoever is lower stays below, and only where `HEAD` metres are left under the road; from the
  side nobody gets in under it. On which side of a railing somebody is, `touch` in `src/world.js` reads from where they stood before the step (`was`),
  not from where the step ends: guessing it from the end alone threw people through the railing or off the bridge.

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
or a letter is wrong. Write `seen: 1` when the photographs show the house only once or from the side, and `seen: 0` when none does and
the front is a guess: the coloured map tells everybody so. The rest of the city gets its fronts from the shader in `build.js`.

## Another kind of tree

Five kinds are grown in `src/trees.js`; the horse chestnut comes from TreeGen, because its crown closes where ours stay torn.
Every kind is wood and cards, one drawing each, plus its picture for the distance, so a new one is a line in `KINDS`, a share in `treeKind`
(`world.js`) and, if its trunk is thick, a width in `trunk`. For one more from TreeGen change the species and seed in `models/chestnut.mjs`.
Keep its `branchCards: 'crossed'`: a full crown of single leaves is 99 600 triangles, of such cards 8 200, and thinned to the 2 600 used here it still looks closed.
`node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step` with `ONLY=chestnut,chestnut2` shows it; for summer the query is
`"step&at=2026-07-11T12:00Z"`, since leaves or bare twigs are chosen when the page loads.

## The boards on the walls

Every board on a wall is the name of a place of the map: a shop, a cafe, a pharmacy, a bank, as OpenStreetMap has it, on the house and
the wall where the map has it. The bake gave each place a spot on the nearest wall of its house (`sign` of a square: place, house, wall,
metres along it, width); `src/signs.js` turns the spots of a square into boards and `build.js` and `front.js` hang them, 2797 in the
city (a few of them are left out after all: across a gateway that reaches the eaves, or behind a mural). Churches and schools hang none, a shed lower than 0.94 m has no room for one,
a shop one can walk into has its own over its door, and where a porch stands before the wall its beam carries the board. There are no made-up words on the walls
any more. Only the board is ours: its colours come from a short list by the kind of place, its letters are one typeface for all, and
no board is anybody's logo or sign as it really looks. **The map is all we know here too**: a place may have closed or moved since
somebody mapped it. The window under a board shows what such a place sells as far as the shader can (clothes, boxes or shelves; a bank
or a hotel gets shelves, which is the least wrong of the three).

The names of a square are written once into a sheet of its own, one byte a point, when its houses are built, and the sheet goes
away with the square; no side of a sheet is longer than 2048 points, so the busiest square (127 boards) gets its names a little smaller and takes 3.4 MB, and what is
loaded round the busiest centre about 11 MB. With the boards the frame on the
street costs 7.9 ms at 1920×1080 on an Apple M3 Pro (7.6 before), and three rounds of the city leave the number of textures where it was. `check.mjs` holds every board against the baked map, name by name, and
`tools/play.mjs` asks the page what it really drew.

## A shop one can walk into

The four are places of the map: the cafe «7AM» on Soborna, the grocery «Варшава» at its eastern end, «Пекарня Bushe» in the house
with the turret on Ovodova (written, like the other fronts, from public photographs on Wikimedia Commons) and «Книгарня "Є"» at the
western end of Soborna. A room takes the entry the map has for that place, in the house where the map has it: its name, its kind and its hours
(«Пекарня Bushe» has no hours on the map, so it keeps the usual ones and the card says that they are a guess). Nothing is added to the
list of places and nothing in it is renamed; `check.mjs` compares every place with the baked map. The name is written in our own
letters, never as a logo. **The map is all we know of these places.** Nobody checked that they still trade there, and the map can be
years behind. Everything behind the door is ours: the size of the room, the furniture, the goods and their prices, and the people at
the counter, who are invented (some are of the thirty below) and whose words say nothing about the real business or anybody who
works there.

A room is one entry in `src/rooms.js`: the house (OpenStreetMap way), which wall and which bays, the depth, the name the map gives the
place and where it lies, and the point before the door. Width and height follow from the front; floor and walls, furniture with its
places to stand and sit come from the kind of room. `check.mjs` then tries it: the room fits the
house, one can walk to every seat and shelf and out again, guests come, buy and leave, nobody is locked in at night,
no car drives in. Goods and the words people use for them are in `src/goods.js`. A house with a room must not change its
walls one by one (`walls` in its line), because the hole for the door is cut in the common description.

## The bag

The player starts with an umbrella, and what is bought goes into the hand and stays in the bag (I, or the round button above the
map) until it is used up. One hand holds one thing; Q or the button with its picture uses it: the umbrella opens and folds, bread and cakes are eaten
by the bite, coffee is drunk by the sip, a book is read page by page, onions are smelt and tins shaken. Two of a kind are one square with «×2», and a line under a picture shows how much of the last one is left. Nothing is
counted and nobody gets hungry. An umbrella does not open under a roof and folds at the door of a shop; at the wheel, on a bicycle and in a
boat things go back into the bag, on a swing and in a fall the hands are busy. The bag lasts until the page is reloaded: the frame of the site has no origin and so no storage.

The panel is squares with pictures, all drawn in `src/icons.js`; words are only there for what is in the hand.

New goods need a line in `GOODS`, a picture in `ART` of `src/icons.js`, one in `USES` (the verb, how many bites, what is seen in the hand instead of the paper bag: `PIECES` in
`people.js`) and one in `TASTE`, or pages in `READ`, all in `src/goods.js`; `check.mjs "everything one buys"` uses up every one of them.
The rules are `src/bag.js`; an umbrella has no effect on them but that it fills the hand.

## The voices

In the Ukrainian game people speak in words. Every line that never changes was spoken once by ElevenLabs v4 (`tools/voices.mjs`, through OpenRouter, 31.12.2026) and is
a file in `voice/`, read only when somebody says it. There are four voices: a woman, a man, an old woman, an old man. A child has the woman's voice, only higher,
and everybody has a pitch of their own (`pitchOf` in `src/speech.js`), so two people of one voice do not sound the same. One more voice is a name in `VOICES`, one in `NAME`
and about $0.55.

A line is put together of phrases (`phrases`): «Добрий день!» and «Чим допомогти?» are two files. When a part of it is filled in
by the game (the hour, a price, a distance, a street, a shop), nobody spoke that part, and the whole line is the babble the game always had. So is all of the English game.

`tools/lines.mjs` takes the lines out of the source itself, so a new line is found by itself: `check.mjs "has a voice"` turns red until `voices.mjs` has spoken it. Lines made by a
template are named there by hand, and `check.mjs "people talk in words"` finds the ones that were forgotten. What whisper hears wrong `listen.mjs` prints; an accent or a wrong stress only a person hears.
Speak such a line anew with `--again "part of it"`.

## The phone and the taxi

T, or the round button above the map, takes out the phone. It has two apps, a taxi and a map (M and the small round map open the map at once), and the city
lives on around it. Both are made to look and work like the ones people really use, so one points at things and does not read lists: a sight is
chosen by its picture, any other place by the pin one carries over the map, by a search, or by a touch on the map. The apps carry no logo and no picture
of a real company; the word «Уклон» is all that was taken.

The taxi app shows how far it is and how long it takes, and orders. A car comes along real streets from out of sight, stops at the kerb and waits five
minutes; E gets in. The passenger only asks: E or the phone stops the car where the driver can, sends it on, changes the address, or sleeps the
rest of the way (the squares at the other end are loaded first). There is no money in it.

Every picture of a sight and of a car is the game photographed by `tools/pictures.mjs`: take them again when a sight is rebuilt. They are plain files in
`pics/` beside the page, because a sandboxed frame may show an image and may not fetch one.

Each map is a `Board`: the still part is painted once, wider than the screen, and slides under the finger; cars and trams are drawn over it. A screen of the
taxi app is made anew only when `built` says that it consists of something else. Figures change in their places, or a finger would lose the button
it is on and the map it pulls. An offer is reckoned again while one moves (`stale`). On foot the way crosses squares and yards (`stroll` in `nav.js`) when that is
clearly shorter than the streets, and is kept while one follows it.

The phone fills a narrow window and lies on its side in a low one, by container queries of its glass (`@container glass` in `index.html`).

The taxi is a car of the street traffic (`moveCars` in `sim.js`) with `cab` set, so it keeps lanes, lights and the right of way of trams. At a kerb
it is a standing car, and what it does next is said by `taxi.js` and by nobody else. Its way comes from `course` in `nav.js`, not from `find`: the traffic
does not turn round in a street and at a described crossing takes only the turns that are written down, and a way that asks for another turn is
lost at the first corner. It stops only where `able` finds room: off the rails, clear of walls, stop lines and the mouths of streets. An
island or a park has no such place, so the car stops at the nearest one and the mark on the map leads on from there. Whatever holds it for too long,
`hop` puts it on along its own way, and `arrive` is the last resort. There is one taxi, and the residents do not use it.

`check.mjs "taxi"` sends it over the whole city with no picture; `tools/phone.mjs` plays the phone on the page (`TOUCH=1` for fingers).

## In the river

The water lies at height 0 and the bed of the Southern Buh under it goes down to about 3 m. The player walks in, the slower the deeper, and where the bed is
more than `FLOAT` (1.35 m) down the water carries him: `afloat` in `src/sim.js` lifts what is under water and brakes it, so somebody who jumps in
goes under a little and comes up. He swims at 1.5 m/s, with Shift at 2.4, treads water when the keys are let go, and walks out where the bank lets him; a fence
on an embankment stops him from both sides. The hands are busy meanwhile: what he held goes into the bag, and only a boat is offered. Far from the bank one gets out
of a boat over its side, and it drifts on without him. Nobody drowns or freezes; below ten degrees the page only says that the water is cold.
There is no current and no diving, and passers-by and cars do not swim.

The pose is `crawl` in `people.js`, turned about the hips in `Crowd.draw`; coat, hat and rucksack are not drawn in the water. The rings are those of the skipping stones
(`ripple` in `toys.js`). The robot of `tools/walk.mjs` does not go into the water (`shy`): a footpath that leads there is a fault of the map. `ONLY=swim` of `tools/look.mjs` shows it.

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
can walk into, where every nameless passer-by is a guest; those of the thirty who work there come before opening, see below), and whoever arrives after closing time turns round. So many shop windows of the streets are lit as shop fronts are open at that hour.

On the big map every place is a dot from a certain zoom on: brown when open, the bigger the fuller, a pale ring when shut. A touch shows
its name, what it is, until when it is open, and how full it is by our estimate. Places that `GUARDED` and `PRIVATE` of `bake.py` keep
out of the names are not among them.

## The thirty of Soborna

Thirty invented people live in sixteen houses of Soborna and stay themselves from day to day. `src/residents.js` is the list: a number
that never changes, name, age, house, work, habits, kin and friends among the same thirty, temper, pace, a few sentences of a life.
`src/folk.js` holds the rules. None of them is a real person. Their houses are houses of the map, and nothing more is said of a house.
A house is named by the number of its OpenStreetMap way and its place, a workplace by its kind and its place, never by a position in a
list: a new bake of the map keeps everybody where they were, and when a house is gone from the map its people live next door.

The day follows from the weekday, the hour, public and school holidays and the weather: no walk with the dog in the rain, no errand to a
shut door. Somebody is always exactly one of five things: in a place, on a walk, at a stop, in a tram, in a car. Far from the player that
is a place and a time. Within 215 m it is a body that `sim.js` moves like any passer-by, and it never appears nearer than 45 m. Where a
passer-by used to end, `sim.js` and `guests.js` now tell `folk.js`: at the door of a tram (in, and out at her stop), at the door of a car
(the walker becomes the driver of that car, and gets out of it at the kerb), at the door of a shop (a guest who comes out again, or the
one who works there, who has the key before opening and walks behind the counter). A body that is taken off the street goes on as a
time. The trams are those of the game everywhere: far away they run by their timetable, and she takes the one that really comes.

What happened on the way stays with her: how long the tram let her wait, that the player ran into her, that her car was gone, that the door
was shut. `TOLD` in `folk.js` answers from that and from her plan («Як дорога?», «Що в тебе сьогодні?», «Куди прямуєш?», «Розкажи про
себе»); everything else she answers like anybody. The page keeps nothing between visits, so «А що було вчора?» is worked out from the
clock: what her rules gave her yesterday, without the walks that depend on the weather.

What is not there: a counter in an hour that no shift of the thirty covers (the cafe after three, the bakery on Sunday and after ten past eight in the evening) has its
nameless seller as before, and that seller is suddenly there when the last of the thirty has gone. One of the three cars is a thing of
the street only while the player is near the place where it stands. A car that waits for long with nobody within sixty metres is taken off the
street like any other, and the clock drives its owner on. Whoever is on the way when the game begins walks or drives by the clock alone.
When the player chooses another hour on the page, the thirty begin anew as at the start of a game: every body and every car of theirs
leaves the street at once (only a car the player sits in stays), the shop in sight is filled again for the new hour, and what they
remembered of the other hour, the player included, is gone. Whoever is found away from home at the start tells only how she came
(«Трамваєм.»): the clock knows the way, not what happened on it.

To see it: `?at=2026-10-14T03:55Z` is five to seven on a Wednesday. The baker leaves home at about
7:02, waits for a tram at «Майдан Небесної Сотні», gets out one stop on at «Площа Ліверпуль» and walks down to the bakery, where she
stands behind the counter well before the door opens at eight; how early depends on the tram that really comes. `tools/folk.mjs` plays that morning on
the real page and asks her on the way and at the counter.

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
