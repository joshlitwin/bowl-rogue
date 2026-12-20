var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Multiplier routes for score-twice builds (4 December; Josh: "sure let's try modeling it and assess the value").
// Run 16 (3 December, six bosses) lost game 12 at 269 of 480 on Echo, Ringer L2 and Encore with nothing to multiply them; run 14 won on Pennant (+5×).
// Each candidate is a rule wrapped round the game's real scoreAdv (the game is not changed), played through the page under jsdom:
// a level-4 league game (game 11, no boss, no condition, all ten balls), the patient policy of boss-pool-bot (score now plus growth, minus hot pins),
// LINES lines sampled a ball, a timing spread of SPREAD ms (env, default 60). Racks: run 16's rack at game 12 as the log has it; the same with a Pennant (the route that exists);
// the strike and Pennant racks of boss-pool-bot, to see what a candidate gives builds it isn't meant for. The ball's × stays capped at 6 as in the game.
// usage: node tools/twice-mult-bot.js [games=10] [lines=80] [candidate,candidate...]
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');
const N=+(process.argv[2]||10),NL=+(process.argv[3]||80),ONLY=process.argv[4]?process.argv[4].split(','):null;
// run 16 at game 12: crown[h] twin2[q] tall[hlq] plain[l] echo[l] plain[l] encore ringer2 glass runner[q] (h Head start, q Quick growth, l Lantern)
const R16={pins:{0:['crown',1,['head']],1:['twin',2,['quick']],2:['tall',1,['head','lantern','quick']],3:['plain',1,['lantern']],4:['echo',1,['lantern']],5:['plain',1,['lantern']],6:['encore',1,[]],7:['ringer',2,[]],8:['glass',1,[]],9:['runner',1,['quick']]}};
const RACKS={
  run16:R16,
  run16pen:{pins:Object.assign({},R16.pins,{3:['pennant',1,['lantern']]})},
  strike:{pins:{0:['crown',1,['spark']],1:['crown',1,['spark']],2:['crown',1,[]],3:['plain',1,['quick']],4:['plain',1,['quick']]},gear:['chain','home'],pol:'strike'},
  pennant:{pins:{0:['fuse',1,['head','head']],1:['veteran',1,[]],2:['mirror',1,[]],3:['grudge',1,[]],4:['encore',1,['lantern','lantern']],5:['fuse',1,[]],6:['pennant',1,[]],7:['furnace',1,[]],8:['anchor',1,['quick','quick']],9:['king',1,['spark','head']]},gear:['seed']}};
// what each candidate adds. B: the ball's bonus from score-twice pins (Echo, Ringer, Encore, Gutter pin); K: how many of those kinds paid
const CANDS={
  none:{say:'today'},
  harmony:{say:'Harmony (a family rule, no new piece): when two kinds of score-twice pin pay on one ball, +1×; three kinds, +2×'},
  chamber:{say:'Echo chamber (a new score-twice pin, in place of a plain pin): when it falls, +1× for each kind of score-twice pin that paid this ball',swap:{3:'chamber'}},
  resonance:{say:'Resonance (a new power, on the Echo pin): when this pin falls, every 10 points of score-twice bonus add +1× (up to +3×)',pow:4},
  resonance2:{say:'Resonance, tamer: when this pin falls, every 20 points of score-twice bonus add +1× (up to +2×)',pow:4},
  echolevel:{say:'Levels give ×: a levelled Echo or Ringer also adds +1× for each level above 1 when it pays (run 16: Ringer L2)'},
  echolevel3:{say:'Levels give ×, levelled further: as above, with Ringer at L3 and Echo at L2',lv:{4:2,7:3}},
  encorex:{say:'Encore pays × instead: in its late balls, +2× instead of its points again'},
  choir:{say:'Choir (for comparison, no ×): score-twice bonus points count twice'}};
const vc=new VirtualConsole();const errs=[];vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/?len=6'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var SPREAD=+(${process.env.SPREAD||60});var CAND='none';const SA=scoreAdv;
function bonusOf(r){let B=0;const kinds=new Set();for(const q of r.paid)if(['echo','ringer','gutter'].includes(q.k)&&q.n){B+=q.n;kinds.add(q.k);}
  for(const n of r.notes){const m=/^Encore \\+(\\d+)/.exec(n);if(m){B+=+m[1];kinds.add('encore');}}return{B,K:kinds.size,kinds};}
