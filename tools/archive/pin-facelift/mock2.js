// Pin facelift, round 2 picks (15 December; since 14:13 the redos: Josh's fifteen redrawn, shown first, the lane at 9x18): every pin type made of its thing (take A) in a copy of Grown pins (tools/pin-facelift/build2.js).
// Top bar: All pins (a sheet over the game: tap a pin to ask for a redo) / Counter / Lane, then Today or New, then the lane size.
// Bottom bar: step through pages or sets; Results with Copy. Pairs are made here from the two halves, as the game splits them.
(function () {
  const D = window.PF2, T = D.types, ALT = D.alts, TYPES = Object.keys(T);
  const S = { view: 'all', art: 'new', lane: 9, page: 0, set: 0 };
  try { Object.assign(S, JSON.parse(localStorage.getItem('pf2b-at') || '{}')); } catch (e) {}
  const P = { redo: {}, anchor: '', lane: '', tags: '' }; try { Object.assign(P, JSON.parse(localStorage.getItem('pf2b-picks') || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem('pf2b-at', JSON.stringify(S)); localStorage.setItem('pf2b-picks', JSON.stringify(P)); } catch (e) {} };
  const IMG = {}, all = Object.assign({}, T, ALT);
  const ready = Promise.all(Object.keys(all).flatMap(t => ['shop', 'l9', 'l12'].map(z => new Promise(r => { const im = new Image(); im.onload = r; im.onerror = r; im.src = all[t][z]; IMG[t + '/' + z] = im; }))));
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const isNew = () => S.art === 'new';
  const known = k => !!k && k.split('+').every(t => T[t]) && k.split('+').length <= 2;

  // a pair: one whole Plain pin silhouette (so shoulders and necks meet), its left half filled row by row from the first type's left half,
  // its right half from the second type's right half, the outline redrawn in one colour and a 1px dark seam inside the body only
  // (round 2 reviews: spliced halves with their own outlines read as a broken sprite)
  const PAIRC = {}, OUTC = [42, 22, 14, 255];
  const data = im => { const c = mkc(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0); return q.getImageData(0, 0, c.width, c.height); };
  const ext = (I, y) => { let x0 = -1, x1 = -1; for (let x = 0; x < I.width; x++) if (I.data[(y * I.width + x) * 4 + 3] >= 128) { if (x0 < 0) x0 = x; x1 = x; } return [x0, x1]; };
  function sprite(k, z) {
    if (!k.includes('+')) return IMG[k + '/' + z];
    const id = k + '/' + z; if (PAIRC[id]) return PAIRC[id];
    const [a, b] = k.split('+'), M = data(IMG['plain/' + z]), A = data(IMG[a + '/' + z]), B = data(IMG[b + '/' + z]);
    const W = M.width, H = M.height, out = new ImageData(W, H);
    const fill = (I, y, x, x0, x1, right) => {   // the source pixel at the same height and the same place across its own half, inner pixels only
      const ys = Math.min(I.height - 1, Math.round(y * I.height / H)), [s0, s1] = ext(I, ys); if (s0 < 0) return null;
      const sm = (s0 + s1) / 2, m = (x0 + x1) / 2, t = right ? (x - m) / Math.max(.5, x1 - m) : (m - x) / Math.max(.5, m - x0);
      let sx = Math.round(right ? sm + t * (s1 - sm) : sm - t * (sm - s0)); sx = Math.min(s1 - 1, Math.max(s0 + 1, sx));
      const j = (ys * I.width + sx) * 4; return I.data[j + 3] >= 128 ? I.data.slice(j, j + 4) : null;
    };
    for (let y = 0; y < H; y++) {
      const [x0, x1] = ext(M, y); if (x0 < 0) continue; const m = (x0 + x1) / 2;
      for (let x = x0; x <= x1; x++) {
        const i = (y * W + x) * 4; if (M.data[i + 3] < 128) continue;
        const edge = x === x0 || x === x1 || y === 0 || y === H - 1 || M.data[((y - 1) * W + x) * 4 + 3] < 128 || M.data[((y + 1) * W + x) * 4 + 3] < 128;
        if (edge) { out.data.set(OUTC, i); continue; }
        if (z === 'shop' && Math.abs(x - m) < .6 && y > 2 && y < H - 2) { out.data.set(OUTC, i); continue; }   // the seam on the counter only: on the lane it ate the middle of a 12 px pin (the bots)
        const c = x < m ? fill(A, y, x, x0, x1, false) : fill(B, y, x, x0, x1, true);
        out.data.set(c || M.data.slice(i, i + 4), i);
      }
    }
    const c = mkc(W, H); c.getContext('2d').putImageData(out, 0, 0); return PAIRC[id] = c;
  }

  // the shop, rack and card pin: drawn 1:1 at H40 (the counter), scaled with H elsewhere, on the same base line
  const BIG = {}, bigPin0 = window.bigPin;
  window.bigPin = bigPin = function (H, key, pw, opt) {
    const sp = bigPin0(H, key, pw, opt);
    if (!isNew() || !known(key) || (pw && pw.length)) return sp;
    const id = key + H; if (BIG[id]) return BIG[id];
    const im = sprite(key, 'shop'), s = Math.max(12, Math.round(H)) / 40, w = Math.round(im.width * s), h = Math.round(im.height * s);
    const W = Math.max(sp.w, w + 2), c = mkc(W, sp.h), q = c.getContext('2d'); q.imageSmoothingEnabled = false;
    q.drawImage(im, Math.round((W - w) / 2), sp.base - h + 1, w, h);
    return BIG[id] = { cv: c, w: W, h: sp.h, base: sp.base, baseHW: Math.max(2, (T[key.split('+')[0]].bhw || w * .42) * s) };
  };
  const LANES = new Set(), pinKey0 = window.pinKey;
  window.pinKey = pinKey = function (o, kind, it) {
    if (isNew() && known(kind) && !pwOf(it).length) {
      LANES.add(o); const tag = 'n' + S.lane;
      if (!o.pins[kind] || o.pins[kind]._pf !== tag) {
        const im = sprite(kind, 'l' + S.lane), c = mkc(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); c._pf = tag;
        o.pins[kind] = c; o.pins[kind + 'r'] = turned(c, false); o.pins[kind + 'l'] = turned(c, true);
      }
      return kind;
    }
    return pinKey0(o, kind, it);
  };
  const up0 = window.drawPinUp;
  window.drawPinUp = drawPinUp = function (o, cm, K, X, Y) {
    const s = o.pins[K]; if (!s || s.width !== 12) return up0(o, cm, K, X, Y);
    if (cm.id === 'lane') { px(c, X - 4, Y, 9, 2, o.shadow); c.save(); c.globalAlpha = .2; c.translate(0, 2 * Y + 2); c.scale(1, -1); c.drawImage(s, X - 6, Y - 23); c.restore(); c.drawImage(s, X - 6, Y - 23); }
    else { px(c, X - 4, Y + 4, 10, 3, o.shadow); c.drawImage(s, X - 6, Y - 16); }
  };
  const body0 = window.drawPinBody;
  window.drawPinBody = drawPinBody = function (o, cm, p, X, Y) {
    if (p.down && !p.bolt) { const K = pinKey(o, p.kind, p.item), s = o.pins[K]; if (s && s.width === 12) { c.drawImage(o.pins[K + (Math.cos(p.ang) < 0 ? 'l' : 'r')], X - 12, Y - (cm.id === 'lane' ? 9 : 5)); return; } }
    return body0(o, cm, p, X, Y);
  };
  const flush = () => { for (const k in BIG) delete BIG[k]; for (const k in PICU) delete PICU[k]; for (const k in PCACHE) delete PCACHE[k];
    for (const o of LANES) for (const k of Object.keys(o.pins)) if (known(k.replace(/[rl]$/, '')) || known(k)) delete o.pins[k]; };

  // sets for the counter and the lane: every type once, five on the counter, ten on the lane; the last sets are pairs
  const NONPLAIN = TYPES.filter(t => t !== 'plain');
  const PAIRS = ['runner+fuse', 'huddle+bomb', 'glass+crown', 'lantern+anchor', 'target+twin', 'pennant+doubles', 'kick+fading', 'mirror+furnace', 'echo+prize', 'quick+slow'];
  // Josh's redos (15 December, 14:13), redrawn: first in the grid, and on the first two lane racks (the second with five kept pins they sat close to)
  const REDONE = ['king', 'runaway', 'tall', 'gutter', 'furnace', 'forfeit', 'doubles', 'dwood', 'openf', 'rake', 'edge', 'quick', 'head', 'toll', 'kick'];
  const GRID = REDONE.concat(TYPES.filter(t => !REDONE.includes(t)));
  const LANE_SETS = [REDONE.slice(0, 10), REDONE.slice(10).concat(['bomb', 'burner', 'landslide', 'slow', 'pull'])]; for (let i = 0; i < NONPLAIN.length; i += 10) LANE_SETS.push(NONPLAIN.slice(i, i + 10)); LANE_SETS.push(PAIRS.slice());
  while (LANE_SETS[LANE_SETS.length - 2].length < 10) LANE_SETS[LANE_SETS.length - 2].push('plain');
  const COUNTER_SETS = []; for (let i = 0; i < NONPLAIN.length; i += 5) COUNTER_SETS.push(NONPLAIN.slice(i, i + 5));
  const pname = t => t.includes('+') ? t.split('+').map(pname).join(' + ') : t === 'plain' ? 'Plain' : (PINS[t] ? PINS[t].name.replace(/ pin$/, '') : t);
  const ANCH = [['anchor', 'Grey-blue iron (round 1)'], ['anchor-blue', 'Royal blue, white rivets'], ['anchor-steel', 'Pale steel, gold anchor']];
  const PAGES = Math.ceil(GRID.length / 12);   // the last questions (Anchor, lane size, tags) were answered at 14:13

  const st = document.createElement('style');
  st.textContent = `#pfTop,#pfBot{position:fixed;left:0;right:0;z-index:90;padding:3px 4px;background:rgba(26,17,12,.97)}
#pfTop{top:0;border-bottom:1px solid #4a3020}#pfBot{bottom:0;border-top:1px solid #4a3020;padding-bottom:max(3px,env(safe-area-inset-bottom))}
.pfRow{display:flex;gap:4px;align-items:stretch}.pfRow button{flex:1;min-width:0;min-height:36px;border-radius:7px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 11.5px Jost,sans-serif;padding:1px 2px;line-height:1.05}
.pfRow button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}.pfRow button:disabled{opacity:.3}
.pfRow .nm{flex:2.6;min-width:0;display:flex;align-items:center;justify-content:center;color:#f3e2b8;font:600 12.5px/1.1 Jost,sans-serif;text-align:center}
.pfRow .ar{flex:none;width:36px;font-size:18px}.pfRow .rs{flex:1.3;background:#3a2414}
.pfRow .seg{display:flex;flex:3;gap:0}.pfRow .seg.s2{flex:2}.pfRow .seg button{border-radius:0}.pfRow .seg button:first-child{border-radius:7px 0 0 7px}.pfRow .seg button:last-child{border-radius:0 7px 7px 0}.pfRow .seg button+button{border-left:0}
#pfGrid{position:fixed;left:0;right:0;top:43px;bottom:43px;z-index:89;background:#1a110c;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:4px;padding:4px;box-sizing:border-box}
#pfGrid[hidden]{display:none!important}#pfGrid.last{display:flex;flex-direction:column;gap:8px;padding:8px}
.pc{position:relative;border:2px solid #2a1c14;border-radius:8px;background:#2a1c14;display:flex;flex-direction:column;min-height:0;overflow:hidden;padding:0;color:#f3e2b8;font:600 10.5px Jost,sans-serif}
.pc .ct{flex:1;min-height:0;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(#3b2a20,#2c1f18);border-bottom:3px solid #5a3e2a;padding-bottom:2px}
.pc .ln{display:flex;gap:5px;justify-content:center;align-items:flex-end;padding:4px 0 3px;background:repeating-linear-gradient(90deg,#c89a5f 0 9px,#bd8f55 9px 10px)}
.pc .nm{padding:2px 2px 3px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pc.nw{border-color:#5a7a9a}.pc.redo{border-color:#f0c050}.pc.redo .nm{background:#f0c050;color:#2a160e}.pc.redo .nm::before{content:'Redo · '}
.pc img,.qa img{image-rendering:pixelated;display:block}
.q{background:#2a1c14;border-radius:8px;padding:6px;color:#f3e2b8;font:600 13px Jost,sans-serif}.q h3{margin:0 0 5px;font:600 13px Jost,sans-serif}
.q .opts{display:flex;gap:5px}.q .opts button{flex:1;min-width:0;border-radius:7px;border:2px solid #4a3020;background:#1a110c;color:#f3e2b8;font:600 11px Jost,sans-serif;padding:4px 2px}
.q .opts button.on{border-color:#f0c050;background:#3a2a14}
.qa{display:flex;flex-direction:column;align-items:center;gap:3px}.qa .ln{display:flex;gap:4px;align-items:flex-end;padding:3px 6px;background:repeating-linear-gradient(90deg,#c89a5f 0 9px,#bd8f55 9px 10px);border-radius:4px}
#pfSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.97);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}
#pfSheet[hidden]{display:none}#pfSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}
#pfSheet textarea{flex:1;min-height:0;background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#pfSheet .a{display:flex;gap:8px}#pfSheet .a button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 15px Jost,sans-serif}`;
  document.head.appendChild(st);
  const top = document.createElement('div'); top.id = 'pfTop'; const bot = document.createElement('div'); bot.id = 'pfBot';
  const grid = document.createElement('div'); grid.id = 'pfGrid'; grid.hidden = true;
  const sheet = document.createElement('div'); sheet.id = 'pfSheet'; sheet.hidden = true;
  document.body.append(grid, top, bot, sheet);

  const img = (t, z, sc) => { const im = sprite(t, z), src = im.toDataURL ? im.toDataURL() : im.src; return `<img src="${src}" style="width:${im.width * sc}px;height:${im.height * sc}px" alt="">`; };
  function gridPage() {
    grid.className = ''; grid.hidden = false;
    if (S.page >= PAGES) {
      grid.className = 'last';
      const an = ANCH.map(([k, n]) => `<button type="button" class="${P.anchor === k ? 'on' : ''}" data-an="${k}"><div class="qa">${img(k, 'shop', 2)}<div class="ln">${img('bomb', 'l12', 2)}${img(k, 'l12', 2)}${img('bomb', 'l9', 2)}${img(k, 'l9', 2)}</div>${n}</div></button>`).join('');
      const ch = (k, v, n) => `<button type="button" class="${P[k] === v ? 'on' : ''}" data-${k}="${v}">${n}</button>`;
      grid.innerHTML = `<div class="q"><h3>Anchor, beside Bomb on the lane</h3><div class="opts">${an}</div></div>
<div class="q"><h3>Lane pin size</h3><div class="opts">${ch('lane', '9x18', 'Today’s 9x18')}${ch('lane', '12x24', 'Bigger 12x24')}</div></div>
<div class="q"><h3>Uncommon and rare name tags</h3><div class="opts">${ch('tags', 'foil', 'Steel and gold foil')}${ch('tags', 'plate', 'Coloured plate')}${ch('tags', 'later', 'Not yet')}</div></div>`;
      return;
    }
    grid.innerHTML = GRID.slice(S.page * 12, S.page * 12 + 12).map(t => `<button type="button" class="pc${P.redo[t] ? ' redo' : ''}${REDONE.includes(t) ? ' nw' : ''}" data-t="${t}"><span class="ct">${img(t, 'shop', 2)}</span><span class="ln">${img(t, 'l12', 2)}${img(t, 'l9', 2)}</span><span class="nm">${pname(t)}</span></button>`).join('');
  }
  function bars() {
    const seg = (k, v, n, dis) => `<button type="button" data-${k}="${v}" class="${S[k] == v ? 'on' : ''}"${dis ? ' disabled' : ''}>${n}</button>`, g = S.view === 'all';
    top.innerHTML = `<div class="pfRow"><span class="seg">${seg('view', 'all', 'All pins')}${seg('view', 'counter', 'Counter')}${seg('view', 'lane', 'Lane')}</span><span class="seg s2">${seg('art', 'today', 'Today', g)}${seg('art', 'new', 'New', g)}</span><span class="seg s2">${seg('lane', 9, '9x18', S.view === 'counter')}${seg('lane', 12, '12x24', S.view === 'counter')}</span></div>`;
    let label;
    if (g) label = S.page === 0 ? 'Redrawn 1–12 · tap to redo again' : S.page === 1 ? 'Redrawn 13–15, then kept pins' : `Kept pins · tap to redo`;
    else if (S.view === 'counter') label = `Counter ${S.set % COUNTER_SETS.length + 1} of ${COUNTER_SETS.length}`;
    else { const i = S.set % LANE_SETS.length; label = i === LANE_SETS.length - 1 ? 'Lane: pairs' : i < 2 ? `Lane: redrawn ${i + 1} of 2` : `Lane ${i + 1} of ${LANE_SETS.length - 1}`; }
    bot.innerHTML = `<div class="pfRow"><button type="button" class="ar" data-b="-1" aria-label="Previous">‹</button><span class="nm">${label}</span><button type="button" class="ar" data-b="1" aria-label="Next">›</button><button type="button" class="rs" data-r="1">Results</button></div>`;
  }
  const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
  const item = k => { const [a, b] = k.split('+'); const it = newItem(a); if (b) Object.assign(it, { t2: b, lv2: 1 }); return it; };
  function show() {
    flush(); keep(); bars();
    if (S.view === 'all') { gridPage(); return; }
    grid.hidden = true;
    const ls = LANE_SETS[S.set % LANE_SETS.length];
    if (S.view === 'counter') { const cs = COUNTER_SETS[S.set % COUNTER_SETS.length]; run.rack = run.rack.map((it, i) => item(PAIRS[i % PAIRS.length])); run.pinOffers = cs.map(mk); run.cash = 99; composeOffers(); }
    else run.rack = run.rack.map((it, i) => item(ls[i % ls.length]));
    ['intro', 'win'].forEach(id => { const e = $(id); if (e) e.hidden = true; });
    if (S.view === 'lane') { if (!$('shop').hidden) COUNTER.hide && COUNTER.hide(); $('shop').hidden = true; run.game = 0; startGame(); if (!$('intro').hidden) $('introGo').click(); }
    else showShop();
  }
  function log() {
    const L = ['Pin facelift round 2, redrawn pins · ' + new Date().toISOString().slice(0, 16).replace('T', ' ')];
    const r = REDONE.filter(t => P.redo[t]).map(pname); L.push('Redo again: ' + (r.length ? r.join(', ') : 'none') + ` (${REDONE.length - r.length} of ${REDONE.length} redrawn kept)`);
    const o = TYPES.filter(t => !REDONE.includes(t) && P.redo[t]).map(pname); if (o.length) L.push('Also redo: ' + o.join(', '));
    return L.join('\n');
  }
  top.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.view) S.view = b.dataset.view; else if (b.dataset.art) S.art = b.dataset.art; else if (b.dataset.lane) S.lane = +b.dataset.lane;
    show();
  });
  grid.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { const t = b.dataset.t; if (P.redo[t]) delete P.redo[t]; else P.redo[t] = 1; }
    else if (b.dataset.an) P.anchor = P.anchor === b.dataset.an ? '' : b.dataset.an;
    else if (b.dataset.lane) P.lane = P.lane === b.dataset.lane ? '' : b.dataset.lane;
    else if (b.dataset.tags) P.tags = P.tags === b.dataset.tags ? '' : b.dataset.tags;
    keep(); gridPage();
  });
  const results = () => { sheet.innerHTML = `<h2>Results</h2><textarea readonly>${log()}</textarea><div class="a"><button type="button" id="pfCopy">Copy</button><button type="button" id="pfBack">Back</button></div>`; sheet.hidden = false; };
  bot.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r) return results();
    const d = +b.dataset.b;
    if (S.view === 'all') S.page = (S.page + d + PAGES) % PAGES;
    else { const n = S.view === 'counter' ? COUNTER_SETS.length : LANE_SETS.length; S.set = ((S.set % n) + d + n) % n; }
    show();
  });
  sheet.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'pfBack') { sheet.hidden = true; return; }
    if (b.id === 'pfCopy') { const t = log(), done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
      const fb = () => { sheet.querySelector('textarea').select(); document.execCommand('copy'); done(); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, fb); else fb(); }
  });
  window.PF2API = { S, P, show, log, LANE_SETS, COUNTER_SETS, PAIRS, sprite };
  ready.then(() => setTimeout(show, 300));
})();
