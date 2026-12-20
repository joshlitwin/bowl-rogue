var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/picture-subjects/index.html: what each picture should show, for gear (15), boss crests (16) and pins (49, at card and
// shop size), before any PixelLab run (Josh, 13 December, 13:11). One piece a screen: its rule, today's art, the proposed picture,
// Right or Change, Log with Copy. Proposals live in subjects.json; boss crests come from export.js (bosses.json).
// usage: node tools/picture-subjects/build.js
const fs=require('fs'),path=require('path');
const here=__dirname,root=path.join(here,'..','..'),gd=path.join(root,'assets/pixellab/gear');
const S=JSON.parse(fs.readFileSync(path.join(here,'subjects.json'),'utf8'));
const png=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const meta=JSON.parse(fs.readFileSync(path.join(gd,'current/gear.json'),'utf8'));
// Josh's PixelLab gear picks (13 December, 09:25; docs/decisions/look-and-art.md): b is the chunky take, a the plain one
const PICK={overtime:['b','Yes'],stand:['b','Yes'],hothouse:['b','Yes'],rebound:['b','Yes'],rush:['b','Yes'],jar:['b','Yes'],seedb:['b','Yes'],
  brake:['a','Yes'],headline:['b','Maybe'],night:['b','Maybe'],livewood:['b','Maybe'],punch:['b','Maybe'],deadwood:['a','Maybe']};
const gear=S.gear.map(([k,pic,why])=>{const m=meta[k],f=path.join(gd,'current',k+'-fine26.png');
  const o={k,name:m.name,rule:m.text,pic,why,today:png(fs.existsSync(f)?f:path.join(gd,'current',k+'-bold13.png'))};
  if(PICK[k]){o.pl=png(path.join(gd,`${k}-${PICK[k][0]}.png`));o.plv=PICK[k][1];}return o;});
const B=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(here,'bosses.json'),'utf8')).map(b=>[b.k,b]));
const bosses=S.bosses.map(([k,pic,why])=>{const b=B[k];if(!b)throw new Error('no boss '+k);
  return {k,name:b.name,rule:b.rule+(b.hard?` <i>Hard on ${b.hard}.</i>`:''),pic,why,today:b.crest};});
const P=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root,'tools/pin-looks/pins.json'),'utf8')).map(p=>[p.id,p]));
const t=fs.readFileSync(path.join(root,'tools/pin-looks/dirs/today.js'),'utf8'),i=t.indexOf('var D=')+6,D=JSON.parse(t.slice(i,t.indexOf('\n',i)).replace(/;$/,''));
const FIX={fading:'Growth 4, up to 32. After 6 falls it’s a plain pin.',rent:'Left standing while others fall: half its value in points, at least +5. Crosses the red line free.'};
const pins=S.pins.map(([k,pic,why])=>{const p=P[k];if(!p)throw new Error('no pin '+k);const e=D.big[k];
  return {k,name:p.name,rule:FIX[k]||p.rule,pic,why,spr:e?{w:e.w,h:e.h,p:e.p,s:e.s}:null};});
const html=fs.readFileSync(path.join(here,'page.html'),'utf8').replace('/*DATA*/',`const DATA=${JSON.stringify({gear,bosses,pins})};`);
const out=path.join(root,'labs/picture-subjects');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'index.html'),html);
console.log('wrote labs/archive/picture-subjects/index.html',(html.length/1024).toFixed(0)+' KB:',gear.length,'gear,',bosses.length,'bosses,',pins.length,'pins');
