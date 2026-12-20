var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/gear-icons-pixellab/index.html: each gear piece the game can offer, its current icon beside the two PixelLab takes
// (assets/pixellab/gear/), big and at real shop and shelf size, with Yes / Maybe / No and a reason for No. Images are embedded as data URLs.
// usage: node tools/gear-icons-pixellab-build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),dir=path.join(root,'assets/pixellab/gear'),out=path.join(root,'labs/gear-icons-pixellab');
const png=f=>'data:image/png;base64,'+fs.readFileSync(path.join(dir,f)).toString('base64');
const meta=JSON.parse(fs.readFileSync(path.join(dir,'current/gear.json'),'utf8')),takes=JSON.parse(fs.readFileSync(path.join(dir,'takes.json'),'utf8'));
const ORDER=['overtime','stand','hothouse','rebound','rush','brake','deepnet','headline','night','jar','punch','seedb','wedges','livewood','deadwood'];
const GEAR=ORDER.map(k=>{const m=meta[k];
  const cur=m.fine?{shop:png(`current/${k}-fine26.png`),shopN:26}:{shop:png(`current/${k}-bold13.png`),shopN:13};
  return {k,name:m.name,text:m.text,lab:m.lab,cur:{...cur,shelf:png(`current/${k}-bold13.png`)},
    takes:['a','b'].map(t=>({t,src:png(`${k}-${t}.png`),n:takes[`${k}-${t}`].canvas,colours:takes[`${k}-${t}`].colours,prompt:takes[`${k}-${t}`].prompt}))};});
const html=fs.readFileSync(path.join(__dirname,'gear-icons-pixellab.html'),'utf8').replace('/*DATA*/',`const GEAR=${JSON.stringify(GEAR)};`);
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'index.html'),html);
console.log('wrote',path.relative(root,path.join(out,'index.html')),(html.length/1024).toFixed(0)+' KB');
