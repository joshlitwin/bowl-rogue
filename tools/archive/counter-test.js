var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Pro shop counter in the game (docs/design/shop-final/PORT.md, section 6): every shop verb with its money, per-piece counts, Results log
// line and save; the readout for each kind of drop (Buy, Replace this pin, Replace L2 pin, Level up, Already top level, Buy for a power, No room, Trade places, Move power, Buy, Replace
// with the ball's refund, gear pairs); a drop lands on the pin under the finger, and the top bar says where a piece can go when it is over nothing
// (Josh's drop-lab picks, 9 December); Sell on a power's card (a tapped ring: its rule and Sell +$N, kept through a relayout); the gear beside
// the balls and no Sell chute; the faint rings; level-ups off in the walkthrough and a build attempt; Undo (run and counts, one step, gone
// on a reload); the furniture a first-time player sees (no rack of balls and gear, no Reroll); a shop with nothing on offer; a reload in the shop;
// the cards; the one-line shop note in the Results log; nothing leaked into the page's globals; the shop's art (every gear drawn at 26x26, the
// rings pixel for pixel as the power-rings study's pick, tools/power-rings/ring-lit.json).
// Under jsdom with @napi-rs/canvas and synthetic pointer events (tools/counter-lib.js): the rules, the markup and the drag's logic, not the look
// or real touch (that is tools/counter-drag.js and the feel harness). usage: node tools/counter-test.js
const {DRIVE,FIXTURE,openGame,wait}=require('../counter-lib.js');const fs=require('fs'),path=require('path');
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,400):''));if(!c)fails++;};
const allErrs=[];
async function shop(qs,store,tw){const s=openGame(qs||'?sf=1&look=rec',store);await wait(300);s(FIXTURE);s(DRIVE);if(tw)s(tw);allErrs.push(s.errs);return s;}
const label=(s,...a)=>s.J(`cdrag(${a.map(x=>JSON.stringify(x)).join(',')})`);
(async()=>{
  // ---------- the counter as it opens ----------
  {const s=openGame('?sf=1&look=rec');await wait(300);allErrs.push(s.errs);
    const LEAK=['readout','holdOn','holdOff','pickSpot','cacheSpots','swapStep','ring1','shadow1','renderPieces','warm','judge','commit','layout','place','drawOv','drawLit','HOLD','PVTOP','PVG','CARDK','NOTE','DUPE','HELD','HSH','ANIM','OV','PV','SP','LB','RO','HEAD'];
    const before=s.J(`{pick:typeof pick,T:typeof T==='object'&&T?Object.keys(T).sort().join():String(typeof T),leaks:${JSON.stringify(LEAK)}.filter(k=>typeof window[k]!=='undefined')}`);
    s(FIXTURE);s(DRIVE);label(s,'pin',1,['spot',2],'cancel');await wait(300);
    const after=s.J(`{pick:typeof pick,T:typeof T==='object'&&T?Object.keys(T).sort().join():String(typeof T),leaks:${JSON.stringify(LEAK)}.filter(k=>typeof window[k]!=='undefined')}`);
    ok('nothing leaks: the counter is one closure (no lab names on window), and the game\'s pick and T are as they were after the shop opens and a drag',!before.leaks.length&&!after.leaks.length&&before.pick===after.pick&&before.T===after.T,{before,after});
    ok('the shop is open on the counter: 3 pins on the counter, 3 rings in the dish, 1 ball (one slot since 10 December), the gear, 10 rack pins',s.J(`!$('shop').hidden&&['pin','pow','ball','gear','rack'].map(k=>document.querySelectorAll('#shop .pc[data-k="'+k+'"]').length).join()==='3,3,1,1,10'`),s.J(`['pin','pow','ball','gear','rack'].map(k=>document.querySelectorAll('#shop .pc[data-k="'+k+'"]').length)`));
    ok('   the old shop is gone (no trays, no confirm buttons, no tap-to-place map)',s.J(`!$('shopList')&&!$('shopPows')&&!$('shopMap')&&!$('shopBuy')&&!$('shopRepl')&&!$('shopFit')&&!document.querySelector('#shop .offer')`));
    ok('   the top bar: the tally, Won, the next game\'s twist (if any) and the run\'s bosses; the cash at its right end',s.J(`/120\\s*\\/\\s*\\d+/.test($('shopResult').textContent)&&/Won\\s*\\+\\$\\d+/.test($('shopResult').textContent)&&$('shopResult').querySelectorAll('.bosses button').length===run.bosses.length&&$('shopCash').textContent==='$25'`),s.J(`$('shopResult').textContent`));
    ok('   the buttons: New run, Undo (off), Reroll with its price and the next, Next game with the next target',s.J(`[...$('scFoot').children].map(b=>b.id).join()==='shopNew,shopUndo,shopReroll,shopNext'&&$('shopUndo').disabled&&/Reroll\\s*\\$2\\s*next \\$3/.test($('shopReroll').textContent)&&/reach\\s*\\d+/.test($('shopNext').textContent)`),s.J(`[$('shopReroll').textContent,$('shopNext').textContent]`));
    ok('   the lane under it is hidden while it is open (body.shopping)',s.J(`document.body.classList.contains('shopping')`));
    ok('   two trophies? one per boss beaten this run (one here, at game 4)',s.J(`$('scTroph').style.display!=='none'&&$('scTroph').width===11`),s.J(`[$('scTroph').width,$('scTroph').style.display]`));
    ok('   the shop pin that would level one of yours carries the arrow, and your pin the small mark',s.J(`!!document.querySelector('#shop .lvup[data-arw="0"]')&&!!document.querySelector('#shop .lvmk[data-mk="4"]')&&!document.querySelector('#shop .lvup[data-arw="1"]')`));
    ok('   the gear stands beside the balls, third on their rail, its price on their line; the counter top holds only the three pins',s.J("(()=>{const g=COUNTER.at('piece','gear',0),b=COUNTER.at('piece','ball',0),pl=[...document.querySelectorAll('#shop .plate')],gp=pl.find(e=>e.dataset.src==='gear0'),bp=pl.find(e=>e.dataset.src==='ball0');return g.l>b.l+b.w-4&&Math.abs((g.t+g.h)-(b.t+b.h))<14&&gp.style.top===bp.style.top&&!document.querySelector('#shop .case');})()"),s.J("[COUNTER.at('piece','gear',0),COUNTER.at('piece','ball',0)]"));
    ok('no page errors (opening)',!s.errs.length,s.errs);}
  // ---------- the readout for every kind of drop (nothing bought: each drag is cancelled) ----------
  {const s=await shop();const R=(...a)=>label(s,...a);const c=k=>s.J(`(${k})`);
    const cases=[['Buy (bare plain pin)',['pin',1,['spot',2]],'Buy · $4'],['Replace L2 (a levelled pin loses its level)',['pin',1,['spot',1]],'Replace L2 pin · $4'],['Replace this pin (a pin with powers)',['pin',1,['spot',4]],'Replace this pin · $4'],
      ['Level up (a copy of your Runner)',['pin',0,['spot',4]],'Level up · $6'],['Buy (a power)',['pow',0,['spot',2]],'Buy · $5'],['Buy a third band (gold)',['pow',0,['spot',4]],'Buy · $5'],['Trade places',['rack',8,['spot',2]],'Trade places'],
      ['Buy a ball',['ball',0,['deck']],'Buy · $6'],['Buy gear',['gear',0,['deck']],'Buy · $5']];
    for(const [nm,a,want] of cases){const r=R(...a,'cancel');ok('readout: '+nm+': "'+want+'"',r.label===want,r);await wait(260);}
    let r=R('pin',0,['spot',4],'cancel');ok('   Level up reads gold, and its spot is the gold ring (hold.lv)',/gold/.test(r.cls)&&r.hold&&r.hold.lv.includes(4)&&!r.hold.lv.includes(2),r);await wait(260);
    r=R('pow',0,['spot',4],'cancel');ok('   a third band reads gold too',/gold/.test(r.cls),r);await wait(260);
    r=R('pow',0,['xy',s.J("COUNTER.at('piece','pow',0).l")+30,s.J("COUNTER.at('piece','pow',0).t")+10],'cancel');ok('a power just lifted: the readout names it and its price; faint rings under every pin with a free band place',r.label==='Lantern · $5'&&r.hold&&r.hold.ok.length===10,r);await wait(260);
    r=R('pow',0,null,'cancel');ok('   held away over the window, over nothing it can drop on: "Drop it on a pin"',r.label==='Drop it on a pin',r);await wait(260);
    r=R('ball',0,null,'cancel');ok('   a ball there: "Drop it on your rack"',r.label==='Drop it on your rack',r);await wait(260);
    r=R('rack',8,['xy',s.J("COUNTER.at('scene').l")+20,s.J("COUNTER.at('scene').t")+20],'cancel');ok('   your own pin there: "Drop it on another pin"',r.label==='Drop it on another pin',r);await wait(260);
    {const a=s.J("COUNTER.at('spot',4)");r=R('pin',0,['xy',Math.round(a.l+a.w/2),a.t+a.h+36],'cancel');
      ok('a drop lands on the pin under the finger: the Runner with the finger 36 px under the 5 pin\'s foot ("aiming low", the old way) is over the headpin, not the 5 pin',s.J("__sf.spots().length>0")&&r.label!=='Level up · $6'&&r.label==='Replace this pin · $6',r);await wait(260);
      r=R('pin',0,['xy',Math.round(a.l+a.w/2),a.t+a.h-4],'cancel');ok('   the finger on the 5 pin\'s foot: Level up there',r.label==='Level up · $6',r);await wait(260);
      r=R('pin',0,['xy',Math.round(a.l+a.w/2),a.t+8],'cancel');ok('   the finger on its head: Level up there too',r.label==='Level up · $6',r);await wait(260);}
    s("run.rack[4].pw.push('spark');showShop()");r=R('pow',0,['spot',4],'cancel');ok('a full pin: "No room", no faint ring under it',r.label==='No room'&&/full/.test(r.cls)&&!r.hold.ok.includes(4),r);await wait(260);
    s("run.rack[4].pw.pop();run.rack[4].lv=3;showShop()");r=R('pin',0,['spot',4],'cancel');ok('a copy of a pin already at level 3: "Already top level", no ring under it (hold.top), and no arrows',r.label==='Already top level'&&r.hold.top.includes(4)&&!r.hold.lv.includes(4)&&!s.J("!!document.querySelector('#shop .lvup')"),r);await wait(260);
    s("run.rack[4].lv=1;run.cash=3;showShop()");r=R('pin',1,['spot',2],'cancel');ok('too little cash: the price struck through in the readout',r.label==='Buy · $4'&&s.J(`!!$('scLabel').querySelector('.poor')`),r);await wait(260);
    s("var smallOn=()=>{run.ballStock=['small'];run.ballOffers=[{kind:'ball',t:'small',name:BALLOFFERS.small.name,text:BALLOFFERS.small.text,cost:BALLOFFERS.small.cost,bought:false}];composeOffers();showShop();}");   // one ball slot (10 December): the second ball comes on the next shelf
    s("run.cash=25;shopBuyBall(0);smallOn()");r=R('ball',0,['deck'],'cancel');ok('a ball over the one on the hook says its refund: "Replace · $5 +$3"',r.label==='Replace · $5 +$3',r);await wait(260);
    s("run.gear.net=true;run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};composeOffers();showShop()");
    r=R('gear',0,['deck'],'cancel');ok('Deep net over your Catch net: "Replace"',r.label==='Replace · $'+s.J('GEAR.deepnet.cost'),r);await wait(260);
    s("ctap('rack',4)");ok('a tapped rack pin opens its card with its powers as rings',s.J(`!$('shopInfo').hidden&&$('shopInfo').querySelectorAll('.pc[data-k="ring"]').length===2`));
    r=R('ring',0,['spot',2],'cancel');ok('a ring dragged from the card: "Move power · $1"',r.label==='Move power · $1',r);await wait(300);
    ok('no Sell chute on the counter',s.J("!$('shopSell')&&!document.querySelector('#shop .case')"));
    s("ctap('rack',4)");ok('a rack pin\'s card: its powers by name, and no Sell until a ring is tapped',s.J("/Quick growth · Head start/.test($('shopInfo').querySelector('.rinfo').textContent)&&!$('shopInfo').querySelector('.rsell')"),s.J("$('shopInfo').textContent"));
    s("ctap('ring',1)");ok('   a tapped ring: its name, its rule, and "Sell +$"+half its price beside them',s.J("/^Head start /.test($('shopInfo').querySelector('.rinfo').textContent)&&$('shopInfo').querySelector('.rsell').textContent==='Sell +$'+sellVal('head')&&$('shopInfo').querySelector('.rings .pc.on').dataset.j==='1'"),s.J("$('shopInfo').textContent"));
    s("dispatchEvent(new Event('resize'))");await wait(120);ok('   kept through a relayout (the card is drawn again with the ring open)',s.J("!$('shopInfo').hidden&&/^Head start /.test($('shopInfo').querySelector('.rinfo').textContent)&&!!$('shopInfo').querySelector('.rsell')"),s.J("$('shopInfo').textContent"));
    s("ctap('ring',0)");ok('   another ring: its rule and price instead',s.J("/^Quick growth /.test($('shopInfo').querySelector('.rinfo').textContent)&&$('shopInfo').querySelector('.rsell').textContent==='Sell +$'+sellVal('quick')"));
    s("ctap('ring',0)");ok('   the same ring again closes it: the names back, no Sell',s.J("/Quick growth · Head start/.test($('shopInfo').querySelector('.rinfo').textContent)&&!$('shopInfo').querySelector('.rsell')&&!$('shopInfo').querySelector('.rings .pc.on')"));
    s("$('shopInfo').querySelector('.x').click()");
    ok('no page errors (readouts)',!s.errs.length,s.errs);}
  // ---------- drops buy at once, through the shop's verbs; Undo ----------
  {const s=await shop('?sf=1&look=rec&tips=on');const R=(...a)=>label(s,...a);
    const ps0=s.J('JSON.stringify(PROG.ps)'),run0=s.J("JSON.stringify(Object.assign({},run,{offers:undefined}))");
    R('pin',1,['spot',2]);
    ok('Place: paid at once, the pin stands there, sold off the counter',s.J("run.cash===21&&run.rack[2].t==='huddle'&&run.pinOffers[1].bought&&run.bought"),s.J('[run.cash,run.rack[2].t]'));
    ok('   counted, logged in the Results log\'s words, saved at the shop',s.J("PROG.ps['pin:huddle'].b===1&&run.seen.includes('bought Huddle pin $4 at 3 pin')&&(d=>d.screen==='shop'&&d.run.rack[2].t==='huddle')(JSON.parse(localStorage.getItem('advten-save')))"),s.J('[PROG.ps["pin:huddle"],run.seen.slice(-2)]'));
    await wait(300);ok('   the rack redraws with it and Undo lights',s.J("document.querySelector('#shop .pc[data-k=\"pin\"][data-i=\"1\"]')===null&&!$('shopUndo').disabled&&$('shopCash').textContent==='$21'"));
    s("$('shopUndo').click()");
    ok('Undo: the run exactly as before (cash, rack, the offer, the log) and the per-piece counts',s.J("JSON.stringify(Object.assign({},run,{offers:undefined}))")===run0&&s.J('JSON.stringify(PROG.ps)')===ps0,s.J('[run.cash,run.rack[2].t,run.seen.slice(-1)]'));
    ok('   one step: Undo turns off; the save is back too',s.J("$('shopUndo').disabled&&JSON.parse(localStorage.getItem('advten-save')).run.rack[2].t==='plain'&&shopUndo()==='none'"));
    R('pin',0,['spot',4]);ok('Level up: L2, $6, the powers kept, "levelled Runner pin to L2"',s.J("run.rack[4].lv===2&&run.rack[4].pw.join()==='quick,head'&&run.cash===19&&run.seen.some(x=>/^levelled Runner pin to L2 \\$6 at 5 pin/.test(x))"),s.J('[run.rack[4],run.cash]'));
    await wait(300);R('pow',0,['spot',2]);ok('Fit: the band on, $5, "bought Lantern $5 on 3 pin", the counts',s.J("run.rack[2].pw.join()==='lantern'&&run.cash===14&&run.seen.includes('bought Lantern $5 on 3 pin')&&PROG.ps['pow:lantern'].b===1"));
    ok('   holding a power marked it seen (no more "new" dot)',s.J("!!TIPS.seen['pw:lantern']"));
    await wait(300);s("ctap('rack',4)");R('ring',0,['spot',3]);ok('Move: Quick growth to the 4 pin for $1; the next move costs $2',s.J("run.rack[4].pw.join()==='head'&&run.rack[3].pw.join()==='quick'&&run.cash===13&&run.moves===1&&moveCost()===2&&run.seen.includes('moved Quick growth from 5 pin to 4 pin $1')"));
    await wait(300);s("run.rack[7]=Object.assign(newItem('furnace'),{pw:[]});showShop()");const sold=s.J("csell(3,0)");
    ok('Sell on the card ("'+sold+'"): +$2 for Quick growth, the slot free, the Furnace counts it, the counts',s.J("run.rack[3].pw.length===0&&run.cash===15&&run.rack[7].xp===1&&PROG.ps['pow:quick'].s===1&&run.seen.includes('sold Quick growth from 4 pin +$2')"),s.J('[run.cash,run.rack[7].xp]'));
    ok('   the card stays open on the pin, its band gone',s.J("!$('shopInfo').hidden&&COUNTER.card().i===3&&!$('shopInfo').querySelector('.rings')"));
    await wait(300);s("$('shopUndo').click()");    ok('   Undo puts the power back and the Furnace\'s count with it',s.J("run.rack[3].pw.join()==='quick'&&run.cash===13&&!run.rack[7].xp"));
    await wait(100);R('rack',8,['spot',2]);ok('Swap: the Target and the 3 pin change places, free',s.J("run.rack[2].t==='target'&&run.rack[8].t==='plain'&&run.rack[8].pw.join()==='lantern'&&run.cash===13&&run.seen.includes('moved Target pin from 9 pin to 3 pin')"),s.J('[run.rack[2].t,run.rack[8].t]'));
    await wait(300);s("run.cash=30;showShop()");R('ball',0,['deck']);ok('a ball: on the hook and in hand',s.J("run.hook==='big'&&run.ball==='big'&&run.cash===24&&run.ballOffers[0].bought"));
    await wait(300);s("run.ballStock=['small'];run.ballOffers=[{kind:'ball',t:'small',name:BALLOFFERS.small.name,text:BALLOFFERS.small.text,cost:BALLOFFERS.small.cost,bought:false}];composeOffers();showShop()");R('ball',0,['deck']);ok('   a second ball replaces it and the first pays back half: "replaced Big ball +$3"',s.J("run.hook==='small'&&run.cash===22&&run.seen.includes('replaced Big ball +$3')"),s.J('[run.hook,run.cash]'));
    await wait(300);R('gear',0,['deck']);await wait(300);ok('gear: yours, on the shelf by the rack',s.J("run.gear.net===true&&run.gearOffer.bought&&!!document.querySelector('#shop .own[data-own=\"gear:net\"]')"));
    await wait(300);s("run.gearOffer={kind:'gear',t:'deepnet',name:GEAR.deepnet.name,text:GEAR.deepnet.text,cost:GEAR.deepnet.cost,bought:false};run.cash=30;composeOffers();showShop()");R('gear',0,['deck']);
    ok('   Deep net replaces Catch net',s.J("run.gear.deepnet&&!run.gear.net"));
    await wait(300);s("run.gearOffer={kind:'gear',t:'livewood',name:GEAR.livewood.name,text:'',cost:1,bought:false};composeOffers();showShop()");R('gear',0,['deck']);
    s("run.gearOffer={kind:'gear',t:'deadwood',name:GEAR.deadwood.name,text:'',cost:1,bought:false};composeOffers();showShop()");await wait(300);const rl=R('gear',0,['deck']);
    ok('   Live wood and Dead wood replace each other ("Replace")',rl.label==='Replace · $1'&&s.J("run.gear.deadwood&&!run.gear.livewood"),rl);
    await wait(300);s("run.cash=3;showShop()");const before=s.J("JSON.stringify(__sf.S)");const rp=R('pin',2,['spot',3]);
    ok('too little cash: the drop goes back home, nothing bought',s.J("JSON.stringify(__sf.S)")===before&&/ · \$4$/.test(rp.label),rp);
    await wait(300);const r0=R('pin',2,null);ok('let go over nothing: back home, nothing bought',s.J("JSON.stringify(__sf.S)")===before&&r0.label==='Drop it on a pin',r0);
    await wait(300);s("run.cash=50;showShop()");const rr=s.J("(()=>{const c=run.cash;$('shopReroll').click();return[c-run.cash,run.rerolls,$('shopUndo').disabled]})()");ok('Reroll: $2, the next costs $3, and it clears Undo',rr[0]===2&&rr[1]===1&&rr[2],rr);
    s("run.bought=false;skipAsk=false;$('shopNext').click()");ok('Next game with nothing bought and money left asks first (once)',s.J("$('shopNext').textContent==='Leave with nothing?'&&!$('shop').hidden"));
    s("$('shopNext').click()");await wait(50);ok('   the second tap plays the next game; this shop\'s line is in the log: "shop: 2 drags back, 1 not enough cash, 2 undos"',s.J("$('shop').hidden&&!document.body.classList.contains('shopping')&&/shop: 2 drags back, 1 not enough cash, 2 undos/.test(run.offerNote)"),s.J('run.offerNote.slice(-160)'));
    ok('no page errors (drops)',!s.errs.length,s.errs);}
  // ---------- the second copy, the walkthrough's line after the drop ----------
  {const s=await shop();s("run.rack[0].pw=['spark'];run.powOffers[0]={kind:'pow',t:'spark',name:'Spark',text:POWERS.spark.text(1),cost:5,bought:false};composeOffers();showShop()");
    label(s,'pow',0,['spot',2]);ok('a second Spark dropped: the counter knows it was a second copy (the walkthrough\'s line and the card say so)',s.J("COUNTER.dupe()&&COUNTER.dupe().t==='spark'"));
    s("$('shopUndo').click()");ok('   Undo clears it',s.J("!COUNTER.dupe()"));}
  // ---------- level-ups off in a build attempt, on in the walkthrough (8 December); the cards ----------
  for(const q of ['?sf=1&kit=strike','?sf=1&tutorial=1']){const s=openGame(q);await wait(400);allErrs.push(s.errs);s(DRIVE);
    s("if(!$('intro').hidden)$('introGo').click();run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;}run.cash=99;run.rack[4]=Object.assign(newItem('twin'),{pw:['quick']});run.pinOffers=['twin','echo','glass'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();showShop()");
    const r=label(s,'pin',0,['spot',4],'cancel');{const T=/tutorial/.test(q);ok(q+(T?': levels on in the walkthrough too (8 December): a copy on its own type reads Level up':': no levels, a copy on its own type reads Replace this pin, no arrows'),T?r.label==='Level up · $'+s.J('PINS.twin.cost'):r.label==='Replace this pin · $'+s.J('PINS.twin.cost')&&!s.J("!!document.querySelector('#shop .lvup')"),r);}await wait(260);
    label(s,'pin',0,['spot',4]);ok(q+(/tutorial/.test(q)?':   and levels it up (L2, the power kept)':':   and replaces it (level 1, the power kept)'),s.J("run.rack[4].t==='twin'&&(run.rack[4].lv||1)==="+(/tutorial/.test(q)?2:1)+"&&run.rack[4].pw.join()==='quick'&&run.pinOffers[0].bought"));}
  {const s=await shop();
    s("ctap('pin',0)");ok('a shop pin\'s card: its name, price, rule, and "Drop it on your Runner to level it up, or use it as a new pin."',s.J("!$('shopInfo').hidden&&/Runner/.test($('shopInfo').querySelector('h3').textContent)&&/\\$6/.test($('shopInfo').textContent)&&/Drop it on your Runner to level it up, or use it as a new pin\\./.test($('shopInfo').textContent)"),s.J("$('shopInfo').textContent"));
    s("ctap('ball',0)");ok('a ball\'s card',s.J("/Big ball/.test($('shopInfo').textContent)&&/\\$6/.test($('shopInfo').textContent)"));
    s("$('shopResult').querySelector('.bosses button').click()");ok('a boss in the top bar opens its rule card',s.J("!$('shopInfo').hidden&&$('shopInfo').textContent.includes(BOSSES[run.bosses[0]].name)"),s.J("$('shopInfo').textContent"));
    s("$('shopInfo').querySelector('.x').click()");ok('   × closes it',s.J("$('shopInfo').hidden&&!COUNTER.card()"));
    ok('no page errors (cards)',!s.errs.length,s.errs);}
  // ---------- a first-time player's first shop: no balls, no gear, no Reroll; a shop with nothing on offer ----------
  {const s=openGame('?sf=1&progress=on&tips=off');await wait(300);allErrs.push(s.errs);
    s("run.game=0;startGame();g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[999];g.frame=5;g.mode='over';endGame();$('winNext').click()");
    ok('a first-time player: the gate opens no balls and no gear, and the counter leaves out the rack of balls and gear and the gear shelf; no Reroll',s.J("!PROGOFF&&!$('shop').hidden&&run.ballOffers.length===0&&!run.gearOffer&&!document.querySelector('#shop .rail')&&!document.querySelector('#shop .case')&&!document.querySelector('#shop .gshelf')&&$('shopReroll').hidden"),s.J("[PROGOFF,run.ballOffers.length,!!run.gearOffer,$('shopReroll').hidden]"));
    ok('   the dish takes the rack\'s room',s.J("COUNTER.at('dish').w>300"),s.J("COUNTER.at('dish')"));
    s("run.pinOffers=[];run.powOffers=[];run.ballOffers=[];run.gearOffer=null;composeOffers();showShop()");
    ok('nothing on offer: the counter still draws, empty',s.J("!document.querySelector('#shop .pc[data-k=\"pin\"]')&&!document.querySelector('#shop .pc[data-k=\"pow\"]')&&document.querySelectorAll('#shop .pc[data-k=\"rack\"]').length===10"));
    ok('no page errors (first shop, empty shop)',!s.errs.length,s.errs);}
  // ---------- a reload in the shop: the counter again, no Undo ----------
  {const s=await shop();label(s,'pin',1,['spot',2]);const save=s.J("localStorage.getItem('advten-save')");
    const t=openGame('?sf=1&look=rec',{'advten-save':save});await wait(400);allErrs.push(t.errs);
    ok('reopened at the shop: the counter, the bought pin on the rack, the sold offer gone, Undo off',t.J("!$('shop').hidden&&run.rack[2].t==='huddle'&&!document.querySelector('#shop .pc[data-k=\"pin\"][data-i=\"1\"]')&&document.querySelectorAll('#shop .pc[data-k=\"rack\"]').length===10&&$('shopUndo').disabled&&shopUndo()==='none'"));
    ok('   the save is the old format: no new run fields',t.J("Object.keys(JSON.parse(localStorage.getItem('advten-save')).run).every(k=>!/undo|held|counter/i.test(k))"));}
  // ---------- first-time tips: the dot on a power never held ----------
  {const s=await shop('?sf=1&look=rec&tips=on');ok('a power never held carries the dot on its ring',s.J("TIPS.off===false&&document.querySelectorAll('#shop .tnew').length>=1"),s.J("document.querySelectorAll('#shop .tnew').length"));
    s("ctap('pow',0)");ok('   its card marks it seen',s.J("!!TIPS.seen['pw:'+run.powOffers[0].t]"));
    s("TIPS.seen={};tipsShop()");ok('   the first shop\'s tip (faint rings, then a ring from the dish) runs without error',!s.errs.length,s.errs);}
  // ---------- the art ----------
  {const s=openGame('?sf=1');await wait(300);allErrs.push(s.errs);
    ok('every gear piece has its 26x26 drawing and its base row (GEARFINE)',s.J("Object.keys(GEAR).every(k=>/^data:image\\/png/.test(GEARFINE[k]||'')&&GEARFINEB[k]>=0)"),s.J("Object.keys(GEAR).filter(k=>!GEARFINE[k])"));
    const {loadImage,createCanvas}=require('@napi-rs/canvas');const ref=JSON.parse(fs.readFileSync(path.join(__dirname,'power-rings/ring-lit.json'),'utf8'));
    const px=async u=>{const im=await loadImage(u),c=createCanvas(im.width,im.height),q=c.getContext('2d');q.drawImage(im,0,0);return{w:im.width,h:im.height,d:q.getImageData(0,0,im.width,im.height).data};};
    let same=0,tot=0;const bad=[];for(const z of ['28','24'])for(const k of Object.keys(ref[z])){tot++;const a=await px(ref[z][k]),b=await px(s.J(`ringArt(${JSON.stringify(k)},${z})`));
      if(a.w===b.w&&a.h===b.h&&a.d.every((v,i)=>v===b.d[i]))same++;else bad.push(z+':'+k);}
    ok(`the powers' rings (ringArt) match the power-rings study's Coloured edge, lit rim (tools/power-rings/ring-lit.json) pixel for pixel (${same}/${tot})`,same===tot&&tot>0,bad);
    ok('a pin on the counter is bigPin at H40, 18x46',s.J("(()=>{const sp=bigPin(40,'p5',[]);return sp.w===18&&sp.h===46;})()"));}
  const errs=allErrs.flat();
  if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
  console.log(`${n} checks, ${fails} failed`);process.exit(fails||errs.length?1:0);})();
