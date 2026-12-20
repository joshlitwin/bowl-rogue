var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the round 2 picks page (labs/archive/pin-facelift-2/) for the reviewers: every All pins page, two counters, every lane set at both sizes,
// today's pins for comparison; at 390x700 (and a 360x600 check that nothing scrolls). usage: node tools/pin-facelift/shots2.js <outdir>
const fs = require('fs'), path = require('path'), pp = require(path.join(process.env.PUPPETEER_CORE || '', process.env.PUPPETEER_CORE ? 'node_modules/puppeteer-core' : 'puppeteer-core'));
const OUT = process.argv[2] || '/tmp/pf2-shots', root = path.resolve(__dirname, '../..'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await pp.launch({ args: ['--allow-file-access-from-files'], executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 }); await p.goto('file://' + path.join(root, 'labs/archive/pin-facelift-2/index.html') + '?new=1'); await new Promise(r => setTimeout(r, 3000));
    const set = async o => { await p.evaluate(o => { Object.assign(PF2API.S, o); PF2API.show(); }, o); await new Promise(r => setTimeout(r, o.view === 'lane' ? 4500 : 1200)); };
    const shot = async n => { const sc = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); if (sc > 0) errs.push(n + ' scrolls ' + sc); if (w === 390) await p.screenshot({ path: path.join(OUT, n + '.png') }); };
    const pages = await p.evaluate(() => Math.ceil(Object.keys(PF2.types).length / 12));
    for (let i = 0; i < pages; i++) { await set({ view: 'all', page: i }); await shot('all-' + (i + 1)); }
    for (const s of [0, 4]) { await set({ view: 'counter', set: s, art: 'new' }); await shot('counter-' + (s + 1)); }
    await set({ view: 'counter', set: 0, art: 'today' }); await shot('counter-1-today');
    const n = await p.evaluate(() => PF2API.LANE_SETS.length);
    for (const z of [12, 9]) for (let s = 0; s < n; s++) { await set({ view: 'lane', set: s, lane: z, art: 'new' }); await shot(`lane${z}-${s + 1}`); }
    await set({ view: 'lane', set: 0, lane: 9, art: 'today' }); await shot('lane-1-today');
    console.log(w, h, errs.length ? errs : 'no scroll, no page errors'); await p.evaluate(() => localStorage.clear()); await p.close();
  }
  await b.close();
})();
