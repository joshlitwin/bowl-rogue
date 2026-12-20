var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// jsdom checks for the Drop lab (labs/archive/drop-sell/index.html; built by tools/drop-sell-build.js). Its four settings were retired on 9 December (Josh's
// picks are the game's own behaviour: tools/counter-test.js checks them in the game); this checks the lab still opens in its shop on the fixture,
// has the picks (no chute, gear beside the balls, a drop under the finger, Sell on the card), logs each drag and a card's Sell, deals New shop, and
// keeps the game's storage in memory. Synthetic pointer events (pointerType touch) through the counter's own handlers.
// usage: node tools/drop-sell-test.js
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom');
const html=fs.readFileSync(path.join(__dirname,'../labs/archive/drop-sell/index.html'),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m);}};
async function open(qs){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/archive/drop-sell/'+(qs||'')});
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
(async()=>{
  {const ev=await open('');
    ok(!ev.J(`$('shop').hidden`),'the lab opens in the shop');ok(!ev.errs.length,'no page errors: '+ev.errs.join(' | '));
    ok(ev.J(`$('shopNew').textContent`)==='⚙ Lab'&&ev.J(`$('shopNext').textContent`)==='New shop','⚙ Lab and New shop in the buttons');
    ok(ev.J(`!$('shopSell')&&!document.querySelector('#shop .case')`),'no Sell chute, no gear case');
    ok(ev.J(`(()=>{const a=COUNTER.at('piece','gear',0),d=COUNTER.at('dish');return a.t+a.h>d.t;})()`),'the gear stands in the balls\' row');
    ok(ev.J(`typeof DS==='undefined'`),'no settings left');
    // a drop lands on the pin under the finger: the Runner with the finger on the 5 pin's body levels it up
    const s=ev.J(`__spot(4)`),x=Math.round(s.l+s.w/2),y=Math.round(s.t+s.h*.45);
    const r=ev.J(`__drag('pin',0,${x},${y})`);await wait(300);
    ok(r.label==='Level up · $6'&&ev.J(`run.rack[4].lv`)===2,`the Runner on the 5 pin's body: Level up there (${r.label})`);
    const lines=ev.J(`DSLOG.lines()`);ok(lines.some(l=>/\| drag \| held: pin Runner \$6 \| let go: on 5 pin \(its body\).*landed: 5 pin \[Level up · \$6\] \| Level up · \$6 done$/.test(l)),'the log has the drag, where the finger let go and what it landed on: '+lines.slice(-1));
    // over nothing: the plain line in the top bar
    const dk=ev.J(`COUNTER.at('deck')`),sp=ev.J(`__spot(6)`);
    const r2=ev.J(`__drag('pin',1,${Math.round(dk.l+12)},${Math.round(sp.t-30)})`);ok(r2.label==='Drop it on a pin',`over nothing: ${r2.label}`);await wait(300);
    ok(ev.J(`DSLOG.lines()`).slice(-1)[0].includes('landed: nothing | back, nothing bought'),'a drop on nothing logged');
    // Sell on the card
    ev(`__tap('rack',4)`);await wait(50);ok(!ev.J(`document.querySelector('#shopInfo .rsell')`),'no Sell before a ring is tapped');
    ev(`__tap('ring',1)`);await wait(50);const c0=ev.J(`run.cash`);
    ok(ev.J(`$('shopInfo').querySelector('.rsell').textContent`)==='Sell +$3','a tapped ring: Sell +$3');
    ev(`$('shopInfo').querySelector('.rsell').click()`);await wait(50);ok(ev.J(`run.rack[4].pw.join()`)==='quick'&&ev.J(`run.cash`)===c0+3,'sold on the card');
    const L2=ev.J(`DSLOG.lines()`);ok(L2.some(l=>l.includes('| card | opened Head start on your 5 pin'))&&L2.some(l=>l.includes('| sell | on the card: Head start from your 5 pin | Sell · +$3 done')),'the card and the sale logged');
    ev(`$('shopUndo').click()`);ok(ev.J(`run.rack[4].pw.join()`)==='quick,head'&&ev.J(`DSLOG.lines()`).slice(-1)[0].endsWith('| undo'),'Undo brings it back, logged');
    // gear beside the balls: bought by a drop on the rack
    const r3=ev.J(`__drag('gear',0,${Math.round(dk.l+dk.w/2)},${Math.round(dk.t+dk.h/2)})`);await wait(300);ok(r3.label==='Buy · $5'&&ev.J(`!!run.gear.net`),'gear bought by a drop on the rack: '+r3.label);
    // the log sheet
    ev(`$('shopNew').click()`);ok(!ev.J(`$('dsLab').hidden`)&&/lines?$/.test(ev.J(`$('dsN').textContent`)),'⚙ Lab opens the log sheet');ev(`$('dsBack').click()`);ok(ev.J(`$('dsLab').hidden`),'and closes');
    // New shop deals the fixture again
    ev(`$('shopNext').click()`);await wait(100);ok(!ev.J(`!!run.gear.net`)&&!ev.J(`$('shop').hidden`)&&ev.J(`$('shopNext').textContent`)==='New shop','New shop starts over');
    ok(ev.J(`DSLOG.lines()`).some(l=>l.includes('| new shop')),'new shop logged');ok(ev.J(`$('shopUndo').disabled`),'Undo off after New shop');
    // the game's storage never reaches the page's real localStorage
    ok(!ev.J(`(()=>{const o=[];for(let i=0;i<localStorage.length;i++)o.push(localStorage.key(i));return o;})()`).some(k=>/^advten-/.test(k)),'no advten- keys in real storage');
    ok(!ev.errs.length,'no page errors at the end: '+ev.errs.join(' | '));ev.w.close();}
  console.log(`drop-sell-test: ${pass} passed, ${fail} failed`);process.exit(fail?1:0);})();
