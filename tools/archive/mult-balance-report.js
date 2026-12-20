// Mult balance (5 December): reads the runs of tools/mult-balance-bot.js (one jsonl per job, named <variant>.<plan>.<seed>.jsonl) and prints the tables.
// Two kinds of table:
//  play:    each variant played (its own runs): win rate, game reached, best ball, Mult per ball, runaway counts, late margin.
//  rescore: the balls of the no-stop runs scored again under every rule (the same throws, so the only difference is the rule; games still end where the no-stop run ended).
// usage: node tools/mult-balance-report.js <dir> [play|rescore|culprits|paired|all]   env SEEDMAX=20 (common seeds), BOOT=1 (resampled interval for the best ball's p95), FROM (rescore source), CV (culprit variants), PA (paired against)
const fs=require('fs'),path=require('path');
const SEEDMAX=+(process.env.SEEDMAX||0);   // SEEDMAX=20: only seeds 1-20, the seeds every variant played
const DIR=process.argv[2]||'/tmp/mb/out/play',WHAT=process.argv[3]||'all';
const runs=[],seen=new Set();for(const f of fs.readdirSync(DIR).filter(f=>f.endsWith('.jsonl'))){const v=f.split('.')[0];for(const l of fs.readFileSync(path.join(DIR,f),'utf8').split('\n'))if(l.trim()){const r=JSON.parse(l);r.v=v;if(SEEDMAX&&r.seed>SEEDMAX)continue;const k=v+'|'+r.plan+'|'+r.seed;if(seen.has(k))continue;seen.add(k);runs.push(r);}}   // a run is a variant, plan and seed (the same seed plays the same run)
const PLANS=['strike','ripen','harvest','wall','twice','pennant','loop','combo','mixed','weak'];
const ALLP=process.env.ALLP?process.env.ALLP.split(','):PLANS;   // the plans the ALL row adds up (ALLP=loop,pennant,... to compare variants on the same plans)
const inAll=(r,p)=>p==='ALL'?ALLP.includes(r.plan):r.plan===p;
const q=(a,p)=>{if(!a.length)return NaN;const s=a.slice().sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*(s.length-1)+1e-9))];};
const med=a=>q(a,.5),mean=a=>a.reduce((x,y)=>x+y,0)/(a.length||1);
const wilson=(k,n)=>{if(!n)return[0,0];const z=1.96,p=k/n,d=1+z*z/n,c=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return[Math.max(0,c-h),Math.min(1,c+h)];};
const pc=x=>isNaN(x)?'-':Math.round(100*x)+'%';
// remaining targets combined at a ball: what is left of this game plus every later game
const remain=(r,b)=>b.t+r.targets.slice(b.g+1).reduce((x,y)=>x+y,0);
// a ball worth this game's whole target and every later game's (outside the last game: the run's remaining targets combined)
const remainHit=(r,scorer)=>r.balls.some(b=>b.g<r.len-1&&scorer(b).s>=remain(r,b))?1:0;
// rules, as in tools/mult-balance-variants.js (q: S strikes and strike gear, C Crown, G gear under the stop, P pins and powers)
const STRIKES=new Set(['Strike','Harvest bell','Lane bell','Strike night','First ball','Strike chain','Close strike']),GEARS=new Set(['Row sweep','Called shot','Held ball','Seven-ten','Gap pair','Down the board','Picket fence']);
const penX=(b,cap)=>b.src&&b.src.Pennant?Math.max(0,Math.floor(b.g/3)-cap):0;
const RULES={
  base:b=>Math.max(1+b.S+b.C,Math.min(6,1+b.S+b.C+b.G+b.P)),
  nostop:b=>1+b.S+b.C+b.G+b.P,
  halves:b=>1+b.S+b.G+.5*(b.P+b.C),
  start12:b=>1.2+b.S+b.C+b.G+b.P,
  soft4:b=>{const r=1+b.S+b.C+b.G+b.P;return r<=4?r:4+(r-4)/2;},
  soft6:b=>{const r=1+b.S+b.C+b.G+b.P;return r<=6?r:6+(r-6)/2;},
  expo:b=>1+4*(1-Math.exp(-(b.S+b.C+b.G+b.P)/4)),
  pen3:b=>1+b.S+b.C+b.G+b.P-penX(b,3),
  pen2:b=>1+b.S+b.C+b.G+b.P-penX(b,2),
  pieces3:b=>1+b.S+b.C+b.G+Math.min(3,b.P),
  pieces4:b=>1+b.S+b.C+b.G+Math.min(4,b.P),
  each3:b=>{let x=0;for(const [k,a] of Object.entries(b.src||{}))if(!STRIKES.has(k)&&!GEARS.has(k)&&k!=='Crown')x+=a-Math.min(3,a);return 1+b.S+b.C+b.G+b.P-x;},   // no pin or power adds more than +3 (Pennant, Trophy, Sleeper, Bumper L3)
  stop8:b=>Math.max(1+b.S+b.C,Math.min(8,1+b.S+b.C+b.G+b.P)),
};
function post(b,m){const n=(b.post||[]).join('|');if(/Late harvest/.test(n))m*=2;if(b.boss==='Flat rate'&&m>1)m=1+(m-1)/2;if(/Under /.test(n)||b.p===0&&b.boss==='Pin quota')m=1;if(b.boss==='Low ceiling'&&m>3)m=3;return m;}
const scoreAs=(b,rule)=>{const m=post(b,RULES[rule](b));return{m,s:Math.round(b.p*m)+(b.fl||0)};};
// one table row from a set of runs and a scorer
function stats(R,scorer){const rows={runs:R.length,won:R.filter(r=>r.won).length,reached:mean(R.map(r=>r.reached))};
  const best=[],mults=[],late=[];let b10=0,nb=0,rA=0,rB=0,r10=0,oneBall=0;const rC=[];
  for(const r of R){let bb=0,a=0,bR=0,t10=0,ob=0;for(const b of r.balls){const {m,s}=scorer(b);if(b.p>0){mults.push(m);nb++;}bb=Math.max(bb,s);if(m>=12)a=1;if(b.g>=r.len-6&&s>=b.t)bR=1;if(b.g>=r.len-6&&s>=2*b.t)ob=1;if(s>=10*b.t){t10=1;b10++;}}
    best.push(bb);rA+=a;rB+=bR;r10+=t10;oneBall+=ob;rC.push(remainHit(r,scorer));
    for(const [gi,t,tg] of r.games)if(gi>=r.len-6&&t>=tg)late.push(t/tg);}
  // noise: resample the runs (500 times) for the best ball's p95 and the share of runs with a Mult 12 ball
  let bLo=NaN,bHi=NaN;if(process.env.BOOT){let S0=12345;const rr=()=>{S0=(S0*16807)%2147483647;return S0/2147483647;};const bs=[];for(let k=0;k<500;k++){const a=[];for(let i=0;i<best.length;i++)a.push(best[Math.floor(rr()*best.length)]);bs.push(q(a,.95));}bLo=q(bs,.025);bHi=q(bs,.975);}
  Object.assign(rows,{bLo,bHi,bestMed:med(best),best95:q(best,.95),m50:med(mults),m90:q(mults,.9),m99:q(mults,.99),mmax:Math.max(...mults),runA:rA/R.length,runB:rB/R.length,run10:r10/R.length,
    b10:b10/Math.max(1,nb),late:med(late),late90:q(late,.9),run2x:oneBall/R.length,runR:mean(rC),balls:nb});return rows;}
