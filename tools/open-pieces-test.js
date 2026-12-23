// What a player has opened stays open when pins are added or retired, and three bosses' cards say their own game's number (23 December). jsdom, ?progress=on.
// usage: node tools/open-pieces-test.js
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path');let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};
const PAGE=process.env.PAGE||path.join(__dirname,'../labs/first-run-guide/index.html'),page=fs.readFileSync(PAGE,'utf8'),KEY='advten-grown-advten-progress'.replace('advten-grown-advten-','advten-grown-');
const load=(html,store)=>new Promise(res=>{const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>errs.push(String(e.message)));const d=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/first-run-guide/?mute=1&fr=off&progress=on',beforeParse(w){if(store)w.localStorage.setItem(KEY,JSON.stringify(store));}});
  setTimeout(()=>res({ev:s=>d.window.eval(s),errs,store:()=>JSON.parse(d.window.localStorage.getItem(KEY)||'null')}),400);});
const st=n=>({v:1,met:{},beat:Object.fromEntries(['quota','fine','side','pick','early','cold'].slice(0,n).map(k=>[k,1])),lv:{},wins:0,runs:3,tot:{pts:900,pins:200,strikes:3,cash:40},open:0,rec:{game:5,ball:60,run:300},all:false,ps:{},styles:['house']});
(async()=>{
  // batches as they stood before this change, from the store's point of view: a player from before PROG.had
  for(const n of [1,3,6]){const a=await load(page,st(n)),was=JSON.parse(a.ev(`JSON.stringify(OPEN0.concat(...OPENWAS.pin.slice(0,${n}).map(x=>x)).concat(...OPENWAS.gear.slice(0,${n})).join(' ').split(' '))`)),now=JSON.parse(a.ev(`JSON.stringify(gate().pin.concat(gate().gear))`));
    ok(was.every(k=>now.includes(k)),`${n} beaten, an old store: everything it had is still open (${was.length})`);ok(!!a.store().had&&!a.errs.length,`${n} beaten: kept in the store`);
    // the same store on a page with four more cheap pins, which push others into later batches
    const more=page.replace('// powers go in a pin’s three slots','').replace("const PINS={","const PINS={"+['zz1','zz2','zz3','zz4'].map(k=>`${k}:{fam:1,tier:'c',name:'${k} pin',cost:1,text:()=>'x'}`).join(',')+",");
    const b=await load(more,a.store()),aft=JSON.parse(b.ev(`JSON.stringify(gate().pin.concat(gate().gear))`)),plan=JSON.parse(b.ev(`JSON.stringify([].concat(...openPlan().pin.slice(0,${n})))`));
    ok(now.every(k=>aft.includes(k)),`${n} beaten, four pins added: nothing closed (${now.filter(k=>!plan.includes(k)&&b.ev(`!!PINS['${k}']&&!OPEN0.includes('${k}')`)).length} pins would have)`);ok(aft.includes('zz1'),'  and a new pin in an open batch is open');}
  const f=await load(page,null);ok(f.store()===null,'a new player: nothing is written before anything is opened');
  const g=await load(page,st(2));ok(!g.ev("gate().pin.includes('furnace')")&&!g.ev("openPlan().pin.flat().includes('furnace')"),'Furnace is never offered');ok(g.ev("run.rack[0]=Object.assign(newItem('furnace'),{xp:2});startV(run.rack[0])")===5,'a run that owns a Furnace keeps it');
  g.ev("run.game=5;run.bosses=['quota','fine','side','pick','early','bare'];BOSS=BOSSES.fine;window.__a=openNow(2);progMark('beat','fine2');openKeep();");ok(g.store().had.pin.length>g.ev('__a.pin.length')-10,'a boss beaten adds its batch to the store');
  g.ev("$('unlockGrid')&&unlockOpen()");ok(!g.errs.length&&/of/.test(g.ev("$('unlockN').textContent")),'the unlocks page opens: '+g.ev("$('unlockN').textContent"));
  for(const [k,want] of [['ceil',[16,16,16,32,64,96]],['cold',[2,2,2,2,3,4]],['single',['No bonuses','No bonuses','No bonuses','No bonuses','half','three quarters']]])want.forEach((w,l)=>{g.ev(`run.game=0;run.bosses=['quota','fine','side','pick','early','bare'];run.bosses[${l}]='${k}';`);const t=g.ev(`bossRule('${k}')`);if(!new RegExp('(^|\\D)'.replace('\\D','[^0-9]')+w+'([^0-9]|$)').test(t))ok(false,`${k} at level ${l+1}: ${t}`);else if(l===5||l===0)ok(true,`${k} read in game 1, boss of level ${l+1}: ${t.replace(/<[^>]+>/g,'')}`);});
  g.ev("newRun(6);run.rack[0]=Object.assign(newItem('holdover'),{hld:32});run.game=1;g.mode='over';rollOffers();showShop();saveRun('shop');loadRun();");ok(g.ev('run.rack[0].hld')===32,'Holdover keeps what it owes the next game through a reload in the shop');
  console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})();
