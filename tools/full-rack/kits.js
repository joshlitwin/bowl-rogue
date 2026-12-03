// Full-rack model (3 December): late-run racks with all ten spots special, and what one more buy does to them.
// Copies level up is modelled where a level is only a bigger number the page already has a knob for (Trophy, Veteran caps in TUNE; Glass's cap in PT).
// The other choices are what a full rack can do today: swap the weakest pin for a new type, or put the money into a power.
// usage: node tools/full-rack/kits.js [strike|harvest] > /tmp/fr.json; QS='?pins=new' node tools/ideas-bot.js /tmp/fr.json 36 40 60
const P=t=>({t,pw:[]}),W=(t,...pw)=>({t,pw});
// scaling pins grow over a run: every 12 games their count starts again (as in docs/design/pin-families/model/kits.js); knobs reset before every game
const RESET="window._n=window._n||0;if(_n%12===0)run.rack.forEach(it=>it.xp=0);_n++;PT.glass.cap=81;PT.glass.gx=3;PT.runner.gx=4;PT.anchor.cap=32;run.conds={};run.conds[run.game]=null;";
const B={
 strike:{pol:'strike',gear:{chain:1},rack:[W('crown','spark'),P('crown'),P('huddle'),P('trophy'),W('burner','spark'),P('veteran'),P('encore'),W('echo','bomb'),P('twin'),P('ringer')]},
 harvest:{pol:'patient',gear:{hothouse:1},rack:[W('veteran','head'),W('runner','quick'),W('glass','quick'),P('anchor'),P('crowd'),W('huddle','lantern'),P('twin'),P('encore'),P('ringer'),P('burner')]}};
const cl=o=>JSON.parse(JSON.stringify(o)),K=[],f=process.argv[2]||'';
const add=(b,name,fn,set)=>{if(f&&b!==f)return;const k=cl(B[b]);k.name=(b+': '+name).slice(0,34);if(fn)fn(k);k.set=RESET+(set||'');K.push(k);};
const RINGER=9,R2=8;
// strike rack
add('strike','full rack (base)');
add('strike','Trophy level 2 (cap 10)',null,'TUNE.trophyCap=10;');
add('strike','Trophy level 3 (cap 14)',null,'TUNE.trophyCap=14;');
add('strike','Veteran level 2 (cap 10)',null,'TUNE.vetCap=10;');
add('strike','Veteran level 3 (cap 14)',null,'TUNE.vetCap=14;');
add('strike','swap Ringer for Grudge',k=>k.rack[RINGER]=P('grudge'));
add('strike','swap Ringer for Furnace (4 sold)',k=>k.rack[RINGER]=P('furnace'),'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=4;});');
add('strike','Head start on Trophy (a power)',k=>k.rack[3].pw.push('head'));
add('strike','Ringer to plain (retired)',k=>k.rack[RINGER]=P('plain'));
// harvest rack
add('harvest','full rack (base)');
add('harvest','Veteran level 2 (cap 10)',null,'TUNE.vetCap=10;');
add('harvest','Veteran level 3 (cap 14)',null,'TUNE.vetCap=14;');
add('harvest','Glass level 2 (cap 243)',null,'PT.glass.cap=243;');
add('harvest','swap Ringer for Echo',k=>k.rack[R2]=P('echo'));
add('harvest','swap Ringer for Trophy',k=>k.rack[R2]=P('trophy'));
add('harvest','Quick growth on Anchor (a power)',k=>k.rack[3].pw.push('quick'));
add('harvest','Ringer to plain (retired)',k=>k.rack[R2]=P('plain'));
// round 2 (ROUND=2): smaller level steps for the flat-value pins on strike; for the growers on harvest, a level that changes growth rather than the cap
if(process.env.ROUND==='2'){K.length=0;
  add('strike','full rack (base)');
  add('strike','Veteran level 2 (cap 8)',null,'TUNE.vetCap=8;');
  add('strike','Trophy level 2 (cap 8)',null,'TUNE.trophyCap=8;');
  add('strike','Veteran level 3 (cap 10)',null,'TUNE.vetCap=10;');
  add('harvest','full rack (base)');
  add('harvest','Runner level 2 (grows x5)',null,'PT.runner.gx=5;');
  add('harvest','Glass level 2 (grows x4)',null,'PT.glass.gx=4;');
  add('harvest','Anchor level 2 (cap 64)',null,'PT.anchor.cap=64;');}
process.stdout.write(JSON.stringify(K));
