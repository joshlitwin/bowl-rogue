var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Pair lab bot (labs/archive/pair-pins/, 10 December): a small sweep of pairs through the page's own code under jsdom, with the patient policy of
// tools/power-value-bot.js (each ball tries LINES random lines, keeps the best mix of points now and growth kept; 60 ms timing spread).
//   value: game 1, no boss, no condition, every ball played (target off). The pair (both halves L1) on the 5 pin, each half alone on the 5 pin, and a
//          plain rack, from the same seeds. extra = pair − (half A + half B − plain): what pairing adds beyond the two pins side by side.
//   late:  a late game (game 10 then 11: targets 340 and 425, no boss, no condition), the game ending when the target is reached. A late build: the pair
//          at L3/L3 on the 5 pin and at L1/L1 on the 2 and 3 pins; against "apart": the same rules and levels on separate pins (A on the 5, 2, 3 pins,
//          B on the 4, 6, 8 pins; APART=1). Reports wins and the balls a win took. A pair is flagged a solved loop when most of its late games are
//          won in three balls or fewer.
// usage: node tools/pair-bot.js value|late [games=8] [lines=24]   env PAIRS=huddle+bomb,glass+shield to run some only
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/archive/pair-pins/index.html'),'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/pair-pins/'});const ev=s=>dom.window.eval(s);
const MODE=process.argv[2]||'value',N=+(process.argv[3]||8),NL=+(process.argv[4]||24),SIG=60;
// the spec's eight (docs/design/rares/fusing.md), then a spread: growth with growth, growth with a payout, two payouts, a mover with a payout
const PAIRS=(process.env.PAIRS?process.env.PAIRS.split(','):['huddle+bomb','glass+shield','runner+fuse','gutter+lantern','runaway+mirror','echo+bomb','sleeper+shield','king+pull',
  'glass+quick','runner+head','tall+lantern','anchor+rent','huddle+landslide','echo+ringer','quick+head','lantern+quick','crown+spark','peg+shield','fuse+head','encore+bomb','target+spark','ringer+lantern']).map(s=>s.split('+'));
const it=(a,la,b,lb)=>`{t:'${a}',lv:${la},gain:0,pw:[]${b?`,t2:'${b}',lv2:${lb}`:''}}`;
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var R0=1;function rr(){R0=(R0*16807)%2147483647;return (R0-1)/2147483646;}
function gauss(){let u=0;for(let i=0;i<6;i++)u+=rr();return (u-3)/Math.sqrt(.5);}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!!(s.ball&&s.ball.gutter)}),left};}
function pickLine(){const sr=startRange();let best=null;const last=g.frame>=ballsLeftMax()-1,need=run.target-total();
  for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(rr()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.r.score&&!e.r.strike)continue;let u=e.r.score;
    if(u>=need)u+=1e6;else if(!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear,lantern(p,e.left)),0);u=e.r.score-hot+1.2*gr;}
    if(!best||u>best.u)best={u,L};}
  return (best||{L:[180,180,0]}).L;}
function throwOne(){const L=pickLine();g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function oneGame(seed,set,gi,live){R0=seed;run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));for(const [i,x] of set)run.rack[i]=x;run.gear={};run.game=gi;run.cash=0;run.rs=seed>>>0;run.conds={};startGame();BOSS=null;run.cond=null;
  if(!live)run.target=1e9;let b=0;while(g.mode==='aim'&&b++<12){throwOne();if(live&&total()>=run.target)break;}return{t:total(),balls:b,won:total()>=run.target};}
`);
ev('newRun()');
const seeds=Array.from({length:N},(_,i)=>1000+i*7919),play=(set,gi,live)=>seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${set},${gi},${!!live}))`)));
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,t0=Date.now();
if(MODE==='value'){const memo={},one=k=>memo[k]||(memo[k]=avg(play(`[[4,${it(k,1)}]]`,0).map(r=>r.t)));const base=avg(play('[]',0).map(r=>r.t));
  console.log(`value: game 1, ${N} games, ${NL} lines a ball. plain rack ${Math.round(base)}\npair                 pair    A alone  B alone  extra`);
  for(const [a,b] of PAIRS){const p=avg(play(`[[4,${it(a,1,b,1)}]]`,0).map(r=>r.t)),A=one(a),B=one(b),x=p-(A+B-base);
    console.log(`${(a+'+'+b).padEnd(20)} ${String(Math.round(p-base)).padStart(5)}  ${String(Math.round(A-base)).padStart(7)}  ${String(Math.round(B-base)).padStart(7)}  ${(x>=0?'+':'')+Math.round(x)}`);}}
else{console.log(`late: games 10 and 11 (targets ${ev('TARGETS[9]')}, ${ev('TARGETS[10]')}), ${N} seeds each, ${NL} lines a ball. wins / games, balls per win (median), wins in 3 balls or fewer`);
  const rep=(nm,set)=>{const rs=[].concat(play(set,9,true),play(set,10,true)),w=rs.filter(r=>r.won),bs=w.map(r=>r.balls).sort((a,b)=>a-b),q=w.filter(r=>r.balls<=3).length;
    const flag=q>rs.length/2?'  SOLVED LOOP?':'';console.log(`${nm.padEnd(26)} ${String(w.length).padStart(2)}/${rs.length}  ${bs.length?String(bs[bs.length>>1]).padStart(2):' -'}  ${q}${flag}`);return q;};
  rep('plain rack','[]');
  const l2=process.env.STRONG?3:1;   // STRONG=1: the 2 and 3 pins' pairs at L3/L3 too (about 18 buys: a rich run's build by game 10)
  for(const [a,b] of PAIRS){rep(a+'+'+b,`[[4,${it(a,3,b,3)}],[1,${it(a,l2,b,l2)}],[2,${it(a,l2,b,l2)}]]`);
    if(process.env.APART)rep('  apart',`[[4,${it(a,3)}],[1,${it(a,l2)}],[2,${it(a,l2)}],[3,${it(b,3)}],[5,${it(b,l2)}],[7,${it(b,l2)}]]`);}}
console.log(`errors ${errs.length}${errs[0]?' '+errs[0]:''}; ${Math.round((Date.now()-t0)/1000)} s`);process.exit(0);},300);
