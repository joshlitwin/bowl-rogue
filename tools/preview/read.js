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
const pl0=pinLabel;pinLabel=function(cm,p,X,Y){if(READ.hd&&cm.id==='lane')return;return pl0(cm,p,X,Y);};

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
const SMOOTH=/[?&]zoomhd=smooth/.test(location.search);READ.mode=SMOOTH?'smooth':'pixel';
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
(function tick(){try{const on=!!(window.ZOOM&&ZOOM.on&&(SMOOTH?ZOOM.settled:true)&&g&&(g.mode==='aim'||!SMOOTH&&ZOOM.on));
  if(on){if(SMOOTH)drawHD();else drawPix();hz.hidden=false;READ.hd=true;}else if(READ.hd||!hz.hidden){hz.hidden=true;READ.hd=false;}}catch(e){READ.hd=false;hz.hidden=true;console.error(e);}requestAnimationFrame(tick);})();
// a tap on a pin in the view: its card wears the pin's mark too
zv.addEventListener('pointerup',e=>{const cx=e.clientX,cy=e.clientY;setTimeout(()=>{const inf=zv.querySelector('.zinfo');if(!inf||inf.hidden||!ZOOM.on)return;
  const r=zc.getBoundingClientRect(),v=ZOOM.view(),pin=pinAt({x:v.x+(cx-r.left)/r.width*v.w,y:v.y+(cy-r.top)/r.height*v.h}),m=pin&&markOf(pin.item);inf.style.borderColor=m?MK[m]:'';},0);});
const st=document.createElement('style');st.textContent=`#laneInfo.dcard{max-width:none;box-sizing:border-box;border:2px solid #ffd866}#laneInfo.dcard .icp img{width:44px;height:44px}#laneInfo.dcard .icp.two img{width:36px;height:36px}
#zoomHD{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}#zoomView .zinfo{z-index:2}`;document.head.appendChild(st);
})();
