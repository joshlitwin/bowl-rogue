var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The boss pool (3 December, evening): every boss against five racks built like Josh's real runs, in a level-3 boss game (game 9, beat 260).
// Each rack plays N games per boss through the real page code (jsdom), with no target (all ten balls, or seven under Early close), choosing each ball
// from a random sample of LINES lines by the rack's policy (strike: the best strike, else the best score; patient: score now plus growth, minus hot pins),
// thrown with a timing spread of 60 ms. Output: mean total per rack and boss, the share of games over 260, and each boss against no boss.
// usage: node tools/boss-pool-bot.js [games=4] [lines=150] [rack,rack...]   racks: strike wall twice pennant harvest
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');
const N=+(process.argv[2]||4),NL=+(process.argv[3]||150),ONLY=process.argv[4]?process.argv[4].split(','):null;
const RACKS={
  strike:{pol:'strike',pins:{0:'crown',1:'crown',2:'crown'},pows:{0:['spark'],1:['spark'],3:['quick'],4:['quick']},gear:['chain','home']},
  wall:{pol:'patient',pins:{0:'anchor',1:'anchor',2:'anchor',3:'anchor',4:'anchor',5:'anchor',6:'anchor',7:'anchor',8:'king',9:'king'},pows:{0:['quick','head'],1:['lantern'],2:['quick'],3:['head']},gear:[]},
  twice:{pol:'patient',pins:{0:'crown',1:'twin',4:'echo',5:'encore',7:'ringer',8:'ringer'},pows:{1:['quick'],2:['head','lantern','quick'],3:['lantern'],4:['lantern'],5:['lantern']},gear:[]},
  pennant:{pol:'patient',pins:{0:'fuse',1:'veteran',2:'mirror',3:'grudge',4:'encore',5:'fuse',6:'pennant',7:'furnace',8:'anchor',9:'king'},pows:{0:['head','head'],4:['lantern','lantern'],8:['quick','quick'],9:['spark','head']},gear:['seed']},
  harvest:{pol:'patient',pins:{0:'crowd',3:'crown',5:'huddle',6:'huddle'},pows:{1:['rent'],2:['rent'],4:['quick'],7:['lantern'],8:['head']},gear:['rebound']}};
const vc=new VirtualConsole();const errs=[];vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/?len=4'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
function gauss(){let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/Math.sqrt(.5);}
function lines(){const a=[];for(let i=0;i<${NL};i++)a.push(ALLL[Math.floor(Math.random()*ALLL.length)]);return a;}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!fell.length}),left};}
function pickLine(pol){const sr=startRange();let best=null,bestS=null;const last=g.frame>=ballsLeftMax()-1;
  for(const L of lines()){if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);let u=e.r.score;
    if(pol==='patient'&&!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0)*(BOSS&&BOSS.steep||1),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear),0);u=e.r.score-hot+1.2*gr;}
    if(pol==='strike'&&e.r.strike&&(!bestS||e.r.score>bestS.u))bestS={u:e.r.score,L};
    if(!best||u>best.u)best={u,L};}
  return (bestS||best||{L:[sr[0]+sr[1]>>1,180,0]}).L;}
function throwOne(pol){const L=pickLine(pol);g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*60*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}
function setRack(R){newRun();for(let i=0;i<10;i++)run.rack[i]=newItem('plain');for(const i in R.pins)run.rack[i]=newItem(R.pins[i]);for(const i in R.pows)run.rack[i].pw=R.pows[i].slice();
  run.gear={};for(const k of R.gear)run.gear[k]=true;}
function playGame(R,boss){setRack(R);run.game=boss?8:7;if(boss)run.bosses=['quota','sweep',boss,'cold'];startGame();if(!document.getElementById('intro').hidden)document.getElementById('intro').hidden=true;
  run.cond=null;const tgt=260;run.target=1e9;let k=0;while(g.mode==='aim'&&k++<12)throwOne(R.pol);return total();}
`);
const keys=JSON.parse(ev('JSON.stringify(Object.keys(BOSSES))'));
const racks=Object.keys(RACKS).filter(r=>!ONLY||ONLY.includes(r));const out={};
for(const rk of racks){out[rk]={};const R=JSON.stringify(RACKS[rk]);
  for(const b of [''].concat(keys)){const a=[];for(let i=0;i<N;i++)a.push(ev(`playGame(${R},'${b}')`));out[rk][b||'none']=a;process.stderr.write('.');}
  process.stderr.write(rk+'\n');}
const mean=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
console.log(`Boss pool bot: ${N} games per rack and boss, ${NL} lines a ball, game 9 (beat 260), no target. Each cell: mean total (share over 260), and against no boss.`);
console.log(['boss'.padEnd(16)].concat(racks.map(r=>r.padStart(18))).join(''));
for(const b of ['none'].concat(keys)){const name=b==='none'?'(no boss)':JSON.parse(ev(`JSON.stringify(BOSSES['${b}'].name)`));
  console.log([name.padEnd(16)].concat(racks.map(r=>{const a=out[r][b],m=mean(a),w=Math.round(100*a.filter(x=>x>=260).length/a.length),base=mean(out[r].none),d=b==='none'?'':` ${m>=base?'+':''}${Math.round(100*(m-base)/Math.max(1,base))}%`;return `${m} (${w}%)${d}`.padStart(18);})).join(''));}
if(errs.length)console.log('page errors:\n'+errs.slice(0,5).join('\n'));
process.exit(0);},300);
