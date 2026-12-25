// The god fight across reloads, in Chrome: each case is a bug Theo found on 24 December. usage: node tools/god/reload-test.js
const pp=require('/opt/npm-tools/node_modules/puppeteer'),w=m=>new Promise(r=>setTimeout(r,m)),U='file://'+require('path').join(__dirname,'../../labs/god-fight/index.html');let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++;};
(async()=>{const b=await pp.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled']}),p=await b.newPage();await p.setViewport({width:390,height:700});p.on('pageerror',e=>ok(false,'page error '+(e.stack||e.message).slice(0,200)));
const go=async q=>{await p.goto(U+(q||''),{waitUntil:'domcontentloaded'});await w(1500);},E=(f,...a)=>p.evaluate(f,...a),film=()=>E(()=>!!document.getElementById('godcut'));
// the top view is put away for the fight and comes back
await go('?new=1');await E(()=>{T.cam='top';LSX.setItem('pinrun-cam','top');});await p.click('#labEye');await p.waitForFunction(()=>g.mode==='aim'&&g.pw,{timeout:30000});ok(await E(()=>T.cam==='lane'),'the fight is in the lane view');
ok(await E(()=>{namesBtn();return $('names').disabled;}),'Next is off in front of the eye');
// lost pins stay one of each across a reload
const L0=await E(()=>run.lost.length);await go();await E(()=>{const f=g.pins[0];g.pw=300;g.sim={ball:{x:180,y:0,out:true},pins:g.pins};f.down=true;g.part=0;g.mode='settle';g.wait=.1;});await p.waitForFunction(()=>g.mode==='aim'&&g.frame===8,{timeout:9000});
{const r=await E(()=>({ids:g.pins.map(p=>p.item.was&&p.item.was.id).filter(Boolean),n:run.lost.length,home:(run.freed||[]).length}));ok(new Set(r.ids).size===r.ids.length&&r.n===L0-1&&r.home===1,'after a reload no lost pin stands twice, and one came home '+JSON.stringify(r)+' of '+L0);}
// the eye keeps its place
{const a=await E(()=>{saveRun('aim');return GCL;});await go();const c=await E(()=>GCL);ok(c>=a&&c-a<2.5,'the eye goes on from where it was, '+a.toFixed(1)+' then '+c.toFixed(1));}
// what the last ball did stands: a loss stays a loss, a win stays a win
for(const win of [0,1]){await go('?new=1');await p.click('#labEye');await p.waitForFunction(()=>g.mode==='aim'&&g.pw,{timeout:30000});await E(win=>{for(let f=7;f<9;f++){g.frames[f].balls.push(1);g.frames[f].marks.push('4');}g.frame=9;if(win)g.pw=5000;g.sim={ball:{x:180,y:0,out:true},pins:g.pins};g.part=win?1:0;g.mode='settle';g.wait=.1;},win);await p.waitForFunction(()=>g.mode==='over',{timeout:9000});await w(300);await go();await w(1500);
 if(win){ok(await film(),'closed after the winning ball: the ending plays');await go();await w(1200);ok(await film(),'closed during the ending: the ending plays again');await E(()=>document.querySelector('#godcut button').click());await w(600);ok(await E(()=>!$('champ').hidden&&/came home|asleep/.test($('champGod').textContent)),'  then the champions screen');await go();ok(await E(()=>!$('labSheet').hidden&&!run.god19),'  and the save is gone');}
 else ok(await E(()=>!$('champ').hidden&&/still awake/.test($('champGod').textContent)),'closed after the last miss: still a loss');}
// a new run after the god has its buttons back
await go('?new=1');await p.click('#labEye');await p.waitForFunction(()=>g.mode==='aim'&&g.pw,{timeout:30000});await E(()=>{newRun(6);});await w(500);ok(await E(()=>!document.body.classList.contains('gf3')&&!document.body.classList.contains('gf')&&T.cam===(LSX.getItem('pinrun-cam')||'lane')),'a new run after the god has its buttons and its view back');
// closed during the opening
await go('?new=1');await p.click('#labWin');await w(800);await E(()=>{run.bosses[5]='steep';gfOpen();});await w(1500);const f1=await film();await go();await w(1200);ok(f1&&await film(),'closed during the opening: it plays again');await w(500);await E(()=>document.querySelector('#godcut button').click());await w(800);ok(await E(()=>run.god19===1&&g.mode==='aim'&&g.frame===0),'  then the fight');
await b.close();console.log(bad?bad+' failed':'reloads passed');process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
