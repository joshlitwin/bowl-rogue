// Stage two: builds breed. A build is up to ten pins (alone or paired, levels 1 to 3) and up to four pieces of gear, inside a budget: a pin costs its price for
// each level, a pair both, gear its price. Each round every build plays the same fresh seeds; the best quarter stay and the rest are their children.
// usage: node tools/tournament/evolve.js name budget gameIndex islandSeed [rounds] [builds] > log (one JSON a line; the last is the island's best, replayed)
const [name,budget,gi,seed,GEN,POP]=[process.argv[2],+process.argv[3],+process.argv[4],+process.argv[5],+(process.argv[6]||12),+(process.argv[7]||28)];
let R=seed*7919+13;const rr=()=>{R=(R*16807)%2147483647;return(R-1)/2147483646;},pick=a=>a[Math.floor(rr()*a.length)];
require('./engine')({fast:true,nl:8}).then(({play,info,errs})=>{
  const BAN=(process.env.BAN||'').split(',');const P=Object.keys(info.pins).filter(k=>!BAN.includes(k)),G=Object.keys(info.gear).filter(k=>!['brake','wedges','jar','punch',...BAN].includes(k)),NG=gi>=12?4:3;
  const cost=b=>b.pins.reduce((a,[,t,l,t2,l2])=>a+info.pins[t].c*l+(t2?info.pins[t2].c*l2:0),0)+b.gear.reduce((a,k)=>a+info.gear[k].c,0);
  const fix=b=>{b.gear=[...new Set(b.gear)].slice(0,NG);if(b.gear.includes('livewood')&&b.gear.includes('deadwood'))b.gear.splice(b.gear.indexOf('deadwood'),1);const m={};for(const p of b.pins)m[p[0]]=p;b.pins=Object.values(m);
    while(cost(b)>budget){if(b.gear.length&&rr()<.25)b.gear.splice(Math.floor(rr()*b.gear.length),1);else{const i=Math.floor(rr()*b.pins.length),p=b.pins[i];if(!p){b.gear.pop();continue;}if(p[3]&&rr()<.5)b.pins[i]=p.slice(0,3);else if(p[2]>1)p[2]--;else b.pins.splice(i,1);}}return b;};
  const add=b=>{const free=[0,1,2,3,4,5,6,7,8,9].filter(i=>!b.pins.some(p=>p[0]===i)),x=rr();if(x<.2)b.gear.push(pick(G));else if(x<.55&&free.length)b.pins.push([pick(free),pick(P),1]);
    else if(x<.8&&b.pins.length){const p=pick(b.pins);if(p[2]<3)p[2]++;}else if(b.pins.length){const p=pick(b.pins),t=pick(P);if(t!==p[1]&&!p[3]){p[3]=t;p[4]=1;}else if(p[3]&&p[4]<3)p[4]++;}return b;};
  const fill=b=>{for(let i=0;i<40&&cost(b)<budget-3;i++){const c=JSON.parse(JSON.stringify(b));add(c);c.gear=[...new Set(c.gear)];if(cost(c)<=budget&&c.gear.length<=NG)b=c;}return fix(b);};
  const mut=b=>{b=JSON.parse(JSON.stringify(b));const n=1+Math.floor(rr()*3);for(let i=0;i<n;i++){const x=rr();if(x<.35&&b.pins.length)b.pins.splice(Math.floor(rr()*b.pins.length),1);else if(x<.45&&b.gear.length)b.gear.splice(Math.floor(rr()*b.gear.length),1);
    else if(x<.6&&b.pins.length>1){const p=pick(b.pins),q=pick(b.pins);[p[0],q[0]]=[q[0],p[0]];}else if(x<.7&&b.pins.length){const p=pick(b.pins);p[0]=Math.floor(rr()*10);}else add(b);}return fill(fix(b));};
  const cross=(a,b)=>fill(fix({pins:a.pins.filter(()=>rr()<.5).concat(b.pins.filter(()=>rr()<.5)).map(p=>p.slice()),gear:a.gear.concat(b.gear).filter(()=>rr()<.6)}));
  let pop=Array.from({length:POP},()=>fill({pins:[],gear:[]}));const hist=new Map();
  for(let g=0;g<GEN;g++){const S=[0,1,2].map(i=>5000+seed*100000+g*977+i*7919);
    for(const b of pop){const k=JSON.stringify(b),h=hist.get(k)||{n:0,s:0};for(const s of S){h.s+=play(b,s,gi).t;h.n++;}hist.set(k,h);b.f=0;Object.defineProperty(b,'f',{value:h.s/h.n,enumerable:false,configurable:true});}
    pop.sort((a,b)=>b.f-a.f);console.log(JSON.stringify({name,seed,round:g+1,best:Math.round(pop[0].f),median:Math.round(pop[POP>>1].f)}));
    const keep=pop.slice(0,Math.ceil(POP/4)).map(b=>JSON.parse(JSON.stringify(b)));if(g<GEN-1)pop=keep.concat(Array.from({length:POP-keep.length},()=>rr()<.35?cross(pick(keep),pick(keep)):mut(pick(keep))));}
  pop.slice(0,3).forEach((b,i)=>{b=JSON.parse(JSON.stringify(b));const r=[];for(let s=0;s<12;s++)r.push(play(b,900001+s*7919,gi));
    console.log(JSON.stringify({name,seed,champion:i+1,build:b,cost:cost(b),target:info.targets[gi],mean:Math.round(r.reduce((a,x)=>a+x.t,0)/r.length),pts:r.map(x=>x.t),best:Math.max(...r.map(x=>x.best))}));});
  if(errs.length)console.error(errs[0]);process.exit(0);});
