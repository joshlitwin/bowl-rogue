var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The base PixelLab repaints for a sized look (tools/machine-mocks/sized.js): the game's machine with the look's colours and
// shell, the glass, the ledge and the tray flattened, at the lane's density (132x152, one pixel = 2 grid units).
// usage: PUPPETEER_CORE=<folder> node tools/machine-mocks/sized-base.js <look> <out.png> [preview.png]
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const [look, out, prev] = process.argv.slice(2), root = path.resolve(__dirname, '../..');
const src = ['mocks.js', 'sized.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true }); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 1 });
  await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1'); await new Promise(r => setTimeout(r, 900));
  const urls = await p.evaluate(async (src, look) => {
    eval(src); run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }], shook: false, took: null, placed: false, done: false }; showClaw();
    await new Promise(r => setTimeout(r, 300)); cancelAnimationFrame(clawRAF);
    const cv = document.getElementById('clawCase'); clawDraw(); const q = cv.getContext('2d'), K = cv.width / 264; if (K !== 2) return 'K=' + K;
    const G = SIZED.G, k = MOCKS.kit(q, K); q.clearRect(0, 0, cv.width, cv.height); SIZED[look].paint(k);
    const glass = SIZED[look].swaps.find(s => s[0] === '#14202a')[1];
    k.R(glass, G.L + 5, G.CTOP, G.Rt - G.L - 10, G.FYF - G.CTOP); k.R(SIZED[look].swaps.find(s => s[0] === '#f0b838')[1], G.L - 4, G.LY, G.Rt - G.L + 4, 20); k.R('#0a0604', G.TR[0], G.TR[1], G.TR[2], G.TR[3]);
    const c = document.createElement('canvas'); c.width = 132; c.height = 152; const z = c.getContext('2d'); z.imageSmoothingEnabled = false; z.drawImage(cv, 0, 0, 264 * K, 304 * K, 0, 0, 132, 152);
    return { base: c.toDataURL(), full: cv.toDataURL() };
  }, src, look);
  if (typeof urls === 'string') { console.log(urls); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(urls.base.split(',')[1], 'base64')); if (prev) fs.writeFileSync(prev, Buffer.from(urls.full.split(',')[1], 'base64'));
  await b.close(); console.log('wrote', out);
})();
