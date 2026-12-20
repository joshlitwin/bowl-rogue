var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/lane-zoom/index.html: the game today (labs/archive/grown-pins/index.html) with its own keys (advten-zoom-…) and the zoom (zoom.js, zoom.css).
// usage: node tools/lane-zoom/build.js   (re-run after the game changes)
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..','..');
// SRC, OUT, KEYS, TITLE: build from another page or to another place (tools/preview/build.js uses them)
const SRC=process.env.SRC||path.join(root,'labs/archive/grown-pins/index.html'),OUT=process.env.OUT||path.join(root,'labs/archive/lane-zoom/index.html');
let s=fs.readFileSync(SRC,'utf8');
if(!process.env.SRC){const n=(s.match(/advten-grown-/g)||[]).length;if(n<3)throw new Error('key prefix not found');}
s=s.split('advten-grown-').join(process.env.KEYS||'advten-zoom-');
s=s.replace(/<title>[^<]*<\/title>/,'<title>'+(process.env.TITLE||'Lane zoom lab: Temperance Lanes')+'</title>');
const css=fs.readFileSync(path.join(__dirname,'zoom.css'),'utf8'),js=fs.readFileSync(path.join(__dirname,'zoom.js'),'utf8');
if(!s.includes('</style>')||!s.includes('</body>'))throw new Error('no </style> or </body>');
s=s.replace('</style>',css+'\n</style>');const i=s.lastIndexOf('</body>');s=s.slice(0,i)+'<script>\n'+js+'</script>\n'+s.slice(i);
fs.mkdirSync(path.dirname(OUT),{recursive:true});fs.writeFileSync(OUT,s);
console.log('wrote '+path.relative(root,OUT),(s.length/1024).toFixed(0)+' KB');
