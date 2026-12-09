// jsdom checks for the Drop lab (labs/drop-sell/index.html; built by tools/drop-sell-build.js): each setting does what docs/design/drop-sell/README.md says.
// Synthetic pointer events (pointerType touch) through the counter's own handlers; real touch is tools/drop-sell-touch.js (Chrome).
// usage: node tools/drop-sell-test.js
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom');
const html=fs.readFileSync(path.join(__dirname,'../labs/drop-sell/index.html'),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m);}};
async function open(qs){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/drop-sell/'+qs});
  const w=dom.window;for(let i=0;i<60&&!(w.DSLAB&&w.DSLAB.ready);i++)await wait(50);
  const ev=s=>w.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.errs=errs;ev.w=w;
  ev(`window.__P=(type,x,y,t)=>(t||document.body).dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:7,pointerType:'touch',isPrimary:true,button:0}));
    window.__piece=(k,i)=>document.querySelector(k==='ring'?'#shopInfo .pc[data-k="ring"][data-j="'+i+'"]':'#shop .pc[data-k="'+k+'"][data-i="'+i+'"]');
    window.__c=(k,i)=>{const a=COUNTER.at('piece',k,i);return {x:Math.round(a.l+a.w/2),y:Math.round(a.t+a.h/2)};};
    // press a piece, move in six steps to (x,y), read the top bar, then let go unless keep
    window.__drag=(k,i,x,y,keep)=>{const el=__piece(k,i),a=__c(k,i);__P('pointerdown',a.x,a.y,el);for(let n=1;n<=6;n++)__P('pointermove',Math.round(a.x+(x-a.x)*n/6),Math.round(a.y+(y-a.y)*n/6));
      const L=document.getElementById('scLabel'),r={label:L.hidden?document.getElementById('scSign').textContent:L.textContent};if(!keep)__P('pointerup',x,y);return r;};
    window.__tap=(k,i)=>{const el=__piece(k,i),a=__c(k,i);__P('pointerdown',a.x,a.y,el);__P('pointerup',a.x,a.y);};
    window.__spot=i=>COUNTER.at('spot',i);`);
  return ev;}
