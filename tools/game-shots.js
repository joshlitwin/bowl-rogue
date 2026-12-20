// Screenshots of the game at fixed moments, the same every time (20 December cleanup): Math.random seeded, the run driven through the page's own
// functions (no needle noise), so a page before and after a change can be compared picture by picture. Two sizes, 390x700 and 360x600.
// Moments: game 1 opening, after two balls, the score card of a ball, the win card, the shop, Your rack, the menu, the magnifier, a boss game, Run over.
// usage: node tools/game-shots.js OUTDIR [PAGE]       compare: node tools/game-shots.js --diff DIR_A DIR_B (prints the share of pixels that differ)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';const sleep=ms=>new Promise(r=>setTimeout(r,ms));
if(process.argv[2]==='--diff'){(async()=>{const [A,B]=process.argv.slice(3);const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();
  for(const f of fs.readdirSync(A).filter(f=>f.endsWith('.png')).sort()){if(!fs.existsSync(path.join(B,f))){console.log(f,'missing in B');continue;}
    const r=await p.evaluate(async(a,c)=>{const ld=s=>new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.src=s;});const [x,y]=await Promise.all([ld(a),ld(c)]);
      if(x.width!==y.width||x.height!==y.height)return{size:true};const cv=new OffscreenCanvas(x.width,x.height),q=cv.getContext('2d');q.drawImage(x,0,0);const d1=q.getImageData(0,0,x.width,x.height).data;
      q.clearRect(0,0,x.width,x.height);q.drawImage(y,0,0);const d2=q.getImageData(0,0,x.width,x.height).data;let n=0,bx=[1e9,1e9,0,0];
      for(let i=0;i<d1.length;i+=4){if(Math.abs(d1[i]-d2[i])+Math.abs(d1[i+1]-d2[i+1])+Math.abs(d1[i+2]-d2[i+2])>30){n++;const k=i/4,X=k%x.width,Y=(k/x.width)|0;bx=[Math.min(bx[0],X),Math.min(bx[1],Y),Math.max(bx[2],X),Math.max(bx[3],Y)];}}
      return{pct:100*n/(d1.length/4),box:n?bx.map(v=>v>>1):null};},'data:image/png;base64,'+fs.readFileSync(path.join(A,f)).toString('base64'),'data:image/png;base64,'+fs.readFileSync(path.join(B,f)).toString('base64'));
    console.log((r.size?'SIZE ':r.pct>0.05?'DIFF ':'same ')+f+(r.size?'':' '+r.pct.toFixed(3)+'%'+(r.box?' in css box '+r.box.join(','):'')));}
  await b.close();})();return;}
const OUT=path.resolve(process.argv[2]||'/tmp/shots'),PAGE=path.resolve(process.argv[3]||path.join(__dirname,'../labs/first-run-guide/index.html'));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
const SEED=`(()=>{let a=0x2f6b1d;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  let c=1797000000000;Date.now=()=>(c+=7);})();`;
const THROW=`(function(){const sr=startRange();let best=null;for(let sx=90;sx<=270;sx+=30)for(let ex=100;ex<=260;ex+=16)for(const b of [-60,0,60]){if(sx<sr[0]||sx>sr[1])continue;
  const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(sx,ex,b),1,b/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const r=scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});if(!best||r.score>best.u)best={u:r.score,L:[sx,ex,b]};}
  const L=best.L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();})()`;
