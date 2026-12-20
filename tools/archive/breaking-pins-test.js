var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Breaking pins lab (9 December; docs/design/breaking-pins/): ?breaking=rental|loaner|wear in the game, through the page's code under jsdom.
// Drags are synthetic pointer events (tools/counter-lib.js); real touch is not exercised.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');let n=0,fails=0;const {DRIVE}=require('../counter-lib.js');
const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
const open=q=>{const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'+q});return{ev:s=>dom.window.eval(s),errs};};
// to the first shop, $99, a Runner on the 5 pin; the offers rolled again so the lab marks them
const SHOP=`(()=>{if(!$('intro').hidden)$('introGo').click();run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}
  run.cash=99;run.rack[4]=newItem('runner');rollPins();composeOffers();showShop();})();`+DRIVE;
const next=`(()=>{run.bought=true;skipAsk=true;$('shopNext').click();if(!$('intro').hidden)$('introGo').click();})()`;
const toShop=`(()=>{run.target=1;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}})()`;
const wait=ms=>new Promise(z=>setTimeout(z,ms));
setTimeout(async()=>{
  {const {ev,errs}=open('');ev(SHOP);
    ok('without ?breaking= nothing changes: no offer breaks, no dashed tag',ev("!BRKQ&&run.pinOffers.every(o=>!o.brk&&!o.brkF)&&!document.querySelector('#shop .ntag.brk')"));
    ok('  no page errors',!errs.length,errs);}
  {const {ev,errs}=open('?breaking=rental');ev(SHOP);
    const o=JSON.parse(ev('JSON.stringify(run.pinOffers)'));
    ok('rental: the last shop pin is a rental, half price (at least $2), for 3 games; the others are not',o[2].brk===3&&o[2].cost===Math.max(2,Math.ceil(+ev(`PINS['${o[2].t}'].cost`)/2))&&!o[0].brk&&!o[1].brk,o);
    ok('  its name tag is dashed and carries the 3',ev("(()=>{const e=document.querySelector('#shop .ntag.brk');return !!e&&/· 3$/.test(e.textContent);})()"));
    ok('  its card says half price and plain again after 3 games',/Half price\. Plain again after 3 games\./.test(ev("ctap('pin',2);$('shopInfo').textContent")));
    ev(`run.pinOffers[2]=Object.assign(run.pinOffers[2],{t:'runner',name:PINS.runner.name});composeOffers();showShop();`);
    const r=JSON.parse(ev(`JSON.stringify(cdrag('pin',2,['spot',4],'cancel'))`));
    ok('  a rental Runner held over your Runner reads Replace, not Level up',/^Replace/.test(r.label||''),r);
    await wait(300);ev(`cdrag('pin',2,['spot',4])`);await wait(300);
    ok('  dropped: your Runner is now the rental (L1, 3 games), paid',ev("run.rack[4].t==='runner'&&run.rack[4].brk===3&&LVL(run.rack[4])===1&&run.cash===99-run.pinOffers[2].cost"));
    ok('  its rack card says plain again after 3 more games',/Plain again after 3 more games\./.test(ev("ctap('rack',4);$('shopInfo').textContent")));
    ev(next);ok('  next game: 2 games left',ev('run.rack[4].brk===2&&run.rack[4].t==="runner"'));
    ev(toShop);ev(next);ok('  then 1',ev('run.rack[4].brk===1'));
    ev(toShop);ev(next);ok('  then plain again, powers kept, the log says so',ev("run.rack[4].t==='plain'&&!run.rack[4].brk&&/Runner pin is plain again/.test(run.offerNote)"),JSON.parse(ev('JSON.stringify({it:run.rack[4],game:run.game,seen:run.seen.slice(-3),shop:!$("shop").hidden,claw:!$("claw").hidden})')));
    ok('  the save keeps a rental',(()=>{ev(`run.rack[2]=Object.assign(newItem('anchor'),{brk:2});saveRun('shop');`);return ev("JSON.parse(localStorage.getItem(SAVE)).run.rack[2].brk===2");})());
    ok('  no page errors',!errs.length,errs);}
  {const {ev,errs}=open('?breaking=loaner');ev(SHOP);
    const o=JSON.parse(ev('JSON.stringify(run.pinOffers[2])'));
    ok('loaner: the last shop pin comes at L2 for full price, 3 games',o.brk===3&&o.lv2===1&&o.cost===+ev(`PINS['${o.t}'].cost`),o);
    ev(`cdrag('pin',2,['spot',0])`);await wait(300);
    ok('  dropped on a plain pin: L2, 3 games',ev("LVL(run.rack[0])===2&&run.rack[0].brk===3"));
    ok('  no page errors',!errs.length,errs);}
  {const {ev,errs}=open('?breaking=wear');ev(SHOP);
    const o=JSON.parse(ev('JSON.stringify(run.pinOffers)'));
    ok('wear: every shop pin is $1 off (at least $2) and plain again after 6 falls',o.every(x=>x.brkF===6&&x.cost===Math.max(2,+ev(`PINS['${x.t}'].cost`)-1)),o);
    ev(`cdrag('pin',0,['spot',0])`);await wait(300);
    ok('  bought: 6 falls on the pin',ev('run.rack[0].brkF===6'));
    const t=ev('run.rack[0].t');
    ev(`(()=>{const r={notes:[]};for(let k=0;k<5;k++)famAfter([{item:run.rack[0]}],r);window.__r=r;})()`);
    ok('  five falls: 1 left, still a '+t,ev(`run.rack[0].brkF===1&&run.rack[0].t==='${t}'`));
    ev(`famAfter([{item:run.rack[0]}],__r)`);
    ok('  the sixth: plain again, with a note on the ball',ev("run.rack[0].t==='plain'&&!run.rack[0].brkF&&__r.notes.some(x=>/plain again/.test(x))"));
    ok('  no page errors',!errs.length,errs);}
  console.log(`${n} checks, ${fails} failed`);process.exit(fails?1:0);},300);
