// Which pointermove is slow? Logs handler ms next to the target at each step of the check-1 drag.
const L=require('./lib');
(async()=>{const br=await L.launch();for(const [W,H] of [[390,700],[360,600]]){const p=await L.open(br,W,H);const I=await L.info(p);const e=I.ent['pin:0'],s=I.Z.spots[1];
  await p.evaluate(()=>{__m.ms=[];__m.lifted=[];});const x0=e.rx,y0=e.ry-40,x1=s.x,y1=s.y+I.lift;const tg=[];
  await L.touch(p,'touchStart',x0,y0);for(let i=1;i<=40;i++){await L.touch(p,'touchMove',x0+(x1-x0)*i/40,y0+(y1-y0)*i/40);tg.push(await p.evaluate(()=>__sf.target()?__sf.target().label:'-'));}
  const m=await p.evaluate(()=>__m.ms);console.log(W,m.map((v,i)=>v>1?`[${i}] ${v.toFixed(1)}ms ${tg[i]||''} prev ${tg[i-1]||''}`:null).filter(Boolean).join(' | '));await L.touch(p,'touchEnd');await p.close();}
 await br.close();})();
