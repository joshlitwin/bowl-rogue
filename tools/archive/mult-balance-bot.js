var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Mult balance (5 December): whole runs through the real page code, one plan a run, every ball logged (score, points, Mult, what added to Mult).
// Built from advancing-run-bot.js (lines sampled a ball, a timing spread, the strike or patient policy) with more plans, levels bought, and a seeded Math.random
// per run (seed = SEED0 + run), so every variant starts each run from the same draws (they part ways at the first ball that scores differently).
// Run it on a variant copy made by tools/mult-balance-variants.js (MBHTML=<copy>/labs/advancing-ten-pin/index.html); on the game itself Mult is read from the notes only.
// env QS (extra query, e.g. &breaking=rental), BRKSKIP=1 (never buy a breaking pin), BRKANY=1 (buy any breaking pin the plan can afford)
// usage: node tools/mult-balance-bot.js <plan> [runs=20] [seed0=1] [lines=60] [sig=60]   env MBHTML (page), LEN (4|6|8, default 6), OUT (jsonl file to append)
// plans: strike ripen harvest wall twice pennant mixed combo loop weak
// rares (10 December, docs/design/rares/model.md): lone cross gutter short vet action rspot hoard ripen2 wall2 (plan.rare names the rare; ARM=with puts it on the rack
// at the start (the kit) and lets the bot buy copies; ARM=without leaves it out and never buys it, so the two arms differ only by the rare on the same seeds).
// The 'smart' policy scores a line by its score, minus what the advance costs, plus 1.2 x what the standing pins gain, plus a Breakaway's banked Mult;
// 'gutter' throws gutter balls while a standing Channel pin has room to store more, then plays smart.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const PAGE=process.env.MBHTML||path.join(__dirname,'../labs/advancing-ten-pin/index.html');const html=fs.readFileSync(PAGE,'utf8');
const PLAN=process.argv[2]||'strike',RUNS=+(process.argv[3]||20),SEED0=+(process.argv[4]||1),NL=+(process.argv[5]||60),SIG=+(process.argv[6]||60),LEN=+(process.env.LEN||6);
const PLANS={
  strike: {pins:['crown','huddle'],pows:['spark','bomb'],on:['crown','huddle'],gear:['chain','home','front','bell','steady'],pol:'strike'},
  ripen:  {pins:['runner','glass','anchor'],pows:['slow','shield','quick','lantern','toll'],on:['glass','runner','anchor'],gear:['hothouse','stand','net','steady'],pol:'patient'},
  harvest:{pins:['crowd','crown'],pows:['rent','spark'],on:['crown','crowd'],gear:['harvest','rebound','front','steady'],pol:'patient'},
  wall:   {pins:['anchor','king'],pows:['quick','head','lantern'],on:['anchor'],gear:['steady','hothouse'],pol:'patient'},
  twice:  {pins:['echo','ringer','encore','gutter','tall','twin'],pows:['lantern','head','quick'],on:['echo','ringer','tall'],gear:['steady','hothouse'],pol:'patient'},
  pennant:{pins:['pennant','fuse','veteran','grudge','mirror','encore','king'],pows:['head','quick','lantern','spark'],on:['pennant','fuse','king'],gear:['seed','steady'],pol:'patient',hunt:'pennant'},
  mixed:  {pins:['crown','huddle','target','landslide','fading','sleeper','trophy','burner','peg','pennant','echo'],pows:['spark','tap','quick','head','lantern'],on:['sleeper','trophy','crown','target','huddle','echo'],gear:['chain','bell','front','steady','frontline','split'],pol:'patient'},
  combo:  {pins:['pennant','burner','huddle','sleeper','trophy','fuse','glass','runner'],pows:['quick','head','lantern','spark'],on:['pennant','burner','glass','runner','sleeper'],gear:['steady','hothouse','seed'],pol:'patient',hunt:'pennant'},
  loop:   {pins:['pennant','fuse','burner','glass','tall'],pows:['head','quick','lantern','spark'],on:['pennant','burner','fuse','glass'],gear:['steady','hothouse'],pol:'loop',hunt:'pennant'},   // Josh's run 20: gutter, gutter (a Fuse crosses), then one hit with Pennant and Burner
  weak:   {random:true,pol:'greedy'},
  // the rares (10 December). kit: [rack slot, pin type, powers]; the rare's own slot is left plain in the without arm (or its power left off)
  lone:   {pins:['king','anchor'],pows:['quick','head','lantern'],on:['anchor','king'],gear:['steady','hothouse','bell'],pol:'smart',rare:'pocket',kit:[[0,'king',['pocket']]],base:[[0,'king',[]]]},
  cross:  {pins:['runner','grudge','fuse','runaway'],pows:['quick','lantern','slow'],on:['breakaway','dwood','grudge'],gear:['rush','steady','overtime'],pol:'smart',rare:'breakaway',kit:[[7,'breakaway',[]]]},
  feed:   {pins:['runner','grudge','fuse','tall'],pows:['slow','quick','lantern'],on:['dwood','grudge'],gear:['rush','steady'],pol:'smart',rare:'dwood',kit:[[7,'dwood',['slow','slow','slow']]],base:[[7,'plain',['slow','slow','slow']]]},
  redline:{pins:['runner','glass','anchor'],pows:['slow','quick','lantern'],on:['foul','glass','runner','anchor'],gear:['stand','hothouse','net','front','steady'],pol:'smart',rare:'foul',kit:[[6,'foul',['slow','slow','slow']]],base:[[6,'plain',['slow','slow','slow']]]},
  gutter: {pins:['gutter','edge','huddle','glass','tall'],pows:['head','quick','lantern','spark'],on:['channel','gutter','glass'],gear:['steady','hothouse'],pol:'gutter',rare:'channel',kit:[[8,'channel',[]]]},
  short:  {pins:['burner','huddle','crown','target'],pows:['spark','bomb','quick'],on:['crown','huddle'],gear:['chain','home','bell','steady'],pol:'smart',rare:'forfeit',kit:[[1,'forfeit',[]]]},
  dbl:    {pins:['echo','ringer','encore','gutter','tall','twin','huddle'],pows:['lantern','head','quick'],on:['echo','ringer','tall'],gear:['steady','hothouse'],pol:'smart',rare:'doubles',kit:[[4,'doubles',[]]]},
  vet:    {pins:['veteran','echo','grudge','huddle','twin'],pows:['head','quick','lantern'],on:['echo','veteran','huddle'],gear:['steady','hothouse'],pol:'smart',rare:'legacy',kit:[[4,'legacy',[]]]},
  action: {pins:['huddle','target','landslide','peg'],pows:['quick','head','kick','lantern'],on:['messenger','huddle'],gear:['livewood','steady'],pol:'smart',rare:'messenger',kit:[[0,'messenger',['quick']]],base:[[0,'plain',['quick']]]},
  rspot:  {pins:['crown','huddle'],pows:['spark','bomb','lantern'],on:['crown','huddle'],gear:['chain','front','bell','hothouse','steady'],pol:'strike',rare:'respot',kit:[[4,'respot',[]]]},
  hoard:  {pins:['runner','glass','anchor'],pows:['slow','quick','lantern','toll'],on:['glass','runner','anchor'],gear:['hothouse','stand','net','steady'],pol:'smart',rare:'prize',keep:25,kit:[[4,'prize',[]]]},
  ripen2: {pins:['runner','glass','anchor','tall'],pows:['slow','quick','lantern'],on:['glass','runner','anchor'],gear:['hothouse','net','steady'],pol:'smart',rare:'rake',kit:[[4,'rake',[]]]},
  crossdw:{pins:['runner','grudge','fuse','runaway'],pows:['quick','lantern','slow'],on:['dwood','breakaway','grudge'],gear:['rush','steady','overtime'],pol:'smart',rare:'dwood',kit:[[7,'breakaway',[]],[8,'dwood',['slow','slow','slow']]],base:[[7,'breakaway',[]],[8,'plain',['slow','slow','slow']]]},   // the full crossing build: Deadwood on top of a Breakaway
  loopch: {pins:['pennant','fuse','burner','glass','tall'],pows:['head','quick','lantern','spark'],on:['pennant','burner','fuse','glass'],gear:['steady','hothouse'],pol:'loop',hunt:'pennant',rare:'channel',kit:[[8,'channel',[]]]},   // Josh's run-20 gutter loop with a Channel standing at the back: do its two gutters now buy +4 Mult?
  wall2:  {pins:['anchor','king'],pows:['quick','head','lantern'],on:['anchor'],gear:['steady','hothouse'],pol:'smart',rare:'openf',kit:[[4,'openf',[]]]}};
