// Page-side planner for tools/grown-bot.js (Grown pins lab, 11 December). Exported as source text and evaluated inside the page (jsdom), so it calls the
// page's own physics (newSim/tick), scoring (scoreAdv) and advance on copies of the board; it never changes a rule.
// Before each ball it searches candidate lines (aimed at each standing pin from three starts, two gutter lines, random lines), simulates each on a copy
// of the board, scores it, advances the copy with the page's advance(), then looks a few balls ahead without physics (each later ball either chips one pin
// or misses) to value the board left behind by the plan's goal. The best few lines are re-simulated with the throw's own drift on either side, so a
// line that only works when thrown perfectly loses to one that holds up. The throw itself keeps today's noise (60 ms timing spread).
// knobs (window.PLAN): f harvest share of a ripe board one ball can take; T look-ahead balls; NR random lines; gut gutter lines on/off; key per-plan.
module.exports=(NL)=>`
var PLAN={f:.85,T:1,NR:${NL},gut:true,disc:.93,kingP:1};
var _adv=advance;var LASTST=null;advance=function(){const st=_adv.apply(this,arguments);LASTST=st;return st;};   // observes the real advance (Fuse, Rake, Deadwood) for the key-move counts
var R0=1;function rr(){R0=(R0*16807)%2147483647;return (R0-1)/2147483646;}
function gauss(){let u=0;for(let i=0;i<6;i++)u+=rr();return (u-3)/Math.sqrt(.5);}
function lrnd(){let q=4242;return()=>{q=(q*16807)%2147483647;return (q-1)/2147483646;};}
function cpPins(P){return P.map(p=>Object.assign({},p,{vx:0,vy:0}));}
// the drift a throw gets on this line (throwBall: the needle's error past the green zone moves the aim by up to 70)
function drift(L){const hz=T.speed*(1+T.risk*Math.abs(L[2])/T.bend)*POW[g.power].needle,z=Math.min(.6,T.win/1000*4*hz),sd=.06*4*hz;const n=1.8*sd;return n>z?(n-z)/(1-z)*70:0;}
function fellOf(pins){return{fell:pins.filter(p=>p.down),left:pins.filter(p=>!p.down)};}
// one ball on a copy: score, then (unless the game ends) advance; mirrors resolve()
function outcome(pins,gut){let {fell,left}=fellOf(pins);const gutN1=(g.gutN||0)+(gut&&!fell.length?1:0);
  const r=scoreAdv(fell,left,run.gear,{gutter:gut,chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),cashLeft:(typeof fareCap==='function'?fareCap():3)-run.tips,saveLeft:0,gutLeft:TUNE.gutterN-(g.gutN||0)});
  let fellB=fell,leftB=left;if(!fell.length&&gut){const gp=left.filter(p=>isT(p.item,'gutter')&&gutN1<=TUNE.gutterN||isT(p.item,'edge'));if(gp.length){gp.forEach(p=>{p.gfall=1;p.down=true;});fellB=gp;leftB=left.filter(p=>!p.gfall);}}
  // a gutter ball costs two frames (its own and the next), one with the Gutter guard or a standing Gutter or Edge pin (19 December: the planner used to count it as one)
  const burn=typeof GUT2!=='undefined'&&GUT2&&!run.gear.guard&&gut&&!fell.length&&g.frame<ballsLeftMax()-1&&!(typeof gutKeep==='function'&&gutKeep(left));
  const o={score:r.score,cost:0,net:r.score,r,fell,left,gut,strike:r.strike,burn};const sofar=total()+r.score;
  if(g.frame+(burn?1:0)>=ballsLeftMax()-1||run.target>0&&sofar>=run.target){o.last=true;o.win=sofar>=run.target;return o;}
  const b0=g.burnt,burnt0=new Set(g.burnt||[]);g.burnt=new Set(burnt0);for(const p of fell)if(OUTK.some(k=>isT(p.item,k))&&!rakeBack(p.item,g.rake1)&&!p.gfall)g.burnt.add(p.item);
  const ctx=Object.assign(ruleCtx(r.strike),{burnt0,burn});let st;try{st=_adv(leftB,fellB,lrnd(),g.frame+1,ctx);}finally{o.burnt=g.burnt;g.burnt=b0;}
  o.st=st;o.cost=st.cost;o.net=r.score-st.cost;if(run.target>0&&total()+o.net>=run.target){o.last=true;o.win=true;}return o;}
function simLine(L,dx){const pins=cpPins(g.pins);const s=newSim(pins,makePath(L[0],L[1]+(dx||0),L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);return outcome(pins,!!(s.ball&&s.ball.gutter));}
// a ripe board's harvest worth (one ball): the worths, with the plan pins that multiply a harvest
function boardV(P,ballNo){let v=0;const lk=LK(),F=P.filter(p=>isT(p.item,'foul')),fx=F.length?1+Math.max(...F.map(p=>lvOf(p.item,'foul'))):1;
  for(const p of P)v+=p.v*(fx>1&&p.k===lk&&!isT(p.item,'foul')?fx:1);
  if(P.some(p=>isT(p.item,'encore')&&ballNo>=8-lvOf(p.item,'encore')))v*=1.5;
  for(const p of P){if(isT(p.item,'crown'))v+=picksOld()?p.v>=16?.35*p.v*(1+lvOf(p.item,'crown')):0:.35*Math.min(CROWNCAP[lvOf(p.item,'crown')],Math.max(...P.map(q=>q.v))*lvOf(p.item,'crown'));
    if(isT(p.item,'messenger'))v+=.5*(picksOld()?P.filter(q=>q.v<p.v).slice(0,2+lvOf(p.item,'messenger')).reduce((a,q)=>a+p.v-q.v,0):Math.min(SHARECAP[lvOf(p.item,'messenger')],P.filter(q=>q.v<p.v).reduce((a,q)=>a+p.v-q.v,0)));
    if(isT(p.item,'bomb'))v+=.5*.5*P.filter(q=>q!==p&&famReach(p,q,'bomb')).reduce((a,q)=>a+q.v,0);}
  return v;}
// one later ball without physics, by a fixed policy: 'front' takes the red-line row (the exposed pins that would cross; else the frontmost pin), 'king' a lone
// Kingpin hit, 'miss' throws nothing down (every miss grows; a standing Channel holds the board)
function stepAs(P,ballNo,burnt,how,misses){const b0=g.burnt;g.burnt=new Set(burnt);try{
  const ctx=Object.assign(ruleCtx(false),{burnt0:new Set(burnt),misses});const C=cpPins(P);let fell=[];
  if(how==='king')fell=C.filter(p=>isT(p.item,'king')).slice(0,1);
  else if(how==='front'){const lk=LK();fell=C.filter(p=>p.k===lk);if(!fell.length&&C.length){const f=C.reduce((a,p)=>p.k>a.k||p.k===a.k&&p.v<a.v?p:a);fell=[f];}}
  if(how!=='miss'&&!fell.length)return null;fell.forEach(p=>p.down=true);const left=C.filter(p=>!p.down);
  const r=fell.length?scoreAdv(fell,left,run.gear,{chain:0,ball:ballNo,max:ballsLeftMax()}):{score:0};
  for(const p of fell)if(OUTK.some(k=>isT(p.item,k))&&!rakeBack(p.item,g.rake1))g.burnt.add(p.item);
  const st=_adv(left,fell,lrnd(),ballNo,Object.assign(ctx,{forf:forfN()}));return{P:st.pins,gain:r.score-st.cost,burnt:g.burnt,misses:misses+(fell.length?0:1)};}finally{g.burnt=b0;}}
// what a board left after this ball is worth to the plan: the best of harvesting it after t more balls (t = 0 … balls left − 1), each ball meanwhile played
// by one policy (front, king, miss); a harvest takes the share PLAN.f of the board. Reaching the target sooner is worth more.
function lookAhead(o,need){const sk=o.burn?1:0,B=ballsLeftMax()-(g.frame+1+sk);if(B<=0||!o.st)return 0;const T0=Math.min(PLAN.T,B-1);let best=-1e9;
  const pols=['front','miss'].concat(o.st.pins.some(p=>isT(p.item,'king'))?['king']:[]);
  for(const how of pols){let P=o.st.pins,acc=0,burnt=o.burnt||new Set(),misses=(g.misses||0)+(o.fell.length?0:1);
    for(let t=0;t<=T0;t++){const ballNo=g.frame+2+sk+t,hv=acc+PLAN.f*boardV(P,ballNo);let u=Math.pow(PLAN.disc,t)*hv;
      if(o.net+hv>=need)u=need*(1+.08*(B-t));if(u>best)best=u;if(t===T0)break;
      const s=stepAs(P,ballNo,burnt,how,misses);if(!s)break;P=s.P;acc+=s.gain;burnt=s.burnt;misses=s.misses;}}
  return best;}
function utility(o,need){if(o.win)return 1e6+o.net;if(o.last)return o.net;return o.net+lookAhead(o,need)+(PLAN.key?PLAN.key(o):0);}
// candidate lines: through each standing pin (centre and both sides) from three starts, two gutter lines, and random lines
function lines(){const sr=startRange(),out=[],S=[sr[0],180,sr[1]],SY=G.SY,EY=G.EY;
  for(const p of g.pins)for(const sx of S)for(const off of [-9,0,9]){const px=p.x+off,ex=sx+(px-sx)*(SY-EY)/(SY-p.y);if(ex>40&&ex<320)out.push([sx,Math.round(ex),0]);}
  for(let i=0;i<PLAN.NR;i++){const sx=sr[0]+rr()*(sr[1]-sr[0]),ex=80+rr()*200,b=[-90,-60,-30,0,30,60,90][Math.floor(rr()*7)];out.push([Math.round(sx),Math.round(ex),b]);}
  out.push([sr[0],-60,0]);out.push([sr[1],420,0]);return out;}
function pickLine(){const need=run.target-total();let C=lines().map(L=>{const o=simLine(L,0);return{L,o,u:utility(o,need)};}).sort((a,b)=>b.u-a.u);
  if(!PLAN.gut&&C.some(c=>c.o.fell.length))C=C.filter(c=>c.o.fell.length);   // GUT=0: never choose a line that knocks nothing down
  // the top few again with the throw's drift either side (a gutter line drifts into the gutter anyway)
  const top=C.slice(0,6).map(c=>{if(c.o.gut&&!c.o.fell.length)return c;const d=drift(c.L);if(d<1)return c;const a=simLine(c.L,-d),b=simLine(c.L,d);return Object.assign({},c,{u:.8*c.u+.1*utility(a,need)+.1*utility(b,need)});}).sort((a,b)=>b.u-a.u);
  return top[0]||{L:[180,180,0]};}
// a game: the rack, the target, up to 10 balls; per ball what happened, for the key-move counts
function throwOne(policy){const c=policy==='random'?{L:randomPick()}:pickLine(),L=c.L;g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=clamp(gauss()*60*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  const fell=g.pins.filter(p=>p.down),strike=fell.length>0&&g.pins.every(p=>p.down),gut=!!(g.sim.ball&&g.sim.ball.gutter)&&!fell.length,before=total(),fv=fell.map(p=>p.v),ft=fell.map(p=>rulesOf(p.item).map(r=>r.k).join('+')||'plain'),aimedGut=!!(c.o&&!c.o.fell.length);
  LASTST=null;resolve();const st=LASTST;let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);
  const f=g.frames[g.frame-(g.mode==='over'?0:1)]||{};
  return{net:total()-before,n:fell.length,strike,gut,aimedGut,cost:f.cs||0,nt:(f.nt||[]).slice(),fv,ft,fused:!!(st&&st.fused),raked:!!(st&&st.raked),fed:st?st.fed:0,kspot:!!(st&&st.kspot),
    run:st?st.costs.filter(x=>x<0).reduce((a,x)=>a-x,0):0,free:st?st.broke.filter((p,i)=>!st.costs[i]).length:0,burnt:[...(g.burnt||[])].map(it=>it.t)};}
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
// the old patient policy (tools/pair-bot.js): random lines, points now plus growth kept; for comparison (POLICY=random)
function randomPick(){const sr=startRange();let best=null;const last=g.frame>=ballsLeftMax()-1,need=run.target-total();
  for(let i=0;i<24;i++){const L=ALLL[Math.floor(rr()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;const pins=cpPins(g.pins);const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
    const {fell,left}=fellOf(pins),r=scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!!(s.ball&&s.ball.gutter),gutLeft:TUNE.gutterN-(g.gutN||0)});if(!r.score&&!r.strike)continue;let u=r.score;
    if(u>=need)u+=1e6;else if(!last){const hot=left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear,lantern(p,left)),0);u=r.score-hot+1.2*gr;}
    if(!best||u>best.u)best={u,L};}
  return (best||{L:[180,180,0]}).L;}
function oneGame(seed,set,gi,policy){R0=seed;run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));for(const [i,x] of set)run.rack[i]=x;run.gear={};run.game=gi;run.cash=10;run.tips=0;run.rs=seed>>>0;run.conds={};const bb=typeof BOTBOSS!=='undefined'&&BOTBOSS&&gi%3===2;if(bb)run.bosses[Math.floor(gi/3)]=BOTBOSS;startGame();if(!bb)BOSS=null;run.cond=typeof BOTCOND!=='undefined'&&BOTCOND?BOTCOND:null;
  let b=0;const balls=[];while(g.mode==='aim'&&b<10){b++;balls.push(throwOne(policy));if(total()>=run.target)break;}return{t:total(),target:run.target,balls:b,won:total()>=run.target,bl:balls};}
`;
