var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Power rings study (labs/archive/power-rings/, 8 December): every take at 390x700 and 360x600 (DPR 2), with the hold-for-today view, the reason
// picker and the log; checks that nothing scrolls and no text is cut or spills. Fonts from local @fontsource files (see tools/gamefonts-shots.js).
// usage: node tools/power-rings-shots.js   -> OUT (default /tmp/power-rings-shots)/<W>-<take>.png
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const OUT=process.env.OUT||'/tmp/power-rings-shots';fs.mkdirSync(OUT,{recursive:true});
const check=p=>p.evaluate(()=>{const bad=[],d=document.documentElement;if(d.scrollHeight>innerHeight+1||d.scrollWidth>innerWidth+1)bad.push('page scrolls');
  for(const e of document.querySelectorAll('h1,#desc,button')){if(e.offsetParent===null)continue;if(getComputedStyle(e).textOverflow==='ellipsis')bad.push('ellipsis');if(e.scrollWidth>e.clientWidth+1)bad.push('spills: '+e.textContent);}
  const a=document.getElementById('app').getBoundingClientRect();for(const id of ['c0','c1','acts']){const r=document.getElementById(id).getBoundingClientRect();if(r.bottom>a.bottom+1||r.right>a.right+1)bad.push(id+' off the screen');}
  const cl=document.getElementById('close').getBoundingClientRect();if(cl.height<40)bad.push('close look squeezed to '+cl.height);return bad;});
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});let fails=0;try{
  for(const [W,H] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+path.join(__dirname,'../labs/archive/power-rings/index.html'),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
    const ids=await p.evaluate(()=>TAKES.map(t=>t.id));
    for(let i=0;i<ids.length;i++){await new Promise(r=>setTimeout(r,250));const bad=await check(p);if(bad.length){fails++;console.log(W,ids[i],bad);}await p.screenshot({path:`${OUT}/${W}-${i+1}-${ids[i]}.png`});
      if(i===1){await p.evaluate(()=>{const e=document.getElementById('hold');e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));});await new Promise(r=>setTimeout(r,200));await p.screenshot({path:`${OUT}/${W}-hold.png`});await p.evaluate(()=>document.getElementById('hold').dispatchEvent(new PointerEvent('pointerup',{bubbles:true})));}
      await p.evaluate(()=>document.getElementById('next').click());}
    await p.evaluate(()=>document.getElementById('nope').click());let bad=await check(p);if(bad.length){fails++;console.log(W,'why',bad);}await p.screenshot({path:`${OUT}/${W}-why.png`});
    await p.evaluate(()=>{document.querySelector('#why button[data-r="still blocky"]').click();document.getElementById('next').click();document.getElementById('pick').click();document.getElementById('logBtn').click();});await p.screenshot({path:`${OUT}/${W}-log.png`});
    if(errs.length){fails++;console.log('page errors',errs);}await p.close();}
  console.log(fails?fails+' problems':'all clear',OUT);}finally{await b.close();}})();
