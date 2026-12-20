// Grown pins lab bot (labs/archive/grown-pins/; docs/design/grown/bots.md). Plays single games of the lab under jsdom, unpatched (the rules are the page's own).
// Since 11 December the bot plays the seven plans of docs/design/grown/pins.md on purpose (tools/grown-planner.js): before each ball it searches lines
// aimed at each standing pin, gutter lines and random lines on a copy of the board with the page's own physics, scoring and advance, and picks the line
// whose result is best for the plan a few balls ahead (lone Kingpin hits, leaving the Lantern's cluster, crossing with a Breakaway standing, holding
// pins for the Foul line, felling the Forfeit early, a gutter when growth is worth a ball). The throw keeps today's noise (60 ms timing spread).
// POLICY=random is the old patient policy of tools/pair-bot.js (24 random lines a ball, points now plus growth kept), for comparison.
// Each game: a fixed rack (no boss, no condition, no gear), the game's target, up to 10 balls; the game ends at the target. Seeds 1000 + 7919·i.
// env: PLANS=orchard,kingbank,...  LEVELS=1,2,3,4  GAMES=first,mid,boss or game numbers (GAMES=10,11,12)  Q='?miss=first' (the page's query)
//      POLICY=plan|random  GUT=0 (never aims a ball that knocks nothing down)  LOOPS=1 (the loop checks at level 4)  CHANNEL=3 (adds Channel at that level on the 9 spot)  F=.65 T=3 (planner knobs)
//      BOSS=key (boss games against that boss)  COND=key (every game under that condition)  PATCH=grow4,foulcost (tuning proposals, in memory only)  PAGE=path (another copy of the page)  OUT=file.json (rows)  BALLS=1 (print each game's balls)
// usage: node tools/grown-bot.js [seeds=12] [random lines=24]
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
let html=fs.readFileSync(process.env.PAGE||path.join(__dirname,'../labs/first-run-guide/index.html'),'utf8');
// PATCH=a,b: tuning proposals tried in memory only (the file is never changed); each must match the page's text exactly once
const PATCHES={   // lantern1 and chan2 went into the page on 11 December (Josh's picks); chan1/chan3 were variants of the old Channel text
  grow4:["if(BOSS&&BOSS.cold)x=Math.min(x,2);if(BOSS&&BOSS.flat&&x>2)x-=1;   // Cold lane","x=Math.min(x,4);if(BOSS&&BOSS.cold)x=Math.min(x,2);if(BOSS&&BOSS.flat&&x>2)x-=1;   // Cold lane"],   // Growth stops at 4
  foulcost:['if(kept.some(p=>isT(p.item,\'foul\')))costs.forEach((c,i)=>{if(c>0)costs[i]=c*3;});',''],   // Foul line no longer triples what a crossing costs
};
for(const k of (process.env.PATCH||'').split(',').filter(Boolean)){const [a,b]=PATCHES[k];if(html.split(a).length!==2)throw new Error('patch '+k+' does not match the page');html=html.replace(a,()=>b);}
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/archive/grown-pins/'+(process.env.Q||'')});const ev=s=>dom.window.eval(s);
const N=+(process.argv[2]||12),NL=+(process.argv[3]||24),POLICY=process.env.POLICY||'plan';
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
  // pin batch 1 (16 December; run with Q='?newpins=1')
  spare:{early:[[4,it('spare',1)]],mid:[[4,it('spare',2)],[7,it('landslide',1)],[1,it('head',1)]],full:[[4,it('spare',3,'head',2)],[7,it('landslide',2)],[1,it('head',2)],[8,it('spare',1)]]},
  wreath:{early:[[7,it('wreath',1)]],mid:[[7,it('wreath',2,'anchor',1)],[4,it('lantern',1)]],full:[[7,it('wreath',3,'anchor',2)],[4,it('lantern',2)],[0,it('quick',2)]]},
  arrow:{early:[[4,it('arrow',1)]],mid:[[4,it('arrow',2)],[0,it('quick',1)],[7,it('quick',1)]],full:[[4,it('arrow',3,'lantern',1)],[0,it('quick',2)],[7,it('tall',1)],[8,it('quick',1)]]},
  split:{early:[[0,it('split',1)]],mid:[[0,it('split',2)],[9,it('split',1)],[6,it('quick',1)]],full:[[0,it('split',3,'quick',2)],[9,it('split',2)],[6,it('split',1)],[4,it('tall',1)]]},
  plate:{early:[[4,it('plate',1)]],mid:[[4,it('plate',2)],[0,it('lantern',1)],[7,it('quick',1)]],full:[[4,it('plate',3,'anchor',1)],[0,it('lantern',2)],[7,it('quick',2)],[8,it('quick',1)]]},
  duck:{early:[[4,it('duckpin',1)]],mid:[[4,it('duckpin',2)],[7,it('landslide',1)],[0,it('king',1)]],full:[[4,it('duckpin',3)],[7,it('landslide',2)],[0,it('king',2)],[8,it('duckpin',1)]]},
  // the loop checks (economy.md §3.1): the Pair lab's rich build, three pairs at L3/L3
  glasshead:{full:[[4,it('glass',3,'head',3)],[1,it('glass',3,'head',3)],[2,it('glass',3,'head',3)]]},
  quickhead:{full:[[4,it('quick',3,'head',3)],[1,it('quick',3,'head',3)],[2,it('quick',3,'head',3)]]},
  headlantern:{full:[[4,it('head',3,'lantern',3)],[1,it('head',3,'lantern',3)],[2,it('head',3,'lantern',3)]]},
  runawayquick:{full:[[0,it('runaway',3,'quick',3)],[1,it('runaway',3,'quick',3)],[2,it('runaway',3,'quick',3)]]},
  anchortallrent:{full:[[7,it('anchor',3,'rent',3)],[8,it('tall',3)],[6,it('anchor',3,'rent',3)],[9,it('anchor',3,'rent',3)]]},
  kinganchors:{full:[[0,it('king',3,'anchor',1)],[7,it('anchor',3,'sleeper',3)],[8,it('anchor',3,'sleeper',3)],[6,it('anchor',3,'rent',3)],[9,it('anchor',3,'rent',3)]]},
  kingslow:{full:[[0,it('king',3)],[7,it('anchor',3,'rent',3)],[8,it('anchor',3,'sleeper',3)],[4,it('sleeper',3,'slow',3)],[3,it('rent',3)],[5,it('anchor',3)]]},
  // the gutter loop: growth pins with Edge/Gutter pins that pay on gutter balls (Channel is added with CHANNEL=1)
  gutgrow:{mid:[[4,it('lantern',2,'quick',1)],[7,it('quick',1)],[8,it('quick',1)],[3,it('lantern',1)]],
    full:[[4,it('lantern',3,'tall',2)],[7,it('quick',3)],[8,it('quick',2)],[3,it('lantern',2,'quick',1)],[5,it('glass',2,'lantern',1)]]},
  gutpay:{mid:[[4,it('gutter',2,'lantern',1)],[6,it('edge',2)],[9,it('edge',1)],[7,it('quick',1)]],
    full:[[4,it('gutter',3,'lantern',2)],[6,it('edge',3)],[9,it('edge',2)],[7,it('quick',2)],[8,it('quick',2)],[3,it('lantern',2)]]},
};
const LOOPS=['glasshead','quickhead','headlantern','runawayquick','anchortallrent','kinganchors','kingslow'];
// each plan's key move, read from the ball records (planner.throwOne)
const has=(b,re)=>b.nt.some(n=>re.test(n));
const KEY={
  orchard:['Bomb harvest of 15+',b=>b.nt.some(n=>/^Bomb \+(\d+)/.test(n)&&+/\d+/.exec(n)[0]>=15)],
  kingbank:['lone Kingpin hit',b=>has(b,/^Kingpin \+/)],kinganchors:['lone Kingpin hit',b=>has(b,/^Kingpin \+/)],kingslow:['lone Kingpin hit',b=>has(b,/^Kingpin \+/)],
  runners:['Fuse doubling, Runaway pay or free crossing',b=>b.fused||b.run>0||b.free>0],
  bigpin:['a pin worth 33+ harvested',b=>b.fv.some(v=>v>32)],
  shortrack:['Forfeit out by ball 2',(b,i)=>i<2&&b.ft.some(t=>/forfeit/.test(t))],
  redline:['Foul line pays',b=>has(b,/^Foul line/)],
  seedbed:['Landslide or Crown harvest',b=>(b.n>=6&&b.ft.some(t=>/landslide/.test(t)))||has(b,/^Crown/)],
  gutgrow:['aimed miss',b=>b.aimedGut],gutpay:['aimed miss',b=>b.aimedGut],
};
const tier=L=>L<=2?'early':L===3?'mid':'full';
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
{let pl=require('./grown-planner.js')(NL);   // GEAR=a,b and BALL=k (11 December, evening, the gear and ball refresh): every game is played owning them
  if(process.env.GEAR||process.env.BALL){const gs=JSON.stringify(Object.fromEntries((process.env.GEAR||'').split(',').filter(Boolean).map(k=>[k,1]))),bk=process.env.BALL||'house';
    if(pl.split('run.gear={};').length!==2)throw new Error('GEAR/BALL: the planner no longer matches');pl=pl.replace('run.gear={};',`run.gear=${gs};run.hook=${bk==='house'?'null':`'${bk}'`};run.ball='${bk}';applyKit();`);}
  ev(pl);}
