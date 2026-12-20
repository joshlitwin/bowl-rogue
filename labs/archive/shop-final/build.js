// Builds labs/shop-final/index.html from lab.tpl.html: the /*ART*/ slot gets tools/shop-look-r4/art-game.json (the game's own art),
// the /*HELPERS*/ slot gets tools/shop-look-r4/art-helpers.js, the /*RINGS*/ slot tools/shop-look-r4/ring-only.json (the powers as rings on
// their own, no token disc: tools/shop-look-r4/export-rings.js), the /*GEARF*/ slot tools/shop-look-r4/gear-fine.json (the gear redrawn at 26x26).
// (power-game.json, the old tall-phone token on its dark disc, is no longer used by the page; kept for the before/after.)
// usage (from the repo root): node labs/shop-final/build.js
const fs=require('fs'),path=require('path');
const tpl=fs.readFileSync(path.join(__dirname,'lab.tpl.html'),'utf8');
const art=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-game.json'),'utf8').trim();
const helpers=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/art-helpers.js'),'utf8').trim();
const rings=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/ring-only.json'),'utf8').trim();
const gearf=fs.readFileSync(path.join(__dirname,'../../../tools/shop-look-r4/gear-fine.json'),'utf8').trim();   // the gear at 26x26 (tools/shop-look-r4/gear-fine.js)
for(const s of ['/*ART*/','/*HELPERS*/','/*RINGS*/','/*GEARF*/'])if(!tpl.includes(s))throw new Error('no '+s+' slot');
fs.writeFileSync(path.join(__dirname,'index.html'),tpl.replace('/*ART*/',()=>art).replace('/*HELPERS*/',()=>helpers).replace('/*RINGS*/',()=>rings).replace('/*GEARF*/',()=>gearf));
console.log('wrote index.html',fs.statSync(path.join(__dirname,'index.html')).size,'bytes');
