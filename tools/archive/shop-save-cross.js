var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Saves across the counter port (review, 8 December; docs/design/shop-final/REVIEW-port.md): a run saved by the game as it was before the
// counter (git show <base>:labs/advancing-ten-pin/index.html, default main) opens in the counter, and back. Under jsdom.
// Places: the shop (fixture: pins, powers, balls, gear on offer; a pin and a power bought, a ball hooked, three pieces of gear owned, a reroll
// paid), the shop after a boss with a level-2 and a level-3 pin, mid-game (ball 3 of the next game), a build attempt (?kit=strike, advten-kit-save)
// in its shop. advten-progress and advten-tips are carried with the save. Checks the run (cash, rerolls, moves, rack with levels and powers,
// hook, gear, offers and which are bought), that the shop or lane reopens where it was, that the counter draws what the run holds, and no errors.
// usage: node tools/shop-save-cross.js [base-ref]
const {execSync}=require('child_process'),fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const FIXTURE=require('./counter-fixture.js');
const ROOT=path.join(__dirname,'..'),REL='labs/advancing-ten-pin/index.html',BASE=process.argv[2]||'main';
const OLD=execSync(`git show ${BASE}:${REL}`,{cwd:ROOT,maxBuffer:64<<20}).toString(),NEW=fs.readFileSync(path.join(ROOT,REL),'utf8');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function open(html,qs,store){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{const m=String(e.message||e);if(!/Not implemented/.test(m))errs.push(m.slice(0,300));});
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});
  const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.errs=errs;ev.close=()=>dom.window.close();return ev;}
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,700):''));if(!c)fails++;};
const STORE=`(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^advten-/.test(k))o[k]=localStorage.getItem(k);}return o;})()`;
const SNAP=`{game:run.game,cash:run.cash,rerolls:run.rerolls,moves:run.moves||0,bought:!!run.bought,hook:run.hook||null,ball:run.ball,gear:Object.keys(run.gear).filter(k=>run.gear[k]).sort(),
  rack:run.rack.map(it=>it.t+(it.lv>1?'L'+it.lv:'')+(it.pw.length?'['+it.pw.join(',')+']':'')),offers:(run.offers||[]).map(o=>o.kind+':'+o.t+(o.bought?'*':'')),ballStock:run.ballStock,
  shop:!document.getElementById('shop').hidden,frame:g.frame,mode:g.mode,stage:document.body.dataset.stage,ps:Object.keys(PROG.ps||{}).length,seen:run.seen.length}`;
const PLAY=`(function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}})`;
// on the old page, through its own flow
const OLDBUYS=`(()=>{run.cash=60;pending=run.pinOffers[1];shopTap(2);if(REPL===2){REPLOK=true;shopTap(2);}pending=run.powOffers[0];FITAT=null;shopTap(3);
  run.gear={brake:true,seed:true};buy(run.ballOffers[0]);buy(run.gearOffer);$('shopReroll').click();pwMove(5,0);shopTap(6);showShop();return run.cash;})()`;
const COUNTERDRAWN=`{pins:document.querySelectorAll('#shop .pc[data-k="pin"]').length,pows:document.querySelectorAll('#shop .pc[data-k="pow"]').length,balls:document.querySelectorAll('#shop .pc[data-k="ball"]').length,
  gear:document.querySelectorAll('#shop .pc[data-k="gear"]').length,rack:document.querySelectorAll('#shop .pc[data-k="rack"]').length,ownBall:!!document.querySelector('#shop .own[data-own="ball"]'),
  ownGear:[...document.querySelectorAll('#shop .own[data-own^="gear:"]')].map(e=>e.dataset.own.slice(5)).sort(),more:(document.querySelector('#shop .gmore')||{}).textContent||'',
  cash:document.getElementById('shopCash').textContent,reroll:document.getElementById('shopReroll').textContent.replace(/\\s+/g,' ').trim(),undo:document.getElementById('shopUndo').disabled,
  bought:{pins:run.pinOffers.filter(o=>o.bought).length,pows:run.powOffers.filter(o=>o.bought).length,balls:run.ballOffers.filter(o=>o.bought).length}}`;
async function cross(name,from,to,qs,setup){
  const A=open(from,qs);await wait(300);A(FIXTURE);if(setup)A(setup);await wait(50);const a=A.J(SNAP),store=A.J(STORE),aerr=A.errs.slice();A.close();
  // the control: the same save opened by the page that made it (a reload there is what the player had before the port)
  const Z=open(from,qs,store);await wait(400);const z=Z.J(SNAP),zerr=Z.errs.slice();Z.close();
  const B=open(to,qs,store);await wait(400);const b=B.J(SNAP);const drawn=to===NEW&&b.shop?B.J(COUNTERDRAWN):null;
  const bad=Object.keys(z).filter(k=>JSON.stringify(z[k])!==JSON.stringify(b[k]));
  ok(name+': the run comes back as a reload on the page that saved it does',!bad.length,bad.map(k=>k+': '+JSON.stringify(z[k])+' -> '+JSON.stringify(b[k])));
  const lost=Object.keys(a).filter(k=>k!=='stage'&&JSON.stringify(a[k])!==JSON.stringify(z[k]));if(lost.length)console.log('     (note: a reload on the saving page itself changes: '+lost.map(k=>k+': '+JSON.stringify(a[k])+' -> '+JSON.stringify(z[k])).join('; ')+')');
  ok('   no page errors',!aerr.length&&!zerr.length&&!B.errs.length,{a:aerr,z:zerr,b:B.errs});
  return{a,b,B,drawn,store};}
