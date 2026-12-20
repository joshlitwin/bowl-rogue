var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The bot quiz for round 2 of the pin facelift (15 December): every type, take A, in labs/archive/pin-facelift-2/. Scored by tools/pin-looks/score-pins.js (look "r2").
//   s0-s5  lane at 12x24: the six lane sets (all 47 types once over five sets, topped up with Plain; the sixth ten pairs), each shuffled
//   s6-s11 lane at 9x18: the same sets, shuffled again
//   s12-s13 counter, two shelves of five each, names hidden, ten types drawn at random
// usage: node tools/pin-facelift/quiz2.js <outdir>   (PUPPETEER_CORE: the folder holding node_modules/puppeteer-core); then python3 tools/pin-facelift/quiz2-sheets.py <outdir>
const fs = require('fs'), path = require('path'), pp = require(path.join(process.env.PUPPETEER_CORE || '', process.env.PUPPETEER_CORE ? 'node_modules/puppeteer-core' : 'puppeteer-core'));
const OUT = process.argv[2] || '/tmp/pin-facelift-quiz2', root = path.resolve(__dirname, '../..');
let seed = 1; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'], executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const p = await b.newPage(); p.on('pageerror', e => console.log('page error', e.message));
  await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 1 }); await p.goto('file://' + path.join(root, 'labs/archive/pin-facelift-2/index.html') + '?new=1'); await new Promise(r => setTimeout(r, 3000));
  const info = await p.evaluate(() => ({ sets: PF2API.LANE_SETS, types: Object.keys(PF2.types), names: Object.fromEntries(Object.keys(PF2.types).map(t => [t, t === 'plain' ? 'Plain' : PINS[t].name.replace(/ pin$/, '')])) }));
  const name = k => k.split('+').map(t => info.names[t]).join(' + ');
  const Q = [];
  // since Josh's 14:13 picks the lane is 9x18 only (LANE=12 adds the bigger size back); the page's first two lane racks repeat the redrawn pins, so they're skipped here
  info.sets = info.sets.slice(info.sets.length - 6);
  const sizes = process.env.LANE === '12' ? [12, 9] : [9];
  sizes.forEach((z, k) => info.sets.forEach((s, i) => Q.push({ id: 's' + (k * info.sets.length + i), view: 'lane', lane: z, set: s })));
  seed = 777; const pool = shuffle(info.types.filter(t => t !== 'plain'));
  const n = sizes.length * info.sets.length; Q.push({ id: 's' + n, view: 'shop', set: pool.slice(0, 10) }, { id: 's' + (n + 1), view: 'shop', set: pool.slice(10, 20) });
  for (const q of Q) {
    seed = 9191 + +q.id.slice(1) * 7919; const order = shuffle(q.set);
    const dir = path.join(OUT, q.id); fs.mkdirSync(dir, { recursive: true });
    let rack;
    if (q.view === 'lane') {
      const res = await p.evaluate(async (q, order) => {
        Object.assign(PF2API.S, { view: 'lane', art: 'new', lane: q.lane }); PF2API.show();
        run.rack = order.map(k => { const [a, b] = k.split('+'); const it = newItem(a); if (b) Object.assign(it, { t2: b, lv2: 1 }); return it; });
        startGame(); if (!$('intro').hidden) $('introGo').click();
        await new Promise(r => setTimeout(r, 4500));
        const cv = $('lane'), pos = g.pins.map(pn => { const s = CAM.lane.proj(pn.x, pn.y); return { x: Math.round(s.X), y: Math.round(s.Y), t: pn.kind }; });
        return { src: cv.toDataURL(), pos };
      }, q, order);
      fs.writeFileSync(path.join(dir, 'lane.png'), Buffer.from(res.src.split(',')[1], 'base64'));
      const pos = res.pos.slice().sort((a, b) => a.y - b.y || a.x - b.x);
      rack = pos.map(o => name(o.t === 'p5' ? 'plain' : o.t)); fs.writeFileSync(path.join(dir, 'pos.json'), JSON.stringify({ pos, size: q.lane }));
    } else {
      for (let k = 0; k < 2; k++) {
        const set = order.slice(k * 5, k * 5 + 5);
        const r = await p.evaluate(async (set) => {
          Object.assign(PF2API.S, { view: 'counter', art: 'new' }); PF2API.show();
          const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
          run.pinOffers = set.map(mk); composeOffers(); showShop(); await new Promise(r => setTimeout(r, 900));
          document.querySelectorAll('#shop .ntag').forEach(e => e.style.visibility = 'hidden');
          const r = $('scScene').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height };
        }, set);
        await new Promise(r => setTimeout(r, 300));
        await p.screenshot({ path: path.join(dir, `counter${k + 1}.png`), clip: { x: r.x, y: r.y, width: r.w, height: Math.min(r.h, 180) } });
      }
      rack = order.map(name);
    }
    fs.writeFileSync(path.join(dir, 'answers.json'), JSON.stringify({ r2: { rack, pairs: [] } }, null, 1));
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ ...q, order, names: info.names, types: info.types }));
    console.log(q.id, q.view, q.lane || '', rack.join(', '));
  }
  await b.close();
})();