const ARM=process.env.ARM||'with';if(process.env.POL&&PLANS[PLAN])PLANS[PLAN].pol=process.env.POL;   // POL: another policy for the plan (gutter1, gutter2: a Channel plan's gutters only on the game's first one or two balls)
const B=PLANS[PLAN];if(!B){console.log('no plan',PLAN);process.exit(1);}
if(B.rare){if(ARM==='without'){B.kit=B.base||[];}else if(!B.pins.includes(B.rare)&&B.rare!=='pocket')B.pins=B.pins.concat(B.rare);if(ARM!=='without'&&B.rare==='pocket')B.pows=B.pows.concat('pocket');}
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
let SEED=1;const rnd=()=>{SEED=(SEED*16807)%2147483647;return (SEED-1)/2147483646;};
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/?len='+LEN+(process.env.QS||''),beforeParse(w){w.Math.random=rnd;}});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var MBPL=${JSON.stringify(B)};var MBCAP=false,MBLASTB=null;const SA0=scoreAdv;
scoreAdv=function(fell,left,gear,ctx){const r=SA0(fell,left,gear,ctx);if(MBCAP){const q=typeof MB_LAST!=='undefined'&&MB_LAST?MB_LAST:null;MBLASTB={r,q};}return r;};
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/Math.sqrt(.5);}
function lines(){const a=[];for(let i=0;i<${NL};i++)a.push(ALLL[Math.floor(Math.random()*ALLL.length)]);return a;}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!!(s.ball&&s.ball.gutter)}),left,fell,n:fell.length};}
// smart: the line's score, minus what the advance after it costs, plus 1.2 x what standing pins gain (growth, a Deadwood's feed), plus a Breakaway's bank
function smartU(e){let fell=e.fell,left=e.left;if(!fell.length&&e.r&&run.rack.some(it=>it.t==='gutter'||it.t==='edge')){const gp=left.filter(p=>p.item.t==='gutter'||p.item.t==='edge');if(gp.length){gp.forEach(p=>{p.gfall=1;p.down=true;});fell=gp;left=left.filter(p=>!p.gfall);}}
  const T=BOSS&&BOSS.tent?{t:Object.assign({},BOSS.tent),p:BOSS.posts}:null;let st;try{st=advance(left,fell,()=>.5,g.frame+1,ruleCtx(e.r.strike&&!e.r.pocket));}finally{if(T){BOSS.tent=T.t;BOSS.posts=T.p;}}
  let gain=0;for(const q of st.kept){const o=left.find(p=>p.item===q.item);if(o)gain+=Math.max(0,q.v-o.v);}
  const K=st.kept.reduce((a,p)=>a+p.v,0);return e.r.score-st.cost+1.2*gain+(st.bank?.3*st.bank*K:0);}
