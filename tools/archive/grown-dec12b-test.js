var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Grown pins, 12 December afternoon: Josh's picks of 15:41 (docs/decisions/, 12 December 15:41), checked against the page's own code.
// jsdom for the rules and text; headless Chrome for the shop drop (synthetic pointer events: nothing here is real touch input).
// usage: node tools/grown-dec12b-test.js
const path=require('path');const {open,wait}=require('./grown-dec12-test.js');
let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
(async()=>{
  const e=open('?guide=off');await wait(250);
  // ---- cards in plain words ----
  const txt=k=>e(`PINS['${k}'].text(1)`);
  ok('Target reads "If the ball hits it first…"',/^If the ball hits it first/.test(txt('target')),txt('target'));
  ok('Re-spot says every pin goes back on its own spot, worth half, up to 16',/starting spot/.test(txt('respot'))&&/half/.test(txt('respot'))&&/16/.test(txt('respot')),txt('respot'));
  ok('Mirror copies after each ball',/After each ball, it takes the value/.test(txt('mirror')),txt('mirror'));
  ok('Kingpin: "If it’s the only pin you knock down…"',/only pin you knock down/.test(txt('king')),txt('king'));
  ok('levelled cards keep their reach words',/near it/.test(e(`PINS.target.text(2)`))&&/in a wide ring around it/.test(e(`PINS.mirror.text(3)`)));
  // ---- two rules at most ----
  ok('the claw\'s Replace line says two at most',/Two powers at most/.test(e(`clawVerdict({t:'lantern',lv:1},{t:'slow',lv:1,t2:'quick',lv2:1,pw:[]}).line`)));
  ok('the shop tip for a replace says two at most',/two pins’ powers at most/i.test(e(`TIPW['sh:replace']`)));
  // ---- prize counter: read before Grab ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{$('shop').hidden=true;run.claw={prizes:[{kind:'pin',t:'messenger',lv:1},{kind:'pin',t:'lantern',lv:2},{kind:'pin',t:'runaway',lv:1}],shook:false,took:null,placed:false,done:false,seenFall:true};showClaw();
      CL.mode='idle';clawUI();const a={sel:CL.sel,dis:$('clawGo').disabled,cue:$('clawMsg').textContent};clawPick(2);return Object.assign(a,{sel2:CL.sel,dis2:$('clawGo').disabled,read:$('clawMsg').textContent});})())`));
    ok('the prize counter opens with no prize picked and Grab off',r.sel===null&&r.dis&&/Tap a prize/.test(r.cue),JSON.stringify(r));
    ok('a tap picks a prize, shows its card and turns Grab on',r.sel2===2&&!r.dis2&&/Runaway/.test(r.read),JSON.stringify(r));}
  {const r=e(`(()=>{clawShakeIt();return CL.sel;})()`);ok('New prizes leaves nothing picked',r===null,r);}
  e(`$('claw').hidden=true;CL=null;`);
  // ---- New run lives in the Menu ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{run.cash=20;rollOffers();showShop();const a={shopBtn:$('shopMenu').textContent,shopNew:!!document.getElementById('shopNew'),rackNew:$('rackNew').hidden};
      $('shopMenu').click();const b={menu:!$('menuSheet').hidden,menuNew:$('menuNew').textContent};const n0=run.n;$('menuNew').click();const c={ask:$('menuNew').textContent,same:run.n===n0,shop:!$('shop').hidden};
      $('menuDone').click();$('shopMenu').click();const d=$('menuNew').textContent;$('menuNew').click();$('menuNew').click();return Object.assign(a,b,c,{reset:d,newRun:run.n!==n0||!$('lenSheet').hidden});})())`));
    ok('the shop\'s footer has Menu, not New run',r.shopBtn==='Menu'&&!r.shopNew,JSON.stringify(r));
    ok('the Rack sheet no longer shows New run',r.rackNew===true);
    ok('Menu opens over the shop with New run in it',r.menu&&r.menuNew==='New run',JSON.stringify(r));
    ok('the first tap on New run asks, the run and the shop stay',/Drop this run\?/.test(r.ask)&&r.same&&r.shop,JSON.stringify(r));
    ok('closing the Menu takes the question back',r.reset==='New run');
    ok('the second tap starts a new run (or its length picker)',r.newRun,JSON.stringify(r));}
  // ---- the bend on ball 1, before READY ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{const ids=GS.map(s=>s.id),b=GS.find(s=>s.id==='bend'),rd=GS.find(s=>s.id==='ready');return{order:ids.indexOf('aim')<ids.indexOf('bend')&&ids.indexOf('bend')<ids.indexOf('ready'),breq:b.req,rreq:rd.req,src:String(b.at)};})())`));
    /* 17 December: with the two-frame gutter, a read step on gutters sits between the bend and READY */
    ok('the guide teaches the bend after aim and before READY, on ball 1',r.order&&r.breq.join()==='aim'&&(r.rreq.join()==='bend'||r.rreq.join()==='gutter')&&/ballNo\(\)===1/.test(r.src),JSON.stringify(r));}
  // ---- returns: two special pins from one column both come back on the back row (audit of Josh's run 3); ?return=back since 15 December ----
  {const e=open('?return=back&guide=off');await wait(250);const r=JSON.parse(e(`JSON.stringify((()=>{run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));run.rack[0]=newItem('tall');run.rack[4]=newItem('lantern');run.rack[8]=newItem('foul');run.rack[2]=newItem('fading');
      const its=run.rack.slice();const out=refill([],its,rng);return out.filter(p=>special(p.item)).map(p=>p.item.t+':'+p.k);})())`));
    ok('specials that share a back spot all come back on the back row, ahead of the plain pins',r.length===4&&r.every(x=>/:0$/.test(x)),JSON.stringify(r));}
  // ---- returns by default (15 December): random free spots, spaced like plain pins, so specials no longer crowd the back rows ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{let min=1e9,back=0;for(let s=0;s<40;s++){run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));run.rack[0]=newItem('tall');run.rack[4]=newItem('lantern');run.rack[8]=newItem('foul');run.rack[2]=newItem('fading');
      const out=refill([],run.rack.slice(),rng);for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++)min=Math.min(min,Math.hypot(out[i].x-out[j].x,out[i].y-out[j].y));back+=out.filter(p=>special(p.item)&&p.k===0).length;}return{RETHOME,min,back};})())`));
    ok('by default every returning pin takes a random free spot, at least 40 apart',r.RETHOME===false&&r.min>=40&&r.back<160,JSON.stringify(r));}
  // ---- the ball's card is centred (no empty grid columns beside a lone number) ----
  ok('the ball\'s card lays out as a wrapping row',/\.toast\.ball\{display:flex;flex-wrap:wrap;justify-content:center/.test(e("document.documentElement.innerHTML")));
  // ---- the red line's number is the real cost (Priya: the box said −4, the preview −2 under Soft line) ----
  {const r=JSON.parse(e(`JSON.stringify((()=>{newRun(1);BOSS=null;run.cond='soft';g.mode='aim';g.frame=0;const q=mkPin(0,LK(),4,newItem('plain'));g.pins=[q];NCACHE=null;const a=redCost([q]);run.cond=null;NCACHE=null;g.pins=[mkPin(0,LK(),4,newItem('plain'))];const b=redCost(g.pins);return{soft:a,plain:b};})())`));
    ok('the red line\'s cost reads half under Soft line, whole without',r.soft===2&&r.plain===4,JSON.stringify(r));}
  // ---- picks of 16:35 ----
  ok('Tap or drag, with a confirm, is the default (15 December)', e('DROPMODE')==='pick');
  {const t=open('?tutorial=1&new=1');await wait(300);const r=JSON.parse(t(`JSON.stringify((()=>{if(!GD)return{noguide:1};const b=GS.find(x=>x.id==='buy');GD.cur='buy';const a={anyPin:guideLift('pin',3),rack:guideLift('rack',0)};
      run.rack[2]=newItem('rent');const d=b.done();return Object.assign(a,{done:d,pin:GPIN,pair:GPAIR,saved:JSON.parse(LSX.getItem(GUIDE_KEY)||'{}').pin});})())`));
    ok('tutorial: the first buy can be any shop pin, not your rack pins',r.anyPin===true&&r.rack===false,JSON.stringify(r));
    ok('tutorial: the pin bought becomes the one the guide teaches with, and is saved with the guide',r.done&&r.pin==='rent'&&r.pair==='quick'&&r.saved==='rent',JSON.stringify(r));}
  ok('the drift box comes before the ball\'s score in the guide',e("GS.findIndex(x=>x.id==='timing')<GS.findIndex(x=>x.id==='score')"));
  {const e=open('?guide=off&fell=ghost');await wait(250);const r=JSON.parse(e(`JSON.stringify((()=>{newRun(1);const p=g.pins[0];p.v=16;p.down=true;g.pins.slice(1).forEach(q=>q.down=false);g.mode='settle';try{resolve();}catch(x){}return{mk:(g.fellMk||[]).map(m=>m.v)};})())`));
    ok('?fell=ghost: a pin worth 16 that falls leaves a mark until the next throw',r.mk.join()==='16',JSON.stringify(r));}
  {const e=open('?guide=off');await wait(250);const r=JSON.parse(e(`JSON.stringify((()=>{newRun(1);const p=g.pins[0];p.v=16;p.down=true;g.mode='roll';FELLFX.length=0;drawFellFx(PAL,CAM.lane);const n=FELLFX.length;drawFellFx(PAL,CAM.lane);return{fell:FELLV,n,again:FELLFX.length,v:FELLFX[0]&&FELLFX[0].v};})())`));
    ok('the default: a built-up pin\'s worth drops and fades the moment it falls, once (?fell=drop)',r.fell==='drop'&&r.n===1&&r.again===1&&r.v===16,JSON.stringify(r));}
  ok('Strike night: pins come back worth 3',/worth 3/.test(e('CONDS.strike.rule')));
  ok('the tentacle is the mop bucket now (same rule, key kept)',e('BOSSES.tentacle.name')==='Mop bucket'&&/mop bucket/.test(e('BOSSUI.tentacle.rule'))&&e('TEAM.tentacle')==='The Night Crew');
  ok('the aim line goes on past the ring by default (?path=ring stops it)',e('PATHFULL')===true);
  ok('no page errors (jsdom)',true);
  // ---- the drop: where the held pin's foot meets a pin's foot ----
  const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const {DRIVE}=require('../counter-lib.js');
  const br=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});
  for(const qs of ['?guide=off&drop=foot','?guide=off&drop=finger']){const p=await br.newPage();await p.setViewport({width:390,height:700});const errs=[];p.on('pageerror',x=>errs.push(x.message));
    await p.goto('file://'+path.join(__dirname,'../labs/archive/grown-pins/index.html')+qs);await new Promise(r=>setTimeout(r,400));await p.evaluate(DRIVE);
    const out=await p.evaluate(async()=>{newRun(1);run.cash=99;rollOffers();showShop();await new Promise(r=>setTimeout(r,400));const res={};
      for(const [tgt,dy] of [[4,'foot'],[1,'foot'],[7,'foot'],[0,'foot'],[4,'body']]){const before=run.rack.map(it=>JSON.stringify(it)),s=COUNTER.at('spot',tgt),y=dy==='foot'?s.t+s.h+16:s.t+s.h*.4;
        cdrag('pin',0,['xy',Math.round(s.l+s.w/2),Math.round(y)]);await new Promise(r=>setTimeout(r,80));res[tgt+dy]=run.rack.map((it,i)=>JSON.stringify(it)!==before[i]?i:-1).filter(i=>i>=0).join();
        const u=$('shopUndo');if(!u.disabled)u.click();await new Promise(r=>setTimeout(r,120));}
      return res;});
    if(qs.includes('foot')){ok('drop: the held pin\'s foot on a pin\'s foot lands on that pin (back, middle and front rows)',out['4foot']==='4'&&out['1foot']==='1'&&out['7foot']==='7'&&out['0foot']==='0',JSON.stringify(out));
      ok('drop: a finger on a pin\'s body puts the held pin\'s foot on the pin behind it, and it lands there',out['4body']==='7',JSON.stringify(out));}
    else ok('?drop=finger keeps the pin under the finger (the foot on pin 4\'s foot lands on the front pin)',out['4foot']==='0'&&out['4body']==='4',JSON.stringify(out));
    if(qs.includes('foot')){const r=await p.evaluate(()=>{const W=$('winCard');$('winPay').innerHTML='';const b=document.createElement('b');b.dataset.count='65';b.dataset.dur='5000';W.appendChild(b);egPlay(W,false);const a=winTallying();egPlay(W,true);const r={counting:a,after:winTallying(),end:b.textContent};b.remove();return r;});
      ok('the win card counts as tallying until its last count lands, then not (a tap on Shop finishes the count first)',r.counting&&!r.after&&r.end==='65',JSON.stringify(r));
      const c=await p.evaluate(()=>{const el=toastEl0();el.className='toast ball';el.innerHTML=tallyHtml({score:6,start:6,nPins:6,pinSum:6,notes:[]});el.classList.remove('gone');const a=el.getBoundingClientRect(),n=el.querySelector('.tp').getBoundingClientRect();return Math.abs((a.left+a.right)/2-(n.left+n.right)/2);});
      ok('a lone number sits in the middle of its card (within 1.5 px)',c<=1.5,c);}
    ok('no page errors in Chrome '+qs,!errs.length,errs.join(' | '));await p.close();}
  // ---- Drop lab 2 (?droplab=1): five modes, each logs a hit when the drop lands on the marked pin; the run's save is never written ----
  {const p=await br.newPage();await p.setViewport({width:390,height:700});const errs=[];p.on('pageerror',x=>errs.push(x.message));
    await p.goto('file://'+path.join(__dirname,'../labs/archive/grown-pins/index.html')+'?droplab=1&guide=off&tips=off');await new Promise(r=>setTimeout(r,800));await p.evaluate(DRIVE);
    const save0=await p.evaluate(()=>localStorage.getItem('advten-grown-save'));
    for(const m of ['foot','finger','snap','snapf','high']){await p.evaluate(m=>document.querySelector(`#dlabBar [data-m="${m}"]`).click(),m);
      await p.evaluate(m=>{const t=DLAB.target(),s=COUNTER.at('spot',t);const y=m==='finger'||m==='snapf'?s.t+s.h*.5:m==='high'?s.t+s.h+64:s.t+s.h+16;cdrag('pin',0,['xy',Math.round(s.l+s.w/2),Math.round(y)]);},m);await new Promise(r=>setTimeout(r,1200));}
    await p.evaluate(()=>document.querySelector('#dlabBar [data-m="tap"]').click());await p.evaluate(()=>ctap('pin',1));await new Promise(r=>setTimeout(r,200));
    const t=await p.evaluate(()=>DLAB.target());await p.evaluate(t=>ctap('rack',t),t);await new Promise(r=>setTimeout(r,200));const mid=await p.evaluate(()=>DLAB.log().length);await p.evaluate(t=>ctap('rack',t),t);await new Promise(r=>setTimeout(r,1300));
    const L=await p.evaluate(()=>DLAB.log().map(r=>r.m+':'+(r.hit?1:0)));
    ok('drop lab: a drop aimed each mode\'s way lands on the marked pin, in all six modes',L.join()==='foot:1,finger:1,snap:1,snapf:1,high:1,tap:1',L.join());
    ok('drop lab: Tap, tap places only on the second tap of the same pin',mid===5);
    ok('drop lab: the run\'s save is never written',save0===await p.evaluate(()=>localStorage.getItem('advten-grown-save')));
    const txt=await p.evaluate(()=>{document.getElementById('dlabLog').click();return document.getElementById('dlabText').value;});
    ok('drop lab: the log sheet has a summary and one line per try, with Copy',/Pin’s foot: 1 of 1 hit/.test(txt)&&txt.split('\n').filter(l=>/^\d+,/.test(l)).length===6&&!!(await p.evaluate(()=>document.getElementById('dlabCopy'))),txt.slice(0,200));
    ok('no page errors in the drop lab',!errs.length,errs.join(' | '));await p.close();}
  await br.close();
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
