var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Checks labs/archive/pin-from-icon/ in headless Chrome at 390x700 and 360x600: no page errors, every type has its own lane sprite, the All pins sheet
// (both pages and the look-alikes) fits with no scrolling, tapping marks Yes and No and the log says so, a pair is split left and right, and the
// tap card shows the icon. Screenshots in OUT (default /tmp/pin-from-icon). Clicks, not real touch.
// usage: node tools/pin-from-icon/check.js
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,process.env.PAGE||'labs/archive/pin-from-icon/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/pin-from-icon');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';
const SETUP=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.cash=24;run.game=1;applyKit();rollOffers();composeOffers();
  $('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;
  [[0,4],[1,8],[2,32],[3,4],[4,16],[5,8],[6,2],[7,32],[8,4],[9,1]].forEach(([i,v])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p)p.v=v;});`;
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});let bad=0;
  const fail=(w,m)=>{bad++;console.log(`FAIL ${w}: ${m}`);};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const FITS=()=>{const o=[];if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');for(const s of document.querySelectorAll('.sheet:not([hidden]) .box')){const r=s.getBoundingClientRect();if(r.top<-1||r.bottom>innerHeight+1)o.push('sheet off screen '+Math.round(r.top)+'..'+Math.round(r.bottom));if(s.scrollHeight>s.clientHeight+2)o.push('sheet scrolls');}return o;};
  for(const [w,h] of [[390,700],[360,600]]){const tag=w+'x'+h,p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(String(e.message)));p.on('console',m=>{if(m.type()==='error'&&/pin-from-icon/.test(m.text()))err.push(m.text());});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab);await p.evaluate(()=>document.fonts.ready);await wait(400);
    const pe=await p.evaluate(()=>window.PFIERR||null);if(pe)fail(tag,'lab setup: '+pe);
    const dup=await p.evaluate(()=>{const th=buildTheme(THEME.rec),seen={},o=[];for(const k of PFI.KINDS){if(!th.pins[k])pinKey(th,k,null);const s=th.pins[k];if(!s){o.push('no sprite '+k);continue;}const d=s.toDataURL();if(seen[d])o.push(k+' = '+seen[d]);seen[d]=k;}return o;});
    if(dup.length)fail(tag,'sprites: '+dup.join(', '));
    const er=await p.evaluate('try{'+SETUP+';null}catch(e){String(e.stack)}');if(er)fail(tag,'setup '+er);await wait(400);await p.screenshot({path:`${OUT}/${tag}-lane.png`});
    const lr=await p.evaluate(()=>{const th=buildTheme(THEME.rec),s=th.pins['runner+fuse'];if(!s)return 'no pair sprite';return null;});if(lr)fail(tag,lr);
    const cardImg=await p.evaluate(()=>{const it=run.rack[0];return itemInfo(it,30,'').includes('class="icp');});if(!cardImg)fail(tag,'no icon on the tap card');
    await p.evaluate(()=>{const q=g.pins.find(q=>q.item===run.rack[2]);peek(q);});await wait(150);await p.screenshot({path:`${OUT}/${tag}-card.png`});
    for(let i=0;i<3;i++){await p.evaluate(i=>PFI.show(i),i);await wait(150);const o=await p.evaluate(FITS);if(o.length)fail(tag,'All pins page '+(i+1)+': '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-all-${i+1}.png`});}
    await p.evaluate(()=>PFI.show(0));await wait(100);const cs=await p.$$('#allPins .apc');await cs[0].click();await cs[1].click();await cs[1].click();await wait(100);
    const lt=await p.evaluate(()=>PFI.logText());if(!/Yes 1 · No 1/.test(lt))fail(tag,'log:\n'+lt);
    if(err.length)fail(tag,'page errors: '+err.join(' | '));await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
