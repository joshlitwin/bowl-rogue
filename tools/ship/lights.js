// Backdrop light effects (15 December, 08:18; Josh: "Light effects seem like a good first choice"). The PixelLab backdrops are still
// pictures; this gives them a little life without new art, drawn over the picture on the lane each frame (the look's `live`):
//  - lights breathe: small bright spots (lit windows, lamps, signs, jukebox bulbs) found in each picture brighten and dim, slowly, out of step
//  - stars twinkle: single bright pixels on a dark sky catch for a moment, now and then
//  - one or two neon spots flicker off for a beat every several seconds
//  - a few backdrops get one motion of their own: rain on Neon Rain, bubbles in The Deep Tank, the water shimmering on the lake,
//    a scan line down The Computer's screen, heat shimmer over The Pin Field, embers glowing along the sinkhole's crack
// Only pixels of the picture itself are touched (never the window frame, posts or sill drawn over it). Reduced motion: nothing moves.
// ?bdfx=off turns it off, to compare. Injected by tools/ship/lights-build.js.
(function(){
  let OFF=false;try{OFF=new URLSearchParams(location.search).get('bdfx')==='off';}catch(e){}
  const D=window.BDART||{};if(OFF||typeof LOOKS==='undefined')return;
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
  const rng=seed=>()=>{seed=(seed+0x6D2B79F5)>>>0;let t=seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
  const hsv=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return{v:mx/255,s:mx?(mx-mn)/mx:0};};
  const hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  // each look's own motion, in wall pixels (glass pictures sit at wall rows 11-47, wall pictures at 0-51)
  const SPECIAL={rain:{rain:1},tank:{bubbles:1},lake:{shimmer:[35,47]},crt:{scan:[16,164,5,46]},field:{shimmer:[24,30],slow:1},sinkhole:{embers:1}};
  for(const id in D){const lk=LOOKS.byId[id];if(!lk)continue;const d=D[id],wall=d.region==='wall',SP=SPECIAL[id]||{};const IMG=[],FX=[];
    d.steps.forEach((src,i)=>{if(!src)return;const im=new Image();im.onload=()=>{IMG[i]=im;};im.src=src;});
    const y0=wall?0:11,y1=wall?51:47,dy=wall?0:8;   // wall row = picture row + dy
    // what moves, worked out once per step from the picture and the wall as drawn
    const build=s=>{const im=IMG[s]||IMG[0];if(!im)return null;
      const pc=mk(im.width,im.height),pq=pc.getContext('2d');pq.drawImage(im,0,0);const P=pq.getImageData(0,0,im.width,im.height).data;
      const wc=mk(180,68),wq=wc.getContext('2d');lk.wall(wq,s);const Wd=wq.getImageData(0,0,180,68).data;
      const mask=new Uint8Array(180*68);let hits=0,tot=0;
      for(let y=y0;y<=y1;y++)for(let x=0;x<180;x++){const py=y-dy;if(py<0||py>=im.height)continue;tot++;const a=(py*im.width+x)*4,b=(y*180+x)*4;
        if(P[a]===Wd[b]&&P[a+1]===Wd[b+1]&&P[a+2]===Wd[b+2]){mask[y*180+x]=1;hits++;}}
      if(hits<tot*.4)return null;   // the picture isn't on the wall yet: try again next frame
      const px=(x,y)=>{const b=(y*180+x)*4;return[Wd[b],Wd[b+1],Wd[b+2]];},V=(x,y)=>{const[r,g,b]=px(x,y);return hsv(r,g,b).v;};
      // bright pixels clearly brighter than what's around them
      const lit=new Uint8Array(180*68);
      for(let y=y0;y<=y1;y++)for(let x=0;x<180;x++){if(!mask[y*180+x])continue;const[r,g,b]=px(x,y),h=hsv(r,g,b);if(h.v<.62)continue;
        let sum=0,n=0;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++){if(xx<0||xx>=180||yy<y0||yy>y1)continue;sum+=V(xx,yy);n++;}
        if(h.v-sum/n>.16)lit[y*180+x]=1;}
      // clusters of them; big bright areas (a sky, a sun) don't count
      const seen=new Uint8Array(180*68),cl=[];
      for(let i=0;i<lit.length;i++){if(!lit[i]||seen[i])continue;const st=[i],ps=[];seen[i]=1;
        while(st.length){const j=st.pop();ps.push(j);const x=j%180,y=(j/180)|0;for(const[ax,ay]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(y+ay)*180+x+ax;if(x+ax<0||x+ax>=180||!lit[k]||seen[k])continue;seen[k]=1;st.push(k);}}
        if(ps.length<=14)cl.push(ps);}
      const R=rng(hash(id+':'+s)),out={mask,lights:[],stars:[],neon:[],P,iw:im.width,ih:im.height,im};
      for(const ps of cl){const cols=ps.map(j=>{const x=j%180,y=(j/180)|0,[r,g,b]=px(x,y);return{x,y,r,g,b};});
        const sat=cols.reduce((a,c)=>a+hsv(c.r,c.g,c.b).s,0)/cols.length;
        let dark=0;{const c=cols[0];let n=0,sm=0;for(let yy=c.y-2;yy<=c.y+2;yy++)for(let xx=c.x-2;xx<=c.x+2;xx++){if(xx<0||xx>=180||yy<y0||yy>y1)continue;sm+=V(xx,yy);n++;}dark=sm/n;}
        const o={px:cols.map(c=>({x:c.x,y:c.y,hi:hex(c.r+(255-c.r)*.55,c.g+(255-c.g)*.55,c.b+(255-c.b)*.55),lo:hex(c.r*.42,c.g*.42,c.b*.42)})),ph:R()*6.3,per:3.2+R()*4.5};
        if(ps.length<=2&&dark<.4)out.stars.push(o);else if(sat>.55&&ps.length>=3)out.neon.push(o);else out.lights.push(o);}
      // not too much at once (Josh: no effect clutter)
      const pick=(a,n)=>{for(let i=a.length-1;i>0;i--){const j=(R()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
      out.lights=pick(out.lights,28);out.stars=pick(out.stars,18);const nn=pick(out.neon,6);out.flick=nn.slice(0,2);out.lights=out.lights.concat(nn.slice(2));
      if(SP.rain)out.rain=Array.from({length:26},()=>({x:R()*200,o:R()*40,v:34+R()*14}));
      if(SP.bubbles)out.bub=Array.from({length:7},()=>({x:8+R()*164,o:R()*37,v:3.5+R()*3,w:R()*6.3}));
      if(SP.embers){out.emb=[];for(let y=y0;y<=y1;y++)for(let x=0;x<180;x++){if(!mask[y*180+x])continue;const[r,g,b]=px(x,y);if(r>170&&g<120&&b<80&&r-g>90)out.emb.push({x,y,ph:R()*6.3,hi:hex(r+(255-r)*.5,g+60,b+30)});}out.emb=pick(out.emb,60);}
      return out;};
    lk.live=(c,s,t)=>{if(!t)return;let f=FX[s];if(f===undefined||f===null){f=FX[s]=build(s);if(!f)return;}
      const pa=c.globalAlpha,pc=c.globalCompositeOperation,pf=c.fillStyle;
      // lights breathe
      for(const L of f.lights){const a=.5+.5*Math.sin(t*6.283/L.per+L.ph);c.globalAlpha=.42*a*a;for(const p of L.px){c.fillStyle=p.hi;c.fillRect(p.x,p.y,1,1);}}
      // stars catch now and then
      for(const S of f.stars){const u=(t/S.per+S.ph)%2.2;if(u>.22)continue;const a=Math.sin(u/.22*Math.PI);for(const p of S.px){c.globalAlpha=a;c.fillStyle='#fffbe8';c.fillRect(p.x,p.y,1,1);c.globalAlpha=a*.45;c.fillRect(p.x-1,p.y,1,1);c.fillRect(p.x+1,p.y,1,1);c.fillRect(p.x,p.y-1,1,1);c.fillRect(p.x,p.y+1,1,1);}}
      // a neon spot goes out for a beat
      c.globalAlpha=1;for(const N of f.flick){const u=(t+N.ph*2)%(6+N.per);if(!(u<.07||u>.16&&u<.23))continue;for(const p of N.px){c.fillStyle=p.lo;c.fillRect(p.x,p.y,1,1);}}
      const M=(x,y)=>x>=0&&x<180&&y>=y0&&y<=y1&&f.mask[y*180+x];
      if(f.rain){c.fillStyle='#a8d8ff';for(const r of f.rain){const yy=y0+((t*r.v+r.o*9)%(y1-y0+6))-3;for(let k=0;k<3;k++){const y=Math.floor(yy+k),x=Math.floor(r.x-(yy+k)*.35)%180;if(M(x,y)){c.globalAlpha=.22+.12*k;c.fillRect(x,y,1,1);}}}}
      if(f.bub){c.fillStyle='#d8f4ff';for(const b of f.bub){const y=Math.floor(y1-((t*b.v+b.o)%(y1-y0))),x=Math.floor(b.x+Math.sin(t*1.7+b.w)*1.2);if(M(x,y)){c.globalAlpha=.75;c.fillRect(x,y,1,1);}}}
      if(f.emb){for(const e of f.emb){const a=.5+.5*Math.sin(t*2.1+e.ph);c.globalAlpha=.55*a;c.fillStyle=e.hi;c.fillRect(e.x,e.y,1,1);}}
      if(SP.scan){const[xa,xb,ya,yb]=SP.scan,y=ya+Math.floor((t*7)%(yb-ya+14));if(y<=yb){c.globalCompositeOperation='lighter';c.fillStyle='#1a4a24';for(let x=xa;x<=xb;x++){if(M(x,y)){c.globalAlpha=.9;c.fillRect(x,y,1,1);}if(M(x,y-1)){c.globalAlpha=.4;c.fillRect(x,y-1,1,1);}}c.globalCompositeOperation=pc;}}
      if(SP.shimmer){const[ya,yb]=SP.shimmer,step=Math.floor(t/(SP.slow?.9:.45));c.globalAlpha=1;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
        for(let y=ya;y<=yb;y++){const sh=(hash(id+y+':'+step)%3)-1;if(!sh||(SP.slow&&hash('h'+y+step)%3))continue;let x=0;
          while(x<180){while(x<180&&!M(x,y))x++;const xs=x;while(x<180&&M(x,y))x++;const xe=x;if(xe-xs<3)continue;   // one run of picture between posts, moved a pixel within itself
            c.save();c.beginPath();c.rect(xs,y,xe-xs,1);c.clip();c.drawImage(f.im,xs,y-dy,xe-xs,1,xs+sh,y,xe-xs,1);c.restore();}}
        c.imageSmoothingEnabled=sm;}
      c.globalAlpha=pa;c.globalCompositeOperation=pc;c.fillStyle=pf;};}
})();
