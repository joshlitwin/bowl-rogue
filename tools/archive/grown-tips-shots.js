var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots of the Grown pins lab's first-time tips (labs/archive/grown-pins/, 11 December; docs/design/grown/tutorial.md) at 390x700 and 360x600:
// each lane tip on the lane it teaches (the controls line and the needle line on ball 1, the advance with its x2s, the number over a pin, the red line,
// the first strike as it happens, the strike told, Growth above 2, the limit, a pin with a rule), and each shop tip with its ghost drag mid-flight
// and the chip pulsing on its target (buy, level up, pair, merge your own, replace a pair, the prize platform), and the first real hold's chips.
// Each shot is checked: the page does not scroll; the lane line and the shop's top bar line are on screen and not clipped.
// usage: node tools/grown-tips-shots.js [case ...]   env: OUT (default /tmp/grown-tips/shots), FONTS as in grown-lab-shots.js
// The drags are mouse events through puppeteer, not real touch input.
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab=path.join(root,'labs/archive/grown-pins/index.html');
const out=path.resolve(root,process.env.OUT||'/tmp/grown-tips/shots');fs.mkdirSync(out,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
function fontCss(){if(!fs.existsSync(FONTS))return null;const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');}
// every tip seen but the ones named: a case shows the one it is about
const ONLY=(...ks)=>`TIPS.seen={};for(const k of ['controls','advance','worth','redline','strike','growth','cap','onlane','broke','throw','sh:buy','sh:level','sh:pair','sh:merge','sh:replace','sh:prize','chip:lv','chip:pr','chip:rp'])if(!${JSON.stringify(ks)}.includes(k))TIPS.seen[k]=1;for(const b of Object.keys(BOSSES))TIPS.seen['boss:'+b]=TIPS.seen['bossgo:'+b]=1;tipEnd();tipKey='';SHOPTIPV='';`;
const PLAIN=`run.rack=run.rack.map(()=>newItem('plain'));`;
const OFFERS=list=>`run.pinOffers=${JSON.stringify(list)}.map(([t,c])=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:c,bought:false}));composeOffers();`;
const LANE=`$('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;tipEnd();tipKey='';`;
const SET=list=>`${JSON.stringify(list)}.forEach(([i,v,k])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p){p.v=v;p.k=k;p.y=pinY(p);p.b=2;p.w=2;}});`;
const ROLL=`g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';`;
const SHOP=`$('shop').hidden=true;run.cash=24;run.game=1;rollOffers();`;
const S={
  // ---- the lane ----
  'controls':{js:ONLY('controls','throw')+`run.game=0;startGame();g.toastT=0;g.toast=null;`},
  'needle':{js:ONLY('controls','throw')+`run.game=0;startGame();g.toastT=0;g.toast=null;g.ready=true;setBtn();`,wait:500},
  'advance':{js:ONLY('advance')+PLAIN+LANE+ROLL+`resolve();`,wait:900},
  'worth':{js:ONLY('worth')+PLAIN+LANE+SET([[0,4,1],[1,8,1],[2,16,2],[3,2,1],[4,4,2],[5,8,0],[6,2,0]])+`tipsAim();`,wait:400},
  'redline':{js:ONLY('redline')+PLAIN+LANE+SET([[0,4,1],[1,8,1],[2,16,2],[3,32,4],[4,4,2],[5,8,0],[6,2,0]])+`tipsAim();`,wait:900},
  'strike-show':{js:ONLY('strike')+PLAIN+LANE+ROLL+`for(const p of g.pins)p.down=true;resolve();`,wait:700},
  'strike-tell':{js:ONLY('strike')+PLAIN+LANE+SET([[0,4,1],[1,8,1],[2,16,2]])+`g.frame=3;tipsAim();`,wait:400},
  'growth':{js:ONLY('growth')+PLAIN+`run.rack[2]=newItem('glass');`+LANE+SET([[2,9,1],[1,8,1],[4,4,0]])+`tipsAim();`,wait:400},
  'cap':{js:ONLY('cap')+PLAIN+LANE+SET([[1,32,2],[3,8,1],[4,4,0]])+`tipsAim();`,wait:400},
  'onlane':{js:PLAIN+`run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]=newItem('lantern');`+LANE+ONLY('onlane')+`tipsAim();`,wait:400},
  // ---- the shop: the ghost is caught on its way, the chip on its target ----
  'shop-buy':{js:ONLY('sh:buy')+PLAIN+SHOP+OFFERS([['runner',3],['glass',5],['huddle',4],['lantern',5],['bench',3]])+`showShop();tipsShop();`,wait:1500},
  'shop-level':{js:ONLY('sh:level')+PLAIN+`run.rack[5]=newItem('runner');`+SHOP+OFFERS([['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]])+`showShop();tipsShop();`,wait:1500},
  'shop-pair':{js:ONLY('sh:pair')+PLAIN+`run.rack[5]=newItem('quick');`+SHOP+OFFERS([['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]])+`showShop();tipsShop();`,wait:1500},
  'shop-merge':{js:ONLY('sh:merge')+PLAIN+`run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');`+SHOP+OFFERS([['shield',40],['echo',60],['runner',60],['lantern',50],['forfeit',70]])+`showShop();tipsShop();`,wait:1500},
  'shop-replace':{js:ONLY('sh:replace')+PLAIN+`run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};`+SHOP+OFFERS([['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]])+`showShop();tipsShop();`,wait:1500},
  'shop-prize':{js:ONLY('sh:prize')+PLAIN+`run.rack[7]=newItem('tall');run.prize={t:'lantern',lv:2};`+SHOP+OFFERS([['shield',4],['echo',6],['runner',6],['glass',5],['forfeit',7]])+`prizeOn();composeOffers();showShop();tipsShop();`,wait:1500},
  // Your build, with Tips again in its header (two taps play every tip again)
  'build-sheet':{js:PLAIN+`run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};`+LANE+`openBuild();`},
  // the first real hold that puts up chips: they pulse (a shop pin held over a one-rule pin)
  'hold-chips':{js:ONLY('chip:pr','chip:lv','chip:rp')+PLAIN+`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[5]=newItem('quick');run.rack[7]=newItem('lantern');`+SHOP+OFFERS([['shield',4],['echo',6],['runner',6],['lantern',5],['forfeit',7]])+`showShop();`,drag:['pin',3,'rack',2]},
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
      await p.goto('file://'+lab+'?tips=on',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,250));
      try{const er=await p.evaluate('try{'+sc.js+';null}catch(e){String(e.stack)}');if(er)errs.push(er.split('\n').slice(0,4).join(' <- '));}catch(e){errs.push(String(e));}
      await new Promise(r=>setTimeout(r,sc.wait||300));
      if(sc.drag){const [k1,i1,k2,i2]=sc.drag;const a=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},k1,i1);
        const b=await p.evaluate((k,i)=>{const r=document.querySelector(`#shop .pc[data-k="${k}"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55};},k2,i2);
        await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=12;s++){await p.mouse.move(a.x+(b.x-a.x)*s/12,a.y+(b.y-a.y)*s/12);await new Promise(r=>setTimeout(r,16));}
        await new Promise(r=>setTimeout(r,250));}
      const st=await p.evaluate(()=>{const o=[],de=document.documentElement;if(de.scrollHeight>innerHeight+1||de.scrollWidth>innerWidth+1)o.push('page scrolls '+de.scrollWidth+'x'+de.scrollHeight);
        const tl=document.getElementById('tipLine'),sr=document.getElementById('shopRead'),sg=document.getElementById('scSign');let line='';
        if(tl&&!tl.hidden&&tl.offsetParent){line=tl.textContent;const r=tl.getBoundingClientRect(),c=document.getElementById('lane').getBoundingClientRect();if(r.left<c.left-1||r.right>c.right+1||r.top<c.top-1)o.push('lane line outside the lane');}
        if(sr&&sr.classList.contains('tip')){line=sg.textContent;const r=sr.getBoundingClientRect();if(sg.scrollHeight>sr.clientHeight+1||sg.scrollWidth>sr.clientWidth+1)o.push('shop line clipped '+sg.scrollWidth+'x'+sg.scrollHeight+' in '+sr.clientWidth+'x'+sr.clientHeight);if(r.top<0||r.right>innerWidth)o.push('shop line off screen');}
        const chips=[...document.querySelectorAll('#shop .hchip.tipc')].map(e=>e.className.replace('hchip ','')+' '+e.textContent);
        return{o,line,chips,ghost:!!document.getElementById('scGhost'),seen:Object.keys(TIPS.seen).length};});
      const file=path.join(out,`${name}-${w}x${h}.png`);await p.screenshot({path:file});n++;
      const ck=st.o.length||errs.length;if(ck)bad++;
      console.log((ck?'CHECK ':'ok    ')+path.basename(file)+(st.line?'  line: '+st.line:'')+(st.chips.length?'  chips: '+st.chips.join(','):'')+(st.ghost?'  ghost':'')+(st.o.length?'  '+st.o.join(' | '):'')+(errs.length?'  ERR '+errs.join(' | '):''));
      if(sc.drag)await p.mouse.up();
      await p.close();}}
  await browser.close();console.log(`${n} shots in ${out}, ${n-bad} pass, ${bad} to check`);process.exit(bad?1:0);})();
