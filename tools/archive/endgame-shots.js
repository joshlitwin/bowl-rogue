var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the end screens in the game (labs/advancing-ten-pin/): the win card (Counting tally), Game recap, a boss beaten, Run over (Build recap).
// Each case is shot at 390x700 and 360x600 in all four level palettes, at the end of its animation, and checked: the page does not scroll, the card is
// not clipped, nothing sticks out of the card, no text on the card is under 12px.
// usage: node tools/endgame-shots.js [case ...]   env: OUT (default /tmp/endgame/shots), PALS (default rec,night,computer,arrival), FONTS as in pieces-lab-shots.js
// Real touch input is not covered here: taps are element clicks.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html');
const out=path.resolve(root,process.env.OUT||'/tmp/endgame/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+(fs.existsSync(path.join(FONTS,'silkscreen'))?f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400):'');}   // Silkscreen: only the cover's scene draws with it
// helpers run in the page: balls are thrown through the game's own throwBall/resolve, so every figure on the screens is the game's
const KIT=`
var LINE=function(L){g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);};
var rnd=function(){const sr=startRange();return[sr[0]+Math.random()*(sr[1]-sr[0]),90+Math.random()*180,-90+Math.random()*180];};
var evalL=function(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);return scoreAdv(pins.filter(p=>p.down),pins.filter(p=>!p.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}).score;};
var good=function(n,N){for(let i=0;i<n&&g.mode==='aim';i++){let b=null,bs=-1e9;for(let t=0;t<(N||60);t++){const L=rnd(),v=evalL(L);if(v>bs){bs=v;b=L;}}LINE(b);}};
var start=function(gi){run.game=gi;startGame();if(!$('intro').hidden)$('introGo').click();};
// win on ball n exactly: the target stays out of reach until then
var winOn=function(n){const T=run.target;run.target=1e9;good(n-1);run.target=Math.max(1,Math.min(T,total()+1));good(1,200);};
// lose at the real target: each ball is the best of a few lines that still leaves the score short
var lose=function(){let k=0;while(g.mode==='aim'&&k++<14){let b=null,bs=-1;for(let t=0;t<8;t++){const L=rnd(),v=evalL(L);if(v>bs&&total()+v<run.target){bs=v;b=L;}}if(!b){run.target=total()+evalL(b=rnd())+40;}LINE(b);}};
var build=function(){run.rack[0]=newItem('crown');run.rack[4]=newItem('glass');run.rack[7]=newItem('huddle');run.rack[1].pw=['quick','spark'];run.rack[2].pw=['rent'];run.rack[5].pw=['toll','lantern','bomb'];run.gear.bell=true;run.gear.home=true;run.gear.chain=true;run.hook='big';run.ball='big';applyKit();};
var done=function(){for(const id of ['win','over','champ'])if(!$(id).hidden)$(id).firstElementChild.click();};   // a tap on the card ends its animation
`;
const S={
  'win-many-pay-lines':{js:`build();start(1);run.rack[5].pw=['toll'];run.rack[8].pw=['toll'];run.rack[9].pw=['toll'];run.tips=3;run.cash+=3;winOn(5);`},   // base, balls left and Fare (set to its cap of $3 before the last ball)
  'win-last-ball':{js:`start(0);winOn(10);`},
  'win-first-time':{qs:'?tips=on',js:`winOn(6);`},
  'win-boss-rule-open':{js:`run.bosses[0]='cold';start(1);winOn(7);$('winAhead').querySelector('.bossb').click();`},
  'boss-beaten':{js:`build();start(2);winOn(7);`},
  'recap-ten-balls':{js:`build();start(3);winOn(10);$('winRecap').click();`},
  'recap-five-balls':{js:`build();run.conds={4:'strike'};start(4);winOn(5);$('winRecap').click();`},
  'recap-piece-tapped':{js:`build();run.conds={4:'strike'};start(4);winOn(6);$('winRecap').click();const b=$('winSheet').querySelector('.did button');if(b)b.click();`},
  'recap-twelve-balls':{js:`build();run.gear.overtime=true;start(3);winOn(12);$('winRecap').click();`},
  'over-boss':{js:`build();start(8);lose();`},
  'over-not-boss':{js:`build();start(4);lose();`},
  'over-game-1':{js:`lose();`},
  'over-progress-tray':{qs:'?progress=on',js:`build();run.bosses[0]='quota';start(2);progMark('met','quota');lose();`},
  'over-pin-read':{qs:'?progress=on',js:`build();start(5);lose();$('overMap').children[5].click();`},
  'over-boss-rule-open':{js:`build();run.bosses[1]='bolted';start(5);lose();$('overStop').querySelector('button').click();`},
  'win-mid-animation':{js:`build();start(2);winOn(7);`,mid:1100},
  'over-mid-animation':{js:`build();start(8);lose();`,mid:700},
  'run-complete':{js:`build();start(11);run.target=30;winOn(8);`},
  'champions':{qs:'?len=6',js:`build();start(17);run.target=30;winOn(5);$('over').hidden=true;showChamp();`},   // League champions: under webdriver the game goes straight to Build recap, so the card is opened by hand
  'champions-8':{qs:'?len=8',js:`build();start(23);run.target=30;winOn(5);$('over').hidden=true;showChamp();`},
};
const PALS=(process.env.PALS||'rec,night,computer,arrival').split(',');
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+', fallback fonts in use');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;
  for(const name of names){const sc=S[name];if(!sc){console.log('no case',name);bad++;continue;}
    for(const [w,h] of [[390,700],[360,600]])for(const pal of PALS){const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
      await p.setRequestInterception(true);
      p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      const errs=[];p.on('pageerror',e=>errs.push(String(e)));
      await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
      await p.goto('file://'+game+(sc.qs||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      try{await p.evaluate(KIT+sc.js+`;setChrome(${JSON.stringify(pal)});`+(sc.mid?'':'done();'));}catch(e){errs.push(String(e));}
      await new Promise(r=>setTimeout(r,sc.mid||350));
      const chk=await p.evaluate(()=>{const o=[];const de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page '+de.scrollWidth+'x'+de.scrollHeight);
        const open=[...document.querySelectorAll('#win:not([hidden]) .box,#over:not([hidden]) .box,#champ:not([hidden]) .box')];if(!open.length)o.push('no end screen is open');
        open.forEach(b=>{const br=b.getBoundingClientRect(),id=b.parentNode.id;if(b.scrollHeight>b.clientHeight+1)o.push(id+' box '+b.scrollHeight+'>'+b.clientHeight);if(br.top<0||br.bottom>innerHeight)o.push(id+' box off screen');
          [...b.querySelectorAll('*')].forEach(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);if(!r.width||!r.height||cs.visibility==='hidden')return;
            if((r.bottom>br.bottom+1||r.right>br.right+1||r.left<br.left-1)&&cs.position!=='absolute')o.push(id+' '+e.tagName+'#'+e.id+'.'+e.className+' out');
            if(e.scrollWidth>e.clientWidth+1&&cs.overflow!=='visible'&&!/^(H2)$/.test(e.tagName)&&e.clientWidth)o.push(id+' '+e.tagName+'.'+e.className+' clipped '+e.scrollWidth+'>'+e.clientWidth);
            const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(own&&parseFloat(cs.fontSize)<12&&!e.classList.contains('tfly')||own&&parseFloat(cs.fontSize)<12)o.push(id+' '+e.tagName+'.'+e.className+' type '+cs.fontSize+' "'+e.textContent.trim().slice(0,16)+'"');});
          // the parts of a row must not overlap
          b.querySelectorAll('.trow,.frames,.segkey,.recs,.did,.ahead,.sline .top,.row').forEach(row=>{const k=[...row.children].filter(c=>c.getBoundingClientRect().width).map(c=>c.getBoundingClientRect());for(let i=1;i<k.length;i++)if(k[i].left<k[i-1].right-1&&Math.abs(k[i].top-k[i-1].top)<4)o.push(id+' overlap in .'+row.className);});});
        return [...new Set(o)].slice(0,6);});
      const file=path.join(out,`${name}-${pal}-${w}x${h}.png`);await p.screenshot({path:file});n++;
      if(chk.length||errs.length){bad++;console.log('CHECK '+path.basename(file)+'  '+chk.join(' | ')+(errs.length?'  ERR '+errs.join(' | '):''));}
      await p.close();}}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
