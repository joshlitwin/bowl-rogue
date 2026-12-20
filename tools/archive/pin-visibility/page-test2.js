var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks labs/archive/pin-looks-2/: the Find round records a hit and a miss, a flag and a pick stick, and Copy log says so. Mouse clicks in headless Chrome; real touch is not covered.
// usage: node tools/pin-visibility/page-test2.js
const path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const page='file://'+path.join(__dirname,'..','..','labs/archive/pin-looks-2/index.html');
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setViewport({width:360,height:600,deviceScaleFactor:2});await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));let copied='';p.on('dialog',async d=>{copied=d.defaultValue()||d.message();await d.dismiss();});
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}try{Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__copied=t;return Promise.resolve();}}});}catch(e){}});await p.goto(page,{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));
  let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
  // where a pin of type t stands in the Find crop, in page coordinates
  const at=t=>p.evaluate(t=>{const c=document.querySelector('#shots canvas'),r=c.getBoundingClientRect(),pin=FIND.pins.find(q=>q.t===t),P=PROJ.lane(colX(pin.c),rowY(pin.k));
    return{x:r.left+(P.X-CROP.find.x)*S,y:r.top+(P.Y-8-CROP.find.y)*S};},t);
  await p.click('#systems button[data-k="shapes"]');await p.click('#views button[data-k="find"]');
  let tg=await p.evaluate(()=>FIND.target),pt=await at(tg);await p.mouse.click(pt.x,pt.y);await new Promise(r=>setTimeout(r,100));
  let f=await p.evaluate(()=>P.shapes.finds);ok(f.length===1&&f[0].ok,'Find: tapping the named pin counts as right ('+tg+')');
  await new Promise(r=>setTimeout(r,800));tg=await p.evaluate(()=>FIND.target);const other=await p.evaluate(()=>FIND.pins.find(q=>q.t!==FIND.target).t);pt=await at(other);await p.mouse.click(pt.x,pt.y);await new Promise(r=>setTimeout(r,100));
  f=await p.evaluate(()=>P.shapes.finds);ok(f.length===2&&!f[1].ok&&f[1].got===other,'Find: tapping another pin counts as a miss, naming it');
  ok(await p.evaluate(()=>FIND.hit&&!FIND.ok&&!/That/.test(document.querySelector('.find').textContent)),'Find: a miss is shown by rings, not words');
  await new Promise(r=>setTimeout(r,1500));
  await p.click('#views button[data-k="lane"]');const c=await p.evaluate(()=>{const c=document.querySelectorAll('#shots canvas')[1],r=c.getBoundingClientRect(),P=PROJ.lane(colX(0),rowY(0));return{x:r.left+(P.X-CROP.lane.x)*S,y:r.top+(P.Y-8-CROP.lane.y)*S};});
  await p.mouse.click(c.x,c.y);ok(await p.evaluate(()=>ui.sel==='encore'),'Lane: tapping a pin selects it (encore)');
  await p.click('#zoom button');ok(await p.evaluate(()=>P.shapes.flags.includes('encore')),'Flag: Hard to tell sticks');
  await p.click('#pick button[data-v="yes"]');await p.click('#why button');
  await p.click('#copy');await new Promise(r=>setTimeout(r,200));copied=copied||await p.evaluate(()=>window.__copied||'');
  ok(/Shapes: yes \(Tells them apart on the lane\); hard to tell: Encore; Find 1\/2 right/.test(copied),'Copy log: '+copied.slice(0,240));
  ok(!errs.length,'no page errors '+errs.join(' | '));
  await b.close();process.exit(fails?1:0);})();
