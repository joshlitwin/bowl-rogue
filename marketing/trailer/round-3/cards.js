// Trailer round 3: the full-frame cards and text cards at the video's real size (1080x1920), at the game's own scale (device scale 3).
// usage: SNAP=/tmp/tl-snap-r3 RAW=/tmp/trailer-r3 node marketing/trailer/round-3/cards.js   -> <RAW>/cards/*.png
// - Crest cards: the team's PixelLab crest, 64x64 at x6 = 384 px (v1 showed it at x12, a size jump of its own), the team name under it as the
//   boss card shows it, 78 px Fugaz One (26 css px at device scale 3), on v1's dark glow.
// - Text cards in the game's toast look (dark brown, orange rule, Jost 600, 57 px), transparent around them, centred at y 1230 when laid
//   over a lane: the game's own "Standing pins advance and double." and This is bowling's new line "This is bowling.".
process.env.SNAP=process.env.SNAP||'/tmp/tl-snap-r3';process.env.RAW=process.env.RAW||'/tmp/trailer-r3';
const fs=require('fs'),path=require('path'),L=require('../v1/lib.js');
const OUT=path.join(L.RAW,'cards');fs.mkdirSync(OUT,{recursive:true});
const AS=path.join(L.SNAP,'assets/pixellab/boss-intros'),picks=JSON.parse(fs.readFileSync(path.join(AS,'picks.json'),'utf8'));
const uri=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const PF=path.join(L.SNAP,'marketing/picks/fonts'),FONT=f=>'data:font/woff2;base64,'+fs.readFileSync(f).toString('base64');
const css=`@font-face{font-family:F;src:url(${FONT(path.join(PF,'fugaz-one-latin-400-normal.woff2'))})}
  @font-face{font-family:J;font-weight:600;src:url(${FONT(path.join(PF,'jost-latin-600-normal.woff2'))})}html,body{margin:0;background:transparent}`;
(async()=>{const b=await L.browser();const pg=await b.newPage();
  const shot=async(w,h,html,file,transparent)=>{await pg.setViewport({width:w,height:h,deviceScaleFactor:1});await pg.setContent(`<style>${css}</style>${html}`);await pg.evaluate(()=>document.fonts.ready);await L.wait(150);
    await pg.screenshot({path:path.join(OUT,file),omitBackground:!!transparent});console.log(file);};
  const bg='radial-gradient(circle at 50% 46%,rgba(255,160,90,.20),rgba(16,9,5,0) 55%),#100905';
  for(const [k,team] of [['short','The Gators'],['bolted','The Grizzlies'],['sweep','The Rams'],['early','The Roosters']])
    await shot(1080,1920,`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:42px;background:${bg}"><img src="${uri(path.join(AS,picks[k]))}" style="width:384px;height:384px;image-rendering:pixelated"><div style="font:italic 400 78px/1 F;color:#f6e7cf;text-transform:uppercase;letter-spacing:.01em">${team}</div></div>`,`crest-${k}.png`);
  for(const [tag,t] of [['advance','Standing pins advance and double.'],['bowling','This is bowling.']])
    await shot(1080,360,`<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:900px;box-sizing:border-box;padding:21px 36px;background:rgba(29,16,10,.94);border:9px solid #ff6a3d;border-radius:12px;color:#f6e7cf;font:600 57px/1.18 J,sans-serif;text-align:center;text-wrap:balance">${t}</div>`,`card-${tag}.png`,true);
  await b.close();})();
