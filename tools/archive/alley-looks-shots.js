var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Alley Looks lab (labs/archive/alley-looks/): every look in its three games at 360x600 and 390x700, the overview,
// the "Not this" reasons, and a zoomed sheet per look (the back wall at 4x: three games down; across, the still frame and three
// moments of its motion). Also checks on every screen that nothing scrolls and the footer is on screen.
// usage: node tools/alley-looks-shots.js [lookId ...]      env: OUT (default /tmp/alley-looks-shots), FONTS (default /tmp/gamefonts/node_modules/@fontsource)
// The sandbox cannot reach Google Fonts, so Fugaz One and Jost are injected from local @fontsource files when they are there
// (mkdir -p /tmp/gamefonts && cd /tmp/gamefonts && npm install @fontsource/fugaz-one @fontsource/jost).
// Clicks are synthetic mouse clicks: real touch input is not covered. Motion is only ever seen here as still frames at chosen times.
const fs=require('fs'),path=require('path');
let pp;try{pp=require('puppeteer');}catch(_){pp=require('/opt/npm-tools/node_modules/puppeteer');}
const out=process.env.OUT||'/tmp/alley-looks-shots',url='file://'+path.resolve(__dirname,'../labs/archive/alley-looks/index.html'),only=process.argv.slice(2),wait=ms=>new Promise(r=>setTimeout(r,ms));
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2')}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// moments (seconds) for each look's sheet, one per game where they differ: chosen to catch the motion at a telling point
const MOMENTS={rival:[[.3,.3,1],[1.5,1.5,3],[2.3,1.7,5]],ballroom:[1,2.5,5],train:[[2,1,2],[5,2,5],[9.5,3.75,8]],stars:[.5,1.2,2],beacon:[.3,1.5,3],clock:[1,2,4],lake:[.2,1,3],sinkhole:[.5,1.5,2.5]};
(async()=>{fs.mkdirSync(out,{recursive:true});const css=fontCss();const b=await pp.launch({args:['--no-sandbox','--allow-file-access-from-files']});const errs=[];let bad=0,shots=0;
  for(const [w,h] of [[360,600],[390,700]]){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts\.g/.test(m.text())&&!/ERR_FAILED|net::/.test(m.text()))errs.push(m.text());});
    await p.setRequestInterception(true);p.on('request',r=>/fonts\.(googleapis|gstatic)\.com/.test(r.url())?r.abort():r.continue());
    await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.goto(url);await p.evaluate(k=>localStorage.removeItem(k),'alley-looks-1');await p.reload();
    if(css)await p.addStyleTag({content:css});await p.evaluate(()=>document.fonts.ready);await wait(400);await p.evaluate(()=>STUDY.sync());
    const check=()=>p.evaluate(()=>{const d=document.documentElement,f=document.querySelector('footer').getBoundingClientRect(),st=document.querySelector('.stage').getBoundingClientRect();
      const inside=[...document.querySelectorAll('header>*,footer button,#why button,#picks')].filter(e=>e.offsetParent).every(e=>{const r=e.getBoundingClientRect();return r.left>=-.5&&r.right<=innerWidth+.5&&e.scrollWidth<=e.clientWidth+1;});
      const cells=[...document.querySelectorAll('#grid:not([hidden]) .cell')].every(c=>{const r=c.getBoundingClientRect();return r.bottom<=st.bottom+.5&&r.top>=st.top-.5;});
      const name=document.getElementById('name');return d.scrollWidth<=innerWidth&&d.scrollHeight<=innerHeight&&f.bottom<=innerHeight+.5&&inside&&cells&&name.scrollWidth<=name.parentElement.clientWidth+1;});
    const L=await p.evaluate(()=>STUDY.LOOKS.map(l=>l.id));
    for(let i=0;i<L.length;i++){if(only.length&&!only.includes(L[i]))continue;for(let s=0;s<3;s++){
      await p.evaluate((i,s)=>{STUDY.st.i=i;STUDY.st.s=s;STUDY.st.all=false;STUDY.st.why=false;STUDY.sync();STUDY.st.t0=performance.now()-4000;},i,s);await wait(120);
      if(!await check()){bad++;console.log('OVERFLOW',w,L[i],s+1);}await p.screenshot({path:`${out}/${w}-${String(i+1).padStart(2,'0')}-${L[i]}-g${s+1}.png`});shots++;}}
    // the buttons: Yes, Maybe, Not this with a reason, the overview, Copy
    await p.evaluate(()=>{STUDY.st.i=0;STUDY.st.s=2;STUDY.sync();});await p.click('#verdict button[data-v=yes]');
    await p.click('#next');await p.click('#verdict button[data-v=maybe]');await p.click('#next');await p.click('#verdict button[data-v=no]');await wait(100);
    if(!await check()){bad++;console.log('OVERFLOW reasons',w);}await p.screenshot({path:`${out}/${w}-reasons.png`});shots++;
    await p.click('#why button[data-why="too busy"]');await p.click('#all');await wait(250);if(!await check()){bad++;console.log('OVERFLOW overview',w);}
    await p.screenshot({path:`${out}/${w}-overview.png`});shots++;await p.click('#copy');await wait(100);
    const log=await p.evaluate(()=>({copy:document.getElementById('copy').textContent,text:STUDY.logText(),picks:document.getElementById('picks').textContent}));
    console.log(`${w}x${h}: copy button says ${log.copy}; ${log.picks}`);if(w===360)console.log(log.text);
    if(w===360){   // zoomed sheets of the back wall, four times size
      for(const id of L){if(only.length&&!only.includes(id))continue;const T=[null].concat(MOMENTS[id]||[1,3,7]);
        const data=await p.evaluate((id,T)=>{const look=STUDY.LOOKS.find(l=>l.id===id),W=180,H=84,k=document.createElement('canvas');k.width=W*T.length;k.height=H*3;const q=k.getContext('2d'),o=document.createElement('canvas');o.width=180;o.height=300;const oc=o.getContext('2d');
          T.forEach((t,j)=>{for(let s=0;s<3;s++){const tt=Array.isArray(t)?t[s]:t;STUDY.scene(oc,look,s,tt==null?0:tt,tt==null);q.drawImage(o,0,0,W,H,j*W,s*H,W,H);}});return{src:k.toDataURL(),w:k.width,h:k.height};},id,T);
        const p2=await b.newPage();await p2.setViewport({width:data.w*4,height:data.h*4,deviceScaleFactor:1});await p2.setContent(`<body style="margin:0;background:#000"><img src="${data.src}" style="width:${data.w*4}px;image-rendering:pixelated;display:block">`);await p2.screenshot({path:`${out}/zoom-${id}.png`});await p2.close();shots++;}}
    await p.evaluate(k=>localStorage.removeItem(k),'alley-looks-1');await p.close();}
  console.log(`${shots} shots in ${out}`);console.log(bad?bad+' screens overflow':'no scroll, nothing clipped, on every screen at both sizes');console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');await b.close();})();
