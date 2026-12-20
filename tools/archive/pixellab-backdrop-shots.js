var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Today's backdrop and each PixelLab take, in the game's own lane at phone size (labs/grown-pins at 390x700).
// usage: node tools/pixellab-backdrop-shots.js <set> [outDir]
//   reads assets/pixellab/<set>/set.json: items:[{k,look,stage,takes:{t:{art}}}] (art: the 180x40 frame, repo-relative); writes <outDir>/<k>-today.png and <k>-<t>.png
//   into assets/pixellab/<set>/inplace/: <k>-<t>-wall.png (the back wall, 180x68 native), -screen.png (390x700 at 2x), -lane.png (the lane's top at 2x)
// A take replaces the glass (rows 11-47) of today's wall; everything the wall draws from its window frame on
// (posts, sill, lamps, score boards, pit mouth) is replayed on top, so only the view through the window changes.
// An item with region "wall" (a look with no window: The Rec Room, The Machine Room, The Computer, The Eclipse) is a 180x52
// take that replaces rows 0-51, the whole wall above the pit mouth; only the pit mouth is replayed.
// The take's moving parts are off (today's are drawn for today's skyline); today's own stay on.
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const set = process.argv[2], root = path.resolve(__dirname, '..'), dir = path.join(root, 'assets/pixellab', set);
const ROWS = 96;
const S = JSON.parse(fs.readFileSync(path.join(dir, 'set.json'), 'utf8')), out = process.argv[3] || path.join(dir, 'inplace'), wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'], executablePath: exe, headless: true }); const errs = [];
  for (const it of S.items) for (const t of ['today', ...Object.keys(it.takes)]) {
    if (t !== 'today' && !fs.existsSync(path.join(root, it.takes[t].art))) { console.log('no art yet:', it.k, t); continue; }
    const p = await b.newPage(); p.on('pageerror', e => errs.push(it.k + ' ' + e.message));
    await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 2 });
    await p.goto('file://' + root + `/labs/archive/grown-pins/index.html?new=1&stage=${it.stage}&looks=${it.look}`); await wait(900);
    const img = t === 'today' ? null : 'data:image/png;base64,' + fs.readFileSync(path.join(root, it.takes[t].art)).toString('base64');
    const crop = await p.evaluate(async (id, img, top, wall) => {
      const lk = LOOKS.byId[id];
      if (img) {
        const im = new Image(); im.src = img; await im.decode(); const orig = lk.wall;
        lk.wall = (k, s) => {
          const rec = [], c = document.createElement('canvas'); c.width = 180; c.height = 68; const q = c.getContext('2d'); let on = false;
          const fr = q.fillRect.bind(q); q.fillRect = (x, y, w, h) => { if (!on && x === 0 && w === 180 && (wall ? y === 52 : y === 10 && h <= 2)) on = true; if (on) rec.push([q.fillStyle, q.globalAlpha, x, y, w, h]); fr(x, y, w, h); };
          orig(q, s); orig(k, s); k.imageSmoothingEnabled = false; if (wall) k.drawImage(im, 0, 0, 180, 52, 0, 0, 180, 52); else k.drawImage(im, 0, top, 180, 37, 0, 11, 180, 37);
          for (const [f, a, x, y, w, h] of rec) { k.globalAlpha = a; k.fillStyle = f; k.fillRect(x, y, w, h); } k.globalAlpha = 1; };
        lk.live = null;
      }
      for (const kk in THEME) { const o = THEME[kk]; if (o && o.bg) for (const key in o.bg) if (key.startsWith('bd')) delete o.bg[key]; }
      await new Promise(r => setTimeout(r, 400));
      const c = document.createElement('canvas'); c.width = 180; c.height = 68; lk.wall(c.getContext('2d'), 0); return c.toDataURL();
    }, it.look, img, (it.takes[t] || {}).top ?? 3, it.region === 'wall');
    fs.writeFileSync(path.join(out, `${it.k}-${t}-wall.png`), Buffer.from(crop.split(',')[1], 'base64'));
    await p.screenshot({ path: path.join(out, `${it.k}-${t}-screen.png`) });
    // the lane's top, rows 0-${ROWS} of 300 (window, sill, pit mouth, the back of the rack), as the phone shows it
    const r = await p.evaluate(() => { const b = document.getElementById('lane').getBoundingClientRect(); return { x: b.left, y: b.top, width: b.width, height: b.height }; });
    await p.screenshot({ path: path.join(out, `${it.k}-${t}-lane.png`), clip: { x: r.x, y: r.y, width: r.width, height: r.height * ROWS / 300 } }); await p.close();
  }
  await b.close(); if (errs.length) console.log('page errors:', errs.slice(0, 5)); console.log('wrote', out);
})();
