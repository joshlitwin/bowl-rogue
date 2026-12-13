// Checks labs/lane-zoom/ in headless Chrome at 390x700 and 360x600 on a grown board: Hold the pin deck (a still press on the pins opens it,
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
  for(const [w,h] of [[390,700],[360,600]]){const tag=w+'x'+h,p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(String(e.message)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab+'?zoom=hold');await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,300));
    const er=await p.evaluate('try{'+SETUP+';null}catch(e){String(e.stack)}');if(er)fail(tag,'setup '+er);await new Promise(r=>setTimeout(r,400));
    const at=async(lx,ly)=>p.evaluate((x,y)=>{const r=cv.getBoundingClientRect(),s=CAM[T.cam].proj(x,y);return{x:r.left+s.X/LW*r.width,y:r.top+(s.Y-8)/LH*r.height};},lx,ly);
    const head=await p.evaluate(()=>{const q=g.pins.find(q=>q.item===run.rack[0]);return{x:q.x,y:q.y};}),hp=await at(head.x,head.y);
    const aim0=await p.evaluate(()=>[g.sx,g.ex,g.bx].join());
    // hold
    await p.mouse.move(hp.x,hp.y);await p.mouse.down();await new Promise(r=>setTimeout(r,550));
    if(!await p.evaluate(()=>ZOOM.on))fail(tag,'hold on the pins did not open the zoom');
    let o=await p.evaluate(LAYOUT);if(o.length)fail(tag,'hold view: '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-hold.png`});
    await p.mouse.move(hp.x+30,hp.y+20);await p.mouse.up();await new Promise(r=>setTimeout(r,120));
    if(await p.evaluate(()=>ZOOM.on))fail(tag,'letting go did not close it');
    if(await p.evaluate(()=>!document.getElementById('laneInfo').hidden))fail(tag,'a pin card opened after the hold');
    if(await p.evaluate(()=>[g.sx,g.ex,g.bx].join())!==aim0)fail(tag,'the aim moved during the hold');
    // a still press by the ball does nothing
    const bp=await at(180,520);await p.mouse.move(bp.x,bp.y);await p.mouse.down();await new Promise(r=>setTimeout(r,550));if(await p.evaluate(()=>ZOOM.on))fail(tag,'a press by the ball opened the zoom');await p.mouse.up();
    // a quick tap still reads the pin
    await p.mouse.move(hp.x,hp.y);await p.mouse.down();await new Promise(r=>setTimeout(r,80));await p.mouse.up();await new Promise(r=>setTimeout(r,150));
    if(await p.evaluate(()=>document.getElementById('laneInfo').hidden))fail(tag,'a quick tap no longer opens the pin card');
    await p.mouse.click(w/2,8);await new Promise(r=>setTimeout(r,100));
    // peek
    if(await p.evaluate(()=>!document.getElementById('zoomPeek').hidden))fail(tag,'peek button shows in hold mode');
    await p.evaluate(()=>{ZOOM.mode='peek';});await new Promise(r=>setTimeout(r,120));
    o=await p.evaluate(LAYOUT);if(o.length)fail(tag,'peek button: '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-peek-button.png`});
    const pb=await p.evaluate(()=>{const r=document.getElementById('zoomPeek').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};});
    await p.mouse.move(pb.x,pb.y);await p.mouse.down();await new Promise(r=>setTimeout(r,250));if(!await p.evaluate(()=>ZOOM.on))fail(tag,'peek button did not open');
    await p.mouse.up();await new Promise(r=>setTimeout(r,100));if(await p.evaluate(()=>ZOOM.on))fail(tag,'peek did not close on release');
    // pinch (CDP touch)
    await p.evaluate(()=>{ZOOM.mode='pinch';});const c=await p._client();const T=async(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],i)=>({x,y,id:i+1}))});
    const cx=w/2,cy=hp.y+40;await T('touchStart',[[cx-20,cy]]);await T('touchStart',[[cx-20,cy],[cx+20,cy]]);
    for(let s=1;s<=8;s++){await T('touchMove',[[cx-20-s*9,cy],[cx+20+s*9,cy]]);await new Promise(r=>setTimeout(r,16));}
    await T('touchEnd',[]);await new Promise(r=>setTimeout(r,150));
    if(!await p.evaluate(()=>ZOOM.on))fail(tag,'pinching out did not open the zoom');
    if(await p.evaluate(()=>[g.sx,g.ex,g.bx].join())!==aim0)fail(tag,'the aim moved during the pinch');
    const zp=await p.evaluate(()=>{const r=document.querySelectorAll('#zoomView .zpin')[2].getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/3};});
    await p.mouse.click(zp.x,zp.y);await new Promise(r=>setTimeout(r,150));
    if(await p.evaluate(()=>document.querySelector('#zoomView .zinfo').hidden))fail(tag,'tapping a big pin did not show its card');
    o=await p.evaluate(LAYOUT);if(o.length)fail(tag,'pinch view with card: '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-pinch-card.png`});
    await p.evaluate(()=>{throwBall();throwBall();});await new Promise(r=>setTimeout(r,200));
    if(await p.evaluate(()=>ZOOM.on))fail(tag,'throwing did not close the zoom');
    // menu and log
    await new Promise(r=>setTimeout(r,200));await p.evaluate(()=>openMenu());await new Promise(r=>setTimeout(r,150));
    o=await p.evaluate(LAYOUT);if(o.length)fail(tag,'menu: '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-menu.png`});
    await p.click('#zoomLogBtn');await new Promise(r=>setTimeout(r,150));o=await p.evaluate(LAYOUT);if(o.length)fail(tag,'log: '+o.join('; '));await p.screenshot({path:`${OUT}/${tag}-log.png`});
    const lt=await p.evaluate(()=>ZOOM.logText());if(!/Hold the pin deck: used 1/.test(lt)||!/Rack peek button: used 1/.test(lt)||!/Pinch the lane: used 1 times.*pins read in it 1/.test(lt)||!/threw/.test(lt))fail(tag,'log text:\n'+lt);
    if(err.length)fail(tag,'page errors: '+err.join(' | '));await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
