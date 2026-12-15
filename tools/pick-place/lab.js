// Pick-and-place lab (14 December, 21:43; Josh: "Yes", to: tap a piece and tap where it goes, drag that drops under the thumb, words on the pins
// instead of + and ⇄, the prize counter on the same model). Injected into a copy of Grown pins by tools/pick-place/build.js. Menu: the way you move
// pieces (Tap or drag, Tap only, Drag as today) and the Results log (every buy, move, miss and Undo, with how it was done).
(function(){
  const MODES=[['pick','Tap or drag'],['picktap','Tap only'],['snap','Drag (today)']];
  // 15 December, 07:16 (Josh: "build the lab so that it starts me in the shop instead of making me play through the first round"): every time the
  // page opens, a fresh run starts in the shop after game 1 (run.game is the game just played) with $20 and three special pins (a Bomb, a Slow + Tall pair, a Lantern), so there is
  // something to pair, level up, replace and swap. The menu can start again in the shop or at the prize counter (after the first boss).
  function scene(where){['intro','lenSheet','over','win','claw','shop','menuSheet','log','rackSheet'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});
    newRun(6);const A=where==='prize';run.game=A?2:0;run.cash=A?22:20;run.rack[2]=newItem('bomb');run.rack[5]=Object.assign(newItem('slow'),{t2:'tall',lv2:1});run.rack[7]=newItem('lantern');
    rollOffers();composeOffers();if(A){run.claw={prizes:[{kind:'pin',t:'bomb',lv:1},{kind:'pin',t:'glass',lv:1},{kind:'pin',t:'echo',lv:1}],shook:false,took:null,placed:false,done:false};}
    try{saveRun(A?'claw':'shop');}catch(e){}topBar();if(A)showClaw();else showShop();}
  window.PPSCENE=scene;setTimeout(()=>{try{scene('shop');}catch(e){console.error(e);}},300);
  let LOG=[];try{LOG=JSON.parse(LSX.getItem('advten-pplog')||'[]')||[];}catch(e){LOG=[];}
  const save=()=>{try{LSX.setItem('advten-pplog',JSON.stringify(LOG.slice(-500)));}catch(e){}};
  window.PPLOG=(how,kind,verb)=>{LOG.push({how,kind,verb:verb||'',mode:DROPMODE,game:run?run.game+1:0,at:new Date().toISOString()});save();};
  const name=m=>(MODES.find(x=>x[0]===m)||[m,m])[1];
  const box=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='zmodes ppmodes';
  row.innerHTML='<div class="pphd">Moving pieces</div>'+MODES.map(([m,n])=>`<button type="button" data-m="${m}">${n}</button>`).join('')+'<button type="button" data-s="shop">Start in the shop</button><button type="button" data-s="prize">Start at the prize counter</button><button type="button" id="ppLogBtn">Moving log</button>';
  box.insertBefore(row,box.querySelector('.row'));
  const paint=()=>row.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===DROPMODE));paint();
  row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){$('menuSheet').hidden=true;scene(b.dataset.s);return;}if(b.dataset.m){setDropMode(b.dataset.m);try{LSX.setItem('advten-drop',b.dataset.m);}catch(x){}paint();if(!$('shop').hidden&&typeof COUNTER!=='undefined')COUNTER.render();return;}
    if(b.id==='ppLogBtn'){$('menuSheet').hidden=true;$('ppLogTx').textContent=text();sh.hidden=false;}});
  const sh=document.createElement('div');sh.className='sheet';sh.id='ppLog';sh.hidden=true;
  sh.innerHTML='<div class="box"><div class="shead"><h2>Moving log</h2></div><pre id="ppLogTx"></pre><div class="row"><button type="button" id="ppCopy">Copy</button><button class="main" type="button" id="ppDone">Done</button></div></div>';document.body.appendChild(sh);
  $('ppDone').addEventListener('click',()=>{sh.hidden=true;});
  $('ppCopy').addEventListener('click',()=>{const t=text(),b=$('ppCopy'),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400);};
    const fb=()=>{const r=document.createRange();r.selectNodeContents($('ppLogTx'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok();}catch(x){}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();});
  function text(){const L=['Pick-and-place lab ('+new Date().toISOString().slice(0,10)+'), now: '+name(DROPMODE)];
    if(!LOG.length)L.push('Nothing moved yet.');else{for(const [m,n] of MODES){const x=LOG.filter(o=>o.mode===m);if(!x.length)continue;const c=h=>x.filter(o=>o.how===h).length;
      L.push(`${n}: ${c('tap')} by tap, ${c('drag')} by drag, ${c('prize')} prizes placed, ${c('miss')} drags that missed, ${c('undo')} Undo`);}}
    L.push('','Each move (game, how, what, verb, way of moving):');for(const o of LOG.slice(-80))L.push(`g${o.game} ${o.how} ${o.kind||''} ${o.verb} (${name(o.mode)})`);return L.join('\n');}
  const st=document.createElement('style');st.textContent='.ppmodes{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ppmodes .pphd{flex-basis:100%;font:500 12px var(--body);color:var(--dim)}.ppmodes button{flex:1;min-height:36px}.ppmodes button.on{background:var(--chalk);color:var(--ink)}#ppLog pre{white-space:pre-wrap;font:12px/1.35 ui-monospace,monospace;max-height:55vh;overflow:auto}';document.head.appendChild(st);
})();
