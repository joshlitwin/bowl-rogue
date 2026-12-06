// The shop and walkthrough fixes after the 5 December playtests (docs/design/shop-fixes-dec5.md):
// a new pin onto a pin that isn't bare previews what happens (the powers it keeps) and charges nothing before Replace; with the preview open a tap on another
// pin moves it, never buys; Move and Sell name the power; Reroll sits beside Next game and keeps the ball shelf full; the win card counts up from the target
// and the winning ball's score card shows before WON; in the walkthrough the second-copy line shows in the first shop too.
// Under jsdom with @napi-rs/canvas: logic and markup, not the look or real touch (screens: docs/design/shop-fixes-dec5.md).
// Round 3 (docs/design/shop-fixes-dec5-r3.md): Level up from your own pin, every placed pin asks (Place or Replace), the level-lost line, Sell asks once,
// the next Move and Reroll price, and (in headless Chrome, at both phone sizes) the × on a picked shop item cancels it.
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
    // round 3 (docs/design/shop-fixes-dec5-r3.md): a bare plain pin asks too (Ines bought a Runner onto one by accident)
    s(SHOP+";"+huddle+"shopTap(3)");
    ok('r3: a bare plain pin asks first too: "Huddle replaces a plain pin", Place $4, nothing paid',s.J("REPL===3&&run.cash===25&&run.rack[3].t==='plain'&&/Huddle replaces a plain pin/.test($('shopInfo').textContent)&&/^Place \\$4$/.test($('shopRepl').textContent)"),s.J("[REPL,run.cash,run.rack[3].t,$('shopRepl')&&$('shopRepl').textContent]"));
    s("$('shopRepl').click()");ok('   Place: paid once, the pin stands there',s.J("run.rack[3].t==='huddle'&&run.cash===21&&REPL===null&&!pending"),s.J("[run.rack[3].t,run.cash]"));
    s(SHOP+";"+huddle+"shopTap(3);$('shopInfo').querySelector('.x').click()");ok('   × backs out of Place: nothing paid, the plain pin stays',s.J("REPL===null&&run.cash===25&&run.rack[3].t==='plain'"));
    // the level-lost line
    s(SHOP+";run.rack[4].lv=2;"+huddle+"shopTap(4)");
    ok('r3: replacing a levelled pin says the level goes',s.J("/Huddle replaces Runner L2/.test($('shopInfo').textContent)&&/Keeps Quick growth, Head start\\. The level goes\\./.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    s(SHOP+";run.rack[1].lv=2;"+huddle+"shopTap(1)");
    ok('   a levelled pin with no powers: "No powers to keep. The level goes."',s.J("/Huddle replaces Twin L2/.test($('shopInfo').textContent)&&/No powers to keep\\. The level goes\\./.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    s(SHOP+";"+huddle+"shopTap(4)");ok('   a level-1 pin: no level line',s.J("!/level goes/.test($('shopInfo').textContent)"));
    // level up from your own pin
    s(SHOP+";sel=4;showShop()");
    ok('r3: the shop has a copy of your Runner: the Runner\'s card shows Level up $6',s.J("!!$('pinLv')&&/^Level up \\$6$/.test($('pinLv').textContent)&&!$('pinLv').disabled"),s.J("$('pinLv')&&$('pinLv').textContent"));
    s("$('pinLv').click()");
    ok('   it picks the copy and opens the same L1 → L2 preview, button Pay; nothing paid yet',s.J("pending&&pending.kind==='pin'&&pending.t==='runner'&&REPL===4&&run.cash===25&&/^Pay \\$6$/.test($('shopRepl').textContent)&&/L1 → L2/.test($('shopInfo').textContent)&&run.rack[4].lv!==2"),s.J("[pending&&pending.t,REPL,run.cash]"));
    s("$('shopRepl').click()");
    ok('   confirming levels it: L2, $6 paid, the copy sold, and no Level up left on the card',s.J("run.rack[4].lv===2&&run.cash===19&&run.offers.find(o=>o.t==='runner').bought&&sel===4&&!$('pinLv')"),s.J("[run.rack[4].lv,run.cash,!!$('pinLv')]"));
    s(SHOP+";sel=1;showShop()");ok('   a pin the shop has no copy of (Twin): no Level up',s.J("!$('pinLv')"));
    s(SHOP+";run.cash=3;sel=4;showShop()");ok('   too little money: Level up shows, turned off',s.J("!!$('pinLv')&&$('pinLv').disabled"));
    s(SHOP+";pending=run.offers.find(o=>o.t==='runner');showShop()");
    ok('round 5: the shop pin\'s card says it levels yours, with the levels: "Place it, or level up your Runner (L1 → L2)."',s.J("/Place it, or level up your Runner \\(L1 → L2\\)\\./.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    s(SHOP+";"+huddle);ok('   (not on a pin you don\'t own)',s.J("!/level up your/.test($('shopInfo').textContent)"));
    // a tap on the level-up arrow over a pin goes to that pin (Ines tapped the arrow and the pin went onto the pin behind it)
    s(SHOP+";pending=run.offers.find(o=>o.t==='runner');showShop()");
    const aw=s.J("(()=>{const el=$('shopMap'),a=(el._arw||[]).find(a=>a.i===4);if(!a)return null;const r=el.getBoundingClientRect();el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+a.x*ART,clientY:r.top+a.y*ART}));return REPL;})()");
    ok('r3: a tap on the level-up arrow over the Runner opens the Runner\'s preview',aw===4,aw);
    // sell asks once
    s(SHOP+";sel=0;showShop()");
    ok('round 5: a pin\'s card picks no power: its squares show, no Move or Sell, and the hint "Tap a power, or drag the pin"',s.J("!$('pwMove')&&!$('pwSell')&&!document.querySelector('#shopInfo .pwact .bd.on')&&$('shopInfo').querySelectorAll('.pwact .bd').length===1&&/Tap a power, or drag the pin/.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click()");ok('   tapping its square picks it: lit, with Move and Sell, and the hint goes',s.J("!!$('pwMove')&&!!$('pwSell')&&!!document.querySelector('#shopInfo .pwact .bd.on')&&!/Tap a power/.test($('shopInfo').textContent)"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click()");ok('   the same square again hides them',s.J("!$('pwMove')&&!$('pwSell')&&!document.querySelector('#shopInfo .pwact .bd.on')"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click();$('shopInfo').querySelector('h3').click()");ok('   a tap on another part of the card hides them too',s.J("!$('pwMove')&&!$('pwSell')&&sel===0"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click();shopTap(0);shopTap(0)");ok('   closing the card and opening it again: nothing picked',s.J("sel===0&&!$('pwMove')&&!psel"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click();$('pwSell').click()");
    ok('r3: Sell asks first: "Sell Spark +$3?" with Sell +$3; nothing sold, Move hidden',s.J("pwOf(run.rack[0]).join()==='spark'&&run.cash===25&&/Sell Spark \\+\\$3\\?/.test($('shopInfo').textContent)&&/^Sell \\+\\$3$/.test($('pwSellOk').textContent)&&!$('pwMove')&&!$('pwSell')"),s.J("[$('shopInfo').textContent,run.cash]"));
    s("$('shopInfo').querySelector('.x').click()");
    ok('   × backs out to the pin\'s card: Move and Sell again, nothing sold',s.J("sel===0&&!!$('pwSell')&&!!$('pwMove')&&!$('pwSellOk')&&pwOf(run.rack[0]).join()==='spark'"));
    s("$('pwSell').click();shopTap(4)");ok('   a tap on another pin drops the question (and picks nothing there)',s.J("sel===4&&!$('pwSellOk')&&!$('pwSell')"));
    s("shopTap(0);document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click();$('pwSell').click();$('pwSellOk').click()");
    ok('   confirming sells it once: +$3, the slot free',s.J("pwOf(run.rack[0]).length===0&&run.cash===28"),s.J("[pwOf(run.rack[0]),run.cash]"));
    s(SHOP+";pending=run.offers.find(o=>o.kind==='pin'&&o.t==='runner');showShop();shopTap(4)");
    ok('a copy on its own type: the preview button reads Pay $6, nothing paid yet',s.J("REPL===4&&run.cash===25&&/^Pay \\$6$/.test($('shopRepl').textContent)"),s.J("[REPL,run.cash,$('shopRepl')&&$('shopRepl').textContent]"));
    // 2. Move and Sell say what they act on
    s(SHOP+";sel=4;showShop();document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click()");
    ok('a pin with powers: once a square is tapped, Move and Sell name the picked power, and that power is lit',s.J("/^Move Quick growth \\$1$/.test($('pwMove').textContent)&&/^Sell Quick growth \\+\\$2$/.test($('pwSell').textContent)&&!!document.querySelector('#shopInfo .pwact .bd.on[data-j=\"0\"]')&&/Quick growth/.test(document.querySelector('#shopInfo .pl.on').textContent)"),s.J("[$('pwMove')&&$('pwMove').textContent,$('pwSell')&&$('pwSell').textContent]"));
    s("document.querySelector('#shopInfo .pwact .bd[data-j=\"1\"]').click()");
    ok('   picking the other band switches both buttons and the lit line',s.J("/^Move Head start/.test($('pwMove').textContent)&&/^Sell Head start \\+\\$3$/.test($('pwSell').textContent)&&/Head start/.test(document.querySelector('#shopInfo .pl.on').textContent)"));
    s("$('pwMove').click()");ok('r3: while a move waits for its pin, its card shows the next move\'s price: "$1 next $2"',s.J("/\\$1\\s*next \\$2/.test($('shopInfo').querySelector('h3').textContent)"),s.J("$('shopInfo').querySelector('h3').textContent"));
    s("shopTap(2);sel=4;showShop();document.querySelector('#shopInfo .pwact .bd[data-j=\"0\"]').click()");
    ok('   Move\'s rising price shows on the button',s.J("/^Move Quick growth \\$2$/.test($('pwMove').textContent)&&run.rack[2].pw.join()==='head'"),s.J("$('pwMove')&&$('pwMove').textContent"));
    s("sel=1;showShop()");ok('a pin with no powers: no Move, no Sell',s.J("!$('pwMove')&&!$('pwSell')"));
    // 3. Reroll: beside Next game, its price on it
    ok('Reroll sits in the bottom row beside Next game, out of the Pins row, with its price',s.J("$('shopReroll').parentNode===$('shopNext').parentNode&&!$('shopList').closest('.tray').contains($('shopReroll'))&&/Reroll\\s*\\$2\\s*next \\$3/.test($('shopReroll').textContent)"),s.J("$('shopReroll').textContent"));
    s("$('shopReroll').click()");ok('   its price rises on the button, and the next price shows before the tap (r3)',s.J("/Reroll\\s*\\$3\\s*next \\$4/.test($('shopReroll').textContent)&&run.cash===22"),s.J("[$('shopReroll').textContent,run.cash]"));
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
  // 5. the walkthrough: the second-copy line in the first shop, while a step is up (Mara, 5 December re-test). The "Next game" step is gone since the tour pass
  // (5 December evening): the first shop's last step is now the pins line, so this runs over that
  {    const f=open('?tutorial=1&new=1');await wait(400);
    f("run.target=1;g.frames[0].balls=[99];g.frames[0].marks=['9'];endGame();$('winNext').click();if(!$('claw').hidden)$('clawGo').click();run.rack[0].pw=['spark'];run.cash=30;run.bought=true;CO.i=COACHO.findIndex(x=>x.id==='pins');CO.shown=null;for(let i=0;i<3;i++)coachStep()");
    const up=f.J('CO.shown');f("const o={kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1)};run.offers.push(o);CO.quiet=performance.now()+5000;pending=o;showShop();for(let i=0;i<3;i++)coachStep()");
    ok('first shop: a Spark on the rack, a second Spark picked while the pins line is up: the line shows over it, even just after a tapped step',up==='pins'&&f.J('CO.shown')==='dupe'&&f.J("$('coach').querySelector('.ccap p').textContent")==='Spark on two pins: only one counts each frame. Twice on a pin, it gets stronger.',[up,f.J('CO.shown')]);
    f("shopTap(5);for(let i=0;i<3;i++)coachStep()");
    ok('   fitting it moves on, and the first shop\'s own step comes back (the pin card that comes with the buy doesn\'t hold it)',f.J("CO.log.includes('dupe')")&&f.J('CO.shown')==='pins',f.J('[CO.shown,CO.log.slice(-3)]'));
    ok('   the strike and card lines use the shared Mult sentences (tour pass: no stacked "+1 Mult, ×2 … ×4" chains; round 4: ball 1\'s strike is "Mult 4" in game 1\'s first line, not "score ×4")',f.J("/every pin down\\. Mult.\\+1: it scored double its points/.test(COACHV.strikeX)&&/Mult starts at 1; a strike: \\+1, or \\+3 on frame.1/.test(COACHV.cardS)&&/makes Mult.N/.test(COACHV.goal)&&!/×/.test(COACHV.goal)&&!/×2/.test(COACHV.strikeX+COACHV.cardS+COACHV.cardSX)"));
    ok('   Spark says plainly that each time it comes back it has a new first frame, and what a second copy does (frames since round 5)',f.J("/^\\+1 Mult if this pin falls on its first frame\\. Each time it comes back, it has a new first frame/.test(POWERS.spark.text(1))&&/Twice on a pin: its first 2 frames/.test(POWERS.spark.more)"));}
  // the score card: what added sits with points × Mult; a cost goes under the line on its own
  {const c=open('?tips=off&len=4');await wait(300);const h=c.J("cardHtml({score:26,pts:13,m:2,notes:['Spark +1 Mult','Rent +5'],cost:4})");
    ok('score card: Rent +5 sits with the bonuses, the −4 on its own line',/<p class="nt"><span class="pt">Spark \+1 Mult<\/span><span class="pt">Rent \+5<\/span><\/p><p><span class="neg">−4<\/span><\/p>/.test(h),h);
    c("g.frames[0].balls=[7];g.frames[0].marks=['7'];g.frames[1].balls=[10];g.frames[1].marks=['X'];g.frame=2;board()");
    ok('frame boxes: a count carries a pin mark, a strike does not',c.J("$('board').children[0].querySelector('span.pn')&&$('board').children[0].textContent==='7'&&!$('board').children[1].querySelector('span.pn')"));}
  // r3: in headless Chrome (real layout), the × on a picked item's price tag cancels it: the callout's arrow used to sit over it (Owen, Nadia).
  // Mouse clicks, not touch. Skipped if Chrome or puppeteer is missing.
  {let puppeteer=null;try{puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');}catch(e){}
    if(!puppeteer||!fs.existsSync(process.env.CHROME||'/usr/bin/google-chrome'))console.log('skip Chrome checks (no puppeteer or Chrome)');
    else{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
      for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});p.on('pageerror',e=>errs.push(String(e)));
        await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+require('path').join(__dirname,'../labs/advancing-ten-pin/index.html')+'?tips=off&len=4');await wait(400);
        await p.evaluate(SHOP);await wait(300);
        for(const t of ['pow','pin','ball']){   // a power, a pin and a ball: the first of each on offer
          const c=await p.evaluate(t=>{const o=run.offers.find(o=>o.kind===t),b=document.querySelector(`.offer[data-oi="${run.offers.indexOf(o)}"]`),r=b.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},t);
          await p.mouse.click(c.x,c.y);await wait(200);
          const x=await p.evaluate(()=>{const tg=document.querySelector('.offer.pend .c');if(!tg)return null;const r=tg.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,e=document.elementFromPoint(x,y);return{x,y,on:!!e&&tg.contains(e),txt:tg.textContent};},);
          if(x)await p.mouse.click(x.x,x.y);await wait(200);
          const st=await p.evaluate(()=>({pending:pending&&pending.t,pick:pick&&pick.t,dim:$('shop').firstElementChild.classList.contains('placing')}));
          ok(`r3 ${w}x${h}: a picked ${t}: the × on its price tag is on top, and a tap on it cancels the pick`,!!x&&x.on&&x.txt==='×'&&!st.pending&&!st.pick&&!st.dim,{x,st});}
        // the level-up arrow over the rack Runner, tapped with the mouse
        await p.evaluate(()=>{pending=run.offers.find(o=>o.t==='runner');showShop();});await wait(200);
        const a=await p.evaluate(()=>{const el=$('shopMap'),r=el.getBoundingClientRect(),a=el._arw.find(a=>a.i===4);return{x:r.left+a.x*ART,y:r.top+a.y*ART};});
        await p.mouse.click(a.x,a.y);await wait(200);
        ok(`r3 ${w}x${h}: a tap on the level-up arrow opens that pin's Level up preview`,await p.evaluate(()=>REPL===4&&!!$('shopRepl')&&/^Pay \$/.test($('shopRepl').textContent)&&run.cash===25));
        await p.close();}
      await b.close();}}
  if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
  console.log(`${n} checks, ${fails} failed`+(errs.length?`, ${errs.length} page errors`:''));process.exit(fails?1:0);})();
