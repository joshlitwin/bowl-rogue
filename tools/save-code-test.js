// The save code in Settings (26 December): copy it, lose everything, paste it back, and the same progress and the same run are there; from friends to the main game and the other way;
// and text that is not a whole code changes nothing. Headless Chrome over http, both sizes for the fit. Mouse and script input only, no real touch.
// The friends side is a throwaway build of the game as it is now, in /tmp (needs the fonts tools/release/build.js needs).
// usage: node tools/save-code-test.js
const fs=require('fs'),path=require('path'),http=require('http'),{execFileSync}=require('child_process');
const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),wait=ms=>new Promise(r=>setTimeout(r,ms)),OUT='/tmp/tl-save-code';fs.rmSync(OUT,{recursive:true,force:true});
const last=JSON.parse(fs.readFileSync(path.join(root,'tools/release/changelog.json'),'utf8')).pop().version;
execFileSync('node',[path.join(root,'tools/release/build.js'),last,'--out',OUT+'/play'],{cwd:root,stdio:'pipe'});
let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
const types={'.html':'text/html','.json':'application/json','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=u.startsWith('/play/')?path.join(OUT,u):path.join(root,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(u==='/blank'){r.setHeader('content-type','text/html');return r.end('<p>');}if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);}).listen(0);
const U=()=>'http://127.0.0.1:'+srv.address().port;const GAME={main:'/labs/first-run-guide/',friends:'/play/game/'};
const STATE=`JSON.stringify({game:run.game,frame:g.frame,total:total(),cash:run.cash,rack:rackText(),gear:run.gear,bosses:run.bosses,pins:g.pins.map(p=>[p.c,p.k,p.v]),beat:PROG.beat,tot:PROG.tot,wins:PROG.wins,style:PROG.style,had:PROG.had,open:openNow(),diff:diffNow()})`;
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled']});const errs=[];
 const page=async(W,H)=>{const cx=await (b.createBrowserContext||b.createIncognitoBrowserContext).call(b),p=await cx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:W,height:H});await p.setRequestInterception(true);
   p.on('request',q=>q.url().startsWith(U())?q.continue():q.respond({status:404,body:''}));return p;};
 const settings=async(p,w)=>{await p.goto(U()+GAME[w]+'?settings=1',{waitUntil:'load'});await wait(900);};
 const paste=async(p,t)=>{await p.click('#codeOpen');await p.evaluate(t=>{const e=document.getElementById('codeText');e.value=t;e.dispatchEvent(new Event('input'));},t);await p.click('#codeLoad');await wait(120);};
 const code={},state={};
 for(const [w,o] of [['main','friends'],['friends','main']]){const p=await page(390,700);await p.goto(U()+GAME[w]+'?mute=1',{waitUntil:'load'});await wait(1500);
  // a player some way in: bosses beaten, a record, a ball look, a run in game 8 with pairs and levels, two balls thrown
  await p.evaluate(()=>{Object.assign(FR,{on:false,top:99,seen:[],started:true});localStorage.setItem(FR_KEY,JSON.stringify(FR));document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);PROG.beat={quota:1,side:1,fine:1};PROG.tot.pts=4321;PROG.runs=3;styleSync(PROG);openKeep();progSave();LSX.setItem('advten-diff','2');
    newRun(6);run.rack[1]={t:'slow',lv:2,pw:[],t2:'quick',lv2:1};run.rack[2]={t:'bomb',lv:3,pw:[]};run.game=7;run.cash=33;run.tot.balls=60;startGame();document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);g.frames[0].balls.push(9);saveRun('aim');
    LSX.setItem('advten-tonight',JSON.stringify({id:'abc',name:'Zoë',nights:{'2026-12-20':{p:99,s:[33,33,33],done:true}}}));});
  await settings(p,w);state[w]=await p.evaluate(STATE);
  await p.click('#codeOpen');await p.evaluate(()=>{window.__c=null;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:t=>{window.__c=t;return Promise.resolve();}}});});await p.click('#codeCopy');await wait(100);
  code[w]=await p.evaluate(()=>window.__c);ok(/^TL1\./.test(code[w]||'')&&await p.evaluate(()=>document.getElementById('codeLine').textContent)==='Your code is copied.',`${w}: Copy gives a code, ${(code[w]||'').length} characters`);await p.click('#codeDone');
  // text that is not a code
  const keys=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).filter(k=>!/tab$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)]))),was=await keys();
  const j=o=>{const B=Buffer.from(JSON.stringify(o)).toString('base64');let h=0x811c9dc5;for(let i=0;i<B.length;i++)h=Math.imul(h^B.charCodeAt(i),16777619);return 'TL1.'+B+'.'+(h>>>0).toString(36);};
  for(const [n,t] of [['nothing',''],['a sentence','hello there'],['half a code',code[w].slice(0,code[w].length>>1)],['a code with one letter changed',code[w].replace(/^(TL1\.[^]{40})(.)/,(m,a,c)=>a+(c==='A'?'B':'A'))],['a code with a broken run',j({v:1,k:{'advten-len6-save':'{"v":1,"run":{}}'}})],['a code with broken progress',j({v:1,k:{'advten-progress':'{oops'}})],['a code holding nothing',j({v:1,k:{}})]]){
   await paste(p,t);const s=await p.evaluate(()=>[document.getElementById('codeLoad').textContent,document.getElementById('codeLine').textContent]);ok(s[0]==='Load code'&&s[1]&&await keys()===was,`${w}: ${n} is refused and nothing is written ("${s[1]}")`);await p.click('#codeDone');}
  // one tap reads, the second replaces; leaving at the question changes nothing
  await paste(p,code[w]);ok(await p.evaluate(()=>document.getElementById('codeLoad').textContent)==='Replace my game'&&await keys()===was,`${w}: a good code asks first`);await p.click('#codeDone');
  // everything lost, then pasted back; and into the other copy of the game
  for(const to of [w,o]){await p.goto(U()+'/blank');await p.evaluate(()=>localStorage.clear());await settings(p,to);ok(await p.evaluate(()=>bossesBeaten())===0,`${w} to ${to}: a new phone`);
   await paste(p,code[w]);const nav=p.waitForNavigation({waitUntil:'load'});await p.click('#codeLoad');await nav;await wait(900);await p.goto(U()+GAME[to]+'?mute=1',{waitUntil:'load'});await wait(1500);
   const got=await p.evaluate(STATE);ok(got===state[w],`${w} to ${to}: the same progress and the same run (game 8, $33, 3 bosses)`+(got===state[w]?'':'\n  '+state[w].slice(0,600)+'\n  '+got.slice(0,600)));
   ok(await p.evaluate(()=>!FR.on&&tnStore().name==='Zoë'&&tnStore().nights['2026-12-20'].p===99),`${w} to ${to}: no first run, and the league night is there`);
   const pre=await p.evaluate(()=>Object.keys(localStorage));ok(pre.every(k=>to==='friends'?k.startsWith('tl-play-'):k.startsWith('advten-')||k.startsWith('pinrun')),`${w} to ${to}: only that copy's own keys (${pre.length})`);}
  // no room left: all of it or none
  await settings(p,o);await p.evaluate(()=>{const S=Storage.prototype.setItem;window.WASBEAT=PROG.beat;LSX.setItem('advten-progress','{"v":1,"beat":{"short":1}}');Storage.prototype.setItem=function(k,v){if(!window.ROOM&&/len6-save$/.test(k)&&v.length>50)throw new Error('full');return S.call(this,k,v);};});await paste(p,code[w]);await p.evaluate(()=>{const R=LSX.removeItem;window.ROOM=false;});await p.click('#codeLoad');await wait(300);
  ok(await p.evaluate(()=>/no room/.test(document.getElementById('codeLine').textContent)&&JSON.parse(LSX.getItem('advten-progress')).beat.short===1),`${w} to ${o}: with no room left it says so, and what was here is put back`);
  // a league night bowled here is not undone by an older code
  await p.evaluate(()=>{const D=tnStore();D.nights['2026-12-26']={p:5,s:[5],done:true};D.nights['2026-12-20'].p=7;LSX.setItem('advten-tonight',JSON.stringify(D));});await settings(p,o);await paste(p,code[w]);{const nav=p.waitForNavigation({waitUntil:'load'});await p.click('#codeLoad');await nav;}await wait(600);
  ok(await p.evaluate(()=>{const n=tnStore().nights;return n['2026-12-26'].p===5&&n['2026-12-20'].p===7;}),`${o}: league nights already bowled there stay as they were`);
  await p.close();}
 // it fits
 for(const [W,H] of [[390,700],[360,600]])for(const w of ['main','friends']){const p=await page(W,H);await settings(p,w);const fits=id=>p.evaluate(id=>{const x=document.querySelector('#'+id+' .box'),r=x.getBoundingClientRect();return x.scrollHeight<=x.clientHeight+1&&r.top>=0&&r.bottom<=innerHeight&&document.documentElement.scrollHeight<=innerHeight;},id);
  ok(await fits('menuSheet'),`${w} ${W}x${H}: Settings fits, no scrolling`);await p.screenshot({path:`${OUT}/settings-${w}-${W}.png`});await paste(p,code[w]);ok(await fits('codeSheet'),`${w} ${W}x${H}: Save code fits, no scrolling`);await p.screenshot({path:`${OUT}/code-${w}-${W}.png`});await p.close();}
 ok(!errs.length,'no page errors '+errs.slice(0,3).join(' | '));await b.close();srv.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})().catch(e=>{console.log(e);process.exit(1);});
