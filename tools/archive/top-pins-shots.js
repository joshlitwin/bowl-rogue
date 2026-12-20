var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots for the top pins (18 December) and the boss cards, main game (labs/archive/grown-pins/), headless Chrome at 390x700 and 360x600 (and 360x640,
// the size of Josh's report for the boss card). Staged by the script, not played: the run's top pins are set directly (the names of Josh's run 22 pairs,
// with made-up figures; plus the longest name the game can make), Run over gets records and new pieces so it is as full as it gets.
// Each shot is checked: the page does not scroll, the sheet's box does not scroll, no button or text runs outside the screen or its box,
// and every boss card's rule shows in full (no clipped line).
// usage: node tools/top-pins-shots.js [name-prefix ...]   env: OUT (default marketing/release-check/top-pins), ALL=1
// With no names it shoots the set kept in the repo: Run over and League champions with top pins, and the boss intro card for all 16 bosses
// (390x700 and 360x600; the Moths at 360x640 too). ALL=1 adds the checks kept out of the repo (send OUT to /tmp): the boss intro at 360x640 for
// every boss and at every level's alley, the shop's boss card, the win card's next boss opened, Run over's "Stopped by" opened, the lane's boss badge.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab=path.join(root,'labs/archive/grown-pins/index.html');
const out=path.resolve(root,process.env.OUT||'marketing/release-check/top-pins');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// a rack with pairs and singles; the run's top pins (Josh's run 22 pairs, figures made up for the shot)
const RACK=`run.rack[0]={t:'foul',lv:2,gain:0,pw:[],t2:'breakaway',lv2:1};run.rack[2]={t:'spare',lv:2,gain:0,pw:[],t2:'shield',lv2:1};run.rack[4]={t:'rookie',lv:1,gain:0,pw:[],t2:'doubles',lv2:1};
  run.rack[6]={t:'king',lv:1,gain:0,pw:[]};run.rack[8]={t:'veteran',lv:1,gain:0,pw:[],t2:'runaway',lv2:1};run.rack[9]={t:'echo',lv:1,gain:0,pw:[]};run.cash=24;run.game=7;applyKit();`;
const TOP3=`run.top={'Foul line + Parachute':{n:744,it:{t:'foul',lv:2,t2:'breakaway',lv2:1}},'Spare change + Shield':{n:510,it:{t:'spare',lv:2,t2:'shield',lv2:1}},'Student + Doubles':{n:264,it:{t:'rookie',lv:1,t2:'doubles',lv2:1}},'Kingpin':{n:96,it:{t:'king',lv:1}}};`;
const LONG=`run.top={'Collection plate + Spare change':{n:1288,it:{t:'plate',lv:1,t2:'spare',lv2:1}},'Piggy bank + Quick growth':{n:1040,it:{t:'dwood',lv:1,t2:'quick',lv2:1}},'Prize fund + Head start':{n:996,it:{t:'prize',lv:1,t2:'head',lv2:1}}};`;
const TWO=`run.top={'Kingpin':{n:96,it:{t:'king',lv:1}},'Echo':{n:40,it:{t:'echo',lv:1}}};`;
// Run over as full as it gets: a boss stopped it, records (one new), three new pieces in the shop and the next piece's pips
const OVER=top=>RACK+top+`$('shop').hidden=true;run.end={t:612,target:840,won:false,boss:lvlBoss(8),balls:[{n:90,x:1},{n:60},{n:40},{n:122,x:1},{n:30},{n:70},{n:80},{n:50},{n:40},{n:30}],
  prog:{fresh:[['pin','echo'],['gear','headline'],['pin','king']],nb:{game:false,ball:true,run:false},was:{game:12,ball:140,run:3400},this:{game:9,ball:166,run:2950},got:{pts:2,met:1},gained:3,have:3,need:5}};showOver();`;
const CHAMP=top=>RACK+top+`$('shop').hidden=true;run.game=17;run.tot=Object.assign(run.tot||{},{pts:9420,best:366});run.end={t:2100,target:1900,won:true,boss:lvlBoss(17),prog:{nb:{run:true}}};showChamp();`;
const SKIP=`(()=>{const b=document.querySelector('.sheet:not([hidden]) .box.eg');if(b&&typeof egSkip==='function')egSkip(b);})()`;
const S={
  'run-over-top3':{js:OVER(TOP3),after:SKIP,wait:600},
  'run-over-top3-pin-card':{js:OVER(TOP3)+`osel=0;showOver();`,after:SKIP,wait:600},   // a rack pin tapped: its card in place of the records
  'run-over-longest-names':{js:OVER(LONG),after:SKIP,wait:600},
  'run-over-two-pins':{js:OVER(TWO),after:SKIP,wait:600},
  'run-over-no-pins':{js:OVER('run.top={};'),after:SKIP,wait:600},
  'champions-top3':{js:CHAMP(TOP3),after:SKIP,wait:600},
  'champions-longest-names':{js:CHAMP(LONG),after:SKIP,wait:600},
};
const BOSSK=['short','sweep','bolted','tentacle','quota','flat','cold','fine','pick','early','ceil','steep','single','shuffle','side','bare'];
// the boss intro (as a boss game opens) for each boss, at each level the boss can come (the Low ceiling and Split count rules change with it)
for(const k of BOSSK)S['boss-intro-'+k]={boss:k,js:RACK+`$('shop').hidden=true;run.bosses[2]='${k}';run.game=8;startGame();if($('intro').hidden)showIntro();`,wait:400,rule:'#intro .box'};
// each level's alley on the card, with the longest team names and a three-figure cash chip
for(let L=0;L<6;L++)for(const k of ['cold','tentacle'])S[`boss-intro-level${L+1}-${k}`]={boss:k,js:RACK+`$('shop').hidden=true;run.cash=124;run.bosses[${L}]='${k}';run.game=${L*3+2};startGame();if($('intro').hidden)showIntro();`,wait:400,rule:'#intro .box'};
// the shop's boss card (tap a crest in the shop): the same rule
for(const k of BOSSK)S['boss-shop-card-'+k]={boss:k,js:RACK+`run.bosses[2]='${k}';run.game=6;rollOffers();$('shop').hidden=true;showShop();{const b=document.querySelector('#shopResult .bosses button[data-l="2"]');if(b)b.click();}`,wait:400,rule:'#shopInfo'};
// the other places a boss's rule shows: the win card's next boss (tapped open), Run over's "Stopped by" (tapped open), the lane's boss badge
const ROLL=`g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();`;
for(const k of BOSSK)S['boss-win-next-'+k]={boss:k,js:RACK+`$('shop').hidden=true;run.bosses=run.bosses.map(()=>'${k}');run.game=6;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.target=1;`+ROLL+`g.endWait=0;endGame();`,
  after:`setTimeout(()=>{${SKIP};setTimeout(()=>{const b=document.querySelector('#win .bossb');if(b)b.click();},100);},1500)`,wait:2400,rule:'#win .bossb'};
for(const k of BOSSK)S['boss-run-over-'+k]={boss:k,js:OVER('run.top={};').replace('$(\'shop\').hidden=true;',`$('shop').hidden=true;run.bosses[2]='${k}';`),after:SKIP+`;document.querySelector('#overStop button').click()`,wait:600,rule:'#overStop button'};
for(const k of BOSSK)S['boss-lane-badge-'+k]={boss:k,js:RACK+`$('shop').hidden=true;run.bosses[2]='${k}';run.game=8;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;$('bossBtn').click();`,wait:400,rule:'#toast'};
const SIZES=[[390,700],[360,600],[360,640]];
const only=process.argv.slice(2);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+', fallback fonts in use');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;
  const KEEP=/^(run-over-|champions-|boss-intro-[a-z]+$)/;
  for(const name of Object.keys(S)){if(only.length?!only.some(o=>name.startsWith(o)):!process.env.ALL&&!KEEP.test(name))continue;const sc=S[name];
    for(const [w,h] of SIZES){if(h===640&&!(sc.rule&&(process.env.ALL||name==='boss-intro-bare')))continue;const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
      await p.setRequestInterception(true);
      p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).split('\n').slice(0,3).join(' <- ')));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
      await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
      await p.goto('file://'+lab+'?len=6',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
      try{const er=await p.evaluate('try{'+sc.js+';null}catch(e){String(e.stack)}');if(er)errs.push(er.split('\n').slice(0,4).join(' <- '));}catch(e){errs.push(String(e));}
      await new Promise(r=>setTimeout(r,250));if(sc.after)await p.evaluate(sc.after);await new Promise(r=>setTimeout(r,sc.wait||300));
      const chk=await p.evaluate(rule=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
        for(const s of document.querySelectorAll('.sheet')){if(s.hidden||getComputedStyle(s).display==='none')continue;const b=s.firstElementChild,r=b.getBoundingClientRect();
          if(b.scrollHeight>b.clientHeight+1)o.push('#'+s.id+' box scrolls '+b.scrollHeight+'>'+b.clientHeight);if(r.bottom>innerHeight+1||r.top<-1)o.push('#'+s.id+' box off screen');
          for(const x of b.querySelectorAll('button,a,.topc')){const q=x.getBoundingClientRect();if(q.width&&(q.bottom>Math.min(innerHeight,r.bottom)+1||q.right>Math.min(innerWidth,r.right)+1||q.left<Math.max(0,r.left)-1))o.push('#'+s.id+' '+(x.id||x.className||x.textContent.trim().slice(0,20))+' outside the box');}}
        // every line of text in the top pins and the boss rule sits inside its box (4 px of slack up and down: a text range is the font's full height, taller than a tight line), and no box with hidden overflow is cut
        const boxes=[...document.querySelectorAll('.topc')];if(rule){const e=document.querySelector(rule);if(e&&!e.hidden)boxes.push(e);else o.push(rule+' not shown');}
        for(const B of boxes){const br=B.getBoundingClientRect(),w=document.createTreeWalker(B,NodeFilter.SHOW_TEXT);let t;
          while((t=w.nextNode())){if(!t.nodeValue.trim())continue;const rg=document.createRange();rg.selectNodeContents(t);for(const q of rg.getClientRects()){if(q.right>br.right+1||q.left<br.left-1||q.bottom>br.bottom+4||q.top<br.top-4)o.push('text outside '+(B.id||B.className)+': "'+t.nodeValue.trim().slice(0,40)+'"');}}
          for(const x of [B,...B.querySelectorAll('*')]){const cs=getComputedStyle(x);if((cs.overflow!=='visible'||cs.textOverflow==='ellipsis')&&(x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1))o.push('clipped: '+(x.id||x.tagName+'.'+x.className)+' '+x.scrollWidth+'x'+x.scrollHeight+'>'+x.clientWidth+'x'+x.clientHeight);}}
        return [...new Set(o)];},sc.rule||null);
      const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;
      console.log((chk.length||errs.length?'CHECK ':'ok    ')+path.basename(file)+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;
      await p.close();}}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
