// The same racks with ONLY=0,1,2,3,5 pins taken out (30 December): what a smaller rack is worth, and whether it makes strikes likelier.
// The balance round with players that act like people (30 December). Every piece is tried on racks people really built (balance-racks.py), with and without it, on the same racks and seeds.
// usage: PAGE=frozen copy QS='&diff=2' node tools/human-bots/balance.js bosses|rules|pins|gear LEVEL RACKS.json REPS OUT.jsonl [SHARD=0/2] [ONLY=a,b]
//   bosses, rules: real targets, won or lost.   pins, gear: all ten frames with no target, points. A pin goes on a plain spot, or in a full rack it pairs with a single pin; level 1 early, 2 late
const {load}=require('../../human-bots/player.js'),fs=require('fs');const [,,mode,level,RF,REPS,OUT]=process.argv,[sh,ns]=(process.env.SHARD||'0/1').split('/').map(Number);
load({level}).then(P=>{const ev=P.ev,j=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev('newRun(6)');const R=JSON.parse(fs.readFileSync(RF)),t0=Date.now();
 ev(`window.TRY=(r,seed,o)=>{R0=seed;__reseed(seed);run.rack=r.ten.split(' ').map(x=>{const [a,b]=x.split('+'),p=q=>{const m=/^([a-z]+)(\\d?)$/.exec(q);return[m[1],+(m[2]||1)]},[t,l]=p(a),it=newItem(t);it.lv=l;if(b){const [t2,l2]=p(b);it.t2=t2;it.lv2=l2}return it});while(run.rack.length<10)run.rack.push(newItem('plain'));
  run.gear={};for(const k of r.gear||[])if(GEAR[k])run.gear[k]=1;if(o.gear){if(run.gear[o.gear])return null;takeGear(run,o.gear);}applyKit();run.game=r.game-1;run.cash=8;run.tips=0;run.heat=0;run.conds={};run.rs=seed>>>0;run.target=0;
  const L=Math.floor((r.game-1)/3);run.bosses[L]=o.boss||'flat';run.conds[r.game-1]=o.cond||null;startGame();if(!o.boss)BOSS=null;if(o.drop){const L=run.rack.filter(it=>!rulesOf(it).length).concat(run.rack.filter(it=>rulesOf(it).length===1),run.rack.filter(it=>rulesOf(it).length>1)).slice(0,o.drop);g.pins=g.pins.filter(p=>!L.includes(p.item));}run.cond=o.cond||null;const T=run.target;if(o.full)run.target=1e9;
  let b=0,z=0,n=0,cs=0;while(g.mode==='aim'&&b<16){b++;const t=throwOne('plan');n+=t.n;cs+=t.cost;if(!t.n)z++;if(!o.full&&!(BOSS&&BOSS.climb)&&total()>=run.target)break;}
  const t=total();return{sk:g.frames.reduce((a,f)=>a+(f.marks||[]).filter(m=>m==='X').length,0),t,T,b,z,n,cs,won:o.full?0:(BOSS&&BOSS.climb?t>=run.target&&g.mode!=='aim':t>=run.target)?1:0};}`);
 // Head to head has no fixed target: the game itself says who won
 ev(`{const e=endGame;endGame=function(){window.LASTWON=total()>=run.target?1:0;}}`);
 const only=process.env.ONLY&&process.env.ONLY.split(',');const L=only;
 fs.writeFileSync(OUT,'');let c=0;L.forEach((k,ki)=>{if(ki%ns!==sh)return;const reps=k==='none'&&(mode==='pins'||mode==='gear')?+REPS*3:+REPS;R.forEach((r,i)=>{if(mode==='bosses'&&r.game%3||mode==='rules'&&r.game%3===0)return;for(let q=+(process.env.QFROM||0);q<reps;q++){
   const o={full:1,drop:+k};P.W.__q=r;P.W.__o=o;const x=ev(`JSON.stringify(TRY(__q,${1000+i*31+q*7919},__o))`);if(x==='null'||!x)continue;const d=JSON.parse(x);if(k==='climb')d.won=ev('LASTWON');fs.appendFileSync(OUT,JSON.stringify({k,i,q,game:r.game,level,...d})+'\n');c++;}});});
 console.log(mode,level,c,'games',Math.round((Date.now()-t0)/1000)+' s',P.errs[0]||'');process.exit(0);}).catch(e=>{console.log('FAILED',mode,level,e.stack.slice(0,500));process.exit(1)});
