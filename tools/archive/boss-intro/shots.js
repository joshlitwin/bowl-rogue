var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the boss intro mock (labs/archive/boss-intro-mock/) at 390x700 and 360x600: a few bosses as Today and with a take, the Results sheet,
// and checks that nothing scrolls, the card's box does not scroll inside, the Yes button records, and there are no page errors.
// usage: PUPPETEER_CORE=<folder with puppeteer-core> node tools/boss-intro/shots.js <outDir>
const fs = require('fs'), path = require('path');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const page0 = 'file://' + path.resolve(__dirname, '../../labs/archive/boss-intro-mock/index.html') + '?new=1';
const out = process.argv[2] || '/tmp/bimshots';
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'], executablePath: exe, headless: true });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 }); await p.goto(page0); await new Promise(r => setTimeout(r, 1500));
    const shots = [[0, 0], [0, 1], [3, 1], [8, 1], [8, 2], [10, 1], [10, 3], [15, 1]];
    for (const [bi, ti] of shots) {
      await p.evaluate((bi, ti) => BIM_API.go(bi, ti), bi, ti); await new Promise(r => setTimeout(r, 900));
      const m = await p.evaluate(() => { const bx = document.querySelector('#intro .box'), a = document.getElementById('bimArt'), r = a.getBoundingClientRect(), pb = document.getElementById('introPicBox').getBoundingClientRect(), bt = document.getElementById('bimBot').getBoundingClientRect(), tp = document.getElementById('bimTop').getBoundingClientRect(), br = bx.getBoundingClientRect();
        return { scroll: document.documentElement.scrollHeight, boxScroll: bx.scrollHeight - bx.clientHeight, art: a.hidden ? 'hidden' : `${Math.round(r.width)}px in ${Math.round(pb.width)}x${Math.round(pb.height)}`, under: br.bottom > bt.top + 1 || br.top < tp.bottom - 1, boss: BOSSES[BIM.length ? run.bosses[0] : ''].name }; });
      console.log(w, bi, ti, JSON.stringify(m));
      await p.screenshot({ path: path.join(out, `bim-${w}-${bi}-${ti}.png`) });
    }
    await p.evaluate(() => BIM_API.go(0, 1)); await new Promise(r => setTimeout(r, 500));
    await p.evaluate(() => document.querySelector('#bimBot .v[data-v=Yes]').click());
    await p.evaluate(() => document.querySelector('#bimTop .rs').click()); await new Promise(r => setTimeout(r, 300));
    console.log(w, 'log:', JSON.stringify(await p.evaluate(() => document.querySelector('#bimSheet textarea').value.split('\n').slice(0, 3))));
    await p.screenshot({ path: path.join(out, `bim-${w}-results.png`) });
    console.log(w, errs.length ? 'ERRORS ' + errs.join(' | ') : 'no page errors'); await p.close();
  }
  await b.close();
})();
