var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Levels (3 December; docs/design/full-rack/; in the game since Josh's "no lab, just add it to the game"): a copy of a pin dropped on a pin of its type levels it, to level 3.
// Through the page's code under jsdom; real touch is not exercised. The shop is the Pro shop counter (8 December): a copy dragged over a pin of its type
// reads "Level up · $N" in gold and the drop levels it (no confirm; Undo takes it back); drags are synthetic pointer events (tools/counter-lib.js).
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');let n=0,fails=0;const {DRIVE}=require('../counter-lib.js');
const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
const open=q=>{const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'+q});return{ev:s=>dom.window.eval(s),errs};};
const SHOP=`(()=>{if(!$('intro').hidden)$('introGo').click();run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}
  run.cash=99;run.rack[4]=Object.assign(newItem('twin'),{pw:['quick']});
  run.pinOffers=['twin','twin','echo'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();showShop();})();`+DRIVE;
const drag=(i,spot,end)=>`cdrag('pin',${i},['spot',${spot}],${JSON.stringify(end||'up')})`;
setTimeout(async()=>{
  {const {ev,errs}=open('');
    ok('the main game has levels and its own save',ev("SAVE==='advten-save'&&LVQ_()"));
    ev(SHOP);
    ok('a pin on the counter you have carries the up-arrow (and yours the small mark); one you lack does not',ev("!!document.querySelector('#shop .lvup[data-arw=\"0\"]')&&!document.querySelector('#shop .lvup[data-arw=\"2\"]')&&!!document.querySelector('#shop .lvmk[data-mk=\"4\"]')"));
    ok('its card says it levels the one you have, with the levels ("Drop it on your … to level it up, or use it as a new pin.", 9 December)',/Drop it on your .* to level it up, or use it as a new pin\./.test(ev("ctap('pin',0);$('shopInfo').textContent")));
    let r=JSON.parse(ev(`JSON.stringify(${drag(0,4,'cancel')})`));
    ok('held over the Twin: the readout says "Level up · $N" in gold, its faint ring gold; nothing paid yet',r.label==='Level up · $'+ev('PINS.twin.cost')&&/gold/.test(r.cls)&&ev("run.rack[4].lv===1&&run.cash===99"),r);
    await new Promise(z=>setTimeout(z,300));ev(drag(0,4));
    ok('dropped: level 2, paid, the powers kept, logged',ev("run.rack[4].lv===2&&run.rack[4].t==='twin'&&run.rack[4].pw.join()==='quick'&&run.cash===99-PINS.twin.cost&&run.seen.some(x=>/levelled Twin pin to L2/.test(x))"));
    await new Promise(z=>setTimeout(z,300));
    ok('its card title shows L2',ev("ctap('rack',4);/L2/.test($('shopInfo').querySelector('h3').textContent)"));
    ev(drag(1,4));await new Promise(z=>setTimeout(z,300));
    ok('a second copy: level 3',ev("run.rack[4].lv===3"));
    ev("run.pinOffers[2]={kind:'pin',t:'twin',name:'Twin pin',text:'',cost:4,bought:false};composeOffers();showShop()");
    ok('at level 3 the copy on the counter has no up-arrow',ev("!document.querySelector('#shop .lvup')"));
    r=JSON.parse(ev(`JSON.stringify(${drag(2,4)})`));await new Promise(z=>setTimeout(z,300));
    ok('at level 3 a drop does nothing: the readout says "Already top level", no Replace, nothing paid',r.label==='Already top level'&&ev("run.rack[4].lv===3&&!run.pinOffers[2].bought"),r);
    r=JSON.parse(ev(`(()=>{run.rack[2]=newItem('glass');showShop();return JSON.stringify(${drag(2,2,'cancel')});})()`));await new Promise(z=>setTimeout(z,300));
    ok('a copy over a different pin reads Replace this pin',r.label==='Replace this pin · $4',r);
    ok('the level is saved and read back',ev("(()=>{saveRun('shop');const d=JSON.parse(localStorage.getItem('advten-save'));return d.run.rack[4].lv===3;})()"));
    ok('records still count',ev("progCommit(Object.assign({},run,{done:false,tot:{pts:5000,best:900,balls:9}}),false)!==null"));
    ok('the prize counter: a Twin won onto the Twin levels it (no level past 3)',ev("(()=>{run.rack[5]=Object.assign(newItem('twin'),{pw:['spark']});run.claw={prizes:[],took:{kind:'pin',t:'twin'},placed:false,done:false};clawUI=()=>{};clawMap=()=>{};clawPlace(5);const a=run.rack[5].lv===2&&run.rack[5].pw.join()==='spark';run.rack[5].lv=3;run.claw.placed=false;clawPlace(5);return a&&run.rack[5].lv===3&&!run.claw.placed;})()"));
    // rules
    ev(`var P=(c,k,v,t,lv)=>mkPin(c,k,v,{t:t||'plain',lv:lv||1,pw:[]});BOSS=null;run.cond=null;run.conds={};run.gear={};
      var sc=(F,L,ctx)=>{F.forEach(p=>p.down=true);return scoreAdv(F,L,{},Object.assign({ball:3,max:10},ctx||{}));};`);
    ok('Runner grows ×5 at level 2, ×6 at 3; Glass ×4; Anchor ×3; the Bumper pin (was Pegged) grows ×2 at every level since 4 December',ev("grow(P(0,1,2,'runner',2),2)===10&&grow(P(0,1,2,'runner',3),2)===12&&grow(P(0,1,2,'glass',2),1)===8&&grow(P(0,1,2,'anchor',2),1)===6&&grow(P(0,1,2,'peg',2),1)===4&&grow(P(0,1,2,'runner',1),2)===8"));
    ok('Kingpin: up to +60 at level 2',ev("(()=>{const L=[0,1,2,3,4,5,6].map(i=>P(i-3,0,16));return sc([P(0,2,1,'king',2)],L).notes.includes('Kingpin +60')&&sc([P(0,2,1,'king',1)],L.map(p=>P(p.c,0,16))).notes.includes('Kingpin +40');})()"));
    ok('Crown at level 2 counts as two',ev("(()=>{const r=sc([P(0,LK(),1,'crown',2),P(1,0,1)],[]);return r.strike&&r.notes.includes('Crown +2 Mult');})()"));
    ok('Encore at level 3 pays from ball 6',ev("(()=>{const a=sc([P(0,1,4,'encore',3)],[P(2,0,1)],{ball:6}).notes.some(x=>/Encore/.test(x)),b=sc([P(0,1,4,'encore',1)],[P(2,0,1)],{ball:6}).notes.some(x=>/Encore/.test(x));return a&&!b;})()"));
    ok('Waking Sleeper at level 3: up to +5 Mult (8 hit balls stood: +5)',ev("(()=>{const s=P(1,1,1,'sleeper',3);s.wk=8;const r=sc([s],[P(3,0,1)]);return !r.strike&&r.notes.includes('Sleeper +5 Mult')&&r.m===6;})()"));
    ok('fresh rack: a strike on frame 1 is TUNE.freshX Mult more, and its note ("First frame", round 5) says so; frame 2 is not; with Harvest bell it adds on top too (5 December)',ev("(()=>{const f0=TUNE.freshX;TUNE.freshX=2;const a=sc([P(0,1,1),P(1,1,1)],[],{ball:1}),b=sc([P(0,1,1),P(1,1,1)],[],{ball:2}),h=scoreAdv([P(0,1,1)].map(p=>(p.down=true,p)),[],{harvest:true},{ball:1,max:10});const ok=a.m===ADV.STRIKEX+TUNE.freshX&&a.notes.includes('First frame +'+TUNE.freshX+' Mult')&&b.m===ADV.STRIKEX&&h.m===1+TUNE.freshX&&h.notes.includes('First frame +'+TUNE.freshX+' Mult');TUNE.freshX=f0;return ok;})()"));
    ok('Crowd at level 3: +3 Mult',ev("(()=>{const L=[0,1,2].map(i=>P(i-3,0,1));L.push(P(3,1,1,'crowd',3));return sc([P(0,2,1)],L).notes.includes('Crowd +3 Mult');})()"));
    ok('Burner at level 2: ×3',ev("(()=>{g.burnt=null;return famMult([P(0,1,1,'burner',2)],{},[])===2;})()"));
    ok('Veteran, Grudge, Furnace caps +2 a level; the reworked Trophy counts 4 strikes for each × it may pay (24 at level 2)',ev("lvCap({t:'veteran',lv:3})===TUNE.vetCap+4&&lvCap({t:'trophy',lv:2})===24&&lvCap({t:'grudge',lv:1})===TUNE.grudgeCap&&lvCap({t:'furnace',lv:3})===TUNE.furnaceCap+4"));
    ok('Echo at level 3 reaches 2 spaces',ev("(()=>{const e=P(0,1,1,'echo',3),far=P(4,1,5);return famReach(e,far)&&!famReach(P(0,1,1,'echo',1),far);})()"));
    ok('Value mirror at level 2 matches a pin 1½ spaces away (level 1 does not)',ev("(()=>{const r=[];for(const lv of [2,1]){const m=P(0,1,1,'mirror',lv),a=P(3,1,16);r.push(advance([m,a],[],()=>.5,3,{gear:{}}).kept.find(p=>p.item===m.item).v);}return r[0]===32&&r[1]===2;})()"));
    ok('every pin has a level 2 and level 3 rule that differs from level 1',ev("Object.keys(PINS).filter(k=>!PINS[k].gone&&k!=='plain').every(k=>LVTXT[k]&&pinText(k,2)!==PINS[k].text(1)&&pinText(k,3)!==pinText(k,2))"),ev("Object.keys(PINS).filter(k=>!PINS[k].gone&&k!=='plain'&&!(LVTXT[k]&&pinText(k,2)!==PINS[k].text(1)&&pinText(k,3)!==pinText(k,2)))"));
    ok('no page errors (game)',errs.length===0,errs);}
  {const {ev,errs}=open('?kit=strike');
    ev(SHOP);
    ok('a build attempt: no levels; a copy over its own type reads Replace this pin',ev("!document.querySelector('#shop .lvup')")&&/^Replace this pin · \$\d+$/.test(JSON.parse(ev(`JSON.stringify(${drag(0,4,'cancel')})`)).label));
    ok('no page errors (build attempt)',errs.length===0,errs);}
  console.log(n+' checks, '+fails+' failed');process.exit(fails?1:0);
},400);
