// Boss intro mock (14 December): the game's boss card (the intro sheet before a boss game) with the boss's 64 px PixelLab mascot drawn over
// the card's dark box; the card's own picture is not drawn behind it (Josh, 14 December: "lose the illustration underneath"). Injected into a copy of Grown pins by tools/boss-intro/build.js.
// Top bar: step through the 16 bosses, Results. Bottom: Today (the card as the game draws it) or one of the takes, and Yes/No/Redo for the take shown.
(function () {
  const D = window.BIM; let BI = 0, TI = 1;
  try { const a = JSON.parse(localStorage.getItem('bim-at') || '{}'); if (a.b >= 0 && a.b < D.length) BI = a.b; if (a.t >= 0) TI = a.t; } catch (e) {}
  const VERD = {}; try { Object.assign(VERD, JSON.parse(localStorage.getItem('bim-verdicts') || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem('bim-at', JSON.stringify({ b: BI, t: TI })); localStorage.setItem('bim-verdicts', JSON.stringify(VERD)); } catch (e) {} };
  const st = document.createElement('style');
  st.textContent = `#bimTop,#bimBot{position:fixed;left:0;right:0;z-index:90;display:flex;flex-direction:column;gap:4px;padding:6px 8px;background:#1a110c}
#bimTop{top:0;border-bottom:1px solid #4a3020}#bimBot{bottom:0;border-top:1px solid #4a3020;padding-bottom:max(6px,env(safe-area-inset-bottom))}
.bimRow{display:flex;gap:4px}.bimRow button{flex:1;min-height:36px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 12px Jost,sans-serif;padding:2px 4px;line-height:1.1}
.bimRow button.on{background:#f3e2b8;color:#2a160e;border-color:#f3e2b8}.bimRow button:disabled{opacity:.3}
#bimTop .nm{flex:3;display:flex;align-items:center;justify-content:center;color:#f3e2b8;font:600 13px Jost,sans-serif;text-align:center}
#bimTop .ar{flex:.7;font-size:18px}#bimTop .rs{flex:1.4;background:#3a2414}
.bimRow .v.on[data-v=Yes]{background:#9fd36a;border-color:#9fd36a}.bimRow .v.on[data-v=No]{background:#e0705a;border-color:#e0705a}.bimRow .v.on[data-v=Redo]{background:#f0c050;border-color:#f0c050}
body.bim #intro{padding-top:56px;padding-bottom:96px}
#bimDim{position:absolute;inset:0;background:radial-gradient(circle at 50% 52%,rgba(255,160,90,.16),rgba(16,9,5,0) 70%);pointer-events:none}
#bimArt{position:absolute;image-rendering:pixelated;pointer-events:none}
#bimArt.in{animation:bimIn .36s steps(6) both}@keyframes bimIn{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}
#bimSheet{position:fixed;inset:0;z-index:95;background:rgba(18,10,6,.97);color:#f3e2b8;font:15px Jost,sans-serif;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box}
#bimSheet[hidden]{display:none}#bimSheet h2{margin:0;font:400 20px 'Fugaz One',sans-serif}
#bimSheet textarea{flex:1;min-height:0;background:#0e0805;color:#f3e2b8;border:1px solid #4a3020;border-radius:8px;font:12px ui-monospace,monospace;padding:8px}
#bimSheet .a{display:flex;gap:8px}#bimSheet .a button{flex:1;min-height:44px;border-radius:8px;border:1px solid #6a4a30;background:#2a1c14;color:#f3e2b8;font:600 14px Jost,sans-serif}`;
  document.head.appendChild(st); document.body.classList.add('bim');
  const top = document.createElement('div'); top.id = 'bimTop';
  const bot = document.createElement('div'); bot.id = 'bimBot';
  const sheet = document.createElement('div'); sheet.id = 'bimSheet'; sheet.hidden = true;
  document.body.append(top, bot, sheet);
  // the mascot over the card's picture
  const box = $('introPicBox'), dim = document.createElement('div'), art = document.createElement('img');
  dim.id = 'bimDim'; art.id = 'bimArt'; art.alt = ''; box.append(dim, art);
  const place = () => { const bw = box.clientWidth, bh = box.clientHeight, m = Math.max(2, Math.floor((bh - 8) / 64)), w = 64 * m;
    Object.assign(art.style, { width: w + 'px', height: w + 'px', left: Math.floor((bw - w) / 2) + 'px', top: Math.floor((bh - w) / 2) + 'px' }); };
  const ORIG = drawBossPic;
  // 14 December (Josh): "lose the illustration underneath": with a take shown the card's picture is not drawn, only the mascot on the dark box
  window.drawBossPic = drawBossPic = function (cv, k, t) { cv.style.visibility = TI > 0 ? 'hidden' : ''; if (TI > 0) { place(); return; } ORIG(cv, k, t); };
  const name = k => BOSSES[k].name;
  const take = () => TI > 0 ? D[BI].takes[TI - 1] : null;
  const vk = (k, f) => k + ':' + f;
  const log = () => ['Boss intro mock, round 2 (14 Dec): the mascots alone on the boss card; picks from round 1, redos for Pickpocket and Low ceiling'].concat(D.map(b => {
    const v = b.takes.map(t => VERD[vk(b.k, t.f)] ? `${t.label === "Picked" && b.note ? b.note : t.label} ${VERD[vk(b.k, t.f)]}` : '').filter(Boolean);
    return `${name(b.k)}: ${v.length ? v.join(', ') : (b.note || 'not picked')}`; })).join('\n');
  const paint = () => {
    const b = D[BI], t = take();
    top.innerHTML = `<div class="bimRow"><button type="button" class="ar" data-a="-1" aria-label="Previous boss">‹</button><span class="nm">${name(b.k)} · ${BI + 1}/${D.length}</span><button type="button" class="ar" data-a="1" aria-label="Next boss">›</button><button type="button" class="rs" data-a="res">Results</button></div>`;
    bot.innerHTML = `<div class="bimRow">${['Today'].concat(b.takes.map(x => x.label)).map((l, i) => `<button type="button" data-t="${i}" class="${i === TI ? 'on' : ''}">${l}</button>`).join('')}</div>`
      + `<div class="bimRow">${['Yes', 'No', 'Redo'].map(v => `<button type="button" class="v ${t && VERD[vk(b.k, t.f)] === v ? 'on' : ''}" data-v="${v}" ${t ? '' : 'disabled'}>${v}</button>`).join('')}</div>`;
    dim.hidden = art.hidden = !t; $('introPic').style.visibility = t ? 'hidden' : '';
    if (t) { if (art.dataset.f !== t.f) { art.src = t.src; art.dataset.f = t.f; art.classList.remove('in'); void art.offsetWidth; art.classList.add('in'); } place(); }
  };
  const open = () => {
    ['win', 'shop', 'over', 'rackSheet', 'menuSheet', 'log'].forEach(id => { const e = $(id); if (e) e.hidden = true; });
    const k = D[BI].k; run.bosses = [k].concat(run.bosses.filter(x => x !== k)).slice(0, Math.max(4, run.bosses.length));
    run.game = 2; startGame(); showIntro(); art.dataset.f = ''; paint();
  };
  // Bowl on this page only reopens the card (the game behind it is not the point here)
  $('introGo').addEventListener('click', e => { e.stopImmediatePropagation(); }, true);
  top.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'res') { sheet.innerHTML = `<h2>Results</h2><textarea readonly>${log()}</textarea><div class="a"><button type="button" id="bimCopy">Copy</button><button type="button" id="bimBack">Back</button></div>`; sheet.hidden = false; return; }
    BI = (BI + (+b.dataset.a) + D.length) % D.length; if (TI > D[BI].takes.length) TI = 1; keep(); open(); });
  bot.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.t != null) { TI = +b.dataset.t; keep(); paint(); return; }
    const t = take(); if (!t) return; const key = vk(D[BI].k, t.f); VERD[key] = VERD[key] === b.dataset.v ? '' : b.dataset.v; if (!VERD[key]) delete VERD[key]; keep(); paint(); });
  sheet.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'bimBack') { sheet.hidden = true; return; }
    if (b.id === 'bimCopy') { const t = log(), done = () => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); };
      const fb = () => { sheet.querySelector('textarea').select(); document.execCommand('copy'); done(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb(); } });
  window.BIM_API = { go: (b, t) => { BI = b; TI = t; open(); }, log };
  const start = () => { if (typeof run === 'undefined' || !run) { setTimeout(start, 200); return; } open(); };
  if (document.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', () => setTimeout(start, 300));
})();
