var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Zoom options (14 December, 19:12; Josh: "propose some other zoom options that could be cheaper and feel better than what we have today which isn't working for me"): still mocks on the preview's board. Header from tools/preview/read-check.js, which was: still mocks of ways to read which pin is which while aiming (Josh, 14 December, 10:50: "knowing what pins you're aiming at and what
// combinations are showing up each turn is pretty important for your throwing strategy … we need to nail down before we start getting testers").
// One board, one aim, several looks, screenshotted at phone size (390 by 700, 3x screen) from labs/archive/pin-density/ with each look patched in.
// usage: node tools/pin-read-mocks/mock.js   → OUT (default /tmp/pin-read-mocks)/<look>.png
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,process.env.PAGE||'labs/archive/preview/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/pin-read-mocks');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=fs.existsSync(FONTS)?f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';

const SETUP=`run.rack[0]={t:'runner',lv:2,gain:0,pw:[],t2:'fuse',lv2:1};run.rack[4]={t:'huddle',lv:1,gain:0,pw:[],t2:'bomb',lv2:2};run.rack[7]={t:'tall',lv:1,gain:0,pw:[],t2:'lantern',lv2:1};
  run.rack[2]=newItem('glass');run.rack[5]=newItem('quick');run.rack[9]=newItem('breakaway');run.rack[3]=newItem('bench');run.rack[6]=newItem('slow');run.cash=24;run.game=1;applyKit();rollOffers();composeOffers();
  $('shop').hidden=true;run.game=1;startGame();if(!$('intro').hidden)$('introGo').click();g.toastT=0;g.toast=null;BOSS=null;run.cond=null;
  [[0,4],[1,8],[2,32],[3,4],[4,16],[5,8],[6,2],[7,32],[8,4],[9,1]].forEach(([i,v])=>{const p=g.pins.find(q=>q.item===run.rack[i]);if(p)p.v=v;});`;

// helpers in the page: an overlay canvas over the lane, and the lane-to-screen mapping
const LIB=`window.MOCK={ov(){const r=cv.getBoundingClientRect(),d=3,k=document.createElement('canvas');k.width=r.width*d;k.height=r.height*d;Object.assign(k.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:50,pointerEvents:'none'});document.body.appendChild(k);const q=k.getContext('2d');q.imageSmoothingEnabled=false;return{k,q,d,s:r.width*d/LW,r};},
  pins(){const cm=CAM[T.cam];return g.pins.filter(p=>!p.down&&!p.gone).map(p=>{const a=cm.proj(p.x,p.y);return{p,X:Math.round(a.X),Y:Math.round(a.Y)};}).sort((a,b)=>a.Y-b.Y);},
  img(k){return new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.src=ICONS[k];});}};`;
