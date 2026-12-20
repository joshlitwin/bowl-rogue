var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Smoke test of the Spray Can Street copy (labs/archive/spray-can-run/) in headless Chrome: every boss's game is started and a few balls are thrown
// in real time (the needle, the roll, the advance), so every drawing path of the skin runs: posts, the bucket, the sweep bar, the closed side,
// bolts, the short line, pops and the ball's card. Page errors fail it. A screenshot of each boss mid-game goes to OUT (default /tmp/spray/smoke).
// usage: node tools/spray-can-run/smoke.js [boss ...]   env: CAM=game (the game's camera), FONTS as tools/grown-lab-shots.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),page=path.join(root,'labs/archive/spray-can-run/index.html'),out=process.env.OUT||'/tmp/spray/smoke';fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return '';const f=(pkg,file,fam,w)=>{const p=path.join(FONTS,pkg,'files',file);return fs.existsSync(p)?`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}) format('woff2');}`:'';};
  return f('bungee','bungee-latin-400-normal.woff2','Bungee',400)+f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const ALL=['short','sweep','bolted','tentacle','quota','flat','cold','fine','pick','early','ceil','steep','single','shuffle','side','bare','strike','fresh','late','soft'];
const bosses=process.argv.slice(2).length?process.argv.slice(2):ALL;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const css=fontCss();const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  let bad=0;
  for(const k of bosses){const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(String(e.message)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+page+'?tips=off&new=1'+(process.env.CAM?'&cam='+process.env.CAM:''),{waitUntil:'load'});await sleep(500);
    const st=await p.evaluate(k=>{try{run.bosses[0]=k;run.game=2;startGame();if($('intro')&&!$('intro').hidden&&$('introGo'))$('introGo').click();return BOSS?BOSS.name:'no boss';}catch(e){return 'ERR '+e.message;}},k);
    let shot=false;
    for(let ball=0;ball<4;ball++){
      await p.evaluate(()=>{try{if(g.mode!=='aim')return;g.sx=150+Math.random()*60;g.ex=160+Math.random()*40;g.bx=180;g.bend=0;throwBall();g.phase=.25;throwBall();}catch(e){console.error('throw '+e.message);}});
      for(let i=0;i<40;i++){await sleep(100);const m=await p.evaluate(()=>g.mode);if(ball===1&&!shot&&m==='roll'&&i>3){await p.screenshot({path:path.join(out,k+'-roll.png')});shot=true;}if(m==='aim'||m==='over')break;}
      const m=await p.evaluate(()=>g.mode);if(m==='over')break;}
    await p.screenshot({path:path.join(out,k+'.png')});
    console.log((errs.length?'FAIL ':'ok   ')+k.padEnd(9)+st+(errs.length?'  '+[...new Set(errs)].slice(0,3).join(' | '):''));if(errs.length)bad++;
    await p.close();}
  await b.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})();
