var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the first-time tips at both phone sizes, with headless Chrome.
// Each shot opens the real page in puppeteer (fonts injected as tools/gamefonts-shots.js does), runs a short script that plays into the moment and freezes
// the frame. (Until 8 December this appended the script to a copy of the page and shot it with plain Chrome; that stopped working once the run-length
// sheet and the Pro shop counter came in.)
// usage: node tools/tips-shots.js [name ...]   (writes docs/design/tutorial/screens/<name>-390x700.png and -360x600.png)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}catch(e){return '';}};
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html'),out=process.env.OUT?path.resolve(process.env.OUT):path.join(root,'docs/design/tutorial/screens');
fs.mkdirSync(out,{recursive:true});
// helpers available to every scenario: play n balls; freeze the lane (only draw from now on); hide the toast
const DRIVE_=require('../counter-lib.js').DRIVE+';var oi=function(k,t){const L=k===\'pin\'?run.pinOffers:k===\'pow\'?run.powOffers:k===\'ball\'?run.ballOffers:[run.gearOffer];return Math.max(0,L.findIndex(o=>o&&o.t===t));};var cend=function(){document.body.dispatchEvent(new PointerEvent(\'pointercancel\',{bubbles:true,pointerId:7,pointerType:\'touch\',isPrimary:true}));};';   // the Pro shop counter (8 December): cdrag/ctap drive its drag and taps; oi(kind,t) is an offer's index; cend() ends a held drag
const KIT=DRIVE_+`
var play=function(n,stop){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();
  if(stop&&stop())return true;let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);if(stop&&stop())return true;}return false;};
var freeze=function(){loop=function(ts){lastT=ts;draw();requestAnimationFrame(loop);};};
var quiet=function(){g.toastT=0;toastEl.style.opacity=0;};
var winNow=function(){run.target=1;g.frames[0].balls.push(500);play(1);};`;
const S={
  'first-advance':`play(1,()=>TIP&&TIP.k==='advance'&&g.mode==='step');freeze();g.step.t=.3;stepAnim(0);TIP.tick();quiet();`,
  'front-row-warning':`for(let i=0;i<8&&!(TIP&&TIP.k==='redline');i++){run.target=999;play(1);}freeze();TIP.t=1.15;quiet();`,
  'break-through':`for(let i=0;i<9;i++){run.target=999;if(play(1,()=>TIP&&TIP.k==='broke'&&g.mode==='step'))break;}freeze();g.step.t=.5;stepAnim(0);quiet();`,
  'early-finish':`play(2);winNow();`,
  'first-shop':`winNow();$('winNext').click();`,
  'first-pick':`winNow();$('winNext').click();run.cash=30;showShop();const o=run.offers.find(o=>o.kind==='pow'&&o.t==='quick')||run.offers.find(o=>o.kind==='pow');cdrag('pow',run.powOffers.indexOf(o),null,'none');`,
  'powers-on-lane':`winNow();$('winNext').click();run.rack[0].pw=['quick'];run.rack[1].pw=['spark','spark'];run.rack[4].pw=['rent'];run.bought=true;skipAsk=true;$('shopNext').click();freeze();TIP.t=.1;quiet();`,
  'power-first-effect':`run.rack.forEach(it=>it.pw=['quick']);startGame();tipSeen('advance')||(TIPS.seen.advance=1);run.target=999;for(let i=0;i<4;i++){if(play(1,()=>TIP&&TIP.k==='fx:quick'))break;}freeze();g.step&&(g.step.t=.3,stepAnim(0));TIP.t=.7;quiet();`,
  'build-power':`run.rack[0].pw=['quick','quick'];run.rack[2].pw=['lantern'];openBuild();$('rackPows').querySelector('.pwchip').click();`,
  'build-tips-again':`run.rack[0].pw=['quick'];openBuild();$('rackTips').click();`,
  'boss-sweep-first-ball':`run.bosses[0]='sweep';run.game=2;startGame();showIntro();$('introGo').click();freeze();TIP.t=.7;TIP.tick(TIP.t);quiet();`,
  'boss-tentacle-first-ball':`run.bosses[0]='tentacle';run.game=2;startGame();showIntro();$('introGo').click();freeze();TIP.t=.35;TIP.tick(TIP.t);quiet();`,
  'boss-short-first-ball':`run.bosses[0]='short';run.game=2;startGame();showIntro();$('introGo').click();freeze();TIP.t=.4;quiet();`,
  'boss-bolted-first-ball':`run.bosses[0]='bolted';run.game=2;startGame();showIntro();$('introGo').click();freeze();TIP.t=.5;quiet();`,
  'gate-first-shop':`winNow();$('winNext').click();`,
};
const QS={'gate-first-shop':'?tips=on&gate=on'};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss(),b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});let bad=0;
 for(const name of names)for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
   const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.setRequestInterception(true);
   p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
   await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
   await p.goto('file://'+game+(QS[name]||'?tips=on'),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
   try{await p.evaluate(KIT+`;for(const id of ['lenSheet','cover'])if($(id)&&!$(id).hidden)$(id).hidden=true;`+S[name]+`;draw();`);}catch(e){errs.push(String(e));}
   await new Promise(r=>setTimeout(r,400));const shot=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:shot});
   const sc=await p.evaluate(()=>{const d=document.documentElement;return d.scrollHeight>innerHeight+1||d.scrollWidth>innerWidth+1;});
   if(errs.length||sc)bad++;console.log((errs.length||sc?'CHECK ':'ok    ')+path.relative(root,shot)+(sc?' scrolls':'')+(errs.length?' '+errs[0].slice(0,200):''));await p.close();}
 await b.close();process.exit(bad?1:0);})();
