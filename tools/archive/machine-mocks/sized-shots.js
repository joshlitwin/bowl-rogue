var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// A sized machine (tools/machine-mocks/sized.js) with its PixelLab shell, put together on the game's own working claw machine.
// usage: PUPPETEER_CORE=<folder> node tools/machine-mocks/sized-shots.js <look> <part.png> <outPrefix>
// The part (132x152, one pixel = 2 grid units) has holes where the game draws: the glass, the control ledge, the tray's mouth.
// clawDraw is the game's, with the look's colour swaps and the name tags taken out; the claw, prizes, controls and timing are its own.
// Writes <outPrefix>-<390|360>-case.png and -screen.png, and <outPrefix>-390-grab.png (the middle prize picked, Grab pressed).
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const [look, part, out] = process.argv.slice(2), root = path.resolve(__dirname, '../..');
const src = ['mocks.js', 'sized.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
const data = 'data:image/png;base64,' + fs.readFileSync(part).toString('base64');
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1&looks=sunset'); await new Promise(r => setTimeout(r, 900));
    const miss = await p.evaluate(async (src, look, data) => {
      eval(src); const im = new Image(); await new Promise(r => { im.onload = r; im.src = data; });
      const F = SIZED[look]; let s = clawDraw.toString(); const miss = [];
      for (const [a, c] of F.swaps) { if (!s.includes(`'${a}'`)) miss.push(a); s = s.split(`'${a}'`).join(`'${c}'`); }
      if (!s.includes(SIZED.NOTAGS[0])) miss.push('tags'); s = s.split(SIZED.NOTAGS[0]).join(SIZED.NOTAGS[1]);
      (0, eval)(s); const inner = clawDraw;
      window.clawDraw = clawDraw = function () { inner(); const cv = document.getElementById('clawCase'); if (!CL || cv.hidden) return; const q = cv.getContext('2d'), K = cv.width / 264;
        q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.imageSmoothingEnabled = false;
        // keep only what the game must draw (the glass, the ledge, the tray's mouth: the part's holes, in grid units), clear the rest, then the shell
        const keep = [[18, 44, 200, 162], [10, 208, 212, 22], [20, 236, 82, 50]].map(([x, y, w, h]) => { const r = [Math.round(x * K), Math.round(y * K), Math.round(w * K), Math.round(h * K)]; return [r, q.getImageData(...r)]; });
        q.clearRect(0, 0, cv.width, cv.height); keep.forEach(([r, d]) => q.putImageData(d, r[0], r[1]));
        q.drawImage(im, 0, 0, Math.round(264 * K), Math.round(304 * K)); q.restore(); };
      run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }, { kind: 'pin', t: 'glass', lv: 2 }, { kind: 'pin', t: 'bomb', lv: 1 }], shook: false, took: null, placed: false, done: false };
      showClaw(); return miss;
    }, src, look, data); if (miss.length) console.log(look, 'not found:', miss.join(' '));
    await new Promise(r => setTimeout(r, 1300));
    const r = await p.evaluate(() => { const c = document.getElementById('clawCase').getBoundingClientRect(); return { x: c.left, y: c.top, width: c.width, height: c.height }; });
    await p.screenshot({ path: `${out}-${w}-screen.png` }); await p.screenshot({ path: `${out}-${w}-case.png`, clip: r });
    if (w === 390) { await p.mouse.click(r.x + r.width * .52, r.y + r.height * .55); await new Promise(r => setTimeout(r, 400)); await p.click('#clawGo'); await new Promise(r => setTimeout(r, 2600)); await p.screenshot({ path: `${out}-390-grab.png`, clip: r }); }
    await p.close();
  }
  await b.close(); console.log('wrote', out);
})();
