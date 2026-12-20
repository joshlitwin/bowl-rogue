// Times the parts of a target change (wraps the page's top-level functions).
const L=require('./lib');
(async()=>{const br=await L.launch();for(const [W,H] of [[390,700],[360,600]]){const p=await L.open(br,W,H);const I=await L.info(p);const e=I.ent['pin:0'],s=I.Z.spots[1];
  await p.evaluate(()=>{window.__pt={};for(const f of ['drawOver','info','placeLabel','preview','clearPreview','showTarget','pickTarget','posHand']){const o=window[f];window[f]=function(){const t=performance.now();try{return o.apply(this,arguments)}finally{(__pt[f]=__pt[f]||[]).push(+(performance.now()-t).toFixed(2));}};}});
  const x0=e.rx,y0=e.ry-40,x1=s.x,y1=s.y+I.lift;await L.touch(p,'touchStart',x0,y0);for(let i=1;i<=40;i++)await L.touch(p,'touchMove',x0+(x1-x0)*i/40,y0+(y1-y0)*i/40);
  const pt=await p.evaluate(()=>__pt);for(const k in pt)console.log(W,k,pt[k].sort((a,b)=>b-a).slice(0,4).join(' '));await L.touch(p,'touchEnd');await p.close();}
 await br.close();})();
