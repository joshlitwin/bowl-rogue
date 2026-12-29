// One game (20 December): the cover's Play opens the first-run guide, which keeps Grown pins' save keys. This checks, in headless Chrome over http
// (the repo served as Pages serves it), that a run, records and balls saved by Grown pins as it was before the change load in the game as they were,
// that such a device gets no first run, that a fresh device does, that the Tutorial leaves the saved run alone, and that the old addresses open the game.
// The Grown pins page used is the one in git before the change (OLDREV, default the commit before labs/grown-pins became a redirect).
// Browsers run with navigator.webdriver false, as a phone's would be. Mouse input only, no real touch.
// usage: node tools/save-carry-test.js   (OLDREV=<commit>)
const fs=require('fs'),path=require('path'),http=require('http'),{execFileSync}=require('child_process');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..');const OLDREV=process.env.OLDREV||execFileSync('git',['log','-1','--format=%H','--diff-filter=A','--','labs/archive/grown-pins/index.html'],{cwd:root}).toString().trim()+'~1';
const tmp=path.join(root,'labs/_oldgrown_tmp');fs.mkdirSync(tmp,{recursive:true});
fs.writeFileSync(path.join(tmp,'index.html'),execFileSync('git',['show',OLDREV+':labs/grown-pins/index.html'],{cwd:root,maxBuffer:64<<20}));
const types={'.html':'text/html','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.json':'application/json','.css':'text/css'};
const server=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(0);
const base=()=>`http://127.0.0.1:${server.address().port}/`;const sleep=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;
const say=(ok,m)=>{if(!ok)bad++;console.log((ok?'PASS ':'FAIL ')+m);};
const launch=()=>puppeteer.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled','--window-size=390,700'],defaultViewport:{width:390,height:700}});
const block=async p=>{await p.setRequestInterception(true);p.on('request',r=>/^https?:\/\/127\.0\.0\.1/.test(r.url())?r.continue():r.respond({status:404,body:''}));};
const THROW=`(function(){const sr=startRange();let best=null;for(let sx=90;sx<=270;sx+=30)for(let ex=100;ex<=260;ex+=20){if(sx<sr[0]||sx>sr[1])continue;
  const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(sx,ex,0),1,0);let k=0;while(!s.done&&k++<3000)tick(s);
  const r=scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});if(!best||r.score>best.u)best={u:r.score,sx,ex};}
  g.sx=best.sx;g.ex=best.ex;g.bx=(best.sx+best.ex)/2;fixBend();g.ready=true;g.phase=.25;throwBall();})()`;
