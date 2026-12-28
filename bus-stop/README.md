# Bus stop after rain

Source of the live scene in the lab [/ua/lab/bus-stop/](https://yaroslavyermilov.io/ua/lab/bus-stop/): a village
bus stop with a mosaic, built by code in the browser with three.js. No models and no photographs. The place is
invented; its brief, in metres, is `SCENE.md`.

Opus 5.6 built the same brief three times: from the text alone, with one reference picture and with three. This is the
third build, made lighter. The page shows pictures of all three as they were judged
(`apps/web/public/lab/bus-stop/compare/`); they come from the original builds and cannot be redrawn from here.

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci
node tools/pack.mjs                                       # src/ + index.html -> apps/web/public/lab/bus-stop/
node tools/shot.mjs OUT tools/walk.mjs 1216x684 q=desk    # the real page: drag, wheel, keys, buttons, a lost graphics card; exits 1 on a failure
TOUCH=1 DPR=2 node tools/shot.mjs OUT tools/walk.mjs 358x450 "q=phone&lang=en"
node tools/shot.mjs OUT tools/broken.mjs 800x500 q=desk    # cards that fail at the start and later: each must leave the photo and a way on, never a black picture
node tools/shot.mjs OUT tools/memory.mjs 1280x720 q=desk   # megabytes on the graphics card, at the start and after a move
node tools/shot.mjs OUT tools/look.mjs 1536x1024 q=full   # the four pictures of the brief, ms a frame, triangles by kind; run it alone
DPR=1.25 node tools/shot.mjs OUT tools/pictures.mjs 1280x720 q=full   # poster-wide; 400x500 DPR=2 is poster-tall, 480x600 DPR=2 the cover
URL=http://localhost:4321/ua/lab/bus-stop/ node tools/shot.mjs OUT tools/walk.mjs 1280x900    # inside the site
```

`?q=full|desk|phone` forces a level. Without it a touch screen or a machine with little memory gets `phone`, everything
else `desk`; `full` is the scene as it was judged.

| file | what it owns |
|---|---|
| `index.html` | the page: poster, start button, progress, views, keys, words in two languages, what is shown when the card gives up |
| `src/main.js` | builds the scene in eight parts with a pause after each, draws only when something changes, limits of the camera |
| `src/quality.js` | the three levels: sizes of textures and shadows, how far each kind of plant keeps its detail |
| `src/sky.js`, `gi.js`, `shadows.js`, `post.js` | clouds and sun; light that bounces inside the shelter; shadows; tone, glow, grain |
| `src/shelter.js`, `mosaic.js`, `props.js` | concrete, the wall of tiles, bench, bicycle, urn, poles |
| `src/ground.js`, `plants.js` | road, puddle and stones; sunflowers, grass, trees and which of their versions is drawn at what distance |
| `src/common.js` | geometry builder, noise, the shared material |
