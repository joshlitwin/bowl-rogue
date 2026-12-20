var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Balls-into-gear balance bot: the five pieces that stopped being balls (Rush, Brake, Toll, Sweep, Seed), each against the bare kit,
// through the game's own code (jsdom). It runs on the page from before the move (the piece is a ball, in hand all game) and on the page after
// (the piece is gear, always on), so the two can be laid side by side. Method and kits are those of tools/balls-bot.js (the audit's bot).
// usage: node tools/ballsgame-bot.js [games=40] [lines=48] [sig=60] [filter]     env PAGE (default the game), GAME (game index, default 3), STYLES (comma list)
// Game conditions off, no boss, targets off (all ten balls thrown). "+-" is two standard errors of the difference from the bare kit.
// rows:
//   bare           the kit with the house ball and nothing added
//   rush, toll, sweep, seed   the piece on all game (before: the ball in hand every throw; after: the gear owned)
//   brake first    Brake used on the game's first ball (before: what the ball did if it never left the hand)
//   brake timed    Brake used on the throw where it gains 10 points or more by the harvest scoring (before: swapped in for that throw; after: the button pressed)
//   rush+toll      both at once: only possible after the move (two balls could not be in hand together)
//   reactive, seed+reactive   strike kit only: the ball alone, and (after only) Seed as gear with the Reactive ball in hand
//   seed first N   strike kit, after only, and not a rule in the game: what Seed would be worth if it worked only on a game's first N strikes (the bot takes the gear
//                  away after the Nth strike and gives it back for the next game). A number for the "new price or a limit" choice
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const page=path.resolve(__dirname,'..',process.env.PAGE||'labs/advancing-ten-pin/index.html');
const GAMES=+(process.argv[2]||40),NL=+(process.argv[3]||48),SIG=+(process.argv[4]||60),FILTER=(process.argv[5]||'').toLowerCase(),GI=+(process.env.GAME||3);
const STYLES=(process.env.STYLES||'strike,harvest,hold,plain').split(',');
const P=t=>({t,pw:[]}),W=(t,...pw)=>({t,pw});
const BASE={strike:{pol:'strike',gear:{chain:1},rack:[W('plain','spark'),P('crown'),P('crown'),P('huddle'),W('plain','spark'),P('plain'),P('plain'),W('plain','bomb'),P('plain'),P('plain')]},
 harvest:{pol:'harvest',gear:{hothouse:1},rack:[W('plain','head'),W('plain','quick'),W('plain','quick'),P('plain'),P('crowd'),W('plain','lantern'),P('plain'),P('plain'),P('plain'),P('plain')]},
 hold:{pol:'harvest',gear:{hothouse:1},rack:[W('plain','head'),P('plain'),P('plain'),P('plain'),P('crowd'),P('plain'),W('anchor','rent'),W('anchor','rent','lantern'),W('anchor','quick'),P('anchor')]},
 plain:{pol:'harvest',gear:{},rack:[0,1,2,3,4,5,6,7,8,9].map(()=>P('plain'))}};
const rows=[];
for(const s of STYLES){rows.push({style:s,name:'bare',on:[]});
  for(const p of ['rush','toll','sweep','seed'])rows.push({style:s,name:p,on:[p]});
  rows.push({style:s,name:'brake first',on:['brake'],brake:'first'},{style:s,name:'brake timed',on:['brake'],brake:'timed'},{style:s,name:'rush+toll',on:['rush','toll'],newOnly:1});
  if(s==='strike')rows.push({style:s,name:'reactive',on:[],ball:'reactive'},{style:s,name:'seed+reactive',on:['seed'],ball:'reactive',newOnly:1},
    {style:s,name:'seed first 1',on:['seed'],seedN:1,newOnly:1},{style:s,name:'seed first 2',on:['seed'],seedN:2,newOnly:1},{style:s,name:'seed first 2+reactive',on:['seed'],seedN:2,ball:'reactive',newOnly:1});}
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,600)));
const dom=new JSDOM(fs.readFileSync(page,'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var NEWPAGE=typeof ruleCtx==='function';   // after the move the game builds the advance's rules itself (ruleCtx) and the five pieces are gear
var GID=NEWPAGE&&typeof MOVED==='object'?MOVED:{rush:'rush',brake:'brake',toll:'toll',sweep:'sweep',seed:'seed'};
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var BRAKE_MIN=10,K=null,BRAKEON=false;
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/Math.sqrt(.5);}
const strikesNow=()=>g.frames.flatMap(f=>f.marks||[]).filter(m=>m==='X').length;
const has=p=>K.on.includes(p)&&!(p==='seed'&&K.seedN&&strikesNow()>=K.seedN);
function ctxNow(){return{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),sweep:has('sweep')};}
function actx(strike){const c={gear:run.gear,netUsed:g.netUsed,rush:has('rush'),brake:BRAKEON&&!g.brakeUsed,toll:has('toll'),seed:has('seed'),strike};if(NEWPAGE){const r=ruleCtx(strike);if(c.toll)c.toll=r.toll;if(c.seed)c.seed=r.seed;}return c;}   // after the move the bot looks ahead with the game's own limits (Deep net three a game, Seed twice)
var SIMC=new Map();
function evalLine(L){const key=L.join();let c=SIMC.get(key);
  if(!c){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
    c={fell:pins.filter(p=>p.down),left:pins.filter(p=>!p.down)};SIMC.set(key,c);}
  return{r:scoreAdv(c.fell,c.left,run.gear,ctxNow()),left:c.left,fell:c.fell};}
