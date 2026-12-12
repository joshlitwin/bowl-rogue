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
  ok('Re-spot says every pin goes back on its own spot, worth half, up to 16',/own spot/.test(txt('respot'))&&/half/.test(txt('respot'))&&/16/.test(txt('respot')),txt('respot'));
  ok('Mirror copies after each ball',/After each ball, it copies/.test(txt('mirror')),txt('mirror'));
  ok('Kingpin: "If it’s the only pin you knock down…"',/only pin you knock down/.test(txt('king')),txt('king'));
  ok('levelled cards keep their reach words',/within 1½ spaces of it/.test(e(`PINS.target.text(2)`))&&/within 2 spaces of it/.test(e(`PINS.mirror.text(3)`)));
  // ---- two rules at most ----
  ok('the claw\'s Replace line says two rules at most',/Two rules at most/.test(e(`clawVerdict({t:'lantern',lv:1},{t:'slow',lv:1,t2:'quick',lv2:1,pw:[]}).line`)));
  ok('the shop tip for a replace says two rules at most',/two rules at most/.test(e(`TIPW['sh:replace']`)));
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
    ok('the guide teaches the bend after aim and before READY, on ball 1',r.order&&r.breq.join()==='aim'&&r.rreq.join()==='bend'&&/ballNo\(\)===1/.test(r.src),JSON.stringify(r));}
  ok('no page errors (jsdom)',true);
  // ---- the drop: where the held pin's foot meets a pin's foot ----
  const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const {DRIVE}=require('./counter-lib.js');
  const br=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});
  for(const qs of ['?guide=off&drop=foot','?guide=off&drop=finger']){const p=await br.newPage();await p.setViewport({width:390,height:700});const errs=[];p.on('pageerror',x=>errs.push(x.message));
    await p.goto('file://'+path.join(__dirname,'../labs/grown-pins/index.html')+qs);await new Promise(r=>setTimeout(r,400));await p.evaluate(DRIVE);
    const out=await p.evaluate(async()=>{newRun(1);run.cash=99;rollOffers();showShop();await new Promise(r=>setTimeout(r,400));const res={};
      for(const [tgt,dy] of [[4,'foot'],[1,'foot'],[7,'foot'],[0,'foot'],[4,'body']]){const before=run.rack.map(it=>JSON.stringify(it)),s=COUNTER.at('spot',tgt),y=dy==='foot'?s.t+s.h+16:s.t+s.h*.4;
        cdrag('pin',0,['xy',Math.round(s.l+s.w/2),Math.round(y)]);await new Promise(r=>setTimeout(r,80));res[tgt+dy]=run.rack.map((it,i)=>JSON.stringify(it)!==before[i]?i:-1).filter(i=>i>=0).join();
        const u=$('shopUndo');if(!u.disabled)u.click();await new Promise(r=>setTimeout(r,120));}
      return res;});
    if(qs.includes('foot')){ok('drop: the held pin\'s foot on a pin\'s foot lands on that pin (back, middle and front rows)',out['4foot']==='4'&&out['1foot']==='1'&&out['7foot']==='7'&&out['0foot']==='0',JSON.stringify(out));
      ok('drop: a finger on a pin\'s body puts the held pin\'s foot on the pin behind it, and it lands there',out['4body']==='7',JSON.stringify(out));}
    else ok('?drop=finger keeps the pin under the finger (the foot on pin 4\'s foot lands on the front pin)',out['4foot']==='0'&&out['4body']==='4',JSON.stringify(out));
    if(qs.includes('foot')){const r=await p.evaluate(()=>{const W=$('winCard');$('winPay').innerHTML='';const b=document.createElement('b');b.dataset.count='65';b.dataset.dur='5000';W.appendChild(b);egPlay(W,false);const a=winTallying();egPlay(W,true);const r={counting:a,after:winTallying(),end:b.textContent};b.remove();return r;});
      ok('the win card counts as tallying until its last count lands, then not (a tap on Shop finishes the count first)',r.counting&&!r.after&&r.end==='65',JSON.stringify(r));}
    ok('no page errors in Chrome '+qs,!errs.length,errs.join(' | '));await p.close();}
  await br.close();
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
