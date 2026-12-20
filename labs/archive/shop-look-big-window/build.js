// Builds labs/shop-look-big-window/index.html from lab.tpl.html: the /*ART*/ slot gets tools/shop-look-r4/art-game.json (the game's own art),
// the /*HELPERS*/ slot gets tools/shop-look-r4/art-helpers.js (pinCanvas, gearImg, ballImg, powerImg).
// usage (from the repo root): node labs/shop-look-big-window/build.js
const fs=require('fs'),path=require('path');
const tpl=fs.readFileSync(path.join(__dirname,'lab.tpl.html'),'utf8');
const art=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-game.json'),'utf8').trim();
const helpers=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-helpers.js'),'utf8').trim();
for(const slot of ['/*ART*/','/*HELPERS*/'])if(!tpl.includes(slot))throw new Error('no '+slot+' slot');
fs.writeFileSync(path.join(__dirname,'index.html'),tpl.replace('/*ART*/',()=>art).replace('/*HELPERS*/',()=>helpers));
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes');
