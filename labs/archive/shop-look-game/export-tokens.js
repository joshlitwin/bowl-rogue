// Exports the game's power token (drawPowerArt, the ring look) at the size the game's shop draws it on a tall phone: a 28x27 art canvas,
// radius 12 (the game's wtray canvas is 51x27 at 390x700; the token's size depends only on H). Read-only use of labs/advancing-ten-pin.
// Writes labs/shop-look-game/power-game.json ({key: data URL}); build.js puts it in the page. 360x600 uses ART.power (24x20, radius 9), the game's size there.
// usage (from the repo root): node labs/shop-look-game/export-tokens.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME=path.join(__dirname,'../../advancing-ten-pin/index.html'),ART=require('../../../tools/shop-look-r4/art-game.json');
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await br.newPage();
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.goto('file://'+GAME,{waitUntil:'load'});await new Promise(r=>setTimeout(r,500));
  const out=await p.evaluate(keys=>{const o={};for(const k of keys){const c=document.createElement('canvas');c.width=28;c.height=27;const q=c.getContext('2d');q.imageSmoothingEnabled=false;drawPowerArt(q,28,27,k);o[k]=c.toDataURL();}return{o,look:POWLOOK};},ART.kinds.powers);
  if(out.look!=='ring')throw new Error('the game is not on the ring look: '+out.look);
  fs.writeFileSync(path.join(__dirname,'power-game.json'),JSON.stringify(out.o));console.log('wrote power-game.json',Object.keys(out.o).length,'tokens');await br.close();})().catch(e=>{console.error(e);process.exit(1);});