(async()=>{fs.mkdirSync(OUT,{recursive:true});const css=fontCss();
for(const [W,H] of [[390,700],[360,600]]){
  const b=await puppeteer.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files',`--window-size=${W},${H}`],defaultViewport:null});
  const p=(await b.pages())[0];await p.setViewport({width:W,height:H,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.evaluateOnNewDocument(SEED);await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  const ev=f=>p.evaluate(f);let n=0;const shot=async name=>{await sleep(900);await p.screenshot({path:path.join(OUT,`${W}x${H}-${String(++n).padStart(2,'0')}-${name}.png`)});};
  const vis=id=>p.evaluate(i=>{const e=document.getElementById(i);return!!e&&!e.hidden;},id);
  const play=async(until)=>{for(let i=0;i<300;i++){if(await until())return true;
      if(await vis('win')){await ev("document.getElementById('winNext').click()");await sleep(500);continue;}
      if(await vis('claw')){await ev('clawDone()');await sleep(500);continue;}
      if(await vis('shop')){await ev(`(function(){for(let oi=0;oi<run.pinOffers.length;oi++){const o=run.pinOffers[oi];const i=run.rack.findIndex(it=>it.t==='plain');if(o&&!o.bought&&run.cash>=o.cost&&i>=0)shopPlacePin(oi,i);}
        run.bought=true;skipAsk=true;document.getElementById('shopNext').click();})()`);await sleep(700);continue;}
      if(await vis('intro')){await ev("document.getElementById('introGo').click()");await sleep(500);continue;}
      if(await ev("g.mode==='aim'")){await ev(THROW);await sleep(2600);continue;}
      await sleep(400);}return false;};
  if(process.env.COV)await p.coverage.startJSCoverage({resetOnNavigation:false,includeRawScriptCoverage:true});
  await p.goto('file://'+PAGE+'?mute=1&fr=off&tips=off&guide=off&new=1',{waitUntil:'load'});await ev('document.fonts.ready');await sleep(1500);
  if(await vis('lenSheet'))await ev("document.getElementById('lenGo').click()");await sleep(800);
  await shot('game1-open');
  await ev(THROW);await sleep(700);await shot('ball-rolling');await sleep(2500);await shot('after-ball1');
  await ev(THROW);await sleep(3200);await shot('after-ball2');
  await ev("run.target=Math.min(run.target,total()+1)");await ev(THROW);await sleep(6000);await shot('win-card');
  await ev("document.getElementById('winNext').click()");await sleep(1500);await shot('shop');
  await ev(`(function(){const o=run.pinOffers[0];const i=run.rack.findIndex(it=>it.t==='plain');if(o&&run.cash>=o.cost)shopPlacePin(0,i);})()`);await sleep(600);await shot('shop-bought');
  await ev("run.bought=true;skipAsk=true;document.getElementById('shopNext').click()");await sleep(1500);if(await vis('intro')){await shot('intro');await ev("document.getElementById('introGo').click()");await sleep(800);}
  await shot('game2-open');
  await ev("typeof openBuild==='function'&&openBuild()");await sleep(800);await shot('your-rack');await ev("document.querySelectorAll('.sheet:not([hidden])').forEach(s=>s.hidden=true)");
  await ev("openBuild()");await sleep(500);await ev("document.getElementById('rackMenu').click()");await sleep(600);await shot('menu');await ev("document.getElementById('menuDone')&&document.getElementById('menuDone').click()");
  await ev("document.getElementById('zoomBtn')&&document.getElementById('zoomBtn').click()");await sleep(1200);await shot('magnifier');for(const lk of ['look2','look3']){await ev("document.getElementById('zoomLook')&&document.getElementById('zoomLook').click()");await sleep(900);await shot('magnifier-'+lk);}await ev("document.getElementById('zoomLook')&&document.getElementById('zoomLook').click()");await ev("document.getElementById('zoomBtn')&&document.getElementById('zoomBtn').click()");await sleep(600);
  await play(async()=>await ev("run.game>=2&&g.mode==='aim'&&g.frame===0&&!document.querySelector('.sheet:not([hidden])')"));await shot('boss-game');
  await ev("run.target=1e9");await play(async()=>await vis('over'));await sleep(3000);await shot('run-over');
  console.log(W+'x'+H,n,'shots, page errors',errs.length,errs.slice(0,2).join(' | '));if(process.env.COV){const cov=await p.coverage.stopJSCoverage();const out=[];for(const e of cov){if(!e.rawScriptCoverage)continue;for(const f of e.rawScriptCoverage.functions)if(f.functionName)out.push([f.functionName,f.ranges[0].count]);}require('fs').mkdirSync(process.env.COV,{recursive:true});require('fs').writeFileSync(require('path').join(process.env.COV,'shots-'+W+'x'+H+'.json'),JSON.stringify(out));}await b.close();}})();
