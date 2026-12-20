// Mid-drag screenshots (CDP touch) at 390x700 and 360x600: over Replace, over Level up, Fit, Swap, Sell, one frame after landing.
// A translucent thumb (about 10 mm, 60 px) is drawn at the touch point so occlusion can be judged; it is not part of the page.
// usage: node labs/shop-feel-up-the-lane/test/shots-drag.js [outdir]
const L=require('./lib');const out=process.argv[2]||'/tmp/sf-up-the-lane';require('fs').mkdirSync(out,{recursive:true});
const thumb=(p,x,y)=>p.evaluate((x,y)=>{let t=document.getElementById('__thumb');if(!t){t=document.createElement('div');t.id='__thumb';t.style.cssText='position:fixed;z-index:999;width:60px;height:72px;border-radius:30px 30px 26px 26px;background:rgba(230,180,150,.55);border:2px solid rgba(80,40,20,.6);pointer-events:none';document.body.appendChild(t);}
  t.style.left=(x-30)+'px';t.style.top=(y-26)+'px';},x,y);
(async()=>{const br=await L.launch();
 for(const [W,H] of [[390,700],[360,600]]){const tag=`${W}x${H}`;
  const shot=async(name,from,to,opts={})=>{const p=await L.open(br,W,H,opts.q);const I=await L.info(p);let x0,y0;if(opts.pre)await p.evaluate(opts.pre);
    if(opts.card){const c=I.ent[opts.card];await L.touch(p,'touchStart',c.rx,c.ry-40);await L.touch(p,'touchEnd');await L.sleep(60);
      [x0,y0]=await p.evaluate(k=>{const r=document.querySelector(`#card .pc[data-key="${k}"] img`).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},from);
      if(opts.cardShot)await p.screenshot({path:`${out}/card-${tag}.png`});}
    else{const e=I.ent[from];[x0,y0]=e.k==='pin'||e.k==='rack'?[e.rx,e.ry-40]:[e.rx,e.ry];}
    const t=to(I.Z,I.lift);await L.drag(p,x0,y0,t[0],t[1],18,null,true);await L.sleep(40);await thumb(p,t[0],t[1]);
    const lab=await p.evaluate(()=>__sf.target()&&__sf.target().label);await p.screenshot({path:`${out}/mid-${name}-${tag}.png`});
    if(opts.after){await p.evaluate(()=>document.getElementById('__thumb').remove());await L.touch(p,'touchEnd');await L.sleep(opts.after);await p.screenshot({path:`${out}/after-${name}-${tag}.png`});}
    else await L.touch(p,'touchEnd');
    console.log(tag,name,'label:',lab);await p.close();};
  await shot('replace','pin:1',(Z,l)=>[Z.spots[3].x+6,Z.spots[3].y+l-4],{after:130});
  await shot('levelup','pin:0',(Z,l)=>[Z.spots[1].x-8,Z.spots[1].y+l+6],{after:130});
  await shot('levelup-backrow','pin:0',(Z,l)=>[Z.spots[6].x+10,Z.spots[6].y+l]);
  await shot('fit','pow:0',(Z,l)=>[Z.spots[5].x+12,Z.spots[5].y-48+l],{after:130});
  await shot('swap','rack:0',(Z,l)=>[Z.spots[7].x+6,Z.spots[7].y+l]);
  await shot('ball','ball:0',(Z,l)=>[Z.cx+30,Z.spots[2].y+l]);
  await shot('sell','ring:3:0',(Z,l)=>[Z.W-16,Z.spots[4].y+l],{card:'rack:3',cardShot:true,after:130});
  await shot('nowhere','pin:2',(Z,l)=>[Z.cx+60,Z.appTop+90+l]);
  await shot('poor','pin:2',(Z,l)=>[Z.spots[0].x,Z.spots[0].y+l],{pre:'__sf.S.cash=4'});}
 await br.close();})();
