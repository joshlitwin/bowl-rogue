var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots for the balls change (a ball only changes the hit; Rush, Brake, Deep net, Back row pass and Seed are gear; every ball a shaded sphere).
// Each screen at 390x700 and 360x600 with the check from tools/gamefonts-shots.js (nothing scrolls, nothing is cut or spills, no ellipsis), then contact sheets,
// and one enlarged strip per level palette of every ball on the lane at the line, mid-lane and at the pins (cut from the game's own canvas).
// The sandbox cannot reach Google Fonts, so the fonts come from local @fontsource files, as in tools/gamefonts-shots.js.
// usage: node tools/ballsgame-shots.js [name ...]     env: OUT (default /tmp/ballsgame/shots), PALS (default rec,night), FONTS, STRIPS=0 to skip the strips, SHEETS=0 to skip the contact sheets
// Stills only: they show layout and the sprites, not how the ball looks in motion, and no touch input is exercised.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(process.env.OUT||'/tmp/ballsgame/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
const CHECK=new Function('return ('+/const CHECK=([\s\S]*?)\nconst PALS=/.exec(fs.readFileSync(path.join(__dirname,'gamefonts-shots.js'),'utf8'))[1].replace(/;\s*$/,'')+')')();   // the same in-page check, read from the fonts tool so the two cannot drift
const BALLS=['house','big','small','plastic','reactive','drop'],NEWGEAR=['rush','brake','deepnet','backrow','seed'],DEPTH={line:520,mid:310,pins:236};
const DRIVE_=require('../counter-lib.js').DRIVE+';var oi=function(k,t){const L=k===\'pin\'?run.pinOffers:k===\'pow\'?run.powOffers:k===\'ball\'?run.ballOffers:[run.gearOffer];return Math.max(0,L.findIndex(o=>o&&o.t===t));};var cend=function(){document.body.dispatchEvent(new PointerEvent(\'pointercancel\',{bubbles:true,pointerId:7,pointerType:\'touch\',isPrimary:true}));};';   // the Pro shop counter (8 December): cdrag/ctap drive its drag and taps; oi(kind,t) is an offer's index; cend() ends a held drag
const KIT=DRIVE_+`
var play=function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}};
var quiet=function(){g.toastT=0;toastEl.style.opacity=0;};
var freeze=function(){loop=function(ts){lastT=ts;draw();requestAnimationFrame(loop);};};
var pal=function(p){stage=p;fx=null;setChrome(p);};
var give=function(b){run.hook=b==='house'?null:b;run.ball=b;applyKit();setBtn();};
// the ball in hand, thrown down the middle and stopped at lane depth Y (or at the first pin it reaches), its pattern turned as far as it has rolled
var toY=function(Y){if(Y>=520){quiet();return;}g.sx=150;g.ex=150;g.bx=150;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&g.sim.ball.y>Y&&!g.pins.some(p=>p.down)&&j++<3000)tick(g.sim);
  freeze();const b=g.sim.ball;ROLL={a:(520-b.y)/RB,x:b.x,y:b.y,sim:g.sim};quiet();};
var winNow=function(){g.frames[0].balls.push(TARGETS[run.game]);play(1);};
var offers=function(balls,gear){run.pinOffers=['huddle','glass','crowd'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));
  run.powOffers=['shield','quick','lantern'].map(t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false}));
  run.ballStock=balls.slice();run.ballOffers=balls.map(t=>({kind:'ball',t,name:BALLOFFERS[t].name,text:BALLOFFERS[t].text,cost:BALLOFFERS[t].cost,bought:false}));
  run.gearOffer={kind:'gear',t:gear,name:GEAR[gear].name,text:GEAR[gear].text,cost:GEAR[gear].cost,bought:false};composeOffers();};
var toShop=function(balls,gear,cash){run.bosses[0]='bolted';winNow();$('winNext').click();run.cash=cash===undefined?20:cash;offers(balls,gear);showShop();};
var tapOffer=function(kind,t){ctap(kind,oi(kind,t));};
var toClaw=function(prize){run.game=2;run.bosses[0]='quota';startGame();if(!$('intro').hidden)$('introGo').click();g.frames[0].balls.push(TARGETS[run.game]);run.target=1;play(1);$('winNext').click();
  cancelAnimationFrame(clawRAF);clawRAF=0;run.claw.prizes[0]=prize;CL.items=clawSet(run.claw.prizes,false);CL.mode='idle';clawUI();clawDraw();};
`;
const S={};
for(const b of BALLS)for(const d in DEPTH)S[`lane-${b}-${d}`]={lane:1,js:`give('${b}');toY(${DEPTH[d]});`};
Object.assign(S,{
  'armed-two-balls':{js:`run.gear.brake=true;give('small');quiet();throwBall();`},
  'aim-two-balls':{js:`run.gear.brake=true;give('small');quiet();`},
  'hand-and-hook':{js:`give('plastic');quiet();`},
  'hand-house-in-hand':{js:`give('big');$('swap').click();quiet();`},
  'ball-card-from-the-hand':{js:`give('reactive');quiet();$('hand').click();`},
  'ball-card-house-in-hand':{js:`give('drop');$('swap').click();quiet();$('hand').click();`},
  'brake-ready':{js:`run.gear.brake=true;give('small');play(1);quiet();`},
  'brake-pressed':{js:`run.gear.brake=true;give('small');play(1);quiet();$('brake').click();`},
  'brake-pressed-next':{js:`run.gear.brake=true;play(1);quiet();$('brake').click();NHOLD=true;nextBtn();`},
  'brake-used':{js:`run.gear.brake=true;give('small');play(1);$('brake').click();play(1);quiet();`},
  'shelf-two-balls':{js:`toShop(['big','small'],'bell');`},
  'shelf-two-balls-b':{js:`toShop(['plastic','drop'],'bell');`},
  'shelf-ball-card':{js:`toShop(['reactive','plastic'],'bell');tapOffer('ball','reactive');`},
  // 8 December: the Pro shop counter has no confirm; the replace states are a ball held over the rack (its readout) and dropped
  'replace-confirm':{js:`give('plastic');toShop(['big','drop'],'bell');cdrag('ball',oi('ball','big'),['deck'],'none');`},
  'replace-confirm-poor':{js:`give('small');toShop(['reactive','drop'],'bell',3);cdrag('ball',oi('ball','reactive'),['deck'],'none');`},
  'replace-done':{js:`give('plastic');toShop(['big','drop'],'bell');cdrag('ball',oi('ball','big'),['deck']);`},
  'shop-strip-ball-card':{js:`give('drop');run.gear.seed=true;run.gear.rush=true;toShop(['big','small'],'bell');`},   // the owned ball in the rack's corner (the counter opens no card for it)
  'rack-both-balls':{js:`give('big');run.gear.brake=true;run.gear.deepnet=true;run.gear.backrow=true;quiet();openBuild();`},
  'rack-ball-card':{js:`give('big');run.gear.brake=true;quiet();openBuild();document.querySelectorAll('#rackGear .ballb')[1].click();`},
  'rack-gear-pips':{js:`give('big');run.gear.deepnet=true;run.gear.seed=true;run.gear.backrow=true;g.tollUsed=1;g.seedUsed=2;quiet();openBuild();`},
  'rack-deepnet-card':{js:`run.gear.deepnet=true;run.gear.seed=true;g.tollUsed=1;quiet();openBuild();document.querySelector('#rackGear button[aria-label^="Deep net"]').click();`},
  'rack-net-pip':{js:`run.gear.net=true;run.gear.seed=true;g.netUsed=false;quiet();openBuild();`},
  'rack-house-card':{js:`run.gear.seed=true;quiet();openBuild();document.querySelector('#rackGear .ballb').click();`},
  'prize-ball-in-case':{js:`toClaw({kind:'ball',t:'big'});clawPick(0);`},
  'prize-ball-replaces':{js:`give('small');toClaw({kind:'ball',t:'reactive'});clawPick(0);`},
  'prize-gear-seed':{js:`toClaw({kind:'gear',t:'seed'});clawPick(0);`},
  'over-ball-card':{js:`give('plastic');run.gear.rush=true;run.target=9999;play(10);for(const id of ['win','over'])if(!$(id).hidden)$(id).firstElementChild.click();const b=document.querySelector('#overGear .ballb');if(b)b.click();`,wait:2600},
});
for(const k of NEWGEAR){S[`gear-${k}-card`]={js:`toShop(['big','small'],'${k}');tapOffer('gear','${k}');`};S[`gear-${k}-owned`]={js:`run.gear.${k}=true;toShop(['big','small'],'bell');`};}   // owned gear sits on the counter's shelf (no card)
const PALS=(process.env.PALS||'rec,night').split(',');
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+': fallback fonts in use, the shots do not show the real type');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  const open=async(w,h)=>{const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});return p;};
  let bad=0,n=0,fonts='';const made=[];
  for(const name of names){const sc=S[name];if(!sc){console.log('no screen called',name);bad++;continue;}
    for(const [w,h] of [[390,700],[360,600]])for(const pl of PALS){const errs=[];const p=await open(w,h);p.on('pageerror',e=>errs.push(String(e)));
      await p.goto('file://'+game,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      try{await p.evaluate(KIT+`\npal(${JSON.stringify(pl)});`+sc.js+`;setChrome(${JSON.stringify(pl)});`);}catch(e){errs.push(String(e));}
      await new Promise(r=>setTimeout(r,sc.wait||400));
      const c=await p.evaluate(CHECK);fonts=fonts||c.fonts;
      const file=path.join(out,`${name}-${pl}-${w}x${h}.png`);await p.screenshot({path:file});n++;made.push({file,name,pal:pl,w,h});
      if(c.o.length||errs.length){bad++;console.log('CHECK '+path.basename(file)+'\n   '+c.o.join('\n   ')+(errs.length?'\n   ERR '+errs.join(' | '):''));}
      await p.close();}}
  // the strips: every ball at the line, mid-lane and at the pins, cut from the lane canvas at six times its size, one strip per level palette
  if(process.env.STRIPS!=='0'&&!process.argv.slice(2).length){const dir=path.join(out,'strips');fs.mkdirSync(dir,{recursive:true});
    for(const pl of ['rec','night','computer','arrival']){const cells=[];
      for(const b of BALLS)for(const d in DEPTH){const p=await open(390,700);await p.goto('file://'+game,{waitUntil:'load'});await new Promise(r=>setTimeout(r,200));
        await p.evaluate(KIT+`\npal(${JSON.stringify(pl)});give('${b}');toY(${DEPTH[d]});`);await new Promise(r=>setTimeout(r,250));
        cells.push({b,d,src:await p.evaluate(`(()=>{const bb=g.sim?g.sim.ball:{x:g.sx,y:G.SY},q=CAM[T.cam].proj(bb.x,bb.y),W=46,H=40,k=document.createElement('canvas');k.width=W;k.height=H;k.getContext('2d').drawImage(cv,Math.round(q.X)-W/2,Math.round(q.Y)-H+8,W,H,0,0,W,H);return k.toDataURL();})()`)});await p.close();}
      const p=await browser.newPage();await p.setViewport({width:3*(46*6+6)+60,height:BALLS.length*(40*6+6)+6,deviceScaleFactor:1});
      await p.setContent(`<body style="margin:0;padding:6px;background:#444;display:grid;grid-template-columns:54px repeat(3,${46*6}px);gap:6px;font:12px sans-serif;color:#fff">${BALLS.map(b=>`<div style="align-self:center">${b}</div>`+Object.keys(DEPTH).map(d=>`<img src="${cells.find(c=>c.b===b&&c.d===d).src}" style="width:${46*6}px;height:${40*6}px;image-rendering:pixelated;display:block">`).join('')).join('')}</body>`);
      await p.screenshot({path:path.join(dir,`balls-on-the-lane-${pl}.png`)});await p.close();}
    console.log('strips in '+dir);}
  // contact sheets: eight screens to a sheet, one set per size and palette
  if(process.env.SHEETS!=='0'){const dir=path.join(out,'sheets');fs.mkdirSync(dir,{recursive:true});const groups={};
    made.forEach(m=>{const k=`${m.pal}-${m.w}x${m.h}`;(groups[k]=groups[k]||[]).push(m);});
    for(const k in groups){const g=groups[k];for(let i=0;i<g.length;i+=8){const part=g.slice(i,i+8),w=part[0].w,h=part[0].h;const p=await browser.newPage();await p.setViewport({width:4*(w+8)+8,height:2*(h+26)+8,deviceScaleFactor:1});
      const html=path.join(dir,'sheet.html');fs.writeFileSync(html,`<body style="margin:0;padding:8px 0 0 8px;background:#666;display:grid;grid-template-columns:repeat(4,${w}px);gap:4px 8px;font:13px/18px sans-serif;color:#fff">${part.map(m=>`<div><div style="height:18px;overflow:hidden">${m.name}</div><img src="file://${m.file}" width="${w}" height="${h}" style="display:block"></div>`).join('')}</body>`);await p.goto('file://'+html,{waitUntil:'load'});
      await p.screenshot({path:path.join(dir,`${k}-${String(i/8+1).padStart(2,'0')}.png`)});await p.close();}}
    fs.rmSync(path.join(dir,'sheet.html'),{force:true});console.log('contact sheets in '+dir);}
  await browser.close();console.log(`fonts loaded in the page: ${fonts||'none'}`);console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
