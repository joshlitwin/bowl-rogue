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

ev(`window.feats=(L)=>{const o=simLine(L,0);const left=o.st?o.st.pins:o.left||[];const vl=o.st?left.reduce((a,p)=>a+p.v,0):0,hot=o.st?left.filter(p=>p.k===LK()).reduce((a,p)=>a+p.v,0):0;return[o.fell.length,Math.round(o.score),o.cost,o.win?1:0,o.last?1:0,vl,hot,left.length,o.strike?1:0,Math.round(o.u===undefined?utility(o,run.target-total()):0)]}`);

const out=[];const skip={};let n=0;
for(const k in G){let so=0,prev=null;for(const [i,r] of G[k].sort((a,b)=>a[1].ball-b[1].ball)){const sofar=so;so+=f(r.net);const pl=prev;prev=[180+f(r.start),180+f(r.aim),f(r.bend)];if(i%N!==S||n>=LIM)continue;if(/god/.test(r.boss))continue;
 try{W.__r=r;W.eval('R0='+(1000+i));ev(`setup(__r,${sofar})`);const h=prev;
  const o=JSON.parse(ev(`(()=>{const act=sim(${h[0]},${h[1]+f(r.drift_px)},${h[2]}),h=[${h}];const sv=PLAN.NR;PLAN.NR=70;let C=lines();PLAN.NR=sv;C=C.filter((x,j)=>x[1]<0||x[1]>400||j%2===0);const c=pickLine();return JSON.stringify({act,h:feats(h),C:C.map(L=>[...L.map(Math.round),...feats(L)]),b:[...c.L.map(Math.round),...feats(c.L)]})})()`));
  out.push({i,who:r.who,log:r.log,run:r.run,game:+r.game,ball:+r.ball,boss:r.boss,T:+r.target,need:+r.target-sofar,bv:f(r.board_value),np:r.board_before.split(' ').length,ld:+r.pins_down,ls:f(r.score),lnet:f(r.net),hl:h,pl,...o});n++;
 }catch(e){const m=String(e.message).slice(0,40);skip[m]=(skip[m]||0)+1}}}
fs.writeFileSync(OUT,JSON.stringify(out));console.log(out.length,JSON.stringify(skip));process.exit(0)},1200);
