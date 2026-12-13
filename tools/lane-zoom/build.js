// Builds labs/lane-zoom/index.html: the game today (labs/grown-pins/index.html) with its own keys (advten-zoom-…) and the zoom (zoom.js, zoom.css).
// usage: node tools/lane-zoom/build.js   (re-run after the game changes)
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..','..');
let s=fs.readFileSync(path.join(root,'labs/grown-pins/index.html'),'utf8');
const n=(s.match(/advten-grown-/g)||[]).length;if(n<3)throw new Error('key prefix not found');
s=s.split('advten-grown-').join('advten-zoom-');
s=s.replace(/<title>[^<]*<\/title>/,'<title>Lane zoom lab: Temperance Lanes</title>');
const css=fs.readFileSync(path.join(__dirname,'zoom.css'),'utf8'),js=fs.readFileSync(path.join(__dirname,'zoom.js'),'utf8');
if(!s.includes('</style>')||!s.includes('</body>'))throw new Error('no </style> or </body>');
s=s.replace('</style>',css+'\n</style>');const i=s.lastIndexOf('</body>');s=s.slice(0,i)+'<script>\n'+js+'</script>\n'+s.slice(i);
fs.mkdirSync(path.join(root,'labs/lane-zoom'),{recursive:true});fs.writeFileSync(path.join(root,'labs/lane-zoom/index.html'),s);
console.log('wrote labs/lane-zoom/index.html',(s.length/1024).toFixed(0)+' KB');
