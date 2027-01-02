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
node tools/peek.mjs PID                     # looks into such a run while it plays: who stands, why, and before whom. A file with an expression after PID asks anything else
HOURLY=1 node tools/town.mjs 24            # the same for the rest of the city: a day at eight places at once. ONE=0 for one of them, FROM=8 for the hour to start at, ALL=1 for every case. Two hours at a busy place take half an hour of the machine
node tools/traffic.mjs                     # what the map says of turns, lanes and signs -> tiles/traffic.js; after every run of bake.py; needs the network
node tools/lanes.mjs                       # asks OpenStreetMap whether the streets of the described crossings still have the lanes the records name (`map` in src/junctions.js); needs the network
node tools/walk.mjs                        # a robot walks all 600 km of footpaths, the bridges and the doors of the shops: every place that holds one up, in half a minute. AT=-271,510 for what is near a point, SAVE=1 after a repair
OPENROUTER_KEY_FILE=… node tools/voices.mjs # speaks the new lines of the people (paid; --dry tells the price); then `node tools/listen.mjs` hears them with whisper.cpp
node tools/pack.mjs                        # src/ -> apps/web/public/lab/vinnytsia/{game.js,index.html}
G=../apps/web/public/lab/vinnytsia
node tools/shot.mjs $G OUT tools/play.mjs 1280x720                          # the real page, real keys
TOUCH=1 DPR=2 node tools/shot.mjs $G OUT tools/play.mjs 390x700 "lang=en&touch"
URL=http://localhost:4321/ua/lab/vinnytsia/ node tools/shot.mjs $G OUT tools/play.mjs 1280x800   # inside the site
node tools/shot.mjs $G OUT tools/above.mjs 1280x800                        # the view from above and the coloured houses with real events, then their buttons at every window size; also TOUCH=1 390x640 touch, SWEEP=0
node tools/shot.mjs $G OUT tools/phone.mjs 1440x810                        # the phone: the three apps, a taxi ordered, boarded, stopped, slept through; also TOUCH=1 390x640. PART=apps or PART=ride plays one half
node tools/shot.mjs $G OUT tools/bag.mjs 1280x800                          # the bag with real keys: umbrella, bread to the last crumb, a book; also TOUCH=1 390x700 touch and 350x556, the frame of the site on a phone
node tools/shot.mjs $G OUT tools/voice.mjs 1280x800                        # a talk and a shout as they are heard: words, babble, broken off, sound off; also lang=en
node tools/shot.mjs $G OUT tools/shops.mjs 1440x810                        # into every shop with real keys: buy, sit, leave, the shut door at night; also TOUCH=1, ONLY=cafe
ONLY=0,5 node tools/shot.mjs $G OUT tools/fronts.mjs 960x640 step          # the houses described by hand, by their number in the list
PHOTOS=DIR node tools/photo.mjs cathedral OUT                               # the game from where photographs of a finished place were taken, beside them (PLACES.md)
DAY=rain+snow ONLY=soborna,drive node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step          # pictures by weather and place
node tools/shot.mjs $G OUT tools/toys.mjs 1280x720                          # the toys with real keys: pigeons, the ball, a bench and the day that runs, snowballs, a sled; also TOUCH=1 390x700 lang=en and 350x556. PART=birds|ball|bench|snow|sled plays one
TOUCH=1 node tools/shot.mjs $G OUT tools/sizes.mjs 390x700 lang=ua          # every button at 186 window sizes; also without TOUCH. PART=phone and PART=map do the same for the apps on the phone, PART=toys on a bench and on a sled, ONLY=riding one screen of them, ONLY=keys the list of keys in the menu (with a mouse only)
LIMIT=500 TO=DIR node tools/shot.mjs $G OUT tools/pictures.mjs 960x600 'step&at=2026-07-11T12:00Z'   # the pictures of the phone (`pics/`), photographed in the game itself
LIMIT=560 node tools/shot.mjs $G OUT tools/folk.mjs 1280x720                # the baker's morning: door, stop, tram, counter, «Як дорога?»; also TOUCH=1 LANG_=en
node tools/shot.mjs $G OUT tools/speed.mjs 1920x1080 step                   # ms a frame, street, cathedral, river, bridge, station and the four rooms; run it alone. ONLY=cafe, DAY='12,{like:"clear"}'
node tools/shot.mjs $G OUT tools/memory.mjs 640x360 step                   # three rounds of the city; memory must stay level
LIMIT=130 node tools/shot.mjs $G OUT tools/moments.mjs 1280x720 at=2026-12-30T10:00Z   # the first time of a moment against the second: nightfall, sunrise, a street, a room; also at=…T20:00Z, begun by night. Run it alone
LIMIT=120 node tools/shot.mjs $G OUT tools/river.mjs 1280x720 step           # the river by day: single dots in the far water, counted, and the boat from inside
LIMIT=110 node tools/shot.mjs $G OUT tools/trees.mjs 1280x720 step           # does a tree change before one's eyes; also 'step&at=2026-07-11T12:00Z', and TOUCH=1 390x700 'step&touch'
COLD=1 LIMIT=130 node tools/shot.mjs $G OUT tools/moments.mjs 1280x720 at=2026-12-30T10:00Z   # the same as on a first visit, when no cache knows our shaders; COLD=1 works with every script
```

`?at=2026-07-01T18:00Z` after the page address moves the calendar, to see another season.

## How it is put together

| file | what it owns |
|---|---|
| `zone.json`, `bake.py`, `textures.py` | which part of the city; open data → `tiles/`; photographs → `tex.js` |
| `src/world.js`, `nav.js` | heights, walls, streets, squares in memory; ways for wheels and for feet |
| `tools/traffic.mjs`, `src/law.js` | forbidden turns, lanes and signs of the map → `tiles/traffic.js`; the law made of them: which lane leads where, where one stops, who goes first, and the way of a driver to any part of the city |
| `src/junctions.js` | the crossings with traffic lights that are described by hand: lanes, stop lines, phases, and what the map says of the lanes |
| `src/body.js` | anything that can be hit: weight, blows, friction, dents |
| `src/sim.js` | the rules at a fixed 1/60 s: walking, driving, cycling, trams, trolleybuses, buses, boat, traffic, people |
| `src/time.js`, `life.js`, `talk.js`, `places.js` | clock, sun, moon, weather; who lives where and why they are out; what they answer; eleven sights |
| `src/hours.js` | when each place is open (the hours of the map, or the usual ones as a guess) and how full it is by our estimate; which shop windows are lit; the words of the card on the map |
| `src/city.js` | brings squares in and out around the player, a few milliseconds a frame |
| `src/kit.js`, `tex.js`, `sky.js`, `post.js` | materials that get wet, snowed on and lit by lamps; surfaces; sky and light; mirrors, corners, glow, tone |
| `src/sights.js`, `monuments.js` | how much ground each monument takes; monuments, people of bronze and the pictures of the murals |
| `src/railway.js` (the tracks of the trams: `railsOf` in `things.js`, laid on the fine ground square by square, or the street covers them) | ballast, sleepers and rails, masts and the wire over the main lines; where a street crosses the tracks |
| `src/service.js`, `timetable.js`, `runs.js` | which trams, trolleybuses and buses are out at this minute; the game's timetable and its numbers, made after the real one |
| `src/trains.js`, `platform.js` | the invented timetable (where every train is, from the clock alone), carriages and doors; who waits, gets in and gets out |
| `src/wagons.js` | what the trains look like and how they light the way |
| `src/site.js`, `station.js` | the kit all landmarks are built from; the station: house, porch, stairs, platforms, roofs |
| `src/toys.js`, `toybox.js` | swings (where they stand: `swingsOf` in `world.js`) and skipping stones: the rules; their picture. The rings on the water are in `post.js` |
| `src/bench.js`, `snow.js`, `hill.js`, `hills.js`, `ball.js`, `pigeons.js`, `playbox.js` | sitting on a bench and the clock that runs there; snowballs and sleds; what a hill is and the list of them; the ball; the pigeons: the rules; the picture of them all |
| `src/bag.js` | what the player carries and what can be done with it: the rules; their panel is in `panel.js`, the hand in `people.js` |
| `src/taxi.js` | the taxi the player calls: where it may stop, how it comes, waits, drives and gets out of a jam |
| `src/phone.js`, `uklon.js`, `maps.js`, `weather.js`, `glyphs.js`, `dom.js` | the phone and its home screen; the taxi app; the map app with its search; the weather app; their signs and colours; small tools for making a screen |
| `src/forecast.js` | what the weather app says: the hours and days of the weather service, or a forecast made from the weather one has chosen |
| `src/between.js` | where everything that moves is drawn between two steps of the rules |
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
| `src/chart.js` | the map itself: `Board` paints it for both apps, `Chart` keeps the mark, the way to it |
| `src/view.js`, `panel.js`, `main.js`, `sound.js`, `words.js`, `index.html` | the page: camera, talk, bag and settings panels, hands, sound, words |

`world`, `nav`, `law`, `body`, `sim`, `time`, `forecast`, `between`, `life`, `talk`, `rooms`, `guests`, `goods`, `sights`,
`trains`, `platform`, `bag`, `speech` and `yard` never import three.js, so the checks run them without a
browser. The page's frame has no origin (`sandbox="allow-scripts"`), so tiles are classic scripts, not `fetch`.

**A line with another's length.** In 19 of 1,410 starts of node on 01.01.2027 the bus lines came up with `len` equal to the length of a different line,
all their points being right: from one line to fifteen of the 74, another set each time. A bus then turns round in the middle of its way
or drives on past its end, and the rest of the city plays another game: that is how a check with a fixed seed was once red and never again.
It is the compiler of V8 (node 24.18) and not the code: with `--no-maglev`, `--no-turbofan` or `--no-concurrent-recompilation` it did not
happen in 260 starts each. Written after the braces instead of inside them (`joinRoads` in `src/world.js`) the length was right in all of 1,600.
Whether Chrome does it too was not measured. `tools/load.mjs` compares every length with the points and stops with «the city came up wrong»
if one differs, so start again when you read that; and when a check is red once, run it alone before you look for the cause in the rules.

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
the look stops it at once and for 0.7 s after. Back turns it round too, so that one sees where one goes: the direction of the steps is
kept from the moment the key goes down and is not counted from the look again until the hands change, or the two would chase each other.

The rules go at 60 steps a second and a screen at its own pace, so a picture falls between two steps. `between.js` keeps where everybody was
a step ago and draws them, and the camera, in between; who was put somewhere else meanwhile is drawn there at once. Before that
a taxi shook at 120 Hz by as much as it drove in a step. `check.mjs "does not tremble"` measures it at 60, 90 and 120 Hz.

Everything that is set stands behind the gear at the top right (N): the hour and the weather, sound, the view from above, the way
back to the road, pause. The game goes on while it is open. What takes one off the street closes it. How fast one drives is shown only to who drives.
A click beside the game lets go of the keys and stops nothing; only a hidden tab pauses. The button with four corners beside
the gear takes the whole screen. It is there only where the browser allows it: an iPhone has no such thing, and inside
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
   Then `node tools/truth.mjs`: it asks Overpass which houses have a height or storeys written on the map. Then
   `node tools/traffic.mjs`: it finds the baked streets again by the places of their ends and writes the law of the
   streets by their numbers, so an old `tiles/traffic.js` beside a new bake forbids the wrong turns.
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
tells. That much is the same for all 91 of them. Lanes, signs and forbidden turns come from another tile (see «The law
of the streets»).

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
`tiles/traffic.js` carries those tags for the other crossings; here each record names the way and what it says, the check holds the record to that,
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

What is not there yet: the other 88 lights know two directions and no phase of their own for a turn; the hours when
Soborna is closed to cars are not modelled.

And inside the three, what bots still find. On 02.01.2027 each crossing was watched for three
hours from 8 in the morning and for three from 16 (`FROM=16 HOURLY=1 ALL=1 node tools/cross.mjs 3 mahi`, and so on).
Nobody ran a red light and no car vanished in any of the runs. The morning at Kalichanska Square was played once more after
the last mending (the bicycle, below); the other five were played just before it.
In the game of 31.12.2026 Kalichanska Square let 417, 196 and 88 cars through in its three hours from 8, and then almost
none: cars with no errand drove into a service road one lane wide from both its ends and stood there nose to nose.

| | cars | trams, buses | walkers | longest wait of a car, of a tram or bus | touches | from a wrong lane | walked on red |
|---|---|---|---|---|---|---|---|
| Mahistratska, from 8 | 1,007 | 502 | 89 | 101 s, 110 s | 3 | 0 | 0 |
| Mahistratska, from 16 | 1,097 | 504 | 126 | 101 s, 110 s | 2 | 1 | 0 |
| Koriatovychiv, from 8 | 1,448 | 503 | 237 | 69 s, 42 s | 3 | 0 | 0 |
| Koriatovychiv, from 16 | 1,551 | 503 | 274 | 71 s, 44 s | 3 | 0 | 1 |
| Kalichanska, from 8 | 1,026 | 917 | 311 | 329 s, 270 s | 12 | 1 | 0 |
| Kalichanska, from 16 | 1,316 | 938 | 431 | 564 s, 771 s | 6 | 0 | 1 |

At Kalichanska a tram stood in the place of a bus twice in the evening, at (-1203,-201), and four trolleybuses in the place of
one another in an earlier form of the morning, within fifty metres of there; the morning run also begins with one such pair. Why
is not known. And somebody waited very long before the lights from the west, for two different reasons.

In the evening, as a replay of that hour showed, the street to the east itself stood for some ten minutes, with trolleybuses and
buses in it and cars that pushed in from the service road: there was no place behind the crossing to drive to. That is a jam, and
it went away.

In the morning, before the rule `lack`, a replay showed places come free, and those who turned from the south take them, in their own green. A car
stood at its line for 16 minutes, through fourteen greens. That is what the rule is for: at the lights of the three
squares the next place behind a crowded crossing is kept for whoever has stood at his line the longest for want of one, after a
minute and a half. In two morning hours with three seeds the first form of this rule cut the longest wait of a car from 978 s to
470 s and that of a bus from 906 s to 486 s, and 1,829 cars came through instead of 1,659. With one of the three seeds fewer did
(589 instead of 666), and the longest wait of a car grew from 229 s to 348 s. Since then the time is kept for each crossing by
itself.

**Two hours were not enough to see what comes in the third.** With that rule the same morning came to a halt at 10:30: 70 cars in
the hour instead of 308, and nobody could say why from the log, because the one everybody waited for was no vehicle. A bicycle
lay on the rails about 210 m east of the square. A tram that set off behind it had given it 1.2 m/s in many soft touches, none
of them hard enough to wake it, so it had a speed and did not move, and the rule that carries a lying bicycle to the side after 25
seconds took it for one that rolls. A trolleybus moved out to get round it and stood nose to nose with the next tram. Three things
came of it: a soft touch leaves no speed (`wake`), nor does getting out of a car (`leaveBe`), and whether a bicycle lies there is
told by its place.

After that the same morning let 285, 333 and 408 cars through, hour by hour, and the longest wait at the crossing was 329 s. With three other
seeds, counted every ten minutes without the watcher, 304, 327 and 415 cars came through in the third hour. Jams still come: in the
worst ten minutes of all four mornings 8 cars came through, and the longest stand seen at the end of any ten minutes was 538 s. Each went away by
itself but the last one, in which ten cars stood when its run ended, the longest for 244 s.

What is known and not mended, each seen in these runs or in those of 29 and 31.12.2026:

- A change of lane that cannot be finished on a very short approach: fifteen metres from the north-west into Mahistratska, twenty
  from the south into Kalichanska Square. Such a car crosses the line over a metre off the middle of its lane.
- Contacts where the two ways out of Koriatovychiv run together again, in the mouth of the slip road 40 m on (306,-241), at the
  mouth of the side street south of Kalichanska Square (-1190,-175) and at that of the service road (-1116,-236): a car looks
  where it steers, and for that second not where its nose points.
- A tram or a trolleybus now and then hits a walker who crosses south of the square (-1175,-199), and walkers step out on red at
  one kerb (358,-210). There is no phase for walkers at the exits of the square.
- A cyclist who stands at the kerb south of the square pulls out in front of a trolleybus that comes from behind: nobody on a
  bicycle looks over the shoulder yet.
- Where rails cross the street south of the square with no light, a car that pulls away within ten metres of them while a tram
  30 m off has only just started stops with a corner in the tram's way (2 of 1,244 hand-placed meetings), and a slow car out of
  the side street there touches the bus on the street in 9 of 114.

Three rules came out of these runs on 01.01.2027, each for something that had been seen before and not explained:

- **Nobody enters a crossing without room behind it, and a bus takes room too** (`roomOut`). Only cars that stood on the
  exit were counted. Buses that turned from the south followed each other into Kalichanska Square while the street to the
  east was full, and stood in the middle of it through the whole green of those from the west: the first car there waited
  25 minutes. Counted now is whoever stands in the lane he comes out in, and whoever is already on his way there.
- **Who is held back to let somebody pass is still waited for; who is held back for want of room is not** (`full`). A stream
  of cars that turned left from the east kept the one opposite at its line, each of them because of the one before it.
- **A tram or a bus that cannot stop before its line any more counts as being in the crossing** (`goes`). A trolleybus that
  turned left was let in because the car opposite was held back just then, and met it when that car was let go.

Eight minutes at noon at Kalichanska play differently with every seed, and in about one of four there is such a contact
(3 of 12 seeds, counted on 01.01.2027). The checks play one seed that passes, so they catch a rule that breaks and not the rate; when a change in the city
turns one of them red, look at what happened first, and then count several seeds before and after.

## The law of the streets

Everywhere outside the three described crossings a driver goes by `src/law.js`. It reads `tiles/traffic.js` (12 KB), which
`tools/traffic.mjs` makes from OpenStreetMap: `restriction` relations, `turn:lanes` and `lanes`, `give_way` and `stop`,
roundabouts and private roads. On 31.12.2026 it found 14 791 of the 14 792 baked streets again. 911 of 931 rules became
1 010 forbidden turns and 15 more that are forbidden only to whoever came over a certain street. 1 002 directions have their
lanes counted, 157 have arrows, and there are 91 signs. Where the map is silent a rule decides, and that is most of the city:

- **Lanes**: as many as fit into the width; one turns left from the left one, right from the right one, straight on from any.
- **Right of way**: signs; else the bigger street; between equals whoever has nobody on his right. Out of a yard one lets everybody pass.
- **The stop line** (`brink`) stands where a car is in nobody else's street. Where wide streets part at a sharp angle that
  is over twenty metres from the middle of the crossing; at a fixed 9.6 m the first car stood across the way out beside it.
- **Where he waits to turn left** (`nook`) is two and a half metres before the middle, and further back where the street of
  those who come towards him goes on at a sharp angle to his own: there they would drive through his bonnet.
- **A driver who only strays** makes up his mind about the streets behind a very short one before he drives into it (`then`), and
  keeps to it. It is not his way: whoever gives him one gives it from behind the streets he is bound to (`bound`, `begin`): the
  turn he has settled on and on to the first street long enough to stand in, since the room there is why he was let into the
  crossing. What anybody has settled on is read in one place (`plan`), and whether there is room for him in one other (`space`).
- **Who has begun to stop** goes on asking until the reason is gone (`stopAt`). Slower, he needs less room to stop, and that is
  no reason to drive on.

A street driven in one direction is a number, and the way is searched over those numbers from the end of one street to the
end of the next, so a forbidden turn is simply not there; where a turn is forbidden only to whoever came by a certain street, the
search remembers the street before (`trail`). For the parts of the city (`zones`, squares of 1.4 km) the ways from everywhere are
worked out once. That is 0.4 s of work, so the page does it two milliseconds a frame (`study` in `main.js`), most of it under the
menu; until it is done drivers choose their turns by chance (`patient`). The checks work a way out when it is asked for.
Three stretches of street have no way on that is allowed (`blind`): nobody drives into them, and whoever is there leaves the car.
Into some fifty others no way leads (`cut`), or they lie inside a described crossing: a goal there is moved to the nearest street
where a way can end. Both the goals and the search read one graph, and a check holds them against each other.
Every driver has somewhere to go: three errands in ten are a door within 300 m of the player, the others lead to a part of the city, in the
morning rather to where the work is, in the evening rather to where people live. The hours and the shares are our guess.

**Nobody vanishes.** A car leaves the game when it is parked, or 380 m from the player. How long it has stood is no reason any
more, so what used to be hidden by deleting has to be solved by driving:

- One does not drive into a crossing one cannot leave (`exit`), and on green one still lets those pass who clear it (`waits`).
- A crossing in which everybody stands in the way of the next one is emptied, one car after another (`untie`), while the
  others wait at their lines. Without it 31 to 39 cars stood over five minutes at the busiest crossing in a quarter of an hour.
  Who has no room to leave, or had his turn and could not, stands in the way of the others, and nobody is sent into him. In the
  end one creeps past those who stand across his way (`creeps`), but never through one who stands straight before him. Without
  the first two cars ended up inside each other, each waited for the other, and the queue behind them only grew. Nor is
  the turn given to one who has somebody straight before him: he would wait for that one and that one for him.
- The lane into a street is chosen for the turn behind that street (`offIn`), and chosen anew when that turn becomes
  another one: kept as it was, it took a taxi with a new address 1.6 km round. Over the line it is settled: he was let in
  for the room in that lane. So near a corner that there is no other lane to be had, a new way may only begin with a turn
  this lane leads to (`begin`, `head.fits` of `course`), or the map shows a way the taxi then does not drive. That holds
  for where he is only: the same way may bring him back into that street, in another lane, and then every turn is open.
  At a described crossing it is the lane he stands in 25 m before the line (`stands`), for the search and for `pick` alike.
  Who is put on a street, from the kerb or after a bump, is in the lane he stands in (`laneBeside`), not in the one he likes.
- Whoever has locked a tram, or stands nose to nose with somebody, moves aside with the driver at the wheel (`makeWay`) and
  comes back when there is room (`resume`). When all of a ring stand, one of them drives through by a hand's breadth (`ring_`).
- Into a road one lane wide they go by turns from both its ends (`whose`): 438 km of the map are 3.6 m wide and open both ways.
- Who goes round somebody who stands (`around`: after an accident, or the player on foot) looks twelve seconds ahead for anybody
  who comes towards him (`oncoming`): cars in the street and those about to turn into it, buses also at their stops, the
  car the player drives. With less than eleven seconds cars met. A forecast can be wrong, so it only makes such meetings rare:
  one check switches it off on purpose and asks that in some 400 meetings nobody stays stuck.
- Whoever moves aside tries the way first and then drives it, and both read one function (`slipAt`). When the tried way and the
  driven one were two, a driver chose the same place for ever and never got there. The way there is tried against walls too, and not only the
  place at its end (`walled`).
- Who is too near to get round backs (`reverse`): once with the wheel turned, then straight and farther, and only where his
  tail stays on the roadway and in no wall (`behindHim`). Who stands behind him backs as well, and the one behind that one.
- Waiting for a red light is no standing (`c.q`), but only for who has the light or a bus with the light BEFORE him. Said by one
  behind him, it made a ring of cars none of which ever counted as standing.
- Who parks has to get to the kerb. Half of those who parked used to stop in the lane and get out there.
- After an accident both cars stay where they met for four minutes (`HELD`), and then drive on; others go
  round them or queue. Four minutes stand in for a police that does not exist yet; whoever sends one calls `release(car)`.
  An accident in a crossing keeps the others at their lines, or nobody could get out when it is over. A car thrown into a yard
  drives on from there, and one thrown where no road is stays; a taxi with the player in it is put back on its way.
- A crossing that is being emptied lets in who touches nobody in it and has room behind it (`clearWay`): two such crossings
  80 m apart had held each other.
- A ring of those who wait for each other may run through cars, trams and buses alike, so it is followed through all of them
  (`waitsFor`). In a jam the one who has locked a tram, or had his turn in vain, pulls over as he would anywhere else, and a new
  turn does not cancel what somebody has just begun. In one run from 6 o'clock nobody had moved for twenty-six minutes: a car before
  a tram, the tram before a bus, the bus before the next car. `tools/locks.json` holds six such moments, taken out of real
  runs, and `check.mjs "a ring of cars, trams"` asks that each of them comes apart.
- Who stands in a crossing that is being emptied and could not leave it even with the turn is not waited for by whoever has a
  free way (`stuck` in `waits`). Two crossings 18 m apart held each other for twenty minutes: the one who could drive off gave
  way to one inside, who stood behind a third, who waited for the queue behind the first. Whoever is let past like that is
  let through: for eight seconds nobody in there gets the turn (`letby`), or one who could suddenly leave drove into him.
- Whoever is kept out of a crossing that is being emptied knows for whom he waits: for the one whose turn it is, and after
  twenty seconds without anybody's turn for the one who stands in his way (`bars`). A ring is followed through that one too (`RING` = 40 members). In the game of 31.12.2026 two crossings 18 m apart east of Kalichanska locked at 17:09
  and were still locked at 18:00: 74 cars passed the square in that hour and not some 320. The ring went through both, the driver at
  the line said only that the crossing was shut, and there the trail broke off. And a ring of twenty-one was not seen as
  one, because the search stopped at nine.
- Who stands at a driver's tail is not before him, and a place beside the lane is chosen only if its first centimetres can
  be driven too: he begins to turn while he has barely moved, and a corner may press into the bus that touches him. One such pair, a car pulled half aside
  and the bus behind it, held a whole street for ten minutes.
- Who has nowhere to pull over to backs two metres and a half, with the queue behind him, and stands twelve seconds to let the
  other go (`backOut`). Before his stop line again he looks at the light again (`sees`),
  whether he backed there or came back from where he had pulled over: as long as he still counted as one in the crossing, he
  went on red. Where that line is, is read in one place (`stand_`): a described crossing has its own.
- Nobody pulls over across the middle of a wide street, nor right beside the player. Nobody goes round an accident on the
  other half of the street without a gap behind it to come back into (`landing`). Two who did either stood nose to nose with a
  tram on the far side, and the crossing behind them stood for a quarter of an hour.
- A bus that took a crossing without lights and cannot go on is not waited for by one whose own way is free.
- A bus held before a taken crossing goes when its time is up, also where its line is over twelve metres from the middle. It
  used to be let go for one step, move by less than a millimetre, and begin its wait anew, for ever.

The jams are real ones: in the rush hour a crossing fills up and empties again by itself. So that it does not wait for chance,
`check.mjs "in the morning rush"` makes one with an accident and watches it dissolve. `tools/town.mjs` watches from outside, as `cross.mjs` does: it asks neither the law
nor the drivers, only where every car is, what the light shows and what the tile forbids.

What is not there: streets far from the player are empty. A jam you drive up to begins to grow when you are 380 m from it,
so the city has no memory of its own traffic yet. That is the next step (streets as queues, with room and a time to pass).

**What a day of bots says.** On 02.01.2027 `tools/town.mjs` watched two busy crossings round the clock (places 0 and 7,
twelve blocks of two hours each) and six others in the rush hours (eight such blocks), 64 hours of the game in all.
70,069 times a car drove through a light, 455,796 times from one street into the next: **no red light, no forbidden
turn, nobody against a one-way street, and no car that vanished.** 50 times five or more cars stood for over a minute,
never between midnight and six, and 24 of those times between 7 and 9 and between 17 and 18 o'clock; 27 of the jams
began within five minutes of an accident (there were 52), the others out of traffic alone. The largest held 35 cars. Every
one of them was gone before its block ended. The longest anybody stood was 6 min 56 s. Without the last ways out
above (`waitsFor`, `backOut`, `landing`) 63 cars stood over five minutes at place 0 between 6 and 8 o'clock, and the jam
was still there when the run ended. The outlines of two cars touched 1,562 times; that is not mended.

## Where people cross a street

`footway` in `nav.js` gives every step over a street a price in metres: 10 on a zebra, 90 at a corner, 220 in the middle of a quiet street and 700
in the middle of a big one. So one goes some eighty metres round for a zebra, else to the corner, and never runs across Soborna between two. In 36 minutes of
six places people crossed between corners 79 times instead of 481, and on a zebra 205 times instead of 16; the cars stood no longer than before.
`check.mjs "people go over a street"` counts it.

The map cuts a street into pieces where nothing crosses it, so a zebra past such a cut counts too (`onward`). Where streets part at a sharp angle the mouth of
one lies inside the other: a step over it is taken only where both its ends are on one side of the street one walks along (`clear`), else people turn on their heel there.
It still happens 131 times in 3,983 ways. And a pavement may cut the corner of a house, as it did before: 744 of 2,500 ways touch one.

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

Within 56 m of the eye (24 m on a phone) a tree is whole, beyond 72 m (40 m) it is a picture, and between them it is both: each takes the pixels
the other leaves, and their shadows do the same. Where more than MAX of a kind stand that near, both distances shrink, no faster than one walks. Until 1.1.2027 a tree
changed at once, several at a time every nine metres. `tools/trees.mjs` walks up to them a metre at a time with the eye still: the worst metre changed 1.3 % of the picture in
winter and 2.1 % in July, now 0.1 % and 0.2 %; on a phone, where one tree fills up to a third of the picture, 5.4 % and 9 %, now 0.8 % and 1.6 %.
It also fails when whole trees are lighter or darker than their pictures. Two things of the pictures follow the whole trees and not nature:
a bare one throws the shadow of its branches only (whole twigs throw hardly any), and snow lies on the spruces.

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

**A house begins at its street** (`src/level.js`). The bake has every house on the lowest ground under its walls, and on a slope the pavement before
its shop windows lies higher: until 2.1.2027 a third of the boards hung half a metre too low or more, some under the ground. Now a wall on a street counts its storeys from the
pavement before it, in pieces where the street climbs more than 0.7 m along it; the base below is plain. A house described by hand goes up as a whole (`lift`), roof and
room with it. The roof of any other house stays where the map has it, except over a low kiosk with a board, which stays as high above its pavement as it is (`stand`). The file of the distant city knows neither street walls nor boards, so `FAR` in `level.js` holds the 26 houses that would change their height as one comes near; after a new bake `FAR=1 node tools/check.mjs "from afar"` prints the lines. `check.mjs` measures every board, awning and street wall against the ground before it.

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

## Toys: a ball, pigeons, snow and a bench

Things to do with no points and no end. `toys.js` holds them all: `gather` brings near what stands around the player, `near` offers a thing
one stands at, `idle` what the button does when there is nothing at hand (a snowball, crumbs, a stone). They have dice of their own
(`toys.rand`), so that a snowball does not change the traffic the checks replay.

- **A ball** lies on each sports ground of the map that is level, free and at least 11 m wide (`pitchesOf` in `world.js`). The ground is real, the goals are ours.
- **Pigeons** live on the paved squares by day (`flocksOf`) and sleep at night. Bread in the hand brings them, running drives them up.
- **Snowballs** and **sleds** are there only while snow lies: `white` in `snow.js` is the same number the picture has. Nobody typed in the hills:
  `node tools/hills.mjs` finds them, and it has to run again after the heights, houses or streets were baked anew.
- **On a bench** the clock runs 720 times faster while the button is held. `game.later` keeps how far it ran; «now» in the panel of the hour
  sets it back. The map knows where a bench stands and not where it looks: `outlook` turns it to the path, as a guess.

`ONLY=ball,kick,goal,birds,crumbs,flock,bench` of `tools/look.mjs` shows them in summer, `DAY=winter ONLY=sled,sledplay,scoop,mark,laugh` in the snow.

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

The phone peeks out of the lower right corner with the hour and the weather on it; T or a touch takes it out. It has three apps, a taxi, a map
(M opens it at once) and the weather, and the city lives on around it. They are made to look and work like the ones people really use, so one points at things and does not read lists: a sight is
chosen by its picture, any other place by the pin one carries over the map, by a search, or by a touch on the map. The apps carry no logo and no picture
of a real company; the word «Уклон» is all that was taken.

The weather app begins with the weather of the game, always. What comes after it is the forecast of Open-Meteo, asked for together with the weather of
now; when the hour or the sky was chosen by hand, or nothing was heard, `forecast.js` makes the hours and days from what the game has and from what the
month is usually like, and the app says so. It only shows: one chooses in the settings. From above the phone has no taxi and no map.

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

The mirror on the water is made in `post.js`. A wave smaller than a pixel is not drawn but blurs the mirror, and the ray of a reflection is not scattered there: both made single dots
of the far water. A ray that leaves the picture sideways goes on along its edge, or both edges show bare sky. A boat under way rises about its stern (`trim` in `sim.js`), so the river never stands over its boards.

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
