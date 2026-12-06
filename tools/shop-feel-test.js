const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
const FONTS='/tmp/gamefonts/node_modules/@fontsource';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const W=+process.argv[2]||390,H=+process.argv[3]||700,touch=process.argv[4]==='touch';let n=0,fails=0;const ok=(m,c,x)=>{console.log((c?'ok   ':'FAIL ')+m+(c?'':'  '+JSON.stringify(x)));if(!c)fails++;};
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,hasTouch:touch,isMobile:touch});await p.setRequestInterception(true);
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
 await p.goto('file://'+path.join(__dirname,'../labs/shop-feel/index.html'),{waitUntil:'load'});await p.evaluate(()=>{localStorage.clear();document.fonts.ready});await new Promise(r=>setTimeout(r,300));
 const shot=async nm=>p.screenshot({path:`/tmp/sf/f-${W}${touch?'t':''}-${String(++n).padStart(2,'0')}-${nm}.png`});
 const st=()=>p.evaluate(()=>JSON.parse(JSON.stringify({cash:__sf.S.cash,rack:__sf.S.rack,shop:{pins:__sf.S.shop.pins.map(o=>o.t+(o.sold?'*':'')),pows:__sf.S.shop.pows.map(o=>o.t+(o.sold?'*':''))},ball:__sf.S.ball,moves:__sf.S.moves})));
 const Lx=await p.evaluate(()=>{const L=__sf.L();return{pin:L.shopPin,pow:L.shopPow,ball:L.shopBall,spot:L.spot.map(s=>({x:s.x,y:s.y,h:s.el._h})),deckT:L.deckT,sell:L.sell,s:L.s}});
 const drag=async(a,b2,steps=14)=>{if(touch){await p.touchscreen.touchStart(a.x,a.y);for(let i=1;i<=steps;i++){await p.touchscreen.touchMove(a.x+(b2.x-a.x)*i/steps,a.y+(b2.y-a.y)*i/steps);await new Promise(r=>setTimeout(r,16));}await new Promise(r=>setTimeout(r,150));await p.touchscreen.touchEnd();}
   else{await p.mouse.move(a.x,a.y);await p.mouse.down();for(let i=1;i<=steps;i++){await p.mouse.move(a.x+(b2.x-a.x)*i/steps,a.y+(b2.y-a.y)*i/steps);await new Promise(r=>setTimeout(r,16));}await new Promise(r=>setTimeout(r,150));await p.mouse.up();}await new Promise(r=>setTimeout(r,1000));};
 const tap=async q=>{if(touch)await p.touchscreen.tap(q.x,q.y);else await p.mouse.click(q.x,q.y);await new Promise(r=>setTimeout(r,500));};
 const body=i=>({x:Lx.spot[i].x,y:Lx.spot[i].y-Lx.spot[i].h*.5});
 // 1 Huddle onto the plain pin with Spark (spot 1): replaces, keeps Spark, $4
 await drag({x:Lx.pin[1].x,y:Lx.pin[1].y-30},body(0));let s=await st();await shot('huddle');
 ok('a shop pin dropped on a pin replaces it, keeps its powers, $4',s.rack[0].t==='huddle'&&s.rack[0].pw.join()==='spark'&&s.cash===21,s);
 // 2 undo
 await tap(await p.evaluate(()=>{const r=document.getElementById('undo').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}));s=await st();ok('Undo puts it back',s.rack[0].t==='plain'&&s.cash===25,s);
 // 3 Lantern onto the Twin (spot 2)
 await drag({x:Lx.pow[0].x,y:Lx.pow[0].y-12},body(1));s=await st();await shot('lantern');ok('a power dropped on a pin fits it, $5',s.rack[1].pw.join()==='lantern'&&s.cash===20,s);
 // 4 swap: drag the Runner (spot 5) onto the head pin (spot 1)
 await drag(body(4),body(0));s=await st();await shot('swap');ok('a rack pin dropped on another swaps them, free',s.rack[0].t==='runner'&&s.rack[4].t==='plain'&&s.rack[4].pw.join()==='spark'&&s.cash===20,s);
 // 5 drop nowhere: Burner to the top bar → back home
 await drag({x:Lx.pin[2].x,y:Lx.pin[2].y-30},{x:W/2,y:20});s=await st();ok('dropped nowhere, it goes home, nothing paid',s.shop.pins[2]==='burner'&&s.cash===20,s);
 // 6 the Big ball down to the deck
 await drag({x:Lx.ball[0].x,y:Lx.ball[0].y-10},{x:W/2,y:Lx.deckT+60});s=await st();await shot('ball');ok('a ball dragged to the rack is bought',s.ball==='big'&&s.cash===14,s);
 // 7 tap the head pin (now the Runner with powers): its card, with its rings
 await tap(body(0));await shot('card');const rings=await p.evaluate(()=>[...document.querySelectorAll('#card .mine')].map(e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,k:e.dataset.k}}));
 ok('a tap opens the pin\'s card with its rings',rings.length===2&&!await p.evaluate(()=>document.getElementById('card').hidden),rings);
 // 8 drag a ring from the card to Sell
 if(rings[1]){await drag(rings[1],{x:Lx.sell.l+Lx.sell.w/2,y:Lx.sell.t+Lx.sell.h/2});s=await st();await shot('sell');ok('a ring dragged from the card to Sell sells it (Head start +$3)',s.rack[0].pw.join()==='quick'&&s.cash===17,s);}
 // 9 ring from card onto another pin: move $1
 await tap(body(0));const r2=await p.evaluate(()=>[...document.querySelectorAll('#card .mine')].map(e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}));
 if(r2[0]){await drag(r2[0],body(8));s=await st();await shot('move');ok('a ring dragged from the card to a pin moves it, $1',s.rack[8].pw.join()==='quick'&&s.cash===16&&s.moves===1,s);}
 // 10 reroll
 await tap(await p.evaluate(()=>{const r=document.getElementById('roll').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}));await new Promise(r=>setTimeout(r,900));s=await st();await shot('reroll');ok('Reroll: $2, a new counter',s.cash===14,s);
 ok('no scrolling',await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth));
 ok('no page errors',!errs.length,errs);console.log(fails?fails+' failed':'all passed');await b.close();})();
