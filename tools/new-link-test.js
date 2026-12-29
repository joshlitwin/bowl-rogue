// A link never drops a saved run by itself (29 December, security review): the cover's buttons ask and then do; a bare ?new=1 link opens the saved run with the Menu asking. Also: records from a doctored
// (The cover's opening lights take the first tap, so the test taps the picture first.) save code stay plain numbers on the cover. usage: node tools/new-link-test.js [release]   (release: checks play/ or DIR=… instead of the main game)
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),REL=process.argv[2]==='release',DIR=process.env.DIR;
const T={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',woff2:'font/woff2'},w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=DIR&&u.startsWith('/play/')?path.join(DIR,u.slice(6)):path.join(R,u);if(u.endsWith('/'))f=path.join(f,'index.html');fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/octet-stream'});r.end(b);});}).listen(0,async()=>{
const O='http://localhost:'+srv.address().port,COVER=O+(REL?'/play/':'/'),GAME=O+(REL?'/play/game/':'/labs/first-run-guide/'),PRE=REL?'tl-play-':'',KEY=PRE+'advten-grown-len6-save',PROG=PRE+'advten-grown-progress';
const b=await pp.launch({headless:'new',args:['--no-sandbox']});
for(const [W,H,touch] of [[390,700,true],[360,600,true],[1280,800,false]]){const c=await b.createBrowserContext(),p=await c.newPage(),at=W+'x'+H+' ';p.on('pageerror',e=>ok(false,at+e.message));await p.setRequestInterception(true);p.on('request',q=>/^(data|blob):/.test(q.url())||q.url().startsWith(O)?q.continue():q.abort());
 await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.setViewport({width:W,height:H,isMobile:touch,hasTouch:touch});
 const game=()=>p.frames().find(f=>f!==p.mainFrame()&&f.url().startsWith(GAME))||p.mainFrame(),st=()=>game().evaluate(()=>({cash:run.cash,balls:run.tot&&run.tot.balls||0,menu:!document.getElementById('menuSheet').hidden,btn:document.getElementById('menuNew').textContent,q:location.search,tut:TUT}));
 const go=async u=>{await p.goto(u);await w(1800);};
 await go(GAME+'?new=1');ok((await st()).balls===0,at+'with nothing saved, ?new=1 starts a run');
 await game().evaluate(()=>{run.tot.balls=7;run.cash=77;saveRun('aim');});const saved=await p.evaluate(k=>localStorage.getItem(k),KEY);ok(!!saved,at+'a run is saved');
 const put=async()=>{await p.goto(O+'/play/release.json');await p.evaluate((k,v)=>{localStorage.setItem(k,v);sessionStorage.clear();},KEY,saved);};
 for(const q of ['?new=1','?tutorial=1&new=1']){await put();await go(GAME+q);const s=await st();ok(s.cash===77&&s.balls===7&&!s.tut,at+q+' keeps the run');ok(s.menu&&s.btn==='Drop this run?',at+'  and the Menu asks');if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/ask-'+W+(REL?'-rel':'')+'.png'});}
 for(const id of ['fresh','tutorial']){await put();await p.goto(COVER);await w(1200);await p.mouse.click(W/2,200);await w(1200);await p.click('#'+id);await w(200);ok(p.url().startsWith(COVER)&&!p.url().includes('new=')&&await p.$eval('#'+id,e=>e.textContent)===(id==='fresh'?'Drop this run?':'Drop run?'),at+'cover '+id+' asks first');
  if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/cover-'+id+'-'+W+(REL?'-rel':'')+'.png'});await w(600);await p.click('#'+id);await w(2500);const s=await st();ok(s.balls===0&&!(s.menu)&&s.tut===(id==='tutorial'),at+'  a second tap does it');ok(await p.evaluate(()=>sessionStorage.getItem('tl-new-ok'))===null,at+'  and the yes is used up');}
 await p.goto(O+'/play/release.json');await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({v:1,beat:{},rec:{game:'<img src=x onerror="window.PWNED=1">',ball:'<b id="bad">1</b>',run:5}})),PROG);await p.goto(COVER);await w(1200);
 ok(await p.evaluate(()=>!window.PWNED&&!document.querySelector('#rec img,#bad')),at+'doctored records are not markup');
 await p.goto(O+'/play/release.json');await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({v:1,beat:{},rec:{game:9,ball:120,run:3456}})),PROG);await p.goto(COVER);await w(900);ok(/Game9Ball120Run3456/.test(await p.$eval('#rec',e=>e.textContent)),at+'real records still show');
 await c.close();}
await b.close();console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);});
