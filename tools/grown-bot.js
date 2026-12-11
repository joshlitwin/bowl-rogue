// Scratch bot for docs/design/grown/economy.md (10 December). Not in the repo.
// Plays single games of the Pair lab (labs/pair-pins/) under jsdom with the pair-bot's patient policy, on builds of pairs,
// with a "ripe" rule patched in: a pin that adds Mult when it falls (pinMult: Bumper, Huddle, Sleeper, Target, Landslide, Fading, Trophy;
// famMult: Pennant, Burner) adds it only if ripe. Spark, Crown, Shield and the L3 Echo/Ringer/Gutter +1 are left alone.
// env RIPE=none|v2|g1|g2 (none: today; v2: worth 2 or more, the main game's ?mult=grown; g1/g2: has grown once/twice since it was set up)
//     OPEN=none|gutter|gg (first ball, or first two, thrown in the gutter on purpose), GAMES=9,10 (game indices), BUILDS=mult,grow,...
//     MISS=first|none|all (which misses grow: the lab's first-miss rule, none, every miss)
// usage: node gbot.js [seeds=6] [lines=24]
const {JSDOM,VirtualConsole}=require('/home/claude/bowl-rogue/node_modules/jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/claude/bowl-rogue/labs/pair-pins/index.html','utf8');
const rep=(a,b)=>{const n=html.split(a).length-1;if(n!==1)throw new Error('patch '+n+': '+a.slice(0,60));html=html.replace(a,b);};
rep('function advance(left,fell,rnd,ballNo,ctx){','var gsT=(q,p)=>{if(HEADGROW&&!(p.gs)&&famP(p.item).head&&q.v>p.v*2)q.v=p.v*2;q.gs=(p.gs||0)+(q.v>p.v?1:0);return q;};\nfunction advance(left,fell,rnd,ballNo,ctx){');
rep('kept.push(mkPin(p.c,k,!hit&&(ctx.misses||0)>=1||','kept.push(gsT(mkPin(p.c,k,!hit&&MISSF(ctx)||');
rep(',p.item,false,ex));}   // a slow Anchor',',p.item,false,ex),p));}   // a slow Anchor');
const MISS=process.env.MISS||'first',STRK=process.env.STRK||'x2',NOMULT=process.env.NOMULT==='1',CAPV=process.env.CAP||'',HEADMAX=process.env.HEADMAX||'',HEADGROW=process.env.HEADGROW||'';
rep('return{pts,m,score:Math.round(pts*m)+flat,strike','if(NOMULT){m=1;if(strike&&STRK===\'x2\')pts*=2;if(strike&&/^flat/.test(STRK))pts+=+STRK.slice(4);if(strike&&STRK===\'half\')pts=Math.round(pts*1.5);}return{pts,m,score:Math.round(pts*m)+flat,strike');
rep('if(strike&&ctx.seed)fresh','if(strike&&(ctx.seed||STRK===\'seed2\'))fresh');
if(CAPV)rep('GROW:\'double\',CAP:32}','GROW:\'double\',CAP:'+CAPV+'}');
if(HEADMAX)rep('const startV=item=>{const n=famP(item).head||0;let v=n?2**(n+1):1;','const startV=item=>{const n=famP(item).head||0;let v=n?Math.min('+HEADMAX+',2**(n+1)):1;');

