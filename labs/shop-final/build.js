// Builds labs/shop-final/index.html from lab.tpl.html: the /*ART*/ slot gets tools/shop-look-r4/art-game.json (the game's own art),
// the /*HELPERS*/ slot gets tools/shop-look-r4/art-helpers.js, the /*POW*/ slot power-game.json (the game's tall-phone power token,
// exported by labs/shop-look-game/export-tokens.js and copied here), the /*GEARF*/ slot tools/shop-look-r4/gear-fine.json (the gear redrawn at 26x26).
// usage (from the repo root): node labs/shop-final/build.js
const fs=require('fs'),path=require('path');
const tpl=fs.readFileSync(path.join(__dirname,'lab.tpl.html'),'utf8');
const art=fs.readFileSync(path.join(__dirname,'../../tools/shop-look-r4/art-game.json'),'utf8').trim();
const helpers=fs.readFileSync(path.join(__dirname,'../../tools/shop-look-r4/art-helpers.js'),'utf8').trim();
const pow=fs.readFileSync(path.join(__dirname,'power-game.json'),'utf8').trim();
const gearf=fs.readFileSync(path.join(__dirname,'../../tools/shop-look-r4/gear-fine.json'),'utf8').trim();   // the gear at 26x26 (tools/shop-look-r4/gear-fine.js)
for(const s of ['/*ART*/','/*HELPERS*/','/*POW*/','/*GEARF*/'])if(!tpl.includes(s))throw new Error('no '+s+' slot');
fs.writeFileSync(path.join(__dirname,'index.html'),tpl.replace('/*ART*/',()=>art).replace('/*HELPERS*/',()=>helpers).replace('/*POW*/',()=>pow).replace('/*GEARF*/',()=>gearf));
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes');
