var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Grown pins lab's guided first run (labs/archive/grown-pins/, 11 December; docs/design/grown/guide.md), played in headless Chrome with mouse input:
// the Tutorial (?tutorial=1&new=1) from the first box to the guide's end, at 390x700 and 360x600. Every step it meets is checked:
//  - while a box is up, a touch outside its lit spot lands on the blocker, and one inside reaches the game (the lock);
//  - the step's action, done with the mouse through the hole (drag the ring, READY, THROW, drag the diamond and the ball, drag a counter pin onto
//    a rack pin, tap a pin, hold Next), moves it on; a read step moves on only with Next;
//  - the advance after a ball waits while its step is up (the score, the strike, the doubling);
//  - the first shops are the shop's own draw (16 December: the guide explains the words on your pins and leaves the drop to you); no shop tip shows while the guide runs;
//  - the box never leaves the screen, and the page never scrolls.
// A shot of every step goes to OUT (default /tmp/grown-guide/shots). Mouse events, not real touch input.
// usage: node tools/grown-guide-test.js [390x700|360x600 ...]
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab='file://'+path.join(root,'labs/archive/grown-pins/index.html');
const out=path.resolve(process.env.OUT||'/tmp/grown-guide/shots');fs.mkdirSync(out,{recursive:true});
let fails=0;const ok=(m,c)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const sizes=(process.argv.slice(2).length?process.argv.slice(2):['390x700','360x600']).map(s=>s.split('x').map(Number));
(async()=>{const br=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});
for(const [W,H] of sizes){const tag=W+'x'+H,p=await br.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(lab+'?tutorial=1&new=1');await sleep(1500);
  const e=f=>p.evaluate(f);
  await e(()=>{TARGETS.forEach((t,i)=>TARGETS[i]=Math.min(t,45));run.target=Math.min(run.target,45);});   // 12 December: this test is about the guide, not the run; easy targets keep a straight-ball bot alive to the last shop step
  const cur=()=>e(()=>guideOn()&&GD.cur&&!$('coach').hidden?GD.cur:null);
  const box=()=>e(()=>{const c=$('coach').querySelector('.ccap').getBoundingClientRect();return{t:c.top,b:c.bottom,txt:$('coach').querySelector('.ccap p').textContent,next:!$('coach').querySelector('.cnext').hidden};});
  const hit=(x,y)=>e(`(()=>{const el=document.elementFromPoint(${x},${y});return el?(el.id||el.className||el.tagName):'';})()`);
  const mid=r=>[r.l+r.w/2,r.t+r.h/2];
  const drag=async(a,b,steps=12)=>{await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=steps;i++){await p.mouse.move(a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);await sleep(16);}await sleep(80);await p.mouse.up();};
  const click=async a=>{await p.mouse.click(a[0],a[1]);};
  const R=id=>e(`(()=>{const r=elR('${id}');return r&&{l:r.l,t:r.t,w:r.w,h:r.h};})()`);
  const seen=[],shots=new Set(),info={};let lastBall=0,guard=0,blockedOK=0,blockedN=0,holdOK=0,holdN=0;
  const lockCheck=async(id,inside,all=inside?[inside]:[])=>{   // a touch on the READY bar or the score bar (whichever is outside the lit spot) lands on the blocker; the lit spot doesn't
    const r=await e(`(()=>{const k=$('coach').querySelector('.cblock');return k.hidden?null:1;})()`);if(!r)return;
    const capR=await e(()=>{const r=$('coach').querySelector('.ccap').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height};}),readStep=!inside&&id!=='goal';   // 12 December: a lane read box lets READY through, and the box itself takes touches
    const inShop=await e(()=>!$('shop').hidden);   // 12 December, 17:22: the shop's steps point but never block
    for(const pid of inShop?[]:['throw','goal','rackBtn']){if(pid==='throw'&&readStep)continue;const q=await R(pid);if(!q)continue;const c=mid(q);const und=await e(()=>!$('shop').hidden&&!$('shopUndo').disabled)?await R('shopUndo'):null;   /* 12 December, 16:35: Undo is always open under a box */
      if(all.concat([capR],und?[und]:[]).some(q=>c[0]>=q.l-8&&c[0]<=q.l+q.w+8&&c[1]>=q.t-8&&c[1]<=q.t+q.h+8))continue;blockedN++;if((await hit(c[0],c[1]))==='cblock')blockedOK++;else console.log('  not blocked at',id,pid,await hit(c[0],c[1]));break;}
    if(inside){const c=mid(inside),h=await hit(c[0],c[1]);blockedN++;if(h!=='cblock')blockedOK++;else console.log('  lit spot blocked at',id);}};
  while(guard++<900){
    const st=await e(()=>({on:guideOn(),cur:guideOn()&&!$('coach').hidden?GD.cur:null,mode:g.mode,ready:g.ready,game:run.game,frame:g.frame,shop:!$('shop').hidden,win:!$('win').hidden,over:!$('over').hidden,claw:!$('claw').hidden,intro:!$('intro').hidden,tip:COUNTER.tip&&COUNTER.tip()?COUNTER.tip().k:null,step:g.step?g.step.t:null,peek:!!PEEK,done:GD.done.slice()}));
    if(!st.on)break;
    if(st.tip){ok('no shop tip while the guide runs ('+st.tip+')',false);}
    const id=st.cur;
    if(id){const b=await box();if(!seen.includes(id)){seen.push(id);info[id]=b.txt;
        ok(`${tag} ${id}: "${b.txt}"`,b.t>=0&&b.b<=H&&b.txt.length>0);
        await sleep(350);await p.screenshot({path:path.join(out,tag+'-'+String(seen.length).padStart(2,'0')+'-'+id+'.png')});
        const sc=await e(()=>({y:scrollY,h:document.documentElement.scrollHeight,ih:innerHeight}));ok(`${tag}   no scroll`,sc.y===0&&sc.h<=sc.ih+1);}
      if(b.next){
        if(st.step!==null){const t0=st.step;await sleep(500);const t1=await e(()=>g.step?g.step.t:null);holdN++;if(t1!==null&&Math.abs(t1-t0)<1e-6)holdOK++;else console.log('  advance not held at',id,t0,t1);}
        await lockCheck(id,null);await click(await e(()=>{const r=$('coach').querySelector('.cnext').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];}));await sleep(250);continue;}
      const lit=await e(`(()=>{const s=GS.find(x=>x.id==='${id}'),r=s.el&&s.el();const a=Array.isArray(r)?r.filter(Boolean):[r];return a.map(q=>({l:q.l,t:q.t,w:q.w,h:q.h}));})()`),readR=await e(`(()=>{const s=GS.find(x=>x.id==='${id}');return s.read?s.read().filter(Boolean).map(q=>({l:q.l,t:q.t,w:q.w,h:q.h})):[];})()`);   // 12 December: the shop steps' read holes (any pin can be tapped and read) count as open
      await lockCheck(id,lit[0],lit.concat(readR));
      if(id==='aim'||id==='bend'||id==='start'){const a=await e(`(()=>{const h=HPOS['${id==='aim'?'aim':id==='bend'?'bend':'ball'}'];const r=laneR(h.X,h.Y,1,1);return[r.l,r.t];})()`);await drag(a,[a[0]+(id==='bend'?-28:30),a[1]]);}
      else if(id==='ready'||id==='throw'){await click(mid(await R('throw')));}
      else if(id==='winnext'){await click(mid(await R('winNext')));}
      else if(id==='over'){await click(mid(await R('again')));}
      else if(id==='hold'){const c=mid(await R('next'));await p.mouse.move(c[0],c[1]);await p.mouse.down();await sleep(400);await p.mouse.up();}
      else if(id==='peek'){await click(mid(lit[0]));await sleep(300);ok(`${tag}   tapping the lit pin opens its card`,await e(()=>!!PEEK));await e(()=>peekOff());}
      else if(id==='buy'||id==='level'||id==='pair'||id==='swap'){const h=await e(`GS.find(x=>x.id==='${id}').hand()`);
        if(id==='buy'&&!info.read){const q=await e(`(()=>{const j=run.pinOffers.findIndex((o,j)=>o.t!==GPIN);const r=COUNTER.at('piece','pin',j);return r&&[r.l+r.w/2,r.t+r.h/2];})()`);   // 12 December: another pin can be tapped and read, and doesn't lift
          if(q){await click(q);await sleep(350);info.read=1;ok(`${tag}   during the buy, tapping another counter pin opens its card`,await e(()=>!document.getElementById('shopInfo').hidden));
            await click([8,Math.round(H*.55)]);await sleep(300);ok(`${tag}   a touch outside closes the card`,await e(()=>$('shopInfo').hidden));}}
        const off=await e(()=>run.pinOffers.map(o=>o.t+(o.bought?'*':'')));info[id+'-counter']=off.join(' ');info.n=(info.n||0)+1;if(process.env.DBG&&info.n>2&&info.n<5)console.log('DBG',id,JSON.stringify(h),await e(()=>JSON.stringify({card:!$('shopInfo').hidden,blk:$('coach').querySelector('.cblock').hidden,cur:GD.cur,held:COUNTER.held(),at:document.elementFromPoint(...[0,0].map(x=>x+1)).id,rack:run.rack.map(i=>i.t).join(',')})),await e(`(()=>{const el=document.elementFromPoint(${h[0][0]},${h[0][1]});return el&&(el.id||el.className||el.tagName);})()`));await drag(h[0],h[1],16);await sleep(400);if(await e(()=>!!document.querySelector('#shopInfo .tapgo, #scGo:not([hidden])'))){ok(`${tag}   ${id}: the drop waits for the confirm by the pin (${await e(()=>document.querySelector('#shopInfo .tapgo, #scGo:not([hidden])').textContent)})`,true);await click(mid(await e(()=>{const r=document.querySelector('#shopInfo .tapgo, #scGo:not([hidden])').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height};})));await sleep(400);}
        const r=await e(()=>run.rack.filter(it=>!isT(it,'plain')).map(it=>it.t+(it.lv>1?' L'+it.lv:'')+(it.t2?'+'+it.t2:'')));info[id+'-rack']=r.join(' ');}
      await sleep(250);continue;}
    // no box: play on
    if(st.intro){await e(()=>$('introGo').click());await sleep(300);continue;}
    if(st.win){await sleep(3200);if(!(await cur()))await e(()=>{if(!$('win').hidden)$('winNext').click();});await sleep(300);continue;}
    if(st.claw){await e(()=>{if(run.claw&&!run.claw.took){CL&&CL.mode;}});await e(()=>{run.claw.done=true;$('claw').hidden=true;showShop();});await sleep(300);continue;}
    if(st.shop){await sleep(500);if(await cur())continue;await e(()=>{const b=$('shopNext');b.click();if(!$('shop').hidden)b.click();});await sleep(500);continue;}
    if(st.over){await sleep(400);continue;}
    if(st.mode==='aim'&&!st.ready&&!st.peek){await sleep(450);if(await cur())continue;if(!st.done.some(k=>k.startsWith('throw')))continue;   // the guide's own throw comes first
      // throw a ball: aimed at the most valuable standing pins (a front pin about to cross first), READY and THROW with the mouse
      await e(()=>{const up=g.pins.filter(p=>!p.down&&!p.broke),f=up.filter(p=>p.k===LK()&&p.v>1),t=(f.length?f:up).sort((a,b)=>b.v-a.v)[0];g.ex=t?t.x+(Math.random()*10-5):180;g.sx=180+(Math.random()*20-10);g.bend=0;g.bx=(g.sx+g.ex)/2;});
      const t=mid(await R('throw'));await click(t);await sleep(200+Math.random()*300);if(await cur())continue;await click(t);await sleep(300);continue;}
    if(st.peek){await e(()=>peekOff());continue;}
    await sleep(200);}
  const fin=await e(()=>({over:GD.over,done:GD.done,rack:run.rack.filter(it=>!isT(it,'plain')).map(it=>it.t+' L'+(it.lv||1)+(it.t2?'+'+it.t2+' L'+(it.lv2||1):'')),game:run.game}));
  console.log(tag,'steps seen:',seen.join(' '));console.log(tag,'done:',fin.done.join(' '));for(const k in info)if(/-/.test(k))console.log(' ',k,info[k]);
  ok(`${tag} the guide finished`,fin.over&&!fin.done.includes('skipped'));
  ok(`${tag} it met the throw, a ball's score or a strike, the advance, the bend and start, the win card and the three shop drops`,['goal','aim','ready','throw','advance','bend','start','buy','level','swap','hold'].every(k=>seen.includes(k)&&fin.done.includes(k))&&(seen.includes('score')||seen.includes('strike')));
  ok(`${tag} the first shop is the shop's own draw (16 December: the guide no longer stocks it)`,!!info['buy-counter']);
  ok(`${tag} after the shop steps: the guide made no drop for you (16 December: it explains the words on your pins and leaves the choice)`,!/L2|\+/.test(info['level-rack']||''));
  ok(`${tag} touches outside the lit spot were blocked, inside it reached the game (${blockedOK}/${blockedN})`,blockedN>0&&blockedOK===blockedN);
  ok(`${tag} the advance waited while its step was up (${holdOK}/${holdN})`,holdN>0&&holdOK===holdN);
  ok(`${tag} no page errors`,!errs.length);if(errs.length)console.log(errs.slice(0,5));
  // a reload carries on, and Skip ends it
  await p.goto(lab+'?tutorial=1');await sleep(1200);ok(`${tag} a reload keeps the finished guide finished`,await e(()=>!!GD&&GD.over));
  await p.goto(lab+'?tutorial=1&new=1');await sleep(1500);await p.waitForFunction(()=>guideOn()&&GD.cur==='goal'&&!$('coach').hidden,{timeout:8000}).catch(()=>{});
  await e(()=>$('coach').querySelector('.cskip').click());await sleep(300);
  ok(`${tag} Skip ends it and lifts the lock`,await e(()=>GD.over&&GD.done.includes('skipped')&&$('coach').hidden&&$('coach').querySelector('.cblock').hidden&&!document.body.classList.contains('coaching')));
  await p.close();}
await br.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
