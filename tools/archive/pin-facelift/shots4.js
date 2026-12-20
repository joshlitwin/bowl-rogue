var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of labs/archive/pin-facelift-4/ at both phone sizes: every Choose page, both lane racks and the pairs rack, both counters; a pick made
// on the Echo page and the Collar pair look, to see they reach the lane. Fails on page errors or scrolling.
// usage: PUPPETEER=<puppeteer or a shim> node tools/pin-facelift/shots4.js <outdir>
const fs = require('fs'), path = require('path'), pp = require(process.env.PUPPETEER || 'puppeteer');
const OUT = process.argv[2] || '/tmp/pf4-shots', root = path.resolve(__dirname, '../..'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'] }); let bad = 0;
  for (const [W, H] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: W, height: H, deviceScaleFactor: 2 }); await p.goto('file://' + path.join(root, 'labs/archive/pin-facelift-4/index.html') + '?guide=off&tips=off');
    await p.evaluate(() => localStorage.clear()); await p.reload(); await new Promise(r => setTimeout(r, 3500));
    const set = async o => { await p.evaluate(o => { Object.assign(PF4API.S, o); PF4API.show(); }, o); await new Promise(r => setTimeout(r, o.view === 'lane' ? 4000 : 900)); };
    const shot = async n => { await p.screenshot({ path: `${OUT}/${W}-${n}.png` }); const sc = await p.evaluate(() => document.scrollingElement.scrollHeight > innerHeight + 1); if (sc) { console.log(W, n, 'scrolls'); bad++; } };
    for (let i = 0; i < 8; i++) { await set({ view: 'pick', page: i }); await shot('pick' + i); }
    await p.evaluate(() => { PF4API.P.pick.echo = 'e-00'; PF4API.P.pairs = 'collar'; PINART_PAIR.set('collar'); });
    for (let i = 0; i < 3; i++) { await set({ view: 'lane', set: i }); await shot('lane' + i); }
    for (let i = 0; i < 2; i++) { await set({ view: 'counter', set: i }); await shot('counter' + i); }
    console.log(W, await p.evaluate(() => PF4API.log()).then(l => l.split('\n').slice(1, 3).join(' / ')), errs.length ? errs : 'no page errors'); bad += errs.length; await p.close();
  }
  await b.close(); console.log(bad ? 'FAILED' : 'all clear'); process.exit(bad ? 1 : 0);
})();
