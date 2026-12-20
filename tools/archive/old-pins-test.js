var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// 18 December, 17:22 (Josh, on his phone, friends release v5, with a screenshot of the shop): "Also old pins showing up again".
// His screenshot is the game drawn without the blocks at the end of the page: the pins, the gear icons, the boss crests and the backdrop all in the
// old code-drawn look, the game itself working. That is this page cut short at the gear-icon block (the phone stopped receiving it part way).
// Nothing in the shop's pools or the pin art had changed (checked against 9ba1e5d, the morning before). Since then the page stays hidden until its
// last script (PAGE-WHOLE) has run; a page that ends short loads again once, then offers Reload.
// This test pins:
//   1. the shop's pools: the 55 pins the shop sells (none of the seven gone types), the 16 gear pieces the case offers, no balls on a shelf
//   2. the sprite source: every pin the shop sells is drawn on the counter (bigPin, 40 high) and on the lane (pinKey) from its PINART sprite, 1:1
//   3. the page: the guard is the first script in the body and PAGE-WHOLE the last script of the page, after every art block
//   4. real loads over local HTTP at 390x700 and 360x600: whole (shows, sprite art); cut at the gear icons every time (one reload, then Reload,
//      the game never shown); cut once (the reload shows the whole game, #tlr gone); stalled before the pin art (hidden until it arrives)
// Headless Chrome, not a phone: the cut is a clean early end of the response, which is how a browser sees a dropped page once it gives up.
// usage: node tools/old-pins-test.js   env: PUPPETEER
const fs=require('fs'),path=require('path'),http=require('http');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),FILE=path.join(root,'labs/archive/grown-pins/index.html'),PAGE=fs.readFileSync(FILE);
let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,600):''));if(!c)fails++;};const sleep=ms=>new Promise(r=>setTimeout(r,ms));

const PINS=['anchor','arrow','bench','bomb','breakaway','burner','channel','crown','doubles','duckpin','dwood','echo','edge','encore','fading','forfeit','foul','furnace','fuse',
  'glass','gutter','head','holdover','huddle','king','kick','landslide','lantern','legacy','messenger','mirror','openf','pennant','plate','prize','pull','quick','rake','respot','ringer',
  'rookie','runaway','runner','shield','sleeper','slow','spare','split','tall','target','toll','turkey','twin','veteran','wreath'];
const GONE=['crowd','grudge','peg','rent','savings','spark','trophy'];
const GEAR=['brake','deadwood','deepnet','guard','headline','hothouse','jar','livewood','night','overtime','punch','rebound','rush','seedb','stand','wedges'];

// the page, served from the repo; the game page can be cut (ended early) or held (a pause) at a byte offset
const S=PAGE.toString('utf8'),at=str=>Buffer.byteLength(S.slice(0,S.indexOf(str)),'utf8');
const GEARCUT=(()=>{const i=S.indexOf('// Preview (14 December): the PixelLab gear icons');return Buffer.byteLength(S.slice(0,S.lastIndexOf('<script>',i)),'utf8');})();
const PINCUT=at('<!--PINART-START-->');
let mode={},hits=0;
const srv=http.createServer((req,res)=>{const u=decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if(u==='/labs/archive/grown-pins/index.html'||u==='/labs/archive/grown-pins/'){hits++;res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
    const cut=mode.cut&&(mode.cutTimes==null||hits<=mode.cutTimes)?mode.cut:null;
    if(cut!=null){res.end(PAGE.subarray(0,cut));return;}
    if(mode.hold){res.write(PAGE.subarray(0,mode.hold[0]));setTimeout(()=>res.end(PAGE.subarray(mode.hold[0])),mode.hold[1]);return;}
    res.end(PAGE);return;}
  const f=path.join(root,u);if(f.startsWith(root)&&fs.existsSync(f)&&fs.statSync(f).isFile()){res.writeHead(200);res.end(fs.readFileSync(f));return;}
  res.writeHead(404);res.end();});

