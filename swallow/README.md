# Прилетіла ластівочка / The Little Swallow

Source of the game in the lab [/ua/lab/swallow/](https://yaroslavyermilov.io/ua/lab/swallow/). It is made from the
bus stop after rain (`../bus-stop/`, the place in metres is `../bus-stop/SCENE.md`), with three.js and no models,
photographs or recorded sounds. A swallow has 100 seconds before the sun sets: catch midges, carry them to four chicks
under the folded roof. Open wings are slow and turn sharply, folded wings are fast and turn wide and tire the bird; the
fuller the beak one brings home, the bigger the bonus; concrete, stems and cars spill half of it. Every midge plays the
next note of Shchedryk (Leontovych, public domain).

Not a workspace package: `npm ci` in this folder, never `pnpm`.

```bash
npm ci                                  # three, esbuild
node tools/pack.mjs                     # src/ + index.html -> apps/web/public/lab/swallow/index.html, one file for a sandboxed frame
node tools/check.mjs                    # 23 rules, without a picture
node tools/broken.mjs --named --limit 60   # breaks each rule on purpose; the check that guards it must turn red
node tools/shot.mjs OUT tools/play.mjs 1280x720                                   # the packed page with real keys, from the menu to «once more»
TOUCH=1 DPR=2 node tools/shot.mjs OUT tools/play.mjs 528x240 lang=en              # with fingers
URL=http://localhost:4321/ua/lab/swallow/ node tools/shot.mjs OUT tools/play.mjs 1440x900            # inside the built site
URL=http://localhost:4321/ua/lab/swallow/ TOUCH=1 node tools/shot.mjs OUT tools/guest.mjs 390x760    # swipes that scroll the site, pauses, keyboard, reduced motion
TOUCH=1 node tools/shot.mjs OUT tools/sizes.mjs 800x600 lang=en                   # every button at twenty window sizes
node tools/shot.mjs OUT tools/camera.mjs 640x360 "step&q=phone"                   # the eye through four evenings
ONLY="bird,no WebGL" node tools/shot.mjs OUT tools/cards.mjs 800x500 q=desk       # graphics cards that fail
AT="8 40 95" node tools/shot.mjs OUT tools/look.mjs 1280x720 step                 # pictures by the second, flown by the bot
AT="8 40" node tools/shot.mjs OUT tools/speed.mjs 1920x1080 "step&q=desk"         # milliseconds; run it alone
node tools/shot.mjs OUT tools/memory.mjs 1280x720 q=desk                          # megabytes on the graphics card
node tools/shot.mjs OUT tools/listen.mjs 640x360 q=phone                          # records the sound
```

`shot.mjs` opens the PACKED page, so pack after every change. `?q=full|desk|phone` forces a level.

| file | what it owns |
|---|---|
| `src/world.js` | what is solid, the ground, the trails of midges: shared by the rules, the camera and the checks |
| `src/game.js` | the rules at 1/120 s, cars, the bot; never imports the picture |
| `src/show.js` | rules → what is seen: birds, midges, chicks, cars, dusk, camera |
| `src/bird.js`, `cars.js` | the swallow, the chicks, the nest; a car and the last bus |
| `src/stage.js` | builds the scene in steps, draws it, keeps the pace, the mirror in the puddle |
| `src/main.js`, `index.html` | keys, mouse, fingers, words, pause, end; `window.SWALLOW` for the tests |
| `src/sound.js` | everything heard |
| the rest of `src/` | the bus stop itself: sky, light, concrete, mosaic, ground, plants. Copies of `../bus-stop/src/`, several of them changed for the flight (`diff -r` shows where): a fix to the place belongs in both |
