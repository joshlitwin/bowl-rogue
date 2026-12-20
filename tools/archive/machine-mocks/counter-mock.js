// Prize counter mock (14 December): the Boardwalk booth on the working claw game, drawn on the booth's own pixel grid.
// Injected into a copy of labs/archive/grown-pins/index.html by tools/machine-mocks/counter-build.js. The game's claw logic (clawStep, prizes,
// controls, timing, saves) is untouched; only clawDraw and the case's tap are replaced. Everything is drawn into a small canvas at the
// booth's resolution (one booth pixel = one art pixel) and scaled up by a whole number of screen pixels, so the claw, prizes and booth match.
(() => {
  const LOOKS = window.PCM_LOOKS; let LI = 0; try { LI = Math.max(0, LOOKS.findIndex(l => l.k === localStorage.getItem('pcm-look'))); } catch (e) {}
  LOOKS.forEach(l => { l.img = new Image(); l.img.src = l.src; });
  const WALL = '#231812', WALL2 = '#291d16', CT = 6, PCACHE = {};
  // a prize at the booth's scale: the game's own pin drawing at a small height (the lane pins' density), else its art scaled down
  const small = (p, H) => { const key = p.kind + p.t + H; if (PCACHE[key]) return PCACHE[key];
    let cv; if (p.kind === 'pin') cv = bigPin(H, p.t, []).cv; else { const a = prizeArt(p), s = H / a.height; cv = mk(Math.max(1, Math.round(a.width * s)), H); const q = cv.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(a, 0, 0, cv.width, cv.height); }
    return PCACHE[key] = cv; };
  let AV = null;   // the last frame's layout: art canvas size, scale, offset (device px), for taps
  const art = document.createElement('canvas'), aq = art.getContext('2d');
  window.clawDraw = clawDraw = function () {
    const cv = $('clawCase'); if (!CL || cv.hidden) return; const L = LOOKS[LI], g = L.g, im = L.img; if (!im.complete || !im.naturalWidth) return;
    const br = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, BW = Math.round(br.width * dpr), BH = Math.round(br.height * dpr);
    if (cv.width !== BW || cv.height !== BH) { cv.width = BW; cv.height = BH; }
    const [bx, by, bw, bh] = g.box, NW = Math.max(...LOOKS.map(l => l.g.box[2])), NH = Math.max(...LOOKS.map(l => l.g.box[3])), s = Math.max(1, Math.floor(Math.min(BW / (NW + 6), BH / (NH + CT + 3)))), aw = Math.ceil(BW / s), ah = Math.ceil(BH / s);   // one scale for every look
    if (art.width !== aw || art.height !== ah) { art.width = aw; art.height = ah; }
    const q = aq; q.imageSmoothingEnabled = false; q.clearRect(0, 0, aw, ah);
    const P = (c, x, y, w, h) => { q.fillStyle = c; q.fillRect(Math.round(x), Math.round(y), w, h); };
    // the room: a dim panelled wall and the counter the booth stands on
    const cy = ah - CT; P(WALL, 0, 0, aw, cy); for (let x = 5; x < aw; x += 13) P(WALL2, x, 0, 1, cy);
    P('#8a5a32', 0, cy, aw, CT); P('#2a160e', 0, cy, aw, 1); P('#c98f52', 0, cy + 1, aw, 1); P('#5a3420', 0, ah - 2, aw, 1); P('#2a160e', 0, ah - 1, aw, 1);
    const jx = CL.shake > 0 ? Math.round(Math.sin(CL.t * 70)) : 0, ox = Math.floor((aw - bw) / 2) - bx + jx, oy = cy + 1 - (by + bh);
    P('#5a3420', ox + bx + 3, cy + 1, bw - 6, 1);
    q.drawImage(im, ox, oy);
    // the game's grid to the booth's pixels: across the glass by the front floor edge, down by the rail-to-floor height
    const gx = x => ox + g.x0 + (x - 19) / 198 * (g.x1 - g.x0), rail = oy + g.rail, floor = oy + g.floor, vs = (g.floor - g.rail) / CASEH, PH = Math.round(66 * vs);
    const clipGlass = (bottom) => { q.save(); q.beginPath(); q.rect(ox + g.x0 + 1, oy + g.top, g.x1 - g.x0 - 2, (bottom ?? floor + 3) - (oy + g.top)); q.clip(); };
    const C = run.claw, took = !!C.took, idle = CL.mode === 'idle' && !took, seli = idle ? CL.sel : null;
    // the rail the claw rides, just under the awning
    P('#3a2818', ox + g.x0 + 1, rail, g.x1 - g.x0 - 2, 1);
    clipGlass();
    // the stands: a low round plinth for each prize, gold for the one picked
    CL.items.forEach((it, i) => { const x = Math.round(gx(it.x)), on = i === seli;
      if (on) { const a = .18 + .06 * Math.sin(CL.t * 5); q.fillStyle = `rgba(255,226,150,${a.toFixed(3)})`; q.beginPath(); q.moveTo(x - 2, rail + 1); q.lineTo(x + 3, rail + 1); q.lineTo(x + 7, floor); q.lineTo(x - 6, floor); q.closePath(); q.fill(); }
      P('rgba(0,0,0,.35)', x - 4, floor + 1, 10, 1); P(on ? '#8a5a1a' : '#2a1a10', x - 5, floor - 1, 11, 2); P(on ? '#ffd866' : '#5a3a22', x - 4, floor - 2, 9, 1); P('#2a160e', x - 5, floor, 11, 1); });
    const draw = it => { const a = small(it.p, PH), x = Math.round(gx(it.x) - a.width / 2), y = Math.round(floor - 2 - Math.max(0, it.y - CPH) * vs) - a.height;
      if (CL.mode === 'shake' || it.y < CPH) { clipGlass(floor - 2); q.drawImage(a, x, y + Math.round(Math.max(0, CPH - it.y) * vs)); q.restore(); } else q.drawImage(a, x, y); };
    const k = CL.claw, cx = Math.round(gx(k.x)), hy = Math.round(rail + 2 + k.drop * vs), o = Math.round(k.open * 2);
    const claw = () => { P('#c8c0b0', cx, rail + 1, 1, hy - rail - 1);                          // the cable
      P('#2a160e', cx - 3, rail - 1, 7, 3); P('#e8a020', cx - 2, rail - 1, 5, 1); P('#8a6438', cx - 2, rail, 5, 1);   // the carriage
      if (CL.carry) { const a = small(CL.carry.p, PH); q.drawImage(a, Math.round(cx - a.width / 2 + Math.sin(CL.t * 14) * .6), hy + 3); }   // a carried prize hangs in the prongs
      P('#2a160e', cx - 3, hy, 7, 3); P('#d8d0c0', cx - 2, hy, 5, 2); P('#f4efe4', cx - 2, hy, 5, 1);   // the head
      for (const sx of [-1, 1]) { const x0 = cx + sx * (2 + o); P('#2a160e', x0 - (sx < 0 ? 1 : 0), hy + 2, 2, 4); P('#d8d0c0', x0, hy + 2, 1, 3); P('#d8d0c0', x0 - sx, hy + 5, 1, 1); }   // two prongs
    };
    CL.items.filter(it => it !== CL.carry).concat(CL.mode === 'shake' ? [] : CL.next || []).forEach(draw);
    claw();
    if (seli != null && CL.items[seli]) { const it = CL.items[seli], x = Math.round(gx(it.x)), b = Math.round(Math.sin(CL.t * 6)), y = Math.round(floor - 2 - PH - 6 + b);   // a gold arrow over the pick
      P('#2a160e', x - 3, y - 1, 7, 1); P('#ffd866', x - 2, y, 5, 1); P('#2a160e', x - 3, y, 1, 1); P('#2a160e', x + 3, y, 1, 1); P('#ffd866', x - 1, y + 1, 3, 1); P('#2a160e', x - 2, y + 1, 1, 1); P('#2a160e', x + 2, y + 1, 1, 1); P('#ffd866', x, y + 2, 1, 1); P('#2a160e', x - 1, y + 2, 1, 1); P('#2a160e', x + 1, y + 2, 1, 1); P('#2a160e', x, y + 3, 1, 1); }
    q.restore();
    // the prize hatch: your prize waits there, the hatch glowing as it lands
    const [hx, hy2, hw, hh] = g.hatch, lit = CL.landT != null ? Math.max(0, 1 - (CL.t - CL.landT) / .7) : 0;
    if (CL.door && (CL.phase !== 'tray' || CL.landT != null)) { const p = C.took || CL.door.p; if (p) { const a = small(p, hh - 2); q.save(); q.beginPath(); q.rect(ox + hx, oy + hy2, hw, hh); q.clip();
      q.drawImage(a, Math.round(ox + hx + hw / 2 - a.width / 2), oy + hy2 + hh - a.height); q.restore(); } }
    if (lit > 0) { q.fillStyle = `rgba(255,216,102,${(.45 * lit).toFixed(3)})`; q.fillRect(ox + hx - 1, oy + hy2 - 1, hw + 2, hh + 2); }
    // up to the screen, a whole number of pixels per booth pixel
    const c2 = cv.getContext('2d'); c2.imageSmoothingEnabled = false; c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, BW, BH);
    const dx = Math.floor((BW - aw * s) / 2), dy = BH - ah * s; c2.drawImage(art, dx, dy, aw * s, ah * s);
    AV = { s, dx, dy, dpr, gx, rail, floor };
  };
  // a tap picks the prize whose stand is nearest across the glass
  const cvEl = $('clawCase'); cvEl.removeEventListener('click', clawTap);
  window.clawTap = clawTap = function (e) { if (!CL || CL.mode !== 'idle' || run.claw.took || !AV) return; const r = cvEl.getBoundingClientRect();
    const x = ((e.clientX - r.left) * AV.dpr - AV.dx) / AV.s, y = ((e.clientY - r.top) * AV.dpr - AV.dy) / AV.s; if (y < AV.rail - 4 || y > AV.floor + 4) return;
    let best = null, bd = 9; CL.items.forEach((it, i) => { if (it.out) return; const d = Math.abs(x - AV.gx(it.x)); if (d < bd) { bd = d; best = i; } });
    if (best !== null && best !== CL.sel) { CL.sel = best; CL.pickT = CL.t; clawUI(); } };
  cvEl.addEventListener('click', clawTap);
  // the mock opens on the counter and, once a prize is placed or sold, opens it again with three new prizes
  const fresh = () => { run.claw = { prizes: rollPrizes(), shook: false, took: null, placed: false, done: false }; showClaw(); };
  window.clawDone = clawDone = function () { $('claw').hidden = true; CL = null; fresh(); };
  // the look switch and the Results log
  const bar = document.createElement('div'); bar.id = 'pcmBar';
  bar.innerHTML = LOOKS.map((l, i) => `<button type="button" data-i="${i}">${l.name}</button>`).join('') + '<button type="button" id="pcmRes">Results</button>';
  const sheet = document.createElement('div'); sheet.id = 'pcmSheet'; sheet.hidden = true;
  const st = document.createElement('style');
  st.textContent = `#pcmBar{position:fixed;top:0;left:0;right:0;z-index:90;display:flex;gap:4px;padding:6px 8px;background:#1a110c;border-bottom:1px solid #4a3020}
#pcmBar button{flex:1;min-height:36px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 12px Jost,sans-serif;padding:2px 4px;line-height:1.1}
#pcmBar button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}#pcmBar #pcmRes{flex:.8;background:#3a2414}
#pcmSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.96);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}
#pcmSheet[hidden]{display:none}#pcmSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}#pcmSheet .r{display:flex;align-items:center;gap:6px}#pcmSheet .r b{flex:1;font-weight:600}
#pcmSheet .r button,#pcmSheet .a button{min-height:40px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 14px Jost,sans-serif;padding:0 10px}
#pcmSheet .r button.on{background:#f3e2b8;color:#2a160e}#pcmSheet textarea{flex:1;min-height:0;background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#pcmSheet .a{display:flex;gap:8px}#pcmSheet .a button{flex:1}body.pcm #claw{padding-top:48px}`;
  document.head.appendChild(st); document.body.appendChild(bar); document.body.appendChild(sheet); document.body.classList.add('pcm');
  const VERD = {}; try { Object.assign(VERD, JSON.parse(localStorage.getItem('pcm-verdicts') || '{}')); } catch (e) {}
  const log = () => ['Prize counter mock (14 Dec): Boardwalk booth on the working claw game, claw and prizes on the booth\'s pixels'].concat(LOOKS.map(l => `${l.name}: ${VERD[l.k] || 'not picked'}`)).join('\n');
  const paint = () => { bar.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === LI));
    sheet.innerHTML = '<h2>Results</h2>' + LOOKS.map(l => `<div class="r"><b>${l.name}</b>${['Yes', 'No', 'Redo'].map(v => `<button type="button" data-k="${l.k}" data-v="${v}" class="${VERD[l.k] === v ? 'on' : ''}">${v}</button>`).join('')}</div>`).join('')
      + `<textarea readonly>${log()}</textarea><div class="a"><button type="button" id="pcmCopy">Copy</button><button type="button" id="pcmBack">Back</button></div>`; };
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'pcmRes') { paint(); sheet.hidden = false; return; }
    LI = +b.dataset.i; try { localStorage.setItem('pcm-look', LOOKS[LI].k); } catch (x) {} paint(); });
  sheet.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { VERD[b.dataset.k] = b.dataset.v; try { localStorage.setItem('pcm-verdicts', JSON.stringify(VERD)); } catch (x) {} paint(); return; }
    if (b.id === 'pcmBack') { sheet.hidden = true; return; }
    if (b.id === 'pcmCopy') { const t = log(), done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => { sheet.querySelector('textarea').select(); document.execCommand('copy'); done(); });
      else { sheet.querySelector('textarea').select(); document.execCommand('copy'); done(); } } });
  paint();
  const start = () => { if (typeof run === 'undefined' || !run) { setTimeout(start, 200); return; } ['intro', 'win', 'shop', 'over', 'rackSheet', 'menuSheet'].forEach(id => { const e = $(id); if (e) e.hidden = true; }); fresh(); };
  if (document.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', () => setTimeout(start, 300));
})();
