// One-off screenshot of the Grown pins lab (or any page under the repo) with the game fonts injected: run some setup JS, wait, shoot.
// usage: node tools/shot.js OUT.png WxH 'QUERY' 'SETUP JS' [WAIT_MS] [PAGE]   (PAGE defaults to labs/archive/grown-pins/index.html)
// Several shots in one browser: node tools/shot.js --batch FILE.json  ([{out,size,qs,js,wait,page,after}] ; after: JS run after the wait, then shot)
// Mouse events only; nothing here is real touch input.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let jobs;if(process.argv[2]==='--batch')jobs=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
  else{const [out,size,qs,js,wait,page]=process.argv.slice(2);jobs=[{out,size,qs,js,wait:+wait||600,page}];}
  const css=fontCss(),br=await puppeteer.launch({args:['--no-sandbox','--allow-file-access-from-files']});
  for(const j of jobs){const [W,H]=(j.size||'390x700').split('x').map(Number),p=await br.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+path.join(root,j.page||'labs/archive/grown-pins/index.html')+(j.qs||''),{waitUntil:'load'});
    if(css)await p.addStyleTag({content:css});await p.evaluate(()=>document.fonts.ready);await sleep(300);
    if(j.js)try{await p.evaluate(j.js);}catch(e){errs.push('setup: '+e.message);}
    await sleep(j.wait||600);if(j.after)try{await p.evaluate(j.after);}catch(e){errs.push('after: '+e.message);}if(j.after)await sleep(j.wait2||300);
    const sc=await p.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight}));
    await p.screenshot({path:j.out});console.log(j.out,W+'x'+H,sc.w>W||sc.h>H?'SCROLLS '+sc.w+'x'+sc.h:'no scroll',errs.length?'ERRORS: '+errs.join(' | '):'');await p.close();}
  await br.close();})();
