// Times pointerdown (the label search runs there) and the moves after it.
const L=require('./lib');
(async()=>{const br=await L.launch();for(const [W,H] of [[390,700],[360,600]])for(let r=0;r<3;r++){const p=await L.open(br,W,H);const I=await L.info(p);
  await p.evaluate(()=>{const o=window.down;window.down=function(e){const t=performance.now();try{return o.apply(this,arguments)}finally{window.__down=performance.now()-t;}};});
  const e=I.ent['pin:0'],s=I.Z.spots[1];await p.evaluate(()=>{__m.ms=[];__m.lifted=[];});
  await L.drag(p,e.rx,e.ry-40,s.x,s.y+I.lift,40,null,true);const o=await p.evaluate(()=>({d:window.__down,ms:__m.ms}));
  console.log(W,'down',o.d&&o.d.toFixed(1),'lift',o.ms[0].toFixed(1),'max after',Math.max(...o.ms.slice(1)).toFixed(1));await L.touch(p,'touchEnd');await p.close();}
 await br.close();})();
