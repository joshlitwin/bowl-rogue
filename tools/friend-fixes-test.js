// Chris's three fixes (23 December): READY waits while a line has Next, the way back on the first throw, the bend handle in Game 2, and "Buy Slow first?" when a pin
// was dropped but not placed. Plays them by mouse as a fresh phone at 390x700 and 360x600, and shoots each (OUT, default /tmp/friend-fixes). Mouse, not real touch.
// usage: node tools/friend-fixes-test.js   (PAGE=another copy)
const fs=require('fs'),path=require('path'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const lab='file://'+path.resolve(__dirname,'..',process.env.PAGE||'labs/first-run-guide/index.html'),OUT=process.env.OUT||'/tmp/friend-fixes',FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource',wait=ms=>new Promise(r=>setTimeout(r,ms));
const css=(()=>{try{const f=(p,n,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,p,'files',n)).toString('base64')})}`;return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}catch(e){return '';}})();
let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
(async()=>{fs.mkdirSync(OUT,{recursive:true});for(const [W,H] of [[390,700],[360,600]]){const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled']}),p=(await b.pages())[0];
  await p.setViewport({width:W,height:H,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  await p.goto(lab+'?mute=1');await wait(1500);const e=(f,...a)=>p.evaluate(f,...a),shot=n=>p.screenshot({path:`${OUT}/${W}-${n}.png`});
  const tap=async s=>{const r=await e(s=>{const q=document.querySelector(s).getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2];},s);await p.mouse.click(...r);await wait(350);};
  const cur=()=>e(()=>GD&&!GD.over&&!$('coach').hidden?GD.cur:null),till=async id=>{for(let i=0;i<60;i++){if(await cur()===id)return true;await wait(100);}return false;};
  const boxOk=()=>e(()=>{const r=document.querySelector('#coach .ccap').getBoundingClientRect(),t=$('throw').getBoundingClientRect(),u=$('unready').getBoundingClientRect(),hit=q=>q.width&&q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top;return r.top>=0&&r.bottom<=innerHeight&&!hit(t)&&!hit(u);});
  for(let i=0;i<4&&await e(()=>!$('frGoal').hidden);i++)await tap('#frGoalGo');
  ok(await till('ready'),W+' the first line comes');await tap('#throw');ok(await till('throw')&&await boxOk(),W+' the throw line, clear of THROW and ×');await wait(300);await shot('throw-line');
  await tap('#unready');ok(await e(()=>!g.ready&&g.mode==='aim'),W+' × goes back to aiming');await tap('#throw');await e(()=>{g.phase=.25;});await tap('#throw');
  ok(await till('adv1'),W+' the one-ball line comes');for(let i=0;i<40&&await e(()=>g.mode!=='aim');i++)await wait(100);await wait(200);
  ok(await e(()=>document.body.classList.contains('linenext')&&+getComputedStyle($('throw')).opacity<.6),W+' READY is dimmed under it');await shot('ready-dimmed');
  await tap('#throw');ok(await e(()=>!g.ready)&&await till('adv2'),W+' a tap on READY moves the line on and starts no needle');await tap('#throw');await till('adv2b');await tap('#throw');ok(await till('adv3')&&await e(()=>!document.body.classList.contains('linenext')),W+' READY is lit again on the line that asks for a throw');
  await tap('#throw');ok(await e(()=>g.ready),W+' READY works there');
  // game 2: the ball, then the bend
  await e(()=>{for(const s of GS)if(!['start','bend','peek'].includes(s.id)&&!gDone(s.id))gMark(s,'late');GD.cur=null;GD.txt='';GD.m={};run.game=1;startGame();});await till('start');
  const at=k=>e(k=>{const r=laneR(HPOS[k].X,HPOS[k].Y,1,1);return[r.l,r.t];},k),drag=async(a,dx)=>{await p.mouse.move(...a);await p.mouse.down();for(let i=1;i<=8;i++){await p.mouse.move(a[0]+dx*i/8,a[1]);await wait(20);}await p.mouse.up();await wait(400);};
  await drag(await at('ball'),W*.1);ok(await till('bend')&&await boxOk(),W+' after the ball, the bend handle');await wait(500);await shot('bend-line');
  await drag(await at('bend'),W*.12);ok(await e(()=>gDone('bend')&&GD.cur!=='bend'&&g.mode==='aim'&&!g.ready),W+' dragging it bends the throw and ends the line');await shot('bend-done');
  await e(()=>{GD.cur=null;GD.m={bent:1,moved:1};GD.done=GD.done.filter(x=>!/^(start|bend)/.test(x));run.game=1;startGame();});await wait(3200);ok(!['start','bend'].includes(await cur()),W+' a player who has already moved the ball and bent a throw sees neither line');
  // the shop
  const drop=async(j=0)=>{const q=await e(j=>{const a=COUNTER.at('piece','pin',j),z=COUNTER.at('spot',4);return[[a.l+a.w/2,a.t+a.h/2],[z.l+z.w/2,z.t+z.h*.4]];},j);await p.mouse.move(...q[0]);await p.mouse.down();for(let i=1;i<=12;i++){await p.mouse.move(q[0][0]+(q[1][0]-q[0][0])*i/12,q[0][1]+(q[1][1]-q[0][1])*i/12);await wait(18);}await wait(100);await p.mouse.up();await wait(500);};
  const shop=async(cash,t)=>{await e((cash,t)=>{guideEnd(true);run.game=0;run.cash=cash;run.bought=0;run.rack=run.rack.map(()=>newItem('plain'));g.mode='over';g.toastT=0;rollOffers();run.pinOffers[0]=Object.assign({},run.pinOffers[0],{kind:'pin',t:'slow',cost:3,bought:false});composeOffers();showShop();},cash);await wait(700);};
  await shop(5);await drop();ok(await e(()=>$('scGo')&&!$('scGo').hidden),W+' the pin waits for Place');await tap('#shopNext');ok(await e(()=>!$('buyAsk').hidden&&!$('shop').hidden),W+' "'+await e(()=>$('buyAskT').textContent)+'"');await shot('buy-first');
  ok(await e(()=>[...document.querySelectorAll('#buyAsk *')].every(x=>{const r=x.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+.5&&x.scrollWidth<=x.clientWidth+1;})),W+' nothing in it is cut off');
  await tap('#buyYes');ok(await e(()=>run.cash===2&&run.rack.some(i=>i.t==='slow')&&!$('shop').hidden&&$('buyAsk').hidden&&!$('shopUndo').disabled),W+' Buy places it, takes $3 and stays in the shop with Undo');await shot('bought');
  await tap('#shopNext');await wait(300);ok(await e(()=>run.game===1&&$('shop').hidden),W+' then the button goes to the game');
  await shop(5);await drop();await tap('#shopNext');await tap('#buyNo');await wait(300);ok(await e(()=>run.game===1&&$('shop').hidden&&run.cash===5&&!run.rack.some(i=>i.t==='slow')),W+' Leave it goes on, money kept');
  await shop(5);await drop();await tap('#shopNext');{const h=await e(()=>COUNTER.at('head'));await p.mouse.click(h.l+h.w/2,h.t+h.h-4);await wait(300);}ok(await e(()=>$('buyAsk').hidden&&$('shopNext').getClientRects().length>0),W+' putting the pin down puts the question away');
  await shop(1);await drop();await tap('#shopNext');ok(await e(()=>$('buyAsk').hidden),W+' no question about a pin you can’t pay for');
  await shop(5);await e(()=>{run.pinOffers[0].t='quick';run.pinOffers[0].cost=4;run.pinOffers[1]=Object.assign({},run.pinOffers[1],{t:'shield',cost:4,bought:false});composeOffers();showShop();});await wait(400);
  await drop(0);await tap('#shopNext');await shot('buy-first-long');ok(await e(()=>{const s=$('buyAskT');return s.scrollWidth<=s.clientWidth+1;}),W+' the longest name fits: '+await e(()=>$('buyAskT').textContent+' at '+getComputedStyle($('buyAskT')).fontSize));
  {const h=await e(()=>COUNTER.at('head'));await p.mouse.click(h.l+h.w/2,h.t+h.h-4);await wait(300);}{const a=await e(()=>COUNTER.at('piece','pin',1));await p.mouse.click(a.l+a.w/2,a.t+a.h/2);await wait(400);}await shot('shield-card');
  ok(!errs.length,W+' no page errors '+errs.join(' | '));await b.close();}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})().catch(e=>{console.log(e);process.exit(1);});
