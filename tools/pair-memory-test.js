// Pairing two of your own pins keeps what each one remembers (23 December). usage: node tools/pair-memory-test.js
const path=require('path'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage();
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+path.join(__dirname,'../labs/first-run-guide/index.html')+'?mute=1');await new Promise(r=>setTimeout(r,1500));
const out=await p.evaluate(()=>{const R=[],mk=(t,o)=>Object.assign(newItem(t),o),go=(n,A,B,want)=>{run.rack[0]=A;run.rack[1]=B;const why=shopRackPair(0,1),x=run.rack[1],got={};for(const k in want)got[k]=x[k];
  const ok=!why&&JSON.stringify(got)===JSON.stringify(want)&&run.rack[0].t==='plain';R.push([ok,n,why,JSON.stringify(got)]);};
 go('Veteran onto Tall',mk('veteran',{xp:5}),mk('tall'),{t:'tall',t2:'veteran',xp:5});
 go('Tall onto Veteran',mk('tall'),mk('veteran',{xp:5}),{t:'veteran',t2:'tall',xp:5});
 go('Turkey onto Tall',mk('turkey',{tk:6}),mk('tall'),{t2:'turkey',tk:6});
 go('Holdover onto Tall',mk('holdover',{hld:32}),mk('tall'),{t2:'holdover',hld:32});
 go('Relay gift onto Slow',mk('tall',{leg:2}),mk('slow',{leg:1}),{t2:'tall',leg:2});
 go('Used Fading onto Tall',mk('fading',{xp:5}),mk('tall'),{t2:'fading',xp:5});
 go('Two Veterans keep the higher',mk('veteran',{xp:5}),mk('veteran',{xp:2}),{t:'veteran',lv:2,xp:5});
 go('Two Fadings start afresh',mk('fading',{xp:5}),mk('fading',{xp:3}),{t:'fading',lv:2,xp:undefined});
 run.rack[0]=mk('veteran',{xp:5});run.rack[1]=mk('tall');shopRackPair(0,1);shopUndo();R.push([run.rack[0].t==='veteran'&&run.rack[0].xp===5&&!run.rack[1].t2,'Undo puts both back']);
 return R;});
let bad=0;for(const r of out){if(!r[0])bad++;console.log(r[0]?'ok  ':'FAIL',...r.slice(1).filter(x=>x!=null));}await b.close();process.exit(bad?1:0);})();
