// The Counter pin lab: the sheet fits, each rule marks and halves as it says, the mark survives a reload, the whole game can be played. Headless Chrome; no real touch.
// usage: node tools/counter-lab/test.js [folder for screenshots]
const fs=require('fs'),path=require('path'),http=require('http');const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'../..'),SHOTS=process.argv[2],w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));try{if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');r.setHeader('content-type',/html$/.test(f)?'text/html':'application/octet-stream');r.end(fs.readFileSync(f));}catch(e){r.writeHead(404);r.end();}}).listen(0,async()=>{
 const b=await pp.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled']}),errs=[],url='http://127.0.0.1:'+srv.address().port+'/labs/counter-pin/?mute=1';
 for(const [W,H] of [[390,700],[360,600]]){const cx=await b.createBrowserContext(),p=await cx.newPage(),at=W+'x'+H+': ',shot=n=>SHOTS&&p.screenshot({path:path.join(SHOTS,n+'-'+W+'x'+H+'.png')});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/404|Failed to load/.test(m.text())&&errs.push(m.text()));
  await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.goto(url,{waitUntil:'load'});await w(1500);
  ok(await p.evaluate(()=>!$('labSheet').hidden&&$('labGo').getBoundingClientRect().bottom<=innerHeight&&[...document.querySelectorAll('#labSheet button')].every(b=>b.scrollWidth<=b.clientWidth+1)),at+'the sheet opens and fits');await shot('sheet');
  for(const rule of ['each','again','once']){
   await p.evaluate(()=>labOpen());await p.click(`#labRule [data-k=${rule}]`);await p.click('#labRack [data-k=game12]');await p.click('#labGo');await w(900);
   ok(await p.evaluate(()=>!$('intro').hidden&&BOSS&&BOSS.counter&&$('introGo').getBoundingClientRect().bottom<=innerHeight),at+rule+': the boss card opens');if(rule==='each')await shot('card');
   await p.click('#introGo');await w(3200);await shot('lane-'+rule);
   const run1=await p.evaluate(rule=>{const out=[];g.toastT=0;for(let n=0;n<6&&g.mode==='aim';n++){const ups=g.pins.filter(q=>!q.down),mark=g.cmk,m=ups.find(q=>q.item===mark),others=ups.filter(q=>q!==m).slice(0,3),take=n%2?others.concat(m||[]):others;
      g.sim=newSim(g.pins,makePath(180,180,0),1,0);g.sim.done=true;for(const q of take){q.down=true;q.by='ball';}run.target=1e6;const sum=scoreAdv(g.pins.filter(q=>q.down),g.pins.filter(q=>!q.down),run.gear,{}).pts;const cm=g.cmk;g.cmk=null;const full=scoreAdv(g.pins.filter(q=>q.down),g.pins.filter(q=>!q.down),run.gear,{}).pts;g.cmk=cm;
      resolve();const f=g.frames[g.frame-1];let k=0;while(g.mode==='step'&&k++<40)stepAnim(.2);out.push({had:!!m,took:take.includes(m),full,got:f.pt,note:f.nt.some(x=>/^Counter pin −/.test(x)),same:g.cmk===mark,now:!!g.cmk,there:!g.cmk||g.pins.some(q=>q.item===g.cmk)});}return out;},rule);
   ok(run1.length===6&&run1.every(o=>o.had&&!o.took?o.got===Math.ceil(o.full/2)&&o.note===(o.full>1):o.got===o.full&&!o.note),at+rule+': half when the mark is left, whole when it falls '+run1.map(o=>(o.had?o.took?'took':'left':'none')+' '+o.got+'/'+o.full).join(', '));
   ok(run1.every(o=>o.there),at+rule+': the mark is always on a pin of yours');
   if(rule==='again')ok(run1[1].took&&!run1[1].now&&!run1[2].now&&run1[3].now,at+'again: none for the two frames after it falls, then a new one');if(rule==='once')ok(run1.slice(1).every(o=>!o.now),at+'once: none after it falls');if(rule==='each')ok(run1.every(o=>o.now),at+'each: always one');
   await w(300);await shot('after-'+rule);}
  const k0=await p.evaluate(()=>{run.cmode='each';cmPick(g.pins);saveRun('aim');return[run.rack.indexOf(g.cmk),g.frame];});await p.goto(url,{waitUntil:'load'});await w(1500);
  ok(await p.evaluate(k=>g&&BOSS&&BOSS.counter&&run.rack.indexOf(g.cmk)===k[0]&&g.frame===k[1]&&run.cmode==='each',k0),at+'the mark is on the same pin after a reload');
  ok(await p.evaluate(()=>Object.keys(localStorage).filter(k=>/^advten-/.test(k)).every(k=>k.startsWith('advten-cp-'))),at+'its saves are its own');await cx.close();}
 ok(!errs.length,'no page errors '+errs.slice(0,3).join(' | '));await b.close();srv.close();console.log(bad?bad+' failed':'all pass');process.exit(bad?1:0);});
