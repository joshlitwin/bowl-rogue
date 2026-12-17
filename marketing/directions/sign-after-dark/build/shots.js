// node shots.js [suffix] : screenshots of the page at three sizes, first screen and full page
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const path=require('path');
const URL='file:///home/claude/bowl-rogue/marketing/directions/sign-after-dark/index.html';
const OUT='/tmp/mkt-dir/sign-after-dark';const suf=process.argv[2]||'';
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']});
 for(const [w,h,dsf] of [[390,700,3],[360,600,2],[1440,900,1]]){
  const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:dsf,isMobile:w<900,hasTouch:w<900});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('requestfailed',r=>errs.push('failed '+r.url()));
  await p.goto(URL,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,800));
  await p.screenshot({path:`${OUT}/first-${w}x${h}${suf}.png`});
  // scroll through so the loops load and play, then back up for the full page
  const H=await p.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<H;y+=h/2){await p.evaluate(y=>scrollTo(0,y),y);await new Promise(r=>setTimeout(r,500));}
  await new Promise(r=>setTimeout(r,800));
  const info=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,H:document.documentElement.scrollHeight,
    vids:[...document.querySelectorAll('video')].map(v=>v.currentSrc.split('/').pop()+':'+v.readyState+':'+(v.paused?'paused':'playing')+':'+v.videoWidth),
    px:getComputedStyle(document.documentElement).getPropertyValue('--px'),play:JSON.stringify(document.querySelector('.play').getBoundingClientRect())}));
  await p.evaluate(()=>scrollTo(0,0));await new Promise(r=>setTimeout(r,300));
  await p.screenshot({path:`${OUT}/full-${w}x${h}${suf}.png`,fullPage:true});
  console.log(w+'x'+h,JSON.stringify(info),errs.join(' | '));await p.close();}
 await b.close();})();