function pickLine(pol){const sr=startRange();let best=null,bestS=null;const last=g.frame>=ballsLeftMax()-1;
  if(pol==='loop'&&g.frame<2&&!last&&run.rack.some(it=>it.t==='pennant')&&!(g.pen&&g.pen.size)){let gl=null;for(const L of lines()){if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.n){gl=L;break;}}if(gl)return gl;}   // the loop: gutter while the board doubles
  if(pol==='loop')pol=g.frame>=2?'greedy':'patient';
  if(/^gutter/.test(pol)){const C=g.pins.filter(p=>p.item.t==='channel'&&!p.down);const cap=C.length?(typeof chanCap==='function'?chanCap(Math.max(...C.map(p=>LVL(p.item)))):4+2*Math.max(...C.map(p=>LVL(p.item)))):0;
    if(C.length&&(g.chan||0)<cap&&g.frame<=ballsLeftMax()-3&&g.frame<(pol==='gutter1'?1:pol==='gutter2'?2:99)){let gl=null;for(const L of lines()){if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.n){gl=L;break;}}if(gl)return gl;}
    pol='smart';}
  for(const L of lines()){if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.r.pts&&!e.r.strike)continue;let u=e.r.score;
    if(pol!=='greedy'&&total()+e.r.score>=run.target)u=1e6+e.r.score;   // reaching the target ends the game: take it
    else if(pol==='smart'&&!last)u=smartU(e);
    else if(pol==='patient'&&!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear),0);u=e.r.score-(run.gear.stand?.5:1)*hot+1.2*gr;}
    if(pol==='strike'&&e.r.strike&&(!bestS||e.r.score>bestS.u))bestS={u:e.r.score,L};
    if(!best||u>best.u)best={u,L};}
  return (bestS||best||{L:[(sr[0]+sr[1])>>1,180,0]}).L;}
