// Grown pins lab bot (labs/grown-pins/, 10 December, night; docs/design/grown/). Plays single games of the lab under jsdom, unpatched (the rules are the
// page's own), with the patient policy of tools/pair-bot.js (24 lines a ball, 60 ms timing spread, seeds 1000 + 7919·i, one process at a time).
// Each game: a fixed rack (no boss, no condition, no gear), the game's target, up to 10 balls; the game ends at the target.
// Builds: pins.md's seven plans at three strengths (early for levels 1-2, mid for level 3, full for level 4), a plain rack, and the Head start loop checks.
// env: PLANS=orchard,kingbank,... (default all seven and plain)  LEVELS=1,2,3,4  GAMES=first,boss (which games of a level)  Q='?strike=twice' (the page's query)
//      STRIKER=40 (the strike-seeking policy: takes any strike once the board is worth 40 or more)  LOOPS=1 (only the loop checks, at level 4, STRONG builds)
// usage: node tools/grown-bot.js [seeds=8] [lines=24]
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/grown-pins/index.html'),'utf8');
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/grown-pins/'+(process.env.Q||'')});const ev=s=>dom.window.eval(s);
const N=+(process.argv[2]||8),NL=+(process.argv[3]||24),SIG=60;
const it=(a,la,b,lb)=>`{t:'${a}',lv:${la},gain:0,pw:[]${b?`,t2:'${b}',lv2:${lb}`:''}}`;
// spots: 0 the head pin (front), 1-2 the second row, 3-5 the third, 6-9 the back row
const PLANS={
  plain:{early:[],mid:[],full:[]},
  orchard:{early:[[4,it('lantern',1)],[7,it('quick',1)]],
    mid:[[4,it('lantern',2,'quick',1)],[7,it('huddle',1,'bomb',1)],[8,it('quick',1)],[3,it('lantern',1)]],
    full:[[4,it('lantern',2,'tall',1)],[7,it('huddle',2,'bomb',2)],[8,it('quick',2)],[3,it('lantern',1,'quick',1)],[5,it('glass',1,'lantern',1)]]},
  kingbank:{early:[[0,it('king',1)],[7,it('anchor',1)]],
    mid:[[0,it('king',1)],[7,it('anchor',1,'rent',1)],[8,it('anchor',1)],[4,it('sleeper',1)]],
    full:[[0,it('king',2)],[7,it('anchor',2,'rent',2)],[8,it('anchor',1,'sleeper',1)],[4,it('sleeper',2,'slow',1)],[3,it('rent',1)]]},
  runners:{early:[[0,it('runner',1,'fuse',1)]],
    mid:[[0,it('runner',1,'fuse',1)],[1,it('runner',1)],[9,it('breakaway',1)],[2,it('runaway',1)]],
    full:[[0,it('runner',2,'fuse',2)],[1,it('runner',1,'runaway',1)],[9,it('breakaway',2)],[6,it('dwood',1)],[2,it('runner',1)]]},
  bigpin:{early:[[4,it('glass',1)],[7,it('tall',1)]],
    mid:[[4,it('glass',2,'quick',1)],[7,it('tall',1)],[8,it('sleeper',1)],[3,it('mirror',1)]],
    full:[[4,it('glass',3,'quick',2)],[7,it('tall',2)],[8,it('sleeper',2)],[3,it('mirror',1)],[0,it('messenger',1)]]},
  shortrack:{early:[[0,it('burner',1)],[1,it('forfeit',1)]],
    mid:[[0,it('forfeit',1)],[1,it('burner',1)],[2,it('encore',1)],[6,it('bench',1)]],
    full:[[0,it('forfeit',2)],[1,it('burner',2)],[4,it('rake',1)],[2,it('encore',2)],[6,it('bench',1)],[9,it('bench',1)]]},
  redline:{early:[[6,it('bench',1)],[9,it('slow',1)]],
    mid:[[8,it('foul',1)],[6,it('bench',1)],[9,it('bench',1)],[3,it('slow',1)]],
    full:[[8,it('foul',2)],[6,it('bench',2)],[9,it('bench',2)],[3,it('slow',1,'pull',1)],[5,it('slow',1)]]},
  seedbed:{early:[[4,it('huddle',1)],[0,it('landslide',1)]],
    mid:[[4,it('huddle',2,'landslide',1)],[7,it('veteran',1)],[1,it('legacy',1)],[0,it('crown',1)]],
    full:[[4,it('huddle',3,'landslide',2)],[7,it('veteran',2)],[1,it('legacy',2)],[0,it('crown',2)],[8,it('veteran',1)]]},
  // the loop checks (economy.md §3.1): the Pair lab's rich build, three pairs at L3/L3
  glasshead:{full:[[4,it('glass',3,'head',3)],[1,it('glass',3,'head',3)],[2,it('glass',3,'head',3)]]},
  quickhead:{full:[[4,it('quick',3,'head',3)],[1,it('quick',3,'head',3)],[2,it('quick',3,'head',3)]]},
  headlantern:{full:[[4,it('head',3,'lantern',3)],[1,it('head',3,'lantern',3)],[2,it('head',3,'lantern',3)]]},
  runawayquick:{full:[[0,it('runaway',3,'quick',3)],[1,it('runaway',3,'quick',3)],[2,it('runaway',3,'quick',3)]]},
  anchortallrent:{full:[[7,it('anchor',3,'rent',3)],[8,it('tall',3)],[6,it('anchor',3,'rent',3)],[9,it('anchor',3,'rent',3)]]},
  kinganchors:{full:[[0,it('king',3,'anchor',1)],[7,it('anchor',3,'sleeper',3)],[8,it('anchor',3,'sleeper',3)],[6,it('anchor',3,'rent',3)],[9,it('anchor',3,'rent',3)]]},
};
const LOOPS=['glasshead','quickhead','headlantern','runawayquick','anchortallrent','kinganchors'];
const tier=L=>L<=2?'early':L===3?'mid':'full';
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var R0=1;function rr(){R0=(R0*16807)%2147483647;return (R0-1)/2147483646;}
function gauss(){let u=0;for(let i=0;i<6;i++)u+=rr();return (u-3)/Math.sqrt(.5);}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!!(s.ball&&s.ball.gutter),gutLeft:TUNE.gutterN-(g.gutN||0)}),left,fell};}
function pickLine(){const sr=startRange();let best=null;const last=g.frame>=ballsLeftMax()-1,need=run.target-total();
  for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(rr()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.r.score&&!e.r.strike)continue;let u=e.r.score;
    if(u>=need)u+=1e6;else if(${!!process.env.STRIKER}&&e.r.strike&&g.pins.reduce((x,p)=>x+p.v,0)>=+'${process.env.STRIKER||0}')u+=5e5;else if(!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear,lantern(p,e.left)),0);u=e.r.score-hot+1.2*gr;}
    if(!best||u>best.u)best={u,L};}
  return (best||{L:[180,180,0]}).L;}
