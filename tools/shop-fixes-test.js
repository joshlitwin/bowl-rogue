// The shop and walkthrough fixes after the 5 December playtests (docs/design/shop-fixes-dec5.md):
// a new pin onto a pin that isn't bare previews what happens (the powers it keeps) and charges nothing before Replace; with the preview open a tap on another
// pin moves it, never buys; Move and Sell name the power; Reroll sits beside Next game and keeps the ball shelf full; the win card counts up from the target
// and the winning ball's score card shows before WON; in the walkthrough the second-copy line shows in the first shop too.
// Under jsdom with @napi-rs/canvas: logic and markup, not the look or real touch (screens: docs/design/shop-fixes-dec5.md).
// usage: node tools/shop-fixes-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
// a shop before game 5 with the shop harness's rack (tools/shop-play.js): headpin plain with Spark, 2 pin Twin, 5 pin Runner with Quick growth and Head start, 6 pin plain with Rent, 9 pin Target
const SHOP=`(()=>{const P=(t,pw)=>Object.assign(newItem(t),{pw:pw||[]});
  run.rack=[P('plain',['spark']),P('twin'),P('plain'),P('plain'),P('runner',['quick','head']),P('plain',['rent']),P('plain'),P('plain'),P('target'),P('plain')];
  run.game=3;run.target=1;g.frames[0].balls=[99];endGame();if(!$('claw').hidden)$('clawGo').click();
  const pin=t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false});run.pinOffers=['runner','huddle','burner'].map(pin);
  run.cash=25;run.rerolls=0;run.moves=0;run.bought=false;pending=null;pick=null;sel=null;REPL=null;composeOffers();showShop();return run.cash;})()`;