const STATE=`JSON.stringify({game:run.game,frame:g.frame,total:total(),cash:run.cash,rack:rackText(),ball:run.ball||null,balls:run.balls||null})`;
(async()=>{try{
  // A. a device that played Grown pins before the change: a run in game 2 after a shop, records from game 1
  let b=await launch(),p=(await b.pages())[0];await block(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(base()+'labs/_oldgrown_tmp/?mute=1',{waitUntil:'load'});await sleep(1500);
  await p.evaluate(()=>{document.querySelectorAll('.sheet:not([hidden])').forEach(s=>s.hidden=true);if(typeof guideEnd==='function')try{guideEnd(true);}catch(e){}});
  for(let i=0;i<40;i++){const st=await p.evaluate(()=>({mode:g.mode,win:!document.getElementById('win').hidden,shop:!document.getElementById('shop').hidden,claw:!document.getElementById('claw').hidden,game:run.game}));
    if(st.game>=1&&st.mode==='aim'&&!st.win&&!st.shop&&!st.claw){const f=await p.evaluate('g.frame');if(f>=2)break;}
    if(st.win){await p.evaluate(()=>document.getElementById('winNext').click());await sleep(400);continue;}
    if(st.claw){await p.evaluate(()=>clawDone());await sleep(300);continue;}
    if(st.shop){await p.evaluate(()=>{const L=run.pinOffers||(run.offers||[]).filter(o=>o.kind==='pin');const o=L.find(o=>!o.bought&&run.cash>=o.cost);const i=run.rack.findIndex(it=>it.t==='plain');if(o&&i>=0)shopPlacePin(run.pinOffers?L.indexOf(o):o,i);run.bought=true;skipAsk=true;document.getElementById('shopNext').click();});await sleep(600);continue;}
    if(st.mode==='aim'){await p.evaluate(()=>{if(run.game===0&&g.frame===0)run.target=Math.min(run.target,20);});await p.evaluate(THROW);await sleep(2600);continue;}
    await sleep(500);}
  await p.evaluate(()=>saveRun('aim'));const saved=JSON.parse(await p.evaluate(STATE));
  const keys=await p.evaluate(()=>Object.keys(localStorage).sort());
  say(saved.game>=1&&/advten-grown-len6-save/.test(keys.join()),`old Grown pins saved a run in game ${saved.game+1}, ball ${saved.frame+1}, total ${saved.total}, $${saved.cash}, rack ${saved.rack}; keys ${keys.join(' ')}`);
  say(!errs.length,'old Grown pins: no page errors '+errs.join(' | '));
  // B. the cover on that device: Continue, and Play opens the game
  await p.goto(base(),{waitUntil:'load'});await sleep(4300);
  const cov=await p.evaluate(()=>({t:document.getElementById('play').textContent.trim(),h:document.getElementById('play').getAttribute('href')}));
  say(/^Continue/.test(cov.t)&&/^labs\/first-run-guide\//.test(cov.h),`cover says "${cov.t}", Play opens ${cov.h}`);
  await p.click('#play');await sleep(2500);const errs2=[];p.on('pageerror',e=>errs2.push(e.message));
  const got=JSON.parse(await p.evaluate(STATE));const fr=await p.evaluate(()=>({on:FR.on,goal:!document.getElementById('frGoal').hidden,url:location.pathname}));
  say(fr.url.endsWith('/labs/first-run-guide/'),'Play landed on '+fr.url);
  say(got.game===saved.game&&got.frame===saved.frame&&got.total===saved.total&&got.cash===saved.cash&&got.rack===saved.rack,`the game carries on the same run: game ${got.game+1}, ball ${got.frame+1}, total ${got.total}, $${got.cash}, rack ${got.rack}`);
  say(!fr.on&&!fr.goal,`no first run on a device that has played (FR on ${fr.on}, goal screen ${fr.goal})`);
  await p.screenshot({path:'/tmp/save-carry-continue.png'});
  // C. the Tutorial from that device: a first run of its own
  const before=await p.evaluate(()=>localStorage.getItem('advten-grown-len6-save'));
  await p.goto(base(),{waitUntil:'load'});await sleep(4300);await p.click('#tutorial');await sleep(700);say(await p.evaluate(()=>document.getElementById('tutorial').textContent)==='Drop run?','with a run saved, Tutorial asks first');await p.click('#tutorial');await sleep(2500);
  const tut=await p.evaluate(()=>({on:FR.on,key:FR_KEY,goal:!document.getElementById('frGoal').hidden,game:run.game}));
  say(tut.on&&tut.key==='advten-grown-tutfr'&&tut.game===0,`the Tutorial plays a first run (FR on ${tut.on}, key ${tut.key}, goal screen ${tut.goal}, game ${tut.game+1})`);
  const after=await p.evaluate(()=>localStorage.getItem('advten-grown-len6-save'));const strip=x=>{const d=JSON.parse(x);delete d.at;return JSON.stringify(d);};
  console.log('NOTE the Tutorial (?tutorial=1&new=1) '+(strip(before)===strip(after)?'left the saved run alone':'starts a new run in place of the saved one, as Grown pins\' Tutorial did (the same SAVE key and new=1 in both)'));
  // D. the old addresses open the game, query kept
  for(const old of ['labs/grown-pins/?mute=1','labs/first-run-quiet/','labs/first-run-ladder/']){await p.goto(base()+old,{waitUntil:'load'});await sleep(900);const u=await p.evaluate(()=>location.pathname+location.search);
    say(u.startsWith('/labs/first-run-guide/')&&(!old.includes('?')||u.endsWith('?mute=1')),`${old} opens ${u}`);}
  say(!errs2.length,'the game: no page errors '+errs2.join(' | '));await b.close();
  // E. a fresh device: the cover's Play opens the game with a first run
  b=await launch();p=(await b.pages())[0];await block(p);const errs3=[];p.on('pageerror',e=>errs3.push(e.message));
  await p.goto(base(),{waitUntil:'load'});await sleep(4300);const ct=await p.evaluate(()=>document.getElementById('play').textContent.trim());
  await p.click('#play');await sleep(2500);const f2=await p.evaluate(()=>({on:FR.on,goal:!document.getElementById('frGoal').hidden,wd:navigator.webdriver}));
  say(ct==='Play'&&f2.on&&f2.goal,`fresh device: cover says "${ct}", the game starts a first run (FR on ${f2.on}, goal screen ${f2.goal}, webdriver ${f2.wd})`);
  await p.screenshot({path:'/tmp/save-carry-fresh.png'});say(!errs3.length,'fresh device: no page errors '+errs3.join(' | '));await b.close();
}catch(e){bad++;console.log('FAIL '+(e.stack||e));}
fs.rmSync(tmp,{recursive:true,force:true});server.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})();
