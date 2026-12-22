// Trailer round 4 storyboard (21 December): the two pictures round 3 doesn't have, from the game as it is today.
//   shop    the Pro shop (game 7 to 8, the green alley): the counter, then a Lantern tapped and offered on the rack ("Place")
//   crests  six champions on one held card, at x4 (64 px crests), with the names the game gives them
// usage: SNAP=/tmp/snap4 RAW=/tmp/raw4 node marketing/trailer/round-4/capture.js   SNAP: the repo's assets/, index.html, and the game copied to labs/grown-pins/index.html
process.env.SNAP=process.env.SNAP||'/tmp/snap4';process.env.RAW=process.env.RAW||'/tmp/raw4';
const fs=require('fs'),path=require('path'),L=require('../v1/lib.js'),{execFileSync:x}=require('child_process');const RAW=L.RAW,OUT=path.join(__dirname,'stills');fs.mkdirSync(RAW,{recursive:true});
const VP3={width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true},jpg=(a,b)=>x('convert',[path.join(RAW,a),'-resize','540x960!','-quality','86',path.join(OUT,b)]);
(async()=>{const b=await L.browser();
  const p=await L.open(b,'fr=off&stage=computer&looks=tank',VP3);
  await p.evaluate(()=>{run.game=6;run.cash=17;const kinds=['anchor','glass','lantern','tall','duckpin'];run.pinOffers=kinds.map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));run.powOffers=[];run.gearOffer=null;run.gearOffer2=null;composeOffers();showShop();});
  await L.steps(p,110);await p.screenshot({path:path.join(RAW,'counter.png')});jpg('counter.png','shop-counter.jpg');
  const at=(sel,f)=>p.evaluate((sel,f)=>{const e=document.querySelector(sel);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height*f];},sel,f);
  const pc=await at('#shop .pc[data-k="pin"][data-i="2"]',.5);console.log('lantern at',pc);await p.touchscreen.tap(...pc);await L.steps(p,40);
  const spot=await at('#shop .pc[data-k="rack"][data-i="4"]',.6);console.log('spot',spot);await p.touchscreen.tap(...spot);await L.steps(p,40);await p.screenshot({path:path.join(RAW,'place.png')});jpg('place.png','shop-place.jpg');console.log('errors',p.errors);
  await p.close();
  const AS=path.join(L.SNAP,'assets/pixellab/boss-intros'),picks=JSON.parse(fs.readFileSync(path.join(AS,'picks.json'),'utf8')),uri=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64'),font=f=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'../../picks/fonts',f)).toString('base64');
  const six=[['side','The Crabs'],['sweep','The Rams'],['bare','The Locusts'],['cold','The Polar Bears'],['pick','The Raccoons'],['fine','The Vultures']];
  const g=await b.newPage();await g.setViewport({width:1080,height:1920});await g.setContent(`<style>@font-face{font-family:F;src:url(${font('fugaz-one-latin-400-normal.woff2')})}body{margin:0}</style><div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;align-content:center;gap:110px 0;background:radial-gradient(circle at 50% 48%,rgba(255,160,90,.18),rgba(16,9,5,0) 62%),#100905">${six.map(([k,n])=>`<div style="display:grid;justify-items:center;gap:26px"><img src="${uri(path.join(AS,picks[k]))}" style="width:320px;height:320px;image-rendering:pixelated"><div style="font:italic 400 48px/1 F;color:#f6e7cf;text-transform:uppercase">${n}</div></div>`).join('')}</div>`);
  await g.evaluate(()=>document.fonts.ready);await L.wait(300);await g.screenshot({path:path.join(RAW,'crests.png')});jpg('crests.png','crests-six.jpg');await b.close();})();
