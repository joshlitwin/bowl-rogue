// piles: ten special pins on one rack, thrown at. usage: SNAP=dir OUT=dir node pile.js
process.env.SNAP=process.env.SNAP||'/tmp/snapB';const fs=require('fs'),L=require('/home/claude/bowl-rogue/marketing/trailer/v1/lib.js');const OUT=process.env.OUT||'/tmp/fx/p';
const POS=[[-3,0],[-1,0],[1,0],[3,0],[-2,1],[0,1],[2,1],[-1,2],[1,2],[0,3]];
const S={growth:['half',['quick','burner','split','lantern','arrow','openf','target','pennant','sleeper','target']],
 score:['half',['spare','ringer','plate','duckpin','echo','foul','messenger','bomb','doubles','bomb'],1],
 strike:['strike',['twin','veteran','rookie','furnace','echo','crown','landslide','turkey','encore','respot']],
 late:['half',['mirror','huddle','tall','prize','burner','encore','forfeit','bomb','legacy','landslide'],1],
 pullers:['half',['pull','openf','sleeper','arrow','plate','echo','rake','pennant','doubles','kick'],1],
 bombs:['strike',['bomb','bomb','echo','crown','twin','doubles','bomb','veteran','bomb','encore']],
 gutter:['gutter',['gutter','edge','pennant','tall','quick','arrow','openf','split','lantern','plate']]};
const seed=n=>()=>{n=(n*16807)%2147483647;return n/2147483647;};
{const all=['quick','burner','split','lantern','arrow','openf','target','pennant','sleeper','spare','ringer','plate','duckpin','echo','foul','messenger','bomb','doubles','twin','veteran','furnace','crown','landslide','turkey','encore','respot','mirror','huddle','tall','prize','forfeit','legacy','pull','rake','kick','glass','runner','slow','head','fuse','dwood'];for(let i=1;i<=5;i++){const R=seed(i*977),a=all.slice();const k=[];while(k.length<8)k.push(a.splice(Math.floor(R()*a.length),1)[0]);S['random'+i]=['half',['plain'].concat(k,['plain']),i%2];}}
(async()=>{const only=(process.argv[2]||'').split(',').filter(Boolean),b=await L.browser();const p=await L.openPage(b,'labs/first-run-guide/index.html','mute=1&fr=off&guide=off&tips=off&progress=off&new=1',{width:390,height:700,deviceScaleFactor:1,isMobile:true,hasTouch:true});
 await p.evaluate(()=>{document.getElementById('lenGo').click()});await L.steps(p,60);
 for(const k of Object.keys(S)){if(only.length&&!only.includes(k))continue;const [need,T,line]=S[k];
  const r=await p.evaluate((need,T,POS,line)=>{BOSS=null;run.target=1e6;run.cash=20;run.game=9;g.frame=7;g.burnt=null;g.gutN=0;g.misses=0;g.heldM=0;g.respotUsed=0;g.rake1=null;g.saved=0;run.tips=0;g.pops=[];g.fx=[];g.endWait=0;g.step=null;g.mode='aim';
   const V=[4,4,8,4,8,32,8,16,16,32];const pins=T.map((t,i)=>{const q=mkPin(POS[i][0],POS[i][1],V[i],newItem(t));q.item.xp=t==='furnace'?2:q.item.xp;return q;});if(line){const q=mkPin(-2,3,16,newItem('plain')),w=mkPin(2,4,32,newItem('plain'));pins.push(q,w);}
   run.rack=pins.map(q=>q.item);let best=null;for(let ex=40;ex<=320;ex+=10)for(const sx of [180,100,260])for(const bend of [0,40,-40]){const cp=pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,need==='gutter'?-20:ex,bend),1,bend/90);let n=0;while(!cs.done&&n++<2500)tick(cs);const d=cp.filter(q=>q.down).length;const sc=need==='strike'?d:need==='gutter'?(cs.ball.gutter&&!d?1:-1):d>=5&&d<=pins.length-4?d+(cp.filter(q=>q.down&&['burner','target','bomb','encore','echo','messenger','landslide','rake','pull','forfeit','duckpin','ringer','doubles','legacy'].includes(q.item.t)).length*2):-1;if(!best||sc>best[0])best=[sc,sx,need==='gutter'?-20:ex,bend];}
   g.pins=pins;[,g.sx,g.ex,g.bend]=best;g.bx=(g.sx+g.ex)/2+g.bend/2;if(!window.__fxw){window.__fxw=1;const f0=fxAdd;fxAdd=function(k,o){window.__fxl.push(k);return f0(k,o);};}window.__fxl=[];
   g.ready=true;g.phase=.25;const M=Math.random;Math.random=()=>.5;zoneSave=1;throwBall();Math.random=M;return best;},need,T,POS,line);
  const D=OUT+'/'+k;fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});let n=0,modes=[],after=0,peak=0;
  for(let i=0;i<700;i++){await L.steps(p,1);const s=await p.evaluate(sn=>({m:g.mode,n:(g.fx||[]).filter(f=>f.t>=0).length,go:g.pins.some(q=>q.down)||g.mode!=='roll'||g.sim&&g.sim.ball.y<270,im:sn?document.getElementById('lane').toDataURL('image/png').slice(22):null}),i%2===0);peak=Math.max(peak,s.n);if(s.go&&s.im){fs.writeFileSync(D+'/f'+String(n++).padStart(3,'0')+'.png',Buffer.from(s.im,'base64'));modes.push(s.m);}if(s.m==='aim'&&++after>110)break;if(s.m==='over')break;}
  fs.writeFileSync(D+'/m.json',JSON.stringify({modes}));console.log(k,r.join(),n,'peak',peak,await p.evaluate(()=>{const c={};for(const x of window.__fxl)c[x]=(c[x]||0)+1;return JSON.stringify(c);}));
  await p.evaluate(()=>{for(const f of g.frames)if(f){f.balls=[];f.marks=[];}g.toast=null;});}
 if(p.errors.length)console.log('ERR',p.errors.slice(0,4));await b.close();})();
