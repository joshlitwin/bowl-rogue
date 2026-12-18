// Trailer v1: the full-frame cards and overlays, at the video's real sizes (1080x1920 portrait, 1920x1080 landscape).
// usage: node marketing/trailer/v1/cards.js   -> <RAW>/cards/*.png
// - The text card in the game's toast look (dark brown, orange rule, Jost 600), transparent around it: "Standing pins advance and double."
//   (the game's own hint line, the only new card in Pins first).
// - Crest cards: the team's PixelLab crest (64x64, x12 = 768 nearest-neighbour), named (Pins first) and bare (The fun cut).
// - The end card: the cover's own neon title and "A BOWLING ROGUELIKE" and its Play button, cropped from the cover (the snapshot's
//   index.html at 360x640, device scale 3), around The Roosters' crest. Words are the cover's own.
// - The game's Last frame card: its own #toast, captured by capture.js at device scale 9, here at a third (portrait) and two ninths (landscape).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),L=require('./lib.js');
const OUT=path.join(L.RAW,'cards');fs.mkdirSync(OUT,{recursive:true});
const AS=path.join(L.SNAP,'assets/pixellab/boss-intros'),picks=JSON.parse(fs.readFileSync(path.join(AS,'picks.json'),'utf8'));
const uri=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const PF=path.join(L.SNAP,'marketing/picks/fonts');
const FONT=f=>'data:font/woff2;base64,'+fs.readFileSync(f).toString('base64');
const css=`@font-face{font-family:F;src:url(${FONT(path.join(L.FONTS,'fugaz-one/files/fugaz-one-latin-400-normal.woff2'))})}
  @font-face{font-family:J;font-weight:600;src:url(${FONT(path.join(PF,'jost-latin-600-normal.woff2'))})}
  html,body{margin:0;background:transparent}`;
(async()=>{const b=await L.browser();const pg=await b.newPage();
  const shot=async(w,h,html,file,transparent)=>{await pg.setViewport({width:w,height:h,deviceScaleFactor:1});await pg.setContent(`<style>${css}</style>${html}`);await pg.evaluate(()=>document.fonts.ready);await L.wait(200);
    await pg.screenshot({path:path.join(OUT,file),omitBackground:!!transparent});console.log(file);};
  // the text card: 1080 frame units (6 px per game px): 900 wide, 57 px type, centred; landscape at three quarters
  for(const [tag,k] of [['p',6],["l",4]]){
    await shot(Math.round(180*k),Math.round(60*k),`<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${150*k}px;box-sizing:border-box;padding:${3.5*k}px ${6*k}px;
      background:rgba(29,16,10,.94);border:${1.5*k}px solid #ff6a3d;border-radius:${2*k}px;color:#f6e7cf;font:600 ${9.5*k}px/1.18 J,sans-serif;text-align:center;text-wrap:balance">Standing pins advance and double.</div>`,`card-advance-${tag}.png`,true);}
  // crest cards
  const bg='radial-gradient(circle at 50% 44%,rgba(255,160,90,.20),rgba(16,9,5,0) 62%),#100905';
  for(const [k,team] of [['short','The Gators'],['bolted','The Grizzlies'],['sweep','The Rams'],['early','The Roosters']]){const src=uri(path.join(AS,picks[k]));
    for(const named of [true,false]){
      await shot(1080,1920,`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px;background:${bg}"><img src="${src}" style="width:768px;height:768px;image-rendering:pixelated">${named?`<div style="font:italic 400 104px/1 F;color:#f6e7cf;text-transform:uppercase;letter-spacing:.01em">${team}</div>`:''}</div>`,`crest-${k}${named?'':'-bare'}-p.png`);
      await shot(1920,1080,`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;background:radial-gradient(circle at 50% 42%,rgba(255,160,90,.20),rgba(16,9,5,0) 55%),#100905"><img src="${src}" style="width:${named?640:768}px;height:${named?640:768}px;image-rendering:pixelated">${named?`<div style="font:italic 400 96px/1 F;color:#f6e7cf;text-transform:uppercase;letter-spacing:.01em">${team}</div>`:''}</div>`,`crest-${k}${named?'':'-bare'}-l.png`);}}
  // the end card, from the cover
  const c=await L.openPage(b,'index.html','',{width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true});await c.evaluate(()=>localStorage.clear());await c.reload({waitUntil:'load'});
  await c.evaluate(()=>document.fonts.ready);await L.steps(c,90);await c.evaluate(()=>{document.querySelectorAll('a,button').forEach(e=>{if(/Tutorial|New run|Labs/.test(e.textContent))e.style.visibility='hidden';});});await L.steps(c,48);
  const cov=path.join(OUT,'cover.png');await c.screenshot({path:cov});
  const play=await c.evaluate(()=>{const e=[...document.querySelectorAll('a,button')].find(x=>/^\s*Play\s*$/.test(x.textContent));const r=e.getBoundingClientRect();return[r.x,r.y,r.width,r.height];});console.log('play button',play,'errors',c.errors);await c.close();
  const sky=execFileSync('convert',[cov,'-crop','1x1+20+20','-format','%[hex:p{0,0}]','info:']).toString().trim().slice(0,6);console.log('sky',sky);
  const P=play.map(v=>Math.round(v*3));
  const end=(W,H,title,crest,playY)=>`<div style="position:absolute;inset:0;background:#${sky}"></div>
    <div style="position:absolute;left:${(W-1080)/2}px;top:${title[0]}px;width:1080px;height:${title[1]}px;background:url(${uri(cov)}) 0 -60px/1080px 1920px"></div>
    <img src="${uri(path.join(AS,picks.early))}" style="position:absolute;left:${(W-crest[1])/2}px;top:${crest[0]}px;width:${crest[1]}px;height:${crest[1]}px;image-rendering:pixelated;filter:drop-shadow(0 0 40px rgba(255,140,60,.25))">
    <div style="position:absolute;left:${(W-P[2])/2}px;top:${playY}px;width:${P[2]}px;height:${P[3]}px;background:url(${uri(cov)}) -${P[0]}px -${P[1]}px/1080px 1920px"></div>`;
  await shot(1080,1920,end(1080,1920,[0,350],[640,640],1440),'endcard-p.png');
  await shot(1920,1080,end(1920,1080,[16,350],[392,384],826),'endcard-l.png');
  // the game's Last frame card at a third and a quarter of device scale 9
  const T=path.join(L.RAW,'climax/lastframe-toast-x9.png');
  execFileSync('convert',[T,'-filter','box','-resize','33.3333%',path.join(OUT,'lastframe-p.png')]);execFileSync('convert',[T,'-filter','box','-resize','22.2222%',path.join(OUT,'lastframe-l.png')]);
  await b.close();})();
