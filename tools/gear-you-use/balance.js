// Balance runs for the gear you use (28 December). The planning bot plays whole ten-frame games, the same racks, games and seeds with and without one piece, with the target out of reach so every
// frame is played, and records the score after each frame. A piece used once a game is used on a set frame, so the table shows when it is worth the most.
// usage: node tools/gear-you-use/balance.js OUT.json SEEDS cond,cond,…     cond: base, a piece that works by itself (night), or piece@frame (heater@9)
//        node tools/gear-you-use/balance.js --bosses OUT.json SEEDS        every boss at real targets, for Rain check
const fs=require('fs'),path=require('path'),{JSDOM,VirtualConsole}=require('jsdom');const BM=process.argv[2]==='--bosses';if(BM)process.argv.splice(2,1);const OUT=process.argv[2],N=+process.argv[3]||8,CONDS=(process.argv[4]||'base').split(',');
const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message);});
const W=new JSDOM(fs.readFileSync((process.env.PAGE||path.join(__dirname,'../../labs/first-run-guide/index.html')),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.fetch=()=>new Promise(()=>{});},url:'https://x.test/labs/first-run-guide/?bear='+(process.env.BEAR||'')}).window,ev=s=>W.eval(s);
// four sorts of build, light, middling and full, with nothing that only pays with luck
const R={growers:{2:[[4,'lantern',1],[7,'quick',1]],4:[[4,'lantern',2,'quick',1],[7,'glass',1,'quick',1],[8,'tall',1],[3,'arrow',1]],6:[[4,'lantern',3,'tall',1],[7,'glass',2,'quick',2],[8,'tall',2,'quick',1],[3,'arrow',2],[5,'plate',1]]},
 neighbours:{2:[[4,'echo',1],[7,'bomb',1]],4:[[4,'echo',2],[7,'bomb',1,'huddle',1],[8,'ringer',1],[1,'target',1]],6:[[4,'echo',3,'lantern',1],[7,'bomb',2,'huddle',2],[8,'ringer',2],[1,'target',2],[3,'encore',1]]},
 redline:{2:[[8,'foul',1],[9,'slow',1]],4:[[8,'foul',1],[9,'slow',1],[3,'slow',1],[0,'quick',1]],6:[[8,'foul',2],[9,'slow',2],[3,'slow',1,'quick',1],[0,'quick',2],[5,'dwood',1]]},
 crossers:{2:[[0,'runaway',1]],4:[[0,'runaway',1,'quick',1],[1,'runaway',1],[9,'breakaway',1],[4,'tall',1]],6:[[0,'runaway',2,'quick',2],[1,'runaway',2],[9,'fuse',1],[4,'tall',2,'lantern',1],[2,'quick',2]]}};
