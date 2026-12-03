// Combo search (2 December): every pair of the fifteen new pins (and each pin doubled) on the strike and harvest builds,
// against the same build with each pin alone, to find pairs that pay more together than apart.
// usage: node docs/design/pin-families/model/pairs.js <singles|pairs|list a+b,c+d> [part] [parts] > /tmp/k.json
//        QS='?pins=new' node tools/ideas-bot.js /tmp/k.json <games> 40 60
// The pair sits on two pins next to each other with no powers (harvest: rack 3 and 7; strike: 5 and 8), so Echo, Ringer and Tall see each other.
// Furnace plays with four powers sold; Pennant at level 3 (two bosses beaten, +2×); the scaling pins start over every 12 games, as in kits.js.
const P=t=>({t,pw:[]}),W=(t,...pw)=>({t,pw});
const B={strike:{pol:'strike',gear:{chain:1},rack:[W('plain','spark'),P('crown'),P('crown'),P('huddle'),W('plain','spark'),P('plain'),P('plain'),W('plain','bomb'),P('plain'),P('plain')]},
 harvest:{pol:'patient',gear:{hothouse:1},rack:[W('plain','head'),W('plain','quick'),W('plain','quick'),P('plain'),P('crowd'),W('plain','lantern'),P('plain'),P('plain'),P('plain'),P('plain')]}};
const AT={strike:[5,8],harvest:[3,7]};
const NEW=['mirror','twin','echo','encore','ringer','sleeper','runaway','tall','veteran','trophy','grudge','pennant','fuse','burner','furnace'];
const CYCLE="window._n=window._n||0;if(_n%12===0)run.rack.forEach(it=>it.xp=0);_n++;";
const setFor=ts=>CYCLE+(ts.includes('furnace')?'run.rack.forEach(it=>{if(it.t==="furnace")it.xp=4;});':'')+(ts.includes('pennant')?'run.game=6;':'')+"run.conds={};run.conds[run.game]=null;";
const cl=o=>JSON.parse(JSON.stringify(o));
const kit=(b,ts)=>{const k=cl(B[b]);ts.forEach((t,i)=>k.rack[AT[b][i]]=P(t));k.name=b+': '+(ts.join('+')||'base');k.set=setFor(ts);return k;};
const mode=process.argv[2]||'pairs',part=+(process.argv[3]||0),parts=+(process.argv[4]||1);let K=[];
for(const b of ['strike','harvest']){
  if(mode==='singles'){K.push(kit(b,[]));for(const t of NEW)K.push(kit(b,[t]));}
  else if(mode==='pairs'){for(let i=0;i<NEW.length;i++)for(let j=i;j<NEW.length;j++)K.push(kit(b,[NEW[i],NEW[j]]));}
  else if(mode==='list'){for(const s of process.argv[3].split(','))if(s.startsWith(b+':'))K.push(kit(b,s.slice(b.length+1).split('+').filter(Boolean)));}}
if(mode!=='list')K=K.filter((_,i)=>i%parts===part);
process.stdout.write(JSON.stringify(K));