const fmtM=x=>isNaN(x)?'-':(Math.round(x*10)/10).toString();
function row(v,p,s,play){const ci=wilson(s.won,s.runs);
  return `| ${v} | ${p} | ${s.runs} | ${play?`${pc(s.won/s.runs)} (${pc(ci[0])}–${pc(ci[1])}) | ${s.reached.toFixed(1)} | `:''}${Math.round(s.bestMed)} / ${Math.round(s.best95)}${isNaN(s.bLo)?'':` (${Math.round(s.bLo)}–${Math.round(s.bHi)})`} | ${fmtM(s.m50)} / ${fmtM(s.m90)} / ${fmtM(s.m99)} / ${fmtM(s.mmax)} | ${pc(s.runA)} | ${pc(s.runB)} | ${pc(s.run2x)} | ${pc(s.runR)} | ${pc(s.run10)} | ${isNaN(s.late)?'-':s.late.toFixed(2)+' / '+s.late90.toFixed(2)} |`;}
const VS=[...new Set(runs.map(r=>r.v))];
if(WHAT==='play'||WHAT==='all'){
  console.log('\n### Played (each variant its own runs)\n');
  console.log('| variant | plan | runs | won (95% CI) | game reached | best ball med / p95 | Mult per ball p50 / p90 / p99 / max | runs with Mult ≥ 12 | late game (last 6) won by one ball | late ball ≥ 2× target | ≥ all remaining targets | ≥ 10× target | late margin med / p90 |');
  console.log('|'+'---|'.repeat(13));
  for(const p of PLANS.concat(['ALL']))for(const v of VS){const R=runs.filter(r=>r.v===v&&inAll(r,p));if(!R.length)continue;console.log(row(v,p,stats(R,b=>({m:b.m,s:b.s})),true));}}
