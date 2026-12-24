// A phone whose storage is full (24 December, Cheryl): the game logged every ball ever bowled and never trimmed it, so after enough play every save failed without a word.
// Continue then opened an old save, and a finished league was never filed ("it reset me like I never played"). usage: node tools/storage-full-test.js [page]
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),path=require('path'),http=require('http'),fs=require('fs'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const page=process.argv[2]||'labs/first-run-guide/index.html',root=path.join(__dirname,'..'),file=path.resolve(root,page),rel=/tl-play-/.test(fs.readFileSync(file,'utf8')),P=rel?'tl-play-advten-grown-':'advten-grown-';let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
(async()=>{const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(q.url.startsWith('/blank')?'<p>':fs.readFileSync(file));}).listen(0),U='http://127.0.0.1:'+srv.address().port+'/a/b/';
 const b=await pp.launch({headless:'new',args:['--no-sandbox']});
 for(const why of ['its own log','something else on the site']){const cx=await (b.createBrowserContext||b.createIncognitoBrowserContext).call(b),p=await cx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:390,height:675});
  await p.setRequestInterception(true);p.on('request',q=>/^http:\/\/127/.test(q.url())?q.continue():/script\.google/.test(q.url())?q.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"rows":[]}'}):q.respond({status:404,body:''}));
  const e=(f,...a)=>p.evaluate(f,...a);await p.goto(U.replace('/a/b/','/blank'));
  await e((P,why)=>{const ball=i=>({run:1+(i/200|0),n:i,game:1+i%18,frame:1+i%10,ball:1,rack:'Plain 1, Kingpin 2, Doubles 1, Foul line 3, Parachute 1'.repeat(6),before:'x'.repeat(300),after:'y'.repeat(300),notes:'Kingpin +8 + Doubles +16',score:40,points:40,mult:1,result:'hit',down:4});
   localStorage.setItem(P+'progress',JSON.stringify({v:1,beat:{short:1}}));localStorage.setItem((P.startsWith('tl')?'tl-play-guide-fr':'advten-grown-fr'),JSON.stringify({on:false,top:99,seen:[],started:true}));
   if(why==='its own log'){const L=[];for(let i=0;i<4000;i++)L.push(ball(i));localStorage.setItem(P+'log',JSON.stringify(L));}
   for(let n=1<<20;n>=8;n>>=1)for(;;){try{const k='zz-filler';localStorage.setItem(k,(localStorage.getItem(k)||'')+'z'.repeat(n));}catch(x){break;}}},P,why);
  const own=why==='its own log';
  // the main run: play into a later game, leave for the cover, come back
  await p.goto(U+'?mute=1');await wait(1500);await e(()=>{document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);newRun(6);run.game=7;run.tot.balls=60;run.cash=33;startGame();document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);saveRun('aim');});
  if(own){await p.goto(U+'?mute=1');await wait(1500);ok(await e(()=>run.game===7&&run.cash===33),why+': Continue opens the run where it was left ('+await e(()=>'game '+(run.game+1)+', $'+run.cash)+')');}
  // the league: three games finished
  await p.goto(U+'?tonight=1&mute=1');await wait(1500);await e(()=>{document.getElementById('tnSheet').hidden=true;run.opening=undefined;run.game=2;run.nsc=[400,500];run.tot={pts:900,pins:9,strikes:0,cash:0,best:9,balls:20};startGame();g.frames[0].balls.push(600);run.tot.pts=1500;endGame();});await wait(800);
  const t=await e(()=>document.getElementById('tnSay').textContent+' '+document.getElementById('tnGo').textContent);ok(/^That is your score for tonight/.test(t),why+': the finished league shows its score ('+t.slice(0,60)+')');
  if(own){await p.goto(U+'?tonight=1&mute=1');await wait(1500);ok(await e(()=>{const n=tnStore().nights[tnNight()];return!!n&&n.p===1500;}),why+': and it is still there when the page is opened again');
   ok(await e(()=>LOG.length)<=500,why+': the log is trimmed to '+await e(()=>LOG.length)+' balls');}
  ok(!errs.length,why+': no page errors '+errs.slice(0,2).join(' | '));await cx.close();}
 await b.close();srv.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})().catch(e=>{console.log(e);process.exit(1);});
