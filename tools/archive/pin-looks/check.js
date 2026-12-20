var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks labs/archive/pin-looks/ in headless Chrome at 390x700 and 360x600: every view of every direction (both racks and both pair splits
// on the lane, each page of All pins and Pairs, Up close, the No reasons sheet, the Log). Fails loudly if the page scrolls, anything
// sits off screen or has its text clipped, the page throws, a direction file did not load, or a direction's draw throws
// (marks of "none", a pin the direction says it doesn't draw, are listed but don't fail). Screenshots go to OUT (default /tmp/pin-looks/).
// usage: node tools/pin-looks/check.js [--test]   (--test builds with the _test directions into /tmp first and checks that copy;
//        a _test file's load and draw errors are expected and only listed)
// Fonts: served from FONTS (default /tmp/gamefonts/node_modules/@fontsource) in place of Google Fonts, as tools/grown-lab-shots.js does.
// Taps are element.click() through puppeteer, not real touch input.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const here=__dirname,root=path.join(here,'..','..'),test=process.argv.includes('--test');
const OUT=path.resolve(process.env.OUT||'/tmp/pin-looks');fs.mkdirSync(OUT,{recursive:true});
let page=path.join(root,'labs/archive/pin-looks/index.html');
if(test){page=path.join(OUT,'test-build.html');execFileSync('node',[path.join(here,'build.js'),'--test','--out',page],{stdio:'inherit'});}
if(!fs.existsSync(page)){console.log('FAIL no page at '+page+': run node tools/pin-looks/build.js');process.exit(1);}
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// the layout check, run in the page: no page scroll; every visible element inside the viewport; no text clipped by its own box
const LAYOUT=()=>{const o=[],de=document.documentElement,W=innerWidth,H=innerHeight;
  if(de.scrollHeight>H+1||de.scrollWidth>W+1||document.body.scrollHeight>H+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
  const name=e=>e.id?'#'+e.id:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')+(e.textContent?' "'+e.textContent.trim().slice(0,24)+'"':'');
  for(const e of document.querySelectorAll('#app *')){if(!e.getClientRects().length)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden')continue;
    const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
    if(r.left<-.5||r.top<-.5||r.right>W+.5||r.bottom>H+.5)o.push('off screen: '+name(e)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round).join(','));
    if(e.id==='logtext')continue;   // the log scrolls inside its own box
    const leaf=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    const clips=cs.overflowX!=='visible'||cs.overflowY!=='visible';   // a box that clips: nothing may spill; a visible box: no text may run out sideways
    if((clips&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1))||(leaf&&!clips&&e.scrollWidth>e.clientWidth+1))o.push('text clipped: '+name(e)+' '+e.scrollWidth+'x'+e.scrollHeight+' in '+e.clientWidth+'x'+e.clientHeight);
    if(['view','lanebox','allbox','pairbox','closebox'].includes(e.id)&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1))o.push('content cut: '+name(e)+' '+e.scrollWidth+'x'+e.scrollHeight+' in '+e.clientWidth+'x'+e.clientHeight);}
  for(const g of document.querySelectorAll('.v.on .fill')){const b=g.getBoundingClientRect();for(const c of g.querySelectorAll('canvas')){const r=c.getBoundingClientRect();if(r.left<b.left-.5||r.right>b.right+.5||r.top<b.top-.5||r.bottom>b.bottom+.5)o.push('canvas cut in '+name(g.closest('.v')));}}
  return o;};
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+', fallback fonts in use');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,shots=0;const drawErr={},none={},loadErr=new Set();
  for(const [w,h] of [[390,700],[360,600]]){
    const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const perr=[];p.on('pageerror',e=>perr.push(String(e.message||e)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+page,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,200));
    const info=await p.evaluate(()=>({dirs:PL.dirs.map(d=>({id:d.id,name:d.name})),load:window.PINLOOKS_LOADERR}));
    for(const [f,m] of info.load){loadErr.add(f+': '+m);if(!f.startsWith('_')){console.log(`FAIL ${w}x${h} could not load ${f}: ${m}`);bad++;}}
    const dir=path.join(OUT,`${w}x${h}`);fs.mkdirSync(dir,{recursive:true});
    const click=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('no '+s);e.click();},sel);
    const segClick=(sel,i)=>p.evaluate((s,i)=>{const b=document.querySelectorAll(s+' button')[i];if(b)b.click();return !!b;},sel,i);
    for(let i=0;i<info.dirs.length;i++){const d=info.dirs[i];await p.evaluate(i=>PL.go(i),i);
      const states=[
        ['lane-opening',async()=>{await click('#tabs [data-v="lane"]');await segClick('#rackseg',0);await segClick('#v-lane .splitseg',0);}],
        ['lane-opening-lr',async()=>{await segClick('#v-lane .splitseg',1);}],
        ['lane-hard',async()=>{await segClick('#rackseg',1);}],
        ['lane-hard-tb',async()=>{await segClick('#v-lane .splitseg',0);}],
        ['all-1',async()=>{await click('#tabs [data-v="all"]');await segClick('#allseg',0);}],
        ['all-2',async()=>{if(!await segClick('#allseg',1))return'skip';}],
        ['pairs-1',async()=>{await click('#tabs [data-v="pairs"]');await segClick('#pairseg',0);}],
        ['pairs-2',async()=>{await segClick('#pairseg',1);}],
        ['close',async()=>{await click('#tabs [data-v="close"]');await segClick('#v-close .splitseg',0);}],
        ['close-lr',async()=>{await segClick('#v-close .splitseg',1);}],
        ['no-sheet',async()=>{await click('#picks [data-p="no"]');await click('#chips button');await click('#picks [data-s="lr"]');}],
        ['log',async()=>{await click('#whyok');await click('#tabs [data-v="log"]');}],
      ];
      for(const [name,act] of states){const sk=await act();if(sk==='skip')continue;await new Promise(r=>setTimeout(r,60));
        const o=await p.evaluate(LAYOUT);const file=path.join(dir,`${String(i+1).padStart(2,'0')}-${d.id}-${name}.png`);await p.screenshot({path:file});shots++;
        if(o.length){bad++;console.log(`FAIL ${w}x${h} ${d.id} ${name}: ${o.slice(0,6).join(' | ')}${o.length>6?' | +'+(o.length-6)+' more':''}`);}}
      // undo the picks this run made, so each direction starts clean
      await p.evaluate(()=>{localStorage.removeItem('pinlooks-r1');});}
    const errs=await p.evaluate(()=>PL.errors);
    for(const [id,m] of Object.entries(errs))for(const [tag,msg] of Object.entries(m)){(/^none:/.test(msg)?none:drawErr)[id+' '+tag]=msg;}
    const log=await p.evaluate(()=>PL.logText());if(w===390)fs.writeFileSync(path.join(OUT,'log-sample.txt'),log);
    if(perr.length){const real=perr.filter(e=>!/^test:/.test(e));if(real.length){bad++;console.log(`FAIL ${w}x${h} page errors: ${real.join(' | ')}`);}}
    await p.close();}
  await browser.close();
  const de=Object.entries(drawErr),real=de.filter(([k])=>!k.startsWith('_'));
  if(Object.keys(none).length)console.log('drawn as "none" (the direction says it has no art for it): '+[...new Set(Object.keys(none))].join(', '));
  if(de.length)console.log((real.length?'FAIL ':'')+'draw errors ('+de.length+(real.length?'':', all in _test directions')+'): '+de.slice(0,12).map(([k,m])=>k+' ('+m+')').join('; ')+(de.length>12?' …':''));
  if(real.length)bad++;
  if(loadErr.size)console.log('load errors: '+[...loadErr].join('; '));
  console.log(`${shots} screenshots in ${OUT}; ${bad?bad+' problem'+(bad>1?'s':''):'all clear'}`);
  process.exit(bad?1:0);})();
