var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Playtest round of 3 December 2026 (docs/design/playtest-dec3/): stills of the states new players were shown, in the Pin families
// lab (?pins=new), at 390x700 (and 360x600 with SMALL=1). Each scenario sets up a run with the game's own functions, then presses the
// shop's buttons with emulated touch taps where it can (Move, Sell, power bands, Buy) and shoots after each step.
// usage: node tools/playtest-dec3/shots.js [scenario ...]   env: OUT (default /tmp/pt-dec3), SMALL=1
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=process.env.OUT||'/tmp/pt-dec3';fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const fontCss=()=>{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);};
const PF=fs.readFileSync(path.join(root,'tools/pin-families-shots.js'),'utf8');
const KIT=eval(PF.match(/const DRIVE_=([^\n]*)\n/)[1].replace("./counter-lib.js",path.join(root,'tools/counter-lib.js')))+PF.match(/const KIT=DRIVE_\+`([\s\S]*?)`;/)[1];   // the counter's cdrag/ctap/oi/cend, then the same kit
// a run part-way into level 1 / 2 with a few special pins and powers on it
const MIDRUN=`var midrun=function(){run.rack[0].pw=['quick','spark'];run.rack[2]=newItem('anchor');run.rack[2].pw=['rent'];run.rack[4]=newItem('twin');run.rack[4].pw=['quick','spark','lantern'];run.rack[6]=newItem('runner');run.rack[7].pw=['rent'];};
var offer=function(ts){run.pinOffers=ts.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();};
var toShop=function(cash){winGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;CL=null;}run.cash=cash;showShop();};`;
const S={
  // the first screen of a brand-new player: game 1, ball 1 (tips on)
  'first-game':{qs:'?tips=on&progress=on',steps:[{shot:'a'}, {js:`good(2);`,wait:1500,shot:'b-after2'},{js:`good(2);quiet();`,shot:'c-after4'}]},
  'win-card':{qs:'',steps:[{js:`winGame();`,wait:3200,shot:'a'}]},
  'shop-first':{qs:'?tips=on&progress=on',steps:[{js:`winGame();`,wait:3200},{tap:'#winNext',wait:1200,shot:'a-arrive'},{js:`if(!$('claw').hidden){}`,shot:'b'}]},
  // Focus 1: sell and move. Since 8 December the shop is the Pro shop counter: a power is moved or sold by dragging its ring out of the pin's card
  'sellmove':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(9);`,shot:'a-shop'},
     {js:`ctap('rack',4);`,shot:'b-pin-tapped'},
     {js:`cdrag('ring',1,['spot',5],'none');`,shot:'c-ring-held-over-pin'},
     {js:`cend();ctap('rack',4);cdrag('ring',1,['spot',5]);`,shot:'e-moved'},
     {js:`ctap('rack',4);cdrag('ring',0,['spot',7],'none');`,shot:'g-second-move-price'},{js:`cend();`}]},
  'sell':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(4);`},{js:`ctap('rack',0);cdrag('ring',1,['sell'],'none');`,shot:'a-band'},{js:`cend();ctap('rack',0);cdrag('ring',1,['sell']);`,shot:'b-sold'}]},
  'move-to-full':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(9);ctap('rack',0);cdrag('ring',0,['spot',4],'none');`,shot:'a-full'},{js:`cend();`}]},
  'power-buy-full':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(20);`},{js:`cdrag('pow',0,null,'none');`,shot:'a-power-picked'},{js:`cend();cdrag('pow',0,['spot',4],'none');`,shot:'b-onto-full'},{js:`cend();`}]},
  'pin-replace':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(20);offer(['echo','tall','mirror']);showShop();`,shot:'a-offers'},
     {js:`cdrag('pin',0,['spot',4],'none');`,shot:'b-pin-picked'},{js:`cend();cdrag('pin',0,['spot',4]);`,shot:'c-after-place-on-twin'}]},
  'tiers':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(25);offer(['ringer','sleeper','encore']);showShop();`,shot:'a'},{js:`ctap('pin',2);`,shot:'b-rare-tapped'}]},
  'gear':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(25);`},{js:`ctap('gear',0);`,shot:'a-gear-tapped'},{js:`ctap('ball',0);`,shot:'b-ball-tapped'}]},
  'rack':{qs:'',steps:[{js:MIDRUN+`midrun();startGame();if(!$('intro').hidden)$('introGo').click();quiet();openBuild();`,shot:'a'}]},
  'claw':{qs:'',steps:[{js:`toClaw();`,shot:'a-idle'},{js:`clawShakeIt();clawRun(300);`,shot:'b-shaken'}]},
  'boss-intro':{qs:'',steps:[{js:`run.game=2;startGame();showIntro();`,shot:'a'}]},
  'boss-lane':{qs:'',steps:[{js:`run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();quiet();`,shot:'a'}]},
  'shop-bosses':{qs:'',steps:[{js:MIDRUN+`midrun();toShop(10);`},{tap:'#shopResult .bosses button:nth-child(1)',shot:'a-boss-tapped'}]},
  'run-over':{qs:'',steps:[{js:`run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();run.target=400;weak();`,wait:3500,shot:'a'}]},
  // the boss path with the game's own timers: game 2's shop -> Next (boss intro) -> win the boss game -> its card -> the prize counter
  'boss-flow':{qs:'',steps:[{js:`winGame();`,wait:3200},{tap:'#winNext',wait:1500},{js:`if(!$('claw').hidden){$('claw').hidden=true;CL=null;showShop();}`},{js:`skipAsk=true;`},{tap:'#shopNext',wait:1500},
     {js:`winGame();`,wait:3200},{tap:'#winNext',wait:1500},{js:`skipAsk=true;`},{tap:'#shopNext',wait:1500,shot:'a-intro'},{tap:'#introGo',wait:1200,shot:'b-lane'},
     {js:`winGame();`,wait:6000,shot:'c-card'},{tap:'#winNext',wait:4000,shot:'d-claw'}]},
  'run-over-l1':{qs:'',steps:[{js:`run.target=400;weak();`,wait:3500,shot:'a'}]},
  'midboard':{qs:'',steps:[{js:MIDRUN+`midrun();startGame();if(!$('intro').hidden)$('introGo').click();for(let i=0;i<3;i++)good(1,2);quiet();`,shot:'a'},{js:`peek(g.pins.filter(p=>!p.down).sort((a,b)=>b.k-a.k)[0]);`,shot:'b-peek'}]},
};
const W=process.env.SMALL?[360,600]:[390,700];
(async()=>{const css=fontCss();
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files']});
  for(const name of (process.argv.slice(2).length?process.argv.slice(2):Object.keys(S))){const sc=S[name];if(!sc){console.log('no scenario',name);continue;}
    const p=await browser.newPage();await p.setViewport({width:W[0],height:W[1],deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+game+(sc.qs||'?pins=new'),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,500));
    await p.evaluate(KIT);
    for(const st of sc.steps){
      if(st.js)try{await p.evaluate(st.js);}catch(e){errs.push('js: '+e);}
      if(st.tap){const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,dis:e.disabled};},st.tap);
        if(!r)errs.push('no element '+st.tap);else{if(r.dis)errs.push('disabled '+st.tap);await p.touchscreen.tap(r.x,r.y);}}
      await new Promise(r=>setTimeout(r,st.wait||700));
      if(st.shot){const f=path.join(out,`${name}-${st.shot}${process.env.SMALL?'-360':''}.png`);await p.screenshot({path:f});
        const info=await p.evaluate(()=>({cash:run.cash,moves:run.moves||0,msg:(document.getElementById('shopMsg')||{}).textContent,scroll:document.documentElement.scrollHeight>innerHeight+1}));
        console.log(f,JSON.stringify(info));}}
    if(errs.length)console.log('  ERR',name,errs.join(' | '));
    await p.close();}
  await browser.close();})();