(async()=>{
  // ---- 3. the page's shape
  const scripts=[...S.matchAll(/<script[^>]*>/g)].map(m=>m.index),body=S.indexOf('<body');
  ok('the page-whole guard is the first script in the body',scripts.find(i=>i>body)===S.indexOf('<script>',body)&&/The page arrives whole or not at all/.test(S.slice(S.indexOf('<script>',body),S.indexOf('<script>',body)+200)));
  ok('PAGE-WHOLE is the last script of the page, after the pin art and every other block',S.indexOf('<!--PAGE-WHOLE-START-->')>S.indexOf('<!--PINART-END-->')&&scripts[scripts.length-1]>S.indexOf('<!--PAGE-WHOLE-START-->')&&!/<script/.test(S.slice(S.indexOf('<!--PAGE-WHOLE-END-->'))));

  const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${srv.address().port}/labs/archive/grown-pins/index.html`;
  const open=async(w,h)=>{const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1'))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});return p;};
  // the shop counter after game 1 with the five pins and two gear pieces of Josh's screenshot
  const shop=p=>p.evaluate(()=>{run.cash=9;rollOffers();
    run.gearOffer={kind:'gear',t:'wedges',name:GEAR.wedges.name,text:GEAR.wedges.text,cost:GEAR.wedges.cost,bought:false};run.gearOffer2={kind:'gear',t:'jar',name:GEAR.jar.name,text:GEAR.jar.text,cost:GEAR.jar.cost,bought:false};
    run.pinOffers=['spare','fading','slow','channel','bench'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));$('shop').hidden=true;showShop();});
  const state=p=>p.evaluate(()=>({wait:document.documentElement.classList.contains('tlwait'),whole:!!window.TL_WHOLE,missing:window.TL_MISSING||null,art:!!window.PINART_ON,
    btn:!!document.getElementById('tlCut'),hash:location.hash,shown:(()=>{const e=document.getElementById('shop')||document.body.firstElementChild;return getComputedStyle(e).visibility;})()}));

  // ---- 1 and 2: pools and sprite source (whole page)
  {mode={};hits=0;const p=await open(390,700);await p.goto(base+'?guide=off',{waitUntil:'load'});await sleep(500);
    const R=await p.evaluate(()=>{const sold=Object.keys(PINS).filter(k=>pinSold(k)&&labOn('pin',k)).sort(),gone=Object.keys(PINS).filter(k=>PINS[k].gone).sort();
      const G=new Set(),B=new Set(),P=new Set();for(let i=0;i<1500;i++){run.game=i%18;run.gearOffer=null;run.gearOffer2=null;run.ballOffers=[];run.ballStock=[];rollOffers();
        (run.pinOffers||[]).forEach(o=>P.add(o.t));gearOffers().forEach(o=>G.add(o.t));(run.ballOffers||[]).forEach(o=>B.add(o.t));}
      // the counter picture: the PINART shop sprite drawn 1:1 at height 40, centred, on bigPin's base line (a sprite taller than 42 loses its top outline
      // row or two above the canvas, as it did before 18 December: Arrow, Fuse, Huddle, Kickback, Kingpin, Fare, Twin; only rows inside are compared)
      const bad=[],lane=[];for(const k of sold){const I=PINART_PAIR.art(k,'shop'),sp=bigPin(40,k,[]),q=sp.cv.getContext('2d'),x0=Math.round((sp.w-I.width)/2),y0=sp.base-I.height+1;
        const D=q.getImageData(x0,y0,I.width,I.height).data;let diff=0;for(let i=0;i<I.data.length;i+=4)if(y0+Math.floor(i/4/I.width)>=0&&I.data[i+3]>=128&&(D[i]!==I.data[i]||D[i+1]!==I.data[i+1]||D[i+2]!==I.data[i+2]))diff++;if(diff)bad.push(k+':'+diff);
        let L=null;try{const o={pins:{}},key=pinKey(o,k,newItem(k)),c=o.pins[key],J=PINART_PAIR.art(k,'l9');L=c&&c._pa&&c.width===J.width&&c.height===J.height?1:'size';
          if(L===1){const E=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<J.data.length;i++)if(E[i]!==J.data[i]){L='pixels';break;}}}catch(e){L='err '+e.message;}if(L!==1)lane.push(k+':'+L);}
      return{sold,gone,offered:[...P].sort(),gear:[...G].sort(),balls:[...B].sort(),bad,lane,on:!!window.PINART_ON};});
    ok('the shop sells exactly the 55 pins it sold on the morning of 18 December (9ba1e5d)',JSON.stringify(R.sold)===JSON.stringify([...PINS].sort()),{extra:R.sold.filter(k=>!PINS.includes(k)),missing:PINS.filter(k=>!R.sold.includes(k))});
    ok('the seven gone types (Spark, Rent, Crowd, Bumper, Trophy, Grudge, Savings) are still gone and never sold',JSON.stringify(R.gone)===JSON.stringify(GONE)&&!R.offered.some(k=>GONE.includes(k)),R.gone);
    ok('1500 shops offer only those pins',R.offered.every(k=>PINS.includes(k)),R.offered.filter(k=>!PINS.includes(k)));
    ok('the glass case offers exactly the 16 gear pieces it did on 9ba1e5d',JSON.stringify(R.gear)===JSON.stringify(GEAR),{extra:R.gear.filter(k=>!GEAR.includes(k)),missing:GEAR.filter(k=>!R.gear.includes(k))});
    ok('no balls on a shelf (as on 9ba1e5d)',R.balls.length===0,R.balls);
    ok('the pin art ran',R.on);
    ok('every pin the shop sells is drawn on the counter from its PINART sprite, pixel for pixel',R.bad.length===0,R.bad);
    ok('every pin the shop sells is drawn on the lane from its PINART sprite',R.lane.length===0,R.lane);
    await p.close();}

  for(const [w,h] of [[390,700],[360,600]]){const tag=`${w}x${h}:`;
    // whole page: shows, nothing missing
    mode={};hits=0;let p=await open(w,h);await p.goto(base+'?guide=off',{waitUntil:'load'});await sleep(400);let s=await state(p);
    ok(`${tag} a whole page shows the game, every art block ran, no Reload`,!s.wait&&s.whole&&s.art&&s.missing&&s.missing.length===0&&!s.btn&&s.shown==='visible'&&hits===1,s);
    ok(`${tag} no page errors`,p.errs.length===0,p.errs);await p.close();

    // cut at the gear icons on every load: one reload (#tlr), then the game stays hidden with Reload; the old drawings never show
    mode={cut:GEARCUT};hits=0;p=await open(w,h);await p.goto(base+'?guide=off',{waitUntil:'load'});await sleep(1500);s=await state(p);
    ok(`${tag} a page cut at the gear icons loads again once, then waits with Reload, the game hidden`,hits===2&&s.wait&&!s.whole&&!s.art&&s.btn&&s.hash==='#tlr'&&s.shown==='hidden',{hits,s});
    const bt=await p.evaluate(()=>{const r=document.getElementById('tlCut').getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom,v:getComputedStyle(document.getElementById('tlCut')).visibility,txt:document.getElementById('tlCut').textContent};});
    ok(`${tag} Reload is visible, on screen, one word`,bt.v==='visible'&&bt.l>=0&&bt.t>=0&&bt.r<=w&&bt.b<=h&&bt.txt==='Reload',bt);
    ok(`${tag} no scrolling`,await p.evaluate(()=>document.scrollingElement.scrollHeight<=innerHeight&&document.scrollingElement.scrollWidth<=innerWidth));
    mode={};await p.click('#tlCut');await p.waitForFunction(()=>window.TL_WHOLE===true,{timeout:20000});await sleep(400);s=await state(p);
    ok(`${tag} Reload, once the page comes whole, shows the game with the pin art`,!s.wait&&s.whole&&s.art&&!s.btn&&s.shown==='visible',s);await p.close();

    // cut once: the reload brings the whole page; the mark is taken off the address
    mode={cut:GEARCUT,cutTimes:1};hits=0;p=await open(w,h);await p.goto(base+'?guide=off',{waitUntil:'load'});await p.waitForFunction(()=>window.TL_WHOLE===true,{timeout:20000});await sleep(500);s=await state(p);
    ok(`${tag} a page cut once loads again by itself and shows the whole game, #tlr gone`,hits===2&&!s.wait&&s.whole&&s.art&&!s.btn&&s.hash===''&&s.shown==='visible',{hits,s});
    await shop(p);await sleep(900);
    ok(`${tag} its shop counter draws the PINART sprites`,await p.evaluate(()=>{const im=document.querySelector('#shop .pc[data-k="pin"] img');return !!im&&im.src===counterPin(run.pinOffers[+im.closest('.pc').dataset.i].t,[])&&!!window.PINART_ON;}));
    await p.close();

    // a pause before the pin art: hidden while it is coming, shown when it arrives
    mode={hold:[PINCUT,2500]};hits=0;p=await open(w,h);const nav=p.goto(base+'?guide=off',{waitUntil:'load',timeout:30000});await sleep(1200);s=await state(p);
    ok(`${tag} while the end of the page is still coming, the game is hidden`,s.wait&&!s.art&&s.shown==='hidden',s);
    await nav;await sleep(400);s=await state(p);ok(`${tag} when it arrives the game shows, with the pin art`,!s.wait&&s.whole&&s.art&&s.shown==='visible',s);await p.close();
  }
  await b.close();srv.close();
  console.log(fails?`${fails} FAILED`:'all ok');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
