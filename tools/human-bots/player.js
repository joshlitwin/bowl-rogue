// Players that act like people, at a skill level. Plays whole runs through the game's own win card, prize machine and shop, one JSON line a game.
// usage: node tools/human-bots/player.js runs LEVEL N OUT.jsonl [FIRST]        LEVEL: beginner, regular, expert (levels.json) or planner (the old bot's throwing, the regular's shopping)
//        node tools/human-bots/player.js racks LEVEL OUT.jsonl RACKS.json REPS   one game for each {ten,gear,game,boss} in RACKS.json
//        PAGE=path another copy of the game, QS='&diff=2' or '&bear=freeze' added to its address, WEIGHTS=dir other weights, SHARD=0/2 a share of the racks
// In code: require('./player.js').load({level}).then(P=>...)   P.ev runs code in the page; pickLine and shopTurn are the two choices.
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path');const HERE=__dirname+'/',WD=process.env.WEIGHTS||HERE;
const TN=['points','pins','crossing cost','win','nothing','value about to cross','lookahead of the bot','value left standing','strike','near last','straight','edge'];
function load({level='regular',shopper,shopw}={}){return new Promise(ok=>{const LV=JSON.parse(fs.readFileSync(HERE+'levels.json')),L=LV[level==='planner'?'regular':level];if(!L)throw new Error('no level '+level);const LS=LV[shopper||'']||L;
 const w=JSON.parse(fs.readFileSync(WD+'/weights.json')).all.map((x,i)=>x*(TN[i] in L.throw?L.throw[TN[i]]:1)),sw=JSON.parse(fs.readFileSync(shopw||WD+'/shop-weights.json'));
 const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
 const W=new JSDOM(fs.readFileSync(process.env.PAGE||HERE+'../../labs/first-run-guide/index.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'+(process.env.QS||''),
  beforeParse(w){w.fetch=()=>new Promise(()=>{});let a=1;w.__reseed=n=>{a=0x2f6b1d+n*7919;};w.Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};w.requestAnimationFrame=()=>0;w.cancelAnimationFrame=()=>{};}}).window,ev=s=>W.eval(s);
 setTimeout(()=>{if(errs.length){console.error(errs[0]);process.exit(1);}
  let pl=require('../grown-planner.js')(24);const ms=level==='planner'?60:L.ms;if(pl.split('gauss()*60*4').length!==2)throw new Error('the planner no longer matches');pl=pl.replace('gauss()*60*4',`gauss()*${ms}*4`);
  ev(pl);ev(fs.readFileSync(HERE+'shop.js','utf8'));ev('saveRun=()=>{};');
  const feat=fs.readFileSync(HERE+'feat.js','utf8'),i=feat.indexOf('ev(`window.feats'),j=feat.indexOf('`);',i);ev(feat.slice(i+4,j));
  if(level!=='planner'){ev(`window.setup=()=>{};window.__r={who:'p'};window.__w={p:${JSON.stringify(w)}};window.SHARP=${L.sharp};`);ev(fs.readFileSync(HERE+'policy.js','utf8'));ev('{const st=startGame;startGame=function(){PREV=null;return st.apply(this,arguments)}}');}
  // Head to head shows the other team's score so far; what has to be matched is their score at the end, and a player knows it
  ev("{const p0=pickLine;pickLine=function(){if(typeof BOSS==='undefined'||!BOSS||!BOSS.climb||typeof climbAt==='undefined')return p0();const t=run.target;run.target=climbAt(99);try{return p0();}finally{run.target=t;}};}");
  const add=Object.fromEntries(Object.entries(LS.shop.add));
  ev(`window.SW=${JSON.stringify(sw)};window.SL=${JSON.stringify({...LS.shop,add})};SW.w=SW.w.map((x,i)=>x+(SL.add[SHF[i]]||0));
  window.shopU=a=>shopVec(a).reduce((s,v,i)=>s+v*SW.w[i],0)+SL.know*((a.k<5&&SW.pin[a.t]||0)+(a.k===2&&SW.onto[a.p]||0));
  window.soft=(A,f,sh)=>{const Z=A.map(a=>f(a)*sh),m=Math.max(...Z),P=Z.map(z=>Math.exp(z-m)),t=P.reduce((a,b)=>a+b,0);let q=Math.random()*t,i=0;while(i<P.length-1&&(q-=P[i])>0)i++;return A[i];};
  // first which piece and what to do with it, then which pin it goes on: sharpening the first choice must not count each possible partner as a separate, weaker idea
  window.choose=A=>{const G={};for(const a of A){const k=a.k+'|'+(a.oi??'')+(a.t.startsWith('gear')?a.t:'');(G[k]=G[k]||[]).push(a);}const L=Object.values(G).map(L=>({L,u:Math.log(L.reduce((s,a)=>s+Math.exp(shopU(a)),0))}));return soft(soft(L,x=>x.u,SL.sharp).L,shopU,SL.sharp);};
  window.plainSpot=()=>{const S=run.rack.map((it,i)=>rulesOf(it).length?-1:i).filter(i=>i>=0);return S[Math.floor(Math.random()*S.length)];};
  window.shopTurn=()=>{window.SHB=0;const did=[];for(let n=0;n<30;n++){const a=choose(shopActs());if(a.k===6)break;const e=shopDo(a,a.k===0?plainSpot():-1);if(e)did.push('refused '+SHK[a.k]+' '+e);else did.push(SHK[a.k]+(a.t?' '+a.t:'')+(a.p?' onto '+a.p:''));}return did;};
  window.prizeTurn=()=>{const C=run.claw,A=[];for(const p of C.prizes){if(p.kind!=='pin'){A.push({p,u:SL.know*(SW.pin['gear:'+p.t]||0)});continue;}let plain=false;
    run.rack.forEach((it,i)=>{const v=clawVerdict(p,it);if(v.bad||v.verb==='Buy'&&plain)return;const k={Buy:0,'Level up':1,Pair:2,'Replace pair':3}[v.verb];if(k===0)plain=true;
     const a={k,t:p.t,p:k===2?it.t:'',lv:k===1?v.to:LVL(it),cost:0,cash:run.cash,N:0,P:run.rack.filter(q=>!rulesOf(q).length).length,g:run.game/18,own:0,tier:PINS[p.t].tier||'c'};A.push({p,i:k===0?plainSpot():i,u:shopU(a)});});}
   if(!A.length){clawDone();return'';}const a=soft(A,x=>x.u,SL.sharp);C.took=a.p;CL=CL||{items:[]};CL.mode='got';clawCommit();if(a.p.kind==='pin'&&!C.placed)clawPut(a.i);clawDone();return a.p.kind+' '+a.p.t;};
  window.oneMore=()=>{let b=0,z=0,n=0,cs=0;while(g.mode==='aim'&&b<16){b++;const t=throwOne('plan');n+=t.n;cs+=t.cost;if(!t.n)z++;if(!(BOSS&&BOSS.climb)&&total()>=run.target)break;}return{b,z,n,cs};};
  window.rackLine=()=>run.rack.map(it=>it.t+(LVL(it)>1?LVL(it):'')+(it.t2?'+'+it.t2+(it.lv2>1?it.lv2:''):'')).join(' ');`);
  const vis=id=>ev(`(()=>{const e=document.getElementById('${id}');return !!e&&!e.hidden})()`);
  const whole=(seed)=>{ev(`__reseed(${seed});newRun(6);R0=${1000+seed*7919}`);const out=[];let cur=null,shop=[],prize='';
   for(let guard=0;guard<900;guard++){
    if(vis('lenSheet')){ev(`document.getElementById('lenGo').click()`);continue;}
    if(vis('win')){cur.won=true;out.push(cur);cur=null;shop=[];prize='';ev(`document.getElementById('winNext').click()`);continue;}
    if(vis('claw')){prize=ev('prizeTurn()');continue;}
    if(vis('shop')){shop=JSON.parse(ev('JSON.stringify(shopTurn())'));ev(`run.bought=true;skipAsk=true;document.getElementById('shopNext').click()`);if(vis('shop'))throw new Error('stuck in the shop');continue;}
    if(vis('over')||vis('champ')){const c=vis('champ');const w=c||!!ev('run.end&&run.end.won');if(cur){cur.won=w;out.push(cur);}ev(`['over','champ'].forEach(k=>document.getElementById(k).hidden=true)`);return{games:out,champ:w};}
    if(ev('g.mode')==='aim'){const c=JSON.parse(ev(`JSON.stringify({game:run.game+1,boss:BOSS?BOSS.name:'',bk:run.bosses[Math.floor(run.game/3)],T:run.target,cash:run.cash,gear:Object.keys(run.gear).filter(k=>run.gear[k]),ten:rackLine()})`));
      const t=JSON.parse(ev(`(()=>{const q=throwOne('plan');return JSON.stringify({n:q.n,c:q.cost,t:total()})})()`));if(!cur)cur={...c,b:0,z:0,n:0,cs:0,shop,prize};cur.b++;cur.n+=t.n;cur.cs+=t.c;if(!t.n)cur.z++;cur.t=t.t||cur.t;continue;}
    throw new Error('stuck '+ev('g.mode'));}
   throw new Error('never ended');};
  const rack=(r,seed)=>{W.__q=r;return JSON.parse(ev(`(()=>{const r=__q;R0=${seed};__reseed(${seed});run.rack=r.ten.split(' ').map(x=>{const [a,b]=x.split('+'),p=q=>{const m=/^([a-z]+)(\\d?)$/.exec(q);return[m[1],+(m[2]||1)]},[t,l]=p(a),it=newItem(t);it.lv=l;if(b){const [t2,l2]=p(b);it.t2=t2;it.lv2=l2}return it});while(run.rack.length<10)run.rack.push(newItem('plain'));
   run.gear={};for(const k of r.gear||[])if(GEAR[k])run.gear[k]=1;run.game=r.game-1;run.cash=r.cash||5;run.tips=0;run.heat=0;run.conds={};run.rs=${seed}>>>0;if(r.boss)run.bosses[Math.floor((r.game-1)/3)]=r.boss;startGame();if(!r.boss)BOSS=null;run.cond=null;const o=oneMore();return JSON.stringify({...o,t:total(),T:run.target,won:total()>=run.target})})()`));};
  ok({ev,W,whole,rack,errs});},900);});}
