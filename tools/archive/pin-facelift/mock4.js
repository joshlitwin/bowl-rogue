// Pin facelift, round 4 picks (15 December, evening; Josh: "Do 4, then 1 and 2"): a copy of Grown pins with the game's own pin art
// (tools/pin-facelift/pinart.js), where the seven look-alikes can be swapped for their redraws (sheet e) and pairs drawn in four looks.
// Top bar: Choose (one page per pin, then pairs) / Lane / Counter. Bottom bar: step through pages or racks; Results with Copy.
(function () {
  const D = window.PF4, PA = window.PINART_PAIR, CFG = window.PF4CFG || {};   // CFG: a later round's types, names, racks and log title (build5.js)
  const TYPES = CFG.types || ['echo', 'burner', 'fading', 'head', 'doubles', 'respot', 'pull'];
  const NAMES = { 'e-00': 'Ochre, sound ripples', 'e-01': 'Violet, two rings', 'e-02': 'Charcoal, big flame', 'e-03': 'Ember orange, flame', 'e-04': 'Brick red, lit match',
    'e-05': 'Mint, fading dashes', 'e-06': 'White, lilac stripes', 'e-07': 'Yellow, chequered band', 'e-08': 'Chequered head, red base', 'e-09': 'Lime, white arrow',
    'e-10': 'Crimson, dice pips', 'e-11': 'Ivory over black', 'e-12': 'Green felt, cue ball', 'e-13': 'Navy, 9-ball', 'e-14': 'Tan, red arrow back', 'e-15': 'Sand, red rope', ...(CFG.names || {}) };
  // what each was taken for in the quizzes (rounds 3 and 4, all five bots), shown beside it on the lane
  const NEAR = { echo: ['mirror', 'glass'], burner: ['bomb', 'furnace'], fading: ['landslide', 'bench'], head: ['pennant', 'gutter'], doubles: ['forfeit', 'plain'], respot: ['landslide', 'veteran'], pull: ['kick', 'slow'], ...(CFG.near || {}) };
  const LOOKN = { halves: 'Halves (today)', collar: 'Collar', cap: 'Head and body', badge: 'Badge' };
  const PAIRS = ['runner+fuse', 'huddle+bomb', 'glass+crown', 'lantern+anchor', 'target+twin', 'pennant+doubles', 'kick+fading', 'mirror+furnace', 'echo+prize', 'quick+slow'];
  const LANE_SETS = CFG.lane || [['echo', 'mirror', 'glass', 'burner', 'bomb', 'fading', 'landslide', 'head', 'pennant', 'gutter'],
    ['doubles', 'forfeit', 'respot', 'veteran', 'landslide', 'pull', 'kick', 'slow', 'furnace', 'plain'], PAIRS];
  const COUNTER_SETS = CFG.counter || [TYPES.slice(0, 5), TYPES.slice(5).concat(['mirror', 'bomb', 'pennant'])];
  const PAIRPAGE = CFG.pairs !== false, PAGES = TYPES.length + (PAIRPAGE ? 1 : 0), KEY = CFG.key || 'pf4';
  const S = { view: 'pick', page: 0, set: 0 }; try { Object.assign(S, JSON.parse(localStorage.getItem(KEY + '-at') || '{}')); } catch (e) {}
  const P = { pick: {}, pairs: '' }; try { Object.assign(P, JSON.parse(localStorage.getItem(KEY + '-picks') || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY + '-at', JSON.stringify(S)); localStorage.setItem(KEY + '-picks', JSON.stringify(P)); } catch (e) {} };
  const pname = t => t === 'plain' ? 'Plain' : PINS[t].name.replace(/ pin$/, '');

  // the candidates' sprites as ImageData, and the game's pin art asked for them in place of today's
  const DATA = {};
  const ready = Promise.all(Object.entries(D).flatMap(([k, v]) => ['shop', 'l9'].map(z => new Promise(r => { const im = new Image(); im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const q = c.getContext('2d'); q.drawImage(im, 0, 0); DATA[k + '/' + z] = q.getImageData(0, 0, c.width, c.height); r(); }; im.onerror = r; im.src = v[z]; }))));
  window.PINART_RAW = (t, z) => { const c = P.pick[t]; return c && c !== 'redo' ? DATA[t + '~' + c + '/' + z] : null; };
  if (P.pairs) PA.set(P.pairs);
  const img = (I, sc) => { const c = document.createElement('canvas'); c.width = I.width; c.height = I.height; c.getContext('2d').putImageData(I, 0, 0); return `<img src="${c.toDataURL()}" style="width:${I.width * sc}px;height:${I.height * sc}px" alt="">`; };
  const sp = (t, c, z) => c ? DATA[t + '~' + c + '/' + z] : PA.art(t, z);   // a candidate's sprite, or today's

  const st = document.createElement('style');
  st.textContent = `#pfTop,#pfBot{position:fixed;left:0;right:0;z-index:90;padding:3px 4px;background:rgba(26,17,12,.97)}
#pfTop{top:0;border-bottom:1px solid #4a3020}#pfBot{bottom:0;border-top:1px solid #4a3020;padding-bottom:max(3px,env(safe-area-inset-bottom))}
.pfRow{display:flex;gap:4px;align-items:stretch}.pfRow button{flex:1;min-width:0;min-height:36px;border-radius:7px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 12px Jost,sans-serif;padding:1px 2px;line-height:1.05}
.pfRow button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}
.pfRow .nm{flex:2.6;min-width:0;display:flex;align-items:center;justify-content:center;color:#f3e2b8;font:600 12.5px/1.1 Jost,sans-serif;text-align:center}
.pfRow .ar{flex:none;width:36px;font-size:18px}.pfRow .rs{flex:1.3;background:#3a2414}
.pfRow .seg{display:flex;flex:1;gap:0}.pfRow .seg button{border-radius:0}.pfRow .seg button:first-child{border-radius:7px 0 0 7px}.pfRow .seg button:last-child{border-radius:0 7px 7px 0}.pfRow .seg button+button{border-left:0}
#pfGrid{position:fixed;left:0;right:0;top:43px;bottom:43px;z-index:89;background:#1a110c;display:flex;flex-direction:column;gap:5px;padding:6px;box-sizing:border-box;color:#f3e2b8;font:600 13px Jost,sans-serif}
#pfGrid[hidden]{display:none!important}#pfGrid h3{margin:0;font:600 14px Jost,sans-serif;text-align:center}
#pfGrid .opts{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:5px}
#pfGrid .op{min-height:0;border:2px solid #2a1c14;border-radius:8px;background:#2a1c14;color:#f3e2b8;font:600 11.5px Jost,sans-serif;padding:3px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:2px;overflow:hidden}
#pfGrid .op.on{border-color:#f0c050;background:#3a2a14}#pfGrid .op.on .n{color:#f0c050}
#pfGrid .row{display:flex;gap:6px;align-items:flex-end;justify-content:center}
#pfGrid .ln{display:flex;gap:4px;align-items:flex-end;padding:3px 6px;background:repeating-linear-gradient(90deg,#c89a5f 0 9px,#bd8f55 9px 10px);border-radius:4px}
#pfGrid img{image-rendering:pixelated;display:block}
#pfSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.97);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}
#pfSheet[hidden]{display:none}#pfSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}
#pfSheet textarea{flex:1;min-height:0;background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#pfSheet .a{display:flex;gap:8px}#pfSheet .a button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 15px Jost,sans-serif}`;
  document.head.appendChild(st);
  const top = document.createElement('div'); top.id = 'pfTop'; const bot = document.createElement('div'); bot.id = 'pfBot';
  const grid = document.createElement('div'); grid.id = 'pfGrid'; grid.hidden = true;
  const sheet = document.createElement('div'); sheet.id = 'pfSheet'; sheet.hidden = true;
  document.body.append(grid, top, bot, sheet);

  function pickPage() {
    grid.hidden = false;
    if (S.page < TYPES.length) {
      const t = TYPES[S.page], cs = Object.keys(D).filter(k => k.startsWith(t + '~')).map(k => k.split('~')[1]), cur = P.pick[t] || '';
      const near = NEAR[t].map(n => img(PA.art(n, 'l9'), 3)).join('');
      const op = (c, n) => `<button type="button" class="op${cur === c ? ' on' : ''}" data-c="${c}"><div class="row">${img(sp(t, c, 'shop'), 2)}<div class="ln">${img(sp(t, c, 'l9'), 3)}${near}</div></div><span class="n">${n}</span></button>`;
      grid.innerHTML = `<h3>${pname(t)} · on the lane beside ${NEAR[t].map(pname).join(', ').replace(/, ([^,]*)$/, ' and $1')}</h3><div class="opts">${op('', 'Today')}${cs.map(c => op(c, NAMES[c])).join('')}<button type="button" class="op${cur === 'redo' ? ' on' : ''}" data-c="redo"><span></span><span class="n">None of these: redo</span><span></span></button></div>`;
    } else {
      const ex = ['huddle+bomb', 'pennant+doubles', 'mirror+furnace'];
      grid.innerHTML = `<h3>Pairs · the first type and the second</h3><div class="opts">${PA.LOOKS.map(l => `<button type="button" class="op${(P.pairs || PA.look) === l ? ' on' : ''}" data-l="${l}"><div class="row">${ex.map(k => img(PA.art(k, 'shop', l), 2)).join('')}</div><div class="ln">${ex.map(k => img(PA.art(k, 'l9', l), 3)).join('')}</div><span class="n">${LOOKN[l]}</span></button>`).join('')}</div>`;
    }
  }
  function bars() {
    const seg = (v, n) => `<button type="button" data-view="${v}" class="${S.view === v ? 'on' : ''}">${n}</button>`;
    top.innerHTML = `<div class="pfRow"><span class="seg">${seg('pick', 'Choose')}${seg('lane', 'Lane')}${seg('counter', 'Counter')}</span></div>`;
    const label = S.view === 'pick' ? (S.page < TYPES.length ? `${pname(TYPES[S.page])} · ${S.page + 1} of ${PAGES}` : `Pairs · ${PAGES} of ${PAGES}`)
      : S.view === 'counter' ? `Counter ${S.set % COUNTER_SETS.length + 1} of ${COUNTER_SETS.length}`
      : LANE_SETS[S.set % LANE_SETS.length].every(k => k.includes('+')) ? 'Lane: pairs' : `Lane ${S.set % LANE_SETS.length + 1} of ${LANE_SETS.filter(x => !x.every(k => k.includes('+'))).length}`;
    bot.innerHTML = `<div class="pfRow"><button type="button" class="ar" data-b="-1" aria-label="Previous">‹</button><span class="nm">${label}</span><button type="button" class="ar" data-b="1" aria-label="Next">›</button><button type="button" class="rs" data-r="1">Results</button></div>`;
  }
  const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
  const item = k => { const [a, b] = k.split('+'); const it = newItem(a); if (b) Object.assign(it, { t2: b, lv2: 1 }); return it; };
  function show() {
    PA.flush(); keep(); bars();
    if (S.view === 'pick') { pickPage(); return; }
    grid.hidden = true;
    const ls = LANE_SETS[S.set % LANE_SETS.length];
    if (S.view === 'counter') { const cs = COUNTER_SETS[S.set % COUNTER_SETS.length]; run.rack = run.rack.map((it, i) => item(PAIRS[i % PAIRS.length])); run.pinOffers = cs.map(mk); run.cash = 99; composeOffers(); }
    else run.rack = run.rack.map((it, i) => item(ls[i % ls.length]));
    ['intro', 'win'].forEach(id => { const e = $(id); if (e) e.hidden = true; });
    if (S.view === 'lane') { if (!$('shop').hidden) COUNTER.hide && COUNTER.hide(); $('shop').hidden = true; run.game = 0; startGame(); if (!$('intro').hidden) $('introGo').click(); }
    else showShop();
  }
  function log() {
    const L = [(CFG.title || 'Pin facelift round 4, look-alikes and pairs') + ' · ' + new Date().toISOString().slice(0, 16).replace('T', ' ')];
    for (const t of TYPES) { const c = P.pick[t]; L.push(`${pname(t)}: ${!c ? 'keep today’s' : c === 'redo' ? 'redo again' : NAMES[c] + ' (' + c + ')'}`); }
    if (PAIRPAGE) L.push('Pairs: ' + LOOKN[P.pairs || PA.look]);
    return L.join('\n');
  }
  top.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.view) S.view = b.dataset.view; show(); });
  grid.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c !== undefined) { const t = TYPES[S.page]; if (b.dataset.c) P.pick[t] = b.dataset.c; else delete P.pick[t]; }
    else if (b.dataset.l) { P.pairs = b.dataset.l; PA.set(P.pairs); }
    PA.flush(); keep(); pickPage();
  });
  const results = () => { sheet.innerHTML = `<h2>Results</h2><textarea readonly>${log()}</textarea><div class="a"><button type="button" id="pfCopy">Copy</button><button type="button" id="pfBack">Back</button></div>`; sheet.hidden = false; };
  bot.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r) return results();
    const d = +b.dataset.b;
    if (S.view === 'pick') S.page = (S.page + d + PAGES) % PAGES;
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
  window.PF4API = { S, P, show, log, LANE_SETS, COUNTER_SETS };
  ready.then(() => setTimeout(show, 300));
})();
