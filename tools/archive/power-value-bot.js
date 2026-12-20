var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Power values, 4 December: what each power, and some powers and pins together, add to a game.
// Level-1 games (game 1, no boss, no condition), every ball played (target off), the patient policy of advancing-powers-bot.js
// (each ball tries LINES random lines and keeps the best mix of points now and growth kept), 60 ms timing spread.
// Each set is played GAMES times from the same random seeds as the plain rack, so the difference is the set.
// usage: node tools/power-value-bot.js [games=12] [lines=30] ; SETS=a,b to run some sets only; SEEDRS=1 also seeds the game's own random stream (run.rs) per game, so two versions of the game see the same pin returns (5 December)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(process.env.QS||'')});const ev=s=>dom.window.eval(s);
const N=+(process.argv[2]||12),NL=+(process.argv[3]||30),SIG=60;
// rack spots: 0 is the 1 pin (front), 4 the 5 pin (middle, six neighbours: 1 2 3 5 7 8)
const P=(i,t,pw)=>`run.rack[${i}]=newItem('${t||'plain'}');run.rack[${i}].pw=${JSON.stringify(pw||[])};`;
const SETS={
  plain:'',
  // one power, once, on the 5 pin
  quick:P(4,0,['quick']),head:P(4,0,['head']),spark:P(4,0,['spark']),lantern:P(4,0,['lantern']),slow:P(4,0,['slow']),shield:P(4,0,['shield']),bomb:P(4,0,['bomb']),rent:P(4,0,['rent']),tap:P(4,0,['tap']),pull:P(4,0,['pull']),
  // their best partners (the refresh's targets, docs/design/pin-power-refresh/ideas-powers.md)
  'shield on the 10 pin':P(9,0,['shield']),'shield on the 1 pin':P(0,0,['shield']),'shield+lantern (one pin)':P(4,0,['shield','lantern']),'tap, lantern next to it':P(4,0,['tap'])+P(1,0,['lantern']),'rent on anchor':P(4,'anchor',['rent']),'bomb+lantern (one pin)':P(4,0,['bomb','lantern']),'pull, lantern next to it':P(4,0,['pull'])+P(1,0,['lantern']),'quick on anchor':P(4,'anchor',['quick']),
  // the same power three times on the 5 pin
  quick3:P(4,0,['quick','quick','quick']),head3:P(4,0,['head','head','head']),lantern3:P(4,0,['lantern','lantern','lantern']),slow3:P(4,0,['slow','slow','slow']),spark3:P(4,0,['spark','spark','spark']),bomb3:P(4,0,['bomb','bomb','bomb']),
  // three copies spread over three pins
  quick_x3pins:P(4,0,['quick'])+P(1,0,['quick'])+P(2,0,['quick']),head_x3pins:P(4,0,['head'])+P(1,0,['head'])+P(2,0,['head']),lantern_x3pins:P(4,0,['lantern'])+P(6,0,['lantern'])+P(9,0,['lantern']),
  // powers together
  'lantern+quick on 2 neighbours':P(4,0,['lantern'])+P(1,0,['quick'])+P(2,0,['quick']),
  'lantern+head on 2 neighbours':P(4,0,['lantern'])+P(1,0,['head'])+P(2,0,['head']),
  'quick+head (one pin)':P(4,0,['quick','head']),
  'quick+slow (one pin)':P(4,0,['quick','slow']),
  'quick+head+slow (one pin)':P(4,0,['quick','head','slow']),
  'head+quick+lantern (one pin)':P(4,0,['head','quick','lantern']),
  'spark+bomb (one pin)':P(4,0,['spark','bomb']),
  'slow+shield (one pin)':P(4,0,['slow','shield']),
  'two lanterns either side':P(3,0,['lantern'])+P(5,0,['lantern']),
  // powers on pin types
  glass:P(4,'glass'),'glass+quick':P(4,'glass',['quick']),'glass+head':P(4,'glass',['head']),'glass+slow':P(4,'glass',['slow']),'glass, lantern next to it':P(4,'glass')+P(1,0,['lantern']),'glass+head+quick+lantern':P(4,'glass',['head','quick','lantern']),
  runner:P(4,'runner'),'runner+quick':P(4,'runner',['quick']),'runner+slow':P(4,'runner',['slow']),'runner+head+quick+slow':P(4,'runner',['head','quick','slow']),
  anchor:P(4,'anchor'),'anchor+quick':P(4,'anchor',['quick']),'anchor+head':P(4,'anchor',['head']),
  tall:P(4,'tall'),'tall, lantern+quick around it':P(4,'tall',['lantern'])+P(1,0,['quick'])+P(2,0,['quick']),
  'crown+spark (1 pin)':P(0,'crown',['spark']),
  'kingpin+spark':P(4,'king',['spark']),
  'echo+lantern':P(4,'echo',['lantern']),
  // each pin type alone on the 5 pin (one game: run-long pins such as Veteran, Trophy, Grudge, Pennant and Furnace show almost nothing here)
  'pin runner':P(4,'runner'),
  'pin anchor':P(4,'anchor'),
  'pin glass':P(4,'glass'),
  'pin huddle':P(4,'huddle'),
  'pin crown':P(4,'crown'),
  'pin crowd':P(4,'crowd'),
  'pin peg':P(4,'peg'),
  'pin king':P(4,'king'),
  'pin mirror':P(4,'mirror'),
  'pin twin':P(4,'twin'),
  'pin echo':P(4,'echo'),
  'pin encore':P(4,'encore'),
  'pin ringer':P(4,'ringer'),
  'pin sleeper':P(4,'sleeper'),
  'pin runaway':P(4,'runaway'),
  'pin tall':P(4,'tall'),
  'pin veteran':P(4,'veteran'),
  'pin trophy':P(4,'trophy'),
  'pin grudge':P(4,'grudge'),
  'pin pennant':P(4,'pennant'),
  'pin fuse':P(4,'fuse'),
  'pin burner':P(4,'burner'),
  'pin gutter':P(4,'gutter'),
  'pin furnace':P(4,'furnace'),
  'pin target':P(4,'target'),'pin landslide':P(4,'landslide'),'pin fading':P(4,'fading'),'pin savings':P(4,'savings'),'pin peg (bumper)':P(4,'peg'),
  '1 pin quick+head+lantern':P(0,0,['quick','head','lantern']),
  'pin mirror with 1 pin quick+head+lantern':P(4,'mirror')+P(0,0,['quick','head','lantern']),
  'pin sleeper+shield':P(4,'sleeper',['shield']),
  // stacking (text audit, 5 December: "only one of each pin and each power counts per ball"): two of a piece on two pins, and levelled single pieces
  'two sparks (2 pins)':P(4,0,['spark'])+P(1,0,['spark']),'two untouched (2 pins)':P(4,0,['tap'])+P(1,0,['tap']),'two rents (2 pins)':P(4,0,['rent'])+P(1,0,['rent']),
  'two shields (2 pins)':P(4,0,['shield'])+P(1,0,['shield']),'two bombs (2 pins)':P(4,0,['bomb'])+P(1,0,['bomb']),'two pull backs (2 pins)':P(4,0,['pull'])+P(1,0,['pull']),
  'two crowns (1 and 2 pins)':P(0,'crown')+P(1,'crown'),'two bumpers':P(4,'peg')+P(1,'peg'),'two sleepers':P(4,'sleeper')+P(1,'sleeper'),'two crowds':P(4,'crowd')+P(1,'crowd'),
  'two echoes':P(4,'echo')+P(1,'echo'),'two ringers':P(4,'ringer')+P(1,'ringer'),'two kingpins':P(4,'king')+P(9,'king'),
  'crown L2 (1 pin)':P(0,'crown')+'run.rack[0].lv=2;','kingpin L3':P(4,'king')+'run.rack[4].lv=3;','echo L3':P(4,'echo')+'run.rack[4].lv=3;','ringer L3':P(4,'ringer')+'run.rack[4].lv=3;',
  'shield+spark (one pin)':P(4,0,['shield','spark']),'kingpin with spark on 10 pin':P(4,'king')+P(9,0,['spark']),
};
const COST={quick:4,head:5,spark:5,lantern:5,slow:3,shield:4,bomb:5,rent:4,toll:3,tap:5,pull:4};   // prices since 4 December
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var R0=1;function rr(){R0=(R0*16807)%2147483647;return (R0-1)/2147483646;}   // the bot's own seeded draws, so every set sees the same lines and timing
function gauss(){let u=0;for(let i=0;i<6;i++)u+=rr();return (u-3)/Math.sqrt(.5);}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}),left};}
function pickLine(){const sr=startRange();let best=null;const last=g.frame>=ballsLeftMax()-1;
  for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(rr()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.r.pts&&!e.r.strike)continue;let u=e.r.score;
    if(!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear,lantern(p,e.left)),0);u=e.r.score-hot+1.2*gr;}
    if(!best||u>best.u)best={u,L};}
  return (best||{L:[180,180,0]}).L;}
