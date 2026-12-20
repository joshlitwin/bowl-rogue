var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The shop and walkthrough fixes after the 5 December playtests (docs/design/shop-fixes-dec5.md), carried over to the Pro shop counter (8 December,
// docs/design/shop-final/PORT.md): the confirms they added are gone (a drop buys, Undo takes it back), so what they guarded is checked as the counter
// does it. Nothing is paid before the drop, and the readout says first what the drop does: Place or Replace with the price, "Replace L2" for a levelled
// pin, Level up in gold for a copy of yours, Top level for a copy of a level-3 pin; a drop anywhere else buys nothing; Undo puts a wrong buy back;
// a power dragged from a pin's card names itself in the readout and its price (Move $1, then $2); a tapped ring on the card sells it for half; Reroll sits beside Next game with
// its price and the next and keeps the ball shelf full; the win card counts up from the target and the winning ball's score card shows before WON;
// in the walkthrough the second-copy line shows in the first shop too, right after the drop.
// Under jsdom with @napi-rs/canvas and synthetic pointer events (tools/counter-lib.js): logic and markup, not the look or real touch
// (the counter in Chrome: tools/counter-drag.js and the feel harness). usage: node tools/shop-fixes-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const {DRIVE,FIXTURE}=require('../counter-lib.js');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
// the shop before game 5 with the shop harness's rack (tools/counter-fixture.js): headpin plain with Spark, 2 pin Twin L2, 5 pin Runner with Quick growth and Head start,
// 6 pin plain with Rent, 9 pin Target; pins Runner, Huddle, Burner; powers Lantern, Bomb, Slow; $25
(async()=>{
  {const s=open('?tips=off&len=4&sf=1');await wait(300);s(FIXTURE);s(DRIVE);const R=(...a)=>s.J(`cdrag(${a.map(x=>JSON.stringify(x)).join(',')})`);
    // 1. Replace: the readout first, nothing paid while the piece is held; a drop elsewhere buys nothing
    let r=R('pin',1,['spot',4],'none');
    ok('a new pin over a pin with powers: "Replace this pin · $4" in the readout, nothing paid while it is held',r.label==='Replace this pin · $4'&&s.J("run.cash===25&&run.rack[4].t==='runner'"),r);
    ok('   the new pin stands ghosted in the spot with the powers it would keep; the old one steps aside',s.J("(()=>{const g=__sf.ghost();return !!g&&g.src===counterPin('huddle',['quick','head']);})()"));
    s("document.body.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:7}))");await wait(300);
    ok('   cancelled: nothing paid, nothing placed, the Runner back',s.J("run.cash===25&&run.rack[4].t==='runner'&&run.rack[4].pw.join()==='quick,head'&&!__sf.ghost()"));
    r=R('pin',1,['spot',5],'cancel');ok('a plain pin carrying Rent: "Replace this pin", not Buy',r.label==='Replace this pin · $4',r);await wait(300);
    r=R('pin',1,['spot',3],'cancel');ok('a bare plain pin: "Buy · $4"',r.label==='Buy · $4',r);await wait(300);
    r=R('pin',1,null);ok('let go over nothing: nothing bought (the top bar said "Drop it on a pin")',s.J("run.cash===25&&!run.pinOffers[1].bought")&&r.label==='Drop it on a pin',r);await wait(300);
    R('pin',1,['spot',4]);ok('dropped on the Runner: paid once, the Huddle stands there with the Runner\'s powers',s.J("run.cash===21&&run.rack[4].t==='huddle'&&run.rack[4].pw.join()==='quick,head'"),s.J("[run.cash,run.rack[4].t,run.rack[4].pw]"));
    await wait(300);s("$('shopUndo').click()");ok('   Undo: the Runner is back, and the $4',s.J("run.cash===25&&run.rack[4].t==='runner'&&run.rack[4].pw.join()==='quick,head'&&!run.pinOffers[1].bought"));
    // the level-lost warning
    r=R('pin',1,['spot',1],'cancel');ok('r3: replacing a levelled pin warns in the readout that the level goes: "Replace L2 pin · $4"',r.label==='Replace L2 pin · $4',r);await wait(300);
    // level up from your own pin
    r=R('pin',0,['spot',4],'cancel');ok('r3: the shop\'s copy of your Runner over the Runner: "Level up · $6" in gold; nothing paid',r.label==='Level up · $6'&&/gold/.test(r.cls)&&s.J("run.cash===25&&(run.rack[4].lv||1)===1"),r);await wait(300);
    ok('   the faint ring under the Runner is gold while the copy is held; the others plain',r.hold&&r.hold.lv.join()==='4'&&!r.hold.top.length,r.hold);
    R('pin',0,['spot',4]);ok('   dropped: L2, $6 paid, the copy sold',s.J("run.rack[4].lv===2&&run.cash===19&&run.pinOffers[0].bought"),s.J("[run.rack[4].lv,run.cash]"));await wait(300);
    s("$('shopUndo').click()");
    ok('round 5: the shop pin\'s card says it levels yours, in Josh’s words (9 December): "Drop it on your Runner to level it up, or use it as a new pin."',s.J("ctap('pin',0)&&/Drop it on your Runner to level it up, or use it as a new pin\\./.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    ok('   (not on a pin you don\'t own)',s.J("ctap('pin',1)&&!/level up your/.test($('shopInfo').textContent)"));
    ok('   the arrow marks the shop pin and your pin it levels',s.J("!!document.querySelector('#shop .lvup[data-arw=\"0\"]')&&!!document.querySelector('#shop .lvmk[data-mk=\"4\"]')"));
    s("$('shopInfo').querySelector('.x').click();run.rack[4].lv=3;showShop()");r=R('pin',0,['spot',4],'cancel');
    ok('a copy of a pin already at level 3: "Already top level", no ring under it, no arrows; the drop does nothing',r.label==='Already top level'&&r.hold.top.join()==='4'&&!s.J("!!document.querySelector('#shop .lvup')"),r);await wait(300);
    R('pin',0,['spot',4]);ok('   (nothing paid, still L3)',s.J("run.rack[4].lv===3&&run.cash===25&&!run.pinOffers[0].bought"));await wait(300);
    // 2. Move and Sell say what they act on
    s("run.rack[4].lv=1;showShop();ctap('rack',4)");
    ok('a pin with powers: its card holds them as rings, each named for a screen reader',s.J("[...$('shopInfo').querySelectorAll('.pc[data-k=\"ring\"]')].map(e=>e.getAttribute('aria-label').split(':')[0]).join()==='Quick growth,Head start'"));
    r=R('ring',0,null,'none');ok('   a ring in hand names itself in the readout',r.label==='Quick growth',r);s("document.body.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:7}))");await wait(300);
    ok('   cancelled, the card comes back',s.J("!$('shopInfo').hidden&&COUNTER.card().k==='rack'"));
    r=R('ring',0,['spot',2]);ok('Move: "Move power · $1", the ring on the 3 pin',r.label==='Move power · $1'&&s.J("run.rack[2].pw.join()==='quick'&&run.cash===24"),r);await wait(300);
    s("ctap('rack',4)");r=R('ring',0,['spot',3],'cancel');ok('   the next move\'s rising price shows: "Move power · $2"',r.label==='Move power · $2',r);await wait(300);
    {const t=s.J("csell(4,0)");ok('Sell on the card (tap the ring, then Sell): "Sell +$3" for Head start, sold once',t==='Sell +$3'&&s.J("pwOf(run.rack[4]).length===0&&run.cash===27"),t);}await wait(300);
    s("ctap('rack',1)");ok('a pin with no powers: no rings on its card',s.J("!$('shopInfo').querySelector('.pc[data-k=\"ring\"]')"));
    // 3. Reroll: beside Next game, its price on it
    ok('Reroll sits in the bottom row beside Next game, with its price and the next',s.J("$('shopReroll').parentNode===$('shopNext').parentNode&&/Reroll\\s*\\$2\\s*next \\$3/.test($('shopReroll').textContent)"),s.J("$('shopReroll').textContent"));
    s("$('shopReroll').click()");ok('   its price rises on the button',s.J("/Reroll\\s*\\$3\\s*next \\$4/.test($('shopReroll').textContent)&&run.cash===25"),s.J("[$('shopReroll').textContent,run.cash]"));
    // 4. the win card counts up from the target, the bar starts at the target's notch
    s("$('shop').hidden=true;run.target=40;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[44];g.mode='over';endGame()");
    ok('the win card\'s count starts at the target, not 0',s.J("+$('winPanel').querySelector('.num').dataset.from===40&&+$('winPanel').querySelector('.num').dataset.count===44&&/--p:90\\.9%/.test(meterWin(44,40,100,700,true))"),s.J("[$('winPanel').querySelector('.num').dataset.from,meterWin(44,40,100,700,true)]"));
    ok('   (the Game recap still climbs ball by ball from 0)',s.J("meterWin(44,40,0,100).indexOf('--p:')<0"));}
  // 3b. Reroll keeps the ball shelf full when few balls are open (the shelf used to leave out the balls it showed)
  for(const [open_,want] of [[9,['big','small']],[11,null]]){const P=JSON.stringify({v:1,met:{},beat:{},lv:{},wins:0,runs:3,tot:{pts:0,pins:0,strikes:0,cash:0},open:open_,rec:{game:0,ball:0,run:0},all:false,ps:{}});
    const r=open('?tips=off&len=4&progress=on',{'advten-progress':P});await wait(300);
    const out=r.J(`(()=>{run.game=3;rollOffers();run.cash=99;run.rerolls=0;showShop();const g0=gate(),seen=[];for(let i=0;i<6;i++){$('shopReroll').click();seen.push(run.ballOffers.map(o=>o.t).sort().join());}return{open:g0&&g0.ball,seen};})()`);
    ok(`Reroll with ${out.open.length} balls open: the shelf keeps its one ball every time (one slot since 10 December)`,out.seen.every(s=>s.split(',').filter(Boolean).length===1)&&(!want||out.seen.every(s=>want.includes(s))),out);}
  // 4b. the winning ball's score card shows first, then WON, then the card (not for the bots: they end at once)
  {const w=open('?tips=off&len=4');await wait(300);
    const r=w.J(`[typeof WONCARD,WONCARD]`);
    ok('a win waits WONCARD with the score card up before WON',r[0]==='number'&&r[1]>=1,r);
    w("g.mode='over';g.endWait=WONCARD+1.3;g.wonAt=1.3;$('toast').className='toast';loop(performance.now()+500);loop(performance.now()+540)");
    ok('   during that time WON is not up and the card is not hidden',w.J("!$('gameWon').classList.contains('on')&&!$('toast').classList.contains('gone')"));
    w("document.dispatchEvent(window.PointerEvent?new PointerEvent('pointerdown'):new Event('pointerdown'));let t=performance.now()+600;for(let i=0;i<3;i++){t+=40;loop(t);}");
    ok('   a touch moves on to WON at once',w.J("$('gameWon').classList.contains('on')&&$('toast').classList.contains('gone')"));}
  // 5. the walkthrough: the second-copy line in the first shop, while a step is up (Mara, 5 December re-test). The "Next game" step is gone since the tour pass
  // (5 December evening): the first shop's last step is now the pins line, so this runs over that
  {    const f=open('?tutorial=1&new=1');await wait(400);f(DRIVE);
    f("run.target=1;g.frames[0].balls=[99];g.frames[0].marks=['9'];endGame();$('winNext').click();if(!$('claw').hidden)$('clawGo').click();run.rack[0].pw=['spark'];run.cash=30;run.bought=true;CO.i=COACHO.findIndex(x=>x.id==='pins');CO.shown=null;for(let i=0;i<3;i++)coachStep()");
    const up=f.J('CO.shown');f("run.powOffers[0]={kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1),bought:false};composeOffers();showShop();cdrag('pow',0,['spot',5])");await wait(300);f("CO.touch=0;for(let i=0;i<3;i++)coachStep()");
    ok('first shop: a Spark on the rack, a second Spark dropped while the pins line is up: the line shows over it, right after the drop (Undo in reach)',up==='pins'&&f.J('CO.shown')==='dupe'&&f.J("$('coach').querySelector('.ccap p').textContent")==='Spark on two pins won’t both count. Put both on one pin to make it stronger.'&&f.J("!$('shopUndo').disabled"),[up,f.J('CO.shown')]);
    f("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");
    ok('   Next moves on, and the first shop\'s own step comes back',f.J("CO.log.includes('dupe')")&&f.J('CO.shown')==='pins',f.J('[CO.shown,CO.log.slice(-3)]'));
    ok('   the strike and card lines use the shared Mult sentences (tour pass: no stacked "+1 Mult, ×2 … ×4" chains; 8 December: game 1\'s first line says "scores 4 times the points", before Mult is taught; 9 December: Josh\'s picked wording)',f.J("/Every pin went down, so it scored double \\(added 1 to your Mult\\)/.test(COACHV.strikeX)&&/Mult starts at 1\\. Strikes add 1, or 3 on frame.1/.test(COACHV.cardS)&&/scores N times the points/.test(COACHV.goal)&&!/×/.test(COACHV.goal)&&!/×2/.test(COACHV.strikeX+COACHV.cardS+COACHV.cardSX)"));
    ok('   Spark says plainly that each time it comes back it has a new first frame, and what a second copy does (frames since round 5)',f.J("/^Knock this pin down the first frame it’s up for \\+1 Mult\\. Works again each time it’s set back up/.test(POWERS.spark.text(1))&&/Two Sparks on one pin means it counts for its first 2 frames/.test(POWERS.spark.more)"));}
  // the score card: what added sits with points × Mult; a cost goes under the line on its own
  {const c=open('?tips=off&len=4');await wait(300);const h=c.J("cardHtml({score:26,pts:13,m:2,notes:['Spark +1 Mult','Rent +5'],cost:4})");
    ok('score card: Rent +5 sits with the bonuses, the −4 on its own line',/<p class="nt"><span class="pt">Spark \+1 Mult<\/span><span class="pt">Rent \+5<\/span><\/p><p><span class="neg">−4<\/span><\/p>/.test(h),h);
    c("g.frames[0].balls=[7];g.frames[0].marks=['7'];g.frames[1].balls=[10];g.frames[1].marks=['X'];g.frame=2;board()");
    ok('frame boxes: a count carries a pin mark, a strike does not',c.J("$('board').children[0].querySelector('span.pn')&&$('board').children[0].textContent==='7'&&!$('board').children[1].querySelector('span.pn')"));}
  // (the Chrome checks of the old shop's × on a picked item's tag and the level-up arrow over the rack went with the old shop: the counter has no picked
  // item and drags onto the pin itself; tools/counter-drag.js checks the counter in Chrome)
  if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
  console.log(`${n} checks, ${fails} failed`+(errs.length?`, ${errs.length} page errors`:''));process.exit(fails?1:0);})();
