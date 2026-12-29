// Writes labs/red-line-rules/index.html from template.html, the rulings and the game's own numbers, cards and pictures. usage: node tools/red-line-rules/build.js
const fs=require('fs'),path=require('path'),E=require('./engine.js'),{linesFor}=require('./rulings.js'),R=path.join(__dirname,'../..');
const data=m=>{const D={items:{},sets:{}},bad=[];for(const[k,t]of Object.entries(m.items))D.items[k]={n:t.name.replace(/ pin$/,''),g:t.kind,img:t.img};
  for(const[s,rows]of Object.entries(m.res)){const S=s.split('+'),l=linesFor(S,rows,m.extra);bad.push(...l.bad);D.sets[S.slice().sort().join('+')]={r:rows.map(r=>[r.x,r.cost,r.back,r.fed,r.waits?1:0,r.plain?1:0,r.gone]),l:l.lines};}return{D,bad};};
module.exports={data};
if(require.main===module)(async()=>{const{D,bad}=data(await E.ask('main',true));if(bad.length){console.log('Rulings the game disagrees with:\n'+bad.join('\n'));process.exit(1);}
  const dir=path.join(R,'labs/red-line-rules');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),fs.readFileSync(path.join(__dirname,'template.html'),'utf8').replace('/*DATA*/',()=>JSON.stringify(D).replace(/</g,'\\u003c')));
  console.log('wrote labs/red-line-rules/index.html, '+Object.keys(D.sets).length+' combinations');})().catch(e=>{console.error(e);process.exit(1);});
