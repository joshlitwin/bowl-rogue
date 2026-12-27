// ================= alley arrivals (24 December, docs/design/arrivals.md): a few seconds of getting there before the first game at each alley =================
// ARR.add(id,{len,sign,marks,cues,brief,draw(c,t,o)}) : a scene, tools/arrivals/scenes/<id>.js. ARR.start(o) plays one over the page, ARR.draw(id,c,t,o) draws any moment of it.
// A scene draws the same picture for the same t in any order: no state kept between frames, no Math.random (use A.hash). Coordinates are the game's lane canvas: x 0 to 180,
// y 0 to 300 always shows; tall phones also show -45 to 345, so paint that far.
const ARR=(()=>{
  const S={},W=180,PAD=45;
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,u)=>a+(b-a)*u,io=u=>u*u*(3-2*u),eo=u=>1-(1-u)*(1-u)*(1-u),ei=u=>u*u*u,back=(u,k=1.6)=>1+(k+1)*Math.pow(u-1,3)+k*Math.pow(u-1,2);
  const h2=(a,b=0)=>{let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
  const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],thr=(x,y)=>(B4[(y&3)*4+(x&3)]+.5)/16;
  const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k;};
  const px=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255];},hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.round(cl(v,0,255)).toString(16).padStart(2,'0')).join('');
  const mix=(a,b,u)=>{const p=rgb(a),q=rgb(b);return hex(lerp(p[0],q[0],u),lerp(p[1],q[1],u),lerp(p[2],q[2],u));};
  const ramp=(cols,L,x,y)=>{const n=cols.length-1,v=cl(L,0,.999)*n,i=Math.floor(v);return cols[v-i>thr(x,y)?i+1:i];};   // a dithered step between hand-picked colours
  const KEEP={},keep=(k,f)=>KEEP[k]||(KEEP[k]=f());   // anything slow to draw, drawn once
  // f(x,y) returns a '#rrggbb' or null for clear; drawn once into a canvas of w by h
  const paint=(key,w,h,f)=>keep(key,()=>{const k=mk(w,h),q=k.getContext('2d'),im=q.createImageData(w,h),D=im.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=f(x,y);if(!v)continue;const p=rgb(v),i=(y*w+x)*4;D[i]=p[0];D[i+1]=p[1];D[i+2]=p[2];D[i+3]=255;}q.putImageData(im,0,0);return k;});
  // ---- the alley's own backdrop, 180x52 as the game shows it (games 1, 2, 3 of the alley). Glass alleys fill rows 11 to 47, wall alleys rows 0 to 51
  const wall=(id,n=0)=>{const k=keep('w'+id+n,()=>{const k=mk(180,68);try{LOOKS.byId[id].wall(k.getContext('2d'),n);}catch(e){}return k;}),L=LOOKS.byId[id];if(L&&L.here&&!L.here(n))delete KEEP['w'+id+n];return k;};   // drawn again until its picture has arrived
  const live=(c,id,n,t,x=0,y=0)=>{c.save();c.translate(x,y);c.drawImage(wall(id,n),0,0);try{const L=LOOKS.byId[id];if(L.live)L.live(c,n,t);}catch(e){}c.restore();};   // moving, as in the game
  const art=(id,n=0)=>{const D=window.BDART&&BDART[id];if(!D)return null;if(!D.steps[n]){if(window.BDNEED)BDNEED(id);return null;}const im=keep('a'+id+n,()=>{const i=new Image();i.src=D.steps[n];return i;});return im.complete&&im.naturalWidth?im:null;};   // the painting alone, no window posts (180x40 or 180x52)
  const glass=id=>!(window.BDART&&BDART[id]&&BDART[id].region==='wall');
  // the colours of the painting, most used first
  const pal=id=>keep('p'+id,()=>{const i=art(id);if(!i){delete KEEP['p'+id];return['#1c100a','#8a4a1c','#e8a850'];}const k=mk(i.naturalWidth,i.naturalHeight),q=k.getContext('2d');q.drawImage(i,0,0);const D=q.getImageData(0,0,k.width,k.height).data,N={};for(let j=0;j<D.length;j+=4){const h=hex(D[j],D[j+1],D[j+2]);N[h]=(N[h]||0)+1;}return Object.keys(N).sort((a,b)=>N[b]-N[a]);});
  const zoom=(c,im,sx,sy,sw,sh,dx,dy,dw,dh)=>{c.imageSmoothingEnabled=false;c.drawImage(im,sx,sy,sw,sh,Math.round(dx),Math.round(dy),Math.round(dw),Math.round(dh));};
  const spr=(c,im,x,y,a=0,s=1)=>{c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(x),Math.round(y));if(a)c.rotate(a);c.scale(s,s);c.drawImage(im,-Math.floor(im.width/2),-Math.floor(im.height/2));c.restore();};
  const pin=(k='plain',H=42)=>keep('n'+k+H,()=>{try{return bigPin(H,k==='plain'?'p5':k,[]).cv;}catch(e){return paint('np'+H,Math.round(H*.4),H,()=>'#f4ead4');}});
  const dark=(c,a,col='#000000')=>{if(a<=0)return;c.save();c.globalAlpha=cl(a);px(c,0,-PAD,W,390,col);c.restore();};
  const disc=(c,x,y,r,col)=>{c.fillStyle=col;x=Math.round(x);y=Math.round(y);for(let j=-Math.floor(r);j<=r;j++){const w=Math.floor(Math.sqrt(Math.max(0,r*r-j*j)));c.fillRect(x-w,y+j,2*w+1,1);}};
  const glow=(c,x,y,r,col,d=1)=>{x=Math.round(x);y=Math.round(y);c.fillStyle=col;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const q=Math.hypot(i,j)/r;if(q<1&&(1-q)*(1-q)*d>thr(x+i+64,y+j+64))c.fillRect(x+i,y+j,1,1);}};   // dithered light
  // the alley's name in the game's own heading face, sharp-edged. lit 0..1; colours are the scene's
  const word=(s,size,col)=>keep('t'+s+size+col,()=>{const k=mk(400,size*2),q=k.getContext('2d',{willReadFrequently:true});q.font=size+"px 'Fugaz One'";q.textBaseline='middle';q.fillStyle=col;q.fillText(s,4,size);const w=Math.min(400,Math.ceil(q.measureText(s).width)+8),im=q.getImageData(0,0,w,size*2),D=im.data,p=rgb(col);for(let i=0;i<D.length;i+=4){const on=D[i+3]>110;D[i]=p[0];D[i+1]=p[1];D[i+2]=p[2];D[i+3]=on?255:0;}const o=mk(w,size*2);o.getContext('2d').putImageData(im,0,0);return o;});
  const name=(c,s,x,y,size,col,edge,a=1)=>{const w=word(s,size,col);c.save();c.globalAlpha=a;const X=Math.round(x-w.width/2),Y=Math.round(y-size);if(edge){const e=word(s,size,edge);for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[0,2],[1,2]])c.drawImage(e,X+i,Y+j);}c.drawImage(w,X,Y);c.restore();return w.width;};
  // ---- where every scene ends: the lane exactly as the game is about to show it (180x300 at 0,0)
  const lane=(c,o)=>{if(o.lane)c.drawImage(o.lane,0,0,180,300);else{c.drawImage(wall(o.id),0,0);px(c,0,68,180,232,'#6a4a2c');}};
  const under=(c,o)=>{px(c,0,-PAD,W,PAD,'#0a0604');px(c,0,300,W,PAD,'#0a0604');lane(c,o);};
  const A={cl,sg,lerp,io,eo,ei,back,hash:h2,thr,mk,px,rgb,hex,mix,ramp,keep,paint,wall,live,art,glass,pal,zoom,spr,pin,dark,disc,glow,word,name,lane,under,W,PAD};
  function draw(id,c,t,o){const s=S[id],H=c.canvas.height;o=Object.assign({name:'',hint:false,still:false},o,{id});c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;px(c,0,0,W,H,'#0a0604');c.translate(0,Math.round((H-300)/2));
    if(t>=s.len-.02){under(c,o);return;}c.save();s.draw(c,t,o,A);c.restore();}
  let R=null;const stop=()=>{const r=R;R=null;if(!r)return;cancelAnimationFrame(r.raf);removeEventListener('resize',r.fit);r.cv.remove();};
  // o: {id,name,hint,brief,still,lane,rect(),host,snd(n,a),done()}. A touch anywhere goes on to the lane.
  function start(o){stop();const s=S[o.id];if(!s){o.done();return;}const cv=document.createElement('canvas'),r=R={cv,raf:0};cv.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);image-rendering:pixelated;display:block';o.host.appendChild(cv);
    r.fit=()=>{const w=o.host.clientWidth||innerWidth,h=o.host.clientHeight||innerHeight,H=Math.max(300,Math.min(390,Math.ceil(180*h/Math.max(1,w))));if(cv.width!==180||cv.height!==H){cv.width=180;cv.height=H;}const k=Math.max(w/180,h/H);cv.style.width=180*k+'px';cv.style.height=H*k+'px';r.k=k;r.w=w;r.h=h;};r.fit();addEventListener('resize',r.fit);
    const c=cv.getContext('2d'),cues=(s.cues||[]).slice().sort((a,b)=>a[0]-b[0]);let t=o.brief?s.brief||Math.max(0,s.len-2.2):0,last=null,q=0,end=null;while(q<cues.length&&cues[q][0]<t)q++;
    r.skip=()=>{if(end===null)end=0;};
    // its pictures are drawn once before it starts (a few at a time, behind black), so nothing catches while it plays
    const wk=mk(180,cv.height),wc=wk.getContext('2d');let wi=0;const WN=14;const warm=()=>{if(R!==r)return;const n0=performance.now();while(wi<WN&&performance.now()-n0<12){try{draw(o.id,wc,t+(s.len-t)*wi/WN,o);}catch(e){}wi++;}if(wi<WN&&end===null){r.raf=requestAnimationFrame(warm);return;}try{o.begin&&o.begin();}catch(e){}r.raf=requestAnimationFrame(tick);};
    const tick=now=>{if(R!==r)return;const dt=last===null?0:Math.min(.1,Math.max(0,(now-last)/1000));last=now;
      if(o.still){t=end===null?t+dt:s.len;try{draw(o.id,c,t<1.4?s.stillAt||s.len*.55:s.len,o);}catch(e){console.error(e);t=9;}if(t>=1.7){stop();o.done();return;}r.raf=requestAnimationFrame(tick);return;}
      if(end===null){t+=dt;while(q<cues.length&&cues[q][0]<=t){const k=cues[q++];try{o.snd&&o.snd(k[1],k[2]);}catch(e){}}if(t>=s.len)end=0;}else end+=dt;
      try{draw(o.id,c,end===null?t:s.len,o);}catch(e){console.error('arrival',o.id,e);stop();o.done();return;}
      // the last picture settles onto the game's own lane
      if(end!==null){const u=io(cl(end/.32)),b=o.rect&&o.rect();if(b&&b.width){const k=lerp(r.k,b.width/180,u),x=lerp(r.w/2,b.left+b.width/2,u),y=lerp(r.h/2,b.top+150*b.width/180,u);cv.style.transform='translate(-50%,-50%) translate('+(x-r.w/2)+'px,'+(y-r.h/2)+'px) scale('+k/r.k+')';}if(end>=.34){stop();o.done();return;}}
      r.raf=requestAnimationFrame(tick);};r.raf=requestAnimationFrame(warm);}
  return{add:(id,s)=>{S[id]=s;},has:id=>!!S[id],S,A,draw,start,stop,skip:()=>{if(R&&R.skip)R.skip();},get on(){return!!R;}};
})();
