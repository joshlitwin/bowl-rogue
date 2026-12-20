var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Ball styles in the game (18 December): screenshots of the ball picker, the New run sheet's ball button, the run-over line for a new ball,
// and a few styles on the lane (at aim and rolling; on the house ball and with the Big ball gear), at 390x700 and 360x600, in headless Chrome.
// The page is told it is not automated (navigator.webdriver false) so the New run sheet shows as it does on a phone. Mouse clicks only: no real touch.
// usage: node tools/ball-styles-game-shots.js   env: OUT (default marketing/release-check/ball-styles-game), PUPPETEER
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.join(__dirname,'..'),GAME='file://'+path.join(ROOT,'labs/archive/grown-pins/index.html');
const OUT=process.env.OUT||path.join(ROOT,'marketing/release-check/ball-styles-game');fs.mkdirSync(OUT,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// the game's Google Fonts, served from a local @fontsource install when there is one (FONTS; as the trailer captures do), else the fallback faces
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const fontCss=(()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}catch(e){return '';}})();
// a player some runs in, from before ball styles (no styles list): on first load it earns what this already has
const MID=JSON.stringify({v:1,met:{quota:1,sweep:1,short:1,flat:1,cold:1},beat:{quota:1,sweep:1},lv:{2:1,3:1,4:1},wins:1,runs:4,tot:{pts:21000,pins:1420,strikes:31,cash:300},open:9,rec:{game:12,ball:240,run:3100},all:false,ps:{},diffWon:1});
// a player who has earned every style (the lane shots)
const ALL=JSON.stringify(Object.assign(JSON.parse(MID),{styles:['house','black','blue','stripe','half','wood','swirl','brass','glass','gold','ketmus','ice','streetcar','diner','pepper','neon','star','holiday','arcade','lake'],styleNew:[]}));
const errsAll=[];
async function page(b,w,h,store,qs){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});p.on('pageerror',e=>errsAll.push(`${w}x${h}: ${e.message}`));
  await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(fontCss&&u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:fontCss});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  await p.evaluateOnNewDocument(st=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});try{localStorage.clear();if(st)localStorage.setItem('advten-grown-progress',st);localStorage.setItem('advten-grown-tips','{"off":true}');}catch(e){}},store||null);
  await p.goto(GAME+'?guide=off&tips=off'+(qs||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(700);return p;}
const shot=(p,n)=>p.screenshot({path:path.join(OUT,n+'.png')});
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  const report=[];
  for(const [w,h] of [[390,700],[360,600]]){const S=`${w}x${h}`;
    // a fresh player: the New run sheet on first open, then the picker (three free, the rest locked)
    {const p=await page(b,w,h,null);await p.evaluate(()=>{if($('lenSheet').hidden)askRun(false);});await sleep(300);await shot(p,`newrun-fresh-${S}`);
      await p.click('#ballPick');await sleep(300);await shot(p,`picker-fresh-${S}`);
      report.push(S+' fresh picker scrolls: '+await p.evaluate(()=>{const x=$('styleSheet').firstElementChild;return x.scrollHeight>x.clientHeight+1;}));await p.close();}
    // some runs in: the button carries a dot for the styles earned on first load; the picker marks them; a locked one tapped shows its milestone
    {const p=await page(b,w,h,MID);await p.evaluate(()=>{if($('lenSheet').hidden)askRun(true);});await sleep(300);await shot(p,`newrun-mid-${S}`);
      await p.click('#ballPick');await sleep(300);await shot(p,`picker-mid-${S}`);
      await p.click('#styleGrid button[data-k="wood"]');await sleep(150);await p.click('#styleGrid button[data-k="pepper"]');await sleep(250);await shot(p,`picker-mid-locked-tapped-${S}`);
      report.push(S+' mid picker scrolls: '+await p.evaluate(()=>{const x=$('styleSheet').firstElementChild;return x.scrollHeight>x.clientHeight+1;})+', earned '+await p.evaluate(()=>PROG.styles.length));
      await p.click('#styleDone');await sleep(200);await shot(p,`newrun-after-pick-${S}`);await p.close();}
    // a run that earns one style (its first finished run: Racing stripe), and one that earns three
    for(const [tag,pre] of [['one',`PROG.runs=0;`],['several',`PROG.runs=9;PROG.tot.pins=990;PROG.lv={2:1};progMark('lv',3);`]]){const p=await page(b,w,h,null);
      await p.evaluate(pre=>{['intro','lenSheet'].forEach(id=>$(id).hidden=true);PROG.styles=null;styleSync(PROG);eval(pre);
        run.game=3;run.tot={pts:1840,pins:180,strikes:6,cash:40,best:210,balls:30};
        run.end={t:150,target:400,won:false,boss:null,balls:gameBalls(),prog:progCommit(run,false)};showOver();},pre);
      await sleep(2600);await shot(p,`runover-${tag}-${S}`);
      report.push(S+` run over (${tag}): `+await p.evaluate(()=>$('overBall').textContent+' | scrolls: '+(b=>b.scrollHeight>b.clientHeight+1)($('over').firstElementChild)));
      if(tag==='one'){await p.click('#overBall');await sleep(300);await shot(p,`runover-tap-picker-${S}`);}
      await p.close();}
    // styles on the lane: at aim, rolling, and with the Big ball gear
    for(const st of ['house','wood','ketmus','neon','glass','lake']){const p=await page(b,w,h,ALL);
      await p.evaluate(st=>{$('lenSheet').hidden=true;if(!$('intro').hidden)$('introGo').click();PROG.style=st;progSave();},st);await sleep(500);await p.evaluate(()=>{if(!$('intro').hidden)$('introGo').click();g.toast=null;g.toastT=0;toastEl.className='toast';});await sleep(300);
      await shot(p,`lane-${st}-aim-${S}`);
      await p.evaluate(()=>{g.sx=180;g.ex=176;g.bx=180;g.bend=10;g.ready=true;g.phase=.5;throwBall();});await sleep(380);await shot(p,`lane-${st}-rolling-${S}`);
      if(['wood','neon','lake'].includes(st)){await p.evaluate(()=>{run.gear.big=true;applyKit();startGame();});await sleep(500);await p.evaluate(()=>{if(!$('intro').hidden)$('introGo').click();g.toast=null;g.toastT=0;toastEl.className='toast';});await sleep(300);await shot(p,`lane-${st}-bigball-aim-${S}`);
        await p.evaluate(()=>{g.sx=180;g.ex=176;g.bx=180;g.bend=10;g.ready=true;g.phase=.5;throwBall();});await sleep(380);await shot(p,`lane-${st}-bigball-rolling-${S}`);}
      await p.close();}
  }
  await b.close();console.log(report.join('\n'));console.log(errsAll.length?'page errors:\n'+errsAll.join('\n'):'no page errors');console.log('shots in '+path.relative(ROOT,OUT));})();