(async()=>{
  // 1. the old shop, things bought, saved; opened in the counter
  {const r=await cross('main shop (pin placed, power fitted, ball hooked, gear bought, a reroll, a move) -> counter',OLD,NEW,'?look=rec',OLDBUYS);
    const d=r.drawn,a=r.a;
    ok('   the counter opens on it: the shop is open, 10 rack pins, the unbought pieces on the counter',r.b.shop&&d&&d.rack===10&&d.pins===a.offers.filter(o=>/^pin:[^*]+$/.test(o)).length&&d.pows===a.offers.filter(o=>/^pow:[^*]+$/.test(o)).length&&d.balls===a.offers.filter(o=>/^ball:[^*]+$/.test(o)).length,{d,offers:a.offers});
    ok('   your ball in its corner, your gear on the shelf (all three)',d&&d.ownBall&&JSON.stringify(d.ownGear)===JSON.stringify(a.gear),{d,gear:a.gear});
    ok('   cash, the next reroll\'s price ($3 after one), Undo off after a reload',d&&d.cash==='$'+a.cash&&/\$3 next \$4/.test(d.reroll)&&d.undo,d);
    // and on: a buy in the counter, save, back to main
    r.B(`shopFitPow(run.powOffers.findIndex(o=>!o.bought),0)`);const b2=r.B.J(SNAP),st2=r.B.J(STORE);r.B.close();
    const C=open(OLD,'?look=rec',st2);await wait(400);const c=C.J(SNAP);const bad=Object.keys(b2).filter(k=>k!=='stage'&&JSON.stringify(b2[k])!==JSON.stringify(c[k]));
    ok('counter shop (one more power fitted) -> main: the run comes back the same in the old shop',!bad.length&&c.shop,bad.map(k=>k+': '+JSON.stringify(b2[k])+' -> '+JSON.stringify(c[k])));ok('   no page errors',!C.errs.length,C.errs);C.close();}
  // 2. after a boss, levels on the rack, lots of gear
  {const r=await cross('main shop with L2/L3 pins, 9 gear, three-band pins -> counter',OLD,NEW,'?look=rec',
      `run.rack[1].lv=3;run.rack[8].lv=2;run.rack[4].pw=['quick','head','spark'];run.rack[0].pw=['spark','rent','bomb'];for(const k of ['brake','seed','net','livewood','rush','wedges','frontline','home','called'])if(GEAR[k])run.gear[k]=true;run.hook='plastic';run.ball='plastic';applyKit();showShop();`);
    const d=r.drawn;ok('   the counter shows the gear shelf with a +N for what does not fit',d&&d.ownGear.length>0&&d.ownGear.length<r.a.gear.length&&/^\+\d+$/.test(d.more)&&+d.more.slice(1)+d.ownGear.length===r.a.gear.length,d);r.B.close();}
  // 3. mid-game
  {const r=await cross('main mid-game (ball 3 of game 5) -> counter',OLD,NEW,'?look=rec',`run.bought=true;skipAsk=true;$('shopNext').click();${PLAY}(2);`);
    ok('   reopens on the lane, not in the shop',!r.b.shop&&r.b.mode==='aim',r.b);r.B.close();}
  // 4. a build attempt in its shop
  {const r=await cross('main build attempt (?kit=strike) in its shop -> counter',OLD,NEW,'?kit=strike',OLDBUYS);
    ok('   saved under advten-kit-save, not advten-save',!!r.store['advten-kit-save']&&!r.store['advten-save'],Object.keys(r.store));
    ok('   the counter opens on it',r.b.shop&&r.drawn&&r.drawn.rack===10,r.drawn);r.B.close();}
  // 5. the old page's progress (a first-time player at the starter shop) keeps its gating in the counter
  {const A=open(OLD,'?progress=on');await wait(300);A(`(()=>{const b=document.querySelector('#lenOpts button[data-n="4"]');if(b&&!document.getElementById('lenSheet').hidden)b.click();
      g.frames.forEach(f=>{f.balls=[];f.marks=[];});[14,9,22,31,18,26,30,30,30,30].forEach((v,i)=>g.frames[i].balls=[v]);g.frame=9;g.left=2;g.mode='over';g.endWait=0;endGame();document.getElementById('winNext').click();})()`);
    const a=A.J(SNAP),store=A.J(STORE);A.close();const B=open(NEW,'?progress=on',store);await wait(400);const b=B.J(SNAP);
    const bad=Object.keys(a).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]));ok('main starter shop (progress on, first run) -> counter: same run',!bad.length&&b.shop,bad.map(k=>k+': '+JSON.stringify(a[k])+' -> '+JSON.stringify(b[k])));
    const u=B.J(`{rail:!!document.querySelector('#shop .rail'),cas:!!document.querySelector('#shop .case'),shelf:!!document.querySelector('#shop .gshelf'),reroll:!document.getElementById('shopReroll').hidden,prog:localStorage.getItem('advten-progress')===${JSON.stringify(store['advten-progress']||null)}}`);
    ok('   no ball rack, gear case, gear shelf or Reroll; progress untouched by opening',!u.rail&&!u.cas&&!u.shelf&&!u.reroll&&u.prog,u);ok('   no page errors',!B.errs.length,B.errs);B.close();}
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);
})();
