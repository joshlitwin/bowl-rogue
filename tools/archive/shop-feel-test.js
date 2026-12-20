var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Shop feel lab, round 2 (labs/archive/shop-feel/): plays each take's drops in headless Chrome and checks the state after each.
// usage: node tools/shop-feel-test.js [W H] [touch]
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const path=require('path');
const W=+process.argv[2]||390,H=+process.argv[3]||700,touch=process.argv.includes('touch');let fails=0;const ok=(m,c,x)=>{console.log((c?'ok   ':'FAIL ')+m+(c?'':'  '+JSON.stringify(x)));if(!c)fails++;};
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
 await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+path.join(__dirname,'../labs/archive/shop-feel/index.html'),{waitUntil:'load'});
 const st=()=>p.evaluate(()=>JSON.parse(JSON.stringify(__sf.S)));const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const ctr=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},sel);
 const drag=async(a,z)=>{if(!a||!z)return false;if(touch){await p.touchscreen.touchStart(a.x,a.y);for(let i=1;i<=12;i++){await p.touchscreen.touchMove(a.x+(z.x-a.x)*i/12,a.y+(z.y-a.y)*i/12);await wait(16);}await wait(120);await p.touchscreen.touchEnd();}
   else{await p.mouse.move(a.x,a.y);await p.mouse.down();for(let i=1;i<=12;i++){await p.mouse.move(a.x+(z.x-a.x)*i/12,a.y+(z.y-a.y)*i/12);await wait(16);}await wait(120);await p.mouse.up();}await wait(260);return true;};
 const tap=async q=>{if(touch)await p.touchscreen.tap(q.x,q.y);else await p.mouse.click(q.x,q.y);await wait(200);};
 const spot=i=>ctr(`#rack .rp[data-spot="${i}"] img`);
 for(const take of ['rows','shelves','counter']){await p.evaluate(()=>document.getElementById('reset').click());await p.evaluate(t=>document.querySelector(`#takes button[data-t="${t}"]`).click(),take);await wait(100);
   await drag(await ctr('.pc[data-k="pin"][data-i="1"]'),await spot(0));let s=await st();ok(`${take}: a shop pin dropped on a pin replaces it and keeps its powers, $4`,s.rack[0].t==='huddle'&&s.rack[0].pw.join()==='spark'&&s.cash===21,s.cash);
   await tap(await ctr('#undo'));s=await st();ok(`${take}: Undo puts it back`,s.rack[0].t==='plain'&&s.cash===25);
   await drag(await ctr('.pc[data-k="pin"][data-i="0"]'),await spot(4));s=await st();ok(`${take}: the Runner onto the Runner levels it up, $6`,s.rack[4].lv===2&&s.cash===19);
   await drag(await ctr('.pc[data-k="pow"][data-i="0"]'),await spot(1));s=await st();ok(`${take}: a power dropped on a pin fits it, $5`,s.rack[1].pw.join()==='lantern'&&s.cash===14);
   await drag(await spot(4),await spot(0));s=await st();ok(`${take}: two rack pins swap, free`,s.rack[0].t==='runner'&&s.rack[4].t==='plain'&&s.cash===14);
   await drag(await ctr('.pc[data-k="pin"][data-i="2"]'),{x:W/2,y:20});s=await st();ok(`${take}: dropped nowhere, back home, nothing paid`,!s.pins[2].sold&&s.cash===14);
   await drag(await ctr('.pc[data-k="ball"][data-i="1"]'),await ctr('#rack'));s=await st();ok(`${take}: a ball dragged to the rack is bought, $5`,s.ball==='small'&&s.cash===9);
   await tap(await spot(0));const ring=await ctr('#card .pc[data-k="ring"]'),sell=await ctr('#card .sell');ok(`${take}: a tap on a rack pin opens its card with its powers`,!!ring&&!!sell);
   await drag(ring,sell);s=await st();ok(`${take}: a power dragged from the card into Sell sells it (Quick growth +$2)`,s.rack[0].pw.join()==='head'&&s.cash===11,s.cash);
   ok(`${take}: no scrolling`,await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight));}
 ok('no page errors',!errs.length,errs);console.log(fails?fails+' failed':'all passed');await b.close();})();
