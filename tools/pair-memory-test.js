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
 go('Used Fading onto Tall',mk('fading',{fu:5}),mk('tall'),{t2:'fading',fu:5});
 go('Two Veterans keep the higher',mk('veteran',{xp:5}),mk('veteran',{xp:2}),{t:'veteran',lv:2,xp:5});
 go('Two Fadings start afresh',mk('fading',{fu:5}),mk('fading',{fu:3}),{t:'fading',lv:2,fu:undefined});
 go('Fading onto Veteran keeps both counts',mk('fading',{fu:3}),mk('veteran',{xp:4}),{t:'veteran',t2:'fading',xp:4,fu:3});
 run.rack[0]=mk('veteran',{xp:5});run.rack[1]=mk('tall');shopRackPair(0,1);shopUndo();R.push([run.rack[0].t==='veteran'&&run.rack[0].xp===5&&!run.rack[1].t2,'Undo puts both back']);
 // a player's find, 24 December: Student pairs with the counting pins, and beside a Veteran the two add up
 go('Student onto Veteran',mk('rookie'),mk('veteran',{xp:3}),{t:'veteran',t2:'rookie',xp:3});
 go('Veteran onto Student',mk('veteran',{xp:3}),mk('rookie'),{t:'rookie',t2:'veteran',xp:3});
 {const it=run.rack[1];it.rk=3;R.push([startV(it)===6,'it comes back worth 4 for the run and 2 more this game',startV(it)]);it.rk=6;it.xp=5;R.push([startV(it)===8,'never past 8',startV(it)]);const h=halfOf(it,'rookie');R.push([h.xp===undefined&&halfOf(it,'veteran').xp===5,'Unpair gives the falls back to the Veteran half']);R.push([/8 this game/.test(famCountK(it,'rookie'))&&/worth 6\./.test(famCountK(it,'veteran')),'both lines on its card',famCountK(it,'rookie')+famCountK(it,'veteran')]);}
 R.push([!!clawVerdict({t:'rookie'},mk('veteran')).tx&&pairVerdict('rookie',mk('veteran')).verb==='Pair'&&pairVerdict('grudge',mk('veteran')).bad==='xp','the shop and the claw allow it, Grudge and Veteran still not']);
 R.push([true,'Shield',PINS.shield.text(1)+' | '+PINS.shield.text(2)]);
 return R;});
let bad=0;for(const r of out){if(!r[0])bad++;console.log(r[0]?'ok  ':'FAIL',...r.slice(1).filter(x=>x!=null));}await b.close();process.exit(bad?1:0);})();
