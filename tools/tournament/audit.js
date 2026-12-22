// Stage one: what each piece adds by itself. Each pin (L1 on a plain rack; L2 on a mixed rack) and each piece of gear, on the same seeds as the rack without it.
// usage: node tools/tournament/audit.js part of [seeds] > rows (one JSON a line)
const [part,of,N]=[+process.argv[2],+process.argv[3],+(process.argv[4]||10)];
require('./engine')({fast:true,nl:8}).then(({play,info,errs})=>{
  const BASES={plain:{gi:6,pins:[],lv:1},mixed:{gi:12,pins:[[4,'quick',2],[7,'lantern',1],[0,'target',1],[3,'sleeper',1]],lv:2}},SPOT=[5,6,8,1];
  const SKIP=['brake','wedges','jar','punch'];const jobs=[['base']];
  for(const k in info.pins)jobs.push(['pin',k]);for(const k in info.gear)if(!SKIP.includes(k))jobs.push(['gear',k]);
  jobs.forEach(([kind,k],i)=>{if(i%of!==part)return;for(const bn in BASES){const B=BASES[bn],pts=[],best=[];
    for(let s=0;s<N;s++){const b={pins:B.pins.slice(),gear:[]};if(kind==='pin')b.pins.push([SPOT[s%SPOT.length],k,B.lv]);if(kind==='gear')b.gear.push(k);
      const r=play(b,1000+s*7919,B.gi);pts.push(r.t);best.push(r.best);}
    console.log(JSON.stringify({kind,k:k||'',base:bn,pts,best}));}});
  if(errs.length)console.error(errs[0]);process.exit(0);});
