var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Exports today's boss crests (the game's bossCrest, 36 px felt patch) with names and rules into tools/picture-subjects/bosses.json.
// usage: node tools/picture-subjects/export.js   (re-run when the game's bosses change), then node tools/picture-subjects/build.js
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..');
(async()=>{const b=await puppeteer.launch({args:['--no-sandbox']});const p=await b.newPage();
  await p.setRequestInterception(true);p.on('request',r=>r.url().startsWith('file:')?r.continue():r.abort());
  await p.goto('file://'+path.join(root,'labs/archive/grown-pins/index.html'));await new Promise(r=>setTimeout(r,1500));
  const out=await p.evaluate(()=>Object.keys(BOSSUI).filter(k=>BOSSES[k]&&!BOSSES[k].gone).map(k=>({k,name:BOSSES[k].name,rule:BOSSUI[k].rule,hard:BOSSUI[k].hard,crest:bossCrest(k)})));
  fs.writeFileSync(path.join(__dirname,'bosses.json'),JSON.stringify(out));console.log(out.length,'bosses:',out.map(o=>o.name).join(', '));await b.close();})();
