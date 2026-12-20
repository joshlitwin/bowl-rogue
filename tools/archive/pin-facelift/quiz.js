var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The bot quiz for the pin facelift samples (14 December), in the format of tools/pin-looks/quiz.js so tools/pin-looks/score-pins.js scores it.
// For each look (drawn, matA, matB; the picture badge was dropped after the first reviews) and each view there is one quiz sN:
//   s0-s2  lane, 9x18 pins        s3-s5  lane, 12x24 pins        s6-s8  counter (two shelves of five), names hidden
// Each holds key.png (the nine pins with their names: lane sprite and counter sprite) and shot.png (ten pins in a seeded order, numbered),
// both scaled with no smoothing to about what a phone shows, and answers.json ({<look>: {rack, pairs: []}}, other looks empty so score-pins skips them).
// usage: node tools/pin-facelift/quiz.js <outdir>   (PUPPETEER_CORE: the folder holding node_modules/puppeteer-core)
const fs = require('fs'), path = require('path'), pp = require(path.join(process.env.PUPPETEER_CORE || '', process.env.PUPPETEER_CORE ? 'node_modules/puppeteer-core' : 'puppeteer-core'));
const OUT = process.argv[2] || '/tmp/pin-facelift-quiz', root = path.resolve(__dirname, '../..');
const LOOKS = ['drawn', 'matA', 'matB'], TYPES = ['plain', 'bomb', 'lantern', 'glass', 'anchor', 'runner', 'shield', 'crown', 'channel'];
let seed = 1; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox', '--allow-file-access-from-files'], executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const p = await b.newPage(); p.on('pageerror', e => console.log('page error', e.message));
  await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 1 }); await p.goto('file://' + path.join(root, 'labs/archive/pin-facelift/index.html') + '?new=1'); await new Promise(r => setTimeout(r, 2500));
  const name = await p.evaluate(T => Object.fromEntries(T.map(t => [t, PINS[t].name.replace(/ pin$/, '')])), TYPES); name.p5 = name.plain;
  const Q = [];
  LOOKS.forEach((l, i) => Q.push({ id: 's' + i, look: l, view: 'lane', lane: 9 }));
  LOOKS.forEach((l, i) => Q.push({ id: 's' + (3 + i), look: l, view: 'lane', lane: 12 }));
  LOOKS.forEach((l, i) => Q.push({ id: 's' + (6 + i), look: l, view: 'shop', lane: 9 }));
  for (const q of Q) {
    seed = 4242 + +q.id.slice(1) * 7919; const order = shuffle(TYPES.concat([TYPES[1 + Math.floor(rnd() * 8)]]));
    const dir = path.join(OUT, q.id); fs.mkdirSync(dir, { recursive: true });
    const res = await p.evaluate(async (q, order, TYPES) => {
      Object.assign(PFAPI.S, { look: q.look, view: q.view, lane: q.lane, ti: 0 }); PFAPI.show();
      const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
      if (q.view === 'lane') {
        run.rack = order.map(t => newItem(t)); startGame(); if (!$('intro').hidden) $('introGo').click();
        await new Promise(r => setTimeout(r, 4500));
        const cv = $('lane'), pos = g.pins.map(pn => { const s = CAM.lane.proj(pn.x, pn.y); return { x: Math.round(s.X), y: Math.round(s.Y), t: pn.kind, slot: pn.slot }; });
        return { src: cv.toDataURL(), pos };
      }
      // the counter twice: the first five, then the next five; names hidden
      const shots = [];
      for (const set of [order.slice(0, 5), order.slice(5, 10)]) {
        run.pinOffers = set.map(mk); composeOffers(); showShop(); document.querySelectorAll('#shop .ntag').forEach(e => e.style.visibility = 'hidden');
        await new Promise(r => setTimeout(r, 900));
        const r = $('scScene').getBoundingClientRect(); shots.push({ r: { x: r.x, y: r.y, w: r.width, h: r.height } });
      }
      return { shots };
    }, q, order, TYPES);
    let rack;
    if (q.view === 'lane') {
      fs.writeFileSync(path.join(dir, 'lane.png'), Buffer.from(res.src.split(',')[1], 'base64'));
      // number the pins back row first, left to right (as a player reads the rack)
      const pos = res.pos.slice().sort((a, b) => a.y - b.y || a.x - b.x);
      rack = pos.map(o => name[o.t]); fs.writeFileSync(path.join(dir, 'pos.json'), JSON.stringify({ pos, size: q.lane }));
    } else {
      // counter shots come from the page itself
      const parts = [];
      for (let k = 0; k < 2; k++) {
        const set = k ? order.slice(5, 10) : order.slice(0, 5);
        await p.evaluate((set) => { const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false }); run.pinOffers = set.map(mk); composeOffers(); showShop(); }, set);
        await new Promise(r => setTimeout(r, 900));
        await p.evaluate(() => document.querySelectorAll('#shop .ntag').forEach(e => e.style.visibility = 'hidden'));
        const r = res.shots[k].r; const f = path.join(dir, `counter${k + 1}.png`);
        await p.screenshot({ path: f, clip: { x: r.x, y: r.y, width: r.w, height: Math.min(r.h, 180) } }); parts.push(f);
      }
      rack = order.map(t => name[t]);
    }
    const A = {}; for (const l of LOOKS) A[l] = { rack: l === q.look ? rack : [], pairs: [] };
    fs.writeFileSync(path.join(dir, 'answers.json'), JSON.stringify(A, null, 1));
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ ...q, order, names: name }));
    console.log(q.id, q.look, q.view, q.lane, rack.join(', '));
  }
  await b.close();
})();
