// Round 5 (5 December): the shop's new order and drag to place, in headless Chrome at 360x600, 390x700 and 390x844.
// The set-up is tools/shop-play.js's (a returning player in the shop before game 5: Runner, Huddle, Burner; Lantern, Bomb, Slow; $25; a Runner on the 5 pin).
// Checks: the rows read Balls and Gear, Powers, Pins, rack, buttons (?shop=classic: the old order) with no scrolling; a shop pin dragged onto a rack pin opens the
// same preview as a tap and charges nothing; dropped off the rack, it cancels; a power dropped on a pin opens Fit, and Fit buys; on a full pin, the full-slots line;
// the Runner copy dragged onto the Runner opens Level up, its target marked gold while dragging; tap-then-tap still works; a rack pin's own drag still swaps spots.
// Pointer input is the mouse and Chrome's touch emulation (touchscreen); real touch on a phone, iOS Safari above all, is not covered.
// usage: node tools/shop-drag-test.js     env SHOTS=<dir> saves a still of each drag
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE='file://'+path.join(__dirname,'..','labs/advancing-ten-pin/index.html');
const src=fs.readFileSync(path.join(__dirname,'shop-play.js'),'utf8');
const SEED=eval('('+src.slice(src.indexOf('const SEED=')+11,src.indexOf('// this run so far')).trim().replace(/;$/,'')+')');
const c0=src.indexOf('const SETUP=`')+13,SETUP=src.slice(c0,src.indexOf('})()`;',c0)+4);
const SHOTS=process.env.SHOTS;if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
let fails=0;const ok=(n,v,note)=>{console.log((v?'ok   ':'FAIL ')+n+(!v&&note!==undefined?'  '+JSON.stringify(note):''));if(!v)fails++;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files'],ignoreDefaultArgs:['--enable-automation']});
  const errs=[];
  async function shop(w,h,qs){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:1,hasTouch:false});p.on('pageerror',e=>errs.push(String(e)));
    await p.evaluateOnNewDocument(SEED);await p.goto(PAGE+(qs||''),{waitUntil:'load'});await wait(500);await p.evaluate(SETUP);await wait(400);return p;}
  const ctr=(p,sel)=>p.evaluate(s=>{const e=typeof s==='string'?document.querySelector(s):null;if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];},sel);
  const pinAt=(p,i)=>p.evaluate(i=>{const el=$('shopMap'),r=el.getBoundingClientRect(),h=el._hit.find(h=>h.i===i);return[r.left+h.x,r.top+h.y];},i);
  const offer=(p,t)=>p.evaluate(t=>{const o=run.offers.find(o=>o.t===t);const e=document.querySelector(`#shop .offer[data-oi="${run.offers.indexOf(o)}"]`),r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];},t);
  async function drag(p,a,z,mid){await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let k=1;k<=12;k++){await p.mouse.move(a[0]+(z[0]-a[0])*k/12,a[1]+(z[1]-a[1])*k/12);await wait(25);}if(mid)await mid();await p.mouse.up();await wait(250);}
  const S=(p)=>p.evaluate(()=>({cash:run.cash,pending:pending&&pending.t,REPL,FITAT,sel,ghost:!!document.querySelector('.sghost'),txt:$('shopInfo').hidden?'':$('shopInfo').innerText.replace(/\s+/g,' ')}));
  for(const [w,h] of [[360,600],[390,700],[390,844]]){const tag=w+'x'+h;
    // the order, no scrolling
    for(const qs of ['','?shop=classic']){const p=await shop(w,h,qs);
      const o=await p.evaluate(()=>{const box=$('shop').firstElementChild,T=s=>box.querySelector(s).getBoundingClientRect().top;return{t:[T('.shead'),T('.trays'),T('.wtray'),T('.ptray'),T('#shopDeck'),T('.row')],scroll:document.documentElement.scrollHeight>innerHeight+1||box.scrollHeight>box.clientHeight+1,
        tags:[...box.querySelectorAll('.ttag')].filter(e=>e.offsetParent).map(e=>e.textContent),bottom:box.querySelector('.row').getBoundingClientRect().bottom<=innerHeight};});
      if(!qs)ok(`${tag}: top to bottom: header, Balls and Gear, Powers, Pins (right above the rack), rack, buttons; row labels kept; no scrolling`,o.t.every((v,i)=>!i||v>o.t[i-1])&&!o.scroll&&o.bottom&&o.tags.join()==='Balls,Gear,Powers,Pins',o);
      else ok(`${tag}: ?shop=classic keeps the old order (Pins, Powers, Balls and Gear), no scrolling`,o.t[3]<o.t[2]&&o.t[2]<o.t[1]&&o.t[1]<o.t[4]&&!o.scroll&&o.bottom,o);
      await p.close();}
    {const p=await shop(w,h);const c=await S(p);
      // a pin dragged onto a plain rack pin: rings while dragging, a ghost, then the Place preview, nothing paid
      let mid={};await drag(p,await offer(p,'huddle'),await pinAt(p,2),async()=>{mid=await p.evaluate(()=>({ghost:!!document.querySelector('.sghost'),rings:$('shopMap').classList.contains('place'),drop:[...$('shopMap').querySelectorAll('.spot.drop')].map(b=>+b.dataset.i)}));if(SHOTS)await p.screenshot({path:path.join(SHOTS,tag+'-drag-pin.png')});});
      ok(`${tag}: dragging a shop pin: a ghost follows, the rack's rings light, the pin under the finger is outlined`,mid.ghost&&mid.rings&&mid.drop.join()==='2',mid);
      let s=await S(p);ok(`${tag}:   dropped on a plain pin: the Place preview for that pin, nothing paid, the ghost gone`,s.REPL===2&&s.cash===c.cash&&s.pending==='huddle'&&!s.ghost&&/Place \$4/.test(s.txt),s);
      if(SHOTS)await p.screenshot({path:path.join(SHOTS,tag+'-drop-pin.png')});
      await p.click('#shopRepl');await wait(200);s=await S(p);ok(`${tag}:   Place then buys it, as after a tap`,s.cash===c.cash-4&&await p.evaluate(()=>run.rack[2].t==='huddle'),s);
      // dropped off the rack: cancelled
      await drag(p,await offer(p,'burner'),await ctr(p,'.wtray'));s=await S(p);ok(`${tag}: a pin dropped off the rack: cancelled, nothing paid, nothing picked`,s.pending===null&&s.REPL===null&&s.cash===c.cash-4&&!s.ghost,s);
      // the copy onto its own type: Level up preview, gold while dragging
      await drag(p,await offer(p,'runner'),await pinAt(p,4),async()=>{mid=await p.evaluate(()=>[...$('shopMap').querySelectorAll('.spot.lvdrop')].map(b=>+b.dataset.i));});
      s=await S(p);ok(`${tag}: the Runner dragged onto the Runner: marked gold while over it, then the Level up preview, nothing paid`,mid.join()==='4'&&s.REPL===4&&/L1 → L2/.test(s.txt)&&/Growth 4 → 5/.test(s.txt)&&/Pay \$6/.test(s.txt)&&s.cash===c.cash-4,[mid,s]);
      await p.evaluate(()=>{pending=null;REPL=null;sel=null;showShop();});
      // a power dropped on a pin: Fit preview, nothing paid; Fit buys
      await drag(p,await offer(p,'slow'),await pinAt(p,6));s=await S(p);
      ok(`${tag}: a power dropped on a pin: that pin's card with the power added and Fit $3, nothing paid`,s.FITAT===6&&/Fit \$3/.test(s.txt)&&/Slow/.test(s.txt)&&s.cash===c.cash-4,s);
      if(SHOTS)await p.screenshot({path:path.join(SHOTS,tag+'-drop-power.png')});
      await p.click('#shopFit');await wait(200);s=await S(p);ok(`${tag}:   Fit buys it onto that pin`,s.cash===c.cash-7&&await p.evaluate(()=>pwOf(run.rack[6]).join()==='slow'),s);
      // onto a full pin: the full-slots line, nothing bought
      await p.evaluate(()=>{run.rack[7].pw=['quick','quick','quick'];showShop();});
      await drag(p,await offer(p,'lantern'),await pinAt(p,7));s=await S(p);ok(`${tag}: a power dropped on a full pin: "All three slots are full", nothing bought`,/All three slots are full/.test(s.txt)&&s.cash===c.cash-7&&!s.pending,s);
      // tap then tap still works
      await p.mouse.click(...await offer(p,'bomb'));await wait(150);await p.mouse.click(...await pinAt(p,9));await wait(200);s=await S(p);
      ok(`${tag}: tap a power, then tap a pin: bought at once, as before`,s.cash===c.cash-12&&await p.evaluate(()=>pwOf(run.rack[9]).join()==='bomb'),s);
      // a rack pin's drag still swaps spots, and starts no shop drag
      await p.evaluate(()=>{pending=null;sel=null;showShop();});const before=await p.evaluate(()=>[run.rack[4].t,run.rack[3].t]);
      await drag(p,await pinAt(p,4),await pinAt(p,3),async()=>{mid=await p.evaluate(()=>({sd:!!SDRAG,ghost:!!document.querySelector('.sghost'),pend:!!pending}));});
      const after=await p.evaluate(()=>[run.rack[4].t,run.rack[3].t]);s=await S(p);
      ok(`${tag}: dragging a rack pin onto another still swaps them, with no shop drag and nothing picked`,after[0]===before[1]&&after[1]===before[0]&&!mid.sd&&!mid.ghost&&!mid.pend&&s.cash===c.cash-12,[before,after,mid]);
      // a finger (Chrome's touch emulation): drag a power onto a pin
      await p.close();}
    {const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:1,hasTouch:true,isMobile:true});p.on('pageerror',e=>errs.push(String(e)));await p.evaluateOnNewDocument(SEED);await p.goto(PAGE,{waitUntil:'load'});await wait(500);await p.evaluate(SETUP);await wait(400);
      const a=await offer(p,'lantern'),z=await pinAt(p,2),c=await S(p);await p.touchscreen.touchStart(a[0],a[1]);for(let k=1;k<=10;k++){await p.touchscreen.touchMove(a[0]+(z[0]-a[0])*k/10,a[1]+(z[1]-a[1])*k/10);await wait(30);}await p.touchscreen.touchEnd();await wait(300);
      const s=await S(p);ok(`${tag}: with touch emulation, a power dragged onto a pin opens Fit, nothing paid`,s.FITAT===2&&s.cash===c.cash,s);await p.close();}}
  ok('no page errors',errs.length===0,errs.slice(0,3));
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
