// logged boards rebuilt in the game; 1) does the logged throw knock down the logged pins? 2) what would the planner throw?
const R=__dirname+'/../../';const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs');
const S=+process.argv[2]||0,N=+process.argv[3]||1,OUT=process.argv[4],LIM=+process.argv[5]||1e9;
const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
const W=new JSDOM(fs.readFileSync(R+'labs/first-run-guide/index.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.fetch=()=>new Promise(()=>{})},url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'}).window,ev=s=>W.eval(s);
const f=x=>+(String(x||0).replace('+',''))||0;
setTimeout(()=>{if(errs.length){console.log(errs[0]);process.exit(1)}
ev(require(R+'tools/grown-planner.js')(24));
ev(`saveRun=()=>{};newRun(6);
window.BN={};for(const k in BOSSES)BN[BOSSES[k].name]=k;window.GN={};for(const k in GEAR)GN[GEAR[k].name]=k;window.CN={};for(const k in CONDS)CN[CONDS[k].name]=k;
window.setup=(r,sofar,frames)=>{const T3=x=>x[0].toUpperCase()+x.slice(1,3);
 const ten=r.your_ten.split(' ').map(s=>{const [a,b]=s.split('+'),p=q=>{const m=/^([a-z]+)(\\d?)$/.exec(q);return[m[1],+(m[2]||1)]};const [t,l]=p(a);if(!PINS[t])throw new Error('pin '+t);const it=newItem(t);it.lv=l;if(b){const [t2,l2]=p(b);if(!PINS[t2])throw new Error('pin '+t2);it.t2=t2;it.lv2=l2}return it});
 while(ten.length<10)ten.push(newItem('plain'));run.rack=ten;run.gear={};for(const x of r.gear.split(' + '))if(GN[x])run.gear[GN[x]]=1;
 run.game=+r.game-1;run.cash=+r.cash||0;run.tips=0;run.conds={};if(r.boss){if(!BN[r.boss])throw new Error('boss '+r.boss);run.bosses[Math.floor(run.game/3)]=BN[r.boss]}
 startGame();if(!r.boss)BOSS=null;run.cond=r.condition&&CN[r.condition]?CN[r.condition]:null;run.target=+r.target;
 const pool=ten.slice();g.pins=r.board_before.split(' ').map(s=>{const m=/^(-?[\\d.]+):(\\d+)=(\\d+)([A-Za-z+]*)/.exec(s);if(!m)throw new Error('board '+s);const tag=m[4];
  let i=pool.findIndex(it=>(isT(it,'plain')?'':rulesOf(it).map(q=>T3(q.k)).join('+'))===tag);if(i<0)throw new Error('tag '+tag);const it=pool.splice(i,1)[0];return mkPin(+m[1],+m[2],+m[3],it)});
 g.frame=+r.ball-1;for(let i=0;i<g.frames.length;i++)g.frames[i].balls=[];if(g.frame>0)g.frames[0].balls=[sofar];g.gutN=0;g.misses=0;g.burnt=new Set();g.mode='aim';g.step=null;g.ready=false;
 window.NCACHE=null;return 1};
window.sim=(sx,ex,b)=>{const o=simLine([sx,ex,b],0);return{n:o.fell.length,v:o.fell.reduce((a,p)=>a+p.v,0),s:Math.round(o.score),net:Math.round(o.net),u:Math.round(utility(o,run.target-total())),w:!!o.win,cost:o.cost}};
`);
const B=JSON.parse(fs.readFileSync('/tmp/hb/balls.json'));const G={};B.forEach((r,i)=>{const k=[r.log,r.run,r.game].join('|');(G[k]=G[k]||[]).push([i,r])});

// play each logged game on from its first board with a policy
const POL=process.env.POL,REP=+(process.env.REP||2);
if(POL==='greedy')ev('pickLine=function(){let b=null;for(const L of lines()){const o=simLine(L,0);const u=(o.win?1e6:0)+o.net;if(!b||u>b.u)b={u,L,o}}return b}');
ev(`window.feats=(L)=>{const o=simLine(L,0);const left=o.st?o.st.pins:o.left||[];const vl=o.st?left.reduce((a,p)=>a+p.v,0):0,hot=o.st?left.filter(p=>p.k===LK()).reduce((a,p)=>a+p.v,0):0;return[o.fell.length,Math.round(o.score),o.cost,o.win?1:0,o.last?1:0,vl,hot,left.length,o.strike?1:0,Math.round(o.u===undefined?utility(o,run.target-total()):0)]}`);
if(process.env.SHARP)ev('window.SHARP='+process.env.SHARP);
if(process.env.WT){W.__w=JSON.parse(fs.readFileSync(process.env.WT));ev(fs.readFileSync(__dirname+'/policy.js','utf8'));}
const out=[],skip={};let j=-1;
for(const k in G){const A=G[k].sort((a,b)=>a[1].ball-b[1].ball),r=A[0][1];if(+r.ball!==1||/god/.test(r.boss))continue;const T1=+r.target;const first=G[[r.log,r.run,'1'].join('|')];if(first&&+first[0][1].target!==60)continue;j++;if(j%N!==S)continue;
 const last=A[A.length-1][1],ht=A.reduce((a,x)=>a+f(x[1].net),0),full=ht>=T1||A.length>=+(7);if(!full)continue;
 try{const res=[];for(let q=0;q<REP;q++){W.__r=r;W.eval('R0='+(1000+j*31+q*7919));ev('setup(__r,0)');res.push(JSON.parse(ev(`(()=>{let b=0,z=0,n=0,cs=0;while(g.mode==='aim'&&b<14){b++;const t=throwOne('plan');n+=t.n;cs+=t.cost;if(!t.n)z++;if(total()>=run.target)break}return JSON.stringify({t:total(),b,z,n,cs,won:total()>=run.target})})()`)))}
  out.push({who:r.who,log:r.log,run:r.run,game:+r.game,boss:r.boss,T:T1,ht,hw:ht>=T1,hb:A.length,hn:A.reduce((a,x)=>a+ +x[1].pins_down,0),res})}catch(e){const m=String(e.message).slice(0,50);skip[m]=(skip[m]||0)+1}}
fs.writeFileSync(OUT,JSON.stringify(out));console.log(out.length,JSON.stringify(skip));process.exit(0)},1200);