function throwOne(){const L=pickLine();g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  const fell=g.pins.filter(p=>p.down),strike=fell.length>0&&g.pins.every(p=>p.down);const before=total();resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);
  const f=g.frames[g.frame-(g.mode==='over'?0:1)]||{};return{net:total()-before,n:fell.length,strike,cost:f.cs||0};}
function oneGame(seed,set,gi){R0=seed;run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));for(const [i,x] of set)run.rack[i]=x;run.gear={};run.game=gi;run.cash=10;run.rs=seed>>>0;run.conds={};startGame();BOSS=null;run.cond=null;
  let b=0;const balls=[];while(g.mode==='aim'&&b<10){b++;balls.push(throwOne());if(total()>=run.target)break;}return{t:total(),target:run.target,balls:b,won:total()>=run.target,bl:balls};}
`);
ev('newRun()');
const seeds=Array.from({length:N},(_,i)=>1000+i*7919);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:'-';},avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,f1=x=>isNaN(x)?' -':x.toFixed(1);
const t0=Date.now();
const loopsOnly=!!process.env.LOOPS,plans=loopsOnly?LOOPS:(process.env.PLANS||'plain,orchard,kingbank,runners,bigpin,shortrack,redline,seedbed').split(',');
const levels=loopsOnly?[4]:(process.env.LEVELS||'1,2,3,4').split(',').map(Number),gk=(process.env.GAMES||'first,boss').split(',');
console.log(`Grown pins bot: ${N} seeds, ${NL} lines${process.env.Q?', '+process.env.Q:''}${process.env.STRIKER?', strike-seeking at '+process.env.STRIKER:''}. Won/played, median balls per won game (avg), won in ≤3, won on ball 1, crossing cost a game, biggest ball's share of a won game`);
console.log('plan           lvl game target  won    med  avg  ≤3  b1  cross  top');
const rows=[];
for(const pn of plans){for(const L of levels){const set=PLANS[pn][tier(L)];if(!set)continue;for(const k of gk){const gi=(L-1)*3+(k==='boss'?2:k==='mid'?1:0);
  const rs=seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${JSON.stringify(set).replace(/"/g,'')},${gi}))`)));
  const w=rs.filter(r=>r.won),bs=w.map(r=>r.balls),share=avg(w.map(r=>Math.max(...r.bl.map(b=>b.net))/r.t)),cross=avg(rs.map(r=>r.bl.reduce((a,b)=>a+b.cost,0)));
  const row={pn,L,gi,target:rs[0].target,won:w.length,n:rs.length,med:med(bs),avg:avg(bs),le3:w.filter(r=>r.balls<=3).length,b1:w.filter(r=>r.balls===1).length,cross,share};rows.push(row);
  console.log(`${pn.padEnd(14)} ${String(L).padStart(3)} ${String(gi+1).padStart(4)} ${String(row.target).padStart(6)}  ${(w.length+'/'+rs.length).padStart(5)}  ${String(row.med).padStart(4)}  ${f1(row.avg).padStart(4)}  ${String(row.le3).padStart(2)}  ${String(row.b1).padStart(2)}  ${f1(cross).padStart(5)}  ${isNaN(share)?'  -':(share*100).toFixed(0)+'%'}`);}}}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(rows));
console.log(`errors ${errs.length}${errs[0]?' '+errs[0]:''}; ${Math.round((Date.now()-t0)/1000)} s`);process.exit(0);},300);
