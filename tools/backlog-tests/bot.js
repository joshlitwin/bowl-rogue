// Bot tests of three backlog picks (26 December, 18:09: "try, don't ship"). Nothing here changes the game: each rule is put into a copy of the page in memory.
//   red      the red line costing more as a run goes on (PLAN: a multiplier per level)
//   kick     Kickback doubling the pins it knocks down (level 2 three times, level 3 four), with and without a cap on the extra
//   counter  the Counter pin boss: a ball scores half until the marked pin falls
// Whole games of ten frames on the same seeds with and without the rule (tools/tournament/engine.js); "to the target" games stop there, as in play.
// The bot never aims a miss (PLAN.gut=false). Left to itself it throws two or three gutters a game, which cost two frames each, so a boss that puts it off them
// came out as a gain (Gutter fine: +139 points at level 2).
// usage: node tools/backlog-tests/bot.js part of seeds red|kick|counter > rows   then node tools/backlog-tests/table.js rows...
const fs=require('fs'),os=require('os'),path=require('path');
const [part,of,N,set]=[+process.argv[2],+process.argv[3],+(process.argv[4]||16),process.argv[5]];
let h=fs.readFileSync(path.join(__dirname,'../../labs/first-run-guide/index.html'),'utf8');
const sub=(a,b)=>{if(h.split(a).length!==2)throw new Error('the page no longer matches: '+a.slice(0,80));h=h.replace(a,()=>b);};
sub("return Math.ceil(p.v*(gear.overtime?2:1)*","return Math.ceil(p.v*(window.TRED?TRED[Math.floor(run.game/3)]:1)*(gear.overtime?2:1)*");
sub("    {const M=fell.filter(p=>p.byP&&p.byP.item&&isT(p.byP.item,'messenger')",
`    if(window.TKICK){const K=fell.filter(p=>p.byP&&pc(p.byP,'kick')).map(p=>({p,n:p.v*(TKICK.x[Math.min(3,pc(p.byP,'kick'))]-1),l:Math.min(3,pc(p.byP,'kick'))}));
      if(K.length){const cap=TKICK.cap?TKICK.cap[Math.max(...K.map(o=>o.l))]:1e9,n=Math.min(cap,K.reduce((a,o)=>a+o.n,0));pts+=n;notes.push('Kickback +'+n);}}
    {const M=fell.filter(p=>p.byP&&p.byP.item&&isT(p.byP.item,'messenger')`);
sub("  if(BOSS&&BOSS.fine&&!fell.length&&!gutPaid)","  if(BOSS&&BOSS.counter&&window.CMK&&fell.length&&!fell.some(p=>p.item===CMK)){pts=Math.ceil(pts*BOSS.counter);notes.push('Counter pin half');}\n  if(BOSS&&BOSS.fine&&!fell.length&&!gutPaid)");
const tmp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'bt-')),'index.html');fs.writeFileSync(tmp,h);process.env.PAGE=tmp;
const L1=[[4,'quick',1]],L2=[[4,'quick',1],[7,'lantern',1]],mixed=[[4,'quick',2],[7,'lantern',1],[0,'target',1],[3,'sleeper',1]],late=[[4,'quick',3],[7,'lantern',2],[0,'target',2],[3,'sleeper',2],[8,'anchor',2]];
const waits=[[4,'glass',3,'quick',2],[7,'tall',2],[8,'sleeper',2],[3,'lantern',2],[0,'slow',2]],lines=[[8,'foul',2],[4,'quick',2],[7,'lantern',2],[3,'slow',2],[5,'slow',1]],runs=[[0,'runner',2,'fuse',2],[1,'runner',1],[4,'quick',2],[7,'lantern',2],[2,'runner',1]];
const J=[];
if(set==='red'){const V={today:null,'gentle, ×1 to ×2':[1,1,1.25,1.5,1.75,2],'steady, ×1 to ×3':[1,1.4,1.8,2.2,2.6,3],'steep, ×1 to ×5':[1,1.5,2,3,4,5]};
  for(const [b,gi,p] of [['level 3 mixed',7,mixed],['level 5 late',13,late],['level 6 late',16,late],['level 6 waiting build',16,waits],['level 6 Foul line',16,lines],['level 6 Runners',16,runs]])for(const n in V)for(const full of [true,false])J.push({b,n,gi,p,full,js:`TRED=${JSON.stringify(V[n])}`});}
