var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The power-rings study's pick, "Coloured edge, lit rim" (8 December), drawn by the study's own ring() for every power at the game's two ring sizes and
// placed where the game's ringArt places its ring (centred in a 28x27 or 24x20 canvas). counter-test checks ringArt against it pixel for pixel.
// usage (repo root): node tools/power-rings-export.js -> tools/power-rings/ring-lit.json {"28":{key:dataURL},"24":{...}}
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');const fs=require('fs'),path=require('path');
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const p=await b.newPage();await p.setRequestInterception(true);
 p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
 await p.goto('file://'+path.join(__dirname,'../labs/archive/power-rings/index.html'),{waitUntil:'load'});
 const out=await p.evaluate(()=>{const tk=TAKES.find(t=>t.id==='lit'),S={28:[28,27],24:[24,20]},o={};
   for(const z of [28,24]){o[z]={};const o2=tk.dish(z).o,[W,H]=S[z],Wr=Math.ceil(2*o2.R+4),Hr=Math.ceil(2*o2.R*o2.kk+o2.hh+4),ox=Math.round(Math.round(W/2)-Wr/2),oy=Math.round(Math.round(H/2)-Hr/2);
     for(const k of Object.keys(POW)){const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(ring(k,o2),ox-1,oy-1);o[z][k]=c.toDataURL();}}
   return o;});
 const f=path.join(__dirname,'power-rings/ring-lit.json');fs.writeFileSync(f,JSON.stringify(out));console.log('wrote',f,Object.keys(out[28]).length,'powers');await b.close();})();
