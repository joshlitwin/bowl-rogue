// Backdrop light effects. First pass 15 December, 08:18 (Josh: "Light effects seem like a good first choice"); second pass 15 December, 09:16,
// from his verdicts: the motions that belong to the scene work (the rain, the fish tank's bubbles, the lake's water, the scan line, the heat
// shimmer), while lights picked at random "are either random or not connected to the image" and hardly show. So each backdrop he marked
// "too little" now has motion made for its own picture, placed by hand:
//   The Rec Room: the jukebox's lights chase round its arch; a glint runs across the trophies
//   Sunset Windows: birds cross the sky; the clouds drift; the tower's red light blinks; windows go dark and light again
//   League Night: a ball rolls down one of the far lanes and the pins go down, then the pinsetter puts them back
//   After Close: the pink sign stutters, its reflection with it; moths circle the lamps; a car's lights pass on the far road
//   The Machine Room: the hazard belt runs, the big wheel and the fan turn, the warning light spins
//   The Eclipse: the cross stars flare, a shooting star now and then, the crescent glows
//   The View From Orbit: the clouds drift across the Earth; the satellite's light blinks
//   The Weather Beacon: the beacon blinks green, the clouds drift, a plane crosses with its light blinking, windows go dark and light again
//   The Palm House: fireflies drift and blink in the dark around the glasshouse
//   The Sinkhole: the lava runs along the crack, sparks rise from it, smoke puffs drift up
// The backdrops he marked "right" (Neon Rain, The Computer, The Deep Tank, The Pin Field, Arrival, The Lake Goes Out) keep the first pass as it was.
// Only pixels of the picture itself are touched (never the window frame, posts or sill drawn over it). Reduced motion: nothing moves.
// ?bdfx=off turns it off, to compare. Injected by tools/ship/lights-build.js.
(function(){
  let OFF=false;try{OFF=new URLSearchParams(location.search).get('bdfx')==='off';}catch(e){}
  const D=window.BDART||{};if(OFF||typeof LOOKS==='undefined')return;
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
  const rng=seed=>()=>{seed=(seed+0x6D2B79F5)>>>0;let t=seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
  const hsv=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return{v:mx/255,s:mx?(mx-mn)/mx:0};};
  const hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  const mixW=(c,k)=>hex(c[0]+(255-c[0])*k,c[1]+(255-c[1])*k,c[2]+(255-c[2])*k),dark=(c,k)=>hex(c[0]*k,c[1]*k,c[2]*k);
  // the first pass, for the backdrops it suits
  const FIRST={rain:{rain:1},tank:{bubbles:1},lake:{shimmer:[35,47]},crt:{scan:[16,164,5,46]},field:{shimmer:[24,30],slow:1},town:{}};

  // ---- tools for the hand-made motions; x, y are picture pixels ----
  // the windows of a picture: small clusters of warm yellow in the given rows
  const windowsOf=(f,ya,yb)=>{const W=[],seen=new Set();for(let y=ya;y<=yb;y++)for(let x=0;x<f.iw;x++){const k=y*f.iw+x;if(seen.has(k))continue;const c=f.px(x,y);if(!(c[0]>190&&c[1]>150&&c[2]<150))continue;
      const st=[[x,y]],ps=[];seen.add(k);while(st.length){const[a,b]=st.pop();ps.push([a,b]);for(const[u,v]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){if(u<0||u>=f.iw||v<ya||v>yb)continue;const kk=v*f.iw+u;if(seen.has(kk))continue;const q=f.px(u,v);if(q[0]>190&&q[1]>150&&q[2]<150){seen.add(kk);st.push([u,v]);}}}
      if(ps.length<=6){const bx=ps[0][0],by=ps[0][1];let bg=[30,18,30];for(const[u,v]of[[bx-1,by],[bx,by-1],[bx+2,by],[bx-2,by]]){if(u<0||u>=f.iw||v<0||v>=f.ih)continue;const q=f.px(u,v);if(hsv(...q).v<.4){bg=q;break;}}W.push({ps,off:hex(bg[0]*1.15+6,bg[1]*1.1+4,bg[2]*1.1+6)});}}return W;};
  const windowsRun=(fx,f,W,t,every)=>{if(!W.length)return;const n=Math.min(3,W.length);for(let k=0;k<n;k++){const slot=Math.floor(t/every+k*.37),w=W[hash('w'+slot+':'+k)%W.length],u=(t/every+k*.37)%1;if(u>.72)continue;for(const[x,y]of w.ps)fx.dot(x,y,w.off,1);}};
  // the sky in some rows turns like a belt, so its clouds drift (and pass behind whatever stands in front)
  const skyRows=(f,ya,yb,isSky)=>{const R=[];for(let y=ya;y<=yb;y++){const xs=[],cs=[];for(let x=0;x<f.iw;x++){const c=f.px(x,y);if(isSky(c,x,y)){xs.push(x);cs.push(hex(...c));}}R.push({y,xs,cs});}return R;};
  const skyRun=(fx,R,t,speed)=>{const off=Math.floor(t*speed);for(const r of R){const n=r.xs.length;if(n<8)continue;for(let i=0;i<n;i++){const c=r.cs[((i-off)%n+n)%n];if(c!==r.cs[i])fx.dot(r.xs[i],r.y,c,1);}}};
  const blink=(fx,x,y,col,per,onFrac,t,ph,halo)=>{const u=((t+ph)/per)%1;if(u>onFrac)return;const a=Math.sin(u/onFrac*Math.PI);fx.dot(x,y,col,a);if(halo){for(const[u2,v]of[[1,0],[-1,0],[0,1],[0,-1]])fx.dot(x+u2,y+v,col,a*.5);for(const[u2,v]of[[1,1],[-1,1],[1,-1],[-1,-1],[2,0],[-2,0],[0,2],[0,-2]])fx.dot(x+u2,y+v,col,a*.2);}};
  const spin=(fx,cx,cy,r,a)=>{const c=fx.c;c.save();c.beginPath();c.arc(cx+.5,cy+.5+fx.dy,r,0,6.2832);c.clip();c.translate(cx+.5,cy+.5+fx.dy);c.rotate(a);c.drawImage(fx.f.im,-(cx+.5),-(cy+.5));c.restore();};

  const HAND={
    lounge:{init(f,R){f.juke=[];for(let y=10;y<=46;y++)for(let x=146;x<=177;x++){const c=f.px(x,y);if(hsv(...c).v>.6&&c[0]>170)f.juke.push({x,y,a:Math.atan2(y-28,x-162),hi:mixW(c,.65),lo:dark(c,.5)});}
        f.tro=[];for(let y=10;y<=23;y++)for(let x=3;x<=43;x++){const c=f.px(x,y);if(hsv(...c).v>.55)f.tro.push({x,y});}},
      draw(fx,f,t){for(const p of f.juke){const w=Math.sin(p.a*3-t*4.2);if(w>.45)fx.dot(p.x,p.y,p.hi,Math.min(1,(w-.45)*2.4));else if(w<-.55)fx.dot(p.x,p.y,p.lo,.7);}
        const u=(t%4.6)/1.1;if(u<1){const pos=-8+u*64;for(const p of f.tro){const d=Math.abs(p.x+p.y*.7-pos);if(d<2.2)fx.dot(p.x,p.y,'#fffbe8',d<1?.95:.5);}}}},
    sunset:{init(f){f.win=windowsOf(f,18,39);f.sky=skyRows(f,3,9,(c,x)=>hsv(...c).v>.36&&!(x>=142&&x<=151));},
      draw(fx,f,t){skyRun(fx,f.sky,t,.9);windowsRun(fx,f,f.win,t,2.8);blink(fx,147,3,'#ff4030',1.3,.35,t,0,true);
        const T=t%15;if(T<11){const bx=-12+T/11*204,by=6+Math.sin(t*.9)*1.4;[[0,0],[-6,2],[-10,-1]].forEach(([ox,oy],k)=>{const up=Math.floor(t*5+k)%2,x=Math.round(bx+ox),y=Math.round(by+oy);fx.dot(x,y,'#2a1626',1);fx.dot(x-1,y-up,'#2a1626',1);fx.dot(x+1,y-up,'#2a1626',1);});}}},
    league:{init(f){f.lanes=[[16,26],[37,50],[64,76],[91,105],[117,129],[144,158]].map(([a,b])=>{const ps=[];for(let y=10;y<=17;y++)for(let x=a;x<=b;x++){const c=f.px(x,y);if(hsv(...c).v>.72&&c[2]>120)ps.push({x,y});}return{a,b,cx:(a+b)/2,ps};});},
      draw(fx,f,t){const per=3.4,n=Math.floor(t/per),u=t%per,L=f.lanes[hash('lane'+n)%f.lanes.length];if(!L||!L.ps.length)return;
        if(u<.9){const k=u/.9,y=Math.round(36-k*18),x=Math.round(L.cx+(1-k)*3);fx.dot(x,y,'#140806',1);fx.dot(x+1,y,'#140806',1);fx.dot(x,y-1,'#2a140c',1);fx.dot(x+1,y-1,'#2a140c',1);}
        else if(u<2.6){for(const p of L.ps)fx.dot(p.x,p.y,'#3a2016',1);const k=(u-.9)/.5;if(k<1)for(let j=0;j<6;j++){const ang=-2.6+j*.45,x=Math.round(L.cx+Math.cos(ang)*k*9),y=Math.round(14+Math.sin(ang)*k*6+k*k*6);fx.dot(x,y,'#fff4dc',1-k*.6);}}
        else if(u<2.9){const k=(u-2.6)/.3;for(const p of L.ps)if(p.y<10+k*8)continue;else fx.dot(p.x,p.y,'#3a2016',1);}}},
    lot:{init(f){f.neon=[];for(let y=0;y<=39;y++)for(let x=117;x<=136;x++){const c=f.px(x,y);if(c[0]>190&&c[2]>90&&c[1]<110)f.neon.push({x,y,lo:dark(c,.3)});}},
      draw(fx,f,t){const u=t%7.5;if(u<.08||(u>.16&&u<.24)||(u>.4&&u<1.1))for(const p of f.neon)fx.dot(p.x,p.y,p.lo,1);
        for(const[lx,ly,k]of[[20,4,0],[80,7,1],[155,13,2]])for(let m=0;m<2;m++){const a=t*(2.3+m*.7)+k*2+m*3,x=Math.round(lx+Math.cos(a)*(3.5+m)),y=Math.round(ly+2+Math.sin(a*1.3)*2.5);fx.dot(x,y,'#1a1210',1);}
        const T=t%12;if(T<6){const x=Math.round(190-T/6*210);fx.dot(x,21,'#fff3b0',1);fx.dot(x+2,21,'#fff3b0',1);fx.dot(x+1,21,'#fff3b0',.35);}}},
    machine:{init(f){f.belt=skyRows(f,46,51,()=>true);f.bea=[];for(let y=11;y<=19;y++)for(let x=14;x<=23;x++){const c=f.px(x,y);if(c[0]>150&&c[1]<90)f.bea.push({x,y,hi:mixW(c,.55),lo:dark(c,.45)});}},
      draw(fx,f,t){skyRun(fx,f.belt,t,7);spin(fx,149,31,14,t*.7);spin(fx,14,31,5,t*3);
        const ph=(t*2.2)%1;for(const p of f.bea){const side=(p.x-18.5)*Math.cos(ph*6.283)>0;fx.dot(p.x,p.y,side?p.hi:p.lo,.9);}
        const g=.5+.5*Math.cos(ph*6.283);for(const[u,v]of[[12,13],[25,13],[12,17],[25,17],[18,9],[19,9]])fx.dot(u,v,'#ff3a20',.35*g);}},
    eclipse:{init(f){f.stars=[];for(let y=1;y<=30;y++)for(let x=1;x<f.iw-1;x++){if(x>66&&x<108&&y<32)continue;const b=(u,v)=>hsv(...f.px(u,v)).v>.8;if(b(x,y)&&b(x-1,y)&&b(x+1,y)&&b(x,y-1)&&b(x,y+1))f.stars.push({x,y,ph:(x*7+y*13)%10/10*3,per:2.2+((x+y)%5)*.35});}
        f.moon=[];for(let y=0;y<=30;y++)for(let x=66;x<=108;x++){const c=f.px(x,y);if(hsv(...c).v>.75)f.moon.push({x,y,hi:mixW(c,.5)});}},
      draw(fx,f,t){for(const s of f.stars){const u=((t+s.ph)/s.per)%1;if(u>.55)continue;const a=Math.sin(u/.55*Math.PI);fx.dot(s.x,s.y,'#ffffff',a);for(const d of[2,3]){const al=a*(d===2?.8:.4);fx.dot(s.x+d,s.y,'#fff3c8',al);fx.dot(s.x-d,s.y,'#fff3c8',al);fx.dot(s.x,s.y+d,'#fff3c8',al);fx.dot(s.x,s.y-d,'#fff3c8',al);}}
        const g=.5+.5*Math.sin(t*1.1);for(const p of f.moon)fx.dot(p.x,p.y,p.hi,.55*g);
        const T=t%4.5;if(T<.55){const sx=40+(hash('ss'+Math.floor(t/4.5))%90),k=T/.55;for(let j=0;j<6;j++){const x=Math.round(sx-k*26+j*1.6),y=Math.round(2+k*12-j*.7);if(hsv(...f.px(Math.max(0,Math.min(f.iw-1,x)),Math.max(0,Math.min(f.ih-1,y)))).v<.45)fx.dot(x,y,'#fffbe8',(1-j/6)*(1-k*.5));}}}},
    orbit:{init(f){const top=[];for(let x=0;x<f.iw;x++){let y=3;while(y<f.ih&&hsv(...f.px(x,y)).v<.3)y++;top[x]=y;}f.cl=[];f.under=[];
        const isC=(x,y)=>{const c=f.px(x,y);return c[0]>215&&c[1]>215&&c[2]>190&&y>=top[x]+6;};
        for(let y=3;y<f.ih;y++){let last=null;for(let x=0;x<f.iw;x++){if(isC(x,y)){f.cl.push({x,y,c:hex(...f.px(x,y))});f.under.push({x,y,c:last||'#2a5a8c'});}else if(y>=top[x]+6)last=hex(...f.px(x,y));}}
        f.top=top;f.cset=new Set(f.cl.map(p=>p.y*f.iw+p.x));},
      draw(fx,f,t){const off=Math.floor(t/1.6);   /* 15 December, 09:30 (Josh: too much): a pixel every 1.6 s, not every 0.45 s */for(const p of f.under)fx.dot(p.x,p.y,p.c,1);for(const p of f.cl){let x=(p.x+off)%f.iw;if(p.y<f.top[x]+6)continue;fx.dot(x,p.y,p.c,1);}
        blink(fx,160,8,'#ffffff',2.1,.3,t,0,true);}},
    beacon:{init(f){f.win=windowsOf(f,18,39);f.sky=skyRows(f,3,16,c=>hsv(...c).v>.5&&!(c[0]>190&&c[1]>150&&c[2]<120&&false));},
      draw(fx,f,t){skyRun(fx,f.sky,t,.7);windowsRun(fx,f,f.win,t,3.2);blink(fx,87,3,'#7dff7a',1.4,.45,t,0,true);
        const T=t%20;if(T<13){const x=Math.round(-6+T/13*192),y=5;fx.dot(x,y,'#3a2430',1);fx.dot(x+1,y,'#3a2430',1);fx.dot(x+2,y,'#3a2430',1);fx.dot(x+1,y-1,'#3a2430',1);if(Math.floor(t*2.5)%2)fx.dot(x+3,y,'#ff4a3a',1);}}},
    palm:{init(f){const R=rng(hash('ff'));f.ff=Array.from({length:18},()=>({cx:4+R()*172,cy:4+R()*18,ax:3+R()*7,ay:1.5+R()*3,sx:.18+R()*.25,sy:.25+R()*.3,ph:R()*6.3,bp:R()*6.3}));},
      draw(fx,f,t){for(const q of f.ff){const b=Math.sin(t*1.4+q.bp);if(b<0)continue;const x=Math.round(q.cx+q.ax*Math.sin(t*q.sx+q.ph)),y=Math.round(q.cy+q.ay*Math.sin(t*q.sy+q.ph*1.7));
        fx.dot(x,y,'#f0ff80',Math.min(1,b*1.6));for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])fx.dot(x+u,y+v,'#d8f060',b*.35);}}},
    sinkhole:{init(f){f.lava=[];for(let y=18;y<=39;y++)for(let x=70;x<=165;x++){const c=f.px(x,y);if((c[0]>170&&c[1]<150&&c[2]<90&&c[0]-c[1]>60)||(c[0]>235&&c[1]>190&&c[2]<140))f.lava.push({x,y,c});}},
      draw(fx,f,t){for(const p of f.lava){const w=Math.sin(p.x*.32+p.y*.25-t*3.4);if(w>.45)fx.dot(p.x,p.y,'#fff2a0',Math.min(1,(w-.45)*1.8));else if(w<-.6)fx.dot(p.x,p.y,'#6a1408',.55);}
        if(f.lava.length)for(let j=0;j<10;j++){const per=1.3+(j%4)*.25,cy=Math.floor((t+j*.53)/per),u=((t+j*.53)/per)%1,s=f.lava[hash('sp'+j+':'+cy)%f.lava.length];fx.dot(Math.round(s.x+u*(j%2?3:-2)),Math.round(s.y-u*11),u<.5?'#ffd060':'#ff7a30',1-u);}
        for(const[vx,vy,k]of[[106,30,0],[136,27,1]])for(let m=0;m<3;m++){const u=((t*.33+m/3+k*.2))%1,x=Math.round(vx+u*6+Math.sin(t+m)*1),y=Math.round(vy-u*16);const a=.55*(1-u);fx.dot(x,y,'#b8a898',a);fx.dot(x+1,y,'#b8a898',a);fx.dot(x,y-1,'#a89888',a*.8);fx.dot(x+1,y-1,'#a89888',a*.8);}}}};

  for(const id in D){const lk=LOOKS.byId[id];if(!lk)continue;const d=D[id],wall=d.region==='wall',SP=FIRST[id],H=HAND[id];if(!SP&&!H)continue;const IMG=[],FX=[];
    d.steps.forEach((src,i)=>{if(!src)return;const im=new Image();im.onload=()=>{IMG[i]=im;};im.src=src;});
    const y0=wall?0:11,y1=wall?51:47,dy=wall?0:8;   // wall row = picture row + dy
    const build=s=>{const im=IMG[s]||IMG[0];if(!im)return null;
      const pc=mk(im.width,im.height),pq=pc.getContext('2d');pq.drawImage(im,0,0);const P=pq.getImageData(0,0,im.width,im.height).data;
      const wc=mk(180,68),wq=wc.getContext('2d');lk.wall(wq,s);const Wd=wq.getImageData(0,0,180,68).data;
      const mask=new Uint8Array(180*68);let hits=0,tot=0;
      for(let y=y0;y<=y1;y++)for(let x=0;x<180;x++){const py=y-dy;if(py<0||py>=im.height)continue;tot++;const a=(py*im.width+x)*4,b=(y*180+x)*4;
        if(P[a]===Wd[b]&&P[a+1]===Wd[b+1]&&P[a+2]===Wd[b+2]){mask[y*180+x]=1;hits++;}}
      if(hits<tot*.4)return null;   // the picture isn't on the wall yet: try again next frame
      const out={mask,im,iw:im.width,ih:im.height,px:(x,y)=>{const a=(y*im.width+x)*4;return[P[a],P[a+1],P[a+2]];}};
      if(H){H.init(out);return out;}
      // the first pass: bright spots clearly brighter than around them
      const px=(x,y)=>{const b=(y*180+x)*4;return[Wd[b],Wd[b+1],Wd[b+2]];},V=(x,y)=>{const[r,g,b]=px(x,y);return hsv(r,g,b).v;};
      const lit=new Uint8Array(180*68);
      for(let y=y0;y<=y1;y++)for(let x=0;x<180;x++){if(!mask[y*180+x])continue;const[r,g,b]=px(x,y),h=hsv(r,g,b);if(h.v<.62)continue;
        let sum=0,n=0;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++){if(xx<0||xx>=180||yy<y0||yy>y1)continue;sum+=V(xx,yy);n++;}
        if(h.v-sum/n>.16)lit[y*180+x]=1;}
      const seen=new Uint8Array(180*68),cl=[];
      for(let i=0;i<lit.length;i++){if(!lit[i]||seen[i])continue;const st=[i],ps=[];seen[i]=1;
        while(st.length){const j=st.pop();ps.push(j);const x=j%180,y=(j/180)|0;for(const[ax,ay]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(y+ay)*180+x+ax;if(x+ax<0||x+ax>=180||!lit[k]||seen[k])continue;seen[k]=1;st.push(k);}}
        if(ps.length<=14)cl.push(ps);}
      const R=rng(hash(id+':'+s));out.lights=[];out.stars=[];out.neon=[];
      for(const ps of cl){const cols=ps.map(j=>{const x=j%180,y=(j/180)|0,[r,g,b]=px(x,y);return{x,y,r,g,b};});
        const sat=cols.reduce((a,c)=>a+hsv(c.r,c.g,c.b).s,0)/cols.length;
        let dk=0;{const c=cols[0];let n=0,sm=0;for(let yy=c.y-2;yy<=c.y+2;yy++)for(let xx=c.x-2;xx<=c.x+2;xx++){if(xx<0||xx>=180||yy<y0||yy>y1)continue;sm+=V(xx,yy);n++;}dk=sm/n;}
        const o={px:cols.map(c=>({x:c.x,y:c.y,hi:hex(c.r+(255-c.r)*.55,c.g+(255-c.g)*.55,c.b+(255-c.b)*.55),lo:hex(c.r*.42,c.g*.42,c.b*.42)})),ph:R()*6.3,per:3.2+R()*4.5};
        if(ps.length<=2&&dk<.4)out.stars.push(o);else if(sat>.55&&ps.length>=3)out.neon.push(o);else out.lights.push(o);}
      const pick=(a,n)=>{for(let i=a.length-1;i>0;i--){const j=(R()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
      out.lights=pick(out.lights,28);out.stars=pick(out.stars,18);const nn=pick(out.neon,6);out.flick=nn.slice(0,2);out.lights=out.lights.concat(nn.slice(2));
      if(SP.rain)out.rain=Array.from({length:26},()=>({x:R()*200,o:R()*40,v:34+R()*14}));
      if(SP.bubbles)out.bub=Array.from({length:7},()=>({x:8+R()*164,o:R()*37,v:3.5+R()*3,w:R()*6.3}));
      return out;};
    lk.live=(c,s,t)=>{if(!t)return;let f=FX[s];if(!f){f=FX[s]=build(s);if(!f)return;}
      const pa=c.globalAlpha,pc=c.globalCompositeOperation,pf=c.fillStyle,sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
      const M=(x,y)=>x>=0&&x<180&&y>=y0&&y<=y1&&f.mask[y*180+x];
      if(H){const fx={c,f,dy,dot:(x,y,col,a)=>{x=Math.round(x);y=Math.round(y)+dy;if(a<=.02||!M(x,y))return;c.globalAlpha=Math.min(1,a);c.fillStyle=col;c.fillRect(x,y,1,1);}};
        try{H.draw(fx,f,t);}catch(e){}c.globalAlpha=pa;c.globalCompositeOperation=pc;c.fillStyle=pf;c.imageSmoothingEnabled=sm;return;}
      for(const L of f.lights){const a=.5+.5*Math.sin(t*6.283/L.per+L.ph);c.globalAlpha=.42*a*a;for(const p of L.px){c.fillStyle=p.hi;c.fillRect(p.x,p.y,1,1);}}
      for(const S of f.stars){const u=(t/S.per+S.ph)%2.2;if(u>.22)continue;const a=Math.sin(u/.22*Math.PI);for(const p of S.px){c.globalAlpha=a;c.fillStyle='#fffbe8';c.fillRect(p.x,p.y,1,1);c.globalAlpha=a*.45;c.fillRect(p.x-1,p.y,1,1);c.fillRect(p.x+1,p.y,1,1);c.fillRect(p.x,p.y-1,1,1);c.fillRect(p.x,p.y+1,1,1);}}
      c.globalAlpha=1;for(const N of f.flick){const u=(t+N.ph*2)%(6+N.per);if(!(u<.07||u>.16&&u<.23))continue;for(const p of N.px){c.fillStyle=p.lo;c.fillRect(p.x,p.y,1,1);}}
      if(f.rain){c.fillStyle='#a8d8ff';for(const r of f.rain){const yy=y0+((t*r.v+r.o*9)%(y1-y0+6))-3;for(let k=0;k<3;k++){const y=Math.floor(yy+k),x=Math.floor(r.x-(yy+k)*.35)%180;if(M(x,y)){c.globalAlpha=.22+.12*k;c.fillRect(x,y,1,1);}}}}
      if(f.bub){c.fillStyle='#d8f4ff';for(const b of f.bub){const y=Math.floor(y1-((t*b.v+b.o)%(y1-y0))),x=Math.floor(b.x+Math.sin(t*1.7+b.w)*1.2);if(M(x,y)){c.globalAlpha=.75;c.fillRect(x,y,1,1);}}}
      if(SP.scan){const[xa,xb,ya,yb]=SP.scan,y=ya+Math.floor((t*7)%(yb-ya+14));if(y<=yb){c.globalCompositeOperation='lighter';c.fillStyle='#1a4a24';for(let x=xa;x<=xb;x++){if(M(x,y)){c.globalAlpha=.9;c.fillRect(x,y,1,1);}if(M(x,y-1)){c.globalAlpha=.4;c.fillRect(x,y-1,1,1);}}c.globalCompositeOperation=pc;}}
      if(SP.shimmer){const[ya,yb]=SP.shimmer,step=Math.floor(t/(SP.slow?.9:.45));c.globalAlpha=1;
        for(let y=ya;y<=yb;y++){const sh=(hash(id+y+':'+step)%3)-1;if(!sh||(SP.slow&&hash('h'+y+step)%3))continue;let x=0;
          while(x<180){while(x<180&&!M(x,y))x++;const xs=x;while(x<180&&M(x,y))x++;const xe=x;if(xe-xs<3)continue;   // one run of picture between posts, moved a pixel within itself
            c.save();c.beginPath();c.rect(xs,y,xe-xs,1);c.clip();c.drawImage(f.im,xs,y-dy,xe-xs,1,xs+sh,y,xe-xs,1);c.restore();}}}
      c.globalAlpha=pa;c.globalCompositeOperation=pc;c.fillStyle=pf;c.imageSmoothingEnabled=sm;};}
})();
