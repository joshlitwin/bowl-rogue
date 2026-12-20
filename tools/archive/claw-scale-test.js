var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// 18 December: the prize machine at high device scale. Filming the claw at 1080x1920 at device scale 5 or 6 threw a page error in clawDraw
// (drawImage of a canvas 0 px wide): a 1080x1920 frame at scale 6 is a 180x320 css page, where the case is laid out with no size, and the
// machine's art canvas was sized from it. clawDraw now skips a frame while the case has no size.
// This opens the claw in headless Chrome at device scale 2, 3, 5 and 6 at both phone sizes (and at the two full-frame trailer sizes,
// 216x384 at scale 5 and 180x320 at scale 6), lets the prizes fall, picks a stand, grabs, and waits for the prize in the hatch. It checks:
// no page errors, the claw reaches the won state, and (at the phone sizes) the case's backing store matches its css box times the scale.
// Mouse events only; nothing here tests real touch input.
// usage: node tools/claw-scale-test.js   env: PUPPETEER
const path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const lab='file://'+path.join(__dirname,'../labs/archive/grown-pins/index.html');
let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CASES=[];for(const [w,h] of [[390,700],[360,600]])for(const s of [2,3,5,6])CASES.push({w,h,s,phone:true});
CASES.push({w:216,h:384,s:5},{w:180,h:320,s:6});
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const c of CASES){const tag=`${c.w}x${c.h} at scale ${c.s}`;
    const p=await b.newPage();await p.setViewport({width:c.w,height:c.h,deviceScaleFactor:c.s,isMobile:true,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto(lab+'?guide=off',{waitUntil:'load'});await sleep(500);
    await p.evaluate(()=>{['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.cash=20;run.game=2;
      run.claw={prizes:[{kind:'pin',t:'tall',lv:1},{kind:'pin',t:'dwood',lv:1},{kind:'pin',t:'huddle',lv:2}],shook:false,took:null,placed:false,done:false};showClaw();});
    for(let i=0;i<50&&!(await p.evaluate(()=>CL&&CL.mode==='idle'));i++)await sleep(100);
    if(c.phone){const sz=await p.evaluate(()=>{const cv=$('clawCase'),r=cv.getBoundingClientRect();return{bw:Math.round(r.width*devicePixelRatio),bh:Math.round(r.height*devicePixelRatio),w:cv.width,h:cv.height};});
      ok(`${tag}: the case is drawn at the screen's pixels (${sz.w}x${sz.h})`,sz.w===sz.bw&&sz.h===sz.bh&&sz.w>0,sz);}
    await p.evaluate(()=>{CL.sel=1;clawUI();$('clawGo').click();});
    let m=null;for(let i=0;i<120;i++){m=await p.evaluate(()=>CL&&CL.mode);if(m==='got')break;await sleep(100);}
    ok(`${tag}: the grab runs through to the prize in the hatch`,m==='got',m);
    ok(`${tag}: no page errors`,!errs.length,errs.slice(0,2));await p.close();}
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
