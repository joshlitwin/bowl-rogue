var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of labs/archive/ball-styles/ (round 2) at 390x700 and 360x600 (each view, and the lane mid-roll) into marketing/release-check/ball-styles-r2/; checks no view but Picks and Log scrolls.
// Also a review sheet: every look at the foul line (r 10) and at the pins (r 5), each still and in four roll steps, at 4x.
// (Round 1's shots stay in marketing/release-check/ball-styles/.)
const path=require('path'),fs=require('fs');const puppeteer=require(process.env.PUPPETEER_PATH||'/opt/npm-tools/node_modules/puppeteer');
const ROOT=path.join(__dirname,'..','..'),OUT=path.join(ROOT,'marketing/release-check/ball-styles-r2'),URL='file://'+path.join(ROOT,'labs/archive/ball-styles/index.html');
const SHEET=process.argv.includes('--sheet');
fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  if(!SHEET)for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.goto(URL,{waitUntil:'load'});await p.waitForFunction('window.READY===1');await new Promise(r=>setTimeout(r,300));
    const tag=w+'x'+h;await p.screenshot({path:`${OUT}/lane-${tag}.png`});
    for(const [id,t] of [['taxi',700],['beach',1000],['neon',400],['star',850]]){await p.evaluate(id=>{document.querySelector(`#tray button[data-id="${id}"]`).click();},id);await new Promise(r=>setTimeout(r,t));await p.screenshot({path:`${OUT}/lane-rolling-${id}-${tag}.png`});}
    for(const v of ['vGrid','vPicks','vLog']){await p.evaluate(v=>show(v),v);await new Promise(r=>setTimeout(r,200));await p.screenshot({path:`${OUT}/${v.slice(1).toLowerCase()}-${tag}.png`});}
    const sc=await p.evaluate(()=>{const r={};show('vLane');r.page=document.documentElement.scrollHeight>innerHeight;for(const v of ['vLane','vGrid']){show(v);const e=document.getElementById(v);r[v]=e.scrollHeight>e.clientHeight+1||document.body.scrollHeight>innerHeight+1;}return r;});
    console.log(tag,'overflow',JSON.stringify(sc),'errors',errs.length?errs:'none');await p.close();}
  const p=await b.newPage();await p.setViewport({width:900,height:1400});await p.goto(URL,{waitUntil:'load'});await p.waitForFunction('window.READY===1');
  await p.evaluate(()=>{document.body.innerHTML='';document.body.style.cssText='overflow:visible;height:auto;display:block;background:#8a4e26;padding:8px';
    for(const s of STYLES){const row=document.createElement('div');row.style.cssText='display:flex;gap:10px;align-items:flex-end;margin:2px 0;font:14px sans-serif;color:#fff';
      const add=(r,f)=>{const sp=BALLART.get(s.id,r,f),k=document.createElement('canvas');k.width=sp.width;k.height=sp.height;k.getContext('2d').drawImage(sp,0,0);k.style.cssText=`width:${sp.width*4}px;height:${sp.height*4}px;image-rendering:pixelated`;row.appendChild(k);};
      add(10);for(const f of [2,4,6,9])add(10,f);add(5);for(const f of [2,4,6,9])add(5,f);const n=document.createElement('span');n.textContent=s.name+(s.r1?'':'  (new)');row.appendChild(n);document.body.appendChild(row);}});
  await p.screenshot({path:`${OUT}/sheet-all-styles.png`,fullPage:true});await b.close();})();
