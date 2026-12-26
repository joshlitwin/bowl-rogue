// The screen lock is asked for when a film, an arrival or the god fight starts and let go when it ends (26 December), with a stand-in for navigator.wakeLock.
// It can't show that a real iPhone stays lit: that needs a phone. usage: node tools/stay-awake-test.js [page]
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),path=require('path'),http=require('http'),fs=require('fs'),w=m=>new Promise(r=>setTimeout(r,m));
const file=path.resolve(path.join(__dirname,'..'),process.argv[2]||'labs/first-run-guide/index.html');let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
(async()=>{const S=http.createServer((q,r)=>{if(!/^\/a\/b\/(\?|$)/.test(q.url)){r.writeHead(404);return r.end();}r.setHeader('content-type','text/html');r.end(fs.readFileSync(file));}).listen(0),U='http://127.0.0.1:'+S.address().port+'/a/b/?mute=1&fr=off&guide=off&tips=off';
const b=await pp.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled']});
for(const kind of ['lock','none','refuses']){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:390,height:700});await p.setRequestInterception(true);p.on('request',q=>q.url().startsWith('http://127')?q.continue():q.respond({status:404,body:''}));
 await p.evaluateOnNewDocument(kind=>{window.WLK=[];window.WHID=false;Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.WHID});
  Object.defineProperty(navigator,'wakeLock',{configurable:true,value:kind==='none'?undefined:{request:t=>{if(kind==='refuses'){WLK.push('no');return Promise.reject(new Error('NotAllowed'));}WLK.push('on');const e=new EventTarget();e.release=()=>{WLK.push('off');e.dispatchEvent(new Event('release'));return Promise.resolve();};window.WLAST=e;return Promise.resolve(e);}}});},kind);
 await p.goto(U,{waitUntil:'load'});await w(1500);const E=(f,...a)=>p.evaluate(f,...a),L=()=>E(()=>WLK.join(' '));
 await E(()=>{document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);newRun(6);document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);});await w(200);
 if(kind==='lock')ok(await L()==='','ordinary play asks for nothing');
 await E(()=>{run.game=17;run.tot={pts:3000,pins:300,strikes:9,cash:80,best:210,balls:150};startGame();$('intro').hidden=true;run.end={won:true};gfOpen();});await w(500);
 ok(await E(()=>!!$('godcut')),kind+': the opening film is up');if(kind==='lock')ok(await L()==='on','one request as it starts');
 if(kind==='lock'){await E(()=>{WHID=true;WLAST.dispatchEvent(new Event('release'));document.dispatchEvent(new Event('visibilitychange'));});await w(100);const a=await L();await E(()=>{WHID=false;document.dispatchEvent(new Event('visibilitychange'));});await w(100);ok(a==='on'&&await L()==='on on','hidden and back during the film, it is asked for again');
  await E(()=>{const d=document.createElement('i');document.body.appendChild(d);d.remove();});await w(100);ok(await L()==='on on','not asked twice while it holds');}
 await E(()=>[...document.querySelectorAll('#godcut button')].find(b=>/Skip/.test(b.textContent)).click());await p.waitForFunction(()=>g.k3&&!$('godcut'),{timeout:8000}).catch(()=>{});await w(200);ok(await E(()=>!!(g.k3&&!$('godcut'))),kind+': Skip goes to the fight');
 if(kind==='lock'){ok(await L()==='on on','held through the fight');await E(()=>{g.mode='over';$('champ').hidden=false;});await w(100);ok(await L()==='on on off','let go when the league card shows');
  await E(()=>{$('champ').hidden=true;newRun(6);document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);});await w(100);ok(await L()==='on on off','the next run asks for nothing');
  await E(()=>{window.D0=0;gfFilm(GODEND,()=>{D0=1;});});await w(300);await E(()=>[...document.querySelectorAll('#godcut button')].find(b=>/Skip/.test(b.textContent)).click());await w(500);ok(await L()==='on on off on off'&&await E(()=>D0===1),'a film on its own, on at its start and off at its end');}
 ok(!errs.length,kind+': no page errors '+errs.slice(0,2).join(' | '));await p.close();}
await b.close();S.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})().catch(e=>{console.log(e);process.exit(1);});
