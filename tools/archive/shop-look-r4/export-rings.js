var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Power rings on their own, for the shop: the game's power token (drawPowerArt, 'ring' look) is the collar (drawCollar) lying on a dark
// round disc; in a pale dish the disc read as a dark blob. This draws the collar alone on a transparent canvas, with the game's own colours
// and patterns (its bandCol: lit near face from the left, the far half's inside in shade) and its 1 px #1d100a outline, which also edges the hole.
// Two changes from the token, both so it reads as a finished ring at x2: it is seen a little more from above (kk .5 rather than .4, so the
// hole is open) and it fills the space the disc took; the near face's top row, where the light hits (top left), is a lighter tint.
// Sizes as the tokens they replace: 28x27 (the tall phone's token, power-game.json) and 24x20 (ART.power: the short phone, the info card).
// Read-only use of labs/advancing-ten-pin. Self-check: with kk .4, no highlight and the token's own R and hh, the drawing must equal drawCollar.
// usage (repo root): node tools/shop-look-r4/export-rings.js   -> tools/shop-look-r4/ring-only.json  {"28":{key:dataURL},"24":{...},spec,check}
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),fs=require('fs'),path=require('path');
const SPEC={28:{W:28,H:27,R:12,hh:6,kk:.5},24:{W:24,H:20,R:10,hh:5,kk:.5},hi:.45};
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  await p.goto('file://'+path.join(__dirname,'../../labs/advancing-ten-pin/index.html'),{waitUntil:'load'});await new Promise(r=>setTimeout(r,600));
  const out=await p.evaluate(SPEC=>{if(POWLOOK!=='ring')throw new Error('the game is not on the ring look: '+POWLOOK);
    const PW=Object.keys(POWERS),mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
    const tint=(h,k)=>/^#[0-9a-f]{6}$/i.test(h)?'#'+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).map(v=>Math.round(v+(255-v)*k).toString(16).padStart(2,'0')).join(''):h;
    // drawCollar's geometry, with kk and the highlight as parameters
    function ring(q,k,cx,cy,R,hh,kk,hi){const W=Math.ceil(2*R+4),H=Math.ceil(2*R*kk+hh+4),t=mk(W,H),c=t.getContext('2d'),ox=Math.round(cx-W/2),oy=Math.round(cy-H/2),mx=W/2,my=H/2,ry=R*kk;
      for(const front of [0,1])for(let x=0;x<W;x++){const u=(x+.5-mx)/R;if(Math.abs(u)>1)continue;const th=Math.acos(u),yc=my+(front?1:-1)*Math.sqrt(1-u*u)*ry,xs=Math.round((front?th:6.283-th)*R/1.3);
        for(let r=0;r<hh;r++){let col=bandCol(k,front&&u<.45,xs,r,hh);if(hi&&front&&r===0&&u>-.8&&u<.3)col=tint(col,hi);c.fillStyle=col;c.fillRect(x,Math.round(yc-hh/2+r),1,1);}}
      const d=c.getImageData(0,0,W,H).data,on=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>0;q.fillStyle='#1d100a';
      for(let y=-1;y<=H;y++)for(let x=-1;x<=W;x++)if(!on(x,y)&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)))q.fillRect(ox+x,oy+y,1,1);
      q.drawImage(t,ox,oy);}
    const R={spec:SPEC,box:{}};
    for(const z of ['28','24']){const s=SPEC[z];R[z]={};let x0=99,y0=99,x1=-1,y1=-1;
      for(const k of PW){const c=mk(s.W,s.H),q=c.getContext('2d');ring(q,k,Math.round(s.W/2),Math.round(s.H/2),s.R,s.hh,s.kk,SPEC.hi);R[z][k]=c.toDataURL();
        const d=q.getImageData(0,0,s.W,s.H).data;for(let y=0;y<s.H;y++)for(let x=0;x<s.W;x++)if(d[(y*s.W+x)*4+3]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
      R.box[z]=[x0,y0,x1-x0+1,y1-y0+1];}
    // the self-check against the game's own drawCollar, at the token's own R and hh (drawPowerArt) and kk .4
    let n=0,bad=0;for(const [W,H] of [[28,27],[24,20],[36,30]]){const cx=Math.round(W/2),cy=Math.round(H/2),T=Math.min(Math.floor(H/2)-1,Math.floor(W/2)-2),Rr=Math.max(4,Math.round(T*.8)),hh=Math.max(3,Math.round(T*.42));
      for(const k of PW){const a=mk(W,H),b2=mk(W,H);drawCollar(a.getContext('2d'),k,cx,cy,Rr,hh,.4);ring(b2.getContext('2d'),k,cx,cy,Rr,hh,.4,0);n++;
        const A=a.getContext('2d').getImageData(0,0,W,H).data,B=b2.getContext('2d').getImageData(0,0,W,H).data;for(let i=0;i<A.length;i++)if(A[i]!==B[i]){bad++;break;}}}
    R.check={drawCollarMatches:n-bad,of:n};return R;},SPEC);
  if(out.check.drawCollarMatches!==out.check.of)throw new Error('ring() no longer matches the game\'s drawCollar: '+JSON.stringify(out.check));
  const f=path.join(__dirname,'ring-only.json');fs.writeFileSync(f,JSON.stringify(out));
  console.log('wrote',f,fs.statSync(f).size,'bytes; opaque box (x,y,w,h) 28x27:',out.box['28'].join(','),' 24x20:',out.box['24'].join(','),'; check',JSON.stringify(out.check));await b.close();})().catch(e=>{console.error(e);process.exit(1);});
