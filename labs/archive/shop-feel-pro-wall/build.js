// Builds labs/shop-feel-pro-wall/index.html from template.html, inlining the game's art (tools/shop-feel/art-lab.json) into the /*ART*/ slot.
// usage (from anywhere): node labs/shop-feel-pro-wall/build.js
const fs=require('fs'),path=require('path');
const here=__dirname,root=path.join(here,'../../..');
const art=fs.readFileSync(path.join(root,'tools/shop-feel/art-lab.json'),'utf8').trim();
const tpl=fs.readFileSync(path.join(here,'template.html'),'utf8');
if(!tpl.includes('/*ART*/'))throw new Error('no /*ART*/ slot in template.html');
const out=tpl.replace('/*ART*/',()=>art);
fs.writeFileSync(path.join(here,'index.html'),out);
console.log('wrote',path.join(here,'index.html'),out.length,'bytes');
