// Preview: reading the pins while aiming. Injected into labs/preview/index.html by tools/preview/build.js.
// 14 December, 14:15 (Josh: "D plus C but only on when you interact"), then 18:22 ("Yes to all 3", after "The zoom feels very off… I'd rather
// the zoom have an artificially higher definition… The icon on the lane is not readable. The popup is still perfect though"):
// 1. The pin card (the popup): a tap on a pin opens its card in one fixed place across the middle of the lane. Its border wears the pin's mark.
// 2. Marks on the lane: no pictures at lane size. A pin whose rule pays when it falls wears an orange outline (knock it down); a pin whose rule
//    works while it stands wears a blue one (leave it standing). Plain pins and pins that only change how they grow or advance wear none.
// 3. Look closer in high definition: once the camera has glided in, the pins are redrawn sharp at the view's own size, each with its picture
//    and worth on a tag above it, over the lane softened behind them. Holding Next while zoomed shows the next frame the same way.
(function(){
// which pins wear which mark (the classing is Claude's first pass, 14 December; Josh to correct)
const HIT=new Set(['crown','king','twin','echo','encore','ringer','veteran','burner','target','landslide','forfeit','doubles','respot','legacy','messenger','rake','rookie','shield','bomb','kick','pull','toll']);
const LEAVE=new Set(['sleeper','runaway','tall','pennant','fuse','breakaway','prize','channel','dwood','foul','openf','lantern','mirror']);
const MK={hit:'#ff8a3d',leave:'#5cc8ff'};
function markOf(it){if(!it)return null;const ts=[it.t,it.t2].filter(Boolean);if(ts.some(t=>HIT.has(t)))return 'hit';if(ts.some(t=>LEAVE.has(t)))return 'leave';return null;}
window.READ={markOf,HIT,LEAVE,MK,hd:false,drawn:0};

// 1. the card in a fixed place, its border in the pin's mark
const pk0=peek;peek=function(q){pk0(q);const el=$('laneInfo');if(el.hidden)return;el.classList.add('dcard');const r=cv.getBoundingClientRect(),st=el.parentNode.getBoundingClientRect();
  const a=el.querySelector('.arw');if(a)a.remove();el.style.width=(r.width-12)+'px';el.style.left=(r.left-st.left+6)+'px';el.style.top=(r.top-st.top+r.height*.5)+'px';
  const m=markOf(q&&q.item);el.style.borderColor=m?MK[m]:'';};

// 2. the outline on the lane: drawn behind the pin, one lane pixel wide, from the pin's own sprite
let CUR=null;const OUT={};
function outline(s,col){const id=(s._oid||(s._oid=Math.random().toString(36).slice(2)))+col;if(OUT[id])return OUT[id];
  const w=s.width,h=s.height,d=s.getContext('2d').getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=w+2;o.height=h+2;const q=o.getContext('2d');q.fillStyle=col;
  const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>40;
  for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)))q.fillRect(x+1,y+1,1,1);
  return OUT[id]=o;}
const dp0=drawPin;drawPin=function(o,cm,p){if(READ.hd&&cm.id==='lane')return;CUR=p;try{dp0(o,cm,p);}finally{CUR=null;}};
const du0=drawPinUp;drawPinUp=function(o,cm,K,X,Y){if(CUR&&!CUR.down&&cm.id==='lane'&&g.mode==='aim'){const m=markOf(CUR.item);if(m&&o.pins[K])c.drawImage(outline(o.pins[K],MK[m]),X-5,Y-18);}du0(o,cm,K,X,Y);};
const pl0=pinLabel;pinLabel=function(cm,p,X,Y){if((READ.hd||READ.tagsOff)&&cm.id==='lane')return;return pl0(cm,p,X,Y);};

// 3. the high-definition view
const zv=$('zoomView'),zc=zv&&zv.querySelector('canvas');if(!zv)return;
const hz=document.createElement('canvas');hz.id='zoomHD';zv.insertBefore(hz,zc.nextSibling);hz.hidden=true;
const IM={};for(const k in ICONS){const im=new Image();im.onload=()=>{IM[k]=im;};im.src=ICONS[k];}
function list(){if(typeof nextOn==='function'&&nextOn()){const P=preview();if(P)return P.kept.filter(p=>!p.down&&!p.gone);}
  return g.pins.filter(p=>!p.down&&!p.gone&&!p.broke);}
