var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Deco jackpot base pictures PixelLab repaints (edit, so the shapes stay where the working machine needs them).
// usage: PUPPETEER_CORE=<folder> node tools/machine-mocks/base.js <outDir>
// Renders the game's claw machine with the bare Deco mock over it at 2 canvas px per grid unit, then writes, at the lane's
// pixel size (2 grid units a pixel, so the parts match the rest of the game): shell.png 132x152 (the whole cabinet; the glass,
// the ledge and the tray flat dark), marquee.png 108x32 (grid x 12-228, y 0-64; the edit tool's least height is 32), chute.png 48x36 (grid x 12-108, y 222-294).
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const out = process.argv[2], root = path.resolve(__dirname, '../..'), src = fs.readFileSync(path.join(__dirname, 'mocks.js'), 'utf8');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.setViewport({ width: 390, height: 700, deviceScaleFactor: 1 });
  await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1'); await new Promise(r => setTimeout(r, 900));
  const urls = await p.evaluate(async (src) => {
    eval(src); run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }], shook: false, took: null, placed: false, done: false }; showClaw();
    await new Promise(r => setTimeout(r, 300)); cancelAnimationFrame(clawRAF);
    const cv = document.getElementById('clawCase'); clawDraw(); const q = cv.getContext('2d'), K = cv.width / 264; if (K !== 2) return 'K=' + K;
    q.save(); MOCKS.deco(q, K, 0, false, true); q.restore();
    const { L, Rt, CTOP, FYF, LY, TR } = MOCKS.G, F = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(x * K, y * K, w * K, h * K); };
    F('#0b1218', L + 4, CTOP, Rt - L - 8, FYF - CTOP);          // the glass: flat dark (the game draws the case inside)
    F('#2a2026', L - 4, LY, Rt - L + 4, 20);                    // the ledge front: plain (the game draws the controls)
    F('#0a0604', TR[0], TR[1], TR[2], TR[3]);                   // the tray mouth
    F('#f3e2b8', 114, 240, 56, 40);                             // the card: blank (the game sets its words)
    // down to the lane's density: one pixel for each 2x2 grid units (4x4 canvas px), the top-left sample of each block
    const half = (x0, y0, w, h, W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const z = c.getContext('2d'); z.imageSmoothingEnabled = false;
      z.drawImage(cv, x0 * K, y0 * K, w * K, h * K, 0, 0, w / 2, h / 2); return c.toDataURL(); };
    return { shell: half(0, 0, 264, 304, 132, 152), marquee: half(12, 0, 216, 64, 108, 32), chute: half(12, 222, 96, 72, 48, 36), full: cv.toDataURL() };
  }, src);
  if (typeof urls === 'string') { console.log(urls); process.exit(1); }
  for (const k in urls) fs.writeFileSync(path.join(out, k + '.png'), Buffer.from(urls[k].split(',')[1], 'base64'));
  await b.close(); console.log('wrote', out);
})();
