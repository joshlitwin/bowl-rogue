var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The pick images for labs/archive/picks/ (round 3): per direction on labs/archive/pin-looks-3/, all 24 sold types in two rows of twelve on the Rec Room's floor, each
// wearing one power (as most pins in a run do), three art pixels to a pixel, so the picture fills a phone's width.
// usage: node tools/pin-visibility/picks3.js     writes labs/archive/pin-looks-3/pick-<direction>.png
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),dir=path.join(root,'labs/pin-looks-3'),S=3,CW=32,RH=58,FL={rec:'#c48a40',night:'#2c3a74'};
(async()=>{const {createCanvas,loadImage}=require('@napi-rs/canvas');
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.goto('file://'+path.join(dir,'index.html')+'?audit=1',{waitUntil:'load'});
  const R=await p.evaluate(()=>{const o={},types=TYPES.map(r=>r[0]).filter(t=>t!=='plain');
    for(const d of ['materials','named','namedb','headown'])o[d]=types.map(t=>({t,fam:!!FAM[t],rec:laneSprite(d,t,'rec',['quick']).cv.toDataURL(),night:laneSprite(d,t,'night',[]).cv.toDataURL()}));return o;});
  for(const [d,pins] of Object.entries(R)){const N=12,W=2+N*CW,cv=createCanvas(W,2*RH),q=cv.getContext('2d');q.imageSmoothingEnabled=false;
    q.fillStyle='#1d100a';q.fillRect(0,0,W,2*RH);
    for(const [row,fl] of [['rec',0]])for(let half=0;half<2;half++){const y0=(fl+half)*RH;q.fillStyle=FL[row];q.fillRect(0,y0,W,RH-2);
      const list=pins.slice(half*N,half*N+N);for(let i=0;i<list.length;i++){const im=await loadImage(list[i][row]);q.drawImage(im,2+i*CW+Math.round((CW-2-9*S)/2),y0+RH-4-18*S,9*S,18*S);}}
    const f=path.join(dir,`pick-${d}.png`);fs.writeFileSync(f,cv.toBuffer('image/png'));console.log(f,W+'x'+2*RH);}
  await b.close();})();
