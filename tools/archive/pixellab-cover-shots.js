var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// A PixelLab cover take behind the root page's Play button, at 390x700 and 360x600.
// usage: PUPPETEER_CORE=<folder> node tools/pixellab-cover-shots.js <art.png> <outPrefix> [titleY]
// The page is the real index.html (Play, Tutorial, New run, Labs and the records panel are its own). Its scene canvas is
// W x H art pixels at 2 screen px each (195x350 at 390x700, 180x300 at 360x600); the take (192x344) is drawn into it
// centred, cropped evenly top and bottom where the screen is shorter, and the page's own neon title ("Temperance",
// "LANES", the tagline) is drawn over it with the page's own glyph code (neonWord, textMask), in the same colours.
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const [art, out, ty] = process.argv.slice(2), root = path.resolve(__dirname, '..');
const data = 'data:image/png;base64,' + fs.readFileSync(art).toString('base64');
(async () => {
  const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('file://' + root + '/index.html'); await new Promise(r => setTimeout(r, 1200));
    await p.evaluate(async (data, ty) => {
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = data; });
      const cv = document.getElementById('scene'), W = cv.width, H = cv.height, g = cv.getContext('2d');
      g.fillStyle = '#120a06'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = false;
      g.drawImage(im, Math.floor((W - im.width) / 2), Math.floor((H - im.height) / 2));
      // the title, as the page draws it: a neon tube word (core, tube, edge) with a soft glow, LANES in amber, the tagline in chalk
      const put = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
      const glowWord = (m, ox, oy, col, ramp) => {
        for (let y = -4; y < m.h + 4; y++) for (let x = -4; x < m.w + 4; x++) { let n = 0; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (m.kind(x + dx, y + dy) === 2) n++;
          if (n && !m.kind(x, y)) { g.fillStyle = col.replace('A', Math.min(.55, n * .045).toFixed(3)); g.fillRect(ox + x, oy + y, 1, 1); } }
        for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const k = m.kind(x, y); if (k) put(ox + x, oy + y, ramp[k === 2 ? 0 : k === 1 ? 1 : 2]); }
      };
      const T = neonWord('Temperance', W >= 190, 4), Ls = neonWord('LANES', false, 6), Tg = textMask('A BOWLING ROGUELIKE', '8px Silkscreen', 0);
      const top = ty != null ? +ty : Math.round(H * .07), tx = Math.round((W - T.w) / 2), ly = top + T.h + 4, lx = Math.round((W - Ls.w) / 2), gy = ly + Ls.h + 7, gx = Math.round((W - Tg.w) / 2);
      glowWord(T, tx, top, 'rgba(255,110,40,A)', ['#fff2d8', '#ff9a48', '#c8501e']);
      glowWord(Ls, lx, ly, 'rgba(255,200,64,A)', ['#fff2a8', '#ffc840', '#a86a10']);
      for (const sd of [-1, 1]) for (let i = 4; i < 20; i++) put(sd < 0 ? lx - i : lx + Ls.w - 1 + i, ly + (Ls.h >> 1), (i === 4 || i === 19) ? '#e8a020' : '#ffd866');
      for (let y = 0; y < Tg.h; y++) for (let x = 0; x < Tg.w; x++) if (Tg.on(x, y)) { put(gx + x + 1, gy + y + 1, '#1d100a'); put(gx + x, gy + y, '#f3e2b8'); }
      const d = g.getImageData(0, 0, W, H); frames = [d, d];   // the page's neon flicker swaps whole frames: give it this one twice
    }, data, ty == null ? null : ty);
    await new Promise(r => setTimeout(r, 300));
    await p.screenshot({ path: `${out}-${w}.png` }); await p.close();
  }
  await b.close(); console.log('wrote', out);
})();
