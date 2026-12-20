var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Shop rules, old shop against the counter (review of the port, 8 December; docs/design/shop-final/REVIEW-port.md).
// Opens two pages under jsdom: the game as it was before the counter (git show <base>:labs/advancing-ten-pin/index.html, default main) and the
// game as it is in the work tree. Both get tools/counter-fixture.js, then the same seed (run.rs) and the same shop action: on the old page
// through its tap flow (pending + shopTap + REPLOK, pwMove, pwSell, buy, shopSwap, the Reroll button), on the counter through its verbs
// (shopPlacePin and the rest). The run (minus offers) and the per-piece counts (PROG.ps) are then compared key by key.
// Also: Undo on the counter puts the run back as it was before the action; the starter shop for a first-time player (?progress=on).
// usage: node tools/shop-rules-equiv.js [base-ref]
const {execSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const {JSDOM,VirtualConsole}=require('jsdom');
const FIXTURE=require('./counter-fixture.js');
const ROOT=path.join(__dirname,'..'),REL='labs/advancing-ten-pin/index.html';
// The base is main just before the counter merge (07d7be1's first parent), the last game with the tap shop. A shallow clone needs
// `git fetch --depth=50 origin main` to have it.
const BASE=process.argv[2]||'8d975b83563d90e92c90c40acc13ba62c5cb53d9';
const OLD=execSync(`git show ${BASE}:${REL}`,{cwd:ROOT,maxBuffer:64<<20}).toString(),NEW=fs.readFileSync(path.join(ROOT,REL),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function open(html,qs){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{const m=String(e.message||e);if(!/Not implemented/.test(m))errs.push(m.slice(0,300));});
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'+(qs||'')});
  const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.errs=errs;ev.close=()=>dom.window.close();return ev;}
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,600):''));if(!c)fails++;};
const STATE=`(()=>{const r=Object.assign({},run);delete r.offers;return{run:r,ps:PROG.ps||{}};})()`;
// Offer names and rule text are display copy (rewritten since, e.g. the 9 December tour lines), so the compare leaves them out.
const NORM=x=>{x=JSON.parse(JSON.stringify(x));const r=x&&x.run;if(r)for(const k of Object.keys(r))if(Array.isArray(r[k])&&/Offers$/.test(k))r[k].forEach(o=>{if(o&&typeof o==='object'){delete o.text;delete o.name;}});return x;};
function diff(a,b,p,out){out=out||[];p=p||'';
  if(JSON.stringify(a)===JSON.stringify(b))return out;
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],p+'.'+k,out);return out;}
  out.push(p+': '+JSON.stringify(a)+' vs '+JSON.stringify(b));return out;}
