// the mechanic's visits in the real game, both phone sizes, with real touches: after bosses one, three and five, out of the shop, before the arrival; once each; not in a first run, the league or after bosses two and four.
// node tools/arrivals/visits-test.js   pictures of all six lines in /tmp/rev/vis-*.png
const pp=require('/opt/npm-tools/node_modules/puppeteer'),path=require('path'),w=m=>new Promise(r=>setTimeout(r,m)),U='file://'+path.join(__dirname,'../../labs/first-run-guide/index.html')+'?new=1&fr=off&guide=off&tips=off&mute=1';require('fs').mkdirSync('/tmp/rev',{recursive:true});let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++;};
(async()=>{const b=await pp.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled']});
for(const[W,H]of[[360,600],[390,700]]){const p=await(await b.createBrowserContext()).newPage();p.on('pageerror',e=>ok(false,'page error '+(e.stack||e).slice(0,300)));await p.setViewport({width:W,height:H,isMobile:true,hasTouch:true,deviceScaleFactor:2});const E=(f,...a)=>p.evaluate(f,...a),tap=()=>p.touchscreen.tap(W/2,H/2);
  await p.goto(U,{waitUntil:'load'});await w(1200);await E(()=>{if($('lenSheet').hidden)askRun(false);$('lenGo').click();});await w(600);await E(()=>ARR.skip());await w(500);console.log(W+'x'+H);
  // out of the shop after game G-1, the way a player goes
  const out=async G=>{await E(G=>{document.querySelectorAll('#arrive,#visit').forEach(e=>e.remove());run.game=G-1;run.cash=0;run.claw=null;g.mode='over';showShop();},G);await w(500);await E(()=>{skipAsk=true;$('shopNext').click();});await w(700);};
  const at=()=>E(()=>({v:$('visit')?$('visit').textContent:null,a:!!document.getElementById('arrive'),gm:run.game,m:g.mode,r:!!g.ready}));
  await E(()=>{run.top={};run.rack[0]=Object.assign(newItem('tall'),{lv:1});topAdd(run.rack[0],441);topAdd(Object.assign(newItem('echo'),{lv:1}),900);});   // an Echo pin that scored more was sold
  for(const G of[3,6,9,12,15]){await out(G);let s=await at();
    if(G===6||G===12){ok(!s.v&&s.a,'  game '+(G+1)+' only the arrival');await tap();await w(500);continue;}
    ok(!!s.v&&!s.a&&s.gm===G,'  game '+(G+1)+' she stops you: '+s.v);if(G===9)ok(/Tall pin/.test(s.v)&&/441/.test(s.v),'    with your best pin, as the run keeps it');
    await tap();await w(700);s=await at();ok(!s.v&&s.a,'    a touch, then the arrival');await tap();await w(500);s=await at();ok(!s.a&&s.m==='aim'&&!s.r,'    a touch, then the lane, nothing thrown');}
  ok(await E(()=>JSON.stringify(run.visits)==='[3,9,15]'),'  each noted once');await out(3);let s=await at();ok(!s.v&&s.a,'  not a second time in a run');await tap();await w(500);
  // left in the middle of a visit
  await E(()=>{run.visits=[];});await out(3);ok(!!(await at()).v,'  left while she is talking');await p.goto(U.replace('new=1&',''),{waitUntil:'load'});await w(1200);s=await at();ok(!s.v&&!s.a&&s.gm===3&&s.m==='aim','    the run is on its lane');
  // nothing to say about a pin that has scored nothing
  await E(()=>{run.top={};run.visits=[];});await out(9);s=await at();ok(!s.v&&s.a,'  no special pin has scored: no visit, just the arrival');await tap();await w(500);
  await E(()=>{run.top={};topAdd(Object.assign(newItem('echo'),{lv:1}),900);run.visits=[];});await out(9);s=await at();ok(!s.v&&s.a,'  its only scorer sold: no visit');await tap();await w(500);
  await E(()=>{run.visits=[];run.bosses.push(run.bosses[0],run.bosses[1]);});await out(15);s=await at();ok(!s.v,'  not "one more boss" in an eight-boss run');await E(()=>{run.bosses.length=6;document.querySelectorAll('#arrive').forEach(e=>e.remove());});
  await E(()=>{run.first=1;run.visits=[];});await out(3);s=await at();ok(!s.v&&!s.a,'  not in a new player\'s first run');await E(()=>{delete run.first;});
  // every line, with the longest names there are, inside the screen
  const fit=await E(()=>{const names=Object.keys(PINS).filter(k=>PINS[k].fam).sort((a,b)=>PINS[b].name.length-PINS[a].name.length),R=[];window.__long=()=>{run.top={};run.rack[0]=Object.assign(newItem(names[0]),{lv:1,t2:names[1],lv2:1});topAdd(run.rack[0],12345);};return names.slice(0,2);});
  for(const G of[3,9,15])for(const v of[0,1]){await E((G,v)=>{document.querySelectorAll('#visit').forEach(e=>e.remove());__long();run.bosses[0]='bolted';run.rs=v<<G;run.visits=[];visit(G,()=>{});},G,v);await w(600);const r=await E(()=>{const t=$('visit').querySelector('p'),q=t.getBoundingClientRect(),i=$('visit').querySelector('img').getBoundingClientRect();return{in:q.left>=0&&q.right<=innerWidth&&q.bottom<=innerHeight&&i.top>=0,over:t.scrollWidth>t.clientWidth,txt:t.textContent,z:$('visit').scrollHeight<=innerHeight};});ok(r.in&&!r.over&&r.z,'  fits: '+r.txt);await p.screenshot({path:`/tmp/rev/vis-${W}-${G}-${v}.png`});}
}
await b.close();console.log(bad?bad+' failed':'visits passed');process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
