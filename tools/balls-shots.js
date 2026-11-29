// Screenshots of the ball art sheet (labs/ball-art/) at both phone sizes, every tab plus close-ups, and a no-scroll check.
// usage: node tools/balls-shots.js [outdir=/tmp/balls-audit/shots]
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const path=require('path'),fs=require('fs');
const out=process.argv[2]||'/tmp/balls-audit/shots';fs.mkdirSync(out,{recursive:true});
const url='file://'+path.resolve(__dirname,'..','labs/ball-art/index.html');
(async()=>{const b=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]])for(const q of ['?tab=lane','?tab=shelf','?tab=large','?ball=toll','?ball=big']){
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto(url+q);const m=await p.evaluate(()=>({sh:document.documentElement.scrollHeight,ih:innerHeight,sw:document.documentElement.scrollWidth,iw:innerWidth,
      clipped:[...document.querySelectorAll('.cell')].filter(c=>c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1).length}));
    const f=path.join(out,`${w}x${h}-${q.replace(/[?=]/g,'')}.png`);await p.screenshot({path:f});
    console.log(w+'x'+h,q.padEnd(12),m.sh<=m.ih&&m.sw<=m.iw?'no scroll':'SCROLLS '+JSON.stringify(m),'cells clipped:',m.clipped,errs.length?'ERRORS '+errs[0]:'');await p.close();}
  await b.close();})();