// a scenario: set (page code run on both after the fixture), then old (old page) and nu (counter page) do the same thing
const SC=[
  {name:'place a pin on a bare plain pin (Place)',old:`pending=run.pinOffers[1];shopTap(2);if(REPL===2){REPLOK=true;shopTap(2);}`,nu:`shopPlacePin(1,2)`},
  {name:'replace a pin with powers (keeps them)',old:`pending=run.pinOffers[1];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}`,nu:`shopPlacePin(1,4)`},
  {name:'replace an L2 pin (the level goes)',old:`pending=run.pinOffers[2];shopTap(1);if(REPL===1){REPLOK=true;shopTap(1);}`,nu:`shopPlacePin(2,1)`},
  {name:'level up a copy (Runner L1 -> L2)',old:`pending=run.pinOffers[0];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}`,nu:`shopPlacePin(0,4)`},
  {name:'level up L2 -> L3',set:`run.rack[4].lv=2`,old:`pending=run.pinOffers[0];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}`,nu:`shopPlacePin(0,4)`},
  {name:'a copy on a pin at L3: refused, nothing changes',set:`run.rack[4].lv=3`,old:`pending=run.pinOffers[0];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}pending=null;`,nu:`shopPlacePin(0,4)`,want:'top'},
  {name:'a copy on a different spot (Replace, no level up)',old:`pending=run.pinOffers[0];shopTap(3);if(REPL===3){REPLOK=true;shopTap(3);}`,nu:`shopPlacePin(0,3)`},
  {name:'a pin with too little cash: refused',set:`run.cash=2`,old:`/* the old shop greys the offer: it can't be picked */`,nu:`shopPlacePin(1,2)`,want:'cash'},
  {name:'fit a power',old:`pending=run.powOffers[0];FITAT=null;shopTap(2);`,nu:`shopFitPow(0,2)`},
  {name:'fit a third power (pin with two)',old:`pending=run.powOffers[1];FITAT=null;shopTap(4);`,nu:`shopFitPow(1,4)`},
  {name:'fit on a full pin: refused',set:`run.rack[4].pw.push('spark')`,old:`pending=run.powOffers[0];FITAT=null;shopTap(4);pending=null;FULL=null;`,nu:`shopFitPow(0,4)`,want:'full'},
  {name:'move a power (first move $1)',old:`pwMove(5,0);shopTap(2);`,nu:`shopMovePow(5,0,2)`},
  {name:'move a power twice (second move $2)',old:`pwMove(5,0);shopTap(2);pwMove(2,0);shopTap(3);`,nu:`shopMovePow(5,0,2);shopMovePow(2,0,3)`},
  {name:'move onto a full pin: refused',set:`run.rack[4].pw.push('spark')`,old:`pwMove(5,0);shopTap(4);pending=null;FULL=null;`,nu:`shopMovePow(5,0,4)`,want:'full'},
  {name:'sell a power (half back, rounded up)',old:`pwSell(4,1);`,nu:`shopSellPow(4,1)`},
  {name:'sell with a Furnace on the rack (Furnace xp)',set:`run.rack[7]=Object.assign(newItem('furnace'),{pw:[]})`,old:`pwSell(0,0);`,nu:`shopSellPow(0,0)`},
  {name:'buy a ball (empty hook)',old:`buy(run.ballOffers[0]);`,nu:`shopBuyBall(0)`},
  {name:'buy a ball over a hooked one (half back)',set:`run.hook='plastic';run.ball='plastic'`,old:`buy(run.ballOffers[1]);`,nu:`shopBuyBall(1)`},
  {name:'buy gear',old:`buy(run.gearOffer);`,nu:`shopBuyGear()`},
  {name:'gear pair: Live wood over Dead wood',set:`run.gear={deadwood:true,net:true};run.gearOffer={kind:'gear',t:'livewood',name:GEAR.livewood.name,text:GEAR.livewood.text,cost:GEAR.livewood.cost,bought:false};composeOffers()`,old:`buy(run.gearOffer);`,nu:`shopBuyGear()`},
  {name:'gear pair: Dead wood over Live wood',set:`run.gear={livewood:true};run.gearOffer={kind:'gear',t:'deadwood',name:GEAR.deadwood.name,text:GEAR.deadwood.text,cost:GEAR.deadwood.cost,bought:false};composeOffers()`,old:`buy(run.gearOffer);`,nu:`shopBuyGear()`},
  {name:'gear pair: Deep net over Catch net',set:`run.gear={net:true,brake:true};run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers()`,old:`buy(run.gearOffer);`,nu:`shopBuyGear()`},
  {name:'gear too dear: refused',set:`run.cash=1`,old:``,nu:`shopBuyGear()`,want:'cash'},
  {name:'swap two rack pins',old:`shopSwap(1,8);`,nu:`shopSwap(1,8)`},
  {name:'reroll once ($2)',old:`$('shopReroll').click();`,nu:`shopReroll()`},
  {name:'reroll three times ($2, $3, $4)',old:`$('shopReroll').click();$('shopReroll').click();$('shopReroll').click();`,nu:`shopReroll();shopReroll();shopReroll()`},
  {name:'reroll with a bought ball and gear (they stay)',old:`buy(run.ballOffers[0]);buy(run.gearOffer);$('shopReroll').click();`,nu:`shopBuyBall(0);shopBuyGear();shopReroll()`},
  {name:'reroll too dear: refused',set:`run.cash=1`,old:`$('shopReroll').click();`,nu:`shopReroll()`,want:'cash'},
  {name:'a mixed shop: pin, power, move, sell, ball, gear, swap, reroll',old:`pending=run.pinOffers[1];shopTap(2);if(REPL===2){REPLOK=true;shopTap(2);}pending=run.powOffers[0];FITAT=null;shopTap(3);pwMove(5,0);shopTap(6);pwSell(0,0);buy(run.ballOffers[1]);buy(run.gearOffer);shopSwap(2,9);$('shopReroll').click();`,
    nu:`shopPlacePin(1,2);shopFitPow(0,3);shopMovePow(5,0,6);shopSellPow(0,0);shopBuyBall(1);shopBuyGear();shopSwap(2,9);shopReroll()`,set:`run.cash=60`},
  // a build attempt (?kit=) has no levels: a copy on its own type is a Replace
  {name:'build attempt (?kit=strike): a copy on its own type replaces it',qs:'?kit=strike',old:`pending=run.pinOffers[0];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}`,nu:`shopPlacePin(0,4)`},
  // the walkthrough had no levels in the tap shop; since 8 December it has them, so it levels up as in the scenarios above (level-up-test)
  {name:'build attempt: a copy at L3 replaces it too (no Top level)',qs:'?kit=strike',set:`run.rack[4].lv=3`,old:`pending=run.pinOffers[0];shopTap(4);if(REPL===4){REPLOK=true;shopTap(4);}`,nu:`shopPlacePin(0,4)`},
  // the next shop: the same game won on both, the stock rolled from the same seed (gear stays within a level; the ball shelf restocks after a boss)
  {name:'next shop within the level: unbought gear stays, the ball shelf stays',next:true,set:`run.game=3`},
  {name:'next shop after the boss game: gear and ball shelf restocked',next:true,set:`run.game=5`},
  {name:'next shop after buying a ball: its slot refilled',next:true,set:`run.game=3`,old:`buy(run.ballOffers[0]);`,nu:`shopBuyBall(0)`},
];
const NEXT=`(()=>{const L=document.getElementById('lenSheet');run.bought=true;skipAsk=true;document.getElementById('shopNext').click();
  g.frames.forEach(f=>{f.balls=[];f.marks=[];});[14,9,22,31,18,26,30,30,30,30].forEach((v,i)=>g.frames[i].balls=[v]);g.frame=9;g.left=2;g.mode='over';g.endWait=0;run.rs=4242;endGame();return run.game;})()`;
