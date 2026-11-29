// Screenshots for the font change (Fugaz One headings, Jost numbers and rules): every screen whose width changes with the type, at 390x700 and 360x600,
// in two or more palettes, with a check that nothing scrolls, spills out of its button or card, or is cut off (an ellipsis or a clamped line counts as cut).
// The sandbox cannot reach Google Fonts, so the fonts come from local @fontsource files:
//   mkdir -p /tmp/gamefonts && cd /tmp/gamefonts && npm install @fontsource/fugaz-one @fontsource/jost @fontsource/silkscreen   (Silkscreen: the cover scene only)
// usage: node tools/gamefonts-shots.js [name ...]
//   env: OUT (default /tmp/gamefonts/shots), PALS (default rec,computer; also night, arrival), FONTS (default /tmp/gamefonts/node_modules/@fontsource), SHEETS=0 to skip the contact sheets, SHEETS=only to rebuild them from the shots already in OUT,
//        EXTRA (script run in the page once the screen is reached, e.g. to put a long name in and see the check catch it)
// The helpers that play into each screen are read from the other shot scripts (their KIT blocks), so this file only names the screens.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),game=path.join(root,'labs/advancing-ten-pin/index.html'),cover=path.join(root,'index.html'),labs=path.join(root,'labs/index.html');
const out=path.resolve(process.env.OUT||'/tmp/gamefonts/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+(fs.existsSync(path.join(FONTS,'silkscreen'))?f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400):'');}   // Silkscreen: only the cover's scene draws with it
const kitOf=n=>{const m=/const KIT=`([\s\S]*?)`;/.exec(fs.readFileSync(path.join(__dirname,n+'.js'),'utf8'));if(!m||m[1].includes('${'))throw new Error('no plain KIT in '+n);return m[1];};
const KITS={ui2:kitOf('ui2-shots'),end:kitOf('endgame-shots'),lab:kitOf('pieces-lab-shots'),prog:kitOf('progress-shots'),tips:kitOf('tips-shots')};
const MID={v:1,met:{quota:1,flat:1,sweep:1,tentacle:1},beat:{quota:1,flat:1},lv:{2:1,3:1},wins:0,runs:6,tot:{pts:5200,pins:1180,strikes:41,cash:150},open:11,rec:{game:8,ball:96,run:1310},all:false};
const S={
  // the lane and its top bar
  'lane':{kit:'ui2',js:`run.bosses[0]='bolted';build();winNow();$('winNext').click();run.bought=true;skipAsk=true;$('shopNext').click();play(2);quiet();`},
  'lane-toast':{kit:'ui2',js:`build();play(2);`,wait:250},
  'lane-boss-sign':{kit:'ui2',js:`run.bosses[0]='quota';run.game=2;startGame();$('intro').hidden=true;quiet();`},
  'lane-pin-read':{kit:'ui2',js:`build();startGame();play(2);quiet();var q=g.pins.filter(p=>!p.down&&pwOf(p.item).length).sort((a,b)=>b.y-a.y)[0]||g.pins[0];peek(q);`},
  'lane-pin-hold':{kit:'lab',js:`run.gear.wedges=true;startGame();if(!$('intro').hidden)$('introGo').click();quiet();good(2);quiet();peek(g.pins.filter(p=>!p.down).sort((a,b)=>b.k-a.k)[0]);`},
  'ladder':{kit:'ui2',js:`run.game=4;startGame();quiet();ladder();`},
  'ladder-wall':{kit:'prog',qs:'?progress=on',store:MID,js:`run.game=4;run.bosses=['quota','flat','sweep','bolted'];startGame();quiet();ladder();`},
  // intro and tips
  'intro-first-load':{kit:'ui2',qs:'?tips=on',js:``},
  'boss-intro':{kit:'ui2',js:`run.bosses[0]='bolted';run.game=2;startGame();const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;showIntro();window.requestAnimationFrame=raf;drawBossPic($('introPic'),'bolted',2);`},
  'boss-intro-tentacle':{kit:'ui2',js:`run.bosses[1]='tentacle';run.game=5;startGame();const raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;showIntro();window.requestAnimationFrame=raf;`},
  'tip-first-advance':{kit:'tips',qs:'?tips=on',js:`play(1,()=>TIP&&TIP.k==='advance'&&g.mode==='step');freeze();g.step.t=.3;stepAnim(0);TIP.tick();quiet();`},
  'tip-front-row':{kit:'tips',qs:'?tips=on',js:`for(let i=0;i<8&&!(TIP&&TIP.k==='redline');i++){run.target=999;play(1);}freeze();TIP.t=1.15;quiet();`},
  'tip-first-shop':{kit:'tips',qs:'?tips=on',js:`winNow();$('winNext').click();`},
  'tip-first-pick':{kit:'tips',qs:'?tips=on',js:`winNow();$('winNext').click();run.cash=30;showShop();const o=run.offers.find(o=>o.kind==='pow'&&o.t==='quick')||run.offers.find(o=>o.kind==='pow');pending=null;[...$('shopPows').children][run.offers.filter(x=>x.kind==='pow').indexOf(o)].click();`},
  'tip-powers-on-lane':{kit:'tips',qs:'?tips=on',js:`winNow();$('winNext').click();run.rack[0].pw=['quick'];run.rack[1].pw=['spark','spark'];run.rack[4].pw=['rent'];run.bought=true;skipAsk=true;$('shopNext').click();freeze();TIP.t=.1;quiet();`},
  'tip-boss-first-ball':{kit:'tips',qs:'?tips=on',js:`run.bosses[0]='sweep';run.game=2;startGame();showIntro();$('introGo').click();freeze();TIP.t=.7;TIP.tick(TIP.t);quiet();`},
  // Your rack
  'rack':{kit:'ui2',js:`build();quiet();openBuild();`},
  'rack-pin-read':{kit:'ui2',js:`build();quiet();openBuild();document.querySelector('#rackGrid [data-i="0"]').click();`},
  'rack-pin-read-three-powers':{kit:'ui2',js:`build();quiet();openBuild();document.querySelector('#rackGrid [data-i="5"]').click();`},
  'rack-power-read':{kit:'tips',js:`run.rack[0].pw=['quick','quick'];run.rack[2].pw=['lantern'];openBuild();$('rackPows').querySelector('.pwchip').click();`},
  'rack-tips-again':{kit:'lab',qs:'?tips=on',js:`quiet();openBuild();`},
  'rack-tips-ask':{kit:'tips',qs:'?tips=on',js:`run.rack[0].pw=['quick'];openBuild();$('rackTips').click();`},
  'rack-all-switch':{kit:'prog',qs:'?progress=on',store:Object.assign({},MID,{all:true}),js:`quiet();openBuild();`},
  'lab-pieces':{kit:'lab',js:`quiet();openBuild();$('rackAll').click();`},
  'results-log':{kit:'lab',js:`good(3);quiet();openLog();`},
  // the shop
  'shop':{kit:'ui2',js:`build();toShop();`},
  'shop-lab-pieces':{kit:'lab',js:`winGame();$('winNext').click();run.cash=30;showShop();`},
  'shop-starter':{kit:'prog',qs:'?progress=on',js:`run.bosses[0]='quota';winGame();$('winNext').click();run.cash=12;showShop();`},
  'shop-pin-close':{kit:'ui2',js:`build();toShop();shopTap(5);`},
  'shop-pin-close-front':{kit:'ui2',js:`build();toShop();shopTap(0);`},
  'shop-power-callout':{kit:'ui2',js:`build();toShop();pending=run.offers.find(o=>o.kind==='pow'&&o.t==='quick');showShop();`},
  'shop-power-callout-2':{kit:'ui2',js:`build();toShop();pending=run.offers.filter(o=>o.kind==='pow')[1];showShop();`},
  'shop-power-callout-3':{kit:'ui2',js:`build();toShop();pending=run.offers.filter(o=>o.kind==='pow')[2];showShop();`},
  'shop-pin-offer':{kit:'ui2',js:`build();toShop();pending=run.offers.find(o=>o.kind==='pin'&&o.t==='glass');showShop();`},
  'shop-ball-shelf':{kit:'ui2',js:`build();toShop();pick=run.offers.filter(o=>o.kind==='ball')[0];showShop();`},
  'shop-ball-shelf-2':{kit:'ui2',js:`build();toShop();pick=run.offers.filter(o=>o.kind==='ball')[1];showShop();`},
  'shop-gear':{kit:'ui2',js:`build();toShop();pick=run.offers.find(o=>o.kind==='gear');showShop();`},
  'shop-power-move':{kit:'lab',js:`winGame();$('winNext').click();run.cash=12;run.rack[4].pw=['spark','quick','rent'];showShop();shopTap(4);$('shopInfo').querySelector('.pwact .bd[data-j="1"]').click();`},
  'shop-cannot-afford':{kit:'ui2',js:`build();toShop();run.cash=1;showShop();document.querySelector('#shop .offer.pin').click();`},
  'shop-condition':{kit:'lab',js:`winGame();$('winNext').click();run.conds={1:'late'};showShop();$('shopCond').click();`},
  'shop-new-run-ask':{kit:'ui2',js:`build();toShop();$('shopNew').click();`},
  // end screens
  'win-card':{kit:'end',js:`build();start(1);run.rack[5].pw=['toll'];run.rack[8].pw=['toll'];run.rack[9].pw=['toll'];run.tips=3;run.cash+=3;winOn(5);`,done:1},
  'win-card-first':{kit:'end',qs:'?tips=on',js:`winOn(6);`,done:1},
  'win-card-last-ball':{kit:'end',js:`start(0);winOn(10);`,done:1},
  'win-boss-rule-open':{kit:'end',js:`run.bosses[0]='cold';start(1);winOn(7);`,done:1,after:`$('winAhead').querySelector('.bossb').click();`},
  'boss-beaten':{kit:'end',js:`build();start(2);winOn(7);`,done:1},
  'game-recap':{kit:'end',js:`build();start(3);winOn(10);`,done:1,after:`$('winRecap').click();`},
  'game-recap-piece':{kit:'end',js:`build();run.conds={4:'strike'};start(4);winOn(6);`,done:1,after:`$('winRecap').click();const b=$('winSheet').querySelector('.did button');if(b)b.click();`},
  'game-recap-twelve':{kit:'end',js:`build();run.gear.overtime=true;start(3);winOn(12);`,done:1,after:`$('winRecap').click();`},
  'prize-counter':{kit:'lab',js:`toClaw();`},
  'prize-counter-pick':{kit:'lab',js:`toClaw();clawPick(CL.items.findIndex(x=>x.p.kind==='pin'));clawUI();clawDraw();`},
  'prize-counter-place':{kit:'lab',js:`toClaw();run.claw.prizes[0]={kind:'pow',t:'spark'};CL.items=clawSet(run.claw.prizes,false);clawPick(0);clawGrab();clawRun(400);`},
  'run-over':{kit:'end',js:`build();start(4);lose();`,done:1},
  'run-over-boss':{kit:'end',js:`build();start(8);lose();`,done:1},
  'run-over-game-1':{kit:'end',js:`lose();`,done:1},
  'run-over-pin-read':{kit:'end',qs:'?progress=on',js:`build();start(5);lose();`,done:1,after:`$('overMap').children[5].click();`},
  'run-over-boss-rule':{kit:'end',js:`build();run.bosses[1]='bolted';start(5);lose();`,done:1,after:`$('overStop').querySelector('button').click();`},
  'run-over-new-pieces':{kit:'prog',qs:'?progress=on',js:`toGame4();weak();`,done:1},
  'run-over-piece-tapped':{kit:'prog',qs:'?progress=on',js:`toGame4();weak();`,done:1,after:`const nb=document.querySelector('#overNew button.fresh')||document.querySelector('#overNew button');if(nb)nb.click();`},
  'run-over-records':{kit:'prog',qs:'?progress=on',store:MID,js:`run.game=7;run.bosses=['flat','sweep','cold','bolted'];startGame();good(3);run.tot.best=120;weak();`,done:1},
  'run-complete':{kit:'end',js:`build();start(11);run.target=30;winOn(8);`,done:1},
  // the cover and the labs list (their own colours: one palette)
  'cover-play':{page:cover,one:1},
  'cover-records':{page:cover,store:MID,one:1},
  'cover-continue-game-4':{page:cover,store:MID,save:3,one:1},
  'cover-continue-game-12':{page:cover,store:MID,save:11,one:1},
  'cover-drop-run-ask':{page:cover,store:MID,save:11,one:1,js:`document.getElementById('fresh').click();`},
  'labs-list':{page:labs,one:1,scrolls:1},   // a long list that scrolls down by design; it must not scroll sideways
};
// in the page: what scrolls, what is cut, what spills. Every visible run of text is measured with a Range, so a clipped or ellipsed line is found whatever cut it.
const CHECK=()=>{const o=[];const de=document.documentElement,W=innerWidth,H=innerHeight;
  if(de.scrollWidth>W+1||(de.scrollHeight>H+1&&!window.__scrolls))o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
  const shown=e=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const cs=getComputedStyle(n);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)return false;}return true;};
  const nm=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'');
  const where=e=>{const a=[];for(let n=e,i=0;n&&n!==document.body&&i<3;n=n.parentElement,i++)a.unshift(nm(n));return a.join(' > ');};
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;
  while((t=tw.nextNode())){const s=t.textContent.trim();if(!s)continue;const e=t.parentElement;if(!e||/^(SCRIPT|STYLE|TEXTAREA|TITLE)$/.test(e.tagName)||e.closest('[hidden]')||!shown(e))continue;
    const r=document.createRange();r.selectNodeContents(t);const rs=[...r.getClientRects()].filter(q=>q.width>0&&q.height>0);if(!rs.length)continue;
    const L=Math.min(...rs.map(q=>q.left)),R=Math.max(...rs.map(q=>q.right)),T=Math.min(...rs.map(q=>q.top)),B=Math.max(...rs.map(q=>q.bottom));
    const tag='"'+s.slice(0,28)+'" in '+where(e);
    // anything fixed or absolute that is moving on or off screen (a toast fading) is not text at rest
    if(L<-1||R>W+1||T<-1||B>H+1){if(!window.__scrolls)o.push('off screen: '+tag);continue;}
    for(let n=e;n&&n!==document.body;n=n.parentElement){const cs=getComputedStyle(n);
      if(cs.overflowX!=='visible'||cs.overflowY!=='visible'||cs.textOverflow==='ellipsis'){const b=n.getBoundingClientRect();if(b.width<=2||b.height<=2)break;   // text kept for screen readers only
        if(n.scrollWidth>n.clientWidth+1&&(cs.overflowX!=='visible')&&n.contains(e)&&(R>b.right+.5||L<b.left-.5||n===e)){o.push('cut (width '+n.scrollWidth+'>'+n.clientWidth+'): '+tag);break;}
        if(n.scrollHeight>n.clientHeight+2&&cs.overflowY!=='visible'&&cs.overflowY!=='auto'&&cs.overflowY!=='scroll'&&(B>b.bottom+1.5||T<b.top-1.5)){o.push('cut (height '+n.scrollHeight+'>'+n.clientHeight+'): '+tag);break;}}
      if(/^(BUTTON|A)$/.test(n.tagName)||/\b(offer|cell|chip|strip|pinfo|toast|tagb|trow|fr|box|tipline|play)\b/.test(typeof n.className==='string'?n.className:'')){const b=n.getBoundingClientRect();
        // a price tab or badge is set outside its card on purpose
        let abs=false;for(let m=e;m&&m!==n;m=m.parentElement)if(/absolute|fixed/.test(getComputedStyle(m).position))abs=true;
        if(!abs&&(R>b.right+1||L<b.left-1||B>b.bottom+2||T<b.top-2)){o.push('spills out of '+nm(n)+' by '+Math.round(Math.max(R-b.right,b.left-L,B-b.bottom,b.top-T))+'px: '+tag);break;}}}
    if(e.closest('.eg')&&parseFloat(getComputedStyle(e).fontSize)<12&&!e.classList.contains('tfly'))o.push('under 12px on an end screen: '+tag);}
  document.querySelectorAll('.sheet:not([hidden]) .box').forEach(b=>{const br=b.getBoundingClientRect();if(b.scrollHeight>b.clientHeight+1)o.push(b.parentNode.id+' box scrolls '+b.scrollHeight+'>'+b.clientHeight);if(br.top<0||br.bottom>H)o.push(b.parentNode.id+' box off screen');
    [...b.querySelectorAll('*')].forEach(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);if(r.width&&r.height&&cs.visibility!=='hidden'&&(r.bottom>br.bottom+1||r.right>br.right+1||r.left<br.left-1)&&cs.position!=='absolute'&&!e.closest('.rackmap'))o.push(b.parentNode.id+' '+nm(e)+' outside its sheet');});
    // the parts of one row must not run into each other
    b.querySelectorAll('.trow,.segkey,.recs,.did,.ahead,.sline .top,.row,.shead,.tally').forEach(row=>{const k=[...row.children].filter(c=>c.getBoundingClientRect().width&&getComputedStyle(c).position!=='absolute').map(c=>c.getBoundingClientRect());for(let i=1;i<k.length;i++)if(k[i].left<k[i-1].right-1&&Math.abs(k[i].top-k[i-1].top)<4)o.push(b.parentNode.id+' parts overlap in '+nm(row));});});
  // a row of links or buttons must stay on one line each
  document.querySelectorAll('.links a,.row button,.shead button,.play').forEach(e=>{if(!shown(e)||e.closest('[hidden]'))return;const r=document.createRange();r.selectNodeContents(e);const ys=new Set([...r.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/6)));if(ys.size>1&&!e.children.length)o.push('wraps to '+ys.size+' lines: "'+e.textContent.trim().slice(0,28)+'" in '+where(e));});
  const have=new Set();document.fonts.forEach(f=>{if(f.status==='loaded')have.add(f.family.replace(/["']/g,'')+' '+f.weight);});
  return {o:[...new Set(o)].slice(0,8),fonts:[...have].sort().join(', ')};};
const PALS=(process.env.PALS||'rec,computer').split(',');
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+': fallback fonts in use, the shots do not show the real type');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  const open=async(w,h,store)=>{const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(s=>{try{localStorage.clear();for(const k in s)localStorage.setItem(k,s[k]);}catch(e){}},store||{});return p;};
  let bad=0,n=0,fonts='';const made=[];
  for(const name of names){const sc=S[name];if(!sc){console.log('no screen called',name);bad++;continue;}
    for(const [w,h] of [[390,700],[360,600]])for(const pal of sc.one?['own']:PALS){
      if(process.env.SHEETS==='only'){const file=path.join(out,`${name}-${pal}-${w}x${h}.png`);if(fs.existsSync(file))made.push({file,name,pal,w,h});continue;}const errs=[];const store={};if(sc.store)store['advten-progress']=JSON.stringify(sc.store);
      if(sc.save!=null){const q=await open(w,h,store);await q.goto('file://'+game,{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));
        store['advten-save']=await q.evaluate(`run.game=${sc.save};run.cash=23;saveRun('shop');localStorage.getItem('advten-save')`);await q.close();}
      const p=await open(w,h,store);p.on('pageerror',e=>errs.push(String(e)));
      await p.goto('file://'+(sc.page||game)+(sc.qs||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
      if(!sc.page){try{await p.evaluate(KITS[sc.kit]+'\n'+sc.js+`;setChrome(${JSON.stringify(pal)});`+(sc.done?`for(const id of ['win','over'])if(!$(id).hidden)$(id).firstElementChild.click();`:'')+(sc.after||'')+(process.env.EXTRA||''));}catch(e){errs.push(String(e));}}
      else if(sc.js){try{await p.evaluate(sc.js);}catch(e){errs.push(String(e));}}
      await new Promise(r=>setTimeout(r,sc.wait||450));
      if(sc.scrolls)await p.evaluate('window.__scrolls=1');const c=await p.evaluate(CHECK);fonts=fonts||c.fonts;
      const file=path.join(out,`${name}-${pal}-${w}x${h}.png`);await p.screenshot({path:file});n++;made.push({file,name,pal,w,h});
      if(c.o.length||errs.length){bad++;console.log('CHECK '+path.basename(file)+'\n   '+c.o.join('\n   ')+(errs.length?'\n   ERR '+errs.join(' | '):''));}
      await p.close();}}
  // contact sheets: eight screens to a sheet, one set per size and palette
  if(process.env.SHEETS!=='0'){const dir=path.join(out,'sheets');fs.mkdirSync(dir,{recursive:true});const groups={};
    made.forEach(m=>{const k=`${m.pal==='own'?PALS[0]:m.pal}-${m.w}x${m.h}`;(groups[k]=groups[k]||[]).push(m);});
    for(const k in groups){const g=groups[k];for(let i=0;i<g.length;i+=8){const part=g.slice(i,i+8),w=part[0].w,h=part[0].h;const p=await browser.newPage();await p.setViewport({width:4*(w+8)+8,height:2*(h+26)+8,deviceScaleFactor:1});
      const html=path.join(dir,'sheet.html');fs.writeFileSync(html,`<body style="margin:0;padding:8px 0 0 8px;background:#666;display:grid;grid-template-columns:repeat(4,${w}px);gap:4px 8px;font:13px/18px sans-serif;color:#fff">${part.map(m=>`<div><div style="height:18px;overflow:hidden">${m.name}</div><img src="file://${m.file}" width="${w}" height="${h}" style="display:block"></div>`).join('')}</body>`);await p.goto('file://'+html,{waitUntil:'load'});
      await p.screenshot({path:path.join(dir,`${k}-${String(i/8+1).padStart(2,'0')}.png`)});await p.close();}}
    fs.rmSync(path.join(dir,'sheet.html'),{force:true});console.log('contact sheets in '+dir);}
  await browser.close();console.log(`fonts loaded in the page: ${fonts||'none'}`);console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