const finish=async ev=>{await wait(400);};
(async()=>{
  // every combo opens in the shop with no page error
  for(const drop of ['today','finger','short'])for(const sell of ['chute','finger','card'])for(const gear of ['shelf','balls'])for(const labels of ['off','on']){
    const ev=await open(`?drop=${drop}&sell=${sell}&gear=${gear}&labels=${labels}`);
    ok(!ev.J(`$('shop').hidden`),`${drop}/${sell}/${gear}/${labels}: shop open`);ok(!ev.errs.length,`${drop}/${sell}/${gear}/${labels}: page errors ${ev.errs.join(' | ')}`);
    ok(ev.J(`JSON.stringify(DS)`)===JSON.stringify({drop,sell,gear,labels}),'settings read from the URL');
    const chute=ev.J(`getComputedStyle($('shopSell')).display!=='none'`);ok(chute===(sell==='chute'),`${sell}: chute shown only as the chute (${chute})`);
    const g=ev.J(`(()=>{const a=COUNTER.at('piece','gear',0),d=COUNTER.at('dish');return a&&d?a.t+a.h>d.t:null;})()`);ok(g===(gear==='balls'),`${gear}: gear in the balls' row (${g})`);
    const lb=ev.J(`[...document.querySelectorAll('#shop .dslab')].map(e=>e.textContent)`);
    if(labels==='on')ok(['Pins','Gear','Powers','Balls','Your ball','Your gear'].every(t=>lb.includes(t)),'labels: '+lb.join(','));else ok(!lb.length,'no labels when off');
    ev.w.close();}
  // where a drop lands: the finger on the 5 pin's body, holding the Runner (a copy of the 5 pin's Runner: Level up)
  for(const drop of ['today','finger','short']){const ev=await open(`?drop=${drop}&sell=chute&gear=shelf&labels=off`);
    const s=ev.J(`__spot(4)`),x=Math.round(s.l+s.w/2),y=Math.round(s.t+s.h*.45);
    const r=ev.J(`__drag('pin',0,${x},${y},true)`);const t=ev.J(`(()=>{const L=document.getElementById('scLabel');return L.hidden?null:L.textContent})()`);
    ev(`__P('pointerup',${x},${y})`);await wait(300);const lv=ev.J(`run.rack[4].lv||1`);
    if(drop==='finger'){ok(r.label==='Level up · $6',`finger: on the 5 pin's body reads Level up (${r.label})`);ok(lv===2,`finger: the 5 pin levelled up (${lv})`);}
    else ok(lv===1&&r.label!=='Level up · $6',`${drop}: on the 5 pin's body does not land on it (${r.label})`);
    // a spot itself (the finger on the 7 pin's foot, in the back row, not behind another pin): finger and short lift land there
    ev(`DSLAB.newShop()`);await wait(100);const s7=ev.J(`__spot(6)`);
    const f=ev.J(`__drag('pin',1,${Math.round(s7.l+s7.w/2)},${Math.round(s7.t+s7.h+4)})`);await wait(300);
    if(drop!=='today')ok(f.label==='Place · $4',`${drop}: the finger on the 7 pin's foot reads Place (${f.label})`);
    const lines=ev.J(`DSLOG.lines()`);ok(lines.some(l=>l.includes('| drag | held: pin Runner $6')&&l.includes('let go: on 5 pin')),`${drop}: the log has the drag with where the finger let go`);
    if(drop==='today')ok(lines.some(l=>l.includes('NOT the pin under the finger'))||lines.some(l=>l.includes('landed: nothing')),'today: the log shows the miss');
    ev.w.close();}
  // the plain hint over nothing, and Sell takes powers only
  {const ev=await open(`?drop=finger&sell=chute&gear=shelf&labels=off`);const dk=ev.J(`COUNTER.at('deck')`),sp=ev.J(`__spot(6)`);
    const r=ev.J(`__drag('pin',1,${Math.round(dk.l+12)},${Math.round(sp.t-30)})`);ok(r.label==='Drop it on a pin',`over nothing: ${r.label}`);await wait(300);
    const sl=ev.J(`COUNTER.at('sell')`),r2=ev.J(`__drag('pin',1,${Math.round(sl.l+sl.w/2)},${Math.round(sl.t+sl.h/2)})`);ok(r2.label==='Sell takes powers only',`a pin over Sell: ${r2.label}`);await wait(300);
    const r3=ev.J(`__drag('ball',0,${Math.round(dk.l+dk.w/2)},${Math.round(dk.t-60)})`);ok(r3.label==='Drop it on your rack',`a ball over the counter: ${r3.label}`);await wait(300);
    ev(`run.cash=1;COUNTER.render()`);ok(ev.J(`$('shopReroll').classList.contains('poor')`),'Reroll dims when it costs more than the cash');
    ev(`run.cash=25;COUNTER.render()`);ok(!ev.J(`$('shopReroll').classList.contains('poor')`),'Reroll lit with the cash');ev.w.close();}
  // Sell box by your finger: hidden until a power is held, then over the buttons with +$N; a drop there sells
  for(const drop of ['today','finger','short']){const ev=await open(`?drop=${drop}&sell=finger&gear=shelf&labels=off`);
    ok(ev.J(`getComputedStyle($('shopSell')).display`)==='none','sell box hidden at rest');
    ev(`__tap('rack',4)`);await wait(50);const ft=ev.J(`COUNTER.at('foot')`),c0=ev.J(`run.cash`),n0=ev.J(`run.rack[4].pw.length`);
    const r=ev.J(`__drag('ring',0,${Math.round(ft.l+ft.w/2)},${Math.round(ft.t+ft.h/2)},true)`);
    ok(ev.J(`getComputedStyle($('shopSell')).display`)!=='none'&&/^Sell \+\$\d$/.test(ev.J(`$('shopSell').textContent`)),`${drop}: sell box up while held (${ev.J(`$('shopSell').textContent`)})`);
    ok(/^Sell · \+\$\d$/.test(r.label),`${drop}: readout over the box: ${r.label}`);ev(`__P('pointerup',${Math.round(ft.l+ft.w/2)},${Math.round(ft.t+ft.h/2)})`);await wait(400);
    ok(ev.J(`run.rack[4].pw.length`)===n0-1&&ev.J(`run.cash`)>c0,`${drop}: sold from the box`);ok(ev.J(`getComputedStyle($('shopSell')).display`)==='none','sell box gone after');ev.w.close();}
  // Sell on the card: tap a power in the pin's card, its name, rule and Sell; nothing on a drag to where the chute was
  {const ev=await open(`?drop=today&sell=card&gear=shelf&labels=off`);ev(`__tap('rack',4)`);await wait(50);ok(!ev.J(`document.querySelector('#shopInfo .ringx')`),'no menu before the tap');
    ev(`__tap('ring',1)`);await wait(50);const tx=ev.J(`document.querySelector('#shopInfo .ringx').textContent`);ok(/Head start/.test(tx)&&/Sell \+\$\d/.test(tx),'tapped power shows name, rule, Sell: '+tx);
    const c0=ev.J(`run.cash`);ev(`document.querySelector('#shopInfo .dsSell').click()`);await wait(50);ok(ev.J(`run.rack[4].pw.join()`)==='quick'&&ev.J(`run.cash`)>c0,'sold on the card');
    ok(!ev.J(`$('shopInfo').hidden`)&&!ev.J(`document.querySelector('#shopInfo .ringx')`),'card stays open on the pin, menu closed');
    ev(`$('shopUndo').click()`);ok(ev.J(`run.rack[4].pw.join()`)==='quick,head','Undo brings it back');
    ok(ev.J(`DSLOG.lines()`).some(l=>l.includes('| sell | on the card: Head start')),'card sell logged');ev.w.close();}
  // gear beside the balls: bought by a drop on the rack
  {const ev=await open(`?drop=finger&sell=chute&gear=balls&labels=on`);const dk=ev.J(`COUNTER.at('deck')`);
    const r=ev.J(`__drag('gear',0,${Math.round(dk.l+dk.w/2)},${Math.round(dk.t+dk.h/2)})`);await wait(300);ok(/^Buy · \$5$/.test(r.label)&&ev.J(`!!run.gear.net`),'gear from the balls row bought: '+r.label);
    ok(!ev.J(`[...document.querySelectorAll('#shop .dslab')].map(e=>e.textContent)`).includes('Your gear'),'"Your gear" goes once gear is owned');
    // New shop deals the fixture again
    ev(`$('shopNext').click()`);await wait(100);ok(!ev.J(`!!run.gear.net`)&&!ev.J(`$('shop').hidden`)&&ev.J(`$('shopNext').textContent`)==='New shop','New shop starts over');
    ok(ev.J(`DSLOG.lines()`).some(l=>l.includes('| new shop')),'new shop logged');ok(ev.J(`$('shopUndo').disabled`),'Undo off after New shop');
    // the game's storage never reaches the page's real localStorage
    ok(!ev.J(`Object.keys(Object.getPrototypeOf(localStorage)?(()=>{const o={};for(let i=0;i<localStorage.length;i++)o[localStorage.key(i)]=1;return o;})():{}).some(k=>/^advten-/.test(k))`),'no advten- keys in real storage');ev.w.close();}
  console.log(`drop-sell-test: ${pass} passed, ${fail} failed`);process.exit(fail?1:0);})();
