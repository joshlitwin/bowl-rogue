// The game's fingerprint, for cleanups that must not change it (20 December cleanup audit). Plays whole runs of the game (labs/first-run-guide/,
// the page the cover's Play opens) under jsdom, with Math.random, Date.now and performance.now made repeatable and requestAnimationFrame never run,
// so the same page gives the same runs every time. Each ball it picks the best of a fixed set of lines with the page's own physics and scoring
// (no needle noise), throws it, and steps the advance; in the shop it buys the first pin it can afford onto a plain spot, or levels a pin it holds;
// at the prize machine it walks away. It writes one line per ball and per shop (game, ball, points, total, cash, rack) and prints a hash of it all.
// Run it before and after a change: the same hash means the rules, the shop and the money came out the same in every ball of every run.
// It does not look at the screen: pair it with tools/first-run-guide-auto.js and tools/release/check.js.
// Each run's random draws start from a seed of their own (run number), so a change in what the page draws while it loads doesn't shift them.
// usage: node tools/game-trace.js [runs=3] [out=/tmp/game-trace.txt]   env PAGE=path (another copy), QS='&diff=2' (added to the query)
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path'),crypto=require('crypto');
const PAGE=process.env.PAGE||path.join(__dirname,'../../labs/first-run-guide/index.html');
const RUNS=+(process.argv[2]||3),OUT=process.argv[3]||'/tmp/game-trace.txt';
const html=fs.readFileSync(PAGE,'utf8');const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'+(process.env.QS||''),
  beforeParse(w){let a=0x2f6b1d;w.__reseed=n=>{a=0x2f6b1d+n;};w.Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    let clock=1797000000000;w.Date.now=()=>(clock+=7);let pn=0;w.performance.now=()=>(pn+=16);w.requestAnimationFrame=()=>0;w.cancelAnimationFrame=()=>{};}});
const ev=s=>dom.window.eval(s);const lines=[];const vis=id=>ev(`(function(){const e=document.getElementById('${id}');return !!e&&!e.hidden;})()`);
setTimeout(()=>{
ev(require('../grown-planner.js')(24));ev(`
var TRL=[];for(let sx=90;sx<=270;sx+=30)for(let ex=100;ex<=260;ex+=16)for(let b=-60;b<=60;b+=60)TRL.push([sx,ex,b]);
function trEval(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});}
function trThrow(){const sr=startRange();let best=null;for(const L of TRL){if(L[0]<sr[0]||L[0]>sr[1])continue;const r=trEval(L);if(!best||r.score>best.u)best={u:r.score,L};}
  const L=(best||{L:[180,180,0]}).L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();
  let j=0;while(g.sim&&!g.sim.done&&j++<3000)tick(g.sim);resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);return L.join(',');}
trThrow=function(){const t=throwOne('plan');return 'p'+t.n};
function trShop(){let n=0,out=[];for(let guard=0;guard<8;guard++){let done=false;
  for(let oi=0;oi<(run.pinOffers||[]).length&&!done;oi++){const o=run.pinOffers[oi];if(!o||o.bought||run.cash<o.cost)continue;
    let i=run.rack.findIndex(it=>it.t==='plain');if(i<0)i=run.rack.findIndex(it=>it.t===o.t&&LVL(it)<3);if(i<0)continue;
    const r=shopPlacePin(oi,i);if(r==='Buy'||r==='Level up'||r===undefined||typeof r==='object'||r==='ok'){out.push(o.t+'@'+i+':'+r);done=true;n++;}else out.push(o.t+'@'+i+':'+r);}
  if(!done)break;}return out.join(' ');}
function trState(){return JSON.stringify({g:run.game,f:g.frame,t:total(),tgt:run.target,cash:run.cash,rack:rackText()});}
`);
let guard=0;
for(let r=0;r<RUNS;r++){ev(`__reseed(${r+(+process.env.OFF||0)})`);ev(`newRun(6);R0=${1000+(r+(+process.env.OFF||0))*7919}`);   // each run starts from its own seed, so draws made while the page loads don't shift the runs
  lines.push('run '+(r+1)+' '+ev('trState()'));let n=0;
  while(guard++<4000){
    if(vis('lenSheet')){ev(`document.getElementById('lenGo').click()`);continue;}
    const mode=ev('g.mode');
    if(!vis('win')&&!vis('shop')&&!vis('claw')&&!vis('over')&&!vis('champ')&&mode==='aim'){const L=ev('trThrow()');lines.push('ball '+(++n)+' ['+L+'] '+ev('trState()'));continue;}
    if(vis('win')){lines.push('win '+ev('trState()'));ev(`document.getElementById('winNext').click()`);continue;}
    if(vis('claw')){lines.push('claw '+ev(`JSON.stringify((run.claw.prizes||[]).map(p=>p.kind+':'+p.t))`));ev('clawDone()');continue;}
    if(vis('shop')){lines.push('shop offers '+ev(`(run.pinOffers||[]).map(o=>o.t+'$'+o.cost).join(' ')`)+' | bought '+ev('trShop()')+' '+ev('trState()'));
      ev(`run.bought=true;skipAsk=true;document.getElementById('shopNext').click()`);if(vis('shop')){lines.push('stuck in the shop');break;}continue;}
    if(vis('over')||vis('champ')){lines.push((vis('champ')?'champ ':'over ')+ev('trState()'));ev(`['over','champ'].forEach(k=>document.getElementById(k).hidden=true)`);break;}
    lines.push('stuck '+mode+' '+ev('trState()'));break;}}
const txt=lines.join('\n')+'\n';fs.writeFileSync(OUT,txt);
console.log(lines.filter(l=>/^(run|over|champ|stuck)/.test(l)).join('\n'));
console.log('balls',lines.filter(l=>l.startsWith('ball')).length,'shops',lines.filter(l=>l.startsWith('shop')).length,'hash',crypto.createHash('sha1').update(txt).digest('hex').slice(0,12),'errors',errs.length);
if(errs.length)console.log(errs.slice(0,3).join('\n'));process.exit(errs.length||lines.some(l=>l.startsWith('stuck'))?1:0);},300);
