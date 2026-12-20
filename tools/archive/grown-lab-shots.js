var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Grown pins lab (labs/archive/grown-pins/) at 390x700 and 360x600: the shop with grown pins and rares on the rack, a shop pin held over
// a one-rule pin (Pair), a pair (Replace pair) and its own rule (Level up), the prize claw (its five pins, then placing one with the readout chips),
// the lane with grown pins, the score callout mid-flight and landed, the worth labels rolling up as the pins advance, and the win card.
// Each shot is checked: the page does not scroll, the shop's card and the lane card stay on screen.
// usage: node tools/grown-lab-shots.js [case ...]   env: OUT (default /tmp/grown-lab/shots), FONTS as in pair-lab-shots.js
// The drag is mouse events through puppeteer, not real touch input.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab=process.env.PAGE?path.resolve(root,process.env.PAGE):path.join(root,'labs/archive/grown-pins/index.html');   // PAGE=labs/archive/spray-can-run/index.html shoots the Spray Can Street copy
const out=path.resolve(root,process.env.OUT||'/tmp/grown-lab/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+(fs.existsSync(path.join(FONTS,'bungee'))?f('bungee','bungee-latin-400-normal.woff2','Bungee',400):'');}
// a rack with pairs, rares and starters, and a shop whose pins can pair, level and replace
const RACK=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.cash=24;run.game=1;applyKit();rollOffers();
  run.pinOffers=[['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();`;
const SHOP=RACK+`$('shop').hidden=true;showShop();`;
const LANE=RACK+`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;`;
// a grown board: worths 2 to 32 standing, the head pin and its neighbours ready to fall
const GROWN=LANE+`[[0,4,16],[1,8,2],[2,32,3],[3,4,1],[4,16,2],[5,8,1],[6,2,0],[7,32,1],[8,4,0],[9,1,0]].forEach(([i,v,k])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p){p.v=v;p.k=k;p.y=pinY(p);}});`;
const ROLL=`g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();`;
const CLAW=RACK+`$('shop').hidden=true;run.game=2;run.claw={prizes:[{kind:'pin',t:'prize',lv:1},{kind:'pin',t:'lantern',lv:2},{kind:'pin',t:'huddle',lv:1}],shook:false,took:null,placed:false,done:false};showClaw();`;
const S={
  'shop':{js:SHOP},
  // 16 December: the first eight picked pins in a shop and on the rack (stand-in looks)
  'shop-newpins':{qs:'?newpins=1',js:RACK+`run.rack[1]={t:'wreath',lv:1,gain:0,pw:[]};run.rack[6]={t:'turkey',lv:1,gain:0,pw:[],tk:3};run.rack[8]={t:'arrow',lv:2,gain:0,pw:[],t2:'spare',lv2:1};run.pinOffers=[['holdover',5],['spare',4],['split',5],['plate',8],['duckpin',5]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();$('shop').hidden=true;showShop();`},
  'newpins-lane':{qs:'?newpins=1',js:RACK+`['holdover','spare','wreath','arrow','split','plate','duckpin','turkey'].forEach((t,i)=>run.rack[i]={t,lv:1,gain:0,pw:[]});run.rack[8]={t:'lantern',lv:1,gain:0,pw:[],t2:'duckpin',lv2:1};$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;`},
  'newpins-pairpv':{qs:'?newpins=1',js:RACK+`run.rack[4]={t:'lantern',lv:1,gain:0,pw:[]};run.pinOffers=[['duckpin',5],['split',5],['wreath',8],['arrow',6],['turkey',5]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();$('shop').hidden=true;showShop();`,taps:[['pin',0],['rack',4]]},
  'tags-tiers':{qs:'?newpins=1',js:RACK+`run.pinOffers=[['plate',8],['split',5],['runner',6],['echo',6],['duckpin',5]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();$('shop').hidden=true;showShop();`},
  'card-plate':{qs:'?newpins=1',js:RACK+`run.pinOffers=[['plate',8],['duckpin',5],['split',5],['holdover',5],['spare',4]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();$('shop').hidden=true;showShop();`,press:['pin',0],tap:1},
  'drag-pair':{js:SHOP,drag:['pin',0,'rack',2]},
  // 16 December, 20:14: a held pin snaps onto the pin whose middle is nearest the finger (here the finger ends between two pins); the Place card's × clear of its button
  // 16 December, 20:46: the Mop bucket boss with its wet floor sign
  'boss-mop':{js:RACK+`$('shop').hidden=true;run.bosses[0]='tentacle';run.game=2;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;`,wait:1200},
  'drag-snap':{js:SHOP,drag:['pin',1,'rack',6],off:[18,-30]},
  'tap-place':{js:SHOP,taps:[['pin',1],['rack',6]]},
  'tap-place-front':{js:SHOP,taps:[['pin',1],['rack',0]]},
  'shop-prize':{js:RACK+`run.prize={t:'lantern',lv:2};$('shop').hidden=true;showShop();prizeOn();composeOffers();showShop();`},   // 11 December: a won claw pin on its platform
  'drag-prize':{js:RACK+`run.prize={t:'lantern',lv:2};$('shop').hidden=true;showShop();prizeOn();composeOffers();showShop();`,drag:['pin',5,'rack',7]},   // held over the Tall+Lantern pair: Level up L1 → L3
  'drag-rack-merge':{js:SHOP,drag:['rack',5,'rack',2]},   // 11 December: your Quick growth held over your Glass: Pair $3, chips on every pin it can merge with          // Shield held over the Glass pin: Pair
  'drag-replace':{js:SHOP,drag:['pin',1,'rack',4]},       // Echo over Huddle + Bomb: Replace pair
  'drag-level':{js:SHOP,drag:['pin',3,'rack',7]},         // Lantern over Tall + Lantern: Level up the second half
  'drag-gear':{js:SHOP,drag:['gear',0,'rack',9]},         // 11 December, evening: the gear lifted out of its cabinet, the glass swung open
  'gear-press':{js:SHOP,press:['gear',0]},                 // a finger on the gear: the cabinet's glass opens before any drag
  // the growth-era gear in the cabinet, each with another one on your shelf (11 December, evening)
  'cab-headline':{js:SHOP+`run.gearOffer={kind:'gear',t:'headline',name:GEAR.headline.name,text:GEAR.headline.text,cost:GEAR.headline.cost,bought:false};run.gear.jar=1;showShop();`},
  'cab-night':{js:SHOP+`run.gearOffer={kind:'gear',t:'night',name:GEAR.night.name,text:GEAR.night.text,cost:GEAR.night.cost,bought:false};run.gear.punch=1;showShop();`},
  'cab-jar':{js:SHOP+`run.gearOffer={kind:'gear',t:'jar',name:GEAR.jar.name,text:GEAR.jar.text,cost:GEAR.jar.cost,bought:false};run.gear.headline=1;showShop();`},
  'cab-punch':{js:SHOP+`run.gearOffer={kind:'gear',t:'punch',name:GEAR.punch.name,text:GEAR.punch.text,cost:GEAR.punch.cost,bought:false};run.gear.night=1;showShop();`},
  'card-uncommon':{js:SHOP,press:['pin',1],tap:1},   // Echo's card: the Uncommon badge reads (11 December, 19:56)
  'win-jar':{js:GROWN+`run.gear.jar=1;run.cash=23;run.target=10;`+ROLL+`g.endWait=0;endGame();`,wait:3500},   // Tip jar: $23 held pays +$4 on the win card
  'cab-seedb':{js:SHOP+`run.gearOffer={kind:'gear',t:'seedb',name:GEAR.seedb.name,text:GEAR.seedb.text,cost:GEAR.seedb.cost,bought:false};showShop();`},
  'cab-sold':{js:SHOP+`run.gearOffer.bought=true;run.gear[run.gearOffer.t]=true;showShop();`},
  'shop-seedball':{js:RACK+`run.ballStock=['seedb','small'];$('shop').hidden=true;showShop();run.ballOffers=run.ballStock.map(k=>({kind:'ball',t:k,name:BALLOFFERS[k].name,text:BALLOFFERS[k].text,cost:BALLOFFERS[k].cost,bought:false}));showShop();`},
  'claw-case':{js:CLAW,wait:1600},
  'boss-single-late':{js:RACK+`$('shop').hidden=true;run.bosses[run.bosses.length-1]='single';run.game=TARGETS.length-1;startGame();if($('intro').hidden)showIntro();`,wait:2600},   // 17 December: Single count eased in the last two levels
  'boss-fine':{js:RACK+`$('shop').hidden=true;run.bosses[0]='fine';run.game=2;startGame();if($('intro').hidden)showIntro();`,wait:2600},   // 17 December: Gutter fine's card, 20 at least
  'claw-rack':{js:CLAW+`setTimeout(()=>$('clawRack').click(),900);`,wait:1600},   // 17 December: Your rack, over the prize machine
  'claw-place':{js:CLAW+`setTimeout(()=>{const C=run.claw;C.took={kind:'pin',t:'lantern',lv:2};C.seenFall=true;clawGot(false);clawPlace(7);},1500);`,wait:2000},   // Lantern L2 picked over Tall + Lantern: ↑L3
  'lane-grown':{js:GROWN},
  'lane-card':{js:GROWN+`peek(g.pins.find(p=>p.item===run.rack[9]));`},
  'score-flight':{js:GROWN+`run.target=9999;`+ROLL,wait:330},
  'score-landed':{js:GROWN+`run.target=9999;`+ROLL,wait:1500},
  'grow-rollup':{js:GROWN+`run.target=9999;`+ROLL+`g.toastT=0;g.toast=null;`,freeze:`g.step&&(g.step.t=.42,stepAnim(0));`},
  'win':{js:GROWN+`run.target=10;`+ROLL+`g.endWait=0;endGame();`,wait:3500},
  'win-lost':{js:GROWN+`run.target=10;`+ROLL+`g.frames[1].burn=1;g.endWait=0;endGame();`,wait:3500},   // round 5 picks: "6 frames + 1 lost"
  'over':{js:GROWN+`run.target=9999;g.frame=ballsLeftMax()-1;`+ROLL+`g.endWait=0;endGame();`,wait:3500},   // run over (added for the Spray Can Street copy)
  'champ':{js:GROWN+`run.game=11;showChamp();`,wait:2500},
};
const names=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const css=fontCss();if(!css)console.log('note: no local fonts at '+FONTS+', fallback fonts in use');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files','--disable-gpu','--hide-scrollbars']});
  let bad=0,n=0;
  for(const name of names){const sc=S[name];if(!sc){console.log('no case',name);bad++;continue;}
    for(const [w,h] of [[390,700],[360,600]]){const p=await browser.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
      await p.setRequestInterception(true);
      p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css||''});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
      const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).split('\n').slice(0,3).join(' <- ')));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
      await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
      await p.goto('file://'+lab+(sc.qs||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      try{const er=await p.evaluate('try{'+sc.js+';null}catch(e){String(e.stack)}');if(er)errs.push(er.split('\n').slice(0,4).join(' <- '));}catch(e){errs.push(String(e));}
      if(sc.freeze){await p.evaluate('window.__fz=setInterval(()=>{try{'+sc.freeze+'}catch(e){}},5)');}
      await new Promise(r=>setTimeout(r,sc.wait||300));
      let read='';
      if(sc.drag){const [k1,i1,k2,i2]=sc.drag;const a=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},k1,i1);
        const b=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55};},k2,i2);if(sc.off){b.x+=sc.off[0];b.y+=sc.off[1];}
        await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=12;s++){await p.mouse.move(a.x+(b.x-a.x)*s/12,a.y+(b.y-a.y)*s/12);await new Promise(r=>setTimeout(r,16));}
        await new Promise(r=>setTimeout(r,250));read=await p.evaluate(()=>document.getElementById('scLabel').textContent);}
      if(sc.taps)for(const [k,i] of sc.taps){const a=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},k,i);await p.mouse.click(a.x,a.y);await new Promise(r=>setTimeout(r,350));}
      if(sc.press){const [k1,i1]=sc.press;const a=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},k1,i1);
        await p.mouse.move(a.x,a.y);await p.mouse.down();if(sc.tap){await p.mouse.up();}await new Promise(r=>setTimeout(r,300));}
      const chk=await p.evaluate(()=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
        for(const id of ['shopInfo','laneInfo','clawMsg','toast']){const e=document.getElementById(id);if(!e||e.hidden||!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width&&(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth))o.push(id+' off screen');if(e.scrollHeight>e.clientHeight+1&&getComputedStyle(e).overflow!=='visible')o.push(id+' clipped');}
        for(const id of ['shop','claw','win']){const sh=document.getElementById(id);if(sh&&!sh.hidden){const box=sh.firstElementChild;if(box.scrollHeight>box.clientHeight+1)o.push(id+' box scrolls');}}
        return o;});
      const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;
      console.log((chk.length||errs.length?'CHECK ':'ok    ')+path.basename(file)+(read?'  readout: '+read:'')+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;
      if(sc.drag||sc.press&&!sc.tap)await p.mouse.up();
      await p.close();}}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
