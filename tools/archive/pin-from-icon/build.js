var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-from-icon/index.html: the game today (labs/archive/grown-pins/) with every pin type drawn from its PixelLab icon (design.js: the icon's
// colours as the material ramp, a texture for what it is made of), pairs split left and right (Josh, 13 December), the icon on the tap card, and
// an All pins sheet in the menu (lane sprite, shop sprite, icon; Yes or No per pin; log with Copy). Own keys: advten-icon-….
// The icons are the ones Josh picked (docs/decisions/look-and-art.md, 13 December): assets/pixellab/pins, redo and redo2 (see ICONSRC below).
// usage: node tools/pin-from-icon/build.js
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..','..');
const D=require('./design.js'),NEWTX=D.NEWTX;
const A='glass twin echo landslide legacy openf rake head bomb'.split(' '),B='encore ringer runaway channel dwood shield toll'.split(' '),R2={pennant:'pennant-3',doubles:'doubles-3',respot:'respot-4'};
const ICONSRC=k=>A.includes(k)?`assets/pixellab/redo/pins/reduced/${k}-a.png`:B.includes(k)?`assets/pixellab/redo/pins/reduced/${k}-b.png`:R2[k]?`assets/pixellab/redo2/reduced/${R2[k]}.png`:`assets/pixellab/pins/reduced/${k}.png`;
const ICONS={};for(const k of Object.keys(D).filter(k=>k!=='NEWTX')){const f=path.join(root,ICONSRC(k));if(!fs.existsSync(f))throw new Error('no icon '+f);ICONS[k]='data:image/png;base64,'+fs.readFileSync(f).toString('base64');}
// SRC, OUT, KEYS, TITLE: build from another page or to another place (tools/preview/build.js uses them)
const SRC=process.env.SRC||path.join(root,'labs/archive/grown-pins/index.html'),OUT=process.env.OUT||path.join(root,'labs/archive/pin-from-icon/index.html');
let s=fs.readFileSync(SRC,'utf8');
const rep=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error(`expected ${n} of ${a.slice(0,60)}, found ${c}`);s=s.split(a).join(b);};
s=s.split('advten-grown-').join(process.env.KEYS||'advten-icon-');
s=s.replace(/<title>[^<]*<\/title>/,'<title>'+(process.env.TITLE||'Pins from their icons: Temperance Lanes')+'</title>');
// 1 the materials
const mats={};for(const [k,v] of Object.entries(D))if(k!=='NEWTX'){const o={n:v.n,why:'its PixelLab icon',r:{w:v.r[0],l:v.r[1],m:v.r[2],d:v.r[3]},tx:v.tx};for(const x of ['fl','fd','dc','rc'])if(v[x]!==undefined)o[x]=v[x];mats[k]=o;}
const i=s.indexOf('const POWN=');const j=s.indexOf('};',i)+2;
s=s.slice(0,j)+`\n// pin-from-icon lab: every type's material from its icon (tools/pin-from-icon/design.js)\nconst ICONMAT=${JSON.stringify(mats)};for(const k in ICONMAT){PMAT['ic_'+k]=ICONMAT[k];POWN[k]='ic_'+k;}\n`+s.slice(j);
// 2 the new textures
rep("function ptex(mat,c,x,y,p){const M=PMAT[mat],R=M.r,h=phash(x,y);\n  switch(M.tx){","function ptex(mat,c,x,y,p){const M=PMAT[mat],R=M.r,h=phash(x,y);\n  switch(M.tx){"+NEWTX);
// 3 pairs split left and right (Josh, 13 December): the head rule on the left
// and a dark seam down the middle of every pair (quiz, 13 December: a left/right pair looked like a single two-tone pin)
// each half of a pair is the whole pin's pattern squeezed into half the width, so a mark that sits off-centre (Lucky's green, Shield's cross,
// Bomb's glint) shows on its half too (quiz round 2, 13 December)
rep('col=ptex(mat2&&half2((y+.5)/rows.length)?mat2:mat,ch,x,y,x1>x0?(x-x0)/(x1-x0):.5);','{const pp=x1>x0?(x-x0)/(x1-x0):.5,rt=pp>=.5,sp=rt?(pp-.5)*2:pp*2;col=mat2&&y>1&&Math.abs(pp-.5)<.09?PAIRSEAM:mat2?ptex(rt?mat2:mat,ch,Math.round(x0+sp*(x1-x0)),y,sp):ptex(mat,ch,x,y,pp);}');
rep("col=ptex(mat2&&half2(tc)?mat2:mat,I>.6?'w':I>.38?'l':I>.15?'m':'d',Math.floor((x+.5-cx)/(H/16)+4.5),Math.floor((y+.5-pad)/(H/16)+1),(u+1)/2);","{const dx=(x+.5-cx)/(H/16),uh=u>0?u*2-1:u*2+1,sq=mat2&&Math.abs(u)>1e-3;col=mat2&&Math.abs(u)<.08&&tc>.1?PAIRSEAM:ptex(mat2&&u>0?mat2:mat,I>.6?'w':I>.38?'l':I>.15?'m':'d',Math.floor((sq?uh*dx/u:dx)+4.5),Math.floor((y+.5-pad)/(H/16)+1),sq?(uh+1)/2:(u+1)/2);}");
// 4 the icon on the tap card
rep('return `${pinPic(it,H)}<div>','return `${pinPic(it,H)}${iconPic(it)}<div>',2);
const css=fs.readFileSync(path.join(__dirname,'lab.css'),'utf8'),js=fs.readFileSync(path.join(__dirname,'lab.js'),'utf8').replace('/*ICONS*/',JSON.stringify(ICONS));
s=s.replace('</style>',css+'\n</style>');
const k=s.indexOf('<script>');s=s.slice(0,k)+'<script>\n'+js+'\n</script>\n'+s.slice(k);   // iconPic and ICONS exist before the game's script runs
fs.mkdirSync(path.dirname(OUT),{recursive:true});fs.writeFileSync(OUT,s);
console.log('wrote '+path.relative(root,OUT),(s.length/1024).toFixed(0)+' KB,',Object.keys(ICONS).length,'icons');
