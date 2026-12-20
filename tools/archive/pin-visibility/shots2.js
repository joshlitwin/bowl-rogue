var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of labs/archive/pin-looks-2/ at 390x700 and 360x600: every view, each direction, checking nothing scrolls or spills.
// Google Fonts are answered from local copies when FONTS points at @fontsource (default /tmp/gamefonts/node_modules/@fontsource), so text sets as on the phone.
// usage: node tools/pin-visibility/shots2.js [name ...]   env: OUT (default /tmp/pinlooks2-shots)
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),page='file://'+path.join(root,'labs/archive/pin-looks-2/index.html'),out=process.env.OUT||'/tmp/pinlooks2-shots';fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const fontCss=()=>{const f=(fam,file,w)=>{const p=path.join(FONTS,file);return fs.existsSync(p)?`@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}) format("woff2")}`:'';};
  return f('Fugaz One','fugaz-one/files/fugaz-one-latin-400-normal.woff2',400)+f('Jost','jost/files/jost-latin-400-normal.woff2',400)+f('Jost','jost/files/jost-latin-500-normal.woff2',500);};
const click=(sel,k)=>`document.querySelector('#${sel} button[data-k="${k}"]').click();`;
const S={
  'lane-today':click('systems','today')+click('views','lane'),
  'lane-shapes':click('systems','shapes')+click('views','lane'),
  'lane-shapes-pw3':click('systems','shapes')+click('views','lane')+click('pows',3),
  'lane-suits-night':click('systems','suits')+click('views','lane')+click('floors','night')+click('pows',1),
  'lane-materials-computer':click('systems','materials')+click('views','lane')+click('floors','computer')+click('pows',3),
  'top-shapes-arrival':click('systems','shapes')+click('views','top')+click('floors','arrival'),
  'card-shapes-pw1':click('systems','shapes')+click('views','card')+click('pows',1),
  'card-suits':click('systems','suits')+click('views','card'),
  'card-materials':click('systems','materials')+click('views','card'),
  'rack-shapes-night':click('systems','shapes')+click('views','rack')+click('floors','night')+click('pows',3),
  'rack-materials':click('systems','materials')+click('views','rack'),
  'find-shapes':click('systems','shapes')+click('views','find')+"document.querySelector('#pick button[data-v=maybe]').click();",
  'find-suits-night':click('systems','suits')+click('floors','night')+click('views','find'),
};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars','--allow-file-access-from-files']});let bad=0;const css=fontCss();
  for(const n of names)for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
    await p.setRequestInterception(true);p.on('request',r=>/fonts\.googleapis\.com\/css/.test(r.url())?r.respond({status:200,contentType:'text/css',body:css}):/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(page,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
    try{await p.evaluate(S[n]);}catch(e){errs.push(String(e));}await new Promise(r=>setTimeout(r,250));
    const chk=await p.evaluate(()=>{const o=[],de=document.documentElement,m=document.querySelector('main');if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page '+de.scrollWidth+'x'+de.scrollHeight);
      if(m.scrollHeight>m.clientHeight+1)o.push('main '+m.scrollHeight+'>'+m.clientHeight);
      const st=document.getElementById('stage').getBoundingClientRect();document.querySelectorAll('#stage canvas,#stage .find').forEach(c=>{const r=c.getBoundingClientRect();if(!r.width)return;if(r.bottom>st.bottom+1||r.right>st.right+1||r.left<st.left-1)o.push('stage spill '+Math.round(r.right)+','+Math.round(r.bottom)+' > '+Math.round(st.right)+','+Math.round(st.bottom));});
      const say=document.getElementById('say');if(say.scrollHeight>say.clientHeight+1)o.push('say cut');
      document.querySelectorAll('button').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)o.push('clipped "'+e.textContent+'"');});return o.slice(0,6);});
    const f=path.join(out,`${n}-${w}x${h}.png`);await p.screenshot({path:f});console.log((chk.length||errs.length?'CHECK ':'ok    ')+f+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;await p.close();}
  await b.close();process.exit(bad?1:0);})();