let PUT;
(async()=>{
  // the two pages roll their own runs (bosses, looks, offers): the counter page takes the old page's run and counts as they stand after the fixture
  PUT=st=>`(()=>{const X=${JSON.stringify(st)};for(const k of Object.keys(run))delete run[k];Object.assign(run,X.run);PROG.ps=X.ps;composeOffers();applyKit();swapBtn();topBar();showShop();})()`;
  for(const sc of SC){const P={};let base=null;
    for(const [k,html] of [['old',OLD],['nu',NEW]]){const s=open(html,sc.qs||'?look=rec');await wait(250);s(FIXTURE);
      if(k==='old'){if(sc.set)s(sc.set+';composeOffers();showShop();');base=s.J(STATE);}else s(PUT(base));
      s('run.rs=12345;');const before=s.J(STATE);
      let why=null;if(k==='nu'){if(sc.nu)why=s.J(`(()=>{let w=null;for(const f of [${(sc.nu||'').split(';').filter(Boolean).map(x=>'()=>'+x).join(',')}]){w=f();if(w)break;}return w;})()`);}else if(sc.old)s(sc.old);
      if(sc.next)s(NEXT);
      P[k]={before,after:s.J(STATE),why,errs:s.errs.slice()};
      if(k==='nu'&&!sc.next&&sc.nu){P.undoWhy=s.J('shopUndo()');P.undo=s.J(STATE);}
      s.close();}
    const d=diff(NORM(P.old.after),NORM(P.nu.after));
    ok(sc.name+': same run and counts on both'+(sc.want?' (refused: '+P.nu.why+')':''),!d.length&&(!sc.want||P.nu.why===sc.want)&&(sc.want||!P.nu.why),{d:d.slice(0,8),why:P.nu.why});
    if(sc.want)ok('   refused: nothing changed on either page',!diff(P.old.before,P.old.after).length&&!diff(P.nu.before,P.nu.after).length,{o:diff(P.old.before,P.old.after).slice(0,4),n:diff(P.nu.before,P.nu.after).slice(0,4)});
    else if(!sc.next)ok('   something did change',diff(P.nu.before,P.nu.after).length>0);
    if(P.undo&&!sc.want){const rr=/shopReroll\(\)$/.test(sc.nu);
      if(rr)ok('   a Reroll can\'t be undone (Undo has nothing; the run stays as rerolled)',P.undoWhy==='none'&&!diff(P.nu.after,P.undo).length,{why:P.undoWhy});
      else{const u=diff(P.nu.before,P.undo).filter(x=>!/^\.run\.rs:/.test(x));ok('   Undo on the counter puts the run and counts back (the last action)',sc.nu.split(';').filter(Boolean).length>1||!u.length,u.slice(0,6));}}
    ok('   no page errors',!P.old.errs.length&&!P.nu.errs.length,{o:P.old.errs,n:P.nu.errs});}
  // the starter shop: a first-time player (progress on, nothing opened): no balls, no gear, no Reroll; the same pins and powers pool on both
  {const R={};for(const [k,html] of [['old',OLD],['nu',NEW]]){const s=open(html,'?progress=on');await wait(250);
      const L=s.J(`(()=>{const b=document.querySelector('#lenOpts button[data-n="4"]');if(b&&!document.getElementById('lenSheet').hidden)b.click();return 1;})()`);
      s(`run.rs=777;g.frames.forEach(f=>{f.balls=[];f.marks=[];});[14,9,22,31,18,26,30,30,30,30].forEach((v,i)=>g.frames[i].balls=[v]);g.frame=9;g.left=2;g.mode='over';g.endWait=0;endGame();document.getElementById('winNext').click();`);
      R[k]=s.J(`{balls:run.ballOffers.length,gear:!!run.gearOffer,pins:run.pinOffers.map(o=>o.t),pows:run.powOffers.map(o=>o.t),reroll:!document.getElementById('shopReroll').hidden,shop:!document.getElementById('shop').hidden,
        ui:${k==='nu'?`{ballRack:!!document.querySelector('#shop .rail'),gearCase:!!document.querySelector('#shop .case'),gearShelf:!!document.querySelector('#shop .gshelf')}`:`{ballTray:!document.getElementById('shopBallTray').hidden,gearTray:!document.getElementById('shopGearTray').hidden}`}}`);
      R[k].errs=s.errs.slice();s.close();}
    ok('starter shop: same stock on both (no balls, no gear)',JSON.stringify([R.old.balls,R.old.gear,R.old.pins,R.old.pows])===JSON.stringify([R.nu.balls,R.nu.gear,R.nu.pins,R.nu.pows])&&R.nu.balls===0&&!R.nu.gear,R);
    ok('   Reroll hidden on both',!R.old.reroll&&!R.nu.reroll,R);
    ok('   the counter leaves out the ball rack, the gear case and the gear shelf (old: trays hidden)',!R.nu.ui.ballRack&&!R.nu.ui.gearCase&&!R.nu.ui.gearShelf&&!R.old.ui.ballTray&&!R.old.ui.gearTray,R);
    ok('   no page errors',!R.old.errs.length&&!R.nu.errs.length,R);}
  // Next game: "Leave with nothing?" first when nothing was bought and something is affordable, on both
  {const R={};let base=null;for(const [k,html] of [['old',OLD],['nu',NEW]]){const s=open(html,'?look=rec');await wait(250);s(FIXTURE);if(k==='old')base=s.J(STATE);else s(PUT(base));s(`document.getElementById('shopNext').click()`);
      R[k]=s.J(`{t:document.getElementById('shopNext').textContent,open:!document.getElementById('shop').hidden,game:run.game}`);s(`document.getElementById('shopNext').click()`);R[k].after=s.J(`{open:!document.getElementById('shop').hidden,game:run.game,seen:run.offerNote.slice(-40)}`);s.close();}
    ok('Next with nothing bought: asks "Leave with nothing?" on both, then plays the next game',R.old.t===R.nu.t&&/Leave with nothing/.test(R.nu.t)&&R.nu.open&&!R.nu.after.open&&R.nu.after.game===R.old.after.game&&R.old.after.seen===R.nu.after.seen,R);}
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);
})();