const huddle="pending=run.offers.find(o=>o.kind==='pin'&&o.t==='huddle');showShop();";
(async()=>{
  {const s=open('?tips=off&len=4');await wait(300);s(SHOP);
    // 1. Replace: a preview, nothing charged, powers kept
    s(huddle+"shopTap(4)");
    ok('a new pin onto a pin with powers: a preview first, nothing paid',s.J("REPL===4&&run.cash===25&&run.rack[4].t==='runner'&&!!$('shopRepl')"),s.J("[REPL,run.cash,run.rack[4].t]"));
    ok('   it says which pin goes and names the powers kept; the button carries the price',s.J("/Huddle replaces Runner/.test($('shopInfo').textContent)&&/Keeps Quick growth, Head start/.test($('shopInfo').textContent)&&/^Replace \\$4$/.test($('shopRepl').textContent)"),s.J("$('shopInfo').textContent"));
    ok('   the pin it is about is marked on the rack',s.J("!!document.querySelector('#shopMap .spot.drop[data-i=\"4\"]')"));
    s("shopTap(5)");
    ok('with the preview open, a tap on another pin (a plain pin carrying Rent) moves the preview there and buys nothing',s.J("REPL===5&&run.cash===25&&run.rack[5].t==='plain'&&/Keeps Rent/.test($('shopInfo').textContent)"),s.J("[REPL,run.cash,run.rack[5].t]"));
    s("shopTap(3)");
    ok('   a bare plain pin, while a preview is open: it shows there too (Place), nothing bought',s.J("REPL===3&&run.cash===25&&run.rack[3].t==='plain'&&/^Place \\$4$/.test($('shopRepl').textContent)"),s.J("[REPL,run.cash,$('shopRepl')&&$('shopRepl').textContent]"));
    s("shopTap(4);$('shopRepl').click()");
    ok('Replace: paid once, the new pin stands there with the old pin\'s powers',s.J("run.cash===21&&run.rack[4].t==='huddle'&&run.rack[4].pw.join()==='quick,head'&&REPL===null&&!pending"),s.J("[run.cash,run.rack[4].t,run.rack[4].pw]"));
    s(SHOP+";"+huddle+"shopTap(5)");
    ok('a plain pin carrying a power no longer goes at once: it asks first',s.J("REPL===5&&run.cash===25&&run.rack[5].t==='plain'"),s.J("[REPL,run.cash]"));
    s("$('shopInfo').querySelector('.x').click()");ok('   × backs out: nothing paid, nothing placed',s.J("REPL===null&&run.cash===25&&run.rack[5].t==='plain'&&run.rack[5].pw.join()==='rent'"));
    s(SHOP+";"+huddle+"shopTap(3)");
    ok('a bare plain pin with no preview open still takes the pin at once (one tap, as before)',s.J("run.rack[3].t==='huddle'&&run.cash===21"),s.J("[run.rack[3].t,run.cash]"));
    s(SHOP+";pending=run.offers.find(o=>o.kind==='pin'&&o.t==='runner');showShop();shopTap(4)");
    ok('a copy on its own type: Level up shows its price, nothing paid yet',s.J("REPL===4&&run.cash===25&&/^Level up \\$6$/.test($('shopRepl').textContent)"),s.J("[REPL,run.cash,$('shopRepl')&&$('shopRepl').textContent]"));
    // 2. Move and Sell say what they act on
    s(SHOP+";sel=4;showShop()");
    ok('a pin with powers: Move and Sell name the picked power, and that power is lit',s.J("/^Move Quick growth \\$1$/.test($('pwMove').textContent)&&/^Sell Quick growth \\+\\$2$/.test($('pwSell').textContent)&&!!document.querySelector('#shopInfo .pwact .bd.on[data-j=\"0\"]')&&/Quick growth/.test(document.querySelector('#shopInfo .pl.on').textContent)"),s.J("[$('pwMove')&&$('pwMove').textContent,$('pwSell')&&$('pwSell').textContent]"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"1\"]').click()");
    ok('   picking the other band switches both buttons and the lit line',s.J("/^Move Head start/.test($('pwMove').textContent)&&/^Sell Head start \\+\\$3$/.test($('pwSell').textContent)&&/Head start/.test(document.querySelector('#shopInfo .pl.on').textContent)"));
    s("$('pwMove').click();shopTap(2);sel=4;showShop()");
    ok('   Move\'s rising price shows on the button',s.J("/^Move Quick growth \\$2$/.test($('pwMove').textContent)&&run.rack[2].pw.join()==='head'"),s.J("$('pwMove')&&$('pwMove').textContent"));
    s("sel=1;showShop()");ok('a pin with no powers: no Move, no Sell',s.J("!$('pwMove')&&!$('pwSell')"));
    // 3. Reroll: beside Next game, its price on it
    ok('Reroll sits in the bottom row beside Next game, out of the Pins row, with its price',s.J("$('shopReroll').parentNode===$('shopNext').parentNode&&!$('shopList').closest('.tray').contains($('shopReroll'))&&/Reroll \\$2/.test($('shopReroll').textContent)"),s.J("$('shopReroll').textContent"));
    s("$('shopReroll').click()");ok('   its price rises on the button',s.J("/Reroll \\$3/.test($('shopReroll').textContent)&&run.cash===22"),s.J("[$('shopReroll').textContent,run.cash]"));
    // 4. the win card counts up from the target, the bar starts at the target's notch
    s("run.target=40;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[44];g.mode='over';endGame()");
    ok('the win card\'s count starts at the target, not 0',s.J("+$('winPanel').querySelector('.num').dataset.from===40&&+$('winPanel').querySelector('.num').dataset.count===44&&/--p:90\\.9%/.test(meterWin(44,40,100,700,true))"),s.J("[$('winPanel').querySelector('.num').dataset.from,meterWin(44,40,100,700,true)]"));
    ok('   (the Game recap still climbs ball by ball from 0)',s.J("meterWin(44,40,0,100).indexOf('--p:')<0"));}
  // 3b. Reroll keeps the ball shelf full when few balls are open (the shelf used to leave out the balls it showed)
  for(const [open_,want] of [[9,['big','small']],[11,null]]){const P=JSON.stringify({v:1,met:{},beat:{},lv:{},wins:0,runs:3,tot:{pts:0,pins:0,strikes:0,cash:0},open:open_,rec:{game:0,ball:0,run:0},all:false,ps:{}});
    const r=open('?tips=off&len=4&progress=on',{'advten-progress':P});await wait(300);
    const out=r.J(`(()=>{run.game=3;rollOffers();run.cash=99;run.rerolls=0;showShop();const g0=gate(),seen=[];for(let i=0;i<6;i++){$('shopReroll').click();seen.push(run.ballOffers.map(o=>o.t).sort().join());}return{open:g0&&g0.ball,seen};})()`);
    ok(`Reroll with ${out.open.length} balls open: the shelf keeps two balls every time`,out.seen.every(s=>s.split(',').filter(Boolean).length===2)&&(!want||out.seen.every(s=>s===want.join())),out);}
  // 4b. the winning ball's score card shows first, then WON, then the card (not for the bots: they end at once)
  {const w=open('?tips=off&len=4');await wait(300);
    const r=w.J(`[typeof WONCARD,WONCARD]`);
    ok('a win waits WONCARD with the score card up before WON',r[0]==='number'&&r[1]>=1,r);
    w("g.mode='over';g.endWait=WONCARD+1.3;g.wonAt=1.3;$('toast').className='toast';loop(performance.now()+500);loop(performance.now()+540)");
    ok('   during that time WON is not up and the card is not hidden',w.J("!$('gameWon').classList.contains('on')&&!$('toast').classList.contains('gone')"));
    w("document.dispatchEvent(window.PointerEvent?new PointerEvent('pointerdown'):new Event('pointerdown'));let t=performance.now()+600;for(let i=0;i<3;i++){t+=40;loop(t);}");
    ok('   a touch moves on to WON at once',w.J("$('gameWon').classList.contains('on')&&$('toast').classList.contains('gone')"));}
  // 5. the walkthrough: the second-copy line in the first shop, while "Next game when you're ready" is up (Mara, 5 December re-test)
  {    const f=open('?tutorial=1&new=1');await wait(400);
    f("run.target=1;g.frames[0].balls=[99];g.frames[0].marks=['9'];endGame();$('winNext').click();if(!$('claw').hidden)$('clawGo').click();run.rack[0].pw=['spark'];run.cash=30;run.bought=true;CO.i=COACHO.findIndex(x=>x.id==='shopnext');CO.shown=null;for(let i=0;i<3;i++)coachStep()");
    const up=f.J('CO.shown');f("const o={kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1)};run.offers.push(o);CO.quiet=performance.now()+5000;pending=o;showShop();for(let i=0;i<3;i++)coachStep()");
    ok('first shop: a Spark on the rack, a second Spark picked while "Next game" is up: the line shows over "Next game", even just after a tapped step',up==='shopnext'&&f.J('CO.shown')==='dupe'&&f.J("$('coach').querySelector('.ccap p').textContent")==='Sparks on two pins: only one adds to each ball. Twice on one pin, it gets stronger: see its card.',[up,f.J('CO.shown')]);
    f("shopTap(5);for(let i=0;i<3;i++)coachStep()");
    ok('   fitting it moves on, and the first shop\'s own step comes back',f.J("CO.log.includes('dupe')")&&f.J('CO.shown')==='shopnext',f.J('[CO.shown,CO.log.slice(-3)]'));
    ok('   the strike lines build on game 1\'s "×4 on ball 1"',f.J("/×2\\. On ball\\s1, \\+2 more:\\s×4\\./.test(COACHV.strikeX)&&/On ball\\s1, \\+2 more:\\s×4\\./.test(COACHV.cardS)&&/×4 on ball\\s1/.test(COACHV.cardSX)"));
    ok('   Spark says plainly that each time it comes back it has a new first ball, and what a second copy does',f.J("/each time it comes back, it has a new first ball/.test(POWERS.spark.text(1))&&/still \\+1 Mult, but its first 2 balls count/.test(POWERS.spark.more)"));}
  // the score card: what added sits with points × Mult; a cost goes under the line on its own
  {const c=open('?tips=off&len=4');await wait(300);const h=c.J("cardHtml({score:26,pts:13,m:2,notes:['Spark +1 Mult','Rent +5'],cost:4})");
    ok('score card: Rent +5 sits with the bonuses, the −4 on its own line',/<p class="nt"><span class="pt">Spark \+1 Mult<\/span><span class="pt">Rent \+5<\/span><\/p><p><span class="neg">−4<\/span><\/p>/.test(h),h);
    c("g.frames[0].balls=[7];g.frames[0].marks=['7'];g.frames[1].balls=[10];g.frames[1].marks=['X'];g.frame=2;board()");
    ok('frame boxes: a count carries a pin mark, a strike does not',c.J("$('board').children[0].querySelector('span.pn')&&$('board').children[0].textContent==='7'&&!$('board').children[1].querySelector('span.pn')"));}
  if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
  console.log(`${n} checks, ${fails} failed`+(errs.length?`, ${errs.length} page errors`:''));process.exit(fails?1:0);})();
