var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Shots of what tools/ship/build.js put into the main game (14 December): the boss card with its mascot, the prize counter, each level's backdrop.
// Fails on page errors or a page that scrolls. usage: OUT=/tmp/ship node tools/ship/shots.js
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,process.env.PAGE||'labs/archive/grown-pins/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/ship');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';


const SET=JSON.parse(fs.readFileSync(path.join(root,'assets/pixellab/backdrops/set.json'),'utf8')).items;
const JOBS=[['boss-pick',`run.bosses=['pick'].concat(run.bosses.filter(x=>x!=='pick'));run.game=2;startGame();showIntro();`],['boss-ceil',`run.bosses=['ceil'].concat(run.bosses.filter(x=>x!=='ceil'));run.game=2;startGame();showIntro();`],
  ['boss-tentacle',`run.bosses=['tentacle'].concat(run.bosses.filter(x=>x!=='tentacle'));run.game=2;startGame();showIntro();`],
  ['counter',`['intro','win','shop','over'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});run.claw={prizes:rollPrizes(),shook:false,took:null,placed:false,done:false};showClaw();`]]
  .concat(SET.map(it=>['bd-'+it.k,'',`?new=1&stage=${it.stage}&looks=${it.look}`]));
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});let bad=0;
  for(const [w,h] of [[390,700],[360,600]])for(const [name,code,q] of JOBS){if(h===600&&name.startsWith('bd-')&&!['bd-sunset','bd-lounge'].includes(name))continue;
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab+(q||''));await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,900));
    if(code){await p.evaluate('try{'+code+'}catch(e){window.__e=String(e)}');}await new Promise(r=>setTimeout(r,1200));
    const chk=await p.evaluate(n=>{const o=[];if(window.__e)o.push(window.__e);if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');
      if(n.startsWith('boss')){const a=document.getElementById('bossArt');if(!a||a.hidden)o.push('no mascot');}if(n==='counter'&&$('claw').hidden)o.push('no counter');return o;},name);
    if(chk.length||err.length){bad++;console.log(`FAIL ${w}x${h} ${name}: ${chk.concat(err).join('; ')}`);}
    await p.screenshot({path:`${OUT}/${w}-${name}.png`});await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
