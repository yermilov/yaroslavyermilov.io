// node tools/shot.mjs OUT tools/pictures.mjs WxH q=full     the first view without buttons, for the poster and the cover: see README.md
export default async ({ run, shot, begin, sleep }) => { await begin(); await run(`document.querySelector('nav').style.display = 'none'`); await sleep(800); await shot('picture'); };
