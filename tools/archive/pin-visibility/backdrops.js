var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Copies each floor, as the game draws it behind the pins, into labs/archive/pin-patterns/index.html (between the BACKDROPS markers), cropped to where pins stand.
// The game's looks for the four levels: The Rec Room, After Close, The Computer, Arrival (?looks=lounge,lot,crt,town). usage: node tools/pin-visibility/backdrops.js
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),gameBackdrops=require('./game-backdrops.js');
const root=path.join(__dirname,'..','..'),page=path.join(root,'labs/archive/pin-patterns/index.html'),OFF={lane:[40,40,100,110],top:[40,0,100,160]};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
  await p.goto('file://'+path.join(root,'labs/advancing-ten-pin/index.html')+'?pins=new&looks=lounge,lot,crt,town',{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));
  const bd=await p.evaluate(`(${gameBackdrops.toString()})()`);
  const out=await p.evaluate(async(bgs,OFF)=>{const R={};for(const k in bgs){const cm=k.split('-')[1],[x,y,w,h]=OFF[cm],im=new Image();im.src=bgs[k].url;await im.decode();
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,-x,-y);R[k]=c.toDataURL();}return R;},bd.bgs,OFF);
  const looks=Object.fromEntries(Object.entries(bd.bgs).map(([k,v])=>[k,v.look]));
  const js=`/*BACKDROPS-START*/const BACKDROPS=${JSON.stringify(out)},BACKOFF={lane:[${OFF.lane[0]},${OFF.lane[1]}],top:[${OFF.top[0]},${OFF.top[1]}]};   // looks: ${[...new Set(Object.values(looks))].join(', ')}\n/*BACKDROPS-END*/`;
  const s=fs.readFileSync(page,'utf8');fs.writeFileSync(page,s.replace(/\/\*BACKDROPS-START\*\/[\s\S]*?\/\*BACKDROPS-END\*\//,js));
  console.log('backdrops written',Object.keys(out).join(' '),Math.round(js.length/1024)+' KB',JSON.stringify(looks));await b.close();})();
