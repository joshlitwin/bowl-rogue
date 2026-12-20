// Checks labs/shop-lookbook/index.html in headless Chrome: no errors, no sideways scroll at phone widths, 72 cards and 4 mocks,
// every research link is an http(s) URL and is on the page (new tab), every chip opens a real card, the group filters,
// Yes / Maybe / No (tap again clears), No reasons, the saved picks survive a reload, and Copy log's text.
// usage (from the repo root): node labs/shop-lookbook/test.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE='file://'+path.join(__dirname,'index.html');
const research=['games','bowling','drag'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,`../../../docs/design/shop-lookbook/research/${f}.json`),'utf8')));
let fails=0,n=0;const ok=(c,m)=>{n++;if(!c){fails++;console.log('FAIL',m);}};
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  const ctx=await br.createBrowserContext();
  const open=async(w,h)=>{const p=await ctx.newPage();await p.setViewport({width:w,height:h,isMobile:w<500,hasTouch:w<500});
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
    p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
    await p.goto(PAGE,{waitUntil:'load'});await p.waitForFunction(()=>document.documentElement.dataset.ready==='1',{timeout:20000});return p;};
  for(const [w,h] of [[390,700],[360,600],[1280,900]]){const p=await open(w,h);
    const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,cards:document.querySelectorAll('.card').length,mocks:document.querySelectorAll('.mock').length,
      svgs:document.querySelectorAll('.sk svg').length,mw:[...document.querySelectorAll('.mockwrap')].map(m=>m.getBoundingClientRect().width)}));
    ok(r.sw<=r.cw,`${w}x${h}: scrolls sideways (${r.sw} > ${r.cw})`);ok(r.cards===72,`${w}: ${r.cards} cards`);ok(r.mocks===4,`${w}: ${r.mocks} mocks`);ok(r.svgs===72,`${w}: ${r.svgs} sketches`);
    ok(r.mw.every(x=>Math.abs(x-Math.min(390,w))<1),`${w}: mock widths ${r.mw}`);ok(!p.errs.length,`${w}: errors ${p.errs}`);await p.close();}
  const p=await open(390,700);
  // links
  const links=await p.$$eval('.links a',as=>as.map(a=>({h:a.getAttribute('href'),t:a.target,rel:a.rel})));
  const want=research.flatMap(e=>e.links.map(l=>l.url));
  ok(want.every(u=>/^https?:\/\//.test(u)),'a research link is not http(s)');
  ok(want.every(u=>links.some(l=>l.h===u)),'a research link is missing from the page: '+want.filter(u=>!links.some(l=>l.h===u)));
  ok(links.length===want.length,`links on page ${links.length} vs research ${want.length}`);
  ok(links.every(l=>l.t==='_blank'&&/noopener/.test(l.rel)),'a link does not open in a new tab with noopener');
  ok(await p.$$eval('img',is=>is.every(i=>/^data:/.test(i.src))),'an image is not a data URL (nothing from the web)');
  // chips
  const chips=await p.$$eval('a[data-card]',as=>as.map(a=>a.dataset.card));
  ok(chips.length===8*3+4*5,`chips ${chips.length}`);ok(await p.evaluate(c=>c.every(id=>document.getElementById('card-'+id)),chips),'a chip names no card');
  // filters
  const vis=()=>p.$$eval('.grp',gs=>gs.filter(g=>!g.hidden).map(g=>g.dataset.g).join());
  await p.click('#filters [data-f=bowling]');ok(await vis()==='bowling','filter bowling');
  await p.click('#filters [data-f=drag]');ok(await vis()==='drag','filter drag');
  await p.evaluate(()=>document.querySelector('a[data-card="g-balatro-shop"]').click());ok(await vis()==='games,bowling,drag','a chip to a filtered-out card shows all');
  await p.click('#filters [data-f=games]');ok(await vis()==='games','filter games');await p.click('#filters [data-f=all]');ok(await vis()==='games,bowling,drag','filter all');
  // picks
  const tap=sel=>p.evaluate(s=>document.querySelector(s).click(),sel);
  await tap('.pick[data-id="dir-masking-band"] [data-v=yes]');await tap('.pick[data-id="dir-cubby-wall"] [data-v=no]');await tap('.pick[data-id="dir-cubby-wall"] [data-r="too busy"]');
  await tap('.pick[data-id="g-balatro-shop"] [data-v=maybe]');await tap('.pick[data-id="b-cosmic-bowling"] [data-v=yes]');
  await tap('.pick[data-id="d-the-bazaar"] [data-v=no]');await tap('.pick[data-id="d-the-bazaar"] [data-v=no]');   // tap again clears
  await tap('.pick[data-id="b-bowlatro"] [data-v=no]');await tap('.pick[data-id="b-bowlatro"] [data-r="not our game"]');await tap('.pick[data-id="b-bowlatro"] [data-r="wrong for a phone"]');await tap('.pick[data-id="b-bowlatro"] [data-r="wrong for a phone"]');
  const saved=JSON.parse(await p.evaluate(()=>localStorage.getItem('shop-lookbook-picks')));
  ok(saved['dir-masking-band'].v==='yes'&&saved['dir-cubby-wall'].v==='no'&&saved['dir-cubby-wall'].r.join()==='too busy','saved direction picks');
  ok(!saved['d-the-bazaar'],'tap again clears');ok(saved['b-bowlatro'].r.join()==='not our game','reasons toggle');
  ok(/Yes 2.*Maybe 1.*No 2.*71 not picked/.test(await p.$eval('#counts',e=>e.textContent)),'counts: '+await p.$eval('#counts',e=>e.textContent));
  ok(await p.$eval('.pick[data-id="dir-cubby-wall"]',e=>e.classList.contains('no')&&getComputedStyle(e.querySelector('.why')).display==='flex'),'reasons show on No');
  ok(await p.$eval('.pick[data-id="g-balatro-shop"]',e=>getComputedStyle(e.querySelector('.why')).display==='none'),'reasons hidden on Maybe');
  // reload: restored
  await p.reload({waitUntil:'load'});await p.waitForFunction(()=>document.documentElement.dataset.ready==='1');
  ok(await p.$eval('.pick[data-id="dir-masking-band"] [data-v=yes]',b=>b.classList.contains('on')),'restore Yes');
  ok(await p.$eval('.pick[data-id="b-bowlatro"] [data-r="not our game"]',b=>b.classList.contains('on')),'restore reason');
  ok(/Yes 2/.test(await p.$eval('#counts',e=>e.textContent)),'restore counts');
  // Copy log (the clipboard is blocked on file://, so the fallback box or the API gets the text; both set window.__lastLog)
  await p.evaluate(()=>document.getElementById('copy').click());await new Promise(r=>setTimeout(r,300));
  const log=await p.evaluate(()=>window.__lastLog);console.log('--- Copy log ---\n'+log+'\n---');
  const L=log.split('\n');const di=L.indexOf('DIRECTIONS'),gi=L.indexOf('GAME SHOPS'),bi=L.indexOf('BOWLING ALLEYS');
  ok(di>0&&gi>di&&bi>gi,'sections in order, directions first');
  ok(L.includes('Yes: Masking band over sorted trays [dir-masking-band]')&&L.includes('No (too busy): Cubby wall with neon signs [dir-cubby-wall]'),'direction lines');
  ok(L.includes('Maybe: Balatro — the shop [g-balatro-shop]')&&L.includes('No (not our game): Bowlatro [b-bowlatro]'),'entry lines with titles');
  ok(!/Bazaar/.test(log)&&!/DRAG-TO-BUILD/.test(log),'cleared picks and empty sections left out');ok(/5 picked, 71 not picked\./.test(log),'tally line');
  // a look chip re-draws the mock in that stage
  await p.evaluate(()=>document.querySelector('.looks[data-dir="masking-band"] [data-look="crt"]').click());
  await p.waitForFunction(()=>document.querySelector('#mw-masking-band .mock').dataset.stage==='computer');ok(true,'');
  ok(!p.errs.length,'errors: '+p.errs);
  await br.close();console.log(`${n-fails}/${n} checks passed`);process.exit(fails?1:0);})().catch(e=>{console.error(e);process.exit(1);});