setTimeout(()=>{if(errs.length){console.log(errs.join('\n'));process.exit(1);}ev(require("../grown-planner.js")(12).replace("gauss()*60*4","gauss()*"+(+process.env.SLOP||60)+"*4").replace("sd=.06","sd="+(+process.env.SLOP||60)/1000));
ev(`saveRun=()=>{};newRun(6);window.RK=${JSON.stringify(R)};
 const rk=set=>{run.rack=[0,1,2,3,4,5,6,7,8,9].map(()=>newItem('plain'));for(const [i,t,l,t2,l2] of set){const it=newItem(t);it.lv=l;if(t2){it.t2=t2;it.lv2=l2;}run.rack[i]=it;}};
 // Trade places: a few swaps a player would think of, judged by the best ball each leaves
 const swap=(a,b)=>{[a.c,b.c]=[b.c,a.c];[a.k,b.k]=[b.k,a.k];[a.stand,b.stand]=[b.stand,a.stand];for(const p of [a,b]){p.x=colX(p.c);p.y=rowY(p.k)+(p.stand?30:0);}};
 const best=()=>{const n=PLAN.NR;PLAN.NR=0;const r=pickLine();PLAN.NR=n;return r.u===undefined?-1e9:r.u;};
 const trade=()=>{const U=useUp().slice().sort((a,b)=>b.v-a.v),T=U[0],S=U[1],low=U.slice(-4),C=[];if(!T||!S)return;const add=(a,b)=>{if(a&&b&&a!==b&&!C.some(x=>x.includes(a)&&x.includes(b)))C.push([a,b]);};
  const near=q=>U.filter(p=>p!==q&&RD(p.x-q.x,p.y-q.y)<80).sort((a,b)=>a.v-b.v);add(S,near(T)[0]);add(S,near(T)[1]);add(T,near(S)[0]);const back=low.slice().sort((a,b)=>a.k-b.k)[0];if(T.k>=LK()-1)add(T,back);if(S.k>=LK())add(S,back);add(T,low.slice().sort((a,b)=>Math.abs(a.c)-Math.abs(b.c)||b.k-a.k)[0]);
  const u0=best();let bu=u0,bc=null;for(const [a,b] of C){swap(a,b);const u=best();swap(a,b);if(u>bu){bu=u;bc=[a,b];}}if(bc)swap(...bc);return !!bc;};
 window.use=k=>{if(k==='brake'){g.brake=true;return 1;}if(k==='trade')return trade()?1:0;if(k==='rerack'){let n=0;for(const [p,c] of useRacked())if(p.c!==c){p.c=c;p.x=colX(c);n++;}return n?1:0;}if(k==='heater'){const G=useGrown();let n=0;for(const [p,v] of G){n+=v-p.v;p.v=v;}return n;}};
 window.play=(seed,set,gi,gear,k,fr,boss)=>{R0=seed;rk(set);run.gear=gear?{[gear]:true}:{};run.game=gi;run.cash=15;run.tips=0;run.heat=0;run.rs=seed>>>0;run.conds={};if(boss)run.bosses[Math.floor(gi/3)]=boss;startGame();if(!boss)BOSS=null;run.cond=null;const T0=run.target;if(!boss)run.target=1e9;let n=0,used=0;const cum=[];
  while(g.mode==='aim'&&n++<14){if(k==="rerack2"&&(g.frame===4||g.frame===8)){use("rerack");NCACHE=null;}else if(k&&g.frame+1>=fr&&!used&&!(k==='brake'&&g.frame>=ballsLeftMax()-1)){used=use(k)||0;if(k!=='trade'&&k!=='rerack')used=used||1;else used=used||(g.frame+1>fr+1?1:0);NCACHE=null;}const f=g.frame;throwOne();while(cum.length<=f)cum.push(total());if(boss&&!(BOSS&&BOSS.climb)&&total()>=run.target)break;}
  return JSON.stringify({t:total(),T:boss?run.target:T0,cum,won:boss?total()>=run.target:0});};`);
const rows=[],t0=Date.now(),seed=i=>1000+i*7919;
if(BM){const B=JSON.parse(ev('JSON.stringify(Object.keys(BOSSES).filter(k=>!BOSSES[k].god))'));for(const L of [3,5])for(const bo of process.env.ONLY?process.env.ONLY.split(','):B)for(const r in R)for(let i=+(process.env.FROM||0);i<N;i++)rows.push({bo,r,L,i,...JSON.parse(ev(`play(${seed(i)},RK.${r}[${L===3?4:6}],${L*3-1},'','',0,'${bo}')`))});}
else for(const c of CONDS){const [k,f]=c.split('@');for(const r in R)for(const L of [2,4,6])for(let i=0;i<N;i++)rows.push({c,r,L,i,...JSON.parse(ev(`play(${seed(i)},RK.${r}[${L}],${L*3-2},'${c==='base'?'':k}','${f?k:''}',${+f||0})`))});fs.writeFileSync(OUT,JSON.stringify(rows));}
fs.writeFileSync(OUT,JSON.stringify(rows));console.log(`${rows.length} games, ${Math.round((Date.now()-t0)/1000)} s, errors ${errs.length} ${errs[0]||''}`);process.exit(0);},1200);
