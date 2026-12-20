var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the longer run and the pin-names study (2 December): the Pin families lab with ?len=6 or 8 (top bar, ladder, shop boss row, win card and Run over tracks),
// and the four ?memo= switches on a Mixed rack (Aa held, names as a game starts, names always on, Your rack on coming back). 390x700 and 360x600, checking nothing scrolls or clips.
// usage: node tools/longer-run-shots.js [name ...]   env: OUT (default /tmp/longshots; PNGs are gitignored)
// usage: node tools/pin-families-shots.js [name ...]   env: OUT (default /tmp/famshots; PNGs are gitignored)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html'),cover=path.join(root,'index.html');
const out=path.resolve(root,process.env.OUT||'/tmp/longshots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+(fs.existsSync(path.join(FONTS,'silkscreen'))?f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400):'');}   // Silkscreen: only the cover's scene draws with it
const KIT=`
var play=function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}};
var quiet=function(){g.toastT=0;toastEl.style.opacity=0;};
// a ball on the best of N random lines (as the bots search), or on a random one
var LINE=function(L){g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);};
var rnd=function(){const sr=startRange();return[sr[0]+Math.random()*(sr[1]-sr[0]),90+Math.random()*180,-90+Math.random()*180];};
var evalL=function(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);return scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}).score;};
var good=function(n,N){for(let i=0;i<n&&g.mode==='aim';i++){let b=null,bs=-1e9;for(let t=0;t<(N||60);t++){const L=rnd(),v=evalL(L);if(v>bs){bs=v;b=L;}}LINE(b);}};
var weak=function(){let k=0;while(g.mode==='aim'&&k++<14)good(1,3);};
var winGame=function(){let k=0;while(g.mode==='aim'&&k++<14){if(g.frame>=7)run.target=Math.max(1,Math.min(run.target,total()+1));good(1);}};
var leave=function(){run.bought=true;skipAsk=true;$('shopNext').click();if(!$('intro').hidden)$('introGo').click();};
var toClaw=function(){run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();winGame();$('winNext').click();cancelAnimationFrame(clawRAF);clawRAF=0;for(let i=0;i<240;i++)clawStep(.016);clawDraw();};
var clawRun=function(n){for(let i=0;i<n;i++)clawStep(.016);clawDraw();};
var toGame4=function(){run.bosses=['quota','sweep','short','bolted'];for(let i=0;i<3;i++){winGame();$('winNext').click();leave();}};
`;
const OFFER=`var offer=function(ts){run.pinOffers=ts.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();};`;
const L8='?pins=new&len=8',L6='?pins=new&len=6',MIX='?pins=new&kit=mix&new=1';
const S={
  'len8-game1':{qs:L8,js:`good(1);quiet();`},
  'len8-game13':{qs:L8,js:`run.game=12;startGame();if(!$('intro').hidden)$('introGo').click();good(1);quiet();`},
  'len8-boss24':{qs:L8,js:`run.game=23;startGame();if(!$('intro').hidden)$('introGo').click();good(1);quiet();`},
  'len8-ladder':{qs:L8,js:`run.game=13;startGame();if(!$('intro').hidden)$('introGo').click();quiet();ladder();`},
  'len8-shop':{qs:L8,js:`run.game=12;startGame();winGame();$('winNext').click();`,wait:1500},
  'len8-win':{qs:L8,js:`run.game=12;startGame();winGame();`,wait:2600},
  'len8-over':{qs:L8,js:`run.game=16;startGame();weak();`,wait:3200},
  'len6-game7':{qs:L6,js:`run.game=6;startGame();if(!$('intro').hidden)$('introGo').click();good(1);quiet();`},
  'len6-over':{qs:L6,js:`run.game=13;startGame();weak();`,wait:3200},
  'game-won':{qs:'',js:`run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();quiet();run.target=40;g.frames.forEach(f=>f.balls=[]);g.frames[0].balls=[44];gameWon();g.endWait=99;`,wait:900},
  'memo-hold':{qs:MIX+'&memo=hold',js:`quiet();THOLD=true;namesBtn();`},
  'memo-hold-later':{qs:MIX+'&memo=hold',js:`run.target=1e4;good(3);quiet();THOLD=true;namesBtn();`},
  'memo-start':{qs:MIX+'&memo=start',js:`quiet();`,wait:600},
  'memo-back':{qs:MIX+'&memo=back',js:`good(1);quiet();saveRun('aim');loadRun();memoBack();`,wait:1200},
  'memo-always':{qs:MIX+'&memo=always',js:`run.target=1e4;good(2);quiet();`},
  'memo-always-top':{qs:MIX+'&memo=always',js:`run.target=1e4;good(2);quiet();T.cam='top';setBtn();`},
};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files']});
  let bad=0;
  for(const name of names){const sc=S[name];if(!sc){console.log('no scenario',name);continue;}
    for(const [w,h] of [[390,700],[360,600]]){const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
      await p.setRequestInterception(true);
      p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      const errs=[];p.on('pageerror',e=>errs.push(String(e)));
      const store={};if(sc.store)store['advten-progress']=JSON.stringify(sc.store);
      if(sc.save){await p.evaluateOnNewDocument(s=>{try{localStorage.clear();for(const k in s)localStorage.setItem(k,s[k]);}catch(e){}},store);
        await p.goto('file://'+game,{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));const sv=await p.evaluate("run.game=5;run.cash=23;saveRun('shop');localStorage.getItem('advten-save')");store['advten-save']=sv;}
      const p2=sc.save?await browser.newPage():p;if(sc.save){await p2.setViewport({width:w,height:h,deviceScaleFactor:2});await p2.setRequestInterception(true);
        p2.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});p2.on('pageerror',e=>errs.push(String(e)));}
      await p2.evaluateOnNewDocument(s=>{try{localStorage.clear();for(const k in s)localStorage.setItem(k,s[k]);}catch(e){}},store);
      await p2.goto('file://'+(sc.page||game)+(sc.qs||''),{waitUntil:'load'});await p2.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
      if(sc.js)try{await p2.evaluate(KIT+sc.js);}catch(e){errs.push(String(e));}
      await new Promise(r=>setTimeout(r,sc.wait||900));
      const chk=await p2.evaluate(()=>{const o=[];const de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page '+de.scrollWidth+'x'+de.scrollHeight);
        document.querySelectorAll('.sheet:not([hidden]) .box').forEach(b=>{if(b.scrollHeight>b.clientHeight+1)o.push(b.parentNode.id+' box '+b.scrollHeight+'>'+b.clientHeight);
          [...b.querySelectorAll('*')].forEach(e=>{const r=e.getBoundingClientRect(),br=b.getBoundingClientRect();if(r.width&&r.height&&(r.bottom>br.bottom+1||r.right>br.right+1)&&getComputedStyle(e).position!=='absolute'&&!e.closest('.rackmap'))o.push(b.parentNode.id+' '+e.tagName+'#'+e.id+'.'+e.className+' out '+Math.round(r.bottom-br.bottom));});});
        const l=document.getElementById('ladder');if(l&&!l.hidden){const r=l.getBoundingClientRect();if(r.left<0||r.right>innerWidth||r.bottom>innerHeight)o.push('ladder off screen');}
        return o.slice(0,6);});
      const file=path.join(out,`${name}-${w}x${h}.png`);await p2.screenshot({path:file});
      console.log((chk.length||errs.length?'CHECK ':'ok    ')+path.relative(root,file)+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;
      if(sc.save)await p.close();await p2.close();}}
  await browser.close();process.exit(bad?1:0);})();
