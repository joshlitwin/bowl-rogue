// Checks the preview's pin card and picture tags (tools/preview/read.js) and screenshots them; was: still mocks of ways to read which pin is which while aiming (Josh, 14 December, 10:50: "knowing what pins you're aiming at and what
// combinations are showing up each turn is pretty important for your throwing strategy … we need to nail down before we start getting testers").
// One board, one aim, several looks, screenshotted at phone size (390 by 700, 3x screen) from labs/pin-density/ with each look patched in.
// usage: node tools/pin-read-mocks/mock.js   → OUT (default /tmp/pin-read-mocks)/<look>.png
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,process.env.PAGE||'labs/preview/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/pin-read-mocks');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';

const SETUP=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.rack[6]=newItem('slow');run.cash=24;run.game=1;applyKit();rollOffers();composeOffers();
  $('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;
  [[0,4],[1,8],[2,32],[3,4],[4,16],[5,8],[6,2],[7,32],[8,4],[9,1]].forEach(([i,v])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p)p.v=v;});`;
const STEPS={
  card:`const q=g.pins.find(q=>q.item===run.rack[4]);peek(q);`,
  next:`NHOLD=true;nextBtn();`,
  zoom:`ZOOM.open();`,
  zoomsharp:`ZOOM.open();setTimeout(()=>$('zoomLook').click(),500);`,
  zoompixel:`ZOOM.open();setTimeout(()=>{$('zoomLook').click();$('zoomLook').click();},500);`,
  zoomnext:`ZOOM.open();setTimeout(()=>{NHOLD=true;nextBtn();},450);`,
  plain:``,
};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});let bad=0;
  for(const [w,h] of [[390,700],[360,600]])for(const [name,code] of Object.entries(STEPS)){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab);await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,500));
    await p.evaluate('try{'+SETUP+';g.ex=172;fixBend&&fixBend();null}catch(e){String(e.stack)}');await p.evaluate(code);await new Promise(r=>setTimeout(r,1100));
    const chk=await p.evaluate(n=>{const o=[];if(n==='card'){const el=document.getElementById('laneInfo'),r=el.getBoundingClientRect(),l=document.getElementById('lane').getBoundingClientRect();if(el.hidden)o.push('no card');if(r.bottom>innerHeight||r.left<0||r.right>innerWidth)o.push('card off screen');if(!el.querySelector('.icp'))o.push('no picture on the card');}
      if(n.startsWith('zoom')){const want={zoom:'soft',zoomnext:'soft',zoomsharp:'sharp',zoompixel:'pixel'}[n];if(READ.mode!==want)o.push('look is '+READ.mode+', not '+want);if(READ.mode!=='soft'&&!READ.hd)o.push('pins not handed over');if(!READ.drawn)o.push('no pictures drawn in the tags');}if((n==='plain'||n==='next')&&READ.hd)o.push('high-definition view on without the zoom');if(n==='plain'&&!g.pins.some(p=>READ.markOf(p.item)))o.push('no marked pins to check');if(n==='plain'){const k=document.getElementById('laneSoft');if(!k||k.hidden)o.push('soft lane not showing');else{const a=k.getBoundingClientRect(),b=cv.getBoundingClientRect();if(Math.abs(a.left-b.left-cv.clientLeft)>1||Math.abs(a.top-b.top-cv.clientTop)>1||Math.abs(a.width-cv.clientWidth)>1)o.push('soft lane not over the lane');}o.push&&console.log('soft lane ms',READ.laneSoftMs.toFixed(1));}if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');return o;},name);
    if(chk.length||err.length){bad++;console.log(`FAIL ${w}x${h} ${name}: ${chk.concat(err).join('; ')}`);}
    await p.screenshot({path:`${OUT}/${w}-${name}.png`});await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
