// Debug: swap head pin onto spot 5 at 360x600.
const L=require('./lib');
(async()=>{const br=await L.launch();const p=await L.open(br,360,600);const I=await L.info(p);const e=I.ent['rack:0'],s=I.Z.spots[4];
 console.log('head',e.rx,e.ry,'spot5',s,'hit',await p.evaluate((x,y)=>{const el=document.elementFromPoint(x,y);return el&&(el.closest('.pc')||el).outerHTML.slice(0,80);},e.rx,e.ry-40));
 await L.touch(p,'touchStart',e.rx,e.ry-40);for(let i=1;i<=18;i++){await L.touch(p,'touchMove',e.rx,e.ry-40+40*i/18);}
 console.log(await p.evaluate(()=>({held:!!__sf.held(),hot:__sf.hot(),t:__sf.target()&&__sf.target().label,sp:__sf.spots().map(q=>[q.i,q.x,q.y])})));await br.close();})();
