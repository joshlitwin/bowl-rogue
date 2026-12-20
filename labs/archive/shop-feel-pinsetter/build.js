// Builds labs/shop-feel-pinsetter/index.html from lab.tpl.html, filling the /*ART*/ slot with tools/shop-feel/art-lab.json.
// usage (from the repo root): node labs/shop-feel-pinsetter/build.js
const fs=require('fs'),path=require('path');
const tpl=fs.readFileSync(path.join(__dirname,'lab.tpl.html'),'utf8');
const art=fs.readFileSync(path.join(__dirname,'../../../tools/shop-feel/art-lab.json'),'utf8').trim();
if(!tpl.includes('/*ART*/'))throw new Error('no /*ART*/ slot');
fs.writeFileSync(path.join(__dirname,'index.html'),tpl.replace('/*ART*/',()=>art));
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes');
