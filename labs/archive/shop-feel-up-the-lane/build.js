// Builds labs/shop-feel-up-the-lane/index.html from page.tpl.html, filling the /*ART*/ slot with tools/shop-feel/art-lab.json
// (minus the |big pin sprites, which this lab never draws). usage: node labs/shop-feel-up-the-lane/build.js
const fs=require('fs'),path=require('path');
const art=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../tools/shop-feel/art-lab.json'),'utf8'));
for(const k of Object.keys(art.pin))if(k.endsWith('|big'))delete art.pin[k];
const tpl=fs.readFileSync(path.join(__dirname,'page.tpl.html'),'utf8');
if(!tpl.includes('/*ART*/'))throw new Error('no /*ART*/ slot');
const out=tpl.replace('/*ART*/',()=>JSON.stringify(art));
fs.writeFileSync(path.join(__dirname,'index.html'),out);
console.log('index.html',out.length,'bytes');
