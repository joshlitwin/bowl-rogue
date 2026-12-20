var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Walks the tutorial walkthrough (?tutorial=1&new=1) in headless Chrome, step by step, doing what each step asks the way a player would where it can
// (dragging the real handles with the mouse, tapping READY and THROW with the needle in the green, tapping buttons), and shooting every step.
// Balls the walkthrough doesn't ask for are thrown on a good line from code. Writes stills and a timeline to OUT (default /tmp/coachwalk).
// usage: node tools/coach-walk.js [width height]   env: OUT, GAMES (how many games to play, default 5),
//   PICK (a power to drag onto a pin at the first shop's pows step if offered, e.g. spark; default the first offer),
//   DUPE=1 (in later shops, drag on a power you already own if one is offered, to reach the one-of-each step)
const fs=require('fs'),path=require('path');
// the counter: where to press a power in the dish (k: that power; mine: one you already own) and the finger point that drops it on the first pin with room
const PT0=`(k,mine)=>{const i=run.powOffers.findIndex(o=>!o.bought&&run.cash>=o.cost&&(k?o.t===k:true)&&(mine?run.rack.some(it=>pwOf(it).includes(o.t)):true));if(i<0)return null;const t=run.powOffers[i].t,a=COUNTER.at('piece','pow',i),j=run.rack.findIndex(it=>pwOf(it).length<3&&!pwOf(it).includes(t)),b=j>=0&&COUNTER.at('spot',j);return b?[[a.l+a.w/2,a.t+a.h/2],[b.l+b.w/2,b.t+b.h-12]]:null;}`;
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=process.env.OUT||'/tmp/coachwalk';fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return '';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const W=+process.argv[2]||390,H=+process.argv[3]||700,GAMES=+process.env.GAMES||5;
const KIT=`
var rnd=function(){const sr=startRange();return[sr[0]+Math.random()*(sr[1]-sr[0]),90+Math.random()*180,-90+Math.random()*180];};
var evalL=function(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);return scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}).score;};
var setGood=function(){let b=null,bs=-1e9;for(let t=0;t<60;t++){const L=rnd(),v=evalL(L);if(v>bs){bs=v;b=L;}}g.sx=b[0];g.ex=b[1];g.bx=(b[0]+b[1])/2+b[2]/2;fixBend();};
`;
(async()=>{const css=fontCss();const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files']});
  const p=await browser.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,hasTouch:false});await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
  await p.goto('file://'+game+'?tutorial=1&new=1',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.evaluate(KIT);
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),T0=Date.now(),lines=[],log=s=>{const l=((Date.now()-T0)/1000).toFixed(1)+'s '+s;lines.push(l);console.log(l);};
  const st=()=>p.evaluate(()=>({coach:!$('coach').hidden,step:CO&&CO.shown,over:CO&&CO.over,mode:g.mode,ready:g.ready,game:run.game+1,ball:g.frame+1,
    sheet:['win','shop','claw','intro','over','rackSheet'].find(s=>!$(s).hidden)||null,peek:!!PEEK,claw:run.claw?{took:!!run.claw.took,placed:run.claw.placed,mode:CL&&CL.mode}:null,
    hand:(()=>{const h=$('coach').querySelector('.chand');if(h.hidden)return null;const s=COACH.find(x=>x.id===CO.shown);return s&&s.hand?s.hand():null;})(),
    scroll:document.documentElement.scrollHeight>innerHeight+1}));
  const shot=async name=>{await p.screenshot({path:path.join(out,String(lines.length).padStart(3,'0')+'-'+name+'.png')});};
  const drag=async(a,b)=>{await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=8;i++){await p.mouse.move(a[0]+(b[0]-a[0])*i/8,a[1]+(b[1]-a[1])*i/8);await wait(20);}await p.mouse.up();};
  const click=async sel=>{const r=await p.evaluate(s=>{const e=typeof s==='string'?document.querySelector(s):null;if(!e)return null;const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2];},sel);if(r)await p.mouse.click(r[0],r[1]);return!!r;};
  const throwInGreen=async()=>{if(!(await p.evaluate('g.ready')))await click('#throw');for(let i=0;i<400;i++){const ok=await p.evaluate('g.mode==="aim"&&g.ready&&Math.abs(tri(g.phase))<zone()*.5');if(ok){await click('#throw');return;}await wait(8);}};
  const seen=new Set();let k=0,lastStep=null;
  while(k++<900){const s=await st();if(s.scroll)log('SCROLLS');
    if(s.sheet==='over'){log('run over at game '+s.game);await shot('over');break;}
    if(s.game>GAMES&&s.mode==='aim'&&!s.sheet){log('reached game '+s.game);break;}
    if(s.coach&&s.step){if(s.step!==lastStep){lastStep=s.step;log('step '+s.step+' (game '+s.game+', ball '+s.ball+')'+(s.hand?' hand':''));await wait(450);await shot('step-'+s.step);}
      const id=s.step;
      if(id==='aim'||id==='bend'||id==='start'){const h=s.hand;if(h){await drag(h[0],h[1]);await wait(150);}continue;}
      if(id==='ready'){await click('#throw');await wait(200);continue;}
      if(id==='needle'){await throwInGreen();await wait(200);continue;}
      if(id==='peek'){const pt=await p.evaluate(()=>{const q=g.pins.find(p=>!p.down&&!p.broke),s=CAM[T.cam].proj(q.x,q.y),r=cv.getBoundingClientRect(),k=r.width/LW;return[r.left+s.X*k,r.top+(s.Y-6)*k];});await p.mouse.click(pt[0],pt[1]);await wait(300);continue;}
      if(id==='peekclose'){await p.evaluate(()=>{PEEK=null;$('laneInfo').hidden=true;});await wait(150);continue;}   // (a tap on the lane would close it; the driver closes it directly so the tap can't start a drag)
      if(id==='pows'){const pk=process.env.PICK||null;const pts=await p.evaluate(`(${PT0})(${JSON.stringify(pk)})||(${PT0})(null)`);if(pts){await drag(pts[0],pts[1]);}await wait(500);continue;}   // the counter (8 December): drag a power from the dish onto a pin with room
      if(id==='dupe'&&s.sheet==='claw'){await wait(300);await p.evaluate(()=>{const i=run.rack.findIndex(it=>run.claw.took.kind==='pin'||pwOf(it).length<3);clawPlace(i);});await wait(250);continue;}   // round 4: the second-copy step at the prize counter
      if(id==='winnext'){await click('#winNext');await wait(400);continue;}
      if(id==='shopnext'){await p.evaluate(()=>{skipAsk=true;});await click('#shopNext');await wait(400);continue;}
      if(id==='claw'){await click('#clawGo');await wait(400);continue;}
      if(id==='card'||id==='card2'){await wait(600);await shot('card-up');await click('#toast');await wait(500);await shot('card-help');continue;}   // the score card: tap it, How a ball scores opens (5 December)
      if(id==='advance'){await wait(1200);await click('#coach .cnext');await wait(250);continue;}
      if(id==='nextball'){await p.evaluate(()=>{NHOLD=true;nextBtn();});await wait(500);await p.evaluate(()=>{NHOLD=false;nextBtn();});continue;}
      await click('#coach .cnext');await wait(250);continue;}
    // no coach step up: play on (after a moment: a step never shows while a finger is down or just after a touch, 5 December)
    if(!(await p.evaluate('!CO||!CO.touch||performance.now()-CO.touch>800'))){await wait(200);continue;}
    if(s.sheet==='intro'){await click('#introGo');await wait(300);continue;}
    if(s.sheet==='win'){if(await p.evaluate(()=>since('win')<3.4)){await wait(200);continue;}await click('#winNext');await wait(400);continue;}   // a player reads the card first
    if(s.sheet==='shop'){if(process.env.DUPE&&!(await p.evaluate('!!window.__dupeTried'))){await p.evaluate('window.__dupeTried=true');const pts=await p.evaluate(`(${PT0})(null,true)`);if(pts)await drag(pts[0],pts[1]);await wait(600);continue;}   // a power you already own, dropped on another pin
      await p.evaluate(()=>{skipAsk=true;window.__dupeTried=false;});await click('#shopNext');await wait(400);continue;}
    if(s.sheet==='claw'){if(s.claw&&s.claw.took&&!s.claw.placed){await p.evaluate(()=>{const i=run.rack.findIndex(it=>run.claw.took.kind==='pin'||pwOf(it).length<3);clawPlace(i);});await wait(200);}
      if(s.claw&&(!s.claw.took&&s.claw.mode==='idle'||s.claw.placed)){await click('#clawGo');}await wait(400);continue;}
    if(s.sheet){await wait(200);continue;}
    if(s.mode==='aim'&&!s.coach){if(s.peek){await p.evaluate(()=>{PEEK=null;$('laneInfo').hidden=true;});}
      if(s.ball===1&&await p.evaluate('g.toastT>0')){await wait(200);continue;}   // a player waits out the game-start card (the first-ball steps come after it)
      await wait(s.game===1||s.ball===1?1500:250);const s2=await st();if(s2.coach||s2.mode!=='aim')continue;
      await p.evaluate(()=>{if(g.frame>=6)run.target=Math.max(1,Math.min(run.target,total()+1));setGood();});await throwInGreen();await wait(300);continue;}
    await wait(150);}
  const fin=await p.evaluate(()=>({log:CO&&CO.log,over:CO&&CO.over,i:CO&&CO.i,n:COACHO.length}));
  log('coach log: '+JSON.stringify(fin));if(errs.length)log('ERRORS '+errs.join(' | '));
  fs.writeFileSync(path.join(out,'timeline.txt'),lines.join('\n')+'\n');await browser.close();process.exit(errs.length?1:0);})();
