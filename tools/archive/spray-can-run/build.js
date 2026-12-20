var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/spray-can-run/index.html: the game (labs/archive/grown-pins/index.html) as it is, in the Spray Can Street look.
// The page is the game's file with: its own title and keys (advten-spray-…, imported once from the game's settings, progress and tips, never its run),
// the Bungee font, the skin canvas under the lane, tools/spray-can-run/skin.css and skin.js appended. Re-run after any change to the game:
//   node tools/spray-can-run/build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..'),src=path.join(root,'labs/archive/grown-pins/index.html'),dst=path.join(root,'labs/archive/spray-can-run/index.html');
let h=fs.readFileSync(src,'utf8');
const css=fs.readFileSync(path.join(__dirname,'skin.css'),'utf8'),js=fs.readFileSync(path.join(__dirname,'skin.js'),'utf8');
function rep(a,b){if(!h.includes(a))throw new Error('not found in the game: '+a.slice(0,80));h=h.replace(a,b);}
rep('<title>Grown Pins Lab · Temperance Lanes</title>','<title>Spray Can Street · Temperance Lanes</title>');
rep('<meta name="theme-color" content="#4c2a1a">','<meta name="theme-color" content="#141018">');
rep('family=Fugaz+One&family=Jost','family=Bungee&family=Fugaz+One&family=Jost');
// keys: every advten-… key this page keeps is advten-spray-… (the game's own advten-grown-… keys are never written)
rep(`var m=function(k){return typeof k==='string'&&k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k;};`,
  `var m=function(k){return typeof k==='string'&&k.indexOf('advten-')===0&&k.indexOf('advten-spray-')!==0?'advten-spray-'+(k.indexOf('advten-grown-')===0?k.slice(13):k.slice(7)):k;};
  // first visit: bring over the game's settings, progress (pieces opened, records) and tips seen, so this is not a first run; never its run, log or tab lock
  try{if(S&&!S.getItem('advten-spray-imported')){for(var i=0;i<S.length;i++){var k0=S.key(i);if(k0&&k0.indexOf('advten-grown-')===0&&!/save|log|tab|droplab/.test(k0)){var t='advten-spray-'+k0.slice(13);if(S.getItem(t)===null)S.setItem(t,S.getItem(k0));}}S.setItem('advten-spray-imported','1');}}catch(e){}`);
rep("let t='Temperance Lanes Grown pins lab log (labs/archive/grown-pins/","let t='Temperance Lanes Spray Can Street log (labs/archive/spray-can-run/, the game drawn in Spray Can Street'+(/[?&]cam=game/.test(location.search)?', game camera':'')+'). Rules as Grown pins (labs/archive/grown-pins/, 10 December, night; docs/design/grown/");
rep('<canvas id="lane"','<canvas id="skin" aria-hidden="true"></canvas>\n  <canvas id="lane"');
rep('</head>',`<style id="spray-css">\n${css}</style>\n</head>`);
const end=h.lastIndexOf('</body>');
h=h.slice(0,end)+`<script id="spray-skin">\n${js}</script>\n`+h.slice(end);
fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,h);
console.log('wrote',path.relative(root,dst),(h.length/1024).toFixed(0)+' KB');