function look(e,last){if(last)return e.r.score;
  const st=advance(e.left,e.fell,()=>.5,g.frame+1,actx(e.r.strike));
  let gr=0;const before=new Map(e.left.map(p=>[p.item,p.v]));for(const p of st.kept)gr+=p.v-(before.get(p.item)||0);
  return e.r.score-st.cost+1.2*gr+.5*st.fresh.reduce((a,p)=>a+p.v,0);}
function sample(){const sr=startRange(),out=[];for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(Math.random()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;out.push(L);}return out;}
function pickLine(pol,Ls){let best=null,bestS=null;const last=g.frame>=ballsLeftMax()-1;
  for(const L of Ls){const e=evalLine(L);if(!e.r.pts&&!e.r.strike)continue;const u=look(e,last);
    if(pol==='strike'&&e.r.strike&&(!bestS||e.r.score>bestS.s))bestS={u,L,s:e.r.score};
    const key=pol==='strike'?e.r.score:u;if(!best||key>best.key)best={key,u,L,s:e.r.score};}
  return bestS||best||{L:[180,180,0],s:0,u:0};}
var M={},CSEEN={};
// put the row's pieces where this page keeps them: before the move a rule piece is the ball in hand; after it is gear
function dress(){if(NEWPAGE){for(const p of K.on)run.gear[GID[p]]=true;run.hook=K.ball||null;run.ball=K.ball||'house';}
  else{const b=K.on[0]||K.ball||'house';run.hook=b==='house'?null:b;run.ball=b;}applyKit();}
function setBrake(on){BRAKEON=on;if(NEWPAGE)g.brake=on;else{run.ball=on?'brake':'house';applyKit();}}
function throwOne(){SIMC.clear();if(K.seedN&&NEWPAGE){if(has('seed'))run.gear[GID.seed]=true;else delete run.gear[GID.seed];}const Ls=sample();let Pk;
  if(has('brake')&&!g.brakeUsed){
    if(K.brake==='first'){setBrake(true);Pk=pickLine(K.pol,Ls);}
    else{setBrake(false);const a=pickLine(K.pol,Ls);setBrake(true);const b=pickLine(K.pol,Ls);
      const st=K.pol==='strike'&&(a.s>b.s||a.s<b.s),sa=st?a.s:a.u,sb=st?b.s:b.u,need=g.frame<ballsLeftMax()-2?BRAKE_MIN:0;
      if(sb>sa+need+1e-9){Pk=b;M.braked++;}else{setBrake(false);Pk=a;}}}
  else{if(has('brake'))setBrake(false);Pk=pickLine(K.pol,Ls);}
  M.throws++;
  const L=Pk.L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;LOG.length=0;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  resolve();{const r=LOG[0];M.cost+=(r&&r.cost)||0;}let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function oneGame(k){K=k;BRAKEON=false;run.game=${GI};run.conds={[${GI}]:null};dress();startGame();BOSS=null;run.target=1e9;CSEEN[String(cond())]=1;
  while(g.mode==='aim')throwOne();return{t:total(),x:g.frames.flatMap(f=>f.marks||[]).filter(m=>m==='X').length};}
`);
const NEW=ev('NEWPAGE');
console.log(`${NEW?'AFTER the move (pieces are gear)':'BEFORE the move (pieces are balls, in hand all game)'}: games ${GAMES} per row, lines ${NL}, timing spread ${SIG} ms, game index ${GI}, conditions off, targets off (all ten balls thrown), page ${path.relative(path.join(__dirname,'..'),page)}`);
console.log('style    row                     mean   sd   se  vs bare (+-2se)   strikes  breakcost');
const bare={};
for(const R of rows){if(R.newOnly&&!NEW)continue;const K=Object.assign({},BASE[R.style],R),name=R.style+' '+R.name;if(FILTER&&!name.includes(FILTER)&&R.name!=='bare')continue;
  ev(`newRun();run.rack=${JSON.stringify(K.rack)}.map(x=>Object.assign({lv:1,pw:[]},x));run.gear=${JSON.stringify(K.gear||{})};M={cost:0,throws:0,braked:0};`);
  const ts=[],xs=[];for(let i=0;i<GAMES;i++){const r=JSON.parse(ev(`JSON.stringify(oneGame(${JSON.stringify(K)}))`));ts.push(r.t);xs.push(r.x);}
  const m=JSON.parse(ev('JSON.stringify(M)'));const mean=ts.reduce((a,b)=>a+b,0)/ts.length,sd=Math.sqrt(ts.reduce((a,b)=>a+(b-mean)**2,0)/(ts.length-1||1)),se=sd/Math.sqrt(ts.length);
  if(R.name==='bare')bare[R.style]={mean,se};const h=bare[R.style];
  const d=R.name==='bare'?'':((mean-h.mean>=0?'+':'')+Math.round(mean-h.mean)+' +-'+Math.round(2*Math.hypot(se,h.se)));
  console.log(R.style.padEnd(8),R.name.padEnd(22),String(Math.round(mean)).padStart(5),String(Math.round(sd)).padStart(4),String(Math.round(se)).padStart(4),' ',d.padEnd(16),(xs.reduce((a,b)=>a+b,0)/GAMES).toFixed(1).padStart(6),(m.cost/GAMES).toFixed(1).padStart(10),R.brake==='timed'?' braked '+(m.braked/GAMES).toFixed(2)+' a game':'');}
console.log('game conditions met (should be null only):',ev('Object.keys(CSEEN).join()'));
if(errs.length)console.log('errors',errs.length,errs[0]);process.exit(0);},300);
