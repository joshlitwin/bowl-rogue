// Tally on the lane (6 December): plays a made-up big strike (15 points, Strike, First frame, Spark, Huddle, Target: Mult 8) through tallyHtml/tallyPlan and screenshots the card at 0.2, 0.6, 1.0, 1.5 and 2.3 s. usage: node tools/tally-shots.js 390 700 [tag] -> /tmp/tally-*.png
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
const FONTS='/tmp/gamefonts/node_modules/@fontsource';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const [W,H]=[+process.argv[2]||390,+process.argv[3]||700],tag=process.argv[4]||'a';
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.setRequestInterception(true);
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
 await p.evaluateOnNewDocument(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});try{localStorage.clear();localStorage.setItem('advten-tips',JSON.stringify({off:true,seen:{}}));localStorage.setItem('advten-coach',JSON.stringify({over:true}));}catch(e){}});
 await p.goto('file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html')+'?new=1&len=4&coach=off',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,800));
 const st=await p.evaluate(()=>{for(const id of ['lenSheet','intro','cover'])if($(id)&&!$(id).hidden)$(id).hidden=true;
   // a rack that fires: Spark on the front pins, a Huddle and a Target; the next ball is game 1 frame 2
   run.rack.forEach((it,i)=>{it.pw=[];});run.rack[0].pw=['spark'];run.rack[1]=Object.assign(newItem('huddle'),{pw:[]});run.rack[2]=Object.assign(newItem('target'),{pw:['rent']});
   startGame();g.toast=null;board();
   g.mode='aim';const fell=g.pins.filter(p=>!p.down).slice(0,10);const r={strike:true,score:120,pts:15,m:8,notes:['Strike +1 Mult','First frame +2 Mult','Spark +1 Mult','Huddle +1 Mult','Target +2 Mult']};
   const o={strike:r.strike,score:r.score,pts:r.pts,m:r.m,notes:r.notes,cost:0,swept:0};g.toast='x';toastEl.className='toast';$('toast').innerHTML=tallyHtml(o);g.tally=tallyPlan(r,fell);g.toastT=1.5+g.tally.end;g.toastHold=true;return{n:fell.length,steps:g.tally.steps.map(s=>[s.m,!!s.sp])};});
 const out=[];for(const ms of [200,600,1000,1500,2300]){await new Promise(r=>setTimeout(r,ms-(out.length?[200,600,1000,1500,2300][out.length-1]:0)));await p.screenshot({path:`/tmp/tally-${tag}-${W}-${ms}.png`});out.push(await p.evaluate(()=>({toast:g.toast,txt:$('toast').textContent,tally:g.tally&&{t:+g.tally.t.toFixed(2),n:g.tally.steps.length,end:g.tally.end}})));}
 console.log(JSON.stringify(st),JSON.stringify(out,null,0),errs);await b.close();})();
