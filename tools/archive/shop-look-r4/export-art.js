var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Shop look round 4: exports the game's CURRENT art (labs/advancing-ten-pin/index.html, read-only) for the shop labs.
// Pins are drawn by the game's own bigPin(); a pin with powers is a slotted body plus one band overlay per slot, which
// composites pixel-exactly to bigPin(H,kind,pw,{slots:true}) for ANY 0–3 powers (checked at the end). Gear is GEARBOLD
// (Bold objects, 13x13 native in ART.gear; ART.gear2 is the same drawing pre-doubled to 26x26, for when a page's sprite audit only allows x2/x3), balls are BALLART shaded spheres, power tokens are drawPowerArt (the game's ring look) at 24x20 (ART.power) and 36x30 (ART.power2, for x2 on the game's 2 px grid).
// usage (repo root): node tools/shop-look-r4/export-art.js   -> tools/shop-look-r4/art-game.json
//   env HS="16,20,24,28,32,40" pin heights in art pixels;  RS="6,8,10,12,16" ball radii
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer'),fs=require('fs'),path=require('path');
const HS=(process.env.HS||'16,20,24,28,32,40').split(',').map(Number),RS=(process.env.RS||'6,8,10,12,16').split(',').map(Number);
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+path.join(__dirname,'../../labs/advancing-ten-pin/index.html')+'?new=1&len=4',{waitUntil:'load'});await new Promise(r=>setTimeout(r,800));
const out=await p.evaluate((HS,RS)=>{
  const KINDS=['p5',...Object.keys(PINS).filter(k=>k!=='plain')],PW=Object.keys(POWERS);
  const R={note:'see tools/shop-look-r4/export-art.js',kinds:{},pin:{},slot:{},power:{},band:{},gear:{},ball:{},meta:{}};
  const url=cv=>cv.toDataURL();
  const px=cv=>cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
  for(const H of HS){R.pin[H]={};R.slot[H]=[[],[],[]].map(()=>({}));
    for(const k of KINDS){const a=bigPin(H,k,[]),s=bigPin(H,k,[],{slots:true});R.pin[H][k]={bare:[url(a.cv),a.w,a.h,a.base],slots:[url(s.cv),s.w,s.h,s.base]};}
    // band overlays: the zone of slot i is every pixel that changes between the empty slot and any power in it (same for every kind at this H)
    const e=bigPin(H,'p5',[],{slots:true}),W=e.w,CH=e.h,E=px(e.cv);
    for(let i=0;i<3;i++){const mask=new Uint8Array(W*CH),rend={};
      for(const pw of PW){const arr=['','',''];arr[i]=pw;const c=bigPin(H,'p5',arr.slice(0,i+1),{slots:true});rend[pw]=px(c.cv);
        for(let j=0;j<W*CH;j++)for(let c4=0;c4<4;c4++)if(rend[pw][j*4+c4]!==E[j*4+c4]){mask[j]=1;break;}}
      let x0=W,y0=CH,x1=-1,y1=-1;for(let y=0;y<CH;y++)for(let x=0;x<W;x++)if(mask[y*W+x]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
      for(const pw of PW){const t=document.createElement('canvas');t.width=x1-x0+1;t.height=y1-y0+1;const q=t.getContext('2d'),id=q.createImageData(t.width,t.height);
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(mask[y*W+x]){const s=(y*W+x)*4,d=((y-y0)*t.width+(x-x0))*4;for(let c=0;c<4;c++)id.data[d+c]=rend[pw][s+c];}
        q.putImageData(id,0,0);R.slot[H][i][pw]=[url(t),x0,y0];}}}
  for(const k of PW){const t=document.createElement('canvas');t.width=24;t.height=20;drawPowerArt(t.getContext('2d'),24,20,k);R.power[k]=url(t);const t2=document.createElement('canvas');t2.width=36;t2.height=30;drawPowerArt(t2.getContext('2d'),36,30,k);(R.power2=R.power2||{})[k]=url(t2);R.band[k]=url(bandCanvas(k));
    R.meta['pw:'+k]={name:POWERS[k].name,cost:POWERS[k].cost,text:POWERS[k].text(1),col:POWERS[k].c};}
  for(const k of KINDS){const P=PINS[k==='p5'?'plain':k];R.meta['pin:'+k]={name:P.name,short:typeof short==='function'?short(P.name):P.name,cost:P.cost||4,text:P.text(1),t2:P.text?P.text(2):''};}
  for(const k of Object.keys(GEAR)){if(GEARBOLD.has(k)){R.gear[k]=url(GEARBOLD.draw(k,13));(R.gear2=R.gear2||{})[k]=url(GEARBOLD.draw(k,26));}R.meta['gear:'+k]={name:GEAR[k].name,cost:GEAR[k].cost,text:GEAR[k].text};}
  for(const k of Object.keys(BALLS)){R.ball[k]={};for(const r of RS){const c=BALLART.get(k,r),t=document.createElement('canvas');t.width=t.height=2*r+1;t.getContext('2d').drawImage(c,0,0);R.ball[k][r]=url(c);}
    const o=BALLOFFERS[k];R.meta['ball:'+k]={name:(o||BALLS[k]).name,cost:o?o.cost:0,text:o?o.text:''};}
  // the twelve level looks (backdrops), a still frame each: [dataURL, w, name, theme, dispL, dispR]; and the game's FLOORS
  R.look={};for(const id of Object.keys(LOOKS.byId)){const L=LOOKS.byId[id],c=mk(typeof LW!=='undefined'?LW:180,68),k=c.getContext('2d');try{L.wall(k,0);if(L.live)L.live(k,0,1.3);R.look[id]=[url(c),c.width,L.name,L.theme,L.dispL,L.dispR];}catch(e){}}
  R.floors=FLOORS;
  R.kinds={looks:Object.keys(R.look),pins:KINDS,powers:PW,gear:Object.keys(GEAR),balls:Object.keys(BALLS),H:HS,R:RS,plainKey:'p5'};
  // self-check: composite == bigPin for every 3-power combo of a few kinds at each H
  let bad=0,n=0;const comp=(H,k,pw)=>{const s=bigPin(H,k,[],{slots:true}),c=document.createElement('canvas');c.width=s.w;c.height=s.h;const q=c.getContext('2d');q.drawImage(s.cv,0,0);
    return new Promise(res=>{let left=pw.filter(Boolean).length;if(!left)return res(c);pw.forEach((p,i)=>{if(!p)return;const im=new Image();im.onload=()=>{q.drawImage(im,R.slot[H][i][p][1],R.slot[H][i][p][2]);if(!--left)res(c);};im.src=R.slot[H][i][p][0];});});};
  return (async()=>{for(const H of HS)for(const k of ['p5','runner','anchor','glass','twin','target'])for(const a of PW)for(const c of ['spark','bomb','pull']){const pw=[a,c,PW[(PW.indexOf(a)+3)%PW.length]];
      const want=px(bigPin(H,k,pw,{slots:true}).cv),got=px(await comp(H,k,pw));n++;for(let j=0;j<want.length;j++)if(want[j]!==got[j]){bad++;break;}}
    R.check={combos:n,mismatched:bad};return R;})();
},HS,RS);
const f=path.join(__dirname,'art-game.json');fs.writeFileSync(f,JSON.stringify(out));
console.log('wrote',f,fs.statSync(f).size,'bytes; kinds',out.kinds.pins.length,'powers',out.kinds.powers.length,'gear',Object.keys(out.gear).length,'balls',out.kinds.balls.length,'check',JSON.stringify(out.check));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