if(WHAT==='rescore'||WHAT==='all'){
  const src=process.env.FROM||'nostop';
  console.log(`\n### Rescored: the ${src} runs' balls under each rule (same throws)\n`);
  console.log('| rule | plan | runs | best ball med / p95 | Mult per ball p50 / p90 / p99 / max | runs with Mult ≥ 12 | late game (last 6) won by one ball | late ball ≥ 2× target | ≥ all remaining targets | ≥ 10× target | late margin med / p90 |');
  console.log('|'+'---|'.repeat(11));
  // check: the rule the runs were played under gives back every score
  let bad=0,n=0;for(const r of runs.filter(r=>r.v===src))for(const b of r.balls){n++;if(scoreAs(b,src).s!==b.s)bad++;}console.log(`(check: ${src} rescored as ${src}: ${bad} of ${n} balls differ)\n`);
  for(const p of PLANS.concat(['ALL']))for(const rule of Object.keys(RULES)){const R=runs.filter(r=>r.v===src&&inAll(r,p));if(!R.length)continue;
    const R2=R.map(r=>Object.assign({},r,{games:[]}));   // no late margin here: a lower rule would have played on past where these games ended
    console.log(row(rule,p,stats(R2,b=>scoreAs(b,rule)),false));}}
if(WHAT==='culprits'||WHAT==='all'){
  for(const v of (process.env.CV||'nostop').split(',')){
  console.log(`\n### What makes the top Mult (${v} runs, balls with Mult ≥ 8 before Late harvest)\n`);
  for(const p of PLANS.concat(['ALL'])){const B=[];for(const r of runs.filter(r=>r.v===v&&inAll(r,p)))for(const b of r.balls)if(b.raw>=8&&b.src)B.push(b);
    if(!B.length){console.log(`- ${p}: none`);continue;}const tot={},cnt={};let all=0;for(const b of B)for(const [k,a] of Object.entries(b.src)){tot[k]=(tot[k]||0)+a;cnt[k]=(cnt[k]||0)+1;all+=a;}
    const top=Object.keys(tot).sort((a,b)=>tot[b]-tot[a]).slice(0,8).map(k=>`${k} ${Math.round(100*tot[k]/all)}% (in ${Math.round(100*cnt[k]/B.length)}%, avg +${(tot[k]/cnt[k]).toFixed(1)})`);
    console.log(`- ${p} (${B.length} balls, max raw ${Math.max(...B.map(b=>b.raw))}): ${top.join('; ')}`);}}}
if(WHAT==='paired'||WHAT==='all'){
  // paired seeds: the same seed against base; wins only one side has (a sign test on these is the fair test of a win-rate change)
  const A=process.env.PA||'base';console.log(`\n### Paired against ${A} (same plan, same seed)\n`);console.log('| variant | plan | pairs | won by both | only '+A+' | only the variant | best ball, variant ÷ '+A+' (median of pairs) |');console.log('|---|---|---|---|---|---|---|');
  for(const p of PLANS)for(const v of VS){if(v===A)continue;const by=new Map(runs.filter(r=>r.v===A&&r.plan===p).map(r=>[r.seed,r]));const P=runs.filter(r=>r.v===v&&r.plan===p&&by.has(r.seed));if(!P.length)continue;
    let both=0,oa=0,ov=0;const ratio=[];for(const r of P){const a=by.get(r.seed);if(a.won&&r.won)both++;else if(a.won)oa++;else if(r.won)ov++;const ba=Math.max(1,...a.balls.map(b=>b.s)),bv=Math.max(1,...r.balls.map(b=>b.s));ratio.push(bv/ba);}
    console.log(`| ${v} | ${p} | ${P.length} | ${both} | ${oa} | ${ov} | ${med(ratio).toFixed(2)} |`);}}