if(process.env.GUT==='0')ev('PLAN.gut=false');if(process.env.F)ev(`PLAN.f=${+process.env.F}`);if(process.env.T)ev(`PLAN.T=${+process.env.T}`);
ev('newRun()');if(process.env.BOSS)ev(`window.BOTBOSS=${JSON.stringify(process.env.BOSS)}`);if(process.env.COND)ev(`window.BOTCOND=${JSON.stringify(process.env.COND)}`);   // COND=warm: every game under that condition   // BOSS=cold: the boss games (GAMES=boss) are played against that boss (12 December; Sol's matrix)
const seeds=Array.from({length:N},(_,i)=>1000+i*7919);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:'-';},avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,f1=x=>isNaN(x)?' -':x.toFixed(1);
const t0=Date.now();
const loopsOnly=!!process.env.LOOPS,plans=process.env.PLANS?process.env.PLANS.split(','):loopsOnly?LOOPS:'plain,orchard,kingbank,runners,bigpin,shortrack,redline,seedbed'.split(',');
const levels=loopsOnly&&!process.env.LEVELS?[4]:(process.env.LEVELS||'1,2,3,4').split(',').map(Number),gk=(process.env.GAMES||(loopsOnly?'10,11,12':'first,boss')).split(',');
console.log(`Grown pins bot, ${POLICY==='plan'?'planning policy':'random-line policy'}: ${N} seeds${process.env.Q?', '+process.env.Q:''}${process.env.GUT==='0'?', never aims a miss':''}${process.env.CHANNEL?', Channel L'+process.env.CHANNEL+' on the 9 spot':''}${process.env.PATCH?', patched in memory: '+process.env.PATCH:''}. `+
  `won/played, median balls per won game (avg), won in ≤3, won on ball 1, biggest ball (its share of a won game, median), crossing cost a game, balls aimed to knock nothing down (a gutter or a miss) a game, games with the key move (times a game)`);
