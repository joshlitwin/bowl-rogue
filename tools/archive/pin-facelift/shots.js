var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the pin facelift picks page at 390x700 and 360x600, every look in Shop and Lane, with checks (no scroll, no page errors).
// usage: node tools/pin-facelift/shots.js <outdir> [look,look…]   (needs puppeteer-core; PUPPETEER_CORE points at its folder)
const path = require('path'), pp = require(path.join(process.env.PUPPETEER_CORE || 'puppeteer-core', process.env.PUPPETEER_CORE ? 'node_modules/puppeteer-core' : ''));
const out = process.argv[2] || '.', only = process.argv[3] ? process.argv[3].split(',') : null;
const url = 'file://' + path.resolve(__dirname, '../../labs/archive/pin-facelift/index.html') + '?new=1';
const SHOTS = [['drawn', 'shop', 9], ['drawn', 'lane', 9], ['drawn', 'lane', 12], ['matA', 'shop', 9], ['matA', 'lane', 9], ['matA', 'lane', 12], ['matB', 'shop', 9], ['matB', 'lane', 12], ['today', 'shop', 9], ['today', 'lane', 9], ['tags', 'shop', 9]];
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'], executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 }); await p.goto(url); await new Promise(r => setTimeout(r, 2200));
    for (const [look, view, lane] of SHOTS) {
      if (only && !only.includes(look)) continue;
      const tags = look === 'tags' ? ['foil', 'plate', 'today'] : [null];
      for (const tg of tags) {
        await p.evaluate((look, view, lane, tg) => { Object.assign(PFAPI.S, { look, view, lane, ti: 1 }); if (tg) PFAPI.S.tag = tg; PFAPI.show(); }, look, view, lane, tg);
        await new Promise(r => setTimeout(r, view === 'lane' ? 4200 : 1300));
        const chk = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, iw: innerWidth, ih: innerHeight }));
        const f = `${look}${tg ? '-' + tg : ''}-${view}${view === 'lane' ? lane : ''}-${w}.png`;
        await p.screenshot({ path: path.join(out, f) });
        console.log(f, chk.sh > chk.ih + 1 || chk.sw > chk.iw + 1 ? 'SCROLLS ' + JSON.stringify(chk) : 'no scroll');
      }
    }
    console.log(w, 'page errors:', errs.length ? errs.join(' | ') : 'none'); await p.close();
  }
  await b.close();
})();
