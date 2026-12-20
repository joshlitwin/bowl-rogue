// Builds labs/shop-look-bright-counter/index.html from lab.tpl.html: the /*ART*/ slot gets tools/shop-look-r4/art-game.json (the game's own art)
// and the /*HELPERS*/ slot gets tools/shop-look-r4/art-helpers.js (pinCanvas and friends).
// usage (from the repo root): node labs/shop-look-bright-counter/build.js
const fs=require('fs'),path=require('path');
const tpl=fs.readFileSync(path.join(__dirname,'lab.tpl.html'),'utf8');
const art=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-game.json'),'utf8').trim();
const helpers=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-helpers.js'),'utf8').trim();
for(const s of ['/*ART*/','/*HELPERS*/'])if(!tpl.includes(s))throw new Error('no '+s+' slot');
fs.writeFileSync(path.join(__dirname,'index.html'),tpl.replace('/*ART*/',()=>art).replace('/*HELPERS*/',()=>helpers));
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes');
