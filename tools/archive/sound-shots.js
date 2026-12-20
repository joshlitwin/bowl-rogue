var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the sound switches (9 December): Menu (from Your rack) with Sound and Music, both on and both off, and Your rack itself (unchanged),
// at 390x700 and 360x600, DPR 2, fonts from /tmp/gamefonts (as tools/counter-shots.js). Checks every button of the open sheet sits inside its box,
// none overlaps another or is cut off, the page doesn't scroll, and the switches read and save as expected (advten-sound).
// usage: node tools/sound-shots.js [outdir]   (default /tmp/sound-shots)
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),GAME='file://'+path.join(root,'labs/advancing-ten-pin/index.html');
const OUT=path.resolve(process.argv[2]||'/tmp/sound-shots');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const CASES={
  'rack':{q:'?tips=on',js:`openBuild();`,sheet:'rackSheet'},
  'menu':{q:'?tips=on',js:`openBuild();$('rackMenu').click();`,sheet:'menuSheet'},
  'menu-off':{q:'?tips=on',js:`openBuild();$('rackMenu').click();$('sndFx').click();$('sndMus').click();`,sheet:'menuSheet'},
  'menu-night':{q:'?tips=on',js:`stage='night';setChrome('night');openBuild();$('rackMenu').click();$('sndMus').click();`,sheet:'menuSheet'}};
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const errs=[],bad=[];
  for(const [w,h] of [[390,700],[360,600]])for(const [name,C] of Object.entries(CASES)){
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.on('pageerror',e=>errs.push(name+' '+w+': '+e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.removeItem('advten-sound');}catch(e){}});
    await p.goto(GAME+C.q,{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(300);
    await p.evaluate(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();if(!$('intro').hidden)$('introGo').click();});await sleep(200);
    await p.evaluate(C.js);await sleep(400);
    const chk=await p.evaluate(sh=>{const box=$(sh).querySelector('.box').getBoundingClientRect(),hd=[...$(sh).querySelectorAll('button, h2')].filter(e=>e.offsetParent!==null).map((e,n)=>({id:e.id||e.tagName+n,r:e.getBoundingClientRect(),cut:e.scrollWidth>e.clientWidth+1}));
      const o=[];hd.forEach(a=>{if(a.r.left<box.left-.5||a.r.right>box.right+.5)o.push(a.id+' outside the sheet');if(a.cut)o.push(a.id+' cut off');hd.forEach(b=>{if(a!==b&&a.r.left<b.r.right-.5&&b.r.left<a.r.right-.5&&a.r.top<b.r.bottom-.5&&b.r.top<a.r.bottom-.5&&a.id<b.id)o.push(a.id+' overlaps '+b.id);});});
      if(document.scrollingElement.scrollHeight>innerHeight+1)o.push('the page scrolls');
      return {o,ids:hd.map(a=>a.id+' '+Math.round(a.r.left)+'-'+Math.round(a.r.right)),fx:$('sndFx')&&$('sndFx').getAttribute('aria-pressed'),mus:$('sndMus')&&$('sndMus').getAttribute('aria-pressed'),key:localStorage.getItem('advten-sound')};},C.sheet);
    console.log(`${w}x${h} ${name}: ${chk.o.length?'FLAG '+chk.o.join('; '):'ok'}  [${chk.ids.join(', ')}] sound ${chk.fx} music ${chk.mus} key ${chk.key}`);if(chk.o.length)bad.push(name+' '+w);
    await p.screenshot({path:path.join(OUT,`${w}x${h}-${name}.png`)});await p.close();}
  await b.close();if(errs.length)console.log('page errors:\n'+errs.join('\n'));console.log(bad.length||errs.length?'FLAGGED':'all ok','->',OUT);process.exit(bad.length||errs.length?1:0);})();
