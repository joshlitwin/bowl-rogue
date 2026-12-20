var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Pro shop counter in the game (labs/advancing-ten-pin/index.html, docs/design/shop-final/PORT.md step 9), in headless Chrome
// at 390x700 and 360x600, DPR 2, fonts from /tmp/gamefonts (as tools/ui2-shots.js). Each case is the fixture (tools/counter-fixture.js) plus a tweak.
// usage: node tools/counter-shots.js [outdir] [case,case...]   (default /tmp/counter-shots, every case)
// Cases: rec, night, computer, arrival (after a won game, in each level's look), many (mid-run, many owned pieces: gear shelf, levelled pins,
// three-band pins, a hooked ball, 8 bosses), first (a first-time player's first shop: no balls, no gear, no Reroll), card-pin, card-rack (a rack
// pin's card with its rings), card-boss, drag states (held, held-pow, place, replace, levelup, top, fit, fit3, full, swap, move, ball, ball-replace,
// gear, poor; a drop lands on the pin under the finger, so the finger goes on the pin's body), sell (a ring tapped on a pin's card: its rule and Sell), after-drop (Undo lit), walk (the walkthrough's shop steps: pows, pins, bosses), lab (the lab in the same state, for game-vs-lab).
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),GAME='file://'+path.join(root,'labs/advancing-ten-pin/index.html'),LAB='file://'+path.join(root,'labs/archive/shop-final/index.html');
const OUT=path.resolve(process.argv[2]||'/tmp/counter-shots'),ONLY=process.argv[3]?process.argv[3].split(','):null;fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+ff('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);
const SETUP=require('./counter-fixture.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// tweaks on top of the fixture, as page code
const MANY=`(()=>{run.len=8;setRunLen(8);run.bosses=pickBosses();run.game=7;stage=stageOf(run.game);setChrome(stage);startGame();g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[999];g.frame=5;g.mode='over';endGame();if(!$('win').hidden)$('winNext').click();if(run.claw&&!$('claw').hidden){run.claw.done=true;clawDone();}
  const P=(t,pw,lv)=>Object.assign(newItem(t),{pw:pw||[]},lv>1?{lv}:{});
  run.rack=[P('crown',['spark','quick','head'],3),P('twin',['rent'],2),P('runner',['spark','spark']),P('plain',['lantern','bomb','slow']),P('anchor',[],2),P('plain',['rent']),P('target',['head','quick','spark'],3),P('huddle'),P('plain',['shield']),P('burner',[],2)];
  run.hook='small';run.ball='small';run.gear={net:true,bell:true,chain:true,brake:true,seed:true,steady:true,stand:true,wrist:true};applyKit();swapBtn();
  run.pinOffers=['crown','twin','glass'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));run.pinOffers[2].bought=true;
  run.ballStock=['big','plastic'];run.ballOffers=run.ballStock.map(k=>({kind:'ball',t:k,name:BALLOFFERS[k].name,text:BALLOFFERS[k].text,cost:BALLOFFERS[k].cost,bought:false}));
  run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};run.cash=31;composeOffers();showShop();return run.game;})()`;
const CASES={
  rec:{q:'?look=rec'},night:{q:'?look=night'},computer:{q:'?look=computer'},arrival:{q:'?look=arrival'},
  many:{q:'',tw:MANY},
  // the breaking pins lab (?breaking=): a rental on the counter, and one on the rack with its card open
  breaking:{q:'?look=rec&breaking=rental',tw:`rollPins();composeOffers();run.rack[4]=Object.assign(newItem('runner'),{brk:2});showShop();`},
  'breaking-card':{q:'?look=rec&breaking=rental',tw:`rollPins();composeOffers();run.rack[4]=Object.assign(newItem('runner'),{brk:2});showShop();`,tap:['rack',4]},
  'breaking-wear':{q:'?look=rec&breaking=wear',tw:`rollPins();composeOffers();showShop();`,tap:['pin',0]},
  // the longest one-word power names side by side (Untouched shrank to 10 px at 360 wide, 9 December)
  longnames:{q:'?look=rec',tw:`run.powOffers=['tap','quick','pull'].map(t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false}));showShop();`},
  first:{q:'?progress=on',pre:'firsttime',tw:`(()=>{run.cash=9;showShop();return [run.ballOffers.length,!!run.gearOffer,$('shopReroll').hidden];})()`},
  'card-pin':{tap:['pin',0]},'card-rack':{tap:['rack',4]},'card-boss':{tapSel:'#shopResult .bosses button'},'card-gear':{tap:['gear',0]},
  held:{drag:['pin',1,null]},'held-pow':{drag:['pow',0,null]},place:{drag:['pin',1,['spot',2]]},replace:{drag:['pin',1,['spot',1]]},levelup:{drag:['pin',0,['spot',4]]},
  top:{tw:`(()=>{run.rack[4].lv=3;showShop();})()`,drag:['pin',0,['spot',4]]},
  fit:{drag:['pow',0,['spot',2]]},fit3:{drag:['pow',0,['spot',4]]},full:{tw:`(()=>{run.rack[4].pw.push('spark');showShop();})()`,drag:['pow',0,['spot',4]]},
  swap:{drag:['rack',8,['spot',2]]},move:{tap:['rack',4],drag:['ring',0,['spot',2]]},sell:{tap:['rack',4],tap2:['ring',1]},
  ball:{drag:['ball',0,['deck']]},'ball-replace':{tw:`(()=>{shopBuyBall(0);showShop();})()`,drag:['ball',1,['deck']]},gear:{drag:['gear',0,['deck']]},
  'gear-replace':{tw:`(()=>{run.gear.net=true;run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop();})()`,drag:['gear',0,['deck']]},
  poor:{tw:`(()=>{run.cash=3;showShop();})()`,drag:['pin',1,['spot',2]]},
  'after-drop':{drag:['pin',1,['spot',2],'end']},
  walk:{walk:true},lab:{lab:true},
  // the same state as the lab's default (its sunset window; the lab's trophies set to the game's one): for docs/design/shop-final/game-vs-lab-390x700.png
  'vs-game':{q:'?look=rec&looks=sunset'},'vs-lab':{lab:'?trophies=1'}};
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const errs=[];
  for(const [w,h] of [[390,700],[360,600]])for(const [name,C] of Object.entries(CASES)){if(ONLY&&!ONLY.includes(name))continue;
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.on('pageerror',e=>errs.push(name+' '+w+': '+e.message));
    if(C.pre==='firsttime')await p.evaluateOnNewDocument(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false,configurable:true});try{localStorage.clear();}catch(e){}});
    if(C.lab){await p.goto(LAB+(typeof C.lab==='string'?C.lab:''),{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(700);
      await p.screenshot({path:path.join(OUT,`${w}x${h}-${name}.png`)});await p.close();continue;}
    if(C.walk){await p.goto(GAME+'?tutorial=1&sf=1',{waitUntil:'load'});}
    else await p.goto(GAME+(C.q||'')+((C.q||'').includes('?')?'&':'?')+'sf=1',{waitUntil:'load'});
    await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(300);
    if(C.walk){await walk(p,w,h);await p.close();continue;}
    if(C.pre==='firsttime'){await p.evaluate(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();run.game=0;startGame();g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[999];g.frame=5;g.mode='over';endGame();});await sleep(400);
      await p.evaluate(()=>{if(!$('win').hidden)$('winNext').click();});await sleep(500);}
    else await p.evaluate(SETUP);
    if(C.tw)await p.evaluate(C.tw);await sleep(400);
    const at=async(k,i)=>p.evaluate((k,i)=>{const e=k==='deck'?$('shopDeck'):k==='spot'?document.querySelector('#shop .pc[data-k="rack"][data-i="'+i+'"]'):document.querySelector(k==='ring'?'#shopInfo .pc[data-k="ring"][data-j="'+i+'"]':'#shop .pc[data-k="'+k+'"][data-i="'+i+'"]');if(!e)return null;const r=e.getBoundingClientRect();
      return k==='spot'?{x:r.left+r.width/2,y:r.top+r.height*.4}:{x:r.left+r.width/2,y:r.top+r.height/2};},k,i);
    const touch=(type,x,y)=>p.touchscreen[type](x,y);
    if(C.tap){const a=await at(...C.tap);await p.touchscreen.tap(a.x,a.y);await sleep(300);}
    if(C.tap2){const a=await at(...C.tap2);await p.touchscreen.tap(a.x,a.y);await sleep(300);}
    if(C.tapSel){const r=await p.evaluate(s=>{const e=document.querySelector(s);const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2};},C.tapSel);await p.touchscreen.tap(r.x,r.y);await sleep(300);}
    if(C.drag){const [k,i,to,end]=C.drag,a=await at(k,i);if(!a){errs.push(name+': no piece '+k+i);await p.close();continue;}
      let f;if(!to)f={x:a.x+30,y:a.y+120};else f=await at(to[0],to[1]);
      await touch('touchStart',a.x,a.y);for(let n=1;n<=12;n++){await touch('touchMove',Math.round(a.x+(f.x-a.x)*n/12),Math.round(a.y+(f.y-a.y)*n/12));await sleep(16);}await sleep(250);
      if(end){await touch('touchEnd');await sleep(500);}}
    await p.screenshot({path:path.join(OUT,`${w}x${h}-${name}.png`)});
    if(C.drag&&!C.drag[3])await touch('touchEnd');
    await p.close();}
  async function walk(p,w,h){// the walkthrough's first shop: win game 1 by the page's code, Shop on the win card, then the steps
    await p.evaluate(()=>{run.target=1;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[500];g.frame=5;g.mode='over';endGame();});await sleep(3200);
    await p.evaluate(()=>{if(typeof coachNext==='function'&&CO&&CO.shown)coachNext();});await sleep(400);
    await p.evaluate(()=>{$('winNext').click();});await sleep(1800);
    await p.screenshot({path:path.join(OUT,`${w}x${h}-walk-pows.png`)});
    const a=await p.evaluate(()=>{const r=document.querySelector('#shop .pc[data-k="pow"][data-i="0"]').getBoundingClientRect(),s=document.querySelector('#shop .pc[data-k="rack"][data-i="0"]').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,tx:s.left+s.width/2,ty:s.bottom-12};});
    await p.touchscreen.touchStart(a.x,a.y);for(let n=1;n<=12;n++){await p.touchscreen.touchMove(Math.round(a.x+(a.tx-a.x)*n/12),Math.round(a.y+(a.ty-a.y)*n/12));await sleep(16);}await p.touchscreen.touchEnd();await sleep(1500);
    await p.screenshot({path:path.join(OUT,`${w}x${h}-walk-pins.png`)});
    const log=await p.evaluate(()=>({log:CO.log.slice(-6),shown:CO.shown,bought:run.bought}));fs.writeFileSync(path.join(OUT,`${w}x${h}-walk.json`),JSON.stringify(log));
    await p.evaluate(()=>{if(CO.shown)coachNext();});await sleep(500);
    // the bosses step comes in the second shop: on to game 2 and win it
    await p.evaluate(()=>{run.bought=true;skipAsk=true;$('shopNext').click();});await sleep(600);
    await p.evaluate(()=>{for(const id of ['intro'])if(!$(id).hidden&&$('introGo'))$('introGo').click();run.target=1;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[500];g.frame=5;g.mode='over';endGame();});await sleep(3200);
    await p.evaluate(()=>{if(CO.shown)coachNext();if(!$('win').hidden)$('winNext').click();});await sleep(1800);
    await p.screenshot({path:path.join(OUT,`${w}x${h}-walk-bosses.png`)});}
  await b.close();console.log('wrote',OUT,errs.length?'\nERRORS:\n'+errs.join('\n'):'no page errors');})().catch(e=>{console.error(e);process.exit(1);});