console.log('plan           lvl game target   won  med  avg  ≤3  b1   top share  cross  gut  key');
const rows=[];
for(const pn of plans){for(const L of levels){let set=PLANS[pn][tier(L)];if(!set)continue;if(process.env.CHANNEL)set=set.filter(([i])=>i!==9).concat([[9,it('channel',+process.env.CHANNEL||3)]]);
  for(const k of gk){const gi=/^\d+$/.test(k)?+k-1:(L-1)*3+(k==='boss'?2:k==='mid'?1:0);
  const rs=seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${JSON.stringify(set).replace(/"/g,'')},${gi},'${POLICY}'))`)));
  const w=rs.filter(r=>r.won),bs=w.map(r=>r.balls),share=med(w.map(r=>Math.round(100*Math.max(...r.bl.map(b=>b.net))/r.t))),cross=avg(rs.map(r=>r.bl.reduce((a,b)=>a+b.cost,0))),top=Math.max(...rs.map(r=>Math.max(...r.bl.map(b=>b.net))));
  const kf=KEY[pn]?KEY[pn][1]:null,kg=kf?rs.filter(r=>r.bl.some(kf)).length:null,kn=kf?avg(rs.map(r=>r.bl.filter(kf).length)):NaN,gut=avg(rs.map(r=>r.bl.filter(b=>b.aimedGut).length));
  const row={pn,L,gi,target:rs[0].target,won:w.length,n:rs.length,med:med(bs),avg:avg(bs),le3:w.filter(r=>r.balls<=3).length,b1:w.filter(r=>r.balls===1).length,top,share,cross,gut,kg,kn,key:KEY[pn]?KEY[pn][0]:''};rows.push(row);
  console.log(`${pn.padEnd(14)} ${String(L).padStart(3)} ${String(gi+1).padStart(4)} ${String(row.target).padStart(6)}  ${(w.length+'/'+rs.length).padStart(5)}  ${String(row.med).padStart(3)}  ${f1(row.avg).padStart(4)}  ${String(row.le3).padStart(2)}  ${String(row.b1).padStart(2)}  ${String(top).padStart(4)} ${String(share==='-'?'-':share+'%').padStart(5)}  ${f1(cross).padStart(5)}  ${f1(gut).padStart(3)}  ${kf?kg+'/'+rs.length+' ('+f1(kn)+')':''}`);
  if(process.env.BALLS)rs.forEach(r=>console.log('   '+(r.won?'W':'L')+' '+r.bl.map(b=>(b.aimedGut?'g':'')+(b.strike?'X':'')+b.net).join(' · ')));}}}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(rows));
console.log(`errors ${errs.length}${errs[0]?' '+errs[0]:''}; ${Math.round((Date.now()-t0)/1000)} s`);process.exit(0);},300);
