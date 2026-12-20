var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Backdrop Study (labs/archive/backdrops/, round four) at both phone sizes, plus zoomed sheets of every backdrop and game.
// usage: node tools/backdrops-shots.js [outDir]   (default /tmp/backdrops/shots; PNGs are not committed)
// Clicks are synthetic mouse clicks: real touch input is not covered. Motion is only ever seen here as still frames at chosen times.
const path=require('path'),fs=require('fs');
let pp;try{pp=require('puppeteer');}catch(_){pp=require('/opt/npm-tools/node_modules/puppeteer');}
const out=process.argv[2]||'/tmp/backdrops/shots',url='file://'+path.resolve(__dirname,'../labs/archive/backdrops/index.html'),wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await pp.launch({args:['--no-sandbox','--allow-file-access-from-files']});const errs=[];let bad=0;
  for(const [w,h] of [[360,600],[390,700]]){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.goto(url);await p.evaluate(()=>localStorage.removeItem('backdrops-picks-4'));await p.reload();await wait(900);
    // what must hold on every screen: no page scroll, the footer on screen, the name inside its box, nothing in the header past the edge
    const check=()=>p.evaluate(()=>{const d=document.documentElement,n=document.getElementById('name'),f=document.querySelector('footer').getBoundingClientRect(),st=document.querySelector('.stage').getBoundingClientRect();
      const hdr=[...document.querySelectorAll('header>*')].filter(e=>!e.hidden).every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=st.top+1;});
      const rows=[...document.querySelectorAll('#grid:not([hidden]) .row')].every(r=>{const q=r.getBoundingClientRect();return q.bottom<=st.bottom&&q.top>=st.top;});
      return d.scrollWidth<=innerWidth&&d.scrollHeight<=innerHeight&&f.bottom<=innerHeight&&n.scrollWidth<=n.clientWidth&&hdr&&rows;});
    const n=await p.evaluate(()=>STUDY.ORDER.length);
    for(let i=0;i<n;i++)for(let s=0;s<3;s++){await p.evaluate((i,s)=>{STUDY.st.i=i;STUDY.st.s=s;STUDY.st.drop=-1;STUDY.st.all=STUDY.st.today=false;STUDY.st.t0=performance.now()-4000;STUDY.sync();},i,s);await wait(100);
      const name=await p.evaluate(()=>document.getElementById('name').textContent);if(!await check()){bad++;console.log('OVERFLOW',w,name,s+1);}
      if(w===360||s===2)await p.screenshot({path:`${out}/${w}-${String(i).padStart(2,'0')}-${name.replace(/\W+/g,'-').toLowerCase()}-g${s+1}.png`});}
    // the page's own buttons: Today's, Pick on each candidate in turn (one pick for the slot: each replaces the last), both overview pages, the dropped looks, Copy
    const at=name=>p.evaluate(name=>{STUDY.st.i=STUDY.ORDER.findIndex(k=>k.name===name);STUDY.st.s=2;STUDY.st.drop=-1;STUDY.st.all=STUDY.st.today=false;STUDY.sync();},name);
    await at('The Computer');await p.click('#today');await wait(150);if(!await check()){bad++;console.log('OVERFLOW today',w);}
    const tod=await p.evaluate(()=>document.getElementById('slot').textContent+' / '+document.getElementById('name').textContent);await p.screenshot({path:`${out}/${w}-today.png`});await p.click('#today');
    const keptPick=await p.evaluate(()=>getComputedStyle(document.getElementById('pick')).visibility);
    const cn=await p.evaluate(()=>STUDY.ORDER.filter(k=>k.cand).map(k=>k.name));await at('League Night');const leaguePick=await p.evaluate(()=>getComputedStyle(document.getElementById('pick')).visibility);
    for(const n of cn){await at(n);await p.click('#pick');}
    await p.click('#all');await wait(200);if(!await check()){bad++;console.log('OVERFLOW overview 1',w);}await p.screenshot({path:`${out}/${w}-all-levels-1-2-g3.png`});
    await p.click('#copy');await wait(100);const copied=await p.evaluate(()=>document.getElementById('copy').textContent);
    const log=await p.evaluate(()=>({shown:document.getElementById('log').textContent,full:STUDY.logText(true),tiles:document.querySelectorAll('#grid .cell').length,cand:document.querySelectorAll('#grid .cell.cand').length,marked:document.querySelectorAll('#grid .cell.pk').length,kept:localStorage.getItem('backdrops-picks-4')}));
    await p.evaluate(()=>{STUDY.st.s=0;STUDY.sync();});await wait(150);await p.screenshot({path:`${out}/${w}-all-levels-1-2-g1.png`});
    await p.click('#next');await wait(200);if(!await check()){bad++;console.log('OVERFLOW overview 2',w);}const tiles2=await p.evaluate(()=>document.querySelectorAll('#grid .cell').length);await p.screenshot({path:`${out}/${w}-all-levels-3-4-g1.png`});
    await p.click('#prev');await wait(150);await p.click('.drop button');await wait(150);const dn=[],nd=await p.evaluate(()=>STUDY.DROPPED.length);   // one button opens the dropped looks; the arrows go through them; Overview leaves
    for(let d=0;d<nd;d++){if(!await check()){bad++;console.log('OVERFLOW dropped',w,d);}dn.push(await p.evaluate(()=>document.getElementById('slot').textContent+' / '+document.getElementById('name').textContent+' / Pick '+getComputedStyle(document.getElementById('pick')).visibility));await p.screenshot({path:`${out}/${w}-dropped-${d+1}.png`});await p.click('#next');await wait(150);}
    await p.click('#all');await wait(150);await p.click('#all');await wait(150);const back=await p.evaluate(()=>document.getElementById('slot').textContent);
    console.log(`${w}x${h}`,'today:',tod,'| Pick on a kept one is',keptPick,'and on League Night',leaguePick,'| page 1 tiles',log.tiles,'candidates',log.cand,'marked',log.marked,'| page 2 tiles',tiles2,'| copy button says',copied,'| saved',log.kept,'| dropped:',dn.join('; '),'| after leaving the dropped looks:',back);if(w===360)console.log(log.shown+'\n---\n'+log.full);
    if(w===360){   // zoomed sheets, wall and back of the lane at 4x: each level's kept looks and the dropped five (three games down), today's four,
      // and each candidate on its own sheet: the three games down, and across them the still frame and three moments of its motion
      const sheet=async(file,sel,times)=>{const data=await p.evaluate((sel,times)=>{const L=sel==='today'?STUDY.TODAY:sel==='dropped'?STUDY.DROPPED:sel.name?STUDY.ORDER.filter(k=>k.name===sel.name):STUDY.ORDER.filter(k=>k.level===sel.level&&!!k.cand===sel.cand),T=times||[null],W=180,H=84,k=document.createElement('canvas');k.width=W*L.length*T.length;k.height=H*3;const q=k.getContext('2d'),o=document.createElement('canvas');o.width=180;o.height=300;const oc=o.getContext('2d');
          L.forEach((look,i)=>T.forEach((t,j)=>{for(let s=0;s<3;s++){const tt=Array.isArray(t)?t[s]:t;STUDY.scene(oc,look,s,tt==null?0:tt,tt==null);q.drawImage(o,0,0,W,H,(i*T.length+j)*W,s*H,W,H);}}));return{src:k.toDataURL(),w:k.width,h:k.height};},sel,times);
        const p2=await b.newPage();await p2.setViewport({width:data.w*4,height:data.h*4,deviceScaleFactor:1});await p2.setContent(`<body style="margin:0;background:#000"><img src="${data.src}" style="width:${data.w*4}px;image-rendering:pixelated;display:block">`);await p2.screenshot({path:`${out}/${file}`});await p2.close();};
      for(let l=0;l<4;l++)await sheet(`zoom-level-${l+1}-kept.png`,{level:l,cand:false});await sheet('zoom-level-2-candidates.png',{level:1,cand:true});await sheet('zoom-dropped.png','dropped');await sheet('zoom-today.png','today');
      // times in seconds, one per game where they differ: chosen to land on a lightning strike, the afterglow, the torch away from the wheel, the beacon lit
      const MOMENTS={'The Storm Line':[null,[.05,5.65,4.85],[.4,.4,.4],[3,3,3]],'The Machine Room':[null,1.3,3.2,7.5],'The Late Feature':[null,2,9,23]};
      for(const n of cn)await sheet(`zoom-candidate-${n.replace(/\W+/g,'-').toLowerCase()}.png`,{name:n},MOMENTS[n]||[null,1,3,7]);}
    await p.evaluate(()=>localStorage.removeItem('backdrops-picks-4'));await p.close();}
  console.log(bad?bad+' screens overflow':'no scroll, nothing clipped, on every screen at both sizes');console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');await b.close();})();