const LOOKS={
  // badges: hold the magnifier and each pin turns into its picture where it stands, sharp at the picture's own resolution; the lane dims
  badges:`(async()=>{const O=MOCK.ov(),q=O.q,s=O.s,d=O.d;q.fillStyle='rgba(16,8,4,.6)';q.fillRect(0,0,O.k.width,O.k.height);
    const L=MOCK.pins();let cx0=0,cy0=0;for(const e of L){cx0+=e.X+.5;cy0+=e.Y-8;}cx0/=L.length;cy0/=L.length;
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const e of L){x0=Math.min(x0,e.X);x1=Math.max(x1,e.X);y0=Math.min(y0,e.Y);y1=Math.max(y1,e.Y);}
    const B=126,F=Math.min((O.k.width-B-24)/((x1-x0)*s),2.6),Fy=Math.max(F,(B*1.15*5)/((y1-y0)*s+1)),cyS=Math.max(B/2+30+(cy0-y0)*s*Fy,cy0*s);   // spread the deck out about its middle, rows pulled apart a little more
    for(const e of L){const it=e.p.item||{},ks=[it.t,it.t2].filter(k=>k&&ICONS[k]),cx=O.k.width/2+((e.X+.5)-cx0)*s*F,cy=cyS+((e.Y-8)-cy0)*s*Fy,m=READ.markOf(it),col=e.p===AIMPIN?'#ffd866':m?READ.MK[m]:'#7a5a3c';
      const w=ks.length>1?B*1.5:B,h=B;q.fillStyle='#1d100a';q.fillRect(cx-w/2,cy-h/2,w,h);q.fillStyle=col;q.fillRect(cx-w/2,cy-h/2,w,6);q.fillRect(cx-w/2,cy+h/2-6,w,6);q.fillRect(cx-w/2,cy-h/2,6,h);q.fillRect(cx+w/2-6,cy-h/2,6,h);
      if(!ks.length){q.drawImage(cv,(e.X-4)*cv.width/LW,(e.Y-17)*cv.width/LW,9*cv.width/LW,18*cv.width/LW,cx-22,cy-48,45,90);}
      else if(ks.length===1){q.drawImage(await MOCK.img(ks[0]),cx-48,cy-48,96,96);}else{q.drawImage(await MOCK.img(ks[0]),cx-w/2+14,cy-32,64,64);q.drawImage(await MOCK.img(ks[1]),cx+w/2-78,cy-32,64,64);}
      const v=String(e.p.v),mm=6,tw=v.length*4*mm-mm;q.fillStyle='#1d100a';q.fillRect(cx-tw/2-8,cy+h/2-4,tw+16,5*mm+14);txt(q,v,cx-tw/2,cy+h/2+4,e.p.v>=4?'#ffd866':'#fff2d8',mm);}})()`,
  // a loupe: press on the deck and a round lens shows the pins under your finger, larger, just above it (composited after from the zoom shot)
  loupe:``,
  // stepping through cards: tap a pin, its card opens; arrows (or a swipe) go to the pin beside it; the pin whose card is open is ringed on the lane
  cards:`(()=>{const q0=g.pins.find(q=>q.item===run.rack[4]);peek(q0);const el=$('laneInfo');el.style.paddingLeft='26px';el.style.paddingRight='26px';
    for(const [side,ch] of [['left','‹'],['right','›']]){const b=document.createElement('div');b.textContent=ch;Object.assign(b.style,{position:'absolute',top:'50%',[side]:'4px',transform:'translateY(-55%)',font:'700 30px/1 Jost',color:'#ffd866'});el.appendChild(b);}
    const dots=document.createElement('div');Object.assign(dots.style,{position:'absolute',left:0,right:0,bottom:'4px',textAlign:'center',font:'10px/1 Jost',color:'#c9a878',letterSpacing:'3px'});dots.textContent='○○○○●○○○○○○';el.appendChild(dots);
    const O=MOCK.ov(),e=MOCK.pins().find(e=>e.p===q0),cx=(e.X+.5)*O.s,cy=(e.Y-8)*O.s;O.q.strokeStyle='#ffd866';O.q.lineWidth=6;O.q.beginPath();O.q.ellipse(cx,cy,40,64,0,0,7);O.q.stroke();})()`,
};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});const meta={};
  for(const [name,code] of Object.entries(LOOKS).concat([['zoom','ZOOM.open()'],['plain','']])){const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:3,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.on('pageerror',e=>console.log(name,'ERR',e.message));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+lab);await p.evaluate(()=>document.fonts.ready);await new Promise(r=>setTimeout(r,500));
    await p.evaluate('try{'+SETUP+';g.ex=172;fixBend&&fixBend();null}catch(e){String(e.stack)}');await p.evaluate(LIB);if(code)await p.evaluate(code);await new Promise(r=>setTimeout(r,900));
    meta[name]=await p.evaluate(()=>{const r=cv.getBoundingClientRect(),v=ZOOM.view&&ZOOM.view(),e=MOCK.pins().find(e=>e.p.item===run.rack[4]);return{r:{x:r.left,y:r.top,w:r.width,h:r.height},v,pin:e&&{X:e.X,Y:e.Y}};});
    await p.screenshot({path:`${OUT}/${name}.png`});await p.close();}
  fs.writeFileSync(`${OUT}/meta.json`,JSON.stringify(meta));await b.close();console.log('shots in '+OUT);})();
