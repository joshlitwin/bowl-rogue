var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Round 3 (camera glides in): the button glides the view in on the pins and the red line, the live lane fills the view, a tap on a pin shows its
// card, a tap off, the button and a throw glide it back, the aim never moves, the log. Clicks, not real touch.
// Round 2 checked: labs/archive/lane-zoom/ (Look closer) in headless Chrome at 390x700 and 360x600 on a grown board with mixed pins: the button opens the
// view (whole lane, then top half), every big pin sits inside it, a tap on a pin shows its card, a tap off closes, the button closes, a throw closes
// and hides the button, the aim never moves, the menu's size row and the log. Clicks, not real touch.
// (Round 1 checked: Hold the pin deck (a still press on the pins opens it,
// letting go closes it, the aim is unchanged, no pin card opens; a still press by the ball does nothing; a quick tap still opens the card),
// Rack peek button (shows only in its mode, holds open), Pinch the lane (two touches spreading open it, a big pin's card, tap off closes, a throw
// closes it), the menu's zoom row and the Zoom log. No page scroll; the view and button inside the lane. Mouse and CDP touch, not a real phone.
// usage: node tools/lane-zoom/check.js   screenshots in OUT (default /tmp/lane-zoom)
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,process.env.PAGE||'labs/archive/lane-zoom/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/lane-zoom');fs.mkdirSync(OUT,{recursive:true});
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
  const fail=(w,m)=>{bad++;console.log(`FAIL ${w}: ${m}`);};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  for(const [w,h] of [[390,700],[360,600]]){const tag=w+'x'+h,p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const err=[];p.on('pageerror',e=>err.push(String(e.message)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab);await p.evaluate(()=>document.fonts.ready);await wait(300);
    const er=await p.evaluate('try{'+SETUP+';null}catch(e){String(e.stack)}');if(er)fail(tag,'setup '+er);await wait(400);
    const aim0=await p.evaluate(()=>[g.sx,g.ex,g.bx].join());
    if(await p.evaluate(()=>document.getElementById('zoomBtn').hidden))fail(tag,'no button while aiming');
    await p.click('#zoomBtn');await wait(140);await p.screenshot({path:`${OUT}/${tag}-glide.png`});await wait(400);
    if(!await p.evaluate(()=>ZOOM.settled))fail(tag,'the view did not settle in');
    const v=await p.evaluate(()=>ZOOM.view());if(!(v.w<180*.75))fail(tag,'barely zoomed: '+JSON.stringify(v));
    const inside=await p.evaluate(()=>{const v=ZOOM.view(),cm=CAM[T.cam],o=[];for(const q of g.pins){if(q.down||q.gone||q.broke)continue;const s=cm.proj(q.x,q.y);if(s.X<v.x||s.X>v.x+v.w||s.Y-20<v.y||s.Y>v.y+v.h)o.push(q.v);}const ly=cm.proj(180,LINEY()).Y;if(ly>v.y+v.h)o.push('red line');return o;});
    if(inside.length)fail(tag,'out of frame: '+inside.join(','));
    const r=await p.evaluate(()=>{const a=document.getElementById('zoomView').getBoundingClientRect(),l=document.getElementById('lane').getBoundingClientRect();return Math.abs(a.left-l.left)+Math.abs(a.top-l.top)+Math.abs(a.width-l.width)+Math.abs(a.height-l.height);});if(r>2)fail(tag,'view does not sit on the lane');
    await p.screenshot({path:`${OUT}/${tag}-in.png`});
    const c=await p.evaluate(()=>{const v=ZOOM.view(),cm=CAM[T.cam],q=g.pins.find(q=>!q.down&&q.item===run.rack[4])||g.pins[4],s=cm.proj(q.x,q.y),r=document.querySelector('#zoomView canvas').getBoundingClientRect();return{x:r.left+(s.X-v.x)/v.w*r.width,y:r.top+(s.Y-9-v.y)/v.h*r.height};});
    await p.mouse.click(c.x,c.y);await wait(120);if(await p.evaluate(()=>document.querySelector('#zoomView .zinfo').hidden))fail(tag,'tapping a pin did not show its card');
    else{const o=await p.evaluate(()=>{const a=document.querySelector('#zoomView .zinfo').getBoundingClientRect(),b=document.getElementById('zoomView').getBoundingClientRect();return a.bottom>b.bottom+1||a.top<b.top-1;});if(o)fail(tag,'card cut');}
    await p.screenshot({path:`${OUT}/${tag}-card.png`});
    await p.click('#zoomBtn');await wait(500);if(await p.evaluate(()=>ZOOM.on))fail(tag,'the ✕ did not take it back');
    if(await p.evaluate(()=>[g.sx,g.ex,g.bx].join())!==aim0)fail(tag,'the aim moved without a drag');
    // aim while zoomed: drag the ring in the view
    await p.click('#zoomBtn');await wait(450);const ring=await p.evaluate(()=>{const v=ZOOM.view(),s=CAM[T.cam].proj(g.ex,HY.aim),r=document.querySelector('#zoomView canvas').getBoundingClientRect();return{x:r.left+(s.X-v.x)/v.w*r.width,y:r.top+(s.Y-v.y)/v.h*r.height,in:s.Y>v.y&&s.Y<v.y+v.h};});
    if(!ring.in)fail(tag,'the aim ring is out of the zoomed view');
    const ex0=await p.evaluate(()=>g.ex);await p.mouse.move(ring.x,ring.y);await p.mouse.down();for(let i=1;i<=10;i++){await p.mouse.move(ring.x+i*4,ring.y);await wait(16);}await p.mouse.up();await wait(80);
    const ex1=await p.evaluate(()=>g.ex);if(!(ex1>ex0+2))fail(tag,`dragging in the view did not move the aim (${ex0} to ${ex1})`);
    if(!await p.evaluate(()=>ZOOM.on))fail(tag,'the drag closed the view');await p.screenshot({path:`${OUT}/${tag}-aimed.png`});
    const off=await p.evaluate(()=>{const r=document.querySelector('#zoomView canvas').getBoundingClientRect();return{x:r.left+5,y:r.top+r.height-6};});await p.mouse.click(off.x,off.y);await wait(200);
    if(!await p.evaluate(()=>ZOOM.on))fail(tag,'a tap off the pins closed the view (it should stay)');
    await p.click('#zoomBtn');await wait(500);
    await p.click('#zoomBtn');await wait(450);await p.evaluate(()=>{throwBall();throwBall();});await wait(250);
    if(await p.evaluate(()=>ZOOM.on))fail(tag,'throwing did not close it');if(await p.evaluate(()=>!document.getElementById('zoomBtn').hidden))fail(tag,'the button stays up while the ball rolls');
    await p.evaluate(()=>openMenu());await wait(150);const mo=await p.evaluate(()=>{const b=document.querySelector('#menuSheet .box').getBoundingClientRect();return b.top<0||b.bottom>innerHeight+1||document.documentElement.scrollHeight>innerHeight+1;});if(mo)fail(tag,'menu off screen');
    await p.click('#zoomLogBtn');await wait(150);await p.screenshot({path:`${OUT}/${tag}-log.png`});
    const lt=await p.evaluate(()=>ZOOM.logText());if(!/Opened 3 times/.test(lt)||!/threw/.test(lt)||!/aimed while zoomed/.test(lt)||!/button/.test(lt)||!/read 1/.test(lt))fail(tag,'log text:\n'+lt);
    if(err.length)fail(tag,'page errors: '+err.join(' | '));await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
