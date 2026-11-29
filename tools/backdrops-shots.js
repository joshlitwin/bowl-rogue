// Screenshots of the Backdrop Study (labs/backdrops/) at both phone sizes, plus one contact sheet of every look and game.
// usage: node tools/backdrops-shots.js [outDir]   (default /tmp/backdrops/shots; PNGs are not committed)
const path=require('path'),fs=require('fs');
let pp;try{pp=require('puppeteer');}catch(_){pp=require('/opt/npm-tools/node_modules/puppeteer');}
const out=process.argv[2]||'/tmp/backdrops/shots',url='file://'+path.resolve(__dirname,'../labs/backdrops/index.html');
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await pp.launch({args:['--no-sandbox','--allow-file-access-from-files']});const errs=[];
  for(const [w,h] of [[360,600],[390,700]]){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.goto(url);await new Promise(r=>setTimeout(r,900));
    const n=await p.evaluate(()=>STUDY.ORDER.length);
    for(let i=0;i<n;i++)for(let s=0;s<3;s++){if(w===390&&s!==2)continue;await p.evaluate((i,s)=>{STUDY.st.i=i;STUDY.st.s=s;STUDY.st.all=false;STUDY.st.t0=performance.now()-4000;STUDY.sync();},i,s);await new Promise(r=>setTimeout(r,120));
      const name=await p.evaluate(()=>document.getElementById('name').textContent);await p.screenshot({path:`${out}/${w}-${i}-${name.replace(/\W+/g,'-').toLowerCase()}-g${s+1}.png`});}
    for(let s=0;s<3;s+=2){await p.evaluate(s=>{STUDY.st.s=s;STUDY.st.all=true;STUDY.sync();},s);await new Promise(r=>setTimeout(r,150));await p.screenshot({path:`${out}/${w}-all-g${s+1}.png`});}
    const sc=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,iw:innerWidth,ih:innerHeight,foot:document.querySelector('footer').getBoundingClientRect().bottom,grid:[...document.querySelectorAll('#grid .row')].map(r=>Math.round(r.getBoundingClientRect().bottom)),stage:Math.round(document.querySelector('.stage').getBoundingClientRect().bottom)}));
    console.log(w+'x'+h,JSON.stringify(sc),sc.sw<=sc.iw&&sc.sh<=sc.ih&&sc.foot<=sc.ih&&sc.grid.every(y=>y<=sc.stage)?'no scroll, nothing clipped':'OVERFLOW');
    if(w===360){   // the contact sheet: every look, three games, the wall and the back of the lane at 3x
      const data=await p.evaluate(()=>{const k=document.createElement('canvas'),n=STUDY.ORDER.length,W=180,H=120;k.width=W*3;k.height=H*n;const q=k.getContext('2d'),o=document.createElement('canvas');o.width=180;o.height=300;const oc=o.getContext('2d');
        STUDY.ORDER.forEach((look,i)=>{for(let s=0;s<3;s++){STUDY.scene(oc,look,s,4,false);q.drawImage(o,0,0,W,H,s*W,i*H,W,H);}});return k.toDataURL();});
      const p2=await b.newPage();await p2.setViewport({width:540*2,height:120*2*n,deviceScaleFactor:1});await p2.setContent(`<body style="margin:0;background:#000"><img src="${data}" style="width:${540*2}px;image-rendering:pixelated;display:block">`);await p2.screenshot({path:`${out}/sheet.png`});await p2.close();}
    await p.close();}
  console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');await b.close();})();
