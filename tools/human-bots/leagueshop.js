// What people did in the league's shops, worked out from the racks they posted: which of the night's three shops each pin came from (its shelves, its price and the money they had), then every
// choice there was at each buy, as shoplog.js does for the main game.
// usage: PAGE=that night's release QS='&tonight=1' node tools/human-bots/leagueshop.js human.json NIGHT OUT.json
const {load}=require('./player.js'),fs=require('fs');const [,,HF,night,OUT]=process.argv;
load({}).then(P=>{const ev=P.ev;ev(`window.NIGHT='${night}';tnNight=()=>NIGHT;if(typeof replBack==='undefined')window.replBack=()=>0;__reseed(1);newRun()`);
 const shelf=v=>ev(`run.opening=${v?0:1};run.game=${v<2?0:1};run.stock=null;rollOffers()`),SH=[0,1,2].map(v=>{shelf(v);return JSON.parse(ev('JSON.stringify(run.pinOffers.map(o=>[o.t,o.cost]))'));}),T=JSON.parse(ev('JSON.stringify([0,1].map(i=>{run.game=i;startGame();return run.target}))'));
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,out=[],bad=[];
 for(const h of JSON.parse(fs.readFileSync(HF)).filter(h=>h.night===night&&h.r&&h.r.length&&h.s.length===3)){
  const need=[];h.r.forEach((q,i)=>{if(!q)return;for(let j=0;j<q.length;j+=2)for(let k=0;k<q[j+1];k++)need.push({i,t:q[j],half:j/2,k});});
  const pay=[0,1].map(i=>8+(h.s[i]>=T[i]?4:0)),price=(v,t)=>(SH[v].find(x=>x[0]===t)||[])[1];
  // the earliest shops that fit the money; a pair's first pin comes no later than its second, and a shelf holds one of each
  let best=null,bs=1e9;const put=need.map(()=>-1),used=[new Set(),new Set(),new Set()],spent=[0,0,0];const B=h.b;let steps=0;
  const go=(n,sc)=>{if(sc>=bs||steps++>4e5)return;if(n===need.length){bs=sc;best=put.slice();return;}const c=need[n];for(let v=0;v<3;v++){const p=price(v,c.t);if(p===undefined||used[v].has(c.t)||B&&!B[v].includes(c.t))continue;
    if(need.some((d,m)=>m<n&&d.i===c.i&&(d.half===c.half&&put[m]>=v||d.half<c.half&&d.k===0&&put[m]>v)))continue;spent[v]+=p;if(spent[0]<=40&&spent[0]+spent[1]<=40+pay[0]&&spent[0]+spent[1]+spent[2]<=40+pay[0]+pay[1]){used[v].add(c.t);put[n]=v;go(n+1,sc+v);used[v].delete(c.t);put[n]=-1;}spent[v]-=p;}};
  go(0,0);if(!best){bad.push(h.name);continue;}
  for(let rep=0;rep<3;rep++){ev("run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'))");let cash=40;const D=[];
   for(let v=0;v<3;v++){shelf(v);if(v)cash+=pay[v-1];ev(`run.cash=${cash};window.SHB=0;run.rerolls=0`);
    const L=need.map((c,n)=>({...c,v:best[n],o:rnd()+(c.half?1:0)*.5})).filter(c=>c.v===v);for(const c of L)if(c.half){const f=L.find(d=>d.i===c.i&&d.half===0&&d.k===0);if(f&&f.o>c.o)c.o=f.o+.001;}L.sort((a,b)=>a.o-b.o);
    for(const c of L){const r=JSON.parse(ev(`(()=>{const it=run.rack[${c.i}],oi=run.pinOffers.findIndex(o=>o.t==='${c.t}'),k=!rulesOf(it).length?0:hasR(it,'${c.t}')?1:2,A=shopActs(),ch=A.findIndex(a=>a.k===k&&a.oi===oi&&(k===0||a.i===${c.i}));const o=ch<0?null:{ch,A:A.map(a=>({k:a.k,t:a.t,p:a.p,v:shopVec(a)}))};const e=shopPlacePin(oi,${c.i});SHB++;return JSON.stringify({o,e})})()`));if(r.e)bad.push(h.name+' '+r.e);if(r.o)D.push(r.o);}
    const q=JSON.parse(ev(`(()=>{const A=shopActs();return JSON.stringify({ch:A.findIndex(a=>a.k===6),A:A.map(a=>({k:a.k,t:a.t,p:a.p,v:shopVec(a)}))})})()`));D.push(q);cash=ev('run.cash');}
   out.push({night,name:h.name,run:night,D,left:cash});}}
 fs.writeFileSync(OUT,JSON.stringify(out));console.log(night,'racks',out.length/3,'choices',out.reduce((a,v)=>a+v.D.length,0)/3|0,'couldn’t place',bad.join(', ')||'none','| money left',out.filter((_,i)=>i%3===0).map(v=>v.left).join(' '));process.exit(0);}).catch(e=>{console.log(e.stack);process.exit(1)});
