var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks labs/archive/picture-subjects/ in headless Chrome at 390x700 and 360x600: every piece in every set, the Change box and the Log.
// Fails if the page scrolls, anything sits off screen, text is clipped, the art is missing, or the page throws. Taps are element.click(),
// not real touch input. Screenshots go to OUT (default /tmp/picture-subjects/). Fonts come from FONTS, as in tools/pin-looks/check.js.
// usage: node tools/picture-subjects/check.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),page=path.join(root,'labs/archive/picture-subjects/index.html');
const OUT=path.resolve(process.env.OUT||'/tmp/picture-subjects');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';
const LAYOUT=()=>{const o=[],de=document.documentElement,W=innerWidth,H=innerHeight;
  if(de.scrollHeight>H+1||de.scrollWidth>W+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
  const nm=e=>e.id?'#'+e.id:e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className?'.'+e.className.split(' ')[0]:'')+' "'+e.textContent.trim().slice(0,24)+'"';
  for(const e of document.querySelectorAll('#app *, #log.on *')){if(!e.getClientRects().length)continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
    if(r.left<-.5||r.top<-.5||r.right>W+.5||r.bottom>H+.5)o.push('off screen: '+nm(e));
    if(e.id==='logtx'||e.tagName==='INPUT')continue;const cs=getComputedStyle(e);
    const clips=cs.overflowX!=='visible'||cs.overflowY!=='visible';const leaf=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if((clips&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1))||(leaf&&e.scrollWidth>e.clientWidth+1))o.push('text clipped: '+nm(e));}
  const a=document.getElementById('art');if(a.isConnected&&document.getElementById('acts').getClientRects().length){const ar=a.getBoundingClientRect();
    if(!a.querySelector('img,canvas'))o.push('no art');for(const c of a.querySelectorAll('img,canvas')){const r=c.getBoundingClientRect();if(r.top<ar.top-.5||r.bottom>ar.bottom+.5||r.width<20)o.push('art cut or tiny');}}
  return o;};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});let bad=0,n=0;
  for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(String(e.message)));
    await p.goto('file://'+page);await p.evaluate(()=>{localStorage.clear();});await p.reload();await p.evaluate(()=>document.fonts.ready);
    const sizes=await p.evaluate(()=>PS.SETS.map(s=>s.items.length));
    for(let s=0;s<3;s++)for(let i=0;i<sizes[s];i++){await p.evaluate((s,i)=>PS.go(s,i),s,i);const o=await p.evaluate(LAYOUT);n++;
      if(o.length){bad++;const nm=await p.evaluate(()=>document.getElementById('nm').textContent);console.log(`FAIL ${w}x${h} ${['gear','bosses','pins'][s]} ${nm}: ${o.join('; ')}`);}
      if(i<2||(s===2&&i===14))await p.screenshot({path:`${OUT}/${w}-${s}-${i}.png`});}
    await p.evaluate(()=>PS.go(2,20));await p.click('#change');await p.type('#inp','A long description of something else to check the box');
    let o=await p.evaluate(LAYOUT);if(o.length){bad++;console.log(`FAIL ${w}x${h} change box: ${o.join('; ')}`);}await p.screenshot({path:`${OUT}/${w}-change.png`});
    await p.click('#save');await p.evaluate(()=>PS.go(0,0));await p.click('#right');await p.click('#openlog');
    o=await p.evaluate(LAYOUT);if(o.length){bad++;console.log(`FAIL ${w}x${h} log: ${o.join('; ')}`);}await p.screenshot({path:`${OUT}/${w}-log.png`});
    const lt=await p.evaluate(()=>PS.logText());if(!/Overtime/.test(lt)||!/Target pin: A long/.test(lt)){bad++;console.log('FAIL log text:\n'+lt);}
    await p.reload();const kept=await p.evaluate(()=>Object.keys(PS.U).length);if(kept!==2){bad++;console.log('FAIL answers not kept after reload: '+kept);}
    if(err.length){bad++;console.log(`FAIL ${w}x${h} page errors: ${err.join(' | ')}`);}await p.close();}
  await b.close();console.log(`${n} screens checked, screenshots in ${OUT}; ${bad?bad+' failing':'all clear'}`);process.exit(bad?1:0);})();
