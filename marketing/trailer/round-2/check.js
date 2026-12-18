// Trailer round 2: screenshots of the picks page at 390x700 (3x) and 360x600 (2x), and the viewer on a few stills, into screens/.
// usage: node marketing/trailer/round-2/check.js   (headless Chrome; no real touch, no iOS Safari)
const path=require('path'),fs=require('fs'),L=require('./lib.js');
const OUT=path.join(__dirname,'screens');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await L.browser();
  for(const [w,h,d] of [[390,700,3],[360,600,2]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:d,isMobile:true,hasTouch:true});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('failed '+r.url()));
    await p.goto('file://'+path.join(__dirname,'index.html'),{waitUntil:'networkidle0'});await p.evaluate(()=>document.fonts.ready);await L.wait(800);
    const tag=`${w}x${h}`;await p.screenshot({path:path.join(OUT,`page-${tag}-top.png`)});
    const sw=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);console.log(tag,'scrollWidth',sw.join(' vs '),'height',await p.evaluate(()=>document.body.scrollHeight));
    await p.evaluate(()=>document.querySelector('.grid').scrollIntoView());await L.wait(400);await p.screenshot({path:path.join(OUT,`page-${tag}-grid.png`)});
    await p.evaluate(()=>{const d=document.querySelector('details.beats');d.open=true;d.scrollIntoView();});await L.wait(300);await p.screenshot({path:path.join(OUT,`page-${tag}-beats.png`)});
    await p.evaluate(()=>[...document.querySelectorAll('h2')].pop().scrollIntoView());await L.wait(300);await p.screenshot({path:path.join(OUT,`page-${tag}-ask.png`)});
    // the viewer: pins first at a few stills, then This is bowling's first card
    for(const [ti,id] of [[0,'open-2'],[0,'climb-2s'],[0,'red-cross'],[0,'shop-runaway'],[0,'alley-sinkhole'],[0,'crest-short'],[0,'climax-aim'],[0,'climax-peak'],[0,'endcard'],[2,'bowl-2'],[2,'bowl-4s']]){
      await p.evaluate(([ti,id])=>{const i=steps(TAKES[ti]).findIndex(x=>x.id===id);openView(ti,i);V.paused=true;show();},[ti,id]);await L.wait(500);
      await p.screenshot({path:path.join(OUT,`view-${tag}-${ti}-${id}.png`)});}
    await p.evaluate(()=>document.getElementById('vclose').click());
    console.log(tag,'errors',errs.length?errs:'none');await p.close();}
  await b.close();})();
