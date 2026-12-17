// Round 6 art picks (17 December; Josh, after round 5: "Let's do all of those"): Arrow drawn again (six takes), the Mop bucket on the lane (three)
// and Duckpin's little pins (two drawn, one cut from his Duckpin pick), in a copy of Grown pins. Same page as round 5 (mock-r5.js): tap a take's
// picture to show it in the game, Yes/No per take, notes, Results with Copy. The bucket and the little pins only show on the lane in a Mop bucket
// game or when a Duckpin falls, so their Choose pages show them at lane size on a strip of lane. Built by tools/pin-facelift/build-r6.js.
(function () {
  const D = window.R6, PA = window.PINART_PAIR;
  const PINT = ['arrow'];
  const PAGES = PINT.concat(['bucket', 'ducks']);
  const NAMES = { 'q-00': 'Birch, archery arrow', 'q-03': 'Slate, red arrow', 'q-04': 'Cream, red arrowheads', 'q-06': 'Mustard, green fletching',
    'q-08': 'Green, gold arrowhead', 'q-14': 'Pale pink, crimson arrow', 'h-00': 'Yellow, with a wringer', 'h-03': 'Grey steel, with water',
    'h-04': 'Yellow, mop head over the rim', 'h-06': 'Drawn: sky blue', 'h-08': 'Drawn: cream, red band', 'from-duckpin': 'Your Duckpin, shrunk' };
  const takes = t => t === 'bucket' || t === 'ducks' ? Object.keys(D[t]) : Object.keys(D.pins).filter(k => k.startsWith(t + '~')).map(k => k.split('~')[1]);
  const LANE_SETS = [['arrow', 'huddle', 'doubles', 'shield', 'bench', 'target', 'pull', 'spare', 'respot', 'plain'],
    ['arrow+plain', 'huddle+arrow', 'arrow+spare', 'target+arrow', 'arrow+respot', 'bench+arrow', 'arrow+duckpin', 'pull+arrow', 'arrow+wreath', 'split+arrow']];
  const COUNTER_SETS = [['arrow', 'spare', 'respot', 'target']];
  const S = { view: 'pick', page: 0, set: 0 }; try { Object.assign(S, JSON.parse(localStorage.getItem('r6art-at') || '{}')); } catch (e) {}
  const P = { show: {}, v: {}, notes: '' }; try { Object.assign(P, JSON.parse(localStorage.getItem('r6art-picks') || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem('r6art-at', JSON.stringify(S)); localStorage.setItem('r6art-picks', JSON.stringify(P)); } catch (e) {} };
  const pname = t => t === 'bucket' ? 'Mop bucket' : t === 'ducks' ? 'Duckpin’s little pins' : t === 'plain' ? 'Plain' : PINS[t].name.replace(/ pin$/, '');
  const shown = t => P.show[t] === undefined ? takes(t)[0] : P.show[t];   // '' = today's

  // pins: the takes' sprites as ImageData, asked for by the game's pin art in place of today's
  const DATA = {};
  const ready = Promise.all(Object.entries(D.pins).flatMap(([k, v]) => ['shop', 'l9'].map(z => new Promise(r => { const im = new Image(); im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const q = c.getContext('2d'); q.drawImage(im, 0, 0); DATA[k + '/' + z] = q.getImageData(0, 0, c.width, c.height); r(); }; im.onerror = r; im.src = v[z]; }))));
  window.PINART_RAW = (t, z) => { if (!PINT.includes(t)) return null; const c = shown(t); return c ? DATA[t + '~' + c + '/' + z] : null; };
  // the bucket and the little pins: today's drawings kept, the shown take put in their place (BUCKETS, DUCKS: the game's sprite caches)
  const OLD = { bucket: bucketSpr(), ducks: duckSpr() }, IM = { bucket: {}, ducks: {} };
  ['bucket', 'ducks'].forEach(t => Object.entries(D[t]).forEach(([k, v]) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); IM[t][k] = c; objSync(); }; im.src = v.lane; }));
  const objSync = () => { const b = shown('bucket'), d = shown('ducks'); BUCKETS = b && IM.bucket[b] ? IM.bucket[b] : OLD.bucket; DUCKS = d && IM.ducks[d] ? IM.ducks[d] : OLD.ducks; };

  const img = (I, sc) => { let c = I; if (!(I instanceof HTMLCanvasElement)) { c = document.createElement('canvas'); c.width = I.width; c.height = I.height; c.getContext('2d').putImageData(I, 0, 0); }
    return `<img src="${c.toDataURL()}" style="width:${c.width * sc}px;height:${c.height * sc}px" alt="">`; };
  const pinSp = (t, c, z) => c ? DATA[t + '~' + c + '/' + z] : (() => { const s0 = P.show[t]; P.show[t] = ''; PA.flush(); const a = PA.art(t, z); P.show[t] = s0; PA.flush(); return a; })();

  const st = document.createElement('style');
  st.textContent = `#pfTop,#pfBot{position:fixed;left:0;right:0;z-index:90;padding:3px 4px;background:rgba(26,17,12,.97)}
#pfTop{top:0;border-bottom:1px solid #4a3020}#pfBot{bottom:0;border-top:1px solid #4a3020;padding-bottom:max(3px,env(safe-area-inset-bottom))}
.pfRow{display:flex;gap:4px;align-items:stretch}.pfRow button{flex:1;min-width:0;min-height:36px;border-radius:7px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 12px Jost,sans-serif;padding:1px 2px;line-height:1.05}
.pfRow button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}
.pfRow .nm{flex:2.6;min-width:0;display:flex;align-items:center;justify-content:center;color:#f3e2b8;font:600 12.5px/1.1 Jost,sans-serif;text-align:center}
.pfRow .ar{flex:none;width:36px;font-size:18px}.pfRow .rs{flex:1.3;background:#3a2414}
.pfRow .seg{display:flex;flex:1;gap:0}.pfRow .seg button{border-radius:0}.pfRow .seg button:first-child{border-radius:7px 0 0 7px}.pfRow .seg button:last-child{border-radius:0 7px 7px 0}.pfRow .seg button+button{border-left:0}
#pfGrid{position:fixed;left:0;right:0;top:43px;bottom:43px;z-index:89;background:#1a110c;display:flex;flex-direction:column;gap:4px;padding:5px 6px;box-sizing:border-box;color:#f3e2b8;font:600 13px Jost,sans-serif}
#pfGrid[hidden]{display:none!important}#pfGrid h3{margin:0;font:600 14px Jost,sans-serif;text-align:center}
#pfGrid .tx{margin:0;font:400 11.5px/1.2 Jost,sans-serif;text-align:center;color:#d8c49a}
#pfGrid .opts{flex:1;min-height:0;display:flex;flex-direction:column;gap:4px}
#pfGrid .op{flex:1;min-height:0;border:2px solid #2a1c14;border-radius:8px;background:#2a1c14;display:flex;align-items:center;gap:6px;padding:2px 4px;overflow:hidden}
#pfGrid .op.on{border-color:#f0c050;background:#3a2a14}
#pfGrid .art{display:flex;gap:6px;align-items:flex-end;background:none;border:0;padding:0;cursor:pointer;color:inherit}
#pfGrid .mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font:600 11.5px/1.15 Jost,sans-serif}
#pfGrid .mid small{font-weight:400;color:#c8b088}#pfGrid .op.on .mid span{color:#f0c050}
#pfGrid .yn{display:flex;flex-direction:column;gap:3px}#pfGrid .yn button{min-width:44px;min-height:28px;border-radius:6px;border:1px solid #6a4a30;background:#1a110c;color:#f3e2b8;font:600 12px Jost,sans-serif}
#pfGrid .yn button.y{background:#3f7a3a;border-color:#6ab060}#pfGrid .yn button.n{background:#8a2a20;border-color:#d05040}
#pfGrid .ln{display:flex;gap:3px;align-items:flex-end;padding:2px 4px;background:repeating-linear-gradient(90deg,#c89a5f 0 9px,#bd8f55 9px 10px);border-radius:4px}
#pfGrid img{image-rendering:pixelated;display:block}
#pfGrid .opts.two{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr}#pfGrid .two .op{flex-direction:column;justify-content:space-between;gap:2px;padding:3px}
#pfGrid .two .mid{flex:none;text-align:center}#pfGrid .two .yn{flex-direction:row}#pfGrid .two .yn button{min-height:26px}
#pfSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.97);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:8px;padding:14px;box-sizing:border-box}
#pfSheet[hidden]{display:none}#pfSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}
#pfSheet textarea{background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#pfSheet #pfNotes{height:64px;flex:none;font:14px Jost,sans-serif}#pfSheet #pfLog{flex:1;min-height:0}
#pfSheet .a{display:flex;gap:8px}#pfSheet .a button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 15px Jost,sans-serif}`;
  document.head.appendChild(st);
  const top = document.createElement('div'); top.id = 'pfTop'; const bot = document.createElement('div'); bot.id = 'pfBot';
  const grid = document.createElement('div'); grid.id = 'pfGrid'; grid.hidden = true;
  const sheet = document.createElement('div'); sheet.id = 'pfSheet'; sheet.hidden = true;
  document.body.append(grid, top, bot, sheet);

  function art(t, c) {   // a take's (or today's, c '') pictures for its row
    if (t === 'bucket' || t === 'ducks') { const lane = c ? IM[t][c] : OLD[t], big = c ? `<img src="${D[t][c].big}" style="height:${t === 'bucket' ? 56 : 40}px" alt="">` : img(OLD[t], 3);
      return big + (lane ? `<div class="ln">${img(lane, 3)}${t === 'ducks' ? img(lane, 3) + img(lane, 3) : ''}</div>` : ''); }
    const k = t + '~' + c, near = c ? D.near[k] : [], two = takes(t).length > 4;
    return img(pinSp(t, c, 'shop'), two ? 1 : 2) + `<div class="ln">${img(pinSp(t, c, 'l9'), two ? 2 : 3)}${near.map(n => img(PA.art(n, 'l9'), two ? 2 : 3)).join('')}</div>`;
  }
  function pickPage() {
    grid.hidden = false;
    const t = PAGES[S.page], cs = takes(t), on = shown(t);
    const txt = t === 'bucket' ? 'The Mop bucket boss on the lane.' : t === 'ducks' ? 'They pop up when a Duckpin falls.' : PINS[t].text(1);
    const row = c => { const k = t + '~' + c, v = P.v[k];
      const near = c && D.near[k] ? `<small>beside ${D.near[k].map(pname).join(' and ')}</small>` : '';
      return `<div class="op${on === c ? ' on' : ''}"><button type="button" class="art" data-show="${c}" aria-label="Show ${c ? NAMES[c] : 'today’s'} in the game">${art(t, c)}</button>
        <div class="mid"><span>${c ? NAMES[c] : 'Today’s stand-in'}</span>${near}</div>
        ${c ? `<div class="yn"><button type="button" data-v="yes" data-k="${k}" class="${v === 'yes' ? 'y' : ''}">Yes</button><button type="button" data-v="no" data-k="${k}" class="${v === 'no' ? 'n' : ''}">No</button></div>` : ''}</div>`; };
    grid.innerHTML = `<h3>${pname(t)}${PINT.includes(t) ? ' pin' : ''}</h3><p class="tx">${txt}</p><div class="opts${cs.length > 4 ? ' two' : ''}">${row('')}${cs.map(row).join('')}</div>`;
  }
  function bars() {
    const seg = (v, n) => `<button type="button" data-view="${v}" class="${S.view === v ? 'on' : ''}">${n}</button>`;
    top.innerHTML = `<div class="pfRow"><span class="seg">${seg('pick', 'Choose')}${seg('lane', 'Lane')}${seg('counter', 'Counter')}</span></div>`;
    const label = S.view === 'pick' ? `${pname(PAGES[S.page])} · ${S.page + 1} of ${PAGES.length}`
      : S.view === 'counter' ? `Counter ${S.set % COUNTER_SETS.length + 1} of ${COUNTER_SETS.length}` : S.set % LANE_SETS.length ? 'Lane: pairs' : 'Lane: Arrow';
    bot.innerHTML = `<div class="pfRow"><button type="button" class="ar" data-b="-1" aria-label="Previous">‹</button><span class="nm">${label}</span><button type="button" class="ar" data-b="1" aria-label="Next">›</button><button type="button" class="rs" data-r="1">Results</button></div>`;
  }
  const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
  const item = k => { const [a, b] = k.split('+'); const it = newItem(a); if (b) Object.assign(it, { t2: b, lv2: 1 }); return it; };
  function show() {
    PA.flush(); objSync(); keep(); bars();
    if (S.view === 'pick') { pickPage(); return; }
    grid.hidden = true;
    const ls = LANE_SETS[S.set % LANE_SETS.length];
    if (S.view === 'counter') { const cs = COUNTER_SETS[S.set % COUNTER_SETS.length]; run.rack = run.rack.map((it, i) => item(LANE_SETS[1][i % 10]));
      run.pinOffers = cs.map(mk); run.cash = 99; composeOffers(); }
    else run.rack = run.rack.map((it, i) => item(ls[i % ls.length]));
    ['intro', 'win'].forEach(id => { const e = $(id); if (e) e.hidden = true; });
    if (S.view === 'lane') { if (!$('shop').hidden) COUNTER.hide && COUNTER.hide(); $('shop').hidden = true; run.game = 0; startGame(); if (!$('intro').hidden) $('introGo').click(); }
    else showShop();
  }
  function log() {
    const L = ['Round 6 art: Arrow, the Mop bucket, the little pins · ' + new Date().toISOString().slice(0, 16).replace('T', ' ')];
    for (const t of PAGES) { const cs = takes(t); L.push(`${pname(t)}: ${cs.map(c => `${NAMES[c]} (${c}) ${({ yes: 'Yes', no: 'No' })[P.v[t + '~' + c]] || 'not marked'}`).join('; ')}`); }
    if (P.notes.trim()) L.push('Notes: ' + P.notes.trim().replace(/\s*\n\s*/g, ' / '));
    return L.join('\n');
  }
  top.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.view) S.view = b.dataset.view; show(); });
  grid.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const t = PAGES[S.page];
    if (b.dataset.show !== undefined) P.show[t] = b.dataset.show;
    else if (b.dataset.v) P.v[b.dataset.k] = P.v[b.dataset.k] === b.dataset.v ? undefined : b.dataset.v;
    PA.flush(); objSync(); keep(); pickPage();
  });
  const results = () => { sheet.innerHTML = `<h2>Results</h2><textarea id="pfNotes" placeholder="Notes (go in the log)">${P.notes.replace(/</g, '&lt;')}</textarea><textarea id="pfLog" readonly>${log()}</textarea><div class="a"><button type="button" id="pfCopy">Copy</button><button type="button" id="pfBack">Back</button></div>`; sheet.hidden = false; };
  sheet.addEventListener('input', e => { if (e.target.id === 'pfNotes') { P.notes = e.target.value; keep(); sheet.querySelector('#pfLog').value = log(); } });
  bot.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r) return results();
    const d = +b.dataset.b;
    if (S.view === 'pick') S.page = (S.page + d + PAGES.length) % PAGES.length;
    else { const n = S.view === 'counter' ? COUNTER_SETS.length : LANE_SETS.length; S.set = ((S.set % n) + d + n) % n; }
    show();
  });
  sheet.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'pfBack') { sheet.hidden = true; return; }
    if (b.id === 'pfCopy') { const t = log(), done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
      const fb = () => { sheet.querySelector('#pfLog').select(); document.execCommand('copy'); done(); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, fb); else fb(); }
  });
  window.R6API = { S, P, show, log, PAGES };
  ready.then(() => setTimeout(show, 300));
})();
