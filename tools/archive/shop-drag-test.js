var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Round 5 (5 December), carried over to the Pro shop counter (8 December, docs/design/shop-final/PORT.md): the shop's order and drag in headless Chrome
// at 360x600, 390x700 and 390x844, as a returning player (tools/shop-play.js's set-up: Runner, Huddle, Burner; Lantern, Bomb, Slow; $25; a Runner on the 5 pin).
// Checks: top to bottom the top bar, the counter, your rack, the buttons, with no scrolling; a shop pin dragged onto a rack pin says what the drop does
// in the readout and buys on the drop (Undo takes it back); dropped off the rack, it goes back; the Runner copy over the Runner reads Level up, its faint
// ring gold; a power dropped on a pin buys it (Fit); over a full pin, Full; a tap only opens a card (nothing bought); a rack pin's drag swaps spots; a finger
// (touch emulation) buys a power the same way. (?shop=classic, the old order, went with the old shop.)
// Pointer input is the mouse and Chrome's touch emulation (touchscreen); real touch on a phone, iOS Safari above all, is not covered.
// usage: node tools/shop-drag-test.js     env SHOTS=<dir> saves a still of each drag
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE='file://'+path.join(__dirname,'..','labs/advancing-ten-pin/index.html')+'?sf=1';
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
  // a rack pin's body: where to press it, and since 9 December (Josh's drop-lab pick) where the finger goes to drop on it (a drop lands under the finger)
  const pinAt=(p,i,pow)=>p.evaluate((i,pow)=>{const r=document.querySelector('#shop .pc[data-k="rack"][data-i="'+i+'"] img').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6,f:[r.left+r.width/2,r.top+r.height*.6]};},i,pow);
  const offer=(p,t)=>p.evaluate(t=>{const o=run.offers.find(o=>o.t===t),k=o.kind,i=(k==='pin'?run.pinOffers:k==='pow'?run.powOffers:run.ballOffers).indexOf(o);const e=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"] img`),r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];},t);
  async function drag(p,a,z,mid){await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let k=1;k<=12;k++){await p.mouse.move(a[0]+(z[0]-a[0])*k/12,a[1]+(z[1]-a[1])*k/12);await wait(25);}if(mid)await mid();await p.mouse.up();await wait(350);}
  const S=(p)=>p.evaluate(()=>({cash:run.cash,held:!!$('scHeld'),undo:!$('shopUndo').disabled,card:COUNTER.card(),txt:$('shopInfo').hidden?'':$('shopInfo').innerText.replace(/\s+/g,' ')}));
  const MID=p=>p.evaluate(()=>({held:!!$('scHeld'),label:$('scHead').classList.contains('held')?$('scLabel').textContent:null,gold:$('shopRead').classList.contains('gold'),hold:__sf.hold(),tgt:__sf.target()&&__sf.target().i}));
  for(const [w,h] of [[360,600],[390,700],[390,844]]){const tag=w+'x'+h;
    {const p=await shop(w,h);
      const o=await p.evaluate(()=>{const T=id=>$(id).getBoundingClientRect();return{t:['scHead','scScene','shopDeck','scFoot'].map(id=>T(id).top),scroll:document.documentElement.scrollHeight>innerHeight||scrollY>0,bottom:T('scFoot').bottom<=innerHeight};});
      ok(`${tag}: top to bottom: the top bar, the counter, your rack, the buttons; no scrolling`,o.t.every((v,i)=>!i||v>o.t[i-1])&&!o.scroll&&o.bottom,o);
      const c=await S(p);
      // a pin dragged onto a plain rack pin: in hand, faint rings, the readout; the drop buys it
      let mid={};let z=await pinAt(p,2);await drag(p,await offer(p,'huddle'),z.f,async()=>{mid=await MID(p);});
      ok(`${tag}: dragging a shop pin: it is in hand, the rack's faint rings show, the readout says "Buy · $4" over the plain pin`,mid.held&&mid.hold&&mid.tgt===2&&mid.label==='Buy · $4',mid);
      let s=await S(p);ok(`${tag}:   dropped: bought at once ($4), the piece settled, Undo lit`,s.cash===c.cash-4&&!s.held&&s.undo&&await p.evaluate(()=>run.rack[2].t==='huddle'),s);
      if(SHOTS)await p.screenshot({path:path.join(SHOTS,tag+'-drop-pin.png')});
      // dropped off the rack: back home
      await drag(p,await offer(p,'burner'),[w/2,30]);s=await S(p);ok(`${tag}: a pin let go off the rack: back home, nothing paid`,s.cash===c.cash-4&&!s.held&&await p.evaluate(()=>!run.pinOffers.find(o=>o.t==='burner').bought),s);
      // the copy over its own type: Level up, gold
      z=await pinAt(p,4);await drag(p,await offer(p,'runner'),z.f,async()=>{mid=await MID(p);});s=await S(p);
      ok(`${tag}: the Runner copy over the Runner: "Level up · $6" in gold, its faint ring gold; the drop levels it`,mid.label==='Level up · $6'&&mid.gold&&mid.hold.lv.join()==='4'&&s.cash===c.cash-10&&await p.evaluate(()=>run.rack[4].lv===2),[mid,s]);
      // a power dropped on a pin: Fit, bought
      z=await pinAt(p,6,true);await drag(p,await offer(p,'slow'),z.f,async()=>{mid=await MID(p);});s=await S(p);
      ok(`${tag}: a power dropped on a pin: "Buy · $3", bought onto that pin`,mid.label==='Buy · $3'&&s.cash===c.cash-13&&await p.evaluate(()=>pwOf(run.rack[6]).join()==='slow'),[mid,s]);
      if(SHOTS)await p.screenshot({path:path.join(SHOTS,tag+'-drop-power.png')});
      // onto a full pin: Full, nothing bought
      await p.evaluate(()=>{run.rack[7].pw=['quick','quick','quick'];showShop();});z=await pinAt(p,7,true);
      await drag(p,await offer(p,'lantern'),z.f,async()=>{mid=await MID(p);});s=await S(p);ok(`${tag}: a power over a full pin: "No room", let go: back home, nothing bought`,mid.label==='No room'&&s.cash===c.cash-13,[mid,s]);
      // a tap only reads
      await p.mouse.click(...await offer(p,'bomb'));await wait(150);s=await S(p);ok(`${tag}: a tap on a power opens its card, nothing bought`,s.card&&s.card.k==='pow'&&/Bomb/.test(s.txt)&&s.cash===c.cash-13,s);
      z=await pinAt(p,9);await p.mouse.click(z.x,z.y);await wait(200);s=await S(p);
      ok(`${tag}:   then a tap on a pin opens that pin's card; still nothing bought`,s.card&&s.card.k==='rack'&&s.card.i===9&&s.cash===c.cash-13&&await p.evaluate(()=>!pwOf(run.rack[9]).length),s);
      // a rack pin's drag swaps spots
      const before=await p.evaluate(()=>[run.rack[4].t,run.rack[3].t]);z=await pinAt(p,3);const a=await pinAt(p,4);
      await drag(p,[a.x,a.y],z.f,async()=>{mid=await MID(p);});const after=await p.evaluate(()=>[run.rack[4].t,run.rack[3].t]);s=await S(p);
      ok(`${tag}: dragging a rack pin onto another swaps them ("Trade places", free)`,mid.label==='Trade places'&&after[0]===before[1]&&after[1]===before[0]&&s.cash===c.cash-13,[before,after,mid]);
      await p.close();}
    {const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:1,hasTouch:true,isMobile:true});p.on('pageerror',e=>errs.push(String(e)));await p.evaluateOnNewDocument(SEED);await p.goto(PAGE,{waitUntil:'load'});await wait(500);await p.evaluate(SETUP);await wait(400);
      const a=await offer(p,'lantern'),z=(await pinAt(p,2,true)).f,c=await S(p);await p.touchscreen.touchStart(a[0],a[1]);for(let k=1;k<=10;k++){await p.touchscreen.touchMove(a[0]+(z[0]-a[0])*k/10,a[1]+(z[1]-a[1])*k/10);await wait(30);}await p.touchscreen.touchEnd();await wait(400);
      const s=await S(p);ok(`${tag}: with touch emulation, a power dragged onto a pin buys it there`,s.cash===c.cash-5&&await p.evaluate(()=>pwOf(run.rack[2]).join()==='lantern'),s);await p.close();}}
  ok('no page errors',errs.length===0,errs.slice(0,3));
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