if(set==='kick'){const B={level2:[4,L2,1],level4:[10,mixed,2],level6:[16,late,3]};
  for(const b in B){const [gi,p,lv]=B[b],A=(n,k,js)=>J.push({b,n,gi,p,add:k,lv,full:true,js:js||'TKICK=null'});A('(none)',null);A('Kickback today','kick');
    A('Kickback ×2, ×3, ×4','kick','TKICK={x:[1,2,3,4]}');A('Kickback ×2, ×3, ×4, extra to 32/48/64','kick','TKICK={x:[1,2,3,4],cap:[0,32,48,64]}');A('Kickback ×2 at every level','kick','TKICK={x:[1,2,2,2]}');
    for(const k of ['quick','bomb','head','messenger','shield','runner'])A(k,k);}}
if(set==='counter'){const B={level1:[2,L1],level2:[5,L2],level4:[11,mixed],level5:[14,late]};
  for(const b in B){const [gi,p]=B[b],A=(n,boss,mode)=>J.push({b,n,gi,p,full:true,boss,js:`CMODE=${JSON.stringify(mode||null)}`});A('(none)',null);
    A('Counter: once, then normal','counter','once');A('Counter: marked again 2 frames later','counter','again');A('Counter: a new mark every frame','counter','each');for(const k of ['quota','side','steep','rival','pick','bolted'])A(k,k);}}
require('../tournament/engine')({fast:true,nl:8}).then(({play,errs,ev})=>{
  ev(`BOSSES.counter={name:'Counter pin',counter:.5,kills:'line'};var _bi=bossIcon;bossIcon=function(k,...a){return _bi(k==='counter'?'quota':k,...a);};BOSSUI.counter=BOSSUI.quota;var _bc=bossCrest;bossCrest=function(k,...a){return _bc(k==='counter'?'quota':k,...a);};var TRED=null,TKICK=null,CMODE=null,CMK=null,CWAIT=0;var _sg=startGame,_to=throwOne,_la=lookAhead;
  function cPick(){const P=g.pins.filter(p=>!p.down&&p.item);CMK=P.length?P[Math.floor(rr()*P.length)].item:null;}
  startGame=function(){CMK=null;CWAIT=0;_sg.apply(this,arguments);if(BOSS&&BOSS.counter)cPick();};
  lookAhead=function(o,need){const v=_la(o,need);return BOSS&&BOSS.counter&&CMODE!=='each'&&CMK&&!o.fell.some(p=>p.item===CMK)&&v>0?v*.75:v;};
  var CST={up:0,balls:0,first:0};
  throwOne=function(p){const c=BOSS&&BOSS.counter,m=CMK;const r=_to(p);if(c&&g.mode==='aim'){if(m)CST.up++;const down=m&&LASTFELL.has(m);
    if(CMODE==='each')cPick();else if(down){CMK=null;CWAIT=2;}else if(!CMK&&CMODE==='again'&&--CWAIT<=0)cPick();}return r;};
  PLAN.gut=false;var LASTFELL=new Set(),_rs=resolve;resolve=function(){LASTFELL=new Set(g.pins.filter(p=>p.down).map(p=>p.item));return _rs.apply(this,arguments);};
  var COST=0,_og=oneGame,GROSS=0,GUTS=0,HOLD=[];oneGame=function(){CST={up:0};const r=_og.apply(this,arguments);COST=r.bl.reduce((a,b)=>a+b.cost,0);GUTS=r.bl.filter(b=>!b.n).length;HOLD=r.bl.flatMap(b=>b.fv);return r;};`);
  const SPOT=[5,6,9,1];
  J.forEach((j,i)=>{if(i%of!==part)return;ev(j.js);const R={i,set,b:j.b,n:j.n,gi:j.gi+1,full:j.full,pts:[],won:0,frames:[],best:0,x:0,cost:[],guts:[],hold:[],up:[]};
    for(let s=0;s<N;s++){const P=j.add?j.p.concat([[SPOT[s%4],j.add,j.lv]]):j.p,r=play({pins:P,gear:[]},1000+s*7919,j.gi,{boss:j.boss,full:j.full});
      R.pts.push(r.t);R.won+=r.won?1:0;R.frames.push(r.balls);R.best=Math.max(R.best,r.best);R.x+=r.x;R.target=r.target;const q=JSON.parse(ev('JSON.stringify([COST,GUTS,HOLD.length?HOLD.reduce((a,x)=>a+x,0)/HOLD.length:0,CST.up])'));R.cost.push(q[0]);R.guts.push(q[1]);R.hold.push(q[2]);R.up.push(q[3]);}
    R.target=JSON.parse(ev(`JSON.stringify(tgtOf(${j.gi}))`));console.log(JSON.stringify(R));});
  if(errs.length)console.error(errs[0]);process.exit(0);});
