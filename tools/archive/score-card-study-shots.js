var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the score card study (labs/archive/score-card-study/): every treatment on every ball, at 390x700 and 360x600,
// at rest (the card's end state), Tally on the lane mid-count, and the tap-for-detail treatments opened. Checks nothing scrolls or spills.
// Fonts as in tools/gamefonts-shots.js (the sandbox cannot reach Google Fonts):
//   mkdir -p /tmp/gamefonts && cd /tmp/gamefonts && npm install @fontsource/fugaz-one @fontsource/jost
// usage: node tools/score-card-study-shots.js   (OUT default /tmp/score-card-study-shots)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const page=path.join(__dirname,'..','labs/archive/score-card-study/index.html');
const out=path.resolve(process.env.OUT||'/tmp/score-card-study-shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';
const CHECK=`(()=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page scrolls');
  const app=document.getElementById('app').getBoundingClientRect(),st=document.getElementById('stage').getBoundingClientRect(),c=document.getElementById('card').getBoundingClientRect();
  if(c.left<st.left-1||c.right>st.right+1||c.bottom>st.bottom+1)o.push('card leaves the stage');
  document.querySelectorAll('header,#desc,.cases button,footer:not([hidden]) button,#note').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)o.push('cut: '+e.textContent.trim().slice(0,30));});
  if(document.getElementById('desc').getBoundingClientRect().height>40)o.push('description runs past two lines');
  if(app.bottom>innerHeight+1)o.push('app taller than the screen');return o;})()`;
(async()=>{if(!css)console.log('note: no local fonts, shots use fallback type');
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});
  let bad=0,n=0;
  for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.on('pageerror',e=>{bad++;console.log('ERR',String(e));});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+page,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
    const shot=async(name,js,at)=>{await p.evaluate(js+`;t0=performance.now()-${at*1000};`);await new Promise(r=>setTimeout(r,350));
      const o=await p.evaluate(CHECK);const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;if(o.length){bad++;console.log('CHECK',path.basename(file),o.join('; '));}};
    for(let t=0;t<5;t++)for(let c=0;c<3;c++){const sel=`ti=${t};ci=${c};show();fit();`,nm=['tally','chips','grouped','number','blocks'][t]+'-'+['shot','plain','big'][c];
      await shot(nm,sel,4);
      if(t===0&&c!==1){await shot(nm+'-mid',sel,c===0?1.75:1.6);await shot(nm+'-early',sel,.85);}
      if(t===4&&c!==1)await shot(nm+'-mid',sel,1.0);
      if((t===2||t===3)&&c!==1){await shot(nm+'-open',sel+`card.click();`,4);}}
    await shot('log',`ti=1;ci=0;show();document.getElementById('pick').click();ti=2;show();document.getElementById('nope').click();document.querySelector('#why [data-r="too busy"]').click();document.getElementById('logBtn').click();`,4);
    await shot('why',`document.getElementById('logClose').click();ti=3;show();document.getElementById('nope').click();`,4);
    await p.close();}
  console.log(n+' shots in '+out+(bad?', '+bad+' problems':', no problems'));await b.close();})();
