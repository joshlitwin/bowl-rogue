var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Balls Audit bot: fixed-kit games with each ball against the house ball, through the game's own code (jsdom).
// It differs from ideas-bot.js in two ways: the harvest policy scores a line by running the game's own advance() with the ball's rule
// (so it knows what Toll, Rush, Brake and Seed do to the next board), and a kit can swap balls before each throw.
// usage: node tools/balls-bot.js [games=40] [lines=90] [sig=60] [filter]      env PAGE, GAME (game index for the look, default 3), STYLES (comma list)
// Game conditions are switched off: the game draws one condition per game index per run, so without this every row would sit under one random condition.
//   filter: only run rows whose name contains this text (e.g. "toll" or "strike")
// styles (three fixed kits from docs/design/pieces-lab/model/kits-round2.js, plus a plain rack):
//   strike   strike kit, takes the best-scoring strike line if one is found, else the best-scoring line
//   harvest  harvest kit, score - break-through cost + 1.2 x growth of the pins left standing + 0.5 x value of the pins that come back
//   hold     hold kit (four Anchors on the back row), same harvest scoring
//   plain    ten plain pins, no gear, harvest scoring (a first-shop purchase)
// hand policies:
//   always   the ball stays in hand all game (what the bots did before)
//   swap     before each throw, try both balls on the same sampled lines and take the one whose best line scores higher by the harvest scoring
//            (Brake is only spent when it gains BRAKE_MIN points or more)
//   lines2   house ball only, twice the lines sampled: the control for swap rows of balls that hit differently (two balls give the bot twice the options to search)
//   due      Toll only: Toll in hand when a pin stands on the front row, house ball otherwise (what Josh did in one run)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const page=path.resolve(__dirname,'..',process.env.PAGE||'labs/advancing-ten-pin/index.html');
const GAMES=+(process.argv[2]||40),NL=+(process.argv[3]||90),SIG=+(process.argv[4]||60),FILTER=(process.argv[5]||'').toLowerCase(),GI=+(process.env.GAME||3);
const STYLES=(process.env.STYLES||'strike,harvest,hold,plain').split(',');
const P=t=>({t,pw:[]}),W=(t,...pw)=>({t,pw});
const BASE={strike:{pol:'strike',gear:{chain:1},rack:[W('plain','spark'),P('crown'),P('crown'),P('huddle'),W('plain','spark'),P('plain'),P('plain'),W('plain','bomb'),P('plain'),P('plain')]},
 harvest:{pol:'harvest',gear:{hothouse:1},rack:[W('plain','head'),W('plain','quick'),W('plain','quick'),P('plain'),P('crowd'),W('plain','lantern'),P('plain'),P('plain'),P('plain'),P('plain')]},
 hold:{pol:'harvest',gear:{hothouse:1},rack:[W('plain','head'),P('plain'),P('plain'),P('plain'),P('crowd'),P('plain'),W('anchor','rent'),W('anchor','rent','lantern'),W('anchor','quick'),P('anchor')]},
 plain:{pol:'harvest',gear:{},rack:[0,1,2,3,4,5,6,7,8,9].map(()=>P('plain'))}};
const BALLS=['house','big','small','plastic','reactive','drop','rush','brake','toll','sweep','seed'];
const RULE=['rush','brake','toll','sweep','seed'];
const rows=[];
for(const s of STYLES)for(const b of BALLS){rows.push({style:s,ball:b,hand:'always'});if(b==='house')rows.push({style:s,ball:b,hand:'lines2'});if(b!=='house')rows.push({style:s,ball:b,hand:'swap'});if(b==='toll')rows.push({style:s,ball:b,hand:'due'});}
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,600)));
const dom=new JSDOM(fs.readFileSync(page,'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var BRAKE_MIN=10;
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/Math.sqrt(.5);}
function ctxNow(){return{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),sweep:run.ball==='sweep'};}
function inHand(b){run.ball=b;applyKit();}
var SIMC=new Map();const physKey=b=>['big','small','plastic','reactive','drop'].includes(b)?b:'house';   // rule balls hit exactly as the house ball does, so one simulation serves both
function evalLine(L){const key=physKey(run.ball)+'|'+L.join();let c=SIMC.get(key);
  if(!c){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
    c={fell:pins.filter(p=>p.down),left:pins.filter(p=>!p.down)};SIMC.set(key,c);}
  return{r:scoreAdv(c.fell,c.left,run.gear,ctxNow()),left:c.left,fell:c.fell};}
// the harvest scoring, from the game's own advance() under the rule of the ball in hand
function look(e,last){if(last)return e.r.score;
  const st=advance(e.left,e.fell,()=>.5,g.frame+1,{gear:run.gear,netUsed:g.netUsed,rush:run.ball==='rush',brake:run.ball==='brake'&&!g.brakeUsed,toll:run.ball==='toll',seed:run.ball==='seed',strike:e.r.strike});
  let gr=0;const before=new Map(e.left.map(p=>[p.item,p.v]));for(const p of st.kept)gr+=p.v-(before.get(p.item)||0);
  return e.r.score-st.cost+1.2*gr+.5*st.fresh.reduce((a,p)=>a+p.v,0);}