function throwOne(){const L=pickLine();g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function oneGame(seed,set){R0=seed;run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));eval(set);run.gear={};run.game=0;run.cash=0;if(${!!process.env.SEEDRS})run.rs=seed>>>0;startGame();run.target=1e9;run.cond=null;
  const c0=run.cash;let b=0;while(g.mode==='aim'&&b++<12)throwOne();return{t:total(),cash:run.cash-c0};}
`);
ev('newRun()');if(process.env.TUNE)ev('Object.assign(TUNE,'+process.env.TUNE+')');   // TUNE='{"rentX":1}': try a number
const only=process.env.SETS?process.env.SETS.split(','):null;
const seeds=Array.from({length:N},(_,i)=>1000+i*7919);
const res={};
for(const [nm,set] of Object.entries(SETS)){if(only&&!only.includes(nm))continue;
  const rs=seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${JSON.stringify(set)}))`)));
  res[nm]={avg:rs.reduce((a,r)=>a+r.t,0)/N,ts:rs.map(r=>r.t)};
  const b=res.plain;const d=b?res[nm].avg-b.avg:0;
  // paired spread: the per-seed differences against the plain rack
  let se='';if(b&&nm!=='plain'){const ds=rs.map((r,i)=>r.t-b.ts[i]),m=ds.reduce((a,x)=>a+x,0)/N,sd=Math.sqrt(ds.reduce((a,x)=>a+(x-m)**2,0)/(N-1)||0);se=`±${Math.round(sd/Math.sqrt(N))}`;}
  console.log(`${nm.padEnd(32)} ${String(Math.round(res[nm].avg)).padStart(5)}  ${(d>=0?'+':'')+Math.round(d)} ${se}`);}
console.log('errors',errs.length,errs[0]||'');process.exit(0);},200);
