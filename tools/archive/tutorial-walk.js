var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes: a first run in real time, to see the first-time tips as a new player would. Headless Chrome at one phone size, storage empty,
// ?tips=reset&progress=on (a driven browser otherwise gets no tips and the whole shop). It throws a fixed line down the middle with good timing and lets the page's own loop play every ball, then takes a picture every
// 350 ms while anything is moving, and one of each sheet (win card, shop). In the shop it takes the first power and puts it on the headpin.
// It writes a timeline (what tip line, hint, toast and moment were up at each picture) to timeline.txt beside the pictures.
// Stills and a timeline only: no touch input (taps are dispatched clicks), no sound.
// usage: node tools/tutorial-walk.js [games=4]    env: OUT (default /tmp/tutwalk), SIZE=390x700 or 360x600, FONTS
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const game=path.join(__dirname,'..','labs/advancing-ten-pin/index.html');
const [W,H]=(process.env.SIZE||'390x700').split('x').map(Number),GAMES=+(process.argv[2]||4);
const out=path.resolve(process.env.OUT||'/tmp/tutwalk');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const css=(()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}catch(e){return '';}})();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,hasTouch:true,isMobile:true});await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
  await p.goto('file://'+game+'?tips=reset&progress=on',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(600);
  const tl=[];let n=0;
  const state=()=>p.evaluate(`(()=>{const up=id=>{const e=document.getElementById(id);return e&&!e.hidden;};const tx=id=>{const e=document.getElementById(id);return e&&!e.hidden?e.textContent.replace(/\\s+/g,' ').trim():'';};
    return{screen:up('over')?'run over':up('win')?'win':up('claw')?'claw':up('shop')?'shop':up('intro')?'boss intro':up('rackSheet')?'rack':'lane '+g.mode,game:run.game+1,ball:g.frame+1,
      tip:TIP?TIP.k:'',line:tx('tipLine'),hint:tx('hint'),toast:+getComputedStyle(document.getElementById('toast')).opacity>.05?tx('toast'):'',shopTip:SHOPTIP||'',shopMsg:tx('scLabel').slice(0,90),fired:TIPLOG.slice()};})()`);
  const snap=async why=>{const s=await state();n++;const f=path.join(out,String(n).padStart(3,'0')+'-'+why.replace(/[^a-z0-9]+/gi,'-')+'.png');await p.screenshot({path:f});
    tl.push(`${String(n).padStart(3,'0')} ${why.padEnd(14)} ${s.screen.padEnd(10)} g${s.game} b${s.ball}`+(s.tip?` MOMENT ${s.tip}`:'')+(s.line?` LINE "${s.line}"`:'')+(s.hint?` HINT "${s.hint}"`:'')+(s.toast?` TOAST "${s.toast}"`:'')+(s.shopTip?` SHOPTIP ${s.shopTip}`:'')+(s.screen==='shop'&&s.shopMsg?` STRIP "${s.shopMsg}"`:''));return s;};
  const click=async sel=>{await p.evaluate(s=>{const e=document.querySelector(s);if(e)e.click();},sel);await wait(500);};
  await snap('first look');
  for(let guard=0;guard<200;guard++){let s=await state();if(s.game>GAMES||s.screen==='run over')break;
    if(s.screen==='boss intro'){await snap('boss intro');await click('#introGo');continue;}
    if(s.screen==='win'){await wait(1800);await snap('win card');await click('#winNext');continue;}
    if(s.screen==='claw'){await snap('claw');for(let i=0;i<20&&await p.evaluate(()=>CL&&CL.mode!=='idle'&&!run.claw.took);i++)await wait(250);await p.evaluate(()=>{if(!run.claw.took){clawPick(0);clawGrab();}});
      for(let i=0;i<20;i++){await wait(400);if(await p.evaluate(()=>CL&&CL.phase==='tray'))break;}await snap('claw tray');await wait(1500);await snap('claw got');
      await p.evaluate(()=>{if(run.claw.took&&!run.claw.placed){const i=run.rack.findIndex(it=>run.claw.took.kind==='pin'||pwOf(it).length<3);if(i>=0)clawPlace(i);}});await wait(300);await click('#clawGo');continue;}
    if(s.screen==='shop'){await wait(1200);await snap('shop');
      const pts=await p.evaluate(()=>{const i=run.powOffers.findIndex(o=>!o.bought&&run.cash>=o.cost),j=run.rack.findIndex(it=>pwOf(it).length<3);if(i<0||j<0)return null;const a=COUNTER.at('piece','pow',i),b=COUNTER.at('spot',j);return[[a.l+a.w/2,a.t+a.h/2],[b.l+b.w/2,b.t+b.h-12]];});   // the counter (8 December): a power dragged from the dish onto a pin
      if(pts){await p.mouse.move(pts[0][0],pts[0][1]);await p.mouse.down();for(let i=1;i<=8;i++){await p.mouse.move(pts[0][0]+(pts[1][0]-pts[0][0])*i/8,pts[0][1]+(pts[1][1]-pts[0][1])*i/8);await wait(20);}await wait(300);await snap('shop held');await p.mouse.up();await wait(700);await snap('shop placed');}
      await click('#shopNext');if(await p.evaluate(()=>!$('shop').hidden))await click('#shopNext');await wait(400);continue;}
    if(!s.screen.startsWith('lane aim')){await wait(300);continue;}
    if(s.ball===1&&s.game===1)await snap('aim');
    await p.evaluate(()=>{   // a reasonable player: try 80 lines on a copy of the board and take the best-scoring one, then throw it with good timing
      const sr=startRange();let best=null;for(let i=0;i<80;i++){const sx=sr[0]+Math.random()*(sr[1]-sr[0]),ex=90+Math.random()*180,bd=Math.round((Math.random()-.5)*120);
        const pins=g.pins.map(q=>Object.assign({},q,{vx:0,vy:0}));const sm=newSim(pins,makePath(sx,ex,bd),1,bd/90);let k=0;while(!sm.done&&k++<3000)tick(sm);
        const fell=pins.filter(q=>q.down),left=pins.filter(q=>!q.down),r=scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});if(!best||r.score>best.s)best={s:r.score,sx,ex,bd};}
      g.sx=best.sx;g.ex=best.ex;g.bend=best.bd;g.bx=(best.sx+best.ex)/2+best.bd/2;fixBend();g.ready=true;g.phase=.25;throwBall();});
    for(let i=0;i<14;i++){await wait(350);const t=await state();if(t.screen.startsWith('lane aim')&&!t.tip&&!t.line&&!t.toast)break;if(t.tip||t.line||(i%3===2))await snap('ball g'+t.game);}}
  const last=await state();fs.writeFileSync(path.join(out,'timeline.txt'),tl.join('\n')+`\n\ntips fired (in order): ${last.fired.join(', ')}\npage errors: ${errs.length?errs.join(' | '):'none'}\n`);
  console.log(tl.join('\n'));console.log('tips fired:',last.fired.join(', '));console.log('page errors:',errs.length?errs:'none');await b.close();})();
