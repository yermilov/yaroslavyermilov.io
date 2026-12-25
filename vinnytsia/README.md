# Vinnytsia, an open city

Source of the lab [/ua/lab/vinnytsia/](https://yaroslavyermilov.io/ua/lab/vinnytsia/): a 3D game in the browser
in which the centre of Vinnytsia is built by code from open map data. Walk, take any parked car, drive the
Zurich tram, steer a boat, find ten places. No photo, model or sound file: every shape, texture and sound is
computed here. Photos on Wikimedia Commons were only looked at.

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci
node tools/check.mjs                       # the rules, with bots: 25 checks, a quarter of a minute
node tools/pack.mjs                        # src/ -> apps/web/public/lab/vinnytsia/{game.js,index.html}
G=../apps/web/public/lab/vinnytsia
node tools/shot.mjs $G OUT tools/play.mjs 1280x720                          # the real page, real keys
TOUCH=1 DPR=2 node tools/shot.mjs $G OUT tools/play.mjs 390x700 "lang=en&touch"
URL=http://localhost:4321/ua/lab/vinnytsia/ node tools/shot.mjs $G OUT tools/play.mjs 1280x800   # inside the site
node tools/shot.mjs $G OUT tools/look.mjs 1280x720 step                     # pictures; ONLY=tower,boat  NIGHT=1
TOUCH=1 node tools/shot.mjs $G OUT tools/sizes.mjs 390x700 lang=ua          # every button at 186 window sizes; also without TOUCH
node tools/shot.mjs $G OUT tools/speed.mjs 1920x1080 step                   # ms a frame; run it alone
```

## How it is put together

| file | what it owns |
|---|---|
| `zone.json`, `bake.py` | which part of the city, and open data → `tiles/` |
| `src/world.js` | heights, walls, streets, tiles in memory |
| `src/sim.js` | the rules at a fixed 1/60 s: walking, car, tram, boat, traffic, people, places, route, bot |
| `src/places.js` | the ten places and their one-line facts |
| `src/ground.js`, `build.js`, `nature.js`, `things.js` | ground, houses, sky, water and trees, street furniture |
| `src/marks.js`, `cars.js` | landmarks, bridges, the fountain; vehicles and people |
| `src/main.js`, `sound.js`, `words.js`, `index.html` | the page: camera, light, map, hands, sound, words |

`world.js` and `sim.js` never import three.js, so the checks run them without a browser. The page's frame has
no origin (`sandbox="allow-scripts"`), so tiles are classic scripts, not `fetch`.

## Making the city bigger

1. In `zone.json` widen `columns` or `rows`. A square is 400 m; column 0, row 0 starts at `origin`.
2. `python3 -m venv VENV && VENV/bin/pip install numpy scipy shapely rasterio`, then
   `VENV/bin/python bake.py --cache CACHE`. The first run downloads the data, the next ones take half a minute.
3. `node tools/check.mjs`: every place must be reachable, nothing may stand on a street.
   Trams need two track lines that meet at both ends. Without such a pair the city has no trams, and
   `check.mjs` fails.
4. Give a new landmark its OpenStreetMap way id in `landmarks` (`zone.json`), a function in `src/marks.js` and a
   row in `src/places.js`. Until then it stands as an ordinary house of the right size.
5. `node tools/pack.mjs`, then play it with `tools/play.mjs`.

All squares are loaded at the start (2.2 MB). Past roughly sixty squares, load and drop them around the
player: `addSquare` and `dropSquare` in `world.js` are already made for that.

What stays out on purpose: military, energy and government sites are neither named nor marked.

## Data and licences

| what | from | licence |
|---|---|---|
| streets, houses, river, rails, names | OpenStreetMap contributors | ODbL 1.0; the files in `tiles/` are a derived database under the same licence |
| building heights | GlobalBuildingAtlas (TU Munich) | CC BY-NC 4.0: **non-commercial use only** |
| trees | Meta and World Resources Institute, canopy height | CC BY 4.0 |
| relief | Copernicus GLO-30, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA | free, with this notice |
| renderer | three.js | MIT |
