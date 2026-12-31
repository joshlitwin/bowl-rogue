// 30 December: Settings is the same for everyone (one set of colours, Guide always there), On after the guide has finished plays it again in the next new run,
// the Tutorial has a way out at every point, and the run's difficulty shows on the boss card and in the Menu.
// usage: node tools/settings-and-exit-test.js   (OUT=dir keeps the screenshots; PUPPETEER, CHROME as in the other tests). Taps are dispatched by Chrome, not a finger.
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),w=m=>new Promise(r=>setTimeout(r,m)),OUT=process.env.OUT;
let bad=0;const ok=(c,t,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+t+(c||x===undefined?'':'  '+JSON.stringify(x)));};
const TY={'.html':'text/html','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.json':'application/json'};
const S=http.createServer((q,s)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{s.writeHead(e?404:200,{'content-type':TY[path.extname(f)]||'application/octet-stream'});s.end(d||'');});});
S.listen(0,async()=>{const U=`http://127.0.0.1:${S.address().port}/`,G=U+'labs/first-run-guide/';if(OUT)fs.mkdirSync(OUT,{recursive:true});
const b=await pp.launch({headless:'new',executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--disable-blink-features=AutomationControlled']});
for(const [W,H] of [[390,700],[360,600]]){const T=W+'x'+H,errs=[];console.log('== '+T);
  const fresh=async store=>{const c=await b.createBrowserContext(),p=await c.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,isMobile:true,hasTouch:true});p.on('pageerror',e=>errs.push(e.message));
    await p.goto(U+'privacy/');await p.evaluate(s=>{for(const k in s)localStorage.setItem(k,typeof s[k]==='string'?s[k]:JSON.stringify(s[k]));},store||{});return p;};
  const go=async(p,q)=>{await p.goto(G+q,{waitUntil:'load'});await w(1500);},shot=async(p,n)=>{if(OUT)await p.screenshot({path:path.join(OUT,T+'-'+n+'.png')});};
  const tap=async(p,s)=>{const r=await p.evaluate(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return{x,y,hit:!!t&&(t===e||e.contains(t))};},s);if(r.hit)await p.touchscreen.tap(r.x,r.y);await w(500);return r.hit;};
  const guide=p=>p.evaluate(()=>{const e=$('guideTgl');return{seen:!!e.getClientRects().length,say:e.querySelector('b').textContent};});
  const fits=p=>p.evaluate(()=>{const r=$('menuSheet').querySelector('.box').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;});
  const played={'advten-grown-progress':{v:1,tot:{},rec:{}},'advten-grown-fr':{on:false,top:99,seen:[],started:true}};
  // Settings for four kinds of player
  for(const [n,st] of [['played before the guide',played],['finished the guide',{...played,'advten-grown-fr':{on:true,top:9,seen:['goalscreen'],started:true,r1:1},'advten-grown-guide':{done:['ready'],over:true}}],
    ['skipped the guide',{...played,'advten-grown-fr':{on:true,top:9,seen:['goalscreen'],started:true,r1:1},'advten-grown-guide':{done:['ready','skipped'],over:true}}],['new phone',{}]]){
    const p=await fresh(st);await go(p,'?settings=1');const g=await guide(p),c=await p.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--panel').trim());
    const say=n==='new phone'?'On':'Off';ok(g.seen&&g.say===say,'Settings, '+n+': Guide shows, '+say,g);ok(c==='#3a2016'&&await fits(p),'  the usual colours, all on one screen',c);if(n[0]==='p')await shot(p,'settings');await p.browserContext().close();}
  // a run at another alley: Settings keeps its colours; difficulty on the card and in the Menu; Guide arms and starts with the next run
  {const p=await fresh({...played,'advten-grown-diff':'2','advten-diff':'2'});await go(p,'?arrive=off');
    await p.evaluate(()=>{for(const s of document.querySelectorAll('.sheet'))s.hidden=true;newRun(6);run.diff=2;run.tot.balls=9;run.game=3;stage=stageOf(3);setChrome(stage);startGame();for(const s of document.querySelectorAll('.sheet'))s.hidden=true;const a=$('arrive');if(a){ARR.stop();a.remove();}saveRun('aim');});await w(500);
    ok(await p.evaluate(()=>document.body.dataset.stage!=='rec'),'a run at another alley');
    await p.evaluate(()=>ladder());await w(300);const L=await p.evaluate(()=>{const r=$('ladder').getBoundingClientRect(),d=$('ladder').querySelector('.df');return{t:d&&d.textContent,in:r.top>=0&&r.bottom<=innerHeight};});ok(L.t==='Club difficulty'&&L.in,'the boss card says the difficulty and fits',L);await shot(p,'boss-card');
    await p.evaluate(()=>{ladder();openMenu();});await w(300);ok(await p.evaluate(()=>$('menuDiff').textContent==='Club difficulty'&&!$('menuDiff').hidden)&&await fits(p),'the Menu says it too');await shot(p,'menu');
    await go(p,'?settings=1');ok(await p.evaluate(()=>document.body.dataset.stage==='rec'),'Settings keeps its own colours with that run saved');
    await tap(p,'#guideTgl');ok((await guide(p)).say==='Next run','Guide on: Next run');await shot(p,'guide-next-run');
    await tap(p,'#guideTgl');ok((await guide(p)).say==='Off','a second tap turns it off again');await tap(p,'#guideTgl');
    await go(p,'?arrive=off');ok(await p.evaluate(()=>run.game===3&&!!GD&&GD.wait===1&&!guideOn()&&$('coach').hidden&&frShown('rack')&&frShown('gear')&&!frRun1()),'the run under way is left alone');
    await p.evaluate(()=>{for(const s of document.querySelectorAll('.sheet'))s.hidden=true;newRun(6);for(const s of document.querySelectorAll('.sheet'))s.hidden=true;const a=$('arrive');if(a){ARR.stop();a.remove();}});await w(5000);   // the alley's opening card goes first
    
    const s=await p.evaluate(()=>({on:guideOn(),cur:GD.cur,box:!$('coach').hidden,rack:frShown('rack'),first:frRun1(),seed:run.rs}));ok(s.on&&s.cur==='ready'&&s.box&&s.rack&&!s.first&&s.seed!==12,'the next new run starts with her first line, and nothing is hidden',s);await shot(p,'guide-again');
    await go(p,'?arrive=off');ok(await p.evaluate(()=>guideOn()&&GD.again===1),'a reload carries on');await p.browserContext().close();}
  // the way out of the Tutorial
  {const p=await fresh(played),out=()=>p.evaluate(()=>location.pathname==='/'),cont=()=>p.evaluate(()=>/Continue/.test(document.getElementById('play').textContent));
    await go(p,'?tutorial=1&new=1&frame=off');ok(await p.evaluate(()=>!$('frGoal').hidden&&$('frGoalOff').textContent==='Exit tutorial'),'her welcome has Exit tutorial');await shot(p,'tutorial-welcome');
    const before=await p.evaluate(()=>localStorage.getItem('advten-grown-fr'));ok(await tap(p,'#frGoalOff'),'  it takes a tap');await w(1200);ok(await out()&&!await cont(),'  back on the main menu, with no run to continue');
    ok(await p.evaluate(()=>localStorage.getItem('advten-grown-fr'))===before,'  nothing else changed');
    await go(p,'?tutorial=1&new=1&frame=off');await tap(p,'#frGoalGo');await tap(p,'#frGoalGo');await w(900);ok(await p.evaluate(()=>!$('coach').hidden),'her first line is up');await shot(p,'tutorial-lane');
    ok(await tap(p,'#tutExit'),'  Exit tutorial takes a tap over the locked lane');await w(1200);ok(await out()&&!await cont(),'  back on the main menu');
    await go(p,'?tutorial=1&new=1&frame=off');await p.evaluate(()=>{$('frGoal').hidden=true;frReveal('goalscreen');run.tot.balls=3;run.game=1;FR.top=1;startGame();for(const s of document.querySelectorAll('.sheet'))s.hidden=true;saveRun('aim');});await w(700);
    ok(await p.evaluate(()=>!$('tutExit').getClientRects().length&&getComputedStyle($('rackBtn')).visibility==='visible'),'Game 2: the rack button has its place back');
    await p.evaluate(()=>openMenu());await w(300);ok(await p.evaluate(()=>$('menuCover').textContent==='Exit tutorial'),'  the Menu has Exit tutorial');await shot(p,'tutorial-menu');await tap(p,'#menuCover');await w(1200);ok(await out()&&await cont(),'  out, and the run is kept as Continue');await p.browserContext().close();}
  {const p=await fresh({});await go(p,'?frame=off');ok(await p.evaluate(()=>!$('frGoal').hidden&&$('frGoalOff').textContent==='I’ve played before'&&$('tutExit').hidden),'a new player’s real first run is as it was');await p.browserContext().close();}
  ok(!errs.length,'no page errors',errs);}
await b.close();S.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);});