var MBBALLS=[];
function throwOne(pol){const L=pickLine(pol);g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  const before=total(),gi=run.game,ball=g.frame+1,tgt=run.target;MBCAP=true;MBLASTB=null;resolve();MBCAP=false;
  if(MBLASTB){const r=MBLASTB.r,q=MBLASTB.q;MBBALLS.push({g:gi,b:ball,s:r.score,p:r.pts,m:+r.m.toFixed(3),raw:q?q.raw:null,S:q?q.S:0,C:q?q.C:0,G:q?q.G:0,P:q?q.P:0,src:q?q.src:undefined,x:r.strike?1:0,t:tgt,bf:before,boss:BOSS?BOSS.name:'',cond:cond()||'',post:r.notes.filter(n=>/^(Late harvest|Flat rate|Low ceiling|Under )/.test(n)),fl:r.flat,mp:q?+q.m.toFixed(3):null,nt:r.notes.join('|')});}
  let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function placePin(o){const lv=LVQ_()&&!brkO(o)?run.rack.findIndex(it=>it.t===o.t&&LVL(it)<3):-1;let i=lv>=0?lv:run.rack.findIndex(it=>it.t==='plain');
  if(MBPL.random&&lv<0)i=Math.floor(Math.random()*run.rack.length);if(i<0)return false;
  if(lv<0&&!MBPL.random&&run.rack.some(it=>it.t===o.t)&&LVQ_()&&!brkO(o))return false;
  if(lv<0&&brkO(o)&&!MBPL.random){const j=run.rack.findIndex(it=>it.t==='plain'&&!pwOf(it).length);if(j>=0)i=j;}   // a breaking pin (?breaking=) goes on a bare plain pin when there is one   // a level-3 copy is already there
  shopPlacePin(o,i);return !!o.bought;}
function placePow(o){let i=o.t==='pocket'?run.rack.findIndex(it=>it.t==='king'&&!pwOf(it).includes('pocket')&&pwOf(it).length<3):-1;if(o.t==='pocket'&&i<0)return false;if(i<0)i=run.rack.findIndex(it=>MBPL.on&&MBPL.on.includes(it.t)&&pwOf(it).length<3);if(i<0)i=run.rack.findIndex(it=>it.t!=='plain'&&pwOf(it).length<3);if(i<0)i=run.rack.findIndex(it=>pwOf(it).length<3);
  if(MBPL.random)i=Math.floor(Math.random()*run.rack.length);if(i<0||pwOf(run.rack[i]).length>=3)return false;shopFitPow(o,i);return !!o.bought;}
function wants(o){if(${process.env.BRKSKIP?1:0}&&brkO(o))return false;if(${process.env.BRKANY?1:0}&&brkO(o)&&o.kind==='pin')return true;if(MBPL.random)return ['pin','pow','gear'].includes(o.kind)&&o.t!=='roof';
  return o.kind==='pin'&&MBPL.pins.includes(o.t)||o.kind==='pow'&&MBPL.pows.includes(o.t)||o.kind==='gear'&&MBPL.gear.includes(o.t);}
function shopBuy(depth){depth=depth||0;let guard=0;
  const keep=MBPL.keep&&run.rack.some(it=>it.t==='prize')?MBPL.keep:0;
  while(guard++<12){const c=run.offers.filter(o=>!o.bought&&run.cash-o.cost>=keep&&wants(o)&&!(o.kind==='gear'&&run.gear[o.t]));if(!c.length)break;
    if(MBPL.random&&Math.random()<.35)break;
    // pins first (the build), then gear, then powers; within a kind the plan's order
    const rank=o=>(o.kind==='pin'?0:o.kind==='gear'?1:2)*100+(MBPL.random?Math.random()*99:(o.kind==='pin'?MBPL.pins:o.kind==='pow'?MBPL.pows:MBPL.gear).indexOf(o.t));
    c.sort((a,b)=>rank(a)-rank(b));let done=false;
    for(const o of c){if(o.kind==='pin')done=placePin(o);else if(o.kind==='pow')done=placePow(o);else{if(o.kind==='ball')shopBuyBall(o);else shopBuyGear(o);done=!!o.bought;}if(done)break;}
    if(!done)break;}
  const hunting=MBPL.hunt&&!run.rack.some(it=>it.t===MBPL.hunt);
  if(!MBPL.random&&depth<2&&run.cash-keep>=2+run.rerolls+6&&(hunting||!run.offers.some(o=>!o.bought&&wants(o)))){shopReroll();shopBuy(depth+1);}}
`);
const out=[];function TL(){return +ev('TARGETS.length');}
for(let r=0;r<RUNS;r++){SEED=(SEED0+r)*7919%2147483647||1;ev('MBBALLS=[];newRun()');if(B.kit&&B.kit.length)ev(`(()=>{for(const [i,t,pw] of ${JSON.stringify(B.kit)})run.rack[i]={t,lv:1,pw:pw.slice()};startGame();})()`);const games=[];let res=null,guard=0;
  while(guard++<2000){const mode=ev('g.mode');
    if(mode==='aim'){ev(`throwOne('${B.pol}')`);continue;}
    if(!ev("document.getElementById('win').hidden")){games.push(JSON.parse(ev('JSON.stringify([run.game,total(),run.target])')));ev("document.getElementById('winNext').click()");ev('shopBuy()');ev("run.bought=true;skipAsk=true;document.getElementById('shopNext').click()");continue;}
    if(!ev("document.getElementById('over').hidden")){const x=JSON.parse(ev('JSON.stringify([run.game,total(),run.target,BOSS?BOSS.name:""])'));games.push(x.slice(0,3));res={won:x[1]>=x[2]&&x[0]===TL()-1,lostAt:x[1]>=x[2]?null:x[0],boss:x[3]};break;}
    break;}
  const rack=ev('rackText()'),gear=ev('gearNames()'),pen=+ev("run.rack.filter(it=>it.t==='pennant').length");
  const rec={plan:PLAN,arm:B.rare?ARM:'',seed:SEED0+r,won:res?res.won:false,lostAt:res?res.lostAt:null,boss:res?res.boss:'',reached:games.length?games[games.length-1][0]+1:0,len:TL(),targets:JSON.parse(ev('JSON.stringify(TARGETS)')),games,rack,gear,pen,balls:JSON.parse(ev('JSON.stringify(MBBALLS)')),mberr:+ev("typeof MB_ERR!=='undefined'?MB_ERR:-1")};
  out.push(rec);if(process.env.OUT)fs.appendFileSync(process.env.OUT,JSON.stringify(rec)+'\n');
  if(!process.env.QUIET)console.log(`run ${r+1} seed ${rec.seed} ${rec.won?'WON':'lost game '+(rec.lostAt+1)+' '+rec.boss} | ${rack} | ${gear} | best ball ${Math.max(0,...rec.balls.map(b=>b.s))} max Mult ${Math.max(0,...rec.balls.map(b=>b.m))}`);}
console.log(PLAN,'runs',RUNS,'won',out.filter(r=>r.won).length,'errors',errs.length,errs[0]||'');process.exit(0);},200);
