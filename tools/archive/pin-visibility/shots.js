var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of labs/archive/pin-patterns/ at 390x700 and 360x600: every view, each system, checking nothing scrolls or spills.
// usage: node tools/pin-visibility/shots.js [name ...]   env: OUT (default /tmp/pinvis-shots)
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),page='file://'+path.join(root,'labs/archive/pin-patterns/index.html'),out=process.env.OUT||'/tmp/pinvis-shots';fs.mkdirSync(out,{recursive:true});
const click=(sel,k)=>`document.querySelector('#${sel} button[data-k="${k}"]').click();`;
const S={
  'lane-today':click('systems','today')+click('views','lane'),
  'lane-caps-pw3':click('systems','caps')+click('views','lane')+click('pows',3),
  'lane-marks-night':click('systems','marks')+click('views','lane')+click('floors','night')+click('pows',1),
  'top-caps-computer':click('systems','caps')+click('views','top')+click('floors','computer'),
  'top-marks-arrival':click('systems','marks')+click('views','top')+click('floors','arrival')+click('pows',3),
  'card-today':click('systems','today')+click('views','card'),
  'card-caps-pw1':click('systems','caps')+click('views','card')+click('pows',1),
  'card-marks':click('systems','marks')+click('views','card'),
  'rack-marks-pw3':click('systems','marks')+click('views','rack')+click('pows',3)+click('floors','night'),
  'rack-caps':click('systems','caps')+click('views','rack'),
  'find-caps':click('systems','caps')+click('views','find')+"document.querySelector('#pick button[data-v=maybe]').click();",
};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars','--allow-file-access-from-files']});let bad=0;
  for(const n of names)for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(page,{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));
    try{await p.evaluate(S[n]);}catch(e){errs.push(String(e));}await new Promise(r=>setTimeout(r,250));
    const chk=await p.evaluate(()=>{const o=[],de=document.documentElement,m=document.querySelector('main');if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page '+de.scrollWidth+'x'+de.scrollHeight);
      if(m.scrollHeight>m.clientHeight+1)o.push('main '+m.scrollHeight+'>'+m.clientHeight);
      const st=document.getElementById('stage').getBoundingClientRect();document.querySelectorAll('#stage canvas,#stage .find').forEach(c=>{const r=c.getBoundingClientRect();if(!r.width)return;if(r.bottom>st.bottom+1||r.right>st.right+1||r.left<st.left-1)o.push('stage spill '+Math.round(r.right)+','+Math.round(r.bottom)+' > '+Math.round(st.right)+','+Math.round(st.bottom));});
      document.querySelectorAll('button').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)o.push('clipped "'+e.textContent+'"');});return o.slice(0,6);});
    const f=path.join(out,`${n}-${w}x${h}.png`);await p.screenshot({path:f});console.log((chk.length||errs.length?'CHECK ':'ok    ')+f+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;await p.close();}
  await b.close();process.exit(bad?1:0);})();
