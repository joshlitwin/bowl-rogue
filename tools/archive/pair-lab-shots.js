var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Pair lab (labs/archive/pair-pins/) at 390x700 and 360x600: the shop with pairs on the rack (both pair looks), a shop pin held over a
// one-rule pin (Pair readout, teal ring) and over a pair (Replace pair), a pair's card with Sell, the lane with pairs standing, and a pair's lane card.
// Each shot is checked: the page does not scroll, the shop's card and the lane card stay on screen.
// usage: node tools/pair-lab-shots.js [case ...]   env: OUT (default /tmp/pair-lab/shots), FONTS as in endgame-shots.js
// The drag is mouse events through puppeteer, not real touch input.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab=path.join(root,'labs/archive/pair-pins/index.html');
const out=path.resolve(root,process.env.OUT||'/tmp/pair-lab/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// a rack with three pairs (one levelled), two one-rule pins, and a shop whose pins can pair, level and replace
const RACK=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'gutter',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('shield');run.cash=24;run.game=1;run.gear.bell=true;run.hook='big';run.ball='big';applyKit();rollOffers();
  run.pinOffers=[['shield',5],['echo',6],['runner',6],['lantern',5],['rent',4]].map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();`;
const SHOP=RACK+`$('shop').hidden=true;showShop();`;
const S={
  'shop-split':{js:SHOP},
  'shop-band':{qs:'?look=band',js:SHOP},
  'drag-pair':{js:SHOP,drag:['pin',0,'rack',2]},          // Shield held over the Glass pin: Pair
  'drag-replace':{js:SHOP,drag:['pin',1,'rack',4]},       // Echo over Huddle + Bomb: Replace pair
  'drag-level':{js:SHOP,drag:['pin',3,'rack',7]},         // Lantern over Gutter + Lantern: Level up the second half
  'card-pair':{js:SHOP+`COUNTER.full();`,tap:['rack',4]},
  'lane-pairs':{js:RACK+`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;`},
  'lane-card':{js:RACK+`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;peek(g.pins.find(p=>p.kind==='huddle+bomb'));`},
  'lane-card-band':{qs:'?look=band',js:RACK+`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;peek(g.pins.find(p=>p.kind==='runner+fuse'));`},
  'look-switch':{js:RACK+`openBuild();$('rackAll').click();`},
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
      await new Promise(r=>setTimeout(r,300));
      let read='';
      if(sc.drag){const [k1,i1,k2,i2]=sc.drag;const a=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},k1,i1);
        const b=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55};},k2,i2);
        await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=12;s++){await p.mouse.move(a.x+(b.x-a.x)*s/12,a.y+(b.y-a.y)*s/12);await new Promise(r=>setTimeout(r,16));}
        await new Promise(r=>setTimeout(r,250));read=await p.evaluate(()=>document.getElementById('scLabel').textContent);}
      if(sc.tap){const [k,i]=sc.tap;await p.evaluate((k,i)=>{const el=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`),r=el.getBoundingClientRect(),o={bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerId:1,isPrimary:true};el.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',o));},k,i);await new Promise(r=>setTimeout(r,200));}
      const chk=await p.evaluate(()=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
        for(const id of ['shopInfo','laneInfo']){const e=document.getElementById(id);if(!e||e.hidden)continue;const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth)o.push(id+' off screen');if(e.scrollHeight>e.clientHeight+1&&getComputedStyle(e).overflow!=='visible')o.push(id+' clipped');}
        const sh=document.getElementById('shop');if(sh&&!sh.hidden){const box=sh.firstElementChild;if(box.scrollHeight>box.clientHeight+1)o.push('shop box scrolls');}
        return o;});
      const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;
      console.log((chk.length||errs.length?'CHECK ':'ok    ')+path.basename(file)+(read?'  readout: '+read:'')+(chk.length?'  '+chk.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));if(chk.length||errs.length)bad++;
      if(sc.drag)await p.mouse.up();
      await p.close();}}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