html=html.replace('var gsT=',`var HEADGROW=${HEADGROW?1:0},NOMULT=${NOMULT},STRK='${STRK}';var MISSF=ctx=>${MISS==='first'?'(ctx.misses||0)>=1':MISS==='none'?'true':'false'};var gsT=`);
const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/pair-pins/'});const ev=s=>dom.window.eval(s);
const N=+(process.argv[2]||6),NL=+(process.argv[3]||24),SIG=60,RIPE=process.env.RIPE||'none',OPEN=process.env.OPEN||'none';
const GAMES=(process.env.GAMES||'9,10').split(',').map(Number);
const it=(a,la,b,lb)=>`{t:'${a}',lv:${la},gain:0,pw:[]${b?`,t2:'${b}',lv2:${lb}`:''}}`;
// builds: slot (0 head pin, 4 the 5 pin, 6-9 back row) -> pair
const BUILDS={
  plain:[],
  growth:[[4,it('glass',2,'lantern',2)],[7,it('quick',2,'slow',1)],[8,it('quick',2,'slow',1)],[1,it('tall',2,'lantern',1)],[2,it('runner',2,'quick',1)]],
  echo:[[4,it('echo',3,'lantern',2)],[1,it('ringer',3,'quick',1)],[2,it('huddle',2,'bomb',2)],[7,it('quick',2,'slow',1)]],
  quickhead:[[4,it('quick',3,'head',3)],[1,it('quick',3,'head',3)],[2,it('quick',3,'head',3)]],
  anchorrent:[[4,it('anchor',3,'rent',3)],[1,it('anchor',1,'rent',1)],[2,it('anchor',1,'rent',1)]],
  early:[[4,it('glass',1)],[7,it('quick',1)],[1,it('lantern',1)]],
  // run 40's engine as pairs: when-it-falls Mult pins all over the front of the rack
  mult:[[4,it('huddle',3,'landslide',2)],[0,it('target',3,'spark',1)],[1,it('fading',2,'burner',2)],[2,it('sleeper',2,'pennant',1)]],
  // the same Mult pins on pins that grow fast, at the back (an honest growth build)
  growmult:[[4,it('sleeper',3,'lantern',2)],[7,it('quick',2,'fading',2)],[8,it('quick',2,'burner',2)],[1,it('glass',2,'target',2)],[2,it('huddle',2,'lantern',1)]],
  // Head start feeding Mult pins: ripe on arrival under a value rule
  headmult:[[4,it('head',3,'huddle',3)],[1,it('head',2,'target',3)],[2,it('head',2,'landslide',2)],[7,it('head',2,'fading',2)]],
  // the Pair lab's flagged loop (STRONG), for reference
  glasshead:[[4,it('glass',3,'head',3)],[1,it('glass',3,'head',3)],[2,it('glass',3,'head',3)]],
  // points only, growth: Glass + Shield (the Pair lab's fastest usual build)
  glassshield:[[4,it('glass',3,'shield',3)],[1,it('glass',1,'shield',1)],[2,it('glass',1,'shield',1)]],
};
const BL=(process.env.BUILDS||'plain,mult,growmult,headmult').split(',');
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}
ev(`
var RIPEF={none:p=>true,v2:p=>p.v>=2,g1:p=>(p.gs||0)>=1,g2:p=>(p.gs||0)>=2}['${RIPE}'];
var _pm=pinMult,_fm=famMult;
pinMult=function(fell,left,ctx,notes,xs){const X=[];const out=_pm(fell,left,ctx,notes,X);const keep=[];out.forEach((a,i)=>{const e=X[i];if(!e||e.pins.some(RIPEF)){keep.push(a);if(xs&&e)xs.push(e);}});return keep;};
famMult=function(fell,ctx,notes){return _fm(fell.filter(RIPEF),ctx,notes);};
var ALLL=[];for(let sx=74;sx<=286;sx+=16)for(let ex=90;ex<=270;ex+=10)for(let b=-90;b<=90;b+=30)ALLL.push([sx,ex,b]);
var R0=1;function rr(){R0=(R0*16807)%2147483647;return (R0-1)/2147483646;}
function gauss(){let u=0;for(let i=0;i<6;i++)u+=rr();return (u-3)/Math.sqrt(.5);}
function evalLine(L){const pins=g.pins.map(p=>Object.assign({},p,{vx:0,vy:0}));const s=newSim(pins,makePath(L[0],L[1],L[2]),1,L[2]/90);let k=0;while(!s.done&&k++<3000)tick(s);
  const fell=pins.filter(p=>p.down),left=pins.filter(p=>!p.down);return{r:scoreAdv(fell,left,run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax(),gutter:!!(s.ball&&s.ball.gutter)}),left,fell,gut:!!(s.ball&&s.ball.gutter)};}
function gutterLine(){for(const L of [[74,90,-90],[74,90,0],[286,270,90],[286,270,0]]){const e=evalLine(L);if(!e.fell.length)return L;}return null;}
function pickLine(){const sr=startRange();let best=null;const last=g.frame>=ballsLeftMax()-1,need=run.target-total();
  for(let i=0;i<${NL};i++){const L=ALLL[Math.floor(rr()*ALLL.length)];if(L[0]<sr[0]||L[0]>sr[1])continue;const e=evalLine(L);if(!e.r.score&&!e.r.strike)continue;let u=e.r.score;
    if(u>=need)u+=1e6;else if(${!!process.env.STRIKER}&&e.r.strike&&g.pins.reduce((x,p)=>x+p.v,0)>=+'${process.env.STRIKER||0}')u+=5e5;else if(!last){const hot=e.left.filter(p=>p.k===LK()||p.stand).reduce((a,p)=>a+p.v,0),gr=e.left.filter(p=>p.k<LK()&&!p.stand).reduce((a,p)=>a+grow(p,p.k+1,run.gear,lantern(p,e.left)),0);u=e.r.score-hot+1.2*gr;}
    if(!best||u>best.u)best={u,L};}
  return (best||{L:[180,180,0]}).L;}
function throwOne(gut){let L=gut?gutterLine():null;const exact=!!L;if(!L)L=pickLine();g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;
  const n=exact?0:clamp(gauss()*${SIG}*4*needleHz()/1000,-1,1);g.phase=(1-n)/4;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);
  const fell=g.pins.filter(p=>p.down),left=g.pins.filter(p=>!p.down);const r=scoreAdv(fell,left,run.gear,{gutter:!!(g.sim.ball&&g.sim.ball.gutter),chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()});
  const before=total();resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);return{m:r.m,pts:r.pts,score:r.score,net:total()-before,n:fell.length,strike:r.strike};}
function oneGame(seed,set,gi){R0=seed;run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));for(const [i,x] of set)run.rack[i]=x;run.gear={};run.game=gi;run.cash=0;run.rs=seed>>>0;run.conds={};startGame();BOSS=null;run.cond=null;
  if(${!!process.env.CURVE})run.target=1e9;let b=0;const balls=[];while(g.mode==='aim'&&b<${process.env.CURVE?10:12}){const gut='${OPEN}'==='gutter'&&b===0||'${OPEN}'==='gg'&&b<2;b++;balls.push(throwOne(gut));if(total()>=run.target)break;}return{t:total(),target:run.target,balls:b,won:total()>=run.target,bl:balls};}
`);
ev('newRun()');
const seeds=Array.from({length:N},(_,i)=>1000+i*7919);
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:'-';},avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,f1=x=>isNaN(x)?' -':x.toFixed(1);
const t0=Date.now();
console.log(`RIPE=${RIPE} OPEN=${OPEN} MISS=${MISS} games ${GAMES.map(i=>i+1+' ('+ev('TARGETS['+i+']')+')').join(', ')}; ${N} seeds, ${NL} lines`);
console.log('build        game  won   balls(med) avg  ≤3  ball1  | Mult ball1  Mult later(hits)  best-ball share');
const all=[];
if(process.env.CURVE){console.log('CURVE: median total after ball k (no target), STRK='+STRK+' NOMULT='+NOMULT+' CAP='+(CAPV||32));console.log('build        '+[1,2,3,4,5,6,7,8,9,10].map(k=>String(k).padStart(6)).join('')+'   strikes/game  top ball');
  for(const bn of BL){const rs=seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${JSON.stringify(BUILDS[bn]).replace(/"/g,'')},${GAMES[0]}))`)));const row=[];for(let k=1;k<=10;k++)row.push(med(rs.map(r=>r.bl.slice(0,k).reduce((a,b)=>a+b.net,0))));
    console.log(bn.padEnd(12)+' '+row.map(x=>String(x).padStart(6)).join('')+'   '+f1(avg(rs.map(r=>r.bl.filter(b=>b.strike).length))).padStart(5)+'   '+String(med(rs.map(r=>Math.max(...r.bl.map(b=>b.net))))).padStart(6));}
  console.log(`errors ${errs.length}; ${Math.round((Date.now()-t0)/1000)} s`);process.exit(0);}
for(const bn of BL){for(const gi of GAMES){const rs=seeds.map(s=>JSON.parse(ev(`JSON.stringify(oneGame(${s},${JSON.stringify(BUILDS[bn]).replace(/"/g,'')},${gi}))`)));
  const w=rs.filter(r=>r.won),bs=w.map(r=>r.balls);const m1=rs.map(r=>r.bl[0]).filter(b=>b.n>0).map(b=>b.m),ml=[].concat(...rs.map(r=>r.bl.slice(1).filter(b=>b.n>0).map(b=>b.m)));
  const share=avg(w.map(r=>Math.max(...r.bl.map(b=>b.net))/r.t));
  all.push({bn,gi,rs});
  console.log(`${bn.padEnd(12)} ${String(gi+1).padStart(4)}  ${w.length}/${rs.length}  ${String(med(bs)).padStart(6)}  ${f1(avg(bs)).padStart(5)}  ${String(w.filter(r=>r.balls<=3).length).padStart(3)}  ${String(w.filter(r=>r.balls===1).length).padStart(4)}  |  ${f1(avg(m1)).padStart(6)} (${m1.length})  ${f1(avg(ml)).padStart(8)} (${ml.length})  ${isNaN(share)?' -':(share*100).toFixed(0)+'%'}`);}}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(all));
console.log(`errors ${errs.length}${errs[0]?' '+errs[0]:''}; ${Math.round((Date.now()-t0)/1000)} s`);process.exit(0);},300);
