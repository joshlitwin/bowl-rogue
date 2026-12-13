// Checks labs/lane-zoom/ (round 2, Look closer) in headless Chrome at 390x700 and 360x600 on a grown board with mixed pins: the button opens the
// view (whole lane, then top half), every big pin sits inside it, a tap on a pin shows its card, a tap off closes, the button closes, a throw closes
// and hides the button, the aim never moves, the menu's size row and the log. Clicks, not real touch.
// (Round 1 checked: Hold the pin deck (a still press on the pins opens it,
// letting go closes it, the aim is unchanged, no pin card opens; a still press by the ball does nothing; a quick tap still opens the card),
// Rack peek button (shows only in its mode, holds open), Pinch the lane (two touches spreading open it, a big pin's card, tap off closes, a throw
// closes it), the menu's zoom row and the Zoom log. No page scroll; the view and button inside the lane. Mouse and CDP touch, not a real phone.
// usage: node tools/lane-zoom/check.js   screenshots in OUT (default /tmp/lane-zoom)
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,'labs/lane-zoom/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/lane-zoom');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';
const SETUP=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.cash=24;run.game=1;applyKit();rollOffers();composeOffers();
  $('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;
  [[0,4],[1,8],[2,32],[3,4],[4,16],[5,8],[6,2],[7,32],[8,4],[9,1]].forEach(([i,v])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p)p.v=v;});`;
const LAYOUT=()=>{const o=[],W=innerWidth,H=innerHeight,de=document.documentElement;if(de.scrollHeight>H+1||de.scrollWidth>W+1)o.push('page scrolls');
  for(const id of ['zoomView','zoomPeek']){const e=document.getElementById(id);if(e.hidden)continue;const r=e.getBoundingClientRect(),l=document.getElementById('lane').getBoundingClientRect();
    if(r.left<l.left-1||r.right>l.right+1||r.top<l.top-1||r.bottom>l.bottom+1)o.push(id+' outside the lane');}
  const v=document.getElementById('zoomView');if(!v.hidden){const b=v.getBoundingClientRect();for(const p of v.querySelectorAll('.zpin,.zinfo:not([hidden])')){const r=p.getBoundingClientRect();
    if(r.left<b.left-1||r.right>b.right+1||r.top<b.top-1||r.bottom>b.bottom+1)o.push('cut in the view: '+(p.className)+' '+p.textContent.slice(0,20));}}
  for(const s of document.querySelectorAll('.sheet:not([hidden]) .box')){const r=s.getBoundingClientRect();if(r.top<0||r.bottom>H+1)o.push('sheet off screen: '+s.parentNode.id);}
  return o;};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});let bad=0;
  const fail=(w,m)=>{bad++;console.log(`FAIL ${w}: ${m}`);};
  const INSIDE=()=>{const o=[],v=document.getElementById('zoomView'),r=v.getBoundingClientRect(),l=document.getElementById('lane').getBoundingClientRect();
    if(r.left<l.left-1||r.right>l.right+1||r.top<l.top-1||r.bottom>l.bottom+1)o.push('view outside the lane');
    for(const h of ZOOM.HIT())if(h.x<0||h.y<0||h.x+h.w>r.width+.5||h.y+h.h>r.height+.5)o.push('pin cut: '+h.p.v+' at '+[h.x,h.y,h.w,h.h].map(Math.round).join(','));
    const z=v.querySelector('.zinfo');if(!z.hidden){const q=z.getBoundingClientRect();if(q.bottom>r.bottom+1||q.top<r.top-1)o.push('card cut');}return o;};
  for(const [w,h] of [[390,700],[360,600]]){const tag=w+'x'+h,p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(String(e.message)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab+'?zoom=full');await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
    const er=await p.evaluate('try{'+SETUP+';null}catch(e){String(e.stack)}');if(er)fail(tag,'setup '+er);await new Promise(r=>setTimeout(r,400));
    const aim0=await p.evaluate(()=>[g.sx,g.ex,g.bx].join());
    if(await p.evaluate(()=>document.getElementById('zoomBtn').hidden))fail(tag,'no button while aiming');
    for(const mode of ['full','half']){await p.evaluate(m=>{ZOOM.mode=m;},mode);await p.click('#zoomBtn');await new Promise(r=>setTimeout(r,150));
      if(!await p.evaluate(()=>ZOOM.on)){fail(tag,mode+': the button did not open the view');continue;}
      let o=await p.evaluate(INSIDE)+'';if(o)fail(tag,mode+': '+o);
      const n=await p.evaluate(()=>[ZOOM.HIT().length,g.pins.filter(q=>!q.down&&!q.gone&&!q.broke).length]);if(n[0]!==n[1])fail(tag,mode+`: ${n[0]} big pins for ${n[1]} standing`);
      await p.screenshot({path:`${OUT}/${tag}-${mode}.png`});
      const c=await p.evaluate(()=>{const H=ZOOM.HIT(),o=H[H.length-3],r=document.querySelector('#zoomView canvas').getBoundingClientRect();return{x:r.left+o.x+o.w/2,y:r.top+o.y+o.h*.4};});
      await p.mouse.click(c.x,c.y);await new Promise(r=>setTimeout(r,120));
      if(await p.evaluate(()=>document.querySelector('#zoomView .zinfo').hidden))fail(tag,mode+': tapping a big pin did not show its card');
      o=await p.evaluate(INSIDE)+'';if(o)fail(tag,mode+' with card: '+o);await p.screenshot({path:`${OUT}/${tag}-${mode}-card.png`});
      await p.click('#zoomBtn');await new Promise(r=>setTimeout(r,100));if(await p.evaluate(()=>ZOOM.on))fail(tag,mode+': the button did not close it');}
    await p.click('#zoomBtn');await new Promise(r=>setTimeout(r,100));
    const off=await p.evaluate(()=>{const r=document.querySelector('#zoomView canvas').getBoundingClientRect();return{x:r.left+6,y:r.top+r.height-8};});await p.mouse.click(off.x,off.y);await new Promise(r=>setTimeout(r,100));
    if(await p.evaluate(()=>ZOOM.on))fail(tag,'a tap off the pins did not close it');
    if(await p.evaluate(()=>[g.sx,g.ex,g.bx].join())!==aim0)fail(tag,'the aim moved');
    await p.click('#zoomBtn');await new Promise(r=>setTimeout(r,100));await p.evaluate(()=>{throwBall();throwBall();});await new Promise(r=>setTimeout(r,250));
    if(await p.evaluate(()=>ZOOM.on))fail(tag,'throwing did not close it');if(await p.evaluate(()=>!document.getElementById('zoomBtn').hidden))fail(tag,'the button stays up while the ball rolls');
    await p.evaluate(()=>openMenu());await new Promise(r=>setTimeout(r,150));await p.screenshot({path:`${OUT}/${tag}-menu.png`});
    const mo=await p.evaluate(()=>{const b=document.querySelector('#menuSheet .box').getBoundingClientRect();return b.top<0||b.bottom>innerHeight+1||document.documentElement.scrollHeight>innerHeight+1;});if(mo)fail(tag,'menu off screen');
    await p.click('#zoomLogBtn');await new Promise(r=>setTimeout(r,150));await p.screenshot({path:`${OUT}/${tag}-log.png`});
    const lt=await p.evaluate(()=>ZOOM.logText());if(!/whole lane: opened 1 times/.test(lt)||!/top half: opened 3 times/.test(lt)||!/threw/.test(lt)||!/tapped off/.test(lt))fail(tag,'log text:\n'+lt);
    if(err.length)fail(tag,'page errors: '+err.join(' | '));await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
