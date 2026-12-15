// Pin facelift picks (14 December): the PixelLab sample pins swapped into a copy of Grown pins (tools/pin-facelift/build.js).
// Top bar: the look (Today or one of four), Shop or Lane, the lane size (9x18 as today or 12x24), Results.
// Bottom bar: step through the nine sample pins (and, last, the lane pin size) and say Yes/No/Redo for the one shown in the look shown; in Name tags, the uncommon/rare tag looks.
(function () {
  const D = window.PF, LOOKS = D.looks, TYPES = D.types;
  const LK = [['today', 'Today'], ['drawn', 'White pin, drawn badge'], ['matA', 'Made of it, take A'], ['matB', 'Made of it, take B'], ['tags', 'Name tags']];
  const TAGS = [['today', 'Today: coloured ring'], ['foil', 'Steel and gold foil'], ['plate', 'Coloured plate, sheen']];   // gem and star marks dropped: they clipped names at 360 (14 December reviews)
  const S = { look: 'drawn', view: 'shop', lane: 9, ti: 1, tag: 'foil' };
  try { Object.assign(S, JSON.parse(localStorage.getItem('pf-at') || '{}')); } catch (e) {}
  const VERD = {}; try { Object.assign(VERD, JSON.parse(localStorage.getItem('pf-verdicts') || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem('pf-at', JSON.stringify(S)); localStorage.setItem('pf-verdicts', JSON.stringify(VERD)); } catch (e) {} };
  const IMG = {};   // look/type/size -> loaded Image
  const ready = Promise.all(Object.keys(LOOKS).flatMap(l => TYPES.flatMap(t => ['shop', 'l9', 'l12'].map(z => new Promise(r => { const im = new Image(); im.onload = r; im.onerror = r; im.src = LOOKS[l][t][z]; IMG[l + '/' + t + '/' + z] = im; })))));
  const art = () => S.look === 'today' || S.look === 'tags' ? null : S.look;
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  // the shop, rack and card pin: the sample drawn 1:1 at H40 (the counter), scaled with H elsewhere, standing on the same base line
  const BIG = {}, bigPin0 = window.bigPin;
  window.bigPin = bigPin = function (H, key, pw, opt) {
    const a = art(), sp = bigPin0(H, key, pw, opt);
    if (!a || !TYPES.includes(key) || (pw && pw.length)) return sp;
    const id = a + key + H; if (BIG[id]) return BIG[id];
    const im = IMG[a + '/' + key + '/shop'], s = Math.max(12, Math.round(H)) / 40, w = Math.round(im.width * s), h = Math.round(im.height * s);
    const W = Math.max(sp.w, w + 2), c = mkc(W, sp.h), q = c.getContext('2d'); q.imageSmoothingEnabled = false;
    q.drawImage(im, Math.round((W - w) / 2), sp.base - h + 1, w, h);
    return BIG[id] = { cv: c, w: W, h: sp.h, base: sp.base, baseHW: Math.max(2, (LOOKS[a][key].bhw || w * .42) * s) };
  };
  // the lane: the sample's 9x18 (as today) or 12x24 sprite and its fallen copies; 12x24 stands on the same spot
  const LANES = new Set();
  const pinKey0 = window.pinKey;
  window.pinKey = pinKey = function (o, kind, it) {
    const a = art();
    if (a && TYPES.includes(kind) && !pwOf(it).length) {
      LANES.add(o); const tag = a + S.lane;
      if (!o.pins[kind] || o.pins[kind]._pf !== tag) {
        const im = IMG[a + '/' + kind + '/l' + S.lane], c = mkc(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); c._pf = tag;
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
  const flush = () => { for (const k in BIG) delete BIG[k]; for (const k in PICU) delete PICU[k]; for (const k in PCACHE) if (TYPES.some(t => k.includes(t))) delete PCACHE[k];
    for (const o of LANES) for (const t of TYPES) { delete o.pins[t]; delete o.pins[t + 'r']; delete o.pins[t + 'l']; } };

  // the uncommon/rare name tags (#shop .ntag.r-u / .r-r), one look at a time
  const TCSS = {
    today: '',
    foil: `#shop .ntag.r-u{background:linear-gradient(180deg,#e4e8ee 0,#b4bec9 46%,#8e9aa8 54%,#c4ccd6 100%);color:#1e2630;box-shadow:inset 0 0 0 1px #5a6674,0 2px 0 rgba(0,0,0,.35)}
#shop .ntag.r-r{background:linear-gradient(100deg,rgba(255,255,255,0) 40%,rgba(255,255,240,.85) 50%,rgba(255,255,255,0) 60%) 120% 0/250% 100% no-repeat,linear-gradient(180deg,#fff0b0 0,#ffd866 46%,#e0a838 54%,#f6cf6a 100%);color:#4a2a04;box-shadow:inset 0 0 0 1px #9a6414,0 2px 0 rgba(0,0,0,.35);animation:rshine 4.5s steps(18) infinite}`,
    plate: `#shop .ntag.r-u{background:linear-gradient(180deg,#2a7a9a 0,#1c5a76 100%);color:#e8f8ff;box-shadow:inset 0 1px 0 #6ac8e8,inset 0 0 0 1px #0c2a38,0 2px 0 rgba(0,0,0,.35)}
#shop .ntag.r-r{background:linear-gradient(100deg,rgba(255,255,255,0) 42%,rgba(255,220,160,.45) 50%,rgba(255,255,255,0) 58%) 120% 0/250% 100% no-repeat,linear-gradient(180deg,#a8382a 0,#7a2014 100%);color:#fff2d8;box-shadow:inset 0 1px 0 #d86a4a,inset 0 0 0 1px #2a0804,0 2px 0 rgba(0,0,0,.35);animation:rshine 5s steps(20) infinite}`,
  };
  const tagSt = document.createElement('style'); document.head.appendChild(tagSt);

  const st = document.createElement('style');
  st.textContent = `#pfTop,#pfBot{position:fixed;left:0;right:0;z-index:90;padding:3px 4px;background:rgba(26,17,12,.96)}
#pfTop{top:0;border-bottom:1px solid #4a3020}#pfBot{bottom:0;border-top:1px solid #4a3020;padding-bottom:max(3px,env(safe-area-inset-bottom))}
.pfRow{display:flex;gap:3px;align-items:stretch}.pfRow button{flex:1;min-width:0;min-height:34px;border-radius:7px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 11px Jost,sans-serif;padding:1px 2px;line-height:1.05}
.pfRow button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}.pfRow button:disabled{opacity:.3}
.pfRow .nm{flex:2.4;min-width:0;display:flex;align-items:center;justify-content:center;color:#f3e2b8;font:600 12px/1.1 Jost,sans-serif;text-align:center}
.pfRow .ar{flex:none;width:28px;font-size:17px}.pfRow .rs{flex:1.3;background:#3a2414}.pfRow .nm.sm{flex:1.6}
.pfRow .seg{display:flex;flex:2;gap:0}.pfRow .seg button{border-radius:0}.pfRow .seg button:first-child{border-radius:7px 0 0 7px}.pfRow .seg button:last-child{border-radius:0 7px 7px 0;border-left:0}
.pfRow .v.on[data-v=Yes]{background:#9fd36a;border-color:#9fd36a}.pfRow .v.on[data-v=No]{background:#e0705a;border-color:#e0705a}.pfRow .v.on[data-v=Redo]{background:#f0c050;border-color:#f0c050}
#pfSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.97);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}
#pfSheet[hidden]{display:none}#pfSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}
#pfSheet textarea{flex:1;min-height:0;background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#pfSheet .a{display:flex;gap:8px}#pfSheet .a button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 15px Jost,sans-serif}`;
  document.head.appendChild(st);
  const top = document.createElement('div'); top.id = 'pfTop'; const bot = document.createElement('div'); bot.id = 'pfBot';
  const sheet = document.createElement('div'); sheet.id = 'pfSheet'; sheet.hidden = true;
  document.body.append(top, bot, sheet);
  // the game keeps the whole screen (its layout overflows if it is squeezed); the bars lie over the shop's money strip and its buttons, which the picks don't need

  const pname = t => PINS[t] ? PINS[t].name : t;
  const lname = l => (LK.find(x => x[0] === l) || [, l])[1], tname = k => TAGS.find(x => x[0] === k)[1];
  function log() {
    const L = ['Pin facelift picks · ' + new Date().toISOString().slice(0, 16).replace('T', ' ')];
    for (const [l] of LK.slice(1, 5)) { const r = TYPES.filter(t => VERD[l + '/' + t]).map(t => pname(t) + ' ' + VERD[l + '/' + t]); if (r.length) L.push(lname(l) + ': ' + r.join('; ')); }
    const lz = ['9x18', '12x24'].filter(z => VERD['lane/' + z]).map(z => z + ' ' + VERD['lane/' + z]); if (lz.length) L.push('Lane size: ' + lz.join('; '));
    const tg = TAGS.filter(([k]) => VERD['tag/' + k]).map(([k, n]) => n + ' ' + VERD['tag/' + k]); if (tg.length) L.push('Name tags: ' + tg.join('; '));
    if (L.length === 1) L.push('(nothing picked yet)');
    return L.join('\n');
  }
  const NI = TYPES.length;   // the stepper's last item is the lane size itself
  function bars() {
    const isTags = S.look === 'tags', seg = (k, v, n, dis) => `<button type="button" data-${k}="${v}" class="sg${S[k === 'w' ? 'view' : 'lane'] == v ? ' on' : ''}"${dis ? ' disabled' : ''}>${n}</button>`;
    top.innerHTML = `<div class="pfRow"><button type="button" class="ar" data-a="-1" aria-label="Previous look">‹</button><span class="nm">${lname(S.look)}</span><button type="button" class="ar" data-a="1" aria-label="Next look">›</button>
<span class="seg">${seg('w', 'shop', 'Shop')}${seg('w', 'lane', 'Lane', isTags)}</span><span class="seg">${seg('z', 9, '9x18', isTags)}${seg('z', 12, '12x24', isTags)}</span></div>`;
    let key, label;
    if (isTags) { key = 'tag/' + S.tag; label = tname(S.tag); }
    else if (S.ti >= NI) { key = 'lane/' + (S.lane === 9 ? '9x18' : '12x24'); label = `Lane pin ${S.lane === 9 ? '9x18' : '12x24'}`; }
    else if (S.look === 'today') { key = null; label = pname(TYPES[S.ti]) + ' today'; }
    else { key = S.look + '/' + TYPES[S.ti]; label = pname(TYPES[S.ti]); }
    const vd = !key ? '<span class="nm"></span>' : ['Yes', 'No', 'Redo'].map(v => `<button type="button" class="v${VERD[key] === v ? ' on' : ''}" data-v="${v}" data-k="${key}">${v}</button>`).join('');
    bot.innerHTML = `<div class="pfRow"><button type="button" class="ar" data-b="-1" aria-label="Previous">‹</button><span class="nm sm">${label}</span><button type="button" class="ar" data-b="1" aria-label="Next">›</button>${vd}<button type="button" class="rs" data-a="res">Results</button></div>`;
    tagSt.textContent = TCSS[isTags ? S.tag : 'foil'] || '';
  }
  const mk = t => ({ kind: 'pin', t, name: PINS[t].name, text: PINS[t].text(1), cost: PINS[t].cost || 3, bought: false });
  const COUNTER_SET = ['bomb', 'lantern', 'glass', 'anchor', 'runner'], TAG_SET = ['lantern', 'anchor', 'glass', 'crown', 'pennant'];
  function show() {
    flush(); keep();
    run.rack = run.rack.map((it, i) => newItem(i < TYPES.length ? TYPES[i] : 'plain'));
    // the counter shows the pin being judged among the others
    let set = COUNTER_SET.slice(); const t = TYPES[Math.min(S.ti, NI - 1)];
    if (S.look === 'tags') set = TAG_SET; else if (!set.includes(t)) set[4] = t;
    run.pinOffers = set.map(mk); run.cash = 99; composeOffers();
    ['intro', 'win'].forEach(id => { const e = $(id); if (e) e.hidden = true; });
    if (S.view === 'lane' && S.look !== 'tags') {
      if (!$('shop').hidden) COUNTER.hide && COUNTER.hide();
      $('shop').hidden = true; run.game = 0; startGame(); if (!$('intro').hidden) $('introGo').click();
    } else showShop();
    bars();
  }
  top.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a && b.dataset.a !== 'res') { const i = LK.findIndex(x => x[0] === S.look); S.look = LK[(i + +b.dataset.a + LK.length) % LK.length][0]; if (S.look === 'tags') S.view = 'shop'; return show(); }
    if (b.dataset.w) { S.view = b.dataset.w; return show(); }
    if (b.dataset.z) { S.lane = +b.dataset.z; return show(); }
    if (b.dataset.a === 'res') return results();
  });
  const results = () => { sheet.innerHTML = `<h2>Results</h2><textarea readonly>${log()}</textarea><div class="a"><button type="button" id="pfCopy">Copy</button><button type="button" id="pfBack">Back</button></div>`; sheet.hidden = false; };
  bot.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'res') return results();
    if (b.dataset.b) { const d = +b.dataset.b; if (S.look === 'tags') { const i = TAGS.findIndex(x => x[0] === S.tag); S.tag = TAGS[(i + d + TAGS.length) % TAGS.length][0]; } else S.ti = (S.ti + d + NI + 1) % (NI + 1); return show(); }
    if (b.dataset.v) { const k = b.dataset.k; VERD[k] = VERD[k] === b.dataset.v ? undefined : b.dataset.v; if (!VERD[k]) delete VERD[k]; keep(); bars(); }
  });
  sheet.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'pfBack') { sheet.hidden = true; return; }
    if (b.id === 'pfCopy') { const t = log(), done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
      const fb = () => { sheet.querySelector('textarea').select(); document.execCommand('copy'); done(); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, fb); else fb(); }
  });
  window.PFAPI = { S, show, log, VERD };
  ready.then(() => setTimeout(show, 300));
})();