function rr(q,x,y,w,h,r){q.beginPath();q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath();}
function drawHD(){const W=zv.clientWidth,H=zv.clientHeight,dpr=Math.min(3,devicePixelRatio||1),pw=Math.round(W*dpr),ph=Math.round(H*dpr);
  if(hz.width!==pw||hz.height!==ph){hz.width=pw;hz.height=ph;}
  const q=hz.getContext('2d'),v=ZOOM.view(),S0=cv.width/LW,s=pw/v.w,cs=s/dpr,cm=CAM[T.cam];
  // the lane behind, softened (the pins themselves are left out of it while this view is up)
  q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.clearRect(0,0,pw,ph);q.save();q.filter=`blur(${Math.round(cs*.5*dpr)}px)`;q.drawImage(cv,v.x*S0-2,v.y*S0-2,v.w*S0+4,v.h*S0+4,-2*s/S0,-2*s/S0,pw+4*s/S0,ph+4*s/S0);q.restore();
  q.fillStyle='rgba(20,10,6,.18)';q.fillRect(0,0,pw,ph);
  const Hc=Math.max(16,Math.round(17*cs)),ps=list().map(p=>{const a=cm.proj(p.x,p.y);return{p,X:Math.round(a.X),Y:Math.round(a.Y)};}).sort((a,b)=>a.Y-b.Y);
  q.imageSmoothingEnabled=false;
  for(const e of ps){const p=e.p,it=p.item||{t:'plain'},pw2=it.pw||[],bp=bigPin(Hc,p.kind||'p5',pw2,{slots:pw2.length>0}),sx=(e.X+.5-v.x)*s,sy=(e.Y+1-v.y)*s,dw=bp.w*dpr,dh=bp.h*dpr,x=Math.round(sx-dw/2),y=Math.round(sy-bp.base*dpr);
    q.fillStyle='rgba(10,5,2,.45)';q.beginPath();q.ellipse(sx,sy+2*dpr,bp.baseHW*dpr*1.4,bp.baseHW*dpr*.5,0,0,7);q.fill();
    const m=p===AIMPIN?'#ffd866':MK[markOf(p.item)];
    if(m){q.save();const o=Math.max(2,Math.round(dpr*1.5));q.filter=`drop-shadow(${o}px 0 0 ${m}) drop-shadow(-${o}px 0 0 ${m}) drop-shadow(0 ${o}px 0 ${m}) drop-shadow(0 -${o}px 0 ${m})`;q.drawImage(bp.cv,x,y,dw,dh);q.restore();}
    q.drawImage(bp.cv,x,y,dw,dh);
    if(p.shield>0){q.strokeStyle='#e8eef8';q.lineWidth=Math.max(2,dpr*1.5);for(let i=0;i<Math.min(3,p.shield);i++){q.beginPath();q.ellipse(sx,y+(4+i*4)*dpr,(bp.w/2+3+i*3)*dpr,(6+i*3)*dpr,0,Math.PI,2*Math.PI);q.stroke();}}
    e.top=y;e.sx=sx;}
  // the tags: picture and worth, sharp, above each head; drawn after every pin so none is hidden
  READ.drawn=0;const fs=Math.max(11,Math.round(Hc*.27)),pad=Math.round(3*dpr);q.font=`600 ${fs*dpr}px "Jost",sans-serif`;q.textBaseline='middle';
  for(const e of ps){const p=e.p,it=p.item||{},ks=[it.t,it.t2].filter(k=>k&&IM[k]),pv=p.show!==undefined?p.show:p.v,str=String(pv);
    let isz=Math.round((ks.length>1?Hc*.27:Hc*.34)*dpr/16)*16;isz=Math.max(32,isz);
    const tw=q.measureText(str).width,w=ks.length*isz+(ks.length?pad:0)+tw+2*pad,h=Math.max(isz,fs*dpr*1.1)+pad,x=Math.round(e.sx-w/2),y=Math.round(e.top-h+Hc*.12*dpr);
    const tn=fxTint(p);q.fillStyle=tn||'rgba(20,10,6,.88)';rr(q,x,y,w,h,4*dpr);q.fill();
    let xx=x+pad;for(const k of ks){q.drawImage(IM[k],xx,y+(h-isz)/2,isz,isz);xx+=isz;READ.drawn++;}if(ks.length)xx+=pad;
    q.fillStyle=tn?FXE:(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8';q.fillText(str,xx,y+h/2+dpr);}}

// 3b. the middle ground (14 December, 18:48; Josh: "Icons more readable - pins look super inconsistent with our look and the experience is rough. Is
// there a middle ground?"): the default since then. The lane stays as it is drawn (crisp, a little dimmed, no blur); the pins and their tags are
// pixel art at the size of the lane's own pixels, so they look like the game, only with more of them; the numbers are the game's digits; and the
// pins are drawn this way through the whole glide, in and out, so nothing swaps. ?zoomhd=smooth gives the 18:22 view back to compare.
// which look (14 December, 19:27; Josh: "Try the improved zoom please or propose similar cheaper treatments"): sharp (default) redraws the whole
// view at the screen's own resolution; soft pixels smooths the lane's pixels with a pixel-art scaler; pixel is the 18:48 middle ground; smooth
// (?zoomhd=smooth only) the 18:22 one. A chip in the view's corner switches between the first three; the choice is kept.
const LOOKS=['soft','sharp','pixel'],LOOKN={sharp:'Sharp',soft:'Soft pixels',pixel:'Pixel'};
let MODE=(()=>{const q=(location.search.match(/[?&]zoomhd=(\w+)/)||[])[1];if(q==='smooth')return q;if(LOOKS.includes(q))return q;try{const v=LSX.getItem('advten-zoomlook');if(LOOKS.includes(v))return v;}catch(e){}return 'soft';})();   // soft since 14 December, 19:49 (Josh: "Let’s try soft pixels yes")
const SMOOTH=MODE==='smooth';READ.mode=MODE;
const RI={};
function icon(k,N){const id=k+N;if(RI[id])return RI[id];const im=IM[k];if(!im)return null;
  const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const qa=a.getContext('2d');qa.drawImage(im,0,0);const src=qa.getImageData(0,0,a.width,a.height).data,W=a.width,sc=W/N;
  const pal=[];for(let i=0;i<src.length;i+=4)if(src[i+3]>128){const c=[src[i],src[i+1],src[i+2]];if(!pal.some(p=>p[0]===c[0]&&p[1]===c[1]&&p[2]===c[2]))pal.push(c);}
  const o=document.createElement('canvas');o.width=o.height=N;const qo=o.getContext('2d'),img=qo.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let A=0,r=0,gg=0,b=0,n=0;for(let sy=Math.floor(y*sc);sy<Math.ceil((y+1)*sc);sy++)for(let sx=Math.floor(x*sc);sx<Math.ceil((x+1)*sc);sx++){
      const wt=(Math.min((x+1)*sc,sx+1)-Math.max(x*sc,sx))*(Math.min((y+1)*sc,sy+1)-Math.max(y*sc,sy));if(wt<=0)continue;n+=wt;const i=(sy*W+sx)*4;if(src[i+3]<=128)continue;A+=wt;r+=src[i]*wt;gg+=src[i+1]*wt;b+=src[i+2]*wt;}
    if(A<n*.45)continue;r/=A;gg/=A;b/=A;let best=pal[0],bd=1e9;for(const p of pal){const d=(p[0]-r)**2+(p[1]-gg)**2+(p[2]-b)**2;if(d<bd){bd=d;best=p;}}
    const j=(y*N+x)*4;img.data[j]=best[0];img.data[j+1]=best[1];img.data[j+2]=best[2];img.data[j+3]=255;}
  qo.putImageData(img,0,0);return RI[id]=o;}
const TG={};
function tag(ks,str,col,N){const id=ks.join('+')+'|'+str+'|'+col+'|'+N;if(TG[id])return TG[id];const m=Math.max(1,Math.round(N/8)),tw=str.length*4*m-m,pad=2,
    n=ks.length>1?Math.round(N*.8):N,w=pad+ks.length*(n+1)+tw+pad,h=Math.max(n,5*m)+2*pad,o=document.createElement('canvas');o.width=w;o.height=h;const q=o.getContext('2d');
  q.fillStyle='rgba(20,10,6,.88)';q.fillRect(1,0,w-2,h);q.fillRect(0,1,w,h-2);let x=pad;for(const k of ks){const ic=icon(k,n);if(ic)q.drawImage(ic,x,Math.round((h-n)/2));x+=n+1;}
  txt(q,str,x,Math.round((h-5*m)/2),col,m);return TG[id]=o;}
function drawPix(){const W=zv.clientWidth,H=zv.clientHeight,dpr=Math.min(3,devicePixelRatio||1),pw=Math.round(W*dpr),ph=Math.round(H*dpr);
  if(hz.width!==pw||hz.height!==ph){hz.width=pw;hz.height=ph;}
  const q=hz.getContext('2d'),v=ZOOM.view(),s=pw/v.w,cm=CAM[T.cam],z=ZOOM.target?ZOOM.target():null;q.clearRect(0,0,pw,ph);q.imageSmoothingEnabled=false;
  q.fillStyle='rgba(20,10,6,.22)';q.fillRect(0,0,pw,ph);
  // the art's size: the pin as tall as it will be once the glide ends, in pixels the size of the lane's own
  const lanePx=dpr*W/LW,sEnd=pw/(z?z.w:v.w),Ha=Math.max(17,Math.round(17*sEnd/lanePx)),P=17*s/Ha,N=Math.max(10,Math.min(22,Math.round(Ha*.42)));
  const ps=list().map(p=>{const a=cm.proj(p.x,p.y);return{p,X:Math.round(a.X),Y:Math.round(a.Y)};}).sort((a,b)=>a.Y-b.Y);
  for(const e of ps){const p=e.p,it=p.item||{t:'plain'},pw2=it.pw||[],bp=bigPin(Ha,p.kind||'p5',pw2,{slots:pw2.length>0}),sx=(e.X+.5-v.x)*s,sy=(e.Y+1-v.y)*s,x=Math.round(sx-bp.w*P/2),y=Math.round(sy-bp.base*P);
    q.fillStyle='rgba(10,5,2,.45)';q.fillRect(Math.round(sx-bp.baseHW*P*1.3),Math.round(sy),Math.round(bp.baseHW*P*2.6),Math.round(2*P));
    const m=p===AIMPIN?'#ffd866':MK[markOf(p.item)];if(m){const ol=outline(bp.cv,m);q.drawImage(ol,x-P,y-P,ol.width*P,ol.height*P);}
    q.drawImage(bp.cv,x,y,bp.w*P,bp.h*P);
    if(p.shield>0){q.fillStyle='#e8eef8';for(let i=0;i<Math.min(3,p.shield);i++){const r=bp.w/2+2+i*2;for(let dx=-r;dx<=r;dx++){const dy=Math.round(Math.sqrt(Math.max(0,1-(dx/r)**2))*(2+i*1.5));q.fillRect(Math.round(sx+dx*P),Math.round(y+(1-dy)*P),Math.ceil(P),Math.ceil(P));}}}
    e.top=y;e.sx=sx;}
  READ.drawn=0;
  for(const e of ps){const p=e.p,it=p.item||{},ks=[it.t,it.t2].filter(k=>k&&IM[k]),pv=p.show!==undefined?p.show:p.v,tn=fxTint(p),
      col=tn?FXE:(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8',t=tag(ks,String(pv),col,N),_c=(READ.drawn+=ks.length),x=Math.round(e.sx-t.width*P/2),y=Math.round(e.top-(t.height-Math.round(Ha*.12))*P);
    if(tn){q.fillStyle=tn;q.fillRect(x-P,y-P,(t.width+2)*P,(t.height+2)*P);}q.drawImage(t,x,y,t.width*P,t.height*P);}}

// 3c. sharp: the lane, its boards, the gutters, the red line, the ring, the diamond, the ball's dots and the pins all drawn again at the screen's own
// resolution (the boards' colours are taken from the lane as it is drawn). It fades in over the glide and the pins hand over once it has settled.
let LASTO=null;const bt0=buildTheme;buildTheme=function(x){const o=bt0(x);if(x===THEME.rec||!LASTO)LASTO=o;LASTO=o;return o;};
function hash(i){let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function sampler(){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,S0=cv.width/LW,cm=CAM[T.cam];
  return (x,y,r=2)=>{const a=cm.proj(x,y),X=Math.round(a.X*S0),Y=Math.round(a.Y*S0);let R=0,G2=0,B=0,n=0;for(let yy=Y-r;yy<=Y+r;yy++)for(let xx=X-r;xx<=X+r;xx++){if(xx<0||yy<0||xx>=cv.width||yy>=cv.height)continue;const i=(yy*cv.width+xx)*4;R+=d[i];G2+=d[i+1];B+=d[i+2];n++;}
    return n?[R/n,G2/n,B/n]:[120,80,40];};}
const rgb=(c,f=1,a=1)=>`rgba(${Math.min(255,c[0]*f)|0},${Math.min(255,c[1]*f)|0},${Math.min(255,c[2]*f)|0},${a})`;
let WOOD=null,GUT=null;
function drawSharp(){const W=zv.clientWidth,H=zv.clientHeight,dpr=Math.min(3,devicePixelRatio||1),pw=Math.round(W*dpr),ph=Math.round(H*dpr);
  if(hz.width!==pw||hz.height!==ph){hz.width=pw;hz.height=ph;}
  const q=hz.getContext('2d'),v=ZOOM.view(),s=pw/v.w,cm=CAM[T.cam],z=ZOOM.target(),sEnd=pw/z.w,S0=cv.width/LW,o=LASTO||{},M=(x,y)=>{const a=cm.proj(x,y);return[(a.X-v.x)*s,(a.Y-v.y)*s];};
  if(!WOOD){const sm=sampler(),ly=LINEY(),ws=[];for(const x of [G.L+30,G.L+90,G.R-90,G.R-30])for(const y of [ly+30,ly+70,G.SY-60])ws.push(sm(x,y,3));WOOD=[0,1,2].map(i=>ws.reduce((a,c)=>a+c[i],0)/ws.length);GUT=sm((G.WL+G.L)/2,ly+40,2);}
  // the far end and the room: the lane's own drawing, softened (scenery, far off)
  q.clearRect(0,0,pw,ph);q.save();q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.filter=`blur(${Math.round(s*.35)}px)`;q.drawImage(cv,v.x*S0,v.y*S0,v.w*S0,v.h*S0,0,0,pw,ph);q.restore();
  const Y0=G.BACK,Y1=G.FOUL+80,line=(x,y0,y1)=>{const P=[];for(let i=0;i<=14;i++)P.push(M(x,y0+(y1-y0)*i/14));return P;},poly=(xa,xb,y0,y1)=>{const A=line(xa,y0,y1),B=line(xb,y0,y1).reverse();q.beginPath();A.concat(B).forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();};
  // gutters: rounded channels
  for(const [a,b] of [[G.WL,G.L],[G.R,G.WR]]){poly(a,b,Y0,Y1);const p0=M(a,G.EY),p1=M(b,G.EY),gr=q.createLinearGradient(p0[0],0,p1[0],0);gr.addColorStop(0,rgb(GUT,1.15));gr.addColorStop(.5,rgb(GUT,.55));gr.addColorStop(1,rgb(GUT,1.15));q.fillStyle=gr;q.fill();}
  // the boards: twenty, each its own tone, a fine seam between them and a few grain streaks along each
  const NB=20,bw=(G.R-G.L)/NB;
  for(let i=0;i<NB;i++){const xa=G.L+i*bw,xb=xa+bw,f=.93+hash(i)*.14;poly(xa,xb,Y0,Y1);const t=M(0,Y0)[1],bt=M(0,Y1)[1],gr=q.createLinearGradient(0,t,0,bt);gr.addColorStop(0,rgb(WOOD,f*.82));gr.addColorStop(.55,rgb(WOOD,f));gr.addColorStop(1,rgb(WOOD,f*1.06));q.fillStyle=gr;q.fill();
    for(let k=0;k<5;k++){const x=xa+bw*(.15+.7*hash(i*7+k)),ya=Y0+(Y1-Y0)*hash(i*13+k*3),yb=ya+30+120*hash(i*5+k),P=line(x,ya,Math.min(Y1,yb));q.strokeStyle=rgb(WOOD,hash(i+k)>.5?1.12:.86,.55);q.lineWidth=Math.max(1,dpr*.8);q.beginPath();P.forEach((p,j)=>j?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke();}
    if(i){const P=line(xa,Y0,Y1);q.strokeStyle=rgb(WOOD,.68,.9);q.lineWidth=Math.max(1,dpr*.9);q.beginPath();P.forEach((p,j)=>j?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke();}}
  // the lane's edges and the far end
  for(const x of [G.L,G.R]){const P=line(x,Y0,Y1);q.strokeStyle='rgba(20,10,6,.85)';q.lineWidth=2*dpr;q.beginPath();P.forEach((p,j)=>j?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke();}
  {const a=M(G.WL,Y0),b=M(G.WR,Y0),c2=M(G.WR,Y0+10),d2=M(G.WL,Y0+10),gr=q.createLinearGradient(0,a[1],0,d2[1]);gr.addColorStop(0,'rgba(10,5,2,.95)');gr.addColorStop(1,'rgba(10,5,2,0)');q.fillStyle=gr;q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.lineTo(c2[0],c2[1]);q.lineTo(d2[0],d2[1]);q.closePath();q.fill();}
  // the red line, dashed as on the lane
  {const ly=LINEY();q.strokeStyle='#c8321f';q.lineWidth=Math.max(2,.9*s);q.lineCap='butt';for(let x=G.L;x<=G.R;x+=6){const a=M(x,ly),b=M(Math.min(G.R,x+3),ly);q.beginPath();q.moveTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.stroke();}}
  // the ball's dots, from the ball to where it ends
  if(g.mode==='aim'){const path=makePath(g.sx,g.ex,g.bend),A=aimReach(path),P=path.pts||[],stop=A.at?A.at.y:G.BACK;let acc=0,last=null;const r=Math.max(2,.62*s);
    for(const p of P){if(p.y<stop||p.y<G.BACK)break;if(last)acc+=Math.hypot(p.x-last.x,p.y-last.y);if(!last||acc>=7){acc=0;const m=M(p.x,p.y);q.fillStyle=o.dotSh||'#4a2412';q.beginPath();q.arc(m[0],m[1]+r*.5,r,0,7);q.fill();q.fillStyle=o.dot||'#fff8e8';q.beginPath();q.arc(m[0],m[1],r,0,7);q.fill();}last=p;}
    // the ring and the diamond (where the lane's own drawing put them)
    const HP=typeof HPOS!=='undefined'?HPOS:{};if(HP.aim){const X=(HP.aim.X-v.x)*s,Y=(HP.aim.Y-v.y)*s,rx=(HP.aim.rx||9)*s,ry=rx/3;q.lineWidth=Math.max(3,s*.9);q.strokeStyle=o.edge||'#2a160e';q.beginPath();q.ellipse(X,Y,rx+s*.6,ry+s*.6,0,0,7);q.stroke();q.strokeStyle=o.handle||'#d83a2a';q.beginPath();q.ellipse(X,Y,rx,ry,0,0,7);q.stroke();
      q.fillStyle=o.handle||'#d83a2a';q.fillRect(X-rx-5*s,Y-s*.45,4*s,s*.9);q.fillRect(X+rx+s,Y-s*.45,4*s,s*.9);}
    if(HP.bend){const X=(HP.bend.X-v.x)*s,Y=(HP.bend.Y-v.y)*s,r=5*s;q.fillStyle=o.edge||'#2a160e';q.beginPath();q.moveTo(X,Y-r-s);q.lineTo(X+r+s,Y);q.lineTo(X,Y+r+s);q.lineTo(X-r-s,Y);q.closePath();q.fill();q.fillStyle=o.handle||'#d83a2a';q.beginPath();q.moveTo(X,Y-r);q.lineTo(X+r,Y);q.lineTo(X,Y+r);q.lineTo(X-r,Y);q.closePath();q.fill();
      q.fillStyle='#fff2d8';q.fillRect(X-r*.55,Y-s*.5,s,s);q.fillRect(X+r*.55-s,Y-s*.5,s,s);}
    if(HP.ball&&HP.ball.X!==undefined){const X=(HP.ball.X-v.x)*s,Y=(HP.ball.Y-v.y)*s,r=(HP.ball.r||6)*s*.55;if(Y-r<ph){const gr=q.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);gr.addColorStop(0,'#ff8a6a');gr.addColorStop(.45,'#d83a2a');gr.addColorStop(1,'#7a1a10');q.fillStyle='rgba(10,5,2,.4)';q.beginPath();q.ellipse(X+r*.2,Y+r*.85,r*.9,r*.3,0,0,7);q.fill();q.fillStyle=gr;q.beginPath();q.arc(X,Y,r,0,7);q.fill();}}}
  // the pins, sharp, far ones first, then their tags
  const Hd=Math.max(24,Math.round(17*sEnd)),k=s/sEnd,ps=list().map(p=>{const a=cm.proj(p.x,p.y);return{p,X:a.X,Y:a.Y};}).sort((a,b)=>a.Y-b.Y);q.imageSmoothingEnabled=k<.999;
  for(const e of ps){const p=e.p,it=p.item||{t:'plain'},pw2=it.pw||[],bp=bigPin(Hd,p.kind||'p5',pw2,{slots:pw2.length>0}),sx=(Math.round(e.X)+.5-v.x)*s,sy=(Math.round(e.Y)+1-v.y)*s,dw=bp.w*k,dh=bp.h*k,x=sx-dw/2,y=sy-bp.base*k;
    q.fillStyle='rgba(10,5,2,.4)';q.beginPath();q.ellipse(sx,sy+s*.4,bp.baseHW*k*1.5,bp.baseHW*k*.5,0,0,7);q.fill();
    const m=p===AIMPIN?'#ffd866':MK[markOf(p.item)];if(m){q.save();const ow=Math.max(2,Math.round(dpr*1.6));q.filter=`drop-shadow(${ow}px 0 0 ${m}) drop-shadow(-${ow}px 0 0 ${m}) drop-shadow(0 ${ow}px 0 ${m}) drop-shadow(0 -${ow}px 0 ${m})`;q.drawImage(bp.cv,x,y,dw,dh);q.restore();}
    q.drawImage(bp.cv,x,y,dw,dh);
    if(p.shield>0){q.strokeStyle='#e8eef8';q.lineWidth=Math.max(2,dpr*1.5);for(let i=0;i<Math.min(3,p.shield);i++){q.beginPath();q.ellipse(sx,y+(4+i*4)*dpr,dw/2+(3+i*3)*dpr,(6+i*3)*dpr,0,Math.PI,2*Math.PI);q.stroke();}}
    e.top=y;e.sx=sx;}
  q.imageSmoothingEnabled=false;READ.drawn=0;const Hc=Hd*k/dpr,fs=Math.max(11,Math.round(Hc*.27)),pad=Math.round(3*dpr);q.font=`600 ${fs*dpr}px "Jost",sans-serif`;q.textBaseline='middle';
  for(const e of ps){const p=e.p,it=p.item||{},ks=[it.t,it.t2].filter(k2=>k2&&IM[k2]),pv=p.show!==undefined?p.show:p.v,str=String(pv);
    const isz=Math.max(32,Math.round((ks.length>1?Hc*.27:Hc*.34)*dpr/32)*32),tw=q.measureText(str).width,w=ks.length*isz+(ks.length?pad:0)+tw+2*pad,h=Math.max(isz,fs*dpr*1.1)+pad,x=Math.round(e.sx-w/2),y=Math.round(e.top-h+Hc*.12*dpr);
    const tn=fxTint(p);q.fillStyle=tn||'rgba(20,10,6,.88)';rr(q,x,y,w,h,4*dpr);q.fill();
    let xx=x+pad;for(const k2 of ks){q.drawImage(IM[k2],xx,y+(h-isz)/2,isz,isz);xx+=isz;READ.drawn++;}if(ks.length)xx+=pad;
    q.fillStyle=tn?FXE:(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8';q.fillText(str,xx,y+h/2+dpr);}}
// 3d. soft pixels: the lane as it is drawn, pins and all, run through a pixel-art scaler (Scale2x, twice) and then magnified smoothly, so edges
// round off instead of turning into blocks; the tags drawn sharp over it.
let EPXC=null;
function scale2x(src,w,h){const out=new Uint32Array(w*h*4),W2=w*2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=src[y*w+x],A=y?src[(y-1)*w+x]:P,B=x<w-1?src[y*w+x+1]:P,C=x?src[y*w+x-1]:P,D=y<h-1?src[(y+1)*w+x]:P;
    let e0=P,e1=P,e2=P,e3=P;if(C===A&&C!==D&&A!==B)e0=A;if(A===B&&A!==C&&B!==D)e1=B;if(D===C&&D!==B&&C!==A)e2=C;if(B===D&&B!==A&&D!==C)e3=D;const o=(y*2)*W2+x*2;out[o]=e0;out[o+1]=e1;out[o+W2]=e2;out[o+W2+1]=e3;}return out;}
function drawSoft(){const W=zv.clientWidth,H=zv.clientHeight,dpr=Math.min(3,devicePixelRatio||1),pw=Math.round(W*dpr),ph=Math.round(H*dpr);
  if(hz.width!==pw||hz.height!==ph){hz.width=pw;hz.height=ph;}
  const q=hz.getContext('2d'),v=ZOOM.view(),s=pw/v.w,S0=cv.width/LW,x0=Math.max(0,Math.floor(v.x*S0)-1),y0=Math.max(0,Math.floor(v.y*S0)-1),w=Math.min(cv.width-x0,Math.ceil(v.w*S0)+3),h=Math.min(cv.height-y0,Math.ceil(v.h*S0)+3);
  const id=cv.getContext('2d').getImageData(x0,y0,w,h),a=scale2x(new Uint32Array(id.data.buffer),w,h),b=scale2x(a,w*2,h*2);
  if(!EPXC)EPXC=document.createElement('canvas');EPXC.width=w*4;EPXC.height=h*4;const qe=EPXC.getContext('2d'),im=qe.createImageData(w*4,h*4);new Uint32Array(im.data.buffer).set(b);qe.putImageData(im,0,0);
  q.clearRect(0,0,pw,ph);q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';const f=4*S0;q.drawImage(EPXC,(v.x*S0-x0)*4,(v.y*S0-y0)*4,v.w*f,v.h*f,0,0,pw,ph);
  // tags over it, sharp (the lane's own number tags are off in this view)
  const cm=CAM[T.cam],ps=list().map(p=>{const m=cm.proj(p.x,p.y);return{p,X:m.X,Y:m.Y};}).sort((a,b)=>a.Y-b.Y),Hc=17*s/dpr;q.imageSmoothingEnabled=false;READ.drawn=0;
  const fs=Math.max(11,Math.round(Hc*.27)),pad=Math.round(3*dpr);q.font=`600 ${fs*dpr}px "Jost",sans-serif`;q.textBaseline='middle';
  for(const e of ps){const p=e.p,it=p.item||{},ks=[it.t,it.t2].filter(k2=>k2&&IM[k2]),pv=p.show!==undefined?p.show:p.v,str=String(pv),sx=(Math.round(e.X)+.5-v.x)*s,top=(Math.round(e.Y)-16-v.y)*s;
    const isz=Math.max(32,Math.round((ks.length>1?Hc*.27:Hc*.34)*dpr/32)*32),tw=q.measureText(str).width,ww=ks.length*isz+(ks.length?pad:0)+tw+2*pad,hh=Math.max(isz,fs*dpr*1.1)+pad,x=Math.round(sx-ww/2),y=Math.round(top-hh+Hc*.12*dpr);
    const tn=fxTint(p);q.fillStyle=tn||'rgba(20,10,6,.88)';rr(q,x,y,ww,hh,4*dpr);q.fill();let xx=x+pad;for(const k2 of ks){q.drawImage(IM[k2],xx,y+(hh-isz)/2,isz,isz);xx+=isz;READ.drawn++;}if(ks.length)xx+=pad;
    q.fillStyle=tn?FXE:(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8';q.fillText(str,xx,y+hh/2+dpr);}}
// the chip that switches looks
const chip=document.createElement('button');chip.type='button';chip.id='zoomLook';zv.appendChild(chip);const setChip=()=>{chip.textContent=SMOOTH?'Smooth':LOOKN[MODE];chip.setAttribute('aria-label','Zoom look: '+chip.textContent+'. Tap to switch.');};setChip();
chip.addEventListener('pointerdown',e=>e.stopPropagation());chip.addEventListener('pointerup',e=>e.stopPropagation());
chip.addEventListener('click',e=>{e.stopPropagation();if(SMOOTH)return;MODE=LOOKS[(LOOKS.indexOf(MODE)+1)%LOOKS.length];READ.mode=MODE;try{LSX.setItem('advten-zoomlook',MODE);}catch(_){ }setChip();});
(function tick(){try{const Zon=!!(window.ZOOM&&ZOOM.on&&g),aim=Zon&&g.mode==='aim';let on=false,hd=false,op=1;
  if(Zon){if(MODE==='smooth'){on=aim&&ZOOM.settled;hd=on;if(on)drawHD();}
    else if(MODE==='pixel'){on=true;hd=true;drawPix();}
    else if(MODE==='sharp'){on=true;const v=ZOOM.view(),z=ZOOM.target();op=z&&LW>z.w?Math.max(0,Math.min(1,(LW-v.w)/(LW-z.w))):1;hd=ZOOM.settled;drawSharp();}
    else if(MODE==='soft'){on=true;hd=false;READ.tags=true;drawSoft();}}
  READ.tagsOff=Zon&&MODE==='soft';hz.hidden=!on;hz.style.opacity=on?op:'';READ.hd=hd;chip.hidden=!(Zon&&ZOOM.settled);}catch(e){READ.hd=false;hz.hidden=true;console.error(e);}requestAnimationFrame(tick);})();
// a tap on a pin in the view: its card wears the pin's mark too
zv.addEventListener('pointerup',e=>{const cx=e.clientX,cy=e.clientY;setTimeout(()=>{const inf=zv.querySelector('.zinfo');if(!inf||inf.hidden||!ZOOM.on)return;
  const r=zc.getBoundingClientRect(),v=ZOOM.view(),pin=pinAt({x:v.x+(cx-r.left)/r.width*v.w,y:v.y+(cy-r.top)/r.height*v.h}),m=pin&&markOf(pin.item);inf.style.borderColor=m?MK[m]:'';},0);});

// 4. soft pixels on the normal lane too (14 December, 19:53; Josh chose "Soft lane in preview only"): every frame the lane is run through Scale2x
// twice into a canvas laid exactly over it (taps go through to the lane), which the browser shows smoothly. ?lane=pixel or the menu turns it off.
const SL=(()=>{let on=!/[?&]lane=pixel/.test(location.search);try{const v=LSX.getItem('advten-lanesoft');if(v==='0')on=false;if(v==='1')on=true;}catch(e){}return{on};})();READ.laneSoft=SL;
const sk=document.createElement('canvas');sk.id='laneSoft';sk.setAttribute('aria-hidden','true');cv.parentNode.insertBefore(sk,cv.nextSibling);
let BUF=null;
function s2x(src,dst,w,h){const W2=w*2;for(let y=0;y<h;y++){const r=y*w,up=y?r-w:r,dn=y<h-1?r+w:r,o0=y*2*W2;for(let x=0;x<w;x++){const P=src[r+x],A=src[up+x],B=x<w-1?src[r+x+1]:P,C=x?src[r+x-1]:P,D=src[dn+x];
  const o=o0+x*2;if(C===A&&C!==D&&A!==B)dst[o]=A;else dst[o]=P;if(A===B&&A!==C&&B!==D)dst[o+1]=B;else dst[o+1]=P;if(D===C&&D!==B&&C!==A)dst[o+W2]=C;else dst[o+W2]=P;if(B===D&&B!==A&&D!==C)dst[o+W2+1]=D;else dst[o+W2+1]=P;}}}
function laneSoft(){const w=cv.width,h=cv.height;if(!BUF||BUF.w!==w||BUF.h!==h){sk.width=w*4;sk.height=h*4;const im=sk.getContext('2d').createImageData(w*4,h*4);BUF={w,h,a:new Uint32Array(w*h*4),im,b:new Uint32Array(im.data.buffer)};}
  const src=new Uint32Array(cv.getContext('2d').getImageData(0,0,w,h).data.buffer);s2x(src,BUF.a,w,h);s2x(BUF.a,BUF.b,w*2,h*2);sk.getContext('2d').putImageData(BUF.im,0,0);}
let SLms=0;
(function soft(){try{const show=SL.on&&!(window.ZOOM&&ZOOM.on&&ZOOM.settled)&&cv.offsetParent!==null;sk.hidden=!show;
  if(show){const r=cv.getBoundingClientRect(),pr=sk.offsetParent?sk.offsetParent.getBoundingClientRect():{left:0,top:0},st2=getComputedStyle(cv);
    Object.assign(sk.style,{left:(r.left-pr.left+cv.clientLeft)+'px',top:(r.top-pr.top+cv.clientTop)+'px',width:cv.clientWidth+'px',height:cv.clientHeight+'px'});
    const t0=performance.now();laneSoft();SLms=SLms*.9+(performance.now()-t0)*.1;READ.laneSoftMs=SLms;}}catch(e){sk.hidden=true;console.error(e);}requestAnimationFrame(soft);})();
// the menu: Lane look
{const mb=$('menuSheet')&&$('menuSheet').querySelector('.box');if(mb){const row=document.createElement('div');row.className='zmodes';const b=document.createElement('button');b.type='button';b.id='laneSoftBtn';
  const lab=()=>{b.textContent='Lane look: '+(SL.on?'Soft pixels':'Pixels');};lab();row.appendChild(b);mb.insertBefore(row,mb.querySelector('.row'));
  b.addEventListener('click',()=>{SL.on=!SL.on;try{LSX.setItem('advten-lanesoft',SL.on?'1':'0');}catch(e){}lab();});}}
const st=document.createElement('style');st.textContent=`#laneInfo.dcard{max-width:none;box-sizing:border-box;border:2px solid #ffd866}#laneInfo.dcard .icp img{width:44px;height:44px}#laneInfo.dcard .icp.two img{width:36px;height:36px}
#zoomHD{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}#zoomLook{position:absolute;left:6px;top:6px;z-index:3;font:500 12px/1 "Jost",sans-serif;color:#f3e2b8;background:rgba(29,16,10,.85);border:1px solid #d86a28;border-radius:5px;padding:6px 8px}#zoomLook[hidden]{display:none}#laneSoft{position:absolute;pointer-events:none;image-rendering:auto;z-index:1}#laneSoft[hidden]{display:none}#zoomView .zinfo{z-index:2}`;document.head.appendChild(st);
})();
