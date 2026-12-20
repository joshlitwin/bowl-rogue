var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Today's prize counter and the three machine mocks, in the game (labs/grown-pins) at 390x700 and 360x600.
// usage: PUPPETEER_CORE=<folder with puppeteer-core> node tools/machine-mocks/shots.js <outDir>
// Writes <look>-<w>-screen.png (the whole phone screen) and <look>-<w>-case.png (the cabinet canvas as the phone shows it).
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const out = process.argv[2], root = path.resolve(__dirname, '../..'), src = fs.readFileSync(path.join(__dirname, 'mocks.js'), 'utf8');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  for (const look of (process.argv[3] || 'today,carnival,pindeck,deco').split(',')) for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', look, e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1&looks=sunset'); await new Promise(r => setTimeout(r, 900));
    await p.evaluate((src, look) => {
      eval(src); // the same prizes every time, so the four pictures differ only in the cabinet
      run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }, { kind: 'pin', t: 'glass', lv: 2 }, { kind: 'pin', t: 'bomb', lv: 1 }], shook: false, took: null, placed: false, done: false };
      if (look !== 'today') { const orig = clawDraw; window.clawDraw = clawDraw = function () { orig(); const cv = document.getElementById('clawCase'), q = cv.getContext('2d'); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); MOCKS[look](q, cv.width / 264, CL ? CL.t : 0, !!(run.claw && run.claw.took)); q.restore(); }; }
      showClaw();
    }, src, look); await new Promise(r => setTimeout(r, 1300));
    await p.screenshot({ path: `${out}/${look}-${w}-screen.png` });
    const r = await p.evaluate(() => { const c = document.getElementById('clawCase').getBoundingClientRect(); return { x: c.left, y: c.top, width: c.width, height: c.height }; });
    await p.screenshot({ path: `${out}/${look}-${w}-case.png`, clip: r }); await p.close();
  }
  await b.close(); console.log('wrote', out);
})();
