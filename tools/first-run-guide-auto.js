// Plays the first-run guide lab (labs/first-run-guide/) on its own, as a phone that has never played: Chrome with navigator.webdriver false
// (--disable-blink-features=AutomationControlled), a fresh profile, ?mute=1. Mouse input through the page as a player would: the cover's Play, the
// intro's Next, every guide box's Next (a tap on the box), READY and THROW in the green, the ball dragged when the guide asks, the guide's drags in
// the shop (along its own hand) and the button that shows after, the win cards, the prize machine. The aim is set in code (the best throw that isn't
// a gutter, from the page's own sim), so the run gets far enough to see the lines after the first boss.
// Every guide line it meets is shot once (OUT/<W>x<H>/NN-id.png) with its text, and so are the sheets (win cards, shops, the prize machine, her
// cheer). It stops in the first game after the shop that follows the first boss, or when the run ends.
// Mouse events, not real touch input.
// usage: node tools/first-run-guide-auto.js [390x700|360x600 ...]   (OUT, default /tmp/frauto; QS adds to the query, e.g. QS='&next=bar'; BUYALL=1 buys the
// first shop's second pin too, so the shop after the first boss levels the Slow pin and pairs Quick growth onto it; DEBUG=1 prints a little more)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab='file://'+path.resolve(root,process.env.PAGE||'labs/first-run-guide/index.html');   // PAGE=play/game/index.html plays the friends release
const OUT=path.resolve(process.env.OUT||'/tmp/frauto'),FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const sizes=(process.argv.slice(2).length?process.argv.slice(2):['390x700','360x600']).map(s=>s.split('x').map(Number));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
(async()=>{let bad=0;
for(const [W,H] of sizes){const tag=W+'x'+H,dir=path.join(OUT,tag);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
  const br=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled',`--window-size=${W},${H}`],defaultViewport:null});
  const p=(await br.pages())[0]||await br.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,hasTouch:false,isMobile:false});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const css=fontCss();await p.setRequestInterception(true);
  p.on('request',r=>{try{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();}catch(e){}});
  if(process.env.COV)await p.coverage.startJSCoverage({resetOnNavigation:false,includeRawScriptCoverage:true});
  await p.goto(lab+'?mute=1'+(process.env.QS||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(1200);
  const e=(f,...a)=>p.evaluate(f,...a);
  console.log(`\n== ${tag}  navigator.webdriver=${await e(()=>navigator.webdriver)}`);
  const colons=new Map();   // every piece of text on screen with a colon in it (Josh's style: no colons in what players read), and where it was first seen
  const log=[];let n=0;const shot=async name=>{n++;const f=path.join(dir,String(n).padStart(2,'0')+'-'+name+'.png');await p.screenshot({path:f});
    for(const t of await e(()=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode())){const v=x.nodeValue.replace(/\s+/g,' ').trim();
      if(!/[A-Za-z0-9)]:(\s|$)/.test(v))continue;const el=x.parentElement;if(!el||el.closest('script,style,[hidden]'))continue;const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
      if(!r.width||!r.height||cs.visibility==='hidden'||+cs.opacity===0||r.bottom<0||r.top>innerHeight)continue;out.push(v.slice(0,120));}return out;}))if(!colons.has(t))colons.set(t,name);
    const sc=await e(()=>({sh:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,ih:innerHeight,iw:innerWidth}));if(sc.sh>sc.ih+1||sc.sw>sc.iw+1){console.log('  SCROLLS at '+name);bad++;}return f;};
  const mid=r=>[r.l+r.w/2,r.t+r.h/2];
  const R=sel=>e(s=>{const el=document.querySelector(s);if(!el||el.hidden||!el.getClientRects().length)return null;const r=el.getBoundingClientRect();return r.width&&r.height?{l:r.left,t:r.top,w:r.width,h:r.height}:null;},sel);
  const click=async a=>{await p.mouse.click(a[0],a[1]);};
  const drag=async(a,b,steps=14)=>{await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=steps;i++){await p.mouse.move(a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);await sleep(18);}await sleep(120);await p.mouse.up();await sleep(400);};
  const placeBtn=async()=>{for(const s of ['#scGo:not([hidden])','#shop button.tapgo','#clawPlace:not([hidden])','#claw button.tapgo']){const r=await R(s);if(r){await click(mid(r));await sleep(500);return s;}}return null;};
  const seen=new Set(),sheets=new Set();let lastAim='',guard=0,stopWhy='',lastKey='',stuck=0;
  while(guard++<2500){
    const st=await e(()=>{const vis=id=>{const x=document.getElementById(id);return!!x&&!x.hidden;};const box=document.querySelector('#coach .ccap');
      return{cover:vis('frCover'),intro:vis('intro'),goal:vis('frGoal'),cheer:vis('frCheer'),win:vis('win'),shop:vis('shop'),claw:vis('claw'),over:vis('over'),
        cur:typeof GD!=='undefined'&&GD&&!GD.over&&!document.getElementById('coach').hidden?GD.cur:null,txt:box?box.querySelector('p').textContent:'',next:box?!box.querySelector('.cnext').hidden:false,
        game:run&&run.game,frame:g&&g.frame,mode:g&&g.mode,ready:g&&g.ready,toast:g&&g.toast==='x'&&g.toastT>0&&!!document.querySelector('#toast .gut2'),
        clawMode:typeof CL!=='undefined'&&CL?CL.mode:null,took:!!(run&&run.claw&&run.claw.took),placed:!!(run&&run.claw&&run.claw.placed),deck:vis('clawDeck'),guide:typeof GD!=='undefined'&&!!GD&&!GD.over,cash:run&&run.cash};});
    const key=JSON.stringify([st.cur,st.game,st.frame,st.mode,st.ready,st.win,st.shop,st.claw,st.clawMode,st.took,st.placed]);if(key===lastKey){if(++stuck>120){await shot('stuck');stopWhy='stuck at '+key;break;}}else{stuck=0;lastKey=key;}
    if(st.over){await sleep(2500);const t=await e(()=>typeof GD!=='undefined'&&GD&&GD.cur&&!document.getElementById('coach').hidden?GD.cur+': '+document.querySelector('#coach .ccap p').textContent:'');if(t){log.push('['+t+']');console.log('  over '+t);}await shot('run-over');stopWhy='run over in game '+(st.game+1);break;}
    if(st.game>=3&&!st.shop&&!st.win&&!st.claw&&st.mode==='aim'){await shot('game4');stopWhy='reached game 4';break;}
    if(st.intro&&!st.cur){const k='intro'+st.game;if(!sheets.has(k)){sheets.add(k);await sleep(900);await shot(k);}await click(mid(await R('#introGo')));await sleep(900);continue;}
    if(st.cover){await shot('cover');await click(mid(await R('#frPlay')));await sleep(900);continue;}
    if(st.goal){const k='goal'+(await e(()=>FRGI));if(!sheets.has(k)){sheets.add(k);await sleep(300);await shot(k);}await click(mid(await R('#frGoalGo')));await sleep(700);continue;}
    if(st.cheer){if(!sheets.has('cheer')){sheets.add('cheer');await sleep(700);await shot('cheer');log.push('[cheer] '+await e(()=>document.getElementById('frCheerT').textContent+' / '+document.getElementById('frCheerP').textContent));}await click(mid(await R('#frCheerGo')));await sleep(600);continue;}
    if(st.cur&&!seen.has(st.cur)){seen.add(st.cur);await sleep(450);const t2=await e(()=>document.querySelector('#coach .ccap p').textContent);
      const b=await R('#coach .ccap');const off=!b||b.t<0||b.t+b.h>H;if(off){bad++;console.log('  OFF SCREEN '+st.cur);}
      log.push(`[${st.cur}] ${t2}`);console.log(`  g${st.game+1} f${st.frame+1} ${st.cur}: ${t2}`);await shot(st.cur);}
    if(st.cur&&st.next){const b=await R('#coach .ccap');await click([b.l+b.w*0.35,b.t+b.h*0.5]);await sleep(450);continue;}   // a tap on the box itself (eighth pass)
    if(st.toast&&st.mode!=='roll'){const r=await R('#toast');if(r){if(!sheets.has('gutcard'+st.frame)){sheets.add('gutcard'+st.frame);await sleep(500);await shot('gutter-card');}await click(mid(r));await sleep(400);continue;}}
    if(st.win){const k='win'+st.game;if(!sheets.has(k)&&!st.cur){await sleep(2600);sheets.add(k);await shot(k);continue;}
      if(st.cur&&!st.next){const s2=await e(c=>{const s=GS.find(x=>x.id===c);return s&&s.done!=='next';},st.cur);}
      if(!st.cur||['win3','boss3','winBoss'].includes(st.cur)){await sleep(300);await click(mid(await R('#winNext')));await sleep(900);}else await sleep(200);continue;}
    if(st.claw){if(!sheets.has('claw')){await sleep(1600);sheets.add('claw');await shot('claw');continue;}
      if(!st.took&&st.clawMode==='idle'&&(!st.cur||st.cur==='claw2')){await e(()=>clawPick(0));await sleep(300);await click(mid(await R('#clawGo')));await sleep(3500);continue;}
      if(st.took&&!st.placed&&st.deck){if(!sheets.has('clawdeck')){sheets.add('clawdeck');await sleep(400);await shot('claw-deck');}
        const ab=await e(()=>{const ped=document.getElementById('clawPed'),m=document.getElementById('clawMap');if(!ped||!m||!m._hit)return null;const pr=ped.getBoundingClientRect(),mr=m.getBoundingClientRect();
          const h=m._hit.find(q=>run.rack[q.i]&&run.rack[q.i].t==='plain')||m._hit[0];return[[pr.left+pr.width/2,pr.top+pr.height/2],[mr.left+h.fx,mr.top+h.fy-h.ry]];});
        if(ab){await drag(ab[0],ab[1]);await sleep(300);if(!sheets.has('clawdrop')){sheets.add('clawdrop');await shot('claw-dropped');}const pb=await placeBtn();if(!pb){await e(()=>{const h=document.getElementById('clawMap')._hit[0];clawPut(h.i);});}}
        else await e(()=>{const h=document.getElementById('clawMap')._hit[0];clawPut(h.i);});await sleep(600);continue;}
      if(st.placed){if(!sheets.has('clawplaced')){sheets.add('clawplaced');await shot('claw-placed');}await click(mid(await R('#clawGo')));await sleep(1000);continue;}
      await sleep(200);continue;}
    if(process.env.DEBUG&&st.shop&&st.game===2)console.log('   dbgshop',await e(()=>{const pr=GS.find(x=>x.id==='pair');return JSON.stringify({cur:GD.cur,done:GD.done.filter(x=>/pair|level/.test(x)),gShop:gShop(),boss:!!bossOf(run.game+1),at:pr.at(),req:pr.req,late:pr.late(),el:!!pr.el(),offers:run.pinOffers.map(o=>o.t+(o.bought?'*':'')+o.cost),cash:run.cash,rack:run.rack.map(it=>it.t+(it.t2?'+'+it.t2:'')+(it.lv||''))});}));
    if(st.shop){const k='shop'+st.game;if(!sheets.has(k)){await sleep(900);sheets.add(k);await shot(k);continue;}
      if(st.cur==='rule'){await click(mid(await R('#shopCond')));await sleep(700);await shot('rule-card');await e(()=>$('shopInfo').querySelector('.x').click());await sleep(700);continue;}   // the badge for a game with its own rule
      let hand=st.cur?await e(c=>{const s=GS.find(x=>x.id===c);return s&&s.hand?s.hand():null;},st.cur):null;
      if(!hand&&st.cur==='pin3'&&process.env.BUYALL)hand=await e(()=>{const j=run.pinOffers.findIndex(o=>o&&!o.bought&&o.cost<=run.cash);return j>=0?gDrag(j,gPlain()):null;});   // BUYALL=1: takes the first shop's second pin too
      if(hand&&hand.length===2){const before=st.cash;await drag(hand[0],hand[1]);await sleep(300);await shot('drop-'+st.cur);const pb=await placeBtn();await sleep(500);
        if(process.env.DEBUG&&st.game===2)for(let i=0;i<3;i++){console.log('   probe',await e(()=>{const pr=GS.find(x=>x.id==='pair');return JSON.stringify({tail:GD.done.slice(-3),tl:(typeof TIPLOG!=='undefined'&&TIPLOG?TIPLOG.slice(-4):null),cur:GD.cur,away:GD.away,hid:$('coach').hidden,gShop:gShop(),on:onSheet('shop'),held:COUNTER.held(),info:!$('shopInfo').hidden,at:pr.at(),el:!!pr.el(),down:GD.down,sheets:[...document.querySelectorAll('.sheet:not([hidden])')].map(x=>x.id)});}));await sleep(100);}
        const after=await e(()=>run.cash);log.push(`  (drag for ${st.cur}: ${pb||'no button'}, cash ${before} -> ${after})`);console.log(`    drag for ${st.cur}: ${pb||'no button'}, cash ${before} -> ${after}`);
        if(after===before){await e(()=>{const b=document.querySelector('#shop .cblock');});await click(mid(await R('#shopNext')));await sleep(900);}continue;}
      if(st.cur&&!st.next&&!hand&&!['bossGo','pin3','bossPin','level','pair'].includes(st.cur)){await sleep(300);continue;}   // a line that waits for something the driver doesn't do: leave below
      await sleep(1300);const again=await e(()=>typeof GD!=='undefined'&&GD&&GD.cur&&!document.getElementById('coach').hidden?GD.cur:null);   // a person reads before leaving: the next line has time to come
      if(again&&again!==st.cur)continue;
      await click(mid(await R('#shopNext')));await sleep(1000);continue;}
    if(process.env.DEBUG&&st.game===1&&st.frame<=1&&st.mode==='aim')console.log('   dbg',await e(()=>JSON.stringify({m:GD.m,done:GD.done.filter(x=>/start|home|zoom/.test(x)),cur:GD.cur,lane:gLane(),toast:g.toast,tt:g.toastT,sx:g.sx,ball:!!HPOS.ball})));
    if(st.mode==='aim'&&!st.ready&&!st.cur&&await e(()=>!GD||!GD.cur)&&lastAim!==st.game+':'+st.frame){lastAim=st.game+':'+st.frame;await sleep(900);continue;}   // a person looks at the lane before aiming
    if(st.mode==='aim'&&!st.ready&&await e(()=>!!g.toast&&g.toast!=='x'&&g.toastT>0)){await sleep(200);continue;}   // a person waits for the Game card to go
    if(st.mode==='aim'&&!st.ready){
      if(st.cur==='start'&&await e(()=>GS.find(x=>x.id==='start').first())){const a=await e(()=>{const r=laneR(HPOS.ball.X,HPOS.ball.Y,1,1);return[r.l,r.t];});await drag(a,[a[0]+(W*0.1),a[1]]);await sleep(300);await shot('start-moved');continue;}
      if(st.cur==='bend'&&await e(()=>GS.find(x=>x.id==='bend').first())){const a=await e(()=>{const r=laneR(HPOS.bend.X,HPOS.bend.Y,1,1);return[r.l,r.t];});await drag(a,[a[0]+(W*0.1),a[1]]);await sleep(300);await shot('bend-moved');continue;}
      if((process.env.GUTFRAME&&st.game===0&&st.frame===+process.env.GUTFRAME)||process.env.LOSE&&st.game===0&&st.frame%2===0){await e(()=>{g.ex=6;g.bend=-12;g.bx=(g.sx+6)/2-6;fixBend();});await sleep(150);await click(mid(await R('#throw')));await sleep(350);continue;}   // GUTFRAME=n: a gutter on game 1's frame n+1, to see the gutter card
      await e(()=>{let best=null,bs=-1e9;for(let ex=40;ex<=320;ex+=4)for(const bend of [0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(g.sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
        if(cs.ball.gutter)continue;const d=cp.filter(q=>q.down);const v=d.reduce((a,q)=>a+q.v,0)+d.length*.01;if(v>bs){bs=v;best={ex,bend};}}if(best){g.ex=best.ex;g.bend=best.bend;g.bx=(g.sx+best.ex)/2+best.bend/2;fixBend();}});
      await sleep(150);await click(mid(await R('#throw')));await sleep(350);continue;}
    if(st.mode==='aim'&&st.ready){for(let i=0;i<700;i++){if(await e(()=>Math.abs(tri(g.phase))<.04))break;await sleep(4);}await click(mid(await R('#throw')));await sleep(600);continue;}
    await sleep(120);}
  if(!stopWhy)stopWhy='guard';
  console.log('  stop: '+stopWhy+(errs.length?'  PAGE ERRORS: '+errs.join(' | '):''));if(errs.length)bad++;
  const gd=await e(()=>GD?{done:GD.done,over:GD.over}:null);
  if(colons.size){console.log('  COLONS on screen:');for(const [t,w] of colons)console.log('    '+w+': '+t);}
  fs.writeFileSync(path.join(dir,'lines.txt'),log.join('\n')+'\n\nstop: '+stopWhy+'\nguide done: '+JSON.stringify(gd)+'\n'+[...colons].map(([t,w])=>'colon at '+w+': '+t).join('\n')+'\n');
if(process.env.COV){const cov=await p.coverage.stopJSCoverage();const out=[];for(const e of cov){if(!e.rawScriptCoverage)continue;for(const f of e.rawScriptCoverage.functions)if(f.functionName)out.push([f.functionName,f.ranges[0].count]);}require('fs').mkdirSync(process.env.COV,{recursive:true});require('fs').writeFileSync(require('path').join(process.env.COV,'auto-'+tag+'.json'),JSON.stringify(out));}  await br.close();}
console.log(bad?'\nproblems: '+bad:'\nno scroll, no box off screen, no page errors');process.exit(bad?1:0);})().catch(e=>{console.log('error: '+e.stack);process.exit(1);});
