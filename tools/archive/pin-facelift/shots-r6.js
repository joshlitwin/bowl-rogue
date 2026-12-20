var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of labs/archive/round6-art/ at both phone sizes: every Choose page, both lane racks and the counter
// a take shown, a Yes, a No and a note, to see they reach the game and the log. Fails on page errors or scrolling.
// usage: PUPPETEER=<puppeteer or a shim> node tools/pin-facelift/shots-r5.js <outdir>
const fs = require('fs'), path = require('path'), pp = require(process.env.PUPPETEER || 'puppeteer');
const OUT = process.argv[2] || '/tmp/r6art-shots', root = path.resolve(__dirname, '../..'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'] }); let bad = 0;
  for (const [W, H] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: W, height: H, deviceScaleFactor: 2 }); await p.goto('file://' + path.join(root, 'labs/archive/round6-art/index.html') + '?guide=off&tips=off');
    await p.evaluate(() => localStorage.clear()); await p.reload(); await new Promise(r => setTimeout(r, 3500));
    const set = async o => { await p.evaluate(o => { Object.assign(R6API.S, o); R6API.show(); }, o); await new Promise(r => setTimeout(r, o.view === 'lane' ? 4000 : 900)); };
    const shot = async n => { await p.screenshot({ path: `${OUT}/${W}-${n}.png` }); const sc = await p.evaluate(() => document.scrollingElement.scrollHeight > innerHeight + 1 || [...document.querySelectorAll('#pfGrid .op')].some(e => e.scrollHeight > e.clientHeight + 2)); if (sc) { console.log(W, n, 'scrolls or clips'); bad++; } };
    for (let i = 0; i < 3; i++) { await set({ view: 'pick', page: i }); await shot('pick' + i); }
    await p.evaluate(() => { const P = R6API.P; P.show.arrow = 'q-04'; P.v['arrow~q-04'] = 'yes'; P.v['arrow~q-00'] = 'no'; P.show.bucket = 'h-00'; P.notes = 'test note'; });
    for (let i = 0; i < 2; i++) { await set({ view: 'lane', set: i }); await shot('lane' + i); }
    for (let i = 0; i < 1; i++) { await set({ view: 'counter', set: i }); await shot('counter' + i); }
    console.log(W, await p.evaluate(() => R6API.log()).then(l => l.split('\n').filter(x => /Arrow|bucket|Notes/.test(x)).join(' / ')), errs.length ? errs : 'no page errors'); bad += errs.length; await p.close();
  }
  await b.close(); console.log(bad ? 'FAILED' : 'all clear'); process.exit(bad ? 1 : 0);
})();
