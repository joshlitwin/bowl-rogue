var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Deco jackpot machine with its PixelLab parts, put together on the game's own working claw machine (labs/grown-pins).
// usage: PUPPETEER_CORE=<folder> node tools/machine-mocks/deco-shots.js <a|b> <outDir>
// Parts (assets/pixellab/machine/deco/parts/, one pixel = 2 grid units, the lane's density): shell (holes where the game
// draws: the glass, the ledge, the tray), marquee (crown, under the bulbs and words), chute (the tray's frame, its mouth open
// so the game's landing light shows), clawhead (the claw's head at 1 grid unit a pixel, as the game sizes its claw).
// Everything that moves or changes stays the game's: the claw's travel, cable and prongs (recoloured gold), the prizes,
// the bulbs lit in turn, the marquee words, the joystick, the NEW button and its digit, the tray light, the glass.
// Writes deco-<t>-<w>-screen.png and -case.png at 390x700 and 360x600, and deco-<t>-390-grab.png mid-grab.
const path = require('path'), fs = require('fs');
let pp, exe; try { pp = require('puppeteer'); } catch (_) { pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; }
const [t, out] = process.argv.slice(2), root = path.resolve(__dirname, '../..'), P = path.join(root, 'assets/pixellab/machine/deco/parts');
const src = fs.readFileSync(path.join(__dirname, 'mocks.js'), 'utf8');
const parts = {}; for (const n of ['shell', 'marquee', 'chute', 'clawhead']) parts[n] = 'data:image/png;base64,' + fs.readFileSync(path.join(P, `${n}-${t}.png`)).toString('base64');
const setup = async (p) => p.evaluate(async (src, parts) => {
  eval(src); const im = {}; await Promise.all(Object.keys(parts).map(n => new Promise(r => { const i = new Image(); i.onload = r; i.src = parts[n]; im[n] = i; })));
  window.DECO_HEAD = im.clawhead;
  // the claw: the head is the picture; cable, carriage and prongs stay drawn (and moving) by the game, in gold
  let s = clawDraw.toString();
  const swap = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a); s = s.split(a).join(b); };
  swap("R('#d8d0c0',cx-hw,cy,2*hw+1,5);R('#f4efe4',cx-hw,cy,2*hw+1,1);R('#8a8478',cx-hw,cy+4,2*hw+1,1);",
       "{const H=window.DECO_HEAD,w=H.width*ks,h=H.height*ks;q.drawImage(H,X(cx+.5-w/2),Y(cy+6-h),X(cx+.5+w/2)-X(cx+.5-w/2),Y(cy+6)-Y(cy+6-h));}");
  swap("poly('#d8d0c0',[[x0,cy+5]", "poly('#c98f52',[[x0,cy+5]");
  swap("R('#e8a020',cx-2,cy+1,5,2);", "");
  swap("R('#b8b0a0',cx,cy+5,1,Math.round(pl*.7))", "R('#ffd866',cx,cy+5,1,Math.round(pl*.7))");
  swap("R('#6b4a2a',cx-7,ry-4,15,5);R('#e8a020',cx-6,ry-4,13,2);", "R('#1a1418',cx-7,ry-4,15,5);R('#ffd866',cx-6,ry-4,13,1);");
  (0, eval)(s); const inner = clawDraw;
  window.clawDraw = clawDraw = function () {
    inner(); const cv = document.getElementById('clawCase'); if (!CL || cv.hidden) return; const q = cv.getContext('2d'), K = cv.width / 264;
    q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.imageSmoothingEnabled = false;
    const k = MOCKS.kit(q, K), G = MOCKS.G, took = !!(run.claw && run.claw.took), put = (i, x, y) => q.drawImage(i, Math.round(x * K), Math.round(y * K), Math.round(i.width * 2 * K), Math.round(i.height * 2 * K));
    k.clear(0, 0, 264, G.CTOP - 3);
    // the side face, in code (PixelLab's shell came back flat-on), lacquer with gold chevrons as in the mock
    k.poly('#1a1418', [[G.Rt, 0], [G.Rt + G.SD, -G.SK], [G.Rt + G.SD, G.BOT - G.SK], [G.Rt, G.BOT]]);
    for (let y = 40; y < 260; y += 18) k.poly('#c98f52', [[G.Rt + 4, y], [G.Rt + 14, y - 6], [G.Rt + 24, y - 12], [G.Rt + 24, y - 9], [G.Rt + 14, y - 3], [G.Rt + 4, y + 3]]);
    put(im.shell, 0, 0); put(im.marquee, 12, 0);
    for (const [x, y, w, h] of [[10, 220, 100, 16], [10, 286, 100, 8], [10, 236, 10, 50], [102, 236, 8, 50], [10, 286, 214, 8], [218, 226, 6, 68]]) k.R('#1a1418', x, y, w, h);   // lacquer round the tray mouth, so today's red never shows
    put(im.chute, 12, 222);
    MOCKS.bulbs(k, MOCKS.DECO_BULBS, CL.t, took, '#fff2a8', '#5a4a3a'); MOCKS.words(k, took, (G.L + G.Rt) / 2, 31, 13, '#ffd866', '#000000');
    k.T('EVERY', 142, 251, 9, '#1a1418'); k.T('GRAB', 142, 261, 9, '#1a1418'); k.T('WINS', 142, 271, 9, '#1a1418');
    q.restore();
  };
  run.claw = { prizes: [{ kind: 'pin', t: 'crown', lv: 1 }, { kind: 'pin', t: 'glass', lv: 2 }, { kind: 'pin', t: 'bomb', lv: 1 }], shook: false, took: null, placed: false, done: false };
  showClaw();
}, src, parts);
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true });
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
    await p.goto('file://' + root + '/labs/archive/grown-pins/index.html?new=1&looks=sunset'); await new Promise(r => setTimeout(r, 900));
    await setup(p); await new Promise(r => setTimeout(r, 1300));
    const r = await p.evaluate(() => { const c = document.getElementById('clawCase').getBoundingClientRect(); return { x: c.left, y: c.top, width: c.width, height: c.height }; });
    await p.screenshot({ path: `${out}/deco-${t}-${w}-screen.png` }); await p.screenshot({ path: `${out}/deco-${t}-${w}-case.png`, clip: r });
    if (w === 390) { // a grab, to show the claw moving and the prongs closing on the game's own timing
      await p.mouse.click(r.x + r.width * .52, r.y + r.height * .55); await new Promise(r => setTimeout(r, 400)); await p.click('#clawGo'); await new Promise(r => setTimeout(r, 2600)); await p.screenshot({ path: `${out}/deco-${t}-390-grab.png`, clip: r });
    }
    await p.close();
  }
  await b.close(); console.log('wrote', out, t);
})();