module.exports={load};
if(require.main===module){const [,,mode,level,...A]=process.argv;load({level}).then(P=>{const t0=Date.now();
 if(mode==='runs'){const N=+A[0],o=A[1],F=+(A[2]||0);fs.writeFileSync(o,'');let c=0,bad=0;for(let r=F;r<F+N;r++){try{const x=P.whole(r);c+=x.champ;x.games.forEach((g,i)=>fs.appendFileSync(o,JSON.stringify({level,run:r,...g,last:i===x.games.length-1,champ:x.champ})+'\n'));}catch(e){bad++;console.log('run',r,e.message);}}
  console.log(level,N,'runs, beat all six:',c,'broken',bad,Math.round((Date.now()-t0)/1000)+' s');}
 else if(mode==='racks'){P.ev('newRun(6)');const o=A[0],R=JSON.parse(fs.readFileSync(A[1])),K=+A[2]||2,[s,n]=(process.env.SHARD||'0/1').split('/').map(Number),out=[];R.forEach((r,i)=>{if(i%n!==s)return;for(let k=0;k<K;k++)out.push(JSON.stringify({i,k,level,game:r.game,boss:r.boss,...P.rack(r,1000+i*31+k*7919)}));});fs.writeFileSync(o,out.join('\n')+'\n');console.log(level,out.length,'games',Math.round((Date.now()-t0)/1000)+' s');}
 if(P.errs.length)console.log('page errors',P.errs.slice(0,3));process.exit(0);});}