function sample(){const sr=startRange(),out=[];for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(Math.random()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;out.push(L);}return out;}
function pickLine(pol,Ls){let best=null,bestS=null;const last=g.frame>=ballsLeftMax()-1;
  for(const L of Ls){const e=evalLine(L);if(!e.r.pts&&!e.r.strike)continue;const u=look(e,last);
    if(pol==='strike'&&e.r.strike&&(!bestS||e.r.score>bestS.s))bestS={u,L,s:e.r.score};
    const key=pol==='strike'?e.r.score:u;if(!best||key>best.key)best={key,u,L,s:e.r.score};}
  return bestS||best||{L:[180,180,0],s:0,u:0};}
var M={},CSEEN={};
function throwOne(K){SIMC.clear();let Ls=sample(),P;if(K.hand==='lines2')Ls=Ls.concat(sample());
  if(K.hand==='swap'){inHand('house');const a=pickLine(K.pol,Ls);inHand(K.ball);const b=pickLine(K.pol,Ls);
    const sa=K.pol==='strike'&&(a.s>b.s||a.s<b.s)?a.s:a.u,sb=K.pol==='strike'&&(a.s>b.s||a.s<b.s)?b.s:b.u;
    const need=K.ball==='brake'&&!g.brakeUsed&&g.frame<ballsLeftMax()-2?BRAKE_MIN:0;
    if(sb>sa+need+1e-9){P=b;}else{inHand('house');P=a;}}
  else if(K.hand==='due'){inHand(g.pins.some(p=>p.k===LK())?K.ball:'house');P=pickLine(K.pol,Ls);}
  else{inHand(K.ball);P=pickLine(K.pol,Ls);}
  M.throws++;if(run.ball!=='house')M.hook++;
  const L=P.L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;LOG.length=0;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  resolve();{const r=LOG[0];M.cost+=(r&&r.cost)||0;M.broke+=(r&&r.cost)?1:0;}let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function oneGame(K){run.game=${GI};run.conds={[${GI}]:null};run.hook=K.ball==='house'?null:K.ball;inHand(K.ball);startGame();BOSS=null;run.target=1e9;CSEEN[String(cond())]=1;
  while(g.mode==='aim')throwOne(K);return{t:total(),x:g.frames.flatMap(f=>f.marks||[]).filter(m=>m==='X').length};}
`);
console.log(`games ${GAMES} per row, lines ${NL}, timing spread ${SIG} ms, game index ${GI}, targets off (all ten balls thrown), page ${path.relative(path.join(__dirname,'..'),page)}`);
console.log('style    ball      hand    mean   sd   se  vs house (+-2se)  strikes  breakcost  hook-in-hand');
const house={};
for(const R of rows){const K=Object.assign({},BASE[R.style],R),name=R.style+' '+R.ball+' '+R.hand;if(FILTER&&!name.includes(FILTER)&&!(R.ball==='house'&&R.hand==='always'))continue;
  ev(`newRun();run.rack=${JSON.stringify(K.rack)}.map(x=>Object.assign({lv:1,pw:[]},x));run.gear=${JSON.stringify(K.gear||{})};M={cost:0,broke:0,throws:0,hook:0};`);
  const ts=[],xs=[];for(let i=0;i<GAMES;i++){const r=JSON.parse(ev(`JSON.stringify(oneGame(${JSON.stringify(K)}))`));ts.push(r.t);xs.push(r.x);}
  const m=JSON.parse(ev('JSON.stringify(M)'));const mean=ts.reduce((a,b)=>a+b,0)/ts.length,sd=Math.sqrt(ts.reduce((a,b)=>a+(b-mean)**2,0)/(ts.length-1||1)),se=sd/Math.sqrt(ts.length);
  if(R.ball==='house'&&R.hand==='always')house[R.style]={mean,se};const h=house[R.style];
  const d=R.ball==='house'&&R.hand==='always'?'':((mean-h.mean>=0?'+':'')+Math.round(mean-h.mean)+' +-'+Math.round(2*Math.hypot(se,h.se)));
  console.log(R.style.padEnd(8),R.ball.padEnd(9),R.hand.padEnd(7),String(Math.round(mean)).padStart(4),String(Math.round(sd)).padStart(4),String(Math.round(se)).padStart(4),' ',d.padEnd(16),(xs.reduce((a,b)=>a+b,0)/GAMES).toFixed(1).padStart(6),(m.cost/GAMES).toFixed(1).padStart(10),(Math.round(m.hook/m.throws*100)+'%').padStart(9));}
console.log('game conditions met (should be null only):',ev('Object.keys(CSEEN).join()'));
if(errs.length)console.log('errors',errs.length,errs[0]);process.exit(0);},300);
