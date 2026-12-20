var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Shots of the fresh machine directions (tools/machine-mocks/fresh.js) in Grown pins at 390x700 and 360x600, plus a grab at 390.
// usage: PUPPETEER_CORE=<folder> node tools/machine-mocks/fresh-shots.js <outDir> [look,look]
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const out = process.argv[2], root = path.resolve(__dirname, '../..');
const src = fs.readFileSync(path.join(__dirname, 'mocks.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'fresh.js'), 'utf8');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  for (const look of (process.argv[3] || 'neon,penny,trophy').split(',')) for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', look, e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1&looks=sunset'); await new Promise(r => setTimeout(r, 900));
    const miss = await p.evaluate((src, look) => {
      eval(src); const F = FRESH[look]; let s = clawDraw.toString(); const miss = [];
      for (const [a, c] of F.swaps) { if (!s.includes(`'${a}'`)) miss.push(a); s = s.split(`'${a}'`).join(`'${c}'`); }
      (0, eval)(s); const inner = clawDraw;
      window.clawDraw = clawDraw = function () { inner(); const cv = document.getElementById('clawCase'); if (!CL || cv.hidden) return; const q = cv.getContext('2d'), K = cv.width / 264;
        q.save(); q.setTransform(1, 0, 0, 1, 0, 0); F.over(q, K, MOCKS.kit(q, K), CL.t, !!(run.claw && run.claw.took)); q.restore(); };
      run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }, { kind: 'pin', t: 'glass', lv: 2 }, { kind: 'pin', t: 'bomb', lv: 1 }], shook: false, took: null, placed: false, done: false };
      showClaw(); return miss;
    }, src, look); if (miss.length) console.log(look, 'colours not found:', miss.join(' '));
    await new Promise(r => setTimeout(r, 1300));
    const r = await p.evaluate(() => { const c = document.getElementById('clawCase').getBoundingClientRect(); return { x: c.left, y: c.top, width: c.width, height: c.height }; });
    await p.screenshot({ path: `${out}/${look}-${w}-screen.png` }); await p.screenshot({ path: `${out}/${look}-${w}-case.png`, clip: r });
    if (w === 390) { await p.mouse.click(r.x + r.width * .52, r.y + r.height * .55); await new Promise(r => setTimeout(r, 400)); await p.click('#clawGo'); await new Promise(r => setTimeout(r, 2600)); await p.screenshot({ path: `${out}/${look}-390-grab.png`, clip: r }); }
    await p.close();
  }
  await b.close(); console.log('wrote', out);
})();
