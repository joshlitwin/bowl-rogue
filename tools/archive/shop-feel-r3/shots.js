// Screenshots of a shop-feel round 3 page at 390x700 and 360x600 (2x device pixels), with the game's fonts from local @fontsource files
// (the sandbox can't reach Google Fonts) and a no-scroll check.
// usage: node tools/shop-feel-r3/shots.js labs/shop-feel-<slug>/index.html [outdir]
//   env FONTS (default /home/claude/fonts/node_modules/@fontsource)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const page=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]||'/tmp/shop-feel-r3');
const F=process.env.FONTS||'/home/claude/fonts/node_modules/@fontsource';
const b64=f=>fs.readFileSync(f).toString('base64');
const css=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
fs.mkdirSync(out,{recursive:true});
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for(const [w,h] of [[390,700],[360,600]]){const p=await br.newPage();
    await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/Failed to load resource/.test(m.text())&&errs.push(m.text()));
    await p.goto('file://'+page,{waitUntil:'load'});await p.addStyleTag({content:css});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,600));
    const sc=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,iw:innerWidth,ih:innerHeight}));
    const f=path.join(out,path.basename(path.dirname(page))+`-${w}x${h}.png`);await p.screenshot({path:f});
    console.log(f,(sc.sw>sc.iw||sc.sh>sc.ih)?`SCROLLS ${sc.sw}x${sc.sh}`:'no scroll',errs.length?'ERRORS: '+errs.join(' | '):'');await p.close();}
  await br.close();})().catch(e=>{console.error(e);process.exit(1);});
