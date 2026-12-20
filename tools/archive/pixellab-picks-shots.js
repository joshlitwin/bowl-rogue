var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots and layout checks for a PixelLab picks lab (labs/pixellab-<set>/) at 390x700 and 360x600.
// usage: node tools/pixellab-picks-shots.js <set> [outDir]   (default /tmp/pixellab-<set>; PNGs are not committed)
// Checks every card and every Results page: no page scroll, nothing past the screen's edges, the picks and nav on screen.
// Clicks are synthetic mouse clicks: real touch input is not covered.
const path = require('path'), fs = require('fs');
// puppeteer if installed; otherwise puppeteer-core from PUPPETEER_CORE (a folder holding it) with the Mac's own Chrome
let pp, exe; try { pp = require('puppeteer'); } catch (_) { try { pp = require('/opt/npm-tools/node_modules/puppeteer'); } catch (__) {
  pp = require(path.join(process.env.PUPPETEER_CORE || '', 'node_modules/puppeteer-core')); exe = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; } }
const set = process.argv[2], out = process.argv[3] || '/tmp/pixellab-' + set;
const url = 'file://' + path.resolve(__dirname, '../labs/pixellab-' + set + '/index.html'), wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await pp.launch({ args: ['--no-sandbox'], executablePath: exe, headless: true }); const errs = []; let bad = 0;
  for (const [w, h] of [[390, 700], [360, 600]]) {
    const p = await b.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 }); await p.goto(url); await p.evaluate(k => { localStorage.clear(); }, set); await p.reload(); await wait(500);
    const check = () => p.evaluate(() => {
      const d = document.documentElement, vis = [...document.querySelectorAll('#app *')].filter(e => e.offsetParent && !e.closest('[hidden]'));
      const off = vis.filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5; }).map(e => e.id || e.className || e.tagName);
      const card = document.getElementById('card'); const clipped = !card.hidden && card.scrollHeight > card.clientHeight + 1;
      return { ok: d.scrollWidth <= innerWidth && d.scrollHeight <= innerHeight && !off.length && !clipped, off: off.slice(0, 5), clipped };
    });
    const n = await p.evaluate(() => ITEMS.length);
    for (let i = 0; i < n; i++) {
      // pick something on the first take so the picked state is in the shots
      await p.evaluate(() => { const b = document.querySelector('.pk button'); if (b) b.click(); });
      const c = await check(); const name = await p.evaluate(() => document.getElementById('name').textContent);
      if (!c.ok) { bad++; console.log('OVERFLOW', w, name, JSON.stringify(c)); }
      await p.screenshot({ path: `${out}/${w}-${String(i).padStart(2, '0')}-${name.replace(/\W+/g, '-').toLowerCase()}.png` });
      await p.click('#next'); await wait(60);
    }
    // the last Next opens Results; answer the question if there is one, page through, Copy
    await p.evaluate(() => { const b = document.querySelector('#q button'); if (b) b.click(); });
    for (let pg = 0; pg < 6; pg++) {
      const c = await check(); if (!c.ok) { bad++; console.log('OVERFLOW results', w, pg, JSON.stringify(c)); }
      await p.screenshot({ path: `${out}/${w}-results-${pg + 1}.png` });
      const more = await p.evaluate(() => { const pn = document.getElementById('pn'); const s = document.querySelector('#list .p span'); if (!pn || /^(\d+) \/ \1$/.test(s.textContent)) return false; pn.click(); return true; });
      if (!more) break;
    }
    await p.click('#copy'); await wait(100);
    const log = await p.evaluate(() => logText());
    if (w === 390) fs.writeFileSync(`${out}/log.txt`, log);
    console.log(w + 'x' + h, n, 'cards checked;', 'copy button:', await p.evaluate(() => document.getElementById('copy').textContent));
  }
  await b.close();
  console.log(bad ? bad + ' layout problem(s)' : 'layout ok at both sizes', errs.length ? 'errors: ' + errs.join(' | ') : 'no page errors', '→', out);
  process.exit(bad || errs.length ? 1 : 0);
})();
