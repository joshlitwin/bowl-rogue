var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Score pop study (labs/archive/score-pop/, 8 December): end-state screenshots of every take on every frame at 390x700 and 360x600, with checks that
// nothing scrolls, no text is cut or spills out of its box, and the card stays on the stage; FILM=take:case also films one take with CDP screencast.
// The sandbox cannot reach Google Fonts, so the fonts come from local @fontsource files (see tools/gamefonts-shots.js).
// usage: node tools/score-pop-shots.js            -> OUT (default /tmp/score-pop-shots)/<W>-<take>-<case>.png
//        FILM=quick:big node tools/score-pop-shots.js  -> OUT/film-quick-big/f<k>-<ms>.png (390x700)
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const OUT=process.env.OUT||'/tmp/score-pop-shots';fs.mkdirSync(OUT,{recursive:true});
const page_=path.join(__dirname,'../labs/archive/score-pop/index.html');
const TAKES=['today','steady','duo','quick','sized'],CASES=['shot','plain','big'];
async function open(b,W,H){const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+page_,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);return p;}
const go=(p,ti,ci)=>p.evaluate((ti,ci)=>{const TK=['today','steady','duo','quick','sized'];while(TAKES[ti0()].id!==TK[ti])document.getElementById('next').click();function ti0(){return TAKES.findIndex(q=>q.name===document.getElementById('name').textContent);}
  document.querySelectorAll('#cases button')[ci].click();},ti,ci);
const check=p=>p.evaluate(()=>{const bad=[],d=document.documentElement;if(d.scrollHeight>innerHeight+1||d.scrollWidth>innerWidth+1)bad.push('page scrolls');
  for(const e of document.querySelectorAll('h1,#desc,button,.cases button,.goal b,#card *')){if(e.offsetParent===null)continue;const cs=getComputedStyle(e);if(cs.textOverflow==='ellipsis')bad.push('ellipsis '+e.id);
    if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&cs.overflow!=='visible')bad.push('cut: '+(e.id||e.className||e.tagName)+' '+e.textContent.slice(0,20));}
  for(const e of document.querySelectorAll('button')){if(e.offsetParent===null)continue;if(e.scrollWidth>e.clientWidth+1)bad.push('button text spills: '+e.textContent);}
  const st=document.getElementById('stage').getBoundingClientRect(),c=document.getElementById('card').getBoundingClientRect();if(c.width&&(c.left<st.left-1||c.right>st.right+1||c.bottom>st.bottom+1))bad.push('card off stage '+JSON.stringify([c.left,c.right,st.left,st.right]));
  const a=document.getElementById('app').getBoundingClientRect(),ft=document.getElementById('acts').getBoundingClientRect();if(ft.bottom>a.bottom+1)bad.push('footer below the fold');
  return bad;});
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});try{
  if(process.env.FILM){const [tk,cs]=process.env.FILM.split(':');const p=await open(b,390,700);const dir=path.join(OUT,'film-'+tk+'-'+cs);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    await go(p,TAKES.indexOf(tk),CASES.indexOf(cs));await new Promise(r=>setTimeout(r,300));let k=0;const t0=Date.now();const cdp=await p.target().createCDPSession();
    cdp.on('Page.screencastFrame',async fr=>{fs.writeFileSync(`${dir}/f${String(k++).padStart(3,'0')}-${Date.now()-t0}.png`,Buffer.from(fr.data,'base64'));try{await cdp.send('Page.screencastFrameAck',{sessionId:fr.sessionId});}catch(e){}});
    await cdp.send('Page.startScreencast',{format:'png',everyNthFrame:1,maxWidth:780,maxHeight:1400});await p.evaluate(()=>document.getElementById('replay').click());
    await new Promise(r=>setTimeout(r,+process.env.DUR||4200));await cdp.send('Page.stopScreencast');console.log(dir,k,'frames',p.errs);return;}
  let fails=0;for(const [W,H] of [[390,700],[360,600]]){const p=await open(b,W,H);
    for(let ti=0;ti<TAKES.length;ti++)for(let ci=0;ci<CASES.length;ci++){await go(p,ti,ci);await new Promise(r=>setTimeout(r,+process.env.WAIT||4000));
      const bad=await check(p);if(bad.length){fails++;console.log(W,TAKES[ti],CASES[ci],bad);}await p.screenshot({path:`${OUT}/${W}-${TAKES[ti]}-${CASES[ci]}.png`});}
    // the reason picker and the log sheet
    await p.evaluate(()=>document.getElementById('nope').click());let bad=await check(p);if(bad.length){fails++;console.log(W,'why',bad);}await p.screenshot({path:`${OUT}/${W}-why.png`});
    await p.evaluate(()=>{document.querySelector('#why button[data-r="still janky"]').click();document.getElementById('pick').click();document.getElementById('logBtn').click();});bad=await check(p);if(bad.length){fails++;console.log(W,'log',bad);}await p.screenshot({path:`${OUT}/${W}-log.png`});
    if(p.errs.length){fails++;console.log('page errors',p.errs);}await p.close();}
  console.log(fails?fails+' problems':'all clear',OUT);}finally{await b.close();}})();
