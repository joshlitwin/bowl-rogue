var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pick-place/index.html: Grown pins (labs/archive/grown-pins/) with its own saves (advten-pp-…), moving pieces by tap by default
// (DROPMODE 'pick': tap a piece, tap where it goes, a second tap does it; drags still work and drop under the thumb), and the lab's menu rows and
// Results log (tools/pick-place/lab.js). usage: node tools/pick-place/build.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..');
let s=fs.readFileSync(path.join(root,'labs/archive/grown-pins/index.html'),'utf8');
const n=s.split('advten-grown-').length-1;s=s.split('advten-grown-').join('advten-pp-');
s=s.replace(/<title>[^<]*<\/title>/,'<title>Pick and place: Temperance Lanes</title>');
const a="return DROPMODES.includes(v)?v:'snap';})();";if(s.includes(a))s=s.replace(a,"return DROPMODES.includes(v)?v:'pick';})();");   // the game itself defaults to pick since 15 December
const g="function guideLoad(){if(GQ==='off'||";if(!s.includes(g))throw new Error('guideLoad not found');s=s.replace(g,"function guideLoad(){if(true||GQ==='off'||");   // no guided first run in the lab: it opens in the shop
const i=s.lastIndexOf('</body>');s=s.slice(0,i)+'<script>\n'+fs.readFileSync(path.join(__dirname,'lab.js'),'utf8')+'\n</script>\n'+s.slice(i);
fs.mkdirSync(path.join(root,'labs/pick-place'),{recursive:true});fs.writeFileSync(path.join(root,'labs/archive/pick-place/index.html'),s);
console.log('wrote labs/archive/pick-place/index.html,',Math.round(s.length/1024),'KB;',n,'keys moved to advten-pp-');
