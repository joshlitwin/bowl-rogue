var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// labs/archive/preview/index.html from the shipped game on the ship-pixellab branch (14 December): the main game as it will be once merged, on its own
// keys (advten-preview-…), so Josh can play it before the merge without touching his run. usage: node tools/ship/preview.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..');
let s=fs.readFileSync(path.join(root,'labs/archive/grown-pins/index.html'),'utf8');if(!s.includes('<!--SHIPPED 14 December-->'))throw new Error('run tools/ship/build.js first');
s=s.split('advten-grown-').join('advten-preview-').replace(/<title>[^<]*<\/title>/,'<title>Preview: Temperance Lanes</title>');
fs.writeFileSync(path.join(root,'labs/archive/preview/index.html'),s);console.log('wrote labs/archive/preview/index.html',Math.round(s.length/1024),'KB');
