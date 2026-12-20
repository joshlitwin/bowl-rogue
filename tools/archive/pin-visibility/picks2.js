var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The pick images for labs/archive/picks/: per direction on labs/archive/pin-looks-2/, the fifteen Pin families pins in a row on the Rec Room's floor wearing three powers,
// and again on After Close bare (the layout of docs/design/pin-visibility/compare-lane.png's rows, three art pixels to a pixel); and the same two rows for all 23 types.
// usage: node tools/pin-visibility/picks2.js     writes labs/archive/pin-looks-2/pick-<direction>.png and pick-<direction>-all.png
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),dir=path.join(root,'labs/pin-looks-2'),S=3,CW=32,RH=58,FL={rec:'#c48a40',night:'#2c3a74'};
(async()=>{const {createCanvas,loadImage}=require('@napi-rs/canvas');
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.goto('file://'+path.join(dir,'index.html')+'?audit=1',{waitUntil:'load'});
  const R=await p.evaluate(()=>{const o={},types=TYPES.map(r=>r[0]).filter(t=>t!=='plain');
    for(const d of ['shapes','suits','materials'])o[d]=types.map(t=>({t,fam:!!FAM[t],rec:laneSprite(d,t,'rec',['quick','head','lantern']).cv.toDataURL(),night:laneSprite(d,t,'night',[]).cv.toDataURL()}));return o;});
  for(const [d,pins] of Object.entries(R))for(const all of [false,true]){const list=all?pins:pins.filter(q=>q.fam),W=2+list.length*CW,cv=createCanvas(W,2*RH),q=cv.getContext('2d');q.imageSmoothingEnabled=false;
    q.fillStyle='#1d100a';q.fillRect(0,0,W,2*RH);
    for(const [row,fl] of [['rec',0],['night',1]]){q.fillStyle=FL[row];q.fillRect(0,fl*RH,W,RH-2);
      for(let i=0;i<list.length;i++){const im=await loadImage(list[i][row]);q.drawImage(im,2+i*CW+Math.round((CW-2-9*S)/2),fl*RH+RH-4-18*S,9*S,18*S);}}
    const f=path.join(dir,`pick-${d}${all?'-all':''}.png`);fs.writeFileSync(f,cv.toBuffer('image/png'));console.log(f,W+'x'+2*RH);}
  await b.close();})();
