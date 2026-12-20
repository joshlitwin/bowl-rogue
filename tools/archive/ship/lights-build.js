var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Puts tools/ship/lights.js into the game (labs/archive/grown-pins/index.html) as <script id="bdlights">, after the backdrops; a rerun replaces it.
// usage: node tools/ship/lights-build.js
const fs=require('fs'),path=require('path'),f=path.join(__dirname,'../../labs/archive/grown-pins/index.html');
let s=fs.readFileSync(f,'utf8');const js=fs.readFileSync(path.join(__dirname,'lights.js'),'utf8'),tag='<script id="bdlights">\n'+js+'\n</script>\n';
const a=s.indexOf('<script id="bdlights">');if(a>=0){const b=s.indexOf('</script>',a)+'</script>\n'.length;s=s.slice(0,a)+tag+s.slice(b);}
else{const i=s.lastIndexOf('</body>');s=s.slice(0,i)+tag+s.slice(i);}
fs.writeFileSync(f,s);console.log('backdrop lights in labs/archive/grown-pins/index.html');
