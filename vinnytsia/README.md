# Vinnytsia, an open city

Source of the lab [/ua/lab/vinnytsia/](https://yaroslavyermilov.io/ua/lab/vinnytsia/): a 3D game in the browser
in which 9.2 × 4 km of Vinnytsia are built by code from open map data. There is no goal: walk, take any parked
car or a bicycle, drive the Zurich tram, a trolleybus or a bus along its real line, steer a boat, stop people and
talk to them. The hour and the weather are those of
the real city at this moment. Streets, houses, trees and sounds are computed here; the surfaces (asphalt,
plaster, brick) are CC0 photographs, people and vehicles are free models, thinned and repainted (`models/NOTICE.md`).
Photos on Wikimedia Commons were only looked at.

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci
tools/check.sh                             # the rules, with bots, in four processes: half a minute. ALL=1 prints the numbers
node tools/check.mjs "tram"                # only the checks with this in their name
node tools/pack.mjs                        # src/ -> apps/web/public/lab/vinnytsia/{game.js,index.html}
G=../apps/web/public/lab/vinnytsia
node tools/shot.mjs $G OUT tools/play.mjs 1280x720                          # the real page, real keys
TOUCH=1 DPR=2 node tools/shot.mjs $G OUT tools/play.mjs 390x700 "lang=en&touch"
URL=http://localhost:4321/ua/lab/vinnytsia/ node tools/shot.mjs $G OUT tools/play.mjs 1280x800   # inside the site
ONLY=0,5 node tools/shot.mjs $G OUT tools/fronts.mjs 960x640 step          # the houses of Soborna street described by hand
DAY=rain+snow ONLY=soborna,drive node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step          # pictures by weather and place
TOUCH=1 node tools/shot.mjs $G OUT tools/sizes.mjs 390x700 lang=ua          # every button at 186 window sizes; also without TOUCH
node tools/shot.mjs $G OUT tools/speed.mjs 1920x1080 step                   # ms a frame; run it alone
node tools/shot.mjs $G OUT tools/memory.mjs 640x360 step                   # three rounds of the city; memory must stay level
```

`?at=2026-07-01T18:00Z` after the page address moves the calendar, to see another season.

## How it is put together

| file | what it owns |
|---|---|
| `zone.json`, `bake.py`, `textures.py` | which part of the city; open data → `tiles/`; photographs → `tex.js` |
| `src/world.js`, `nav.js` | heights, walls, streets, squares in memory; ways for wheels and for feet |
| `src/body.js` | anything that can be hit: weight, blows, friction, dents |
| `src/sim.js` | the rules at a fixed 1/60 s: walking, driving, cycling, trams, trolleybuses, buses, boat, traffic, people |
| `src/time.js`, `life.js`, `talk.js`, `places.js` | clock, sun, moon, weather; who lives where and why they are out; what they answer; ten sights |
| `src/city.js` | brings squares in and out around the player, a few milliseconds a frame |
| `src/kit.js`, `tex.js`, `sky.js`, `post.js` | materials that get wet, snowed on and lit by lamps; surfaces; sky and light; mirrors, corners, glow, tone |
| `src/ground.js`, `build.js`, `trees.js`, `things.js`, `marks.js` | ground and paint, houses, trees by season, street furniture, landmarks and bridges |
| `src/soborna.js`, `front.js` | what the houses of Soborna street look like, one line for each; the builder that turns such a line into a front |
| `src/models.js`, `skin.js`, `people.js`, `cars.js`, `bikes.js`, `trams.js` | reading the packed models; bodies from distance fields (umbrellas, the dog); people and their clothes by weather; vehicles |
| `models/*.py` | free models → `cars.js` and `people.js` of the page (Blender, then `pack.py`) |
| `src/view.js`, `chart.js`, `panel.js`, `main.js`, `sound.js`, `words.js`, `index.html` | the page: camera, map, talk and weather panels, hands, sound, words |

`world`, `nav`, `body`, `sim`, `time`, `life` and `talk` never import three.js, so the checks run them without a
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

What stays out on purpose: military, energy and government sites are neither named nor marked.

## Giving a house its real face

A house of Soborna street is one line in `src/soborna.js`: its OpenStreetMap way, colours, heights of the floors, and a
row of letters for each floor (`w` window, `p` pair, `s` shop, `D` door, `b` iron balcony after a letter, and so on).
`front.js` builds walls, windows, balconies, columns, gables and turrets from it. Look at public photographs of the
address, write the line, look at it with `tools/fronts.mjs`. `check.mjs "described by hand"` tells when a number, a side
or a letter is wrong. The rest of the city gets its fronts from the shader in `build.js`.

## Data and licences

| what | from | licence |
|---|---|---|
| streets, houses, river, rails, names | OpenStreetMap contributors | ODbL 1.0; the files in `tiles/` are a derived database under the same licence |
| building heights | GlobalBuildingAtlas (TU Munich) | CC BY-NC 4.0: **non-commercial use only** |
| trees | Meta and World Resources Institute, canopy height | CC BY 4.0 |
| relief | Copernicus GLO-30, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA | free, with this notice |
| weather now | Open-Meteo.com, asked by the visitor's browser every 15 minutes | CC BY 4.0, free for non-commercial use |
| surfaces | Poly Haven | CC0 |
| people | Microsoft Rocketbox | MIT, text in `models/NOTICE.md` |
| cars and buses | Comrade1280, Daniel Zhabotinsky, Vanya Dzhus, PolyLabs on Sketchfab; links in `models/NOTICE.md` | CC BY 4.0 |
| renderer | three.js | MIT |