scoreAdv=function(fell,left,gear,ctx){const r=SA(fell,left,gear,ctx);if(CAND==='none'||!fell.length)return r;const {B,K,kinds}=bonusOf(r);let add=0;
  if(CAND==='harmony'&&K>=2)add=K-1;
  if(CAND==='chamber'&&fell.some(p=>p.item.cand==='chamber'))add=K;
  if(CAND==='resonance'&&fell.some(p=>p.item.res))add=Math.min(3,Math.floor(B/10));
  if(CAND==='resonance2'&&fell.some(p=>p.item.res))add=Math.min(2,Math.floor(B/20));
  if((CAND==='echolevel'||CAND==='echolevel3')&&B){for(const k of ['echo','ringer'])if(kinds.has(k)){const lv=Math.max(0,...fell.concat(left).filter(p=>p.item.t===k&&fell.includes(p)).map(p=>LVL(p.item)));add+=Math.max(0,lv-1);}}
  if(CAND==='encorex'&&kinds.has('encore')){const a=+(/Encore \\+(\\d+)/.exec(r.notes.join('|'))||[0,0])[1];r.pts-=a;add=2;}
  if(CAND==='choir'&&B)r.pts+=B;
  if(add)r.m=Math.min(6,Math.max(r.m,r.m+add));r.score=Math.round(r.pts*r.m)+r.flat;r.cand=add;return r;};
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/Math.sqrt(.5);}
function lines(){const a=[];for(let i=0;i<${NL};i++)a.push(ALLL[Math.floor(Math.random()*ALLL.length)]);return a;}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!fell.length}),left};}
function pickLine(pol){const sr=startRange();let best=null,bestS=null;const last=g.frame>=ballsLeftMax()-1;
  for(const L of lines()){if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);let u=e.r.score;
    if(pol!=='strike'&&!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear),0);u=e.r.score-hot+1.2*gr;}
    if(pol==='strike'&&e.r.strike&&(!bestS||e.r.score>bestS.u))bestS={u:e.r.score,L};
    if(!best||u>best.u)best={u,L};}
  return (bestS||best||{L:[sr[0]+sr[1]>>1,180,0]}).L;}
var ADDS=[];
function throwOne(pol){const L=pickLine(pol);g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*SPREAD*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function setRack(R,C){newRun();for(let i=0;i<10;i++)run.rack[i]=newItem('plain');
  for(const i in R.pins){const [t,lv,pw]=R.pins[i];const sw=C.swap&&C.swap[i];run.rack[i]=newItem(sw?'plain':t);run.rack[i].lv=(C.lv&&C.lv[i])||lv;run.rack[i].pw=pw.slice();if(sw)run.rack[i].cand=sw;}
  if(C.pow!==undefined)run.rack[C.pow].res=true;run.gear={};for(const k of (R.gear||[]))run.gear[k]=true;}
function playGame(R,c,C){CAND=c;setRack(R,C);run.game=10;startGame();document.getElementById('intro').hidden=true;run.cond=null;run.target=1e9;let k=0;while(g.mode==='aim'&&k++<12)throwOne(R.pol||'patient');return total();}
`);
const cands=Object.keys(CANDS).filter(c=>!ONLY||ONLY.includes(c));const racks=Object.keys(RACKS).filter(r=>!process.env.RACKS||process.env.RACKS.split(',').includes(r));const out={};
for(const rk of racks){out[rk]={};for(const c of cands){const a=[];for(let i=0;i<N;i++)a.push(ev(`playGame(${JSON.stringify(RACKS[rk])},'${c}',${JSON.stringify(CANDS[c])})`));out[rk][c]=a;process.stderr.write('.');}process.stderr.write(rk+'\n');}
const mean=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length),pct=(a,t)=>Math.round(100*a.filter(x=>x>=t).length/a.length);
console.log(`Score-twice multiplier routes: ${N} games per rack and candidate, ${NL} lines a ball, game 11 (no boss), all ten balls. Cell: mean total (share over 480, game 12's target in a six-boss run), against today.`);
console.log(['candidate'.padEnd(12)].concat(racks.map(r=>r.padStart(20))).join(''));
for(const c of cands)console.log([c.padEnd(12)].concat(racks.map(r=>{const a=out[r][c],m=mean(a),b=mean(out[r].none||a);return `${m} (${pct(a,480)}%)${c==='none'?'':' '+(m>=b?'+':'')+Math.round(100*(m-b)/Math.max(1,b))+'%'}`.padStart(20);})).join(''));
console.log('\nCandidates:');for(const c of cands)console.log(`- ${c}: ${CANDS[c].say}`);
if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
process.exit(0);},300);
