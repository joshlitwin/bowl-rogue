// Pin families model: the Pieces Lab's three builds (docs/design/pieces-lab/model/kits-round2.js), each played with and without one new pin.
// round 1: every pitch as written. Round 2 (ROUND=2): the scaling pins retuned after round 1, and a Mirror plan. Round 3 (ROUND=3): lower caps.
// usage: [ROUND=2] node docs/design/pin-families/model/kits.js [filter] > /tmp/k.json; node tools/ideas-bot.js /tmp/k.json 36 40 60
const P=t=>({t,pw:[]}),W=(t,...pw)=>({t,pw});
const B={strike:{pol:'strike',gear:{chain:1},rack:[W('plain','spark'),P('crown'),P('crown'),P('huddle'),W('plain','spark'),P('plain'),P('plain'),W('plain','bomb'),P('plain'),P('plain')]},
 harvest:{pol:'patient',gear:{hothouse:1},rack:[W('plain','head'),W('plain','quick'),W('plain','quick'),P('plain'),P('crowd'),W('plain','lantern'),P('plain'),P('plain'),P('plain'),P('plain')]},
 hold:{pol:'hold',gear:{hothouse:1},rack:[W('plain','head'),P('plain'),P('plain'),P('plain'),P('crowd'),P('plain'),W('anchor','rent'),W('anchor','rent','lantern'),W('anchor','quick'),P('anchor')]}};
const SPOT={strike:5,harvest:6,hold:5};
// scaling pins grow over a run: every 12 games their count starts again at 0, so the mean is over a run's worth of games
const CYCLE="window._n=window._n||0;if(_n%12===0)run.rack.forEach(it=>it.xp=0);_n++;";
const cl=o=>JSON.parse(JSON.stringify(o)),K=[];const f=process.argv[2]||'';
const add=(b,name,fn,set)=>{const k=cl(B[b]);k.name=(b+': '+name).slice(0,34);fn(k);k.set=CYCLE+(set||'')+"run.conds={};run.conds[run.game]=null;";if(!f||k.name.includes(f)||name==='base')K.push(k);};
for(const b of ['strike','harvest','hold'])add(b,'base',()=>{});
if(process.env.ROUND==='3'){   // round 3: the flat-value pins at lower caps (the page's TUNE defaults since round 3), against a Head start ×3 pin; Pennant at +2×
  add('strike','head start x3 (compare)',k=>k.rack[SPOT.strike]=W('plain','head','head','head'));
  for(const t of ['veteran','trophy','grudge'])add('strike',t+' (cap 6/6/8)',k=>k.rack[SPOT.strike]=P(t));
  add('strike','furnace 4 sold (cap 6)',k=>k.rack[SPOT.strike]=P('furnace'),'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=4;});');
  for(const b of ['harvest','hold']){add(b,'veteran (cap 6)',k=>k.rack[SPOT[b]]=P('veteran'));add(b,'pennant +2x, level 2',k=>k.rack[SPOT[b]]=P('pennant'),'run.game=3;');}
}else if(process.env.ROUND==='2'){
  for(const t of ['veteran','trophy','grudge'])for(const b of ['strike','harvest','hold'])add(b,t+' (retuned)',k=>k.rack[SPOT[b]]=P(t));
  for(const b of ['strike','harvest','hold']){
    add(b,'pennant once, level 2',k=>k.rack[SPOT[b]]=P('pennant'),'run.game=3;');
    add(b,'pennant once, level 4',k=>k.rack[SPOT[b]]=P('pennant'),'run.game=9;');
    add(b,'furnace 4 sold (cap 8)',k=>k.rack[SPOT[b]]=P('furnace'),'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=4;});');}
  add('harvest','1 pin quick quick lantern',k=>k.rack[0]=W('plain','quick','quick','lantern'));
  add('harvest','same + 2 mirrors',k=>{k.rack[0]=W('plain','quick','quick','lantern');k.rack[6]=P('mirror');k.rack[8]=P('mirror');});
  add('strike','1 pin spark spark',k=>k.rack[0]=W('plain','spark','spark'));
  add('strike','same + 2 mirrors',k=>{k.rack[0]=W('plain','spark','spark');k.rack[5]=P('mirror');k.rack[8]=P('mirror');});
}else{
const one=['mirror','twin','echo','encore','ringer','sleeper','runaway','tall','veteran','trophy','grudge','fuse','burner'];
for(const t of one)for(const b of ['strike','harvest','hold'])add(b,t,k=>k.rack[SPOT[b]]=P(t));
for(const b of ['strike','harvest','hold']){
  add(b,'mirror x2',k=>{k.rack[SPOT[b]]=P('mirror');k.rack[8]=P('mirror');});
  add(b,'pennant, level 2',k=>k.rack[SPOT[b]]=P('pennant'),'run.game=3;');
  add(b,'pennant, level 4',k=>k.rack[SPOT[b]]=P('pennant'),'run.game=9;');
  add(b,'furnace, 4 sold',k=>k.rack[SPOT[b]]=P('furnace'),'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=4;});');
  add(b,'furnace, 8 sold',k=>k.rack[SPOT[b]]=P('furnace'),'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=8;});');}
add('harvest','echo + huddle',k=>{k.rack[SPOT.harvest]=P('echo');k.rack[7]=P('huddle');});
add('hold','ringer by anchors',k=>{k.rack[5]=P('ringer');});
add('harvest','tall + slow',k=>{k.rack[6]=P('tall');k.rack[3]=W('plain','slow','quick');});
add('harvest','runaway + quick',k=>{k.rack[6]=W('runaway','quick');});
add('harvest','fuse + runner',k=>{k.rack[6]=P('fuse');k.rack[7]=P('runner');});
}
process.stdout.write(JSON.stringify(K));
