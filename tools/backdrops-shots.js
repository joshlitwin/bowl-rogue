// Screenshots of the Backdrop Study (labs/backdrops/) at both phone sizes, plus zoomed sheets of every backdrop and game.
// usage: node tools/backdrops-shots.js [outDir]   (default /tmp/backdrops/shots; PNGs are not committed)
// Clicks are synthetic mouse clicks: real touch input is not covered.
const path=require('path'),fs=require('fs');
let pp;try{pp=require('puppeteer');}catch(_){pp=require('/opt/npm-tools/node_modules/puppeteer');}
const out=process.argv[2]||'/tmp/backdrops/shots',url='file://'+path.resolve(__dirname,'../labs/backdrops/index.html'),wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await pp.launch({args:['--no-sandbox','--allow-file-access-from-files']});const errs=[];let bad=0;
  for(const [w,h] of [[360,600],[390,700]]){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.goto(url);await p.evaluate(()=>localStorage.removeItem('backdrops-picks'));await p.reload();await wait(900);
    // what must hold on every screen: no page scroll, the footer on screen, the name inside its box, nothing in the header past the edge
    const check=()=>p.evaluate(()=>{const d=document.documentElement,n=document.getElementById('name'),f=document.querySelector('footer').getBoundingClientRect(),st=document.querySelector('.stage').getBoundingClientRect();
      const hdr=[...document.querySelectorAll('header>*')].filter(e=>!e.hidden).every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=st.top+1;});
      const rows=[...document.querySelectorAll('#grid:not([hidden]) .row')].every(r=>{const q=r.getBoundingClientRect();return q.bottom<=st.bottom&&q.top>=st.top;});
      return d.scrollWidth<=innerWidth&&d.scrollHeight<=innerHeight&&f.bottom<=innerHeight&&n.scrollWidth<=n.clientWidth&&hdr&&rows;});
    const n=await p.evaluate(()=>STUDY.ORDER.length);
    for(let i=0;i<n;i++)for(let s=0;s<3;s++){await p.evaluate((i,s)=>{STUDY.st.i=i;STUDY.st.s=s;STUDY.st.all=STUDY.st.today=false;STUDY.st.t0=performance.now()-4000;STUDY.sync();},i,s);await wait(100);
      const name=await p.evaluate(()=>document.getElementById('name').textContent);if(!await check()){bad++;console.log('OVERFLOW',w,name,s+1);}
      if(w===360||s===2)await p.screenshot({path:`${out}/${w}-${String(i).padStart(2,'0')}-${name.replace(/\W+/g,'-').toLowerCase()}-g${s+1}.png`});}
    // the page's own buttons: Today's, Pick on three backdrops, the overview, Copy
    await p.evaluate(()=>{STUDY.st.i=6;STUDY.st.s=2;STUDY.sync();});await p.click('#today');await wait(150);if(!await check()){bad++;console.log('OVERFLOW today',w);}
    const tod=await p.evaluate(()=>document.getElementById('slot').textContent+' / '+document.getElementById('name').textContent);await p.screenshot({path:`${out}/${w}-today.png`});await p.click('#today');
    for(const i of [1,5,11]){await p.evaluate(i=>{STUDY.st.i=i;STUDY.sync();},i);await p.click('#pick');}
    await p.click('#all');await wait(200);if(!await check()){bad++;console.log('OVERFLOW overview',w);}await p.screenshot({path:`${out}/${w}-all-g3.png`});
    await p.click('#copy');await wait(100);const copied=await p.evaluate(()=>document.getElementById('copy').textContent);
    const log=await p.evaluate(()=>({shown:document.getElementById('log').textContent,full:STUDY.logText(true),tiles:document.querySelectorAll('#grid .cell').length,marked:document.querySelectorAll('#grid .cell.pk').length,kept:localStorage.getItem('backdrops-picks')}));
    console.log(`${w}x${h}`,'today:',tod,'| tiles',log.tiles,'marked',log.marked,'| copy button says',copied,'| saved',log.kept);if(w===360)console.log(log.full);
    await p.evaluate(()=>{STUDY.st.s=0;STUDY.sync();});await wait(150);await p.screenshot({path:`${out}/${w}-all-g1.png`});
    if(w===360){   // zoomed sheets: one per level, its three backdrops across and the three games down, wall and back of the lane at 4x; then today's four
      const sheet=async(file,sel)=>{const data=await p.evaluate(sel=>{const L=sel==='today'?STUDY.TODAY:STUDY.ORDER.filter(k=>k.level===sel),W=180,H=84,k=document.createElement('canvas');k.width=W*L.length;k.height=H*3;const q=k.getContext('2d'),o=document.createElement('canvas');o.width=180;o.height=300;const oc=o.getContext('2d');
          L.forEach((look,i)=>{for(let s=0;s<3;s++){STUDY.scene(oc,look,s,0,true);q.drawImage(o,0,0,W,H,i*W,s*H,W,H);}});return{src:k.toDataURL(),w:k.width,h:k.height};},sel);
        const p2=await b.newPage();await p2.setViewport({width:data.w*4,height:data.h*4,deviceScaleFactor:1});await p2.setContent(`<body style="margin:0;background:#000"><img src="${data.src}" style="width:${data.w*4}px;image-rendering:pixelated;display:block">`);await p2.screenshot({path:`${out}/${file}`});await p2.close();};
      for(let l=0;l<4;l++)await sheet(`zoom-level-${l+1}.png`,l);await sheet('zoom-today.png','today');}
    await p.evaluate(()=>localStorage.removeItem('backdrops-picks'));await p.close();}
  console.log(bad?bad+' screens overflow':'no scroll, nothing clipped, on every screen at both sizes');console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');await b.close();})();
