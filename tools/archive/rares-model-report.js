// Reads the rares bot runs (tools/mult-balance-bot.js, ARM=with|without, OUT=<dir>/<plan>.<arm>.jsonl) and prints, per plan and arm:
// runs won, balls used per won game by level (Josh's measure: balls of 10, docs/design/difficulty/), the levels reached, how often the rare's trigger fired,
// paired wins on the same seeds, and any run that finished level 6 in three balls or fewer per game (a solved loop).
// usage: node tools/rares-model-report.js <dir> [plans,...]
const fs=require('fs'),path=require('path');const dir=process.argv[2]||'/tmp/rares/out';
const TRIG={lone:/^Pocket strike$/,cross:/^Breakaway /,feed:/^Deadwood \+/,redline:/^Foul line \+/,gutter:/^Channel \+\d+ Mult$/,short:/^Forfeit \+/,dbl:/^Doubles: /,vet:/^Legacy \+/,action:/^Messenger \+/,rspot:/^Re-spot$/,hoard:/^Prize fund \+/,ripen2:/^Rake$/,wall2:/^Open frame \+/,crossdw:/^Deadwood \+/,loopch:/^Channel \+\d+ Mult$/};
const RARE={lone:'Pocket',cross:'Breakaway',feed:'Deadwood',redline:'Foul line',gutter:'Channel',short:'Forfeit',dbl:'Doubles',vet:'Legacy',action:'Messenger',rspot:'Re-spot',hoard:'Prize fund',ripen2:'Rake',wall2:'Open frame',crossdw:'Deadwood with a Breakaway',loopch:'Channel in the Pennant gutter loop'};
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.jsonl'));const by={};
for(const f of files){const [plan,arm]=f.split('.');for(const l of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){if(!l.trim())continue;const r=JSON.parse(l);(by[plan]=by[plan]||{})[arm]=(by[plan][arm]||[]).concat(r);}}
const only=process.argv[3]?process.argv[3].split(','):Object.keys(by);
const f1=x=>x===null||isNaN(x)?'–':x.toFixed(1);
console.log('| plan (rare) | arm | runs | won | balls used per won game, L1 / L2 / L3 / L4 / L5 / L6 | games won | rare fired (balls) | late games won in ≤3 balls |');
console.log('|---|---|---|---|---|---|---|---|');
const pairs=[];
for(const plan of only){const A=by[plan];if(!A)continue;
  for(const arm of ['with','without']){const R=A[arm];if(!R)continue;R.sort((a,b)=>a.seed-b.seed);
    const lv=[[],[],[],[],[],[]];let gw=0,fired=0,quick=0,late=0;
    for(const r of R){for(const [gi,tot,tg] of r.games){if(tot<tg)continue;gw++;const n=r.balls.filter(b=>b.g===gi).length;lv[Math.floor(gi/3)]&&lv[Math.floor(gi/3)].push(n);if(gi>=12){late++;if(n<=3)quick++;}}
      fired+=r.balls.filter(b=>TRIG[plan]&&(b.nt||'').split('|').some(n=>TRIG[plan].test(n))).length;}
    const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
    console.log(`| ${plan} (${RARE[plan]||''}) | ${arm} | ${R.length} | ${R.filter(r=>r.won).length} | ${lv.map(a=>f1(avg(a))).join(' / ')} | ${gw} | ${arm==='with'?fired:'–'} | ${late?quick+' of '+late:'–'} |`);}
  if(A.with&&A.without){const W=new Map(A.without.map(r=>[r.seed,r]));let gain=0,loss=0;for(const r of A.with){const o=W.get(r.seed);if(!o)continue;if(r.won&&!o.won)gain++;if(!r.won&&o.won)loss++;}pairs.push(`${plan}: won with and lost without ${gain}, lost with and won without ${loss}`);}
  // solved loop: a run whose level-6 games were all won in 3 balls or fewer
  for(const arm of ['with','without'])for(const r of (A[arm]||[])){const L6=r.games.filter(([gi,t,tg])=>gi>=15&&t>=tg);if(L6.length===3&&L6.every(([gi])=>r.balls.filter(b=>b.g===gi).length<=3))console.log(`  SOLVED LOOP? ${plan} ${arm} seed ${r.seed}: level 6 in ${L6.map(([gi])=>r.balls.filter(b=>b.g===gi).length).join(', ')} balls | ${r.rack}`);}}
console.log('\nPaired on the same seeds:\n- '+pairs.join('\n- '));
