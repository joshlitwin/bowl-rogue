// ================= the cutscene (24 December): from the last boss to the ancient god =================
// GODCUT.start(o), GODCUT.LEN, GODCUT.draw(c,t,o), GODCUT.stop(). The contract is in docs/design/god-fight.md. Everything here is drawn in code, except the three
// pictures of the mechanic, which are the guide's own (assets/pixellab/host, picked by Josh).
// How it works: the picture is a 200x410 buffer of colour numbers (16 bits), never of colours. A number is ramp*8+level (22 ramps of 8 levels), or 256 and up for the pins' own
// colours. Light is therefore a change of level, and a flash, a fade or a blackout is a change of the table the numbers are looked up in at the end.
// draw() paints any moment by itself: nothing is carried between frames, and chance comes from a seeded hash. Layers that don't change are painted once and kept.
// The middle 180x300 of the picture is x 0..179, y 0..299; a taller phone shows up to 45 more rows above and below.
const GODCUT=(()=>{
const W=180,LEN=48,PADX=10,PADY=55,BW=W+2*PADX,BH=300+2*PADY,NONE=65535,MAXC=12288;
const {min,max,abs,floor,round,sin,cos,PI:Pi,hypot,atan2,sqrt,pow,exp,ceil}=Math,TAU=Pi*2;
// ---------- colours ----------
const RAMPS=['1a0c06 2e160a 4c260f 7a3f16 a8601f d08830 ecb050 fbd98a',   // 0 WO lane wood
 '0c0605 1a0d08 2a150c 43220f 5e3116 7d451f a0602e c4854a',               // 1 WA dark timber
 '140406 2c0808 500c0c 84140f b8261a e0402a ff7048 ffb494',               // 2 RE the red line
 '1c0e04 3a1e08 64380c 965a12 c88820 ecb83c ffe070 fff8c8',               // 3 GO brass
 '05060f 0a0d22 121a3c 1e2c5c 30468a 4c6cb8 7ca0dc bcd8f8',               // 4 BL night
 '04100f 082220 0e3a36 165a50 248070 46aa90 84d0b0 d0f4dc',               // 5 TE deco teal
 '08080c 121219 20202a 33333f 4e4e5a 72727c 9c9c9e d0ccc4',               // 6 ST stone
 '1a120c 34261a 57432e 84694a b08f68 d4b88c f0dcb4 fff8e6',               // 7 CR cream
 '040207 0a0611 140b21 221534 38285a 58447f 8468b0 b8a0dc',               // 8 VO void
 '1a0804 3a1206 6a2408 a03e0c d0601a f08a30 ffb860 ffe4a8',               // 9 OR seventies orange
 '060a06 0e160c 1a2814 2c401c 466028 6c883c 9cb45c d0dc94',               // 10 GR moss
 '120410 2a0a24 4c123e 7c1c5c b42c7c e8509c ff8cc0 ffd0e8',               // 11 PI neon pink
 '010104 03040b 060914 0a1020 101a30 1c2c46 38526c 7ea0b4',               // 12 WT black water
 '0a0706 1a120e 2c1f18 443326 624a36 86684a ae906c d8c098',               // 13 CS crypt stone
 '0a0506 180a0c 280f10 3c1615 56201c 742c22 9a4030 c4603c',               // 14 CA cave red
 '0c0605 24110b 47240f 8a4a1c c07830 e8a850 ffe08a fff6d0'].join(' ').split(' ').map(s=>parseInt(s,16));   // 15 HO heat
const WO=0,WA=8,RE=16,GO=24,BL=32,TE=40,ST=48,CR=56,VO=64,OR=72,GR=80,PI=88,WT=96,CS=104,CA=112,HO=120,BLACK=128,WHITE=129;
const CR_=new Uint8Array(MAXC),CG_=new Uint8Array(MAXC),CB_=new Uint8Array(MAXC);let CN=256;const KEY=new Map();
RAMPS.forEach((v,i)=>{CR_[i]=v>>16;CG_[i]=v>>8&255;CB_[i]=v&255;});CR_[WHITE]=255;CG_[WHITE]=250;CB_[WHITE]=236;CR_[BLACK]=2;CG_[BLACK]=1;CB_[BLACK]=3;
const col=(r,g,b)=>{const k=r<<16|g<<8|b;let i=KEY.get(k);if(i===undefined){if(CN>=MAXC)return BLACK;i=CN++;CR_[i]=r;CG_[i]=g;CB_[i]=b;KEY.set(k,i);}return i;};
const hex=s=>{const v=parseInt(s,16);return col(v>>16,v>>8&255,v&255);};
const lum=i=>(CR_[i]*3+CG_[i]*6+CB_[i])/10;
// maps from one colour number to another: lighter or darker by levels, all into one ramp, or one flat colour. Pins' colours are added as they turn up
const map=f=>{const a=new Uint16Array(MAXC).fill(NONE-1);return{a,f};};
const DK=[],levels=n=>DK[n+8]||(DK[n+8]=map(i=>{if(i<128){const l=(i&7)+n;return(i&~7)+(l<0?0:l>7?7:l);}if(i===WHITE)return n<0?CR+Math.max(0,7+n):WHITE;if(i===BLACK)return BLACK;
  const cold=CB_[i]>=CR_[i],q=(v,k,d)=>Math.min(255,Math.round((n>0?v*(1+n*.2)+n*k:v*Math.pow(d,-n))/5)*5);return cold?col(q(CR_[i],5,.72),q(CG_[i],5,.75),q(CB_[i],5,.79)):col(q(CR_[i],9,.8),q(CG_[i],5,.715),q(CB_[i],1,.76));}));
// red light: lifts the reds and lets the rest fall
const RD=[],redder=n=>RD[n]||(RD[n]=map(i=>{const q=v=>max(0,min(255,round(v/6)*6));return i===BLACK&&n<2?i:col(q(CR_[i]*(1+.2*n)+9*n),q(CG_[i]*(1-.045*n)+2.5*n),q(CB_[i]*(1-.11*n)+2*n));}));
const INTO={},into=(r,lo=0,hi=7)=>INTO[r+'/'+lo+'/'+hi]||(INTO[r+'/'+lo+'/'+hi]=map(i=>i===BLACK?r+lo:r+Math.round(lo+(hi-lo)*Math.pow(lum(i)/255,.75))));
const FLAT={},flat=c=>FLAT[c]||(FLAT[c]=map(()=>c));
const mp=(m,c)=>{let q=m.a[c];if(q===NONE-1)q=m.a[c]=m.f(c);return q;};
const join=(m,n,k)=>FLAT['j'+k]||(FLAT['j'+k]=map(i=>mp(n,mp(m,i))));
// ---------- numbers ----------
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,u)=>a+(b-a)*u,sg=(t,a,b)=>cl((t-a)/(b-a));
const R1=n=>{n=Math.imul((n|0)^0x9e3779b9,0x85ebca6b);n^=n>>>13;n=Math.imul(n,0xc2b2ae35);n^=n>>>16;return(n>>>0)/4294967296;},R2=(a,b)=>R1(Math.imul(a|0,73856093)^Math.imul(b|0,19349663)),R3=(a,b,c)=>R1(Math.imul(a|0,73856093)^Math.imul(b|0,19349663)^Math.imul(c|0,83492791));
const eo=u=>1-pow(1-u,3),ei=u=>u*u*u,eio=u=>u<.5?4*u*u*u:1-pow(-2*u+2,3)/2,smooth=u=>u*u*(3-2*u),back=(u,s=1.7)=>1+(s+1)*pow(u-1,3)+s*pow(u-1,2),ring=(u,f=3,d=5)=>1-exp(-d*u)*cos(f*TAU*u);   // ring: springs past and settles
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),bay=(x,y)=>BAY[(y&3)<<2|(x&3)];
const noise=(x,s)=>{const i=floor(x),f=x-i;return lerp(R2(i,s),R2(i+1,s),f*f*(3-2*f));},noise2=(x,y,s)=>{const i=floor(x),j=floor(y),f=smooth(x-i),g=smooth(y-j);return lerp(lerp(R3(i,j,s),R3(i+1,j,s),f),lerp(R3(i,j+1,s),R3(i+1,j+1,s),f),g);};
// ---------- layers and drawing: T is the layer being drawn on ----------
const mk=(w,h,ox=0,oy=0)=>({w,h,ox,oy,d:new Uint16Array(w*h).fill(NONE)});
const FB=mk(BW,BH,PADX,PADY);let T=FB;const on=(L,f)=>{const o=T;T=L;f(L);T=o;return L;};
const KEEP={},keep=(k,f)=>KEEP[k]||(KEEP[k]=f());
const px=(x,y,c)=>{x=round(x)+T.ox;y=round(y)+T.oy;if(x>=0&&y>=0&&x<T.w&&y<T.h)T.d[y*T.w+x]=c;};
const at=(x,y)=>{x=round(x)+T.ox;y=round(y)+T.oy;return x>=0&&y>=0&&x<T.w&&y<T.h?T.d[y*T.w+x]:NONE;};
const rc=(x,y,w,h,c)=>{let x0=round(x)+T.ox,y0=round(y)+T.oy,x1=x0+round(w),y1=y0+round(h);if(x0<0)x0=0;if(y0<0)y0=0;if(x1>T.w)x1=T.w;if(y1>T.h)y1=T.h;if(x1<=x0)return;for(;y0<y1;y0++)T.d.fill(c,y0*T.w+x0,y0*T.w+x1);};
const all=c=>T.d.fill(c);
const ln=(x0,y0,x1,y1,c)=>{x0=round(x0);y0=round(y0);x1=round(x1);y1=round(y1);const dx=abs(x1-x0),dy=-abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy,n=0;for(;n++<2000;){px(x0,y0,c);if(x0===x1&&y0===y1)break;const k=2*e;if(k>=dy){e+=dy;x0+=sx;}if(k<=dx){e+=dx;y0+=sy;}}};
const thick=(x0,y0,x1,y1,w,c,w1=w)=>{const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<=n;i++){const u=i/n;disc(lerp(x0,x1,u),lerp(y0,y1,u),lerp(w,w1,u)/2,c);}};
const ell=(x,y,rx,ry,c)=>{for(let j=ceil(y-ry);j<=y+ry;j++){const k=1-pow((j-y)/max(.01,ry),2);if(k<0)continue;const w=rx*sqrt(k),a=ceil(x-w),b=floor(x+w);if(b>=a)rc(a,j,b-a+1,1,c);}};
const disc=(x,y,r,c)=>r<.75?px(x,y,c):ell(x,y,r,r,c);
const oval=(x,y,rx,ry,c,n=0)=>{n=n||ceil((rx+ry)*3);for(let i=0;i<n;i++){const a=i/n*TAU;px(x+cos(a)*rx,y+sin(a)*ry,c);}};
const poly=(p,c)=>{let a=1e9,b=-1e9;for(const q of p){a=min(a,q[1]);b=max(b,q[1]);}a=max(ceil(a-.5),-T.oy);b=min(floor(b-.5),T.h-T.oy-1);for(let y=a;y<=b;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length],v=y+.5;if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((q,w)=>q-w);for(let i=0;i+1<X.length;i+=2){const l=ceil(X[i]-.5),r=floor(X[i+1]-.5);if(r>=l)rc(l,y,r-l+1,1,c);}}};
// f(x,y) gives a colour number for every pixel of a box (NONE to leave it)
const each=(x,y,w,h,f)=>{for(let j=round(y);j<round(y+h);j++)for(let i=round(x);i<round(x+w);i++){const a=i+T.ox,b=j+T.oy;if(a<0||b<0||a>=T.w||b>=T.h)continue;const c=f(i,j,T.d[b*T.w+a]);if(c!==NONE)T.d[b*T.w+a]=c;}};
// put a layer on T with its own origin at x,y. m: a map; fx: mirrored; clip rows
const bl=(L,x,y,m,fx,yA=-1e9,yB=1e9)=>{x=round(x)+T.ox-(fx?L.w-1-L.ox:L.ox);y=round(y)+T.oy;const a=max(0,-x),b=min(L.w,T.w-x),s=L.d,t=T.d,y0=y-L.oy,A=max(0,-y0,L.oy+yA),B=min(L.h,T.h-y0,L.oy+yB);if(b<=a)return;
  for(let j=A;j<B;j++){let p=(y0+j)*T.w+x+a;if(fx){let q=j*L.w+L.w-1-a;for(let i=a;i<b;i++,p++,q--){const c=s[q];if(c!==NONE)t[p]=m?mp(m,c):c;}}else{let q=j*L.w+a;if(m){const M=m.a;for(let i=a;i<b;i++,p++,q++){const c=s[q];if(c!==NONE){const k=M[c];t[p]=k===NONE-1?mp(m,c):k;}}}else for(let i=a;i<b;i++,p++,q++){const c=s[q];if(c!==NONE)t[p]=c;}}}};
// light: raises (or lowers) levels in an ellipse, brightest in the middle, the edges of each band broken up by a small dither
const lite=(x,y,rx,ry,amt,soft=.45,p=1,M=0)=>{const x0=max(-T.ox,ceil(x-rx)),x1=min(T.w-T.ox-1,x+rx),y0=max(-T.oy,ceil(y-ry)),y1=min(T.h-T.oy-1,y+ry);for(let j=y0;j<=y1;j++){const v=(j-y)/ry,q=(j+T.oy)*T.w+T.ox;for(let i=x0;i<=x1;i++){const u=(i-x)/rx,d=u*u+v*v;if(d>=1)continue;const c=T.d[q+i];if(c===NONE)continue;let a=amt*pow(1-sqrt(d),p);const n=a<0?-floor(-a+soft*bay(i,j)+(1-soft)*.5):floor(a+soft*bay(i,j)+(1-soft)*.5);if(n)T.d[q+i]=mp(M&&n>0?M(min(6,n)):levels(n<-8?-8:n>7?7:n),c);}}};
// a shaft of light from (x0,y0) half-width w0 to (x1,y1) half-width w1
const shaft=(x0,y0,w0,x1,y1,w1,amt)=>{const a=round(min(y0,y1)),b=round(max(y0,y1));for(let j=a;j<=b;j++){const u=(j-y0)/(y1-y0||1),X=lerp(x0,x1,u),w=lerp(w0,w1,u),A=amt*(1-u*.75);for(let i=ceil(X-w);i<=X+w;i++){const c=at(i,j);if(c===NONE)continue;const n=floor(A*(1-pow(abs(i-X)/max(1,w),3))+bay(i,j)*.6+.2);if(n>0)px(i,j,mp(levels(min(7,n)),c));}}};
// darkens everything in a box by n levels (n may be a fraction: dithered)
const dim=(x,y,w,h,n)=>each(x,y,w,h,(i,j,c)=>{if(c===NONE)return NONE;const k=floor(n+(n%1?bay(i,j)*.98:0));return k>0?mp(levels(-min(8,k)),c):NONE;});
// an outline round everything on the layer: its own edge pixels, or the empty ones next to them (out)
const edge=(L,c,out)=>{const s=L.d.slice(),w=L.w,h=L.h,g=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[y*w+x]!==NONE;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=g(x,y),n=g(x-1,y)+g(x+1,y)+g(x,y-1)+g(x,y+1);if(out?!f&&n:f&&n<4)L.d[y*w+x]=c;}return L;};
// light along one side of a silhouette
const rim=(L,dx,dy,c)=>{const s=L.d.slice(),w=L.w,h=L.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(s[y*w+x]!==NONE){const a=x+dx,b=y+dy;if(a<0||b<0||a>=w||b>=h||s[b*w+a]===NONE)L.d[y*w+x]=c;}return L;};
// twice the size with clean diagonals (the scale2x rule), for close shots of pixel art
const twice=L=>{const o=mk(L.w*2,L.h*2,L.ox*2,L.oy*2),g=(x,y)=>x<0||y<0||x>=L.w||y>=L.h?NONE:L.d[y*L.w+x];for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){const p=g(x,y),a=g(x,y-1),b=g(x+1,y),c=g(x-1,y),d=g(x,y+1),q=(y*2)*o.w+x*2;o.d[q]=c===a&&c!==d&&a!==b?a:p;o.d[q+1]=a===b&&a!==c&&b!==d?b:p;o.d[q+o.w]=d===c&&d!==b&&c!==a?c:p;o.d[q+o.w+1]=b===d&&b!==a&&d!==c?d:p;}return o;};
// turned frames of a flat picture: enlarged cleanly four times, then sampled, so the pixels stay crisp. a in turns of 1/n
const TURN=new Map(),turned=(id,L,a,n=48,s=1)=>{const k=((round(a/TAU*n)%n)+n)%n,key=id+'|'+k+'|'+n+'|'+s;let r=TURN.get(key);if(r)return r;const B=keep('4x'+id,()=>twice(twice(L))),A=k/n*TAU,C=cos(A),S=sin(A),R=ceil(hypot(max(L.ox,L.w-L.ox),max(L.oy,L.h-L.oy))*s)+2;r=mk(R*2+1,R*2+1,R,R);
  for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const u=floor(((x*C+y*S)/s+L.ox)*4+2),v=floor(((-x*S+y*C)/s+L.oy)*4+2);if(u>=0&&v>=0&&u<B.w&&v<B.h)r.d[(y+R)*r.w+x+R]=B.d[v*B.w+u];}if(TURN.size>700)TURN.clear();TURN.set(key,r);return r;};
// a picture packed as text: a palette and runs of (letter, length)
const unpack=(w,h,p,s)=>{const L=mk(w,h),P=p.split(' ').map(hex),C='0123456789abcdefghijklmnopqrstuvwxyz';let i=0;s.replace(/([a-z0-9])([A-Z]*)/g,(_,a,b)=>{let n=0;for(const q of b)n=n*26+q.charCodeAt(0)-65;n=b?n+2:1;const c=a==='0'?NONE:P[C.indexOf(a)-1];while(n--)L.d[i++]=c;});return L;};
// a canvas read into a layer
const fromCv=(cv,cut=128)=>{const w=cv.width,h=cv.height,L=mk(w,h),D=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;for(let i=0;i<w*h;i++)if(D[i*4+3]>=cut)L.d[i]=col(D[i*4],D[i*4+1],D[i*4+2]);return L;};
const img=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);return fromCv(c);};
// the display face as flat pixels
const word=(s,size)=>keep('w'+s+size+FONT,()=>{const c=document.createElement('canvas'),q=c.getContext('2d',{willReadFrequently:true});q.font=FONT.replace('#',size);const w=ceil(q.measureText(s).width)+8;c.width=w;c.height=ceil(size*1.4);const k=c.getContext('2d',{willReadFrequently:true});k.font=FONT.replace('#',size);k.fillStyle='#fff';k.textBaseline='alphabetic';k.fillText(s,4,ceil(size*1.05));const L=mk(w,c.height,w>>1,c.height>>1),D=k.getImageData(0,0,w,c.height).data;for(let i=0;i<w*c.height;i++)if(D[i*4+3]>118)L.d[i]=WHITE;return L;});
let FONT="400 #px 'Fugaz One','Jost',sans-serif";
// part of a layer: its columns xa..xb and rows ya..yb only
const blx=(L,x,y,xa,xb,ya,yb,m)=>{x=round(x)+T.ox-L.ox;y=round(y)+T.oy-L.oy;xa=max(xa,0,-x);xb=min(xb,L.w,T.w-x);ya=max(ya,0,-y);yb=min(yb,L.h,T.h-y);for(let j=ya;j<yb;j++)for(let i=xa,p=(y+j)*T.w+x+xa,q=j*L.w+xa;i<xb;i++,p++,q++){const c=L.d[q];if(c!==NONE)T.d[p]=m?mp(m,c):c;}};
// a layer with light along its left (dx -1) or right side, in one colour
const blrim=(L,x,y,m,dx,c,dy=0)=>{x=round(x)+T.ox-L.ox;y=round(y)+T.oy-L.oy;const w=L.w,h=L.h,s=L.d;for(let j=max(0,-y);j<min(h,T.h-y);j++)for(let i=max(0,-x);i<min(w,T.w-x);i++){const k=s[j*w+i];if(k===NONE)continue;const a=i+dx,b=j+dy,e=a<0||a>=w||b<0||b>=h||s[b*w+a]===NONE;T.d[(y+j)*T.w+x+i]=e?c:m?mp(m,k):k;}};
// ---------- what happens to the whole picture at the end: E is set by the shot being drawn ----------
let E={};const LUT=new Uint32Array(MAXC),LS={img:null,h:0,u:null};
const show=(c,H)=>{const fl=E.flash||0,fc=E.fc===undefined?WHITE:E.fc,fd=E.fade||0,fr=CR_[fc],fg=CG_[fc],fb=CB_[fc],steps=v=>round(v*8)/8,F=steps(fl),D=1-steps(fd),n=CN;
  for(let i=0;i<n;i++){let r=CR_[i]*D,g=CG_[i]*D,b=CB_[i]*D;if(E.red){const k=E.red,l=r*.5+g*.35+b*.15;r=lerp(r,min(255,l*1.5+18*k),k);g=lerp(g,l*.32,k);b=lerp(b,l*.26,k);}if(F){r+=(fr-r)*F;g+=(fg-g)*F;b+=(fb-b)*F;}LUT[i]=(255<<24|b<<16|g<<8|r)>>>0;}
  if(!LS.img||LS.h!==H){LS.img=c.createImageData(W,H);LS.h=H;LS.u=new Uint32Array(LS.img.data.buffer);}
  const sx=round(E.sx||0),sy=round(E.sy||0),tilt=E.tilt||0,s=FB.d,u=LS.u,top=PADY-((H-300)>>1)-sy,roll=E.roll||0,void_=LUT[BLACK];
  // the camera tilts by sliding whole columns and rows, so a pixel stays a pixel
  if(!tilt&&!roll){for(let y=0;y<H;y++){let Y=y+top;Y=Y<0?0:Y>=BH?BH-1:Y;let q=Y*BW+PADX-sx,p=y*W;for(let x=0;x<W;x++,p++,q++){const k=s[q];u[p]=k===NONE?void_:LUT[k];}}}
  else{const cs=new Int16Array(W);for(let x=0;x<W;x++)cs[x]=round((x-90)*tilt);for(let y=0;y<H;y++){const rx=round((y-H/2)*-roll);for(let x=0,p=y*W;x<W;x++,p++){let X=x+PADX-sx+rx;X=X<0?0:X>=BW?BW-1:X;let Y=y+top-cs[x];Y=Y<0?0:Y>=BH?BH-1:Y;const k=s[Y*BW+X];u[p]=k===NONE?void_:LUT[k];}}}
  c.putImageData(LS.img,0,0);};
// shake: a held direction that changes 24 times a second and dies away from t=0
const shake=(t,a,d=6,seed=1)=>{if(t<0||(O.still))return;const k=floor(t*24),m=a*exp(-t*d);if(m<.4)return;E.sx=(E.sx||0)+round((R2(k,seed)*2-1)*m);E.sy=(E.sy||0)+round((R2(k,seed+1)*2-1)*m);};
// ---------- pins, balls and the cup, turned properly in three dimensions ----------
let O={};const PINK={};
// the pin's own art, whatever size it comes in; drawn by hand here if there is none
const standin=()=>{const L=mk(18,42),w=[2,3,4,4,4,4,4,4,3,3,2,2,2,2,2,2,3,3,4,4,5,5,6,6,7,7,8,8,8,8,8,8,8,8,7,7,7,6,6,5,5,5];on(L,()=>{for(let y=0;y<42;y++){rc(9-w[y],y,w[y]*2,1,CR+6);rc(9+(w[y]>>1),y,w[y]-(w[y]>>1),1,CR+5);if(y>10&&y<17&&y!==13)rc(9-w[y],y,w[y]*2,1,RE+4);}edge(L,hex('2a160e'));});return L;};
const pinArt=k=>{if(PINK[k])return PINK[k];let L=null;try{const c=O.pin&&O.pin(k);if(c&&c.width)L=fromCv(c);}catch(e){}if(!L)L=standin();const E=[];for(let y=0;y<L.h;y++){let a=-1,b=-1;for(let x=0;x<L.w;x++)if(L.d[y*L.w+x]!==NONE){if(a<0)a=x;b=x;}E.push([a,b]);}
  let top=E.findIndex(e=>e[0]>=0),bot=L.h-1;while(bot>0&&E[bot][0]<0)bot--;L.ox=L.w>>1;L.oy=bot+1;   // stands on its origin
  return PINK[k]={L,E,top:max(0,top),bot,id:k};};
const pinArt2=k=>PINK['2x'+k]||(PINK['2x'+k]=(()=>{const A=pinArt(k),L=twice(A.L),E=[];for(let y=0;y<L.h;y++){let a=-1,b=-1;for(let x=0;x<L.w;x++)if(L.d[y*L.w+x]!==NONE){if(a<0)a=x;b=x;}E.push([a,b]);}return{L,E,top:A.top*2,bot:A.bot*2+1,two:2};})());
// ang: turned in the picture; pit: top towards you (+) or away (-); spin: round its own length; s: size. Slices of the pin are laid down from the far end to the near one
const PINS=new Map(),OUT=()=>hex('2a160e');
const pin3=(k,ang,pit,spin,s=1)=>{const qa=((round(ang/TAU*48)%48)+48)%48,qp=round(cl(pit,-1.4,1.4)/.2),qs=((round(spin/TAU*12)%12)+12)%12,qz=round(s*20),key=k+'|'+qa+'|'+qp+'|'+qs+'|'+qz;let r=PINS.get(key);if(r)return r;
  const A=s>1.2?pinArt2(k):pinArt(k),E=A.E,n=A.bot-A.top+1,a=qa/48*TAU,p=qp*.2,sp=qs/12*TAU;s=qz/20/(A.two||1);const cp=cos(p),ax=sin(a),ay=-cos(a),az=sin(p),R=ceil(max(n/2*s*cp+10*(A.two||1)*s*abs(az),11*(A.two||1)*s))+3;r=mk(R*2+1,R*2+1,R,R);const cs=cos(sp),ss=sin(sp),N=max(28,ceil(n*s*cp*1.35)),mid=n/2;
  for(let q=0;q<N;q++){const fi=(az>=0?N-1-q:q)/(N-1)*(n-1);let row=A.top+round(fi);const e=E[row];if(e[0]<0)continue;const headOn=az>.12&&fi<3*(A.two||1);if(az>.12)row=max(row,A.top+2*(A.two||1));const rad=max(.6,(e[1]-e[0]+1)/2*s),h=(mid-fi-.5)*s,X=ax*cp*h,Y=ay*cp*h,m=max(.7,rad*abs(az)),cap=q===N-1&&az<-.12,ex=(e[0]+e[1])/2,ew=(e[1]-e[0])/2,ins=ew>4?2:1,yx=sqrt(m*m*ay*ay+rad*rad*ax*ax),xx=sqrt(m*m*ax*ax+rad*rad*ay*ay);
    for(let y=ceil(Y-yx-.2);y<=Y+yx+.2;y++){const dy=y-Y;for(let x=ceil(X-xx-.2);x<=X+xx+.2;x++){const dx=x-X,al=(dx*ax+dy*ay)/m;let u=(dy*ax-dx*ay)/rad;const dd=al*al+u*u;if(dd>1.04)continue;let c;
      if(cap){c=dd>.68?CR+3:dd>.2?WA+3:WA+1;}
      else{if(headOn)u*=.5;u=u<-1?-1:u>1?1:u;const k=sqrt(1-u*u),v=u*cs+k*ss,f=k*cs-u*ss>=-.05,w=A.L;let sx=round(ex+v*ew);sx=max(e[0]+ins,min(e[1]-ins,sx));
        if(f){c=w.d[row*w.w+sx];if(v>.6||v<-.6)for(let n=0,d=v>0?-1:1;n<4&&(c===NONE||lum(c)<48);n++){sx+=d;c=w.d[row*w.w+sx];}if(c===NONE)c=OUT();}else{c=w.d[row*w.w+round(ex)];if(c===NONE)c=OUT();c=mp(levels(-2),c);}
        if(-ay*u*.6+(ax*u-abs(az)*.3)*.8>.62)c=mp(levels(-1),c);}
      const o=(y+R)*r.w+x+R;if(o>=0&&o<r.d.length)r.d[o]=c;}}}
  edge(r,OUT());if(PINS.size>1400)PINS.clear();PINS.set(key,r);return r;};
const pin=(k,x,y,a,p,sp,s,m)=>bl(pin3(k,a,p,sp,s),x,y,m);
const stand=(k,x,y,m,fx)=>bl(pinArt(k).L,x,y,m,fx);
// tiny pins, two to thirteen pixels long, for the thousands
const TINY=new Map(),tiny=(n,a,c,neck)=>{const q=((round(a/TAU*32)%32)+32)%32,key=n+'|'+q+'|'+c+'|'+neck;let r=TINY.get(key);if(r)return r;const A=q/32*TAU,S=sin(A),C=cos(A),R=ceil(n/2)+3;r=mk(R*2+1,R*2+1,R,R);on(r,()=>{for(let i=0;i<=n*2;i++){const f=i/(n*2),w=(f<.2?.12:f<.36?.07:f<.72?.07+(f-.36)*.36:.2-(f-.72)*.24)*n,d=n*(.5-f);for(let j=-w;j<=w+.01;j+=.5)px(S*d+C*j,-C*d+S*j,neck!==undefined&&f>.24&&f<.36?neck:c);}});TINY.set(key,r);return r;};
// a ball: three holes and a swirl in the glaze. rx: rolled away from you, rz: rolled across
const BALLS=new Map(),ball3=(r,rx,rz,R=RE,hi=1)=>{const n=40,qx=((round(rx/TAU*n)%n)+n)%n,qz=((round(rz/TAU*n)%n)+n)%n,key=r+'|'+qx+'|'+qz+'|'+R;let L=BALLS.get(key);if(L)return L;const a=qx/n*TAU,b=qz/n*TAU,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),B=ceil(r)+1;L=mk(B*2+1,B*2+1,B,B);const H=[[-.2,-.3],[.2,-.34],[.02,.16]].map(([u,v])=>[u,v,sqrt(1-u*u-v*v)]),hr=max(.13,1.3/r);
  for(let y=-B;y<=B;y++)for(let x=-B;x<=B;x++){const u=x/r,v=y/r,d=u*u+v*v;if(d>1)continue;const z=sqrt(1-d);let X=u*cb+v*sb,Y=-u*sb+v*cb,Z=z,y1=Y*ca-Z*sa,z1=Y*sa+Z*ca;let l=(-u*.55-v*.68+z*.5);let k=l>.86?6:l>.55?5:l>.18?4:l>-.25?3:l>-.6?2:1;const sw=sin(X*5+sin(y1*4+z1*3)*1.6);if(sw>.72&&k>1)k--;if(hypot(u+.36,v+.42)<.13)k=7;let c=R+k;if(d>.9&&r>5)c=R+(l>0?2:0);
    for(const h of H){const q=hypot(X-h[0],y1-h[1],z1-h[2]);if(q<hr)c=R;else if(q<hr*1.5&&r>9&&y1>h[1])c=R+min(7,k+1);}L.d[(y+B)*L.w+x+B]=c;}if(BALLS.size>500)BALLS.clear();BALLS.set(key,L);return L;};
const ball=(x,y,r,rx,rz,R,m)=>bl(ball3(r,rx,rz,R),x,y,m);
// the cup: brass, two handles, a pin on the lid, a dark plinth. 48x82, standing on its origin
const cup=()=>keep('cup',()=>{const L=mk(56,90,28,86);on(L,()=>{const band=(y,w,o=0)=>{for(let x=-w;x<=w;x++){const u=(x+.5)/(w+.5),l=u<-.86?2:u<-.62?4:u<-.42?6:u<-.3?7:u<-.05?5:u<.28?4:u<.5?3:u<.68?4:u<.86?2:1;px(x,y,GO+cl(l+o,0,7));}};
    for(let i=0;i<3;i++){oval(-17,-60,8-i*.5,12-i*.6,GO+(i===1?6:3));oval(17,-60,8-i*.5,12-i*.6,GO+(i===1?4:2));}
    for(let y=0;y<10;y++){rc(-13,-1-y,26,1,WA+(y>8?5:2));rc(-13,-1-y,5,1,WA+(y>8?6:3));}rc(-15,-2,30,3,WA+1);rc(-15,-2,30,1,WA+4);rc(-8,-8,16,5,GO+5);rc(-8,-8,16,1,GO+7);rc(-6,-6,12,1,GO+2);
    for(let y=-11;y>-14;y--)band(y,10,0);band(-14,8,1);band(-15,6,0);for(let y=-16;y>-24;y--)band(y,3+(y<-22?1:0),0);band(-24,6,1);band(-25,7,0);band(-26,5,-1);
    for(let y=-27;y>=-72;y--){const u=(-27-y)/45,w=u<.5?5+12*sqrt(1-pow(1-u*2,2)):17-1.5*sin((u-.5)*Pi*1.4)+(u>.92?2:0);band(y,round(w),u>.93?1:0);}
    band(-73,18,1);band(-74,18,0);for(let i=-13;i<=13;i++)if(abs(i)%3===0)px(i,-31,GO+2);rc(-16,-46,33,1,GO+2);rc(-16,-47,33,1,GO+6);
    // the pin on its face
    const P=[2,3,3,3,2,1,1,2,3,4,5,5,5,4,4,3];P.forEach((w,i)=>{rc(-w,-67+i,w*2+1,1,GO+1);rc(-w+1,-67+i,max(1,w),1,GO+3);});rc(-1,-62,3,1,RE+4);
    for(let y=-75;y>-79;y--)band(y,round(16-(-75-y)*2.6),0);band(-79,4,1);disc(0,-82,2.6,GO+5);px(-1,-83,GO+7);});edge(L,hex('1c0e04'),true);return L;});
// a standing figure, as a silhouette with light on one side. look: -1 down, 0 level, 1 up. Names a costume, not a person
const folk=(k,look,arm=0,h=34)=>keep('f'+k+look+arm+h,()=>{const L=mk(44,64,22,58),D=BLACK;on(L,()=>{const s=h/34,Y=v=>-v*s,q=(p)=>poly(p.map(([x,y])=>[x*s,Y(y)]),D),t=(a,b,c,d,w,w1)=>thick(a*s,Y(b),c*s,Y(d),w*s,D,(w1||w)*s);
    const robe=k==='monk'||k==='abbot',hide=k==='hunter'||k==='elder';
    if(k==='flapper'||k==='wife'){q([[-2.5,20],[2.5,20],[k==='wife'?8:4,k==='wife'?0:7],[k==='wife'?-7:-4,k==='wife'?0:7]]);if(k==='flapper'){t(-1.5,7,-2,0,1.6);t(1.8,7,2.6,0,1.6);}}
    else if(robe)q([[-3.6,24],[3.6,24],[6.5,0],[-6.5,0]]);else if(hide)q([[-4.6,24],[4.6,24],[6,9],[3,8],[3.6,0],[.8,0],[.3,8],[-.8,8],[-1,0],[-4,0],[-3.4,8],[-6,10]]);
    else if(k==='flare'||k==='afro')q([[-3,16],[3,16],[5.6,0],[.8,0],[.2,12],[-.8,0],[-5.4,0]]);else q([[-3,16],[3,16],[3.4,0],[.9,0],[.2,12],[-.6,0],[-3.4,0]]);
    if(!robe&&!hide)q([[-4.2,25],[4.2,25],[3.3,14],[-3.3,14]]);
    if(arm===1){t(3.6,24,8,18,2.4);t(8,18,6.5,25,2);t(-3.6,24,-6,15,2.4,1.8);}else if(arm===2){t(3.4,24,8,29,2.4);t(8,29,7,36,2);t(-3.4,24,-8,28,2.4);t(-8,28,-7.4,35,2);}else if(arm===3){t(3.4,24,9,24,2.4);t(9,24,13,29,2);t(-3.6,24,-5.4,14,2.4,1.8);}else{t(3.8,24,5.4,13,2.4,1.8);t(-3.8,24,-5.4,13,2.4,1.8);}
    const hx=look>0?-1.2:look<0?1.4:.3,hy=look<0?28:29;t(0,24,hx*.7,27,2.6);ell(hx*s,Y(hy),2.8*s,3.3*s,D);if(look>0){px((hx+2.6)*s,Y(hy+2.6),D);px((hx+3.2)*s,Y(hy+2.2),D);}else px((hx+3.2)*s,Y(hy-(look<0?1.6:0)),D);
    const cx=hx-(look>0?1.4:look<0?-.6:0),top=hy+3,tl=look>0?-.55:look<0?.45:0,hat=(p)=>q(p.map(([x,y])=>[cx+x*cos(tl)+y*sin(tl)*-1*-1,top+y*cos(tl)-x*sin(tl)]));
    if(k==='afro')disc((hx-.8)*s,Y(hy+1.6),4.9*s,D);if(k==='flare')ell((hx-1)*s,Y(hy-.6),3.6*s,4.2*s,D);
    if(k==='topper')hat([[-4.4,-.4],[4.4,-.4],[4.4,.8],[2.7,.8],[3,7],[-3,7],[-2.7,.8],[-4.4,.8]]);
    if(k==='bowlerhat'){hat([[-4.6,-.6],[4.6,-.6],[4.6,.6],[3,.6],[2.6,3],[1,4.2],[-1,4.2],[-2.6,3],[-3,.6],[-4.6,.6]]);}
    if(k==='flapper'){ell((hx-.4)*s,Y(hy+.4),3.5*s,3.7*s,D);t(cx-2,top,cx-5,top+7,1);t(cx-2,top,cx-3,top+8,1);}
    if(k==='wife'){disc((hx-2.6)*s,Y(hy+2.4),2*s,D);}
    if(k==='boater')hat([[-5,-.4],[5,-.4],[5,.6],[3,.6],[3,3],[-3,3],[-3,.6],[-5,.6]]);
    if(robe){ell((hx-.9)*s,Y(hy+.2),4.4*s,4.9*s,D);q([[hx-3,hy+4],[hx+.6,hy+4.6],[hx-4.6,hy+7.4]]);}
    if(hide){ell((hx-1)*s,Y(hy-1),4*s,4*s,D);t(9,33,8,0,1.3);if(k==='elder'){for(const m of [-1,1]){t(hx+m*1.6,hy+3,hx+m*5,hy+9,1.3);t(hx+m*3.6,hy+6,hx+m*7,hy+7,1);t(hx+m*5,hy+9,hx+m*4,hy+13,1);t(hx+m*5,hy+9,hx+m*8,hy+11,1);}}}
    if(k==='bowlerhat'&&arm===1){rc(5.4*s,Y(29),4,5,D);}
  });return L;});
const FOLKC={},folkAt=(k,x,y,look,arm,h,body,rimC,side,fx)=>{const id=[k,look,arm,h,body,rimC,side].join();const L=FOLKC[id]||(FOLKC[id]=(()=>{const s=folk(k,look,arm,h),o={...s,d:s.d.slice()};for(let i=0;i<o.d.length;i++)if(o.d[i]!==NONE)o.d[i]=body;rim(o,side,0,rimC);rim(o,0,-1,rimC);return o;})());bl(L,x,y,null,fx);};
// ---------- the painted places: seven pictures (o.art), taken apart into layers here so that they can move. A plain drawn stand-in for any that is missing ----------
const PICK=(k,w,h)=>keep('pic'+k,()=>{const im=O.art&&O.art[k];if(im&&(im.width||im.naturalWidth))try{return img(im);}catch(e){}return stub(k,w,h);});
const room=(o,f)=>{const{vx,vy,A,F,C,sb}=o;each(o.x0,o.y0,o.x1-o.x0,o.y1-o.y0,(x,y)=>{const dx=x+.5-vx,dy=y+.5-vy,a=abs(dx)/A,b=dy>0?dy/F:-dy/C;if(a<sb&&b<sb)return f.back(dx/sb,dy/sb,x,y);if(a>b)return f.wall(dx<0?-1:1,dy/a,1/a,x,y);return dy>0?f.floor(dx/b,1/b,x,y,b):f.roof(dx/b,1/b,x,y,b);});};
const lane=(X,z,x,y,n,base,seed=1,R=WO)=>{const i=floor(X/n),fx=X/n-i,j=floor(z*3.1+R2(i,seed)*9),v=R3(i,j,seed);let l=base+(v>.72?.9:v<.3?-.8:0)+(noise2(X*.9,z*34,seed+3)>.68?-.6:0);if(fx*n<z*.5)l-=1.1;return R+cl(floor(l+bay(x,y)*.35+.3),0,7);};
const stub=(k,w,h)=>{const L=mk(w,h),[A,B,C]={hall:[WO,RE,WA],seventies:[WO,OR,WA],deco:[WO,TE,GO],tavern:[WA,CA,WA],crypt:[CS,ST,ST],stones:[CA,CA,CS],abyss:[VO,VO,VO]}[k]||[WO,WA,WA];
  on(L,()=>{all(VO);if(k==='abyss')return;const y1=k==='hall'?h:h-16,x0=k==='hall'?0:10;room({vx:96,vy:92,A:130,F:h-92,C:104,sb:.3,x0,x1:w-x0,y0:k==='hall'?0:14,y1},{back:(u,v)=>abs(u)<60&&v>-20?VO:B+2,wall:(s,Y,z)=>B+cl(floor(4-z*.8+(((z*3)%1)<.2?1:0)),0,5),roof:(X,z)=>((z*3)%1)<.25?C+3:C+1,floor:(X,z,x,y)=>abs(X)<44?lane(X,z,x,y,8,5.4-z*.8,5,A):abs(X)<50?C+1:C+cl(floor(3-z*.4+(R2(floor(X/16),floor(z*5))>.5?1:0)),0,7)});if(k==='hall')rc(62,34,69,36,WA+1);});return L;};
const CREAM=(r,g,b)=>lum(col(r,g,b));
const hueless=c=>{const a=max(CR_[c],CG_[c],CB_[c]),b=min(CR_[c],CG_[c],CB_[c]);return a?(a-b)/a:0;};
const cut=(L,x,y,w,h,f)=>{const o=mk(L.w,L.h);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const p=j*L.w+i,c=L.d[p];if(c!==NONE&&f(c,i,j))o.d[p]=c;}return o;};
// takes what is on M out of L, filling with the nearest thing that is not on it, along the row
const heal=(L,M,g)=>{for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){const p=y*L.w+x;if(M.d[p]===NONE)continue;let c=g&&g(x,y);if(c===undefined||c===null||c===false){let a=x,b=x;while(a>=0&&M.d[y*L.w+a]!==NONE)a--;while(b<L.w&&M.d[y*L.w+b]!==NONE)b++;c=a>=0&&(x-a<=b-x||b>=L.w)?L.d[y*L.w+a]:b<L.w?L.d[y*L.w+b]:VO;}L.d[p]=c;}return L;};
const copy=L=>({...L,d:L.d.slice()});
// the red line in any of its widths: a lens from edge to edge, wet lips, heat inside. h is how far it is open
const lens=(cx,y,hw,h,t=0,wet=0,f=1)=>{for(let x=ceil(-hw);x<=hw;x++){const u=x/hw,k=pow(max(0,1-u*u),.6),l=h*k*(1+.16*sin(x*.23+t*2)+.1*sin(x*.61-t*3)),a=round(y-l),b=round(y+l*.8);if(h<.5||b-a<1){px(cx+x,y,abs(u)>.93?RE+3:RE+5);continue;}
  const n=b-a;for(let j=a;j<=b;j++){const d=min(j-a,b-j),m=d/n*2;px(cx+x,j,d===0?RE+(j===a?6:4):d===1&&n>5?RE+3:n<5?(m>.6?HO+5:RE+6):m>.78&&n>9?HO+7:m>.5?HO+6:m>.25?HO+5:RE+6);}
  if(wet&&n>5&&R2(x,7)<.12){const d=R2(x,9);px(cx+x,a+1,WHITE);if(d<.5)rc(cx+x,a,1,1+floor(n*.5*d+2*abs(sin(t*1.3+x))),RE+5);}}};

// ----- the hall. Layers: the empty hall, the crowd, the bunting, the cup. 192 wide, its middle at x 96 -----
const HALL=()=>keep('hall',()=>{const P=copy(PICK('hall',192,256)),real=!!(O.art&&O.art.hall);
  const crowd=cut(P,0,50,192,122,(c,x,y)=>{const l=lum(c),wall=x<70?172-(x*.735):x>122?172-((191-x)*.735):0;return(x<66||x>126)&&y>50+(x<96?x:191-x)*.7&&y<wall-2&&(l<40||l>90||(y>108&&l<=80&&hueless(c)<.75))&&!(x>=144&&y>=140&&l>60);});
  const trim=real?cut(P,0,0,192,46,(c,x,y)=>{const l=lum(c);return l>55&&!(x>61&&x<131&&y>32)&&!(hypot(x-38,y-42)<4.5||hypot(x-153,y-42)<4.5)&&!((x>42&&x<62||x>130&&x<150)&&y>42);}):mk(192,256);
  const bulbs=[];if(real)for(let y=1;y<20;y++)for(let x=1;x<190;x++){const p=y*192+x;if(lum(P.d[p])>190&&lum(P.d[p-192])<150&&lum(P.d[p-1])<150&&y<17-abs(x-96)*0&&(x<62||x>130)){let n=0;for(let a=-3;a<=3;a++)if(lum(P.d[p+a])>150)n++;if(n<=3&&(!bulbs.length||bulbs.every(q=>hypot(q[0]-x,q[1]-y)>4)))bulbs.push([x,y]);}}
  // the cup, with its dark foot
  const cupL=real?cut(P,144,141,44,43,(c,x,y)=>y>=174?x>=156&&x<=175&&!(y<176&&(x<160||x>173))&&(y<183):lum(c)>70&&!(y>168&&(x<160||x>174))):cut(P,0,0,1,1,()=>0);
  if(real)edge(cupL,P.d[34*192+61],true);
  // seats where the crowd was
  heal(P,crowd,(x,y)=>{const m=x<96?x:191-x,slope=(171-m*.735),r=y+m*.5;if(y<104-m*.0&&y<150-m*1.3&&0)return null;const top=66+max(0,m*.62);if(y<top)return null;const k=((r%13)+13)%13,q=((m+floor(r/13)*4)%9);return k<1.2?CA+3:k<8&&q<7?(q<1.2||k<2.4?CA+2:CA+1):BLACK;});
  for(let y=0;y<P.h;y++)for(let x=0;x<192;x++){const q=y*192+x;if(crowd.d[q]!==NONE){const l=lum(crowd.d[q]);if(l>90&&!(hueless(crowd.d[q])>.35&&l<170))crowd.d[q]=BLACK;}}   // their camera flashes go: new ones are lit as they happen
  heal(P,trim,(x,y)=>((x+y*2)%23)<3?CA+1:y<8?BLACK:CA+0);if(real)heal(P,cupL,(x,y)=>y>=176?P.d[178*192+153]:y>172?null:P.d[y*192+191-x]);
  // the hall reaches further up and down than the picture: rafters, and more of the approach
  const L=mk(BW,420,4,110);on(L,()=>{rc(-4,-110,BW,420,BLACK);const vx=98,vy=88;
    for(let y=255;y<310;y++)for(let x=-4;x<196;x++){let X=round(vx+(x-vx)*(255-vy)/(y-vy));if(X>136)X=round(136-(X-136)*1)%130;px(x,y,P.d[255*192+cl(X,0,191)]);}
    bl(P,0,0);for(let y=0;y<256;y++){for(let x=-4;x<0;x++)px(x,y,P.d[y*192]);for(let x=192;x<196;x++)px(x,y,P.d[y*192+191]);}
    // the ball return goes on down
    if(real)for(let y=256;y<310;y++)for(let x=150;x<196;x++){const sx=x-(y-255)*.55,c=P.d[255*192+cl(round(sx),0,191)];if(sx>153)px(x,y,c);}
    // rafters: trusses, and lamps on chains
    for(let k=0;k<4;k++){const y=-100+k*30,w=2+k;rc(-4,y,BW,w+1,CA+1);rc(-4,y,BW,1,CA+3);for(let i=-1;i<12;i++){ln(i*18,y+30,i*18+9,y+3,CA+1);ln(i*18+9,y+3,i*18+18,y+30,CA+1);}}
    rc(91,-110,11,112,CA+0);rc(91,-110,1,112,CA+2);
    for(const[x,y]of [[24,-66],[72,-50],[120,-50],[168,-66]]){rc(x,-110,1,y+104,CA+3);poly([[x-3,y-6],[x+4,y-6],[x+9,y+3],[x-8,y+3]],RE+3);rc(x-8,y+2,17,1,RE+5);rc(x-5,y+3,11,2,HO+7);shaft(x,y+5,6,x,y+50,24,2.2);}});
  return{L,crowd,trim,cup:cupL,bulbs,real,bg:P};});
// lane wood in the picture's own colours, further down in the same perspective: rows of one board
const HVX=99,HVY=88;

// ----- a room in the fall: the picture, its people's heads on their own, its flames -----
const ROOMS=[['seventies',{line:[132,97,24,1.6],look:[[20,79,33,93,1],[162,81,176,95,-1]],lamps:[[48,66,16],[141,68,15],[72,76,9],[119,76,9]],ball:[96,54,9],R:OR}],
 ['deco',{line:[160,95.5,41,2.6],look:[[26,93,37,104,1],[51,92,62,102,1],[127,93,138,103,-1]],lamps:[[20,66,18],[172,66,18],[42,75,13],[150,75,13],[55,80,8],[137,80,8]],R:TE}],
 ['tavern',{line:[153,96,37,4],look:[[36,86,51,104,1],[121,84,131,98,-1],[147,87,160,105,-1]],lamps:[[129,53,20],[64,54,14],[79,68,10],[112,72,9],[56,77,11],[136,77,11]],flames:[[64,52],[79,68],[112,72],[56,76],[136,76]],R:OR}],
 ['crypt',{line:[151,96,33,0],look:[[16,100,28,115,1],[50,98,60,111,1],[133,98,143,111,-1],[166,100,179,115,-1]],lamps:[[21,86,22],[168,86,22],[53,86,11],[138,86,11],[72,101,8],[119,101,8]],flames:[[13,87],[17,84],[21,86],[25,83],[29,86],[52,85],[55,87],[137,85],[140,87],[158,85],[163,83],[168,86],[173,84],[178,87],[72,101],[119,101]],gap:[151,64,129,14,1],R:BL}],
 ['stones',{line:[98,96,50,0],look:[],lamps:[[53,118,13],[65,120,13],[126,118,13],[138,116,13]],flames:[[53,118],[65,120],[126,118],[138,116]],gap:[101,41,147,13,0],R:RE}]];
const roomArt=i=>keep('room'+i,()=>{const[k,o]=ROOMS[i],P=copy(PICK(k,192,192)),heads=[];if(O.art&&O.art[k])for(const[x0,y0,x1,y1,f]of o.look){const m=cut(P,x0,y0,x1-x0,y1-y0,(c,x,y)=>lum(c)>(i===2?70:i===3?92:120));heads.push({m,x0,y0,x1,y1,f});}
  for(const h of heads)heal(P,h.m,(x,y)=>i===3||i===1?null:null);return{P,heads,o,wide:keep('roomx'+i,()=>twice(P))};});
const nine=[[0,0],[-1,1],[1,1],[-2,2],[0,2],[2,2],[-1,3],[1,3],[0,4]];
const skit=(x,y,h,R,l=5)=>{const w=h*.17;for(let i=0;i<h;i++){const f=i/h,k=max(1,round((f<.2?.8:f<.34?.5:f<.75?.5+(f-.34)*1.7:1.15-(f-.75)*1.2)*w*2));rc(x-k/2,y-h+i,k,1,R+l);rc(x+k/2-max(1,k*.34),y-h+i,max(1,k*.34),1,R+max(0,l-2));if(f<.06)rc(x-k/2,y-h+i,k,1,R+min(7,l+2));}};
// ---------- beats 1 and 2: the win, and something's off ----------
const HW=6;   // the hall picture's column that sits on the screen's left edge
const big=(k,L)=>keep('2x'+k,()=>twice(L));
// bits of paper: their time stops when the hall's does
const CONF=[RE+5,GO+5,CR+6,TE+4,RE+4,GO+6,CR+5,OR+5];
const confetti=(tc,n,seed,z,dx,dy,y0=-60,h=420,slow=1)=>{for(let i=0;i<n;i++){const d=R2(i,seed),v=(26+d*30)*z*slow,s=1+(z>1&&d>.55?1:0)+(z>2&&d>.8?1:0),x=((R2(i,seed+1)*240+sin(tc*(1.2+d)+i)*7*z+dx*(.6+d*.8))%240+240)%240-30,y=((R2(i,seed+2)*h+tc*v+dy*(.6+d*.8))%h+h)%h+y0,f=sin(tc*(5+d*6)+i*2.1),c=CONF[floor(R2(i,seed+3)*8)],lit=f>.2?c:mp(levels(-2),c);
  if(abs(f)<.3)rc(x,y,2*s,1,lit);else if(f>0)rc(x,y,s,2*s,lit);else rc(x,y,2*s,s,lit);}};
// one number of the board: the old top half folds down and becomes the new bottom half. u 0..1
const flapDigit=(x,y,w,h,A,B,u,sz)=>{const mid=h>>1,a=word(A,sz),b=word(B,sz),row=(j,G,src,m)=>{rc(x,y+j,w,1,m);const gy=src-mid+G.oy;if(gy>=0&&gy<G.h)for(let i=0;i<G.w;i++)if(G.d[gy*G.w+i]!==NONE){const X=x+(w>>1)+i-G.ox;if(X>x&&X<x+w-1)px(X,y+j,m===CR+1?CR+6:m===CR+2?WHITE:CR+4);}};
  for(let j=0;j<h;j++)row(j,j<mid?b:a,j,j===mid?BLACK:CR+1);
  if(u<=0)for(let j=0;j<mid;j++)row(j,a,j,CR+1);
  else if(u<.5){const k=cos(u*Pi),q=max(1,round(mid*k));for(let j=0;j<q;j++)row(mid-1-j,a,mid-1-floor(j/k),u>.3?CR+0:CR+2);}
  else if(u<1){const k=-cos(u*Pi),q=max(1,round(mid*k));for(let j=0;j<q;j++)row(mid+1+j,b,mid+1+min(h-mid-2,floor(j/k)),u<.75?CR+0:CR+2);}
  else for(let j=mid+1;j<h;j++)row(j,b,j,CR+1);
  rc(x,y+mid,w,1,BLACK);rc(x,y+mid-4,1,8,GO+3);rc(x+w-1,y+mid-4,1,8,GO+3);};
// the board over the lane. z: size of a picture pixel; X,Y: its corner. f: seconds since the flip began
const board=(X,Y,z,f,on_=1)=>{const w=69*z,h=36*z;rc(X,Y,w,h,WA+0);rc(X+z,Y+z,w-2*z,h-2*z,WA+1);const sz=z>1?60:30,cw=z>1?46:23,ch=h-(z>1?16:8),gx=X+(w>>1)-cw-(z>1?1:1),gy=Y+(z>1?8:4);if(!on_)rc(X,Y,w,h,BLACK);
  flapDigit(gx,gy,cw,ch,'1','1',1,sz);const seq='78',k=f<0?-1:f/.34;flapDigit(gx+cw+2,gy,cw,ch,'7','8',k,sz);
  // bulbs run round the frame
  const n=z>1?30:18;for(let i=0;i<n;i++){const u=i/n*2*(w+h),p=u<w?[u,0]:u<w+h?[w-1,u-w]:u<2*w+h?[2*w+h-u,h-1]:[0,2*w+2*h-u],b=on_&&((i+floor((f>0?f*3:0)*4+E.t*5))%3===0),q=z>1?3:1;rc(X+p[0]-(q>>1),Y+p[1]-(q>>1),q,q,on_?(b?HO+7:GO+3):WA+2);if(b&&z>1)rc(X+p[0]-1,Y+p[1]-2,2,1,WHITE);}};
// the whole hall at a scale: z 1 or 2, picture point (0,0) at X,Y. s: what is going on in it
const hall=(z,X,Y,s)=>{const H=HALL(),P=z>1?{L:big('hl',H.L),crowd:big('hc',H.crowd),trim:big('ht',H.trim),cup:big('hu',H.cup)}:H,t=s.t,m=s.dark?levels(-s.dark):null;
  bl(P.L,X,Y,m);
  // the picture's own pins are hidden under yours, standing small on the deck
  if(s.crowd!==0)for(let i=0;i<22;i++){const a=(i<11?i*6:126+(i-11)*6),hop=s.crowd?abs(sin(t*(5.2+R1(i)*1.6)+R1(i+40)*6))*(1.2+R1(i+80)*2.6)*s.crowd:0;blx(P.crowd,X+(s.crowd?round(sin(t*3+i)*.6)*z:0),Y-round(hop*z),a*z,(a+6+(i===10||i===21?6:0))*z,0,P.crowd.h,m);}
  if(H.real){for(let a=0;a<192;a+=4){const sw=round((sin(t*1.5+a*.05)+sin(t*2.3+a*.11)*.5)*1.1*(s.sway===undefined?1:s.sway)*z*min(1,abs(a-96)/60));blx(P.trim,X,Y+sw,a*z,(a+4)*z,0,46*z,m);}
    if(!s.dark||s.dark<3)H.bulbs.forEach(([x,y],i)=>{const b=(i+floor(t*6))%3===0;if(b){rc(X+x*z-z,Y+y*z,3*z,z,WHITE);rc(X+x*z,Y+y*z-z,z,3*z,WHITE);}});}
  board(X+62*z,Y+34*z,z,s.flip===undefined?-1:s.flip,!s.off);
  if(s.rack)rackFar(X,Y,z,m,s);
  if(s.cup!==0)bl(P.cup,X,Y,m);};
// your rack where it stands at the end of this lane
const FAR=[0,1,2,3,4,5,6,7,8,9].map(i=>{const r=i<4?0:i<7?1:i<9?2:3,c=i<4?i-1.5:i<7?i-5:i<9?i-7.5:0;return[r,c];});
const rackFar=(X,Y,z,m,s)=>{const K=O.rack&&O.rack.length?O.rack:['plain'];rc(X+79*z,Y+118*z,33*z,3*z,mp(m||levels(0),WA+0));FAR.forEach(([r,c],i)=>{if(s.gone&&s.gone(i))return;const y=122+r*3.4,k=(y-88)/111;bl(pin3(K[i%K.length],0,0,0,z*(.24+r*.015)),X+(96+c*22*k)*z,Y+(y-5)*z,m);});};
const flashes=(t,n,z,X,Y)=>{for(let i=0;i<n;i++){const k=floor(t*3.1+R1(i)*9),u=(t*3.1+R1(i)*9)%1;if(u>.32)continue;const side=R3(i,k,3)<.5,mx=R3(i,k,4)*54+4,x=side?mx:191-mx,y=74+mx*.62+R3(i,k,5)*44,a=X+x*z,b=Y+y*z,s=(u<.14?3:2)*z;lite(a,b,13*z,11*z,2.4);rc(a-s,b,s*2+1,1,CR+7);rc(a,b-s,1,s*2+1,CR+7);rc(a-z,b-z,z*2+1,z*2+1,WHITE);}};
const BEAT1=(t)=>{E.t=t;
  if(t<2.05){// down from the rafters, and the whole hall is on its feet
    const u=back(sg(t,.05,1.75),.9),Y=round(lerp(252,24,u));hall(1,-HW,Y,{t,crowd:cl((t-.1)*1.6),rack:1});
    if(!O.still)for(const s of [-1,1]){const a=sin(t*2.1+s)*26;shaft(90+s*30,Y-66,4,90+s*62+a,Y+130,17,1.5);}
    flashes(t,7,1,-HW,Y);confetti(t,170,11,1,0,(Y-24)*1,-60);confetti(t,44,15,2,0,(Y-24)*1.9,-60);
    // chains and lamps close to the camera sweep past faster than the hall
    for(const[x,k]of [[14,0],[166,1]]){const y=round((Y-252)*2.1)+90+k*70;rc(x,y-200,2,200,WA+1);rc(x-1,y-200,1,200,BLACK);poly([[x-10,y],[x+12,y],[x+24,y+24],[x-22,y+24]],RE+2);poly([[x-10,y],[x-2,y],[x-8,y+24],[x-22,y+24]],RE+3);rc(x-22,y+24,47,3,RE+1);rc(x-15,y+27,33,3,HO+7);}
    E.sy=(E.sy||0)+(t>1.7?round(-ring((t-1.7)*2,2,4)*0):0);return;}
  if(t<3.2){// the board flips to 18
    const u=t-2.05,f=u-.42;const push=floor(eo(sg(u,0,1.1))*4);hall(2,90-96*2,150-54*2+push,{t,crowd:1.4,flip:f,rack:0});flashes(t,6,2,-102,42);confetti(t,110,21,2,0,0,-60);
    if(f>.3){shake(f-.3,5,9,3);if(!O.still&&f<.36)E.flash=.3;// sparks off the frame as it lands
      for(let i=0;i<26;i++){const a=R2(i,71)*TAU,v=40+R2(i,72)*90,q=f-.3;if(q<.5)rc(90+cos(a)*(54+v*q),146+push+sin(a)*(26+v*q)+q*q*120,2,1,q<.2?HO+7:HO+5);}}return;}
  // the cup, close. Then the paper stops in the air
  return cupShot(t);};
// 3.2 to 6.9: the cup at twice the size. FREEZE is when everything stops
const FREEZE=4.55,OFF=[[5.28,5.36],[5.44,5.62],[5.74,6.06]];
const cupShot=t=>{const tc=min(t,FREEZE),q=t-FREEZE,gone=t>5.74,off=OFF.some(([a,b])=>t>=a&&t<b),X0=-203,drift=q>0?eio(sg(t,FREEZE+.1,7))*34:0,X=round(X0+3*sg(t,3.2,FREEZE)+drift*.9),Y=round(150-160*2+30);
  hall(2,X,Y,{t:tc,crowd:gone?0:(q>0?.8:1.5),dark:off?4:q>.9?1:0,off:off||gone,flip:9,cup:0,sway:1});
  const H=HALL(),C=big('hu',H.cup);if(q<0)flashes(t,7,2,X,Y);
  if(!off&&q>.72&&!gone)dim(-10,-50,BW,60,.6);
  // the cup hops as the crowd stamps, and a band of light crosses it
  const cy=q<0?-abs(round(sin(t*7)*1.2)):0;bl(C,X,Y+cy,off?levels(-5):null);if(!off){const g=((tc*.75)%1)*150-30;each(X+288,Y+280,90,90,(x,y,c)=>{const i=x-X,j=y-Y-cy;if(i<0||j<0||i>=C.w||j>=C.h||C.d[j*C.w+i]===NONE)return NONE;const d=(i-288)+(j-280)*.5-g;return d>0&&d<5?WHITE:d>=5&&d<9?mp(levels(1),c):NONE;});}
  if(!O.art||!O.art.hall)bl(cup(),X+165*2,Y+178*2);
  confetti(tc,90,31,1.5,drift*1.1,0,-60);confetti(tc,40,35,2.6,drift*2.6,0,-60);
  if(off)dim(-10,-55,BW,BH,1.2);
  // still air: a fine dust hangs where nothing moves
  if(gone)for(let i=0;i<30;i++)px(R2(i,91)*200-10+drift*(.5+R2(i,94)*1.8),R2(i,92)*330-20,CA+6);};
// the shadows: long pin shapes on the floor. They go on a sheet of their own first, so that where two cross it isn't darker
const SH=mk(BW,BH,PADX,PADY);const shadows=(n,f)=>{on(SH,()=>{all(NONE);f();});const s=SH.d,t=FB.d;for(let i=0;i<s.length;i++)if(s[i]!==NONE)t[i]=mp(levels(n),t[i]);};
const PROF=u=>u<.42?.98-pow(u/.42-.55,2)*.7:u<.66?lerp(.84,.4,(u-.42)/.24):u<.78?.4:u<.98?.52-pow((u-.88)/.1,2)*.14:.2;   // foot 0 to head 1
const shadow=(x0,y0,x1,y1,w0,w1)=>{const n=max(abs(x1-x0),abs(y1-y0),1);for(let i=0;i<=n;i++){const u=i/n,w=lerp(w0,w1,u)*PROF(u);if(abs(y1-y0)>=abs(x1-x0)*.6)rc(lerp(x0,x1,u)-w/2,lerp(y0,y1,u),max(1,w),1,1);else rc(lerp(x0,x1,u),lerp(y0,y1,u)-w*.25,1,max(1,w*.5),1);}};
// 6.9 to 8.4: the empty hall. Every shadow swings round to point at the red line, and the line blinks
const BEAT2=t=>{const q=t-6.9,close=q>.98,z=close?2:1,X=close?90-84*2:-HW,Y=close?150-198*2:24,s={t:FREEZE,crowd:0,dark:1,off:1,flip:9,rack:1,sway:0};hall(z,X,Y,s);
  shadows(-2,()=>FAR.forEach(([r,c],i)=>{const y=127+r*3.4,k=(y-88)/111,x=96+c*22*k,u=ring(sg(q,.12+i*.035,1.1+i*.03),1.3,5),a0=-2.4+R1(i+300)*1.6-Pi/2,a=lerp(a0,0,u),L=lerp(9,72-r*3.4,cl(eo(sg(q,.3,1.05)))),ex=(x-96)*.55,X1=x+sin(a)*L*.8+ex*cos(a)*u,Y1=y+cos(a)*L*(cos(a)>0?1:.3);shadow(X+x*z,Y+y*z,X+X1*z,Y+min(Y1,200)*z,4*z,(3+4*u)*z);}));
  const b=q-1.12,h=b<0||b>.3?0:b<.07?b/.07:b<.17?1:1-(b-.17)/.13;
  if(close){if(h>0){lite(84,Y+202*2,150,30+34*h,4*h,.45,1,redder);lens(X+86*2,Y+202*2,117,9*h,t,1);}else if(b>=.3)for(let i=-1;i<2;i++)rc(X+29*2,Y+202*2+i,116*2,1,RE+5-abs(i));}
  if(b<0||!close)bl(z>1?big('hu',HALL().cup):HALL().cup,X,Y,levels(-1));confetti(FREEZE,close?60:90,31,close?2:1,0,0,-60);if(!close)dim(-10,-55,BW,80,1);};
// ----- 8.4 to 11: your rack turns round, one by one, and leans to the line -----
const deck=()=>keep('deck',()=>{const L=mk(BW,BH,PADX,PADY);on(L,()=>{all(BLACK);const vx=90,vy=-30;
  for(let y=78;y<356;y++)for(let x=-10;x<190;x++){const s=(y-vy)/330,X=(x+.5-vx)/s,n=13,i=floor(X/n+40),f=X/n+40-i,v=R1(i+70),a=abs(X)/n;let l=v>.6?5:v>.25?4:5;const sg_=noise(X*1.1,i)*.5+noise2(X*.8,1/s*9,77)*.5;if(sg_>.7)l--;if(f<.05/s)l=3;if(a>8.3)l=a>8.6?1:0;px(x,y,(a>8.3?WA:WO)+l);}
  // the pit behind: a dark mouth, its curtain, the arm of the machine
  rc(-10,-55,BW,131,WA);for(let i=0;i<34;i++){const x=-8+i*6,h=70+((i*5)%4);rc(x,-20,5,h+20,RE+3);rc(x+1,-20,1,h+20,RE+4);rc(x+4,-20,2,h+20,RE+2);rc(x+5,-20,1,h+20,RE+1);}rc(-10,-55,BW,40,WA+4);rc(-10,-17,BW,2,WA+6);for(let i=0;i<18;i++){rc(-6+i*12,-34,5,8,GO+4);rc(-6+i*12,-34,5,1,GO+6);}rc(-10,74,BW,3,BLACK);rc(-10,77,BW,1,WO+6);
  lite(90,190,150,150,1);});return L;});
const RK=[[0,-1.5],[0,.5],[0,-.5],[0,1.5],[1,0],[1,-1],[1,1],[2,-.5],[2,.5],[3,0]],RY=[104,138,182,240],RS=[1.4,1.65,1.95,2.3],RX=[43,52,62,0];
const LAND=[.5,.86,1.14,1.34,1.5,1.64,1.76,1.87,1.97,2.18];   // when each one clacks round
const BEAT3=t=>{const q=t-8.4;let red=0;LAND.forEach(a=>{if(q>a)red+=.1;});const push=round(6*eo(sg(q,0,2.5)));E.sy=(E.sy||0)-push;bl(deck(),0,0,levels(-2));const K=O.rack&&O.rack.length?O.rack:['plain'],ly=278;
  shadows(-2,()=>RK.forEach(([r,c],i)=>shadow(90+c*RX[r],RY[r]-1,90+c*RX[r]*1.5,ly-2,15*RS[r],24*RS[r])));
  const br=.5+.5*sin(q*4);for(let j=-70;j<14;j++){const n=(1-abs(j)/72)*(1+red*2.6)+br*.4;for(let x=-10;x<190;x++){const v=floor(n+bay(x,j&3)*.8-.1);if(v>0){const p=(ly+j+T.oy)*BW+x+PADX;if(ly+j+T.oy<BH)T.d[p]=mp(redder(min(6,v+(red>.5?1:0))),T.d[p]);}}}
  rc(-10,ly,BW,6,RE+4);rc(-10,ly,BW,1,RE+6);rc(-10,ly+5,BW,1,RE+2);lens(90,ly+3,118,red*4.4+br*red*1.5,t,1);
  RK.forEach(([r,c],i)=>{const a=LAND[i],u=(q-a+.3)/.3,x=90+c*RX[r],y=RY[r],s=RS[r],done=u>=1,w=done?q-a:0;let sp=0,le=0,wob=0;if(u>0&&u<1){sp=TAU*ei(u)*(i%2?1:-1);le=sin(u*Pi)*-.12;wob=sin(u*18)*.05;}else if(done){sp=(1-ring(w,3.4,9))*.9*(i%2?1:-1);le=.36*ring(w,2.2,6);wob=sin(w*26)*.09*exp(-w*7);}
    const L=pin3(K[i%K.length],wob,le,sp,s),H=pinArt(K[i%K.length]),hy=y-((H.bot-H.top+1)/2)*s*cos(le)+4*sin(le),dark=levels(done?-1:-2);
    if(done)blrim(L,x,hy,dark,0,RE+(w<.12?7:5),1);else bl(L,x,hy,dark);if(done)blrim(L,x,hy,dark,0,RE+(w<.12?7:5),2);
    if(done&&w<.3)for(let k=0;k<7;k++){const d=(k-3)*4*s*(.5+w*3);rc(x+d,y-1-R2(i,k)*6*w*4,2,1,WO+6);}if(done)shake(w,1.6+r*.7,11,i+20);});
  if(q>2.3)E.fade=0;};
// ----- 11 to 13.2: so close to the line that the boards are as wide as doors. The paint splits. It is wet, and it breathes -----
const HX={},hexc=s=>HX[s]||(HX[s]=hex(s));
const macro=()=>keep('macro',()=>{const L=mk(BW,BH,PADX,PADY);on(L,()=>{const ed=[-40,14,67,121,176,230];for(let y=-55;y<355;y++)for(let x=-10;x<190;x++){let i=0;while(x>=ed[i+1])i++;const X=x-ed[i],w=ed[i+1]-ed[i],k=noise2(x*.05+i*9,y*.006,80+i)*7,g=noise((x+k*3+sin(y*.011+i)*5)*.42,81+i),f=noise((x+k*3+sin(y*.011+i)*5)*1.3,90+i),kn=hypot((X-w*.6)/1.0,(y-(i%2?40:250))/2.6);let l=4+(R1(i+60)>.5?1:0);if(kn<26&&i!==2){const r=noise(kn*.55,95+i);l=kn<4?1:kn<7?2:r>.6?3:4;}else{if(g>.62)l--;if(f>.78)l--;if(g<.2)l++;}if(X<1)l=0;else if(X<2)l=2;else if(X>w-2)l=6;px(x,y,WO+cl(l,0,7));}
    // the red paint, laid on thick, worn at the edges
    for(let x=-10;x<190;x++){const a=round(136+noise(x*.09,85)*3),b=round(166+noise(x*.11,86)*3);for(let y=a;y<=b;y++){const v=noise2(x*.03,y*.5,87),j=ed.some(e=>x===e);let c=RE+(v>.66?5:v<.25?3:4);if(y===a)c=RE+6;if(y===b)c=RE+2;if(j)c=RE+1;if(noise2(x*.35,y*.35,88)>.86&&abs(y-151)>6)c=WO+4;px(x,y,c);}rc(x,b+1,1,2,WO+2);}});return L;});
const BEAT3B=t=>{const q=t-11,crack=sg(q,.2,.62),op=q<.62?0:eo(sg(q,.62,.95))*7+(q>1.2?eo(sg(q,1.2,1.75))*15:0),br=op>0?1+.2*sin((q-.6)*5.2):0,h=op*br,M=macro(),up=round(h*.8),y0=151,breathe=round(1.6*sin((q-.6)*5.2)*sg(q,.6,1));
  // the two lips part, taking the boards with them, and light climbs the grain
  const lum_=(j,x)=>{const d=abs(j)-h;return d<0?9:max(-2,-2+min(6,1.5+h*.32)*exp(-d/(12+h*3.2))*(h>0?1:0));};
  for(let y=-55;y<355;y++){const j=y-y0,s=j<0?y+up+breathe*(abs(j)>40?0:1):y-round(up*.85);const n=lum_(j,0);const e=cl(s,-55,354);for(let x=-10;x<190;x++){const c=M.d[(e+PADY)*BW+x+PADX],v=floor(n+bay(x,y)*.7+.15);FB.d[(y+PADY)*BW+x+PADX]=v?mp(v<0?levels(v):redder(min(5,v)),c):c;}}
  // hairline first, running out from the middle in jolts
  if(crack>0&&h<1.5){const w=100*(floor(crack*7)+min(1,(crack*7%1)*3))/7;for(let x=-w;x<=w;x++){const y=y0+round((noise(x*.16,84)-.5)*7+(noise(x*.6,83)-.5)*3);px(90+x,y,HO+7);px(90+x,y+1,HO+5);px(90+x,y-1,RE+2);}}
  if(h>=1.5){for(let x=-10;x<190;x++){const u=(x-90)/112,k=pow(1-u*u*.72,.7),n=(noise(x*.16,84)-.5)*7,a=round(y0-h*k+n*(1-min(1,h/20))),b=round(y0+h*k*.92+n*(1-min(1,h/20))),w=b-a;for(let y=a-3;y<=b+3;y++){const d=min(y-a,b-y);let c;if(d<-2)c=RE+1;else if(d<0)c=RE+3;else if(d<2)c=RE+6;else{const m=d/w*2,v=noise2(x*.07+q*.8,y*.2-q*1.4,89)*.34;c=HO+(m+v>.95?7:m+v>.6?6:m+v>.34?5:4);if(m<.22)c=RE+5;}px(x,y,c);}
      // wet points along the lips, and threads that stretch and part
      if(R2(x,50)<.16){px(x,a-1,WHITE);px(x+1,a-1,RE+7);}if(R2(x,51)<.13)px(x,b+1,RE+7);}
    // something behind it, dark and very large, slides past
    if(q>1.25){const X=lerp(-70,58,eio(sg(q,1.25,2.02))),R=46;for(let x=-10;x<190;x++){const d=x-X;if(abs(d)>=R)continue;const k=sqrt(R*R-d*d),u=(x-90)/112,kk=pow(1-u*u*.72,.7),a=max(y0-k,y0-h*kk+2),b=min(y0+k,y0+h*kk*.92-2);for(let y=ceil(a);y<=b;y++){const r=hypot(d,y-y0)/R;px(x,y,r>.93?RE+4:r>.6?(floor((atan2(y-y0,d)+q)*4.2)&1?WO+2:WO+3):r>.52?WO+0:r>.42?hexc('180c24'):hexc('2c1a44'));}}}
    for(let i=0;i<9;i++){const x=8+i*21+R1(i+5)*9,p=.75+R1(i+15)*1.1,u=(x-90)/112,k=pow(1-u*u*.72,.7),a=y0-h*k,b=y0+h*k*.92;if(q<p){const m=(a+b)/2,w=(q-.6)*3;for(let y=a;y<=b;y++){const d=abs(y-m)/(b-a)*2;rc(x+sin(y*.3+i)*1,y,d>.8?3:d>.5&&w<1.4?2:1,1,d>.5?RE+5:RE+6);}}else{const f=q-p,l=max(0,1-f*3.2);rc(x,a,2,(b-a)*.45*l+3,RE+5);const y=a+(b-a)*.4+f*f*300;if(y<b)rc(x,y,2,3,RE+6);px(x,a+(b-a)*.45*l+3,WHITE);}}}
  if(q<.62&&crack>0)shake((crack*7%1)*.08,1.5,4,floor(crack*7));if(q>1.2)shake(q-1.2,2.5,5,61);};
// the mechanic, from the guide's own pictures: shocked with her notebook, hand out, hands on her cheeks
const MECH=[()=>unpack(64,64,'2a160e 241205 62301c 9f671c d29c33 7e4a08 753d2b a56542 251f1d 68584c 88523a 472516 bb8260 f4f4e0 7f2728 486247 5f825f 2e4630 453d2e 223826 3a593e 79776a bdc0b0 a3a394','0XI1B0CD2A1A34A21A0BY124B5C4B2A10BT1A5A45G45B10BR165B45H45B10BP165B45I45C10BO15C45I45C10BO15C65J45B10BN245B45K45B410BM25C45K45B420BM15C45F6H410BM15C45C6B45E4A2A0BM15C4A6B5L4210BK2736C5R20BJ2E64A5F812E75420BI29C2Ca8C1A27A2Ab2A7A410BH29A29B2Ab2D7E2E120BH2927b2923A2bcAa7G210BK2A918382187A28A1378b1Ad2A10BK292A8381A831eC18A71eB20BL292A87A818A7eA2eb8A7be2e20BL29A2A8F37B8B7b37A10BL29B21b78J7b8B10BL29B2B78K78B10BM29A2C8Gb7bA28A710BM2929A2A38Gb218B10BM2B9B2A38M10BL2A9A29A2A7A8DbA2B8A20BM2A9A2C7B38Cb2C8A10BM2A9B2927Ab7b8B2D810BO2A9C278A73A8A2fB2810BO2C9A278B3278A7B820BM2D9292Ag78A7A2A8C2g1D0BF12hBi29A2Cj8B7B1A2AgAikhB120BC1gAihB29B292h28B7D2hAihlhB20BC1hBlhB29A292hAk78B7B2hBkhD20BA2hDlhAi2B92hAk7B8A7A2hkikihC10BA2hEihA29A2BhAkhj8Bb2hiAhihlhB10Z2hEihA29A29BhAkhj8Ac2hAliAhihB20Y2hFihB2B9BhBim72c2hElhBg20X1hGihAi2B9A2AhB2Ab2hElg2gA2012C020P2hGihB2A92Ab82h2A8A2hE12M10M1hHihBi2928b2B8B282hC2nejeaoe2ejejeae10M2hHgkhB2A8A72A8A728A2hC2neM10M2hGlgihBi28A78B37b82AhB2nmeL10N2hGlhihC28H28A2hA2nmnL10M2hGlAhihC28F3A8A2AhA2noeK20N2hGlA2ihB278H2Boh2nanGoAnB10N2hGlA2lhA2c8H7b8b2h2nmeF1bA1B0N2hHlA2lA2c8Jb12Ah2noeF1d8B10N2hBiDlB2B8HbA2Bhkh2nmnF17C8A10M2hkAgClB2c8HbA2AhCkh2naeF238D20L2hiAhD21A8H7A2AhBlhAkl2nAeF2c3A7A820L2hDj2Ac8I312lFkA2nmnH18C720L1hB2A38K31gAlFkA2nmeH3C8A10E'),
()=>unpack(64,64,'2a160e 5d2d1c a06923 7d4b0b d29c33 2b160d 341405 753d2b a46540 b48352 242426 8d563b 7d4630 f0e8d0 d9d4b2 3e1b0d 691611 3a593e 5f825f 201c0d 292515 223826 2e4630 787766','0XI1B0CD1C23A1B0BY1A4345C3B1B0BT1A5A35G35B10BR145B35H35B10BP145B35I35C10BO15C35I35C10BO15C45J35B10BN635B35K35B370BM75C35K35B310BM65C35F4H360BM65C35C4B35E3A1A0BM75C3A4B5L3710BK18A4C5R60BJ1A6B143A5F916E8aA10BI1bC6D4C6A18A7A6B8Aa60BH1bA1bB6Ac12B868dA78dA6A1C0BH1b18A1b6AdA16B8A98A76B10BK16b692a6A9dA1ef1g9Ac1eA1610BK1b6A92a6A9d1eAfA29AcfeB10BL6b6A98dc19A8eA1e29A8fe1e10BL1bA6A9F8dB9B8dAcA10BL1bB6AdA9J8c9B10BL1bB6Bd9K89B10BM1bA6C9Gd8dA19A810BM6b1bA6A29Gd619B10BM1BbB6A29M10BL16bA6bA6A8g9F7A9B10BM16bA6C8Ad29D7B9B10BM16bB6b68Ac82c9BhA79A10BO1AbC689A82189E10BP61BbA6gc9A8A7BcA910BQ6Ab1b6c6A9A8D671i1A0BK1Eb6B9A6719A8C7iB1B0BG1AjDkb19g9A6A979A8B7ljAmiA1A0BD1ijF689g9A7g969B8AdljBmjB10BB1jBnjD689g9A78919C8dbjmBnjiA10Z6jDijA6B89g897891d9B8dbjnAjnjijA10Y1jEij69gd9g896896l9Cd6jAnimjijA10Y6jEij69gd9gd96896jl9BdnjEijAm10W6jGi79d89g891d97iAkdckijEijnj10W6jGi69A89d8989A7jBl6kijFnjA10W1jGikc989F7jA676jHnjB10U1ijHi79Ad9Dd76A9A6jHnjBk0U1jIi69G87A9BknjGmijA10U1jIk69F8A29B1jnjHmjAi10S6njHik6d9Ad9A8d9C6jAijHmjB10S6jHiAk689Ccd9C6jBiAjBiDmljA10SkjHiAk6d9Cd9Cd6jCijBijDljAk0S1jHiln6d9Cd9C1jEijAijD1jB10Q6jFiCl78c89F6jFnjAijDkjAi10Q1jCmBiAk679B2d9A8A26jGmjAijDkjiA10Q1jBnmiA1619E28B61jEijAminijBinkiB10P1jAnmij169GdB81iImnkiEkiDl0OkjloA1A9a9EdC81iJmA1iEkiD10J'),
()=>unpack(64,64,'220f08 4e2517 a0694b a06923 7d4b0b d29c33 2b160d 6a3b2b a46540 7d4630 242426 8d563b f4f4e0 f0e8d0 ffffff 450f07 691611 5f825f 45533e 201c0d 2e4630 3a593e 2a160e 223826','0XI1B0CD1C2341B0BY1A5456C4B1B0BT1A6A46G46B10BR156B46H46B10BP156B46I46C10BO16C46I46C10BO16C56J46B10BN146B46K46B470BM16C46K46B470BM16C46F5H470BM16C46C5B46E4A1A0BM16C4A5B6L31A0BK78A5C6R10BJ1E54A6F91B7B1a4A10BI1bC1C2AaB1Ba87DaA410BH1bA1bB17a1cC78CaB7A1C0BH1b1aA1b17ca7C8A9a817B10BK1Ab13231A3871dA1239a13d1710BK1b173231A981deB19Aa1eAd10BL1b7A38Ac19A8dA1e29A83d1d10BL1bA1A3A9D8aB39A8a8B10BL1bB1AaA9J8a9B1A0BK1bB7Ca9I389B1a10BK1bA732c19F8AaA79B1ac10BJ1b789831A9F37Ac9A872910BI1B7a9831379B78C2AcA1a2910BH17bA7a38323739A1fD79c1a2910BH17bA183832379B27gA7B978A2910BH1AbB138929789B8ghA79A7829A10BI1AbA738929A19Ca8a837Aa29A10BI1C798929A1839A8B37A8A29A10BI1Ab179Ba9A18783B9718B9B10BE1EbA739E78A1A7B8289B70BD1AiD1bB79E18B12Aa829C10BC1jiFbBk39D318C78A29C10BB1iBliDm1B2c9D7a8B7879C7jn0Z1iDliD1bA739Dc7a8A7829C1iA10Y1iEliC1bB79Dc7a8A7829C1iA10Y1iFmiC1kA789Ca1a87ba8a9A87iAl10W1iGmAiBlkA18A9Ba1ba7j78A9B7iBk0WkiHoiCk1Aa9c9a7jokmika89C7iAm10V1iHomAiAm739B8A7imoiB189C7iAm10V1iIomiB19C821iAmiB189D1iA10V1iFmAiomiA19D81iBmliA1a9C31iAm10U1iHlomiA19Dc1iCliB789C31iA10U1iImki19Dc81iCliB789C31iA10U1iImk19Ec1iDlAiAk8c9D7iA10T1iIm1A9Dc81iEliB2c9D3oi10T1oiFmok79Ec8jiFliA189E7j10U1iCmoAmA79E8A7iGliA18A9Dc1j10T1miAokiAm189E8akiGoiA18A9Eak10T1mBoiB7c9E8A1iEmiAomoj78A9Dc710U1miC189F8A1mGoA1jm18A9Ea70UniBl1A89E8A1lmGoA1lA1a8a9D8A10I')].map((f,i)=>()=>keep('mech'+i,()=>{const im=O.art&&O.art['mechanic'+i];return im?img(im):f();}));
// ---------- beat 4: the room goes ----------
// the lane's boards lift like piano keys. H: hall picture at X,Y; f(i,part) the height of board i in picture pixels at the red line
const KEYS=19,KW=.0725,KX=-.94;
const keysOn=(L,X,Y,f,m)=>{for(const[ya,yb,part]of [[129,199,0],[204,306,1]])for(let i=0;i<KEYS;i++){const a=KX+i*KW,b=a+KW;if(part===0&&(a<-.545||b>.335))continue;const h=f(i,part);if(h<.6)continue;
  for(let y=ya;y<=yb;y++){const k=y-HVY,x0=round(HVX+a*k),x1=round(HVX+b*k),n=round(h*k/111);if(x1>x0){rc(X+x0,Y+y-0,x1-x0,1,WA+0);}}
  for(let y=ya;y<=yb;y++){const k=y-HVY,x0=round(HVX+a*k),x1=min(round(HVX+b*k),part&&y<246?145:x1cap(y)),n=round(h*k/111),lit=h>9?1:0;if(x1<=x0)continue;const yy=Y+y-n+T.oy;if(yy<0||yy>=T.h)continue;for(let x=x0;x<x1;x++){const xx=X+x+T.ox;if(xx<0||xx>=T.w)continue;let c=L.d[(y+L.oy)*L.w+x+L.ox];if(m)c=mp(m,c);if(x===x0&&n>1)c=mp(levels(-3),c);else if(lit)c=mp(levels(1),c);T.d[yy*T.w+xx]=c;}}
  {const k=yb-HVY,x0=round(HVX+a*k),x1=round(HVX+b*k),n=round(h*k/111);if(part===0)for(let j=0;j<n;j++)rc(X+x0,Y+yb-j,x1-x0,1,j===n-1?WO+7:j>n-3?WO+3:j<2?WA+0:WO+((j%5)===0?1:2));}}};
const x1cap=y=>y<204?999:145+(y>246?(y-246)*.52:0);
const boardAt=(x,y)=>floor(((x-HVX)/(y-HVY)-KX)/KW);
const BEAT4=t=>{const q=t-13.2,H=HALL(),X=-HW,Y=24;E.tilt=-.17*ei(sg(q,.9,2.6))+(q>.5?.02*sin(q*9)*sg(q,.5,1.2):0);E.t=t;
  const tc=FREEZE+max(0,q-1.1)*.9,m=levels(-1);hall(1,X,Y,{t:FREEZE+q*.6,crowd:0,dark:1,off:1,flip:9,rack:1,cup:0,sway:1+q*2,gone:i=>q>1.5+i*.08});
  // three runs up and down the keyboard, then all of it at once
  const run=(i,a,sp,w,A)=>{const u=(q-a-i*sp)/w;return u>0&&u<1?A*sin(u*Pi)*(1-.25*u):0;},K=(i,p)=>{let h=run(i,.1+p*.05,.034,.26,13)+run(KEYS-1-i,.82+(1-p)*.06,.026,.26,19)+run(i,1.35+p*.05,.02,.28,24);if(q>1.75)h=max(h,(13+15*sg(q,1.75,2.6))*max(0,sin(i*.95-q*13+p*1.2)));return h;};
  keysOn(H.L,X,Y,K,m);
  lens(X+86,Y+202,58,1+1.4*abs(sin(q*5)),t,1);lite(X+86,Y+202,80,26,1.6+sin(q*5),.45,1,redder);
  // balls climb out of the return and roll away up the lane
  const B=[];for(const[i,a,R,lx]of [[0,.35,RE,-.05],[1,.85,TE,-.3],[2,1.25,GO,.12],[3,1.7,PI,-.16]]){const u=(q-a)/1.25;if(u<0||u>1)continue;const e=u*u*.35+u*.65,k=lerp(150,44,e),side=lerp(.62,lx,smooth(min(1,u*1.9))),x=HVX+side*k,y=HVY+k,b=boardAt(x,y),hh=b>=0&&b<KEYS?K(b,y<202?0:1)*k/111:0;B.push([k,x,y-hh-abs(sin(u*11))*4*(1-u),R,u]);}
  B.sort((a,b)=>a[0]-b[0]).forEach(([k,x,y,R,u])=>{const r=max(3,round(k*.115));ell(X+x+1,Y+y+1,r,max(1,r*.3),WA+0);ball(X+x,Y+y-r+1,r,-u*17,u*2,R);});
  bl(H.cup,X+round(sin(q*31)*sg(q,.6,2)*1.2),Y);confetti(tc,90,31,1,q>1.1?-(q-1.1)*50:0,0,-60);shake(q<.1?9:0,0);if(q>.9){const w=q-.9;E.sx=(E.sx||0)+round((R2(floor(t*24),5)-.5)*2.6*min(1,w));E.sy=(E.sy||0)+round((R2(floor(t*24),6)-.5)*2.6*min(1,w));}};
// 15.8: the cup slides, stops at the very edge, thinks about it, and goes
const cupCrop=()=>keep('cupcrop',()=>{const H=HALL();if(!H.real)return cup();const L=mk(46,46,24,43);on(L,()=>blx(H.cup,-166,-183,142,190,139,190));return L;});
const BEAT4B=t=>{const q=t-15.8,X=-203+round(18*sg(q,.7,1.5)),Y=-140;E.tilt=-.2-.07*sin(q*2.2);E.t=t;hall(2,X,Y,{t:FREEZE+q,crowd:0,dark:1,off:1,flip:9,cup:0,sway:2});
  const L=big('hl',HALL().L),K=(i,p)=>14*max(0,sin(i*.95-t*13+p*1.2));keysTwo(L,X,Y,K);
  const C=cupCrop(),ex=X+146*2,ey=Y+182*2;let x,y,a=0;const sl=q<.62?ei(q/.62):1;x=lerp(X+166*2,ex+12,sl);y=ey-(q<.62?abs(sin(q*40))*1.6:0);
  if(q>=.62&&q<1.08){const u=(q-.62)/.46;a=u<.45?-.5*sin(u/.45*Pi/2):lerp(-.5,-.2,sin((u-.45)/.55*Pi));}
  if(q>=1.08){const w=q-1.08;a=-.42-w*w*13-w*1.5;x=ex+4-w*96;y=ey+w*w*560-w*70;const g=Y+274*2-120;if(w>.42){const v=w-.42;x=ex+4-.42*96-v*150;y=min(330,(ey+.42*.42*560-.42*70)-v*190+v*v*620);a-=v*4;}}
  const w=q-1.5;if(w>0&&w<.3){for(let i=0;i<18;i++){const a=-R2(i,33)*Pi,v=60+R2(i,34)*110;rc(ex-36+cos(a)*v*w,ey+72+sin(a)*v*w+w*w*160,2,2,w<.12?HO+7:GO+5);}shake(w,4,10,9);}
  if(q<1.08){const s=ell;s(x,ey,24,3,mp(levels(-3),HO+4));}
  bl(turned('cupc'+(HALL().real?1:0),C,a,72,HALL().real?2:1.1),x,y);const g=(q*1.4%1);if(q<1)px(x-6+g*14,y-70+g*20,WHITE);
  confetti(FREEZE+q*1.2,70,31,1.5,-q*70,0,-60);confetti(FREEZE+q*1.2,24,35,2.6,-q*150,0,-60);const k=floor(t*24);E.sx=(E.sx||0)+round((R2(k,5)-.5)*3);E.sy=(E.sy||0)+round((R2(k,6)-.5)*3);};
const keysTwo=(L,X,Y,f)=>{for(let i=0;i<KEYS;i++){const a=KX+i*KW,b=a+KW;if(a<-.545||b>.31)continue;const h=f(i,0);if(h<.6)continue;for(let y=150;y<=199*2+1;y++){const k=y/2-HVY,x0=round((HVX+a*k)*2),x1=round((HVX+b*k)*2);rc(X+x0,Y+y,x1-x0,1,WA+0);}
  for(let y=262;y<=399;y++){const k=y/2-HVY,x0=round((HVX+a*k)*2),x1=round((HVX+b*k)*2),n=round(h*k/55),yy=Y+y-n+T.oy;if(yy<0||yy>=T.h)continue;for(let x=x0;x<x1;x++){const xx=X+x+T.ox;if(xx<0||xx>=T.w)continue;T.d[yy*T.w+xx]=mp(levels(x<x0+2?-3:-1),L.d[(y+L.oy)*L.w+x+L.ox]);}}}};
// 17.4: the mechanic. Her notebook has had the same line in it all along
const pad=()=>keep('pad',()=>{const L=mk(26,30,13,15);on(L,()=>{rc(-11,-12,22,26,CR+6);rc(-11,-12,22,2,CR+7);rc(8,-10,3,24,CR+4);rc(-11,12,22,2,CR+3);for(let i=0;i<6;i++)rc(-9,-7+i*3,12+((i*5)%6),1,i===3?RE+4:BL+5);for(let i=0;i<7;i++){rc(-10+i*3,-14,1,4,ST+2);}});edge(L,hex('2a160e'),true);return L;});
const BEAT4C=t=>{const q=t-17.4,X=-150,Y=-150,drop=.42;E.tilt=-.12+.03*sin(t*3);E.t=t;const pan=round(ei(sg(q,.72,1))*240);hall(2,X,Y-pan,{t:FREEZE+q,crowd:0,dark:2,off:1,flip:9,cup:0,sway:2});
  const k=q<drop?0:q<.7?1:2,M=big('mech'+k,MECH[k]()),jolt=q>=drop&&q<drop+.12?-4:0,rise=round(12*(1-back(sg(q,0,.22))));
  blrim(M,18,150+rise+jolt-pan,null,-1,RE+6);rc(-10,278+rise+jolt-pan,BW,60,BLACK);
  if(q>=drop){const w=q-drop,x=128+w*26,y=212-w*150+w*w*640-pan*1;bl(turned('pad',pad(),w*7,48,2),x,y);for(let i=0;i<4;i++){const v=w-.1-i*.05;if(v>0){const xx=x+4-i*9+sin(v*9+i)*12,yy=218-pan+v*150-i*12;poly([[xx,yy],[xx+15,yy+4*sin(v*11+i)],[xx+13,yy+14],[xx-2,yy+10]],i&1?CR+6:CR+5);}}}
  confetti(FREEZE+2+q,60,31,1.5,-q*60,-pan,-60);};
// the pages, back through the years. Each is the same drawing: a lane, some pins, one red line
const PW=112,PH=134;
const PAGE=[
()=>{rc(0,0,PW,PH,CR+7);for(let i=0;i<12;i++)rc(0,12+i*11,PW,1,BL+7);rc(14,0,1,PH,PI+6);const c=ST+3;ln(40,24,18,118,c);ln(72,24,94,118,c);ln(47,24,34,118,ST+5);ln(65,24,78,118,ST+5);for(const[r,n]of [[0,4],[1,3],[2,2],[3,1]])for(let i=0;i<n;i++){const x=56+(i-(n-1)/2)*(9+r),y=30+r*7;disc(x,y,1.4,c);ell(x,y+4,2,2.6,c);}for(let i=0;i<5;i++)rc(78,30+i*5,14+R2(i,1)*14,1,c);oval(56,86,48,12,ST+4);oval(56,86,49,13,ST+4);ln(98,70,106,58,c);rc(92,54,16,1,c);rc(92,49,12,1,c);},
()=>{rc(0,0,PW,PH,CR+6);for(let i=0;i<13;i++){const a=Pi+i/12*Pi;poly([[56,56],[56+cos(a-.09)*78,56+sin(a-.09)*78],[56+cos(a+.09)*78,56+sin(a+.09)*78]],i%2?OR+5:OR+4);}disc(56,56,15,OR+3);disc(56,56,10,GO+6);poly([[44,56],[68,56],[100,134],[12,134]],OR+6);poly([[52,56],[60,56],[70,134],[42,134]],OR+5);for(let i=-2;i<3;i++)skit(56+i*9,64,15,CR,7);rc(0,0,PW,4,OR+3);rc(0,6,PW,3,OR+4);},
()=>{rc(0,0,PW,PH,CR+5);rc(5,5,PW-10,PH-10,TE+1);rc(7,7,PW-14,PH-14,CR+5);for(let i=0;i<9;i++){const a=Pi+.18+i/8*(Pi-.36);poly([[56,60],[56+cos(a-.1)*46,60+sin(a-.1)*46],[56+cos(a+.1)*46,60+sin(a+.1)*46]],i%2?GO+4:TE+1);}disc(56,60,9,GO+5);disc(56,60,6,TE+1);poly([[46,60],[66,60],[92,127],[20,127]],GO+5);for(let i=-3;i<4;i++)ln(56+i*3,60,56+i*10,126,TE+1);for(const x of [10,16,96,102]){rc(x,20,3,106,TE+1);}for(let i=-2;i<3;i++)skit(56+i*7,67,12,TE,2);},
()=>{rc(0,0,PW,PH,CS+7);rc(6,6,PW-12,PH-12,WA+1);rc(8,8,PW-16,PH-16,CS+7);for(let y=10;y<60;y+=2)for(let x=9;x<103;x++)if((x*7+y*3)%11<7-abs(x-56)*.05)px(x,y,WA+2);poly([[42,60],[70,60],[98,126],[14,126]],CS+7);for(let i=-4;i<5;i++)ln(56+i*3.2,60,56+i*10,126,WA+2);disc(24,72,13,WA+2);disc(24,72,11,CS+6);for(let i=-9;i<10;i+=3)rc(24+i,64,1,16,WA+2);for(const[a,b]of nine)skit(56+a*6,58+b*3,17,CS,7);ln(56,8,56,22,WA+1);disc(56,26,6,GO+5);disc(56,26,3,CR+7);for(const s of [-1,1])for(let i=0;i<5;i++)ln(56+s*9,26+i-2,56+s*17,22+i*2,WA+2);},
()=>{rc(0,0,PW,PH,CS+6);each(0,0,PW,PH,(x,y,c)=>noise2(x*.07,y*.07,33)>.66?CS+5:NONE);rc(8,8,30,34,BL+4);rc(8,8,30,2,GO+6);rc(8,40,30,2,GO+6);rc(8,8,2,34,GO+6);rc(36,8,2,34,GO+6);oval(23,25,9,11,GO+6);oval(23,25,8,10,GO+5);disc(23,25,3,RE+4);for(let i=0;i<8;i++)for(let k=0,x=44;x<100;k++){const w=3+floor(R3(i,k,4)*8);rc(x,11+i*4,min(w,103-x),2,WA+2);x+=w+2;}for(let i=0;i<26;i++){const u=i/26;disc(5+sin(u*20)*2,48+u*80,1,GR+4);if(i%3===0)disc(5+cos(u*20)*3,48+u*80,1.6,i%2?RE+4:BL+5);}rc(16,56,88,70,CS+4);rc(18,58,84,66,CS+5);poly([[48,58],[72,58],[92,124],[28,124]],CS+6);for(let i=0;i<6;i++)ln(48-i*3.4,58+i*11,72+i*3.4,58+i*11,CS+3);for(const[a,b]of nine)skit(60+a*6,62+b*3,13,WA,3);for(const s of [-1,1]){poly([[60+s*32,96],[60+s*26,124],[60+s*40,124]],WA+3);disc(60+s*32,94,4,WA+3);disc(60+s*31,95,2,CS+6);}},
()=>{each(-10,-40,PW+20,PH+90,(x,y)=>{const v=noise2(x*.05,y*.05,34)*.6+noise2(x*.16,y*.14,35)*.4;return CS+cl(floor(3+v*3.4),0,6);});for(let i=0;i<5;i++){let x=R1(i+9)*PW,y=0;for(let k=0;k<70;k++){px(x,y,CS+2);x+=R2(i,k)*3-1.5;y+=2;}}const c=WA+0;for(let i=0;i<9;i++){const x=16+i*10,y=38-sin(i/8*Pi)*20,h=15+R1(i+2)*5;for(let k=0;k<h;k++)rc(x-2-k*.08,y+k,4+k*.16,1,k<3?c:R2(i,k)>.12?c:CS+3);}for(const[x,y,s]of [[24,72,1],[40,75,1],[74,74,-1],[92,71,-1]]){disc(x,y-10,1.8,c);ln(x,y-8,x,y-1,c);ln(x,y-1,x-3,y+6,c);ln(x,y-1,x+3,y+6,c);ln(x,y-6,x+s*5,y-11,c);ln(x,y-6,x-s*4,y-3,c);rc(x+s*5,y-15,1,18,c);}
  const hd=(x,y,s,k)=>{ell(x,y,3*s,3.6*s,k);for(let i=0;i<4;i++)thick(x-2.2*s+i*1.5*s,y-2*s,x-3.6*s+i*2.4*s,y-8*s+abs(i-1.5)*s,1.6,k);thick(x+2*s,y,x+6*s,y-3*s,1.6,k);};hd(20,120,1.4,RE+4);hd(44,124,1,CR+5);hd(94,120,1.4,RE+4);hd(72,125,1,WA+1);oval(56,104,10,5,c);disc(56,104,2.6,c);}];
const LY=86;   // the red line sits at the same height on every page
const pageArt=i=>keep('page'+i,()=>{const L=mk(PW,PH);on(L,()=>{PAGE[i]();for(let x=(i===2||i===3?9:i===4?18:0);x<PW-(i===2||i===3?9:i===4?10:0);x++){const w=i===5?round((noise(x*.3,36)-.5)*3):i===0?round((noise(x*.12,37)-.5)*2):0;rc(x,LY+w-1,1,i===5?4:i===0?2:3,i===5&&R1(x)>.8?RE+3:RE+4);}});return L;});
const TURNS=[.42,.78,1.04,1.24,1.4];
const BEAT4D=t=>{const q=t-18.4,z2=q>1.62;E.t=t;
  if(z2){// the oldest page fills the screen, and its line starts to shine
    const w=q-1.62,L=keep('page5x',()=>{const P=mk(PW+8,210,4,38);on(P,()=>{PAGE[5]();for(let x=-4;x<PW+4;x++)rc(x,LY-1+round((noise(x*.3,36)-.5)*3),1,5,RE+4);const c=WA+0;for(const[x,y]of [[10,-12],[88,-20]]){for(let k=0;k<3;k++)oval(x,y,4+k*4,3+k*3,c);}for(let i=0;i<7;i++){const x=6+i*16,y=148+(i%2)*7;disc(x,y,2,c);ln(x,y+2,x,y+9,c);ln(x,y+9,x-3,y+15,c);ln(x,y+9,x+3,y+15,c);ln(x,y+4,x-5,y-3,c);ln(x,y+4,x+5,y-3,c);}});return twice(P);});all(CS+2);bl(L,90-PW,150-LY*2);
    const h=7*eo(sg(w,.12,.38));dim(-10,-55,BW,BH,round(1.4*sg(w,0,.25)));if(h>0){lite(90,150,170,30+h*14,h*.7,.45,1,redder);lens(90,150,128,h,t,1);}shake(w-.12,3,5,8);return;}
  bl(big('hl',HALL().L),-60,-330,levels(-2));E.tilt=-.05;const X=90-56,Y=150-LY+10,rock=round(sin(q*3)*1.5);
  let i=0;while(i<5&&q>=TURNS[i]+.16)i++;const land=q<.12?round((1-q/.12)*-30):0,L=pageArt(min(5,i));
  rc(X-3,Y-6+land+rock+5,PW+10,PH+8,WA+0);for(let k=4;k>0;k--)rc(X+k,Y+k+land+rock,PW,PH,k&1?CR+4:CR+5);
  const nx=i<5&&q>TURNS[i]?pageArt(i+1):null;bl(nx||L,X,Y+land+rock);
  if(nx){// a page goes over the top: it shortens, shows its back, and is gone
    const u=(q-TURNS[i])/.16,k=cos(u*Pi),yy=Y+land+rock;if(k>0){const n=max(1,round(PH*k));for(let j=0;j<n;j++){const s=floor(j/n*PH);for(let x=0;x<PW;x++)px(X+x+round(sin(u*3)*j*.05),yy+j,mp(levels(u>.25?-1:0),L.d[s*PW+x]));}rc(X,yy+n,PW+4,2,mp(levels(-2),CR+5));dim(X,yy+n+2,PW,min(16,PH-n-2),1.3);}
    else{const n=round(PH*-k*.8);for(let j=0;j<n;j++)rc(X-round(sin(u*3)*j*.04),yy-j-4,PW,1,j%11===0?CR+4:CR+5);}}
  for(let k=0;k<14;k++){const x=X+4+k*8;rc(x,Y-9+land+rock,2,14,ST+2);rc(x,Y-9+land+rock,1,12,ST+6);rc(x-1,Y+4+land+rock,4,3,WA+1);}
  if(q<.3)shake(q-.12,4,12,12);for(let k=0;k<16;k++){const u=((q*(.5+R1(k)*.6)+R1(k+9))%1);rc(200-u*240,R1(k+20)*330-20+sin(u*9+k)*10,2,1,CR+4);}};
// ---------- beat 5: the lane splits along the line, and everything on it goes through ----------
const TMP=mk(BW,BH,PADX,PADY);
const rackK=i=>{const K=O.rack&&O.rack.length?O.rack:['plain'];return K[i%K.length];},lostK=i=>{const K=O.lost&&O.lost.length?O.lost:['plain','plain','plain'];return K[i%K.length];};
// rock with things in it. x0..x1 wide; k: which century we are in
const STR=[[WA,CS],[CS,WA],[WA,CA],[ST,VO],[VO,CA],[VO,VO]];
const strata=k=>keep('strata'+k,()=>{const h=250,L=mk(BW+20,h,PADX+10,0),[A,B]=STR[k];on(L,()=>{const cw=17,ch=12,pt=(i,j)=>[(i+R3(i,j,200+k)*.9)*cw-20,(j+R3(i,j,210+k)*.9)*ch];
  each(-20,0,BW+20,h,(x,y)=>{let d1=1e9,d2=1e9,bi=0,bj=0,bx=0,by=0;const I=floor((x+20)/cw),J=floor(y/ch);for(let j=J-1;j<=J+1;j++)for(let i=I-1;i<=I+1;i++){const p=pt(i,j),d=hypot((x-p[0])*.8,y-p[1]);if(d<d1){d2=d1;d1=d;bi=i;bj=j;bx=p[0];by=p[1];}else if(d<d2)d2=d;}
    const e=d2-d1,v=R3(bi,bj,220+k),R=v>.82?B:A,near=min(y,h-y)<38?1:0;if(e<1.5)return BLACK;let l=(v>.4?2:1)+((x-bx)*.5+(y-by)<-3?1:0);if(e<2.8&&(x-bx)+(y-by)*1.4<0)l++;if((x-bx)+(y-by)>6)l--;return v<.16?BLACK:R+max(0,l-near+(k===3?1:0));});
  const pipe=(y,r,R)=>{rc(-20,y,BW+20,r,R+2);rc(-20,y+1,BW+20,max(1,r>>2),R+5);rc(-20,y+r-1,BW+20,1,BLACK);rc(-20,y-1,BW+20,1,BLACK);for(let i=0;i<4;i++){const x=i*57+R1(y+i)*20;rc(x,y-2,6,r+4,R+3);rc(x,y-2,6,1,R+6);rc(x+5,y-2,1,r+4,BLACK);}};
  const skull=(x,y,c)=>{disc(x,y,5,c+5);disc(x-1,y-1,3.5,c+6);rc(x-3,y+3,6,4,c+5);disc(x-2,y+1,1.4,BLACK);disc(x+2,y+1,1.4,BLACK);px(x,y+3,BLACK);for(let i=-2;i<3;i+=2)rc(x+i,y+5,1,2,BLACK);},bone=(x,y,a,n,c)=>{const X=x+cos(a)*n,Y=y+sin(a)*n;thick(x,y,X,Y,2.4,c+5);for(const[p,q]of [[x,y],[X,Y]]){disc(p-sin(a)*1.5,q+cos(a)*1.5,1.6,c+5);disc(p+sin(a)*1.5,q-cos(a)*1.5,1.6,c+6);}};
  const buried=(x,y,a,n,c,d)=>{bl(tiny(n+3,a,BLACK),x,y);bl(tiny(n,a,c,d),x,y);};
  if(k===0){pipe(74,9,ST);pipe(150,6,GO);for(let i=0;i<8;i++)rc(8+i*22,97,15,4,i%2?WO+4:WO+3);rc(-20,101,BW+20,1,BLACK);for(let i=0;i<3;i++){let x=30+i*55;for(let y=0;y<h;y+=2){x+=sin(y*.05+i*2)*1.1;rc(x,y,2,2,[RE,TE,GO][i]+3);px(x,y,[RE,TE,GO][i]+5);}}}
  if(k===1){for(let j=0;j<5;j++)for(let i=-2;i<13;i++){const x=i*16+(j%2)*8,y=90+j*8;if(R3(i,j,3)<.8){rc(x,y,15,7,CA+2+(R3(i,j,4)>.5?1:0));rc(x,y,15,1,CA+4);}}pipe(170,7,TE);buried(40,58,1.2,20,CR+5,RE+4);buried(140,200,-2,20,CR+5,RE+4);}
  if(k===2){for(let i=0;i<7;i++){let x=R1(i+230)*190,y=0,w=4;for(let j=0;j<h*.9;j++){x+=(noise(j*.09,i+240)-.5)*2.4;rc(x,y+j,max(1,w),1,WA+4);px(x,y+j,WA+6);px(x+max(1,w),y+j,BLACK);w-=.02;if(j%40===20)ln(x,j,x+(i%2?24:-24),j+26,WA+4);}}disc(44,130,11,BLACK);disc(44,130,9.5,WO+3);oval(44,130,6,6,WO+1);disc(148,96,11,BLACK);disc(148,96,9.5,WO+3);oval(148,96,6,6,WO+1);buried(100,170,.6,24,WO+5,WO+2);}
  if(k===3||k===4)for(let i=0;i<13;i++){const x=R2(i,250+k)*190,y=30+i*15+R2(i,251)*8;if(i%3===1)skull(x,y,k===3?ST:CS);else bone(x,y,R2(i,252)*3,8+R2(i,253)*10,k===3?ST:CS);}
  if(k===4){for(const[x,y,r]of [[40,90,15],[150,160,19]]){for(let a=0;a<18;a+=.05){const q=r*exp(-a*.14);px(x+cos(a)*q,y+sin(a)*q,CS+5);px(x+cos(a)*q*.94,y+sin(a)*q*.94,a%.4<.1?CS+3:CS+4);}}}
  if(k===5)for(let i=0;i<40;i++)px(R2(i,260)*200-10,R2(i,261)*h,RE+3);
  });return L;});
// what falls with you: your rack, your ball, then boards and paper. s: how far down (counts in rooms, so it slows with the camera)
const TUM=[0,1,2,3,4,5,6,7,8,9].map(i=>({x:R1(i+600)*150+15,y:R1(i+610)*270+10,z:.7+R1(i+620)*1.05,w:(R1(i+630)<.5?-1:1)*(4+R1(i+640)*5),p:R1(i+650)*TAU,a:R1(i+660)*TAU,q:3+R1(i+670)*4})).sort((a,b)=>a.z-b.z);
const tumble=(s,t,cA,cB,spread=1,m=null,from=0,to=9,clear=0)=>{const list=TUM.slice(from,to+1);for(let n=0;n<list.length;n++){const p=list[n],i=n+from,x0=90+(p.x-90)*spread+sin(s*1.7+p.p)*20*p.z,y0=150+(p.y-150)*spread+sin(s*2.3+p.a)*34*p.z+sin(t*.8+p.p)*3,far=max(.18,hypot(x0-90,(y0-150)*.7)/90),x=x0+(x0-90)/far*.62*clear,y=y0+(y0-150)/far*.62*clear,L=pin3(rackK(i),p.a+s*p.w,sin(s*p.q+p.p)*1.25,s*2+p.p,p.z);blrim(L,x,y,m,-1,cA,-1);if(cB)blrimOnly(L,x,y,1,cB);
  if(n===5){const bx=90+sin(s*1.1+1)*46*spread*(1+clear*.5),by=168+sin(s*1.9)*40+clear*92;const B=ball3(19,s*9,s*4,RE);blrim(B,bx,by,m,-1,cA,-1);if(cB)blrimOnly(B,bx,by,1,cB);}}};
const blrimOnly=(L,x,y,dx,c)=>{x=round(x)+T.ox-L.ox;y=round(y)+T.oy-L.oy;const w=L.w,h=L.h,s=L.d;for(let j=max(0,-y);j<min(h,T.h-y);j++)for(let i=max(0,-x);i<min(w,T.w-x);i++)if(s[j*w+i]!==NONE&&(i+dx<0||i+dx>=w||s[j*w+i+dx]===NONE))T.d[(y+j)*T.w+x+i]=c;};
const splinter=(x,y,a,n,w,c)=>{const C=cos(a)*n,S=sin(a)*n;poly([[x-C-S*w/n,y-S+C*w/n],[x+C-S*w/n*.4,y+S+C*w/n*.4],[x+C*.8+S*w/n,y+S*.8-C*w/n],[x-C*.86+S*w/n,y-S*.86-C*w/n]],c);ln(x-C,y-S,x+C*.8,y+S*.8,c+1);};
const debris=(s,sp,n=20)=>{for(let i=0;i<n;i++){const z=.8+R1(i+700)*1.5,y=(((R1(i+710)*560-s*300*z)%560)+560)%560-130,x=R1(i+720)*210-15+sin(s*3+i)*8,k=i%5;if(k<3)splinter(x,y,s*(R1(i+730)*12-6)+i,(5+R1(i+740)*9)*z,2.2*z,WO+3+(i%2));else if(k===3)rc(x,y,3*z,3*z,CS+3);else{const f=sin(s*22+i);rc(x,y,4*z*abs(f)+1,3*z,CR+(f>0?6:4));}}
  if(sp>260)for(let i=0;i<16;i++){const x=R2(i,750)*200-10,n=sp*.12*(.5+R2(i,751)),y=((R2(i,752)*700-s*2600*(1+R2(i,753)*.5))%700+700)%700-200;rc(x,y,1,n,i%3?CS+4:CR+5);}};
const BEAT5=t=>{const q=t-20.5,H=HALL(),X=-HW,Y=24;E.t=t;const glow=sg(q,0,.35),open=q<.42?0:6*eo(sg(q,.42,.6))+ei(sg(q,.62,1.75))*250;E.tilt=-.14*(1-sg(q,.2,.6));
  hall(1,X,Y,{t:FREEZE+q,crowd:0,dark:1,off:1,flip:9,cup:0,sway:2,rack:1,gone:i=>true});const K=(i,p)=>10*max(0,sin(i*.95-t*13+p*1.2))*(1-sg(q,.2,.6))+(q>.42?6*exp(-(q-.42)*6)*abs(sin(i*2.3+q*30)):0);keysOn(H.L,X,Y,K,levels(-1));
  const y0=Y+202;lite(X+86,y0,120,20+60*glow+open*.3,1+1.5*glow,.45,1,redder);
  if(q<.42){lens(90,y0,104,2+7*glow,t,1);shake(q,1.5,0.2,4);return;}
  // two halves of a room. Each board breaks at its own length
  const R5=strata(0),g=round(open),S=FB.d,D=TMP.d;D.set(S);const jag=x=>{const b=floor((x-93)/8.1);return round((R1(b+900)-.5)*15*min(1,g/12));},deep=[HO+6,HO+4,RE+5,RE+4,RE+3,RE+2,RE+1];
  for(let x=-10;x<190;x++){const j=jag(x),a=y0+j-g,b=y0+j+round(g*.8),X_=x+PADX;let ed=(x-93)/8.1;ed=ed-floor(ed)<.13;
    for(let y=-55;y<355;y++){const p=(y+PADY)*BW+X_;let c;if(y<a)c=D[min(BH-1,y+g+PADY)*BW+X_];else if(y>=b)c=D[max(0,y-round(g*.8)+PADY)*BW+X_];
      else{const da=y-a,db=b-y;if(da<2)c=ed?WO+2:WO+7;else if(da<6)c=ed?WA+0:WO+(da<4?4:2);else if(da<9)c=RE+2;else if(db<3)c=ed?WO+2:HO+6;
        else{// down the hole: earth walls lit from far below
          const w=min(da,db),sy=((floor(y-25-(FT-t)*700)%250)+250)%250;c=R5.d[sy*R5.w+x+R5.ox];const n=w<8?3:w<22?2:w<44?1:0;if(n)c=mp(redder(n+1),c);}}
      S[p]=c;}}
  // the rack comes sliding down the lane and over the edge, the ball after it
  for(let i=0;i<10;i++){const w=q-.5-LANDX[i]*.55,x0=52+R1(i+910)*78;if(w<0)continue;const lip=y0-g+0;if(w<.3){const u=w/.3,y=lerp(150,min(lip,y0-6),u*u),x=lerp(90+(x0-90)*.35,x0,u);bl(pin3(rackK(i),(R1(i+920)-.5)*1.6*u+sin(w*30+i)*.15,.2,w*4,lerp(.42,.75,u)),x,y-10);}else{const v=w-.3,y=min(lip,y0-6)+20*v+v*v*300,x=x0+(R1(i+930)-.5)*90*v;blrim(pin3(rackK(i),(R1(i+920)-.5)*1.6+v*(R1(i+940)-.5)*16,sin(v*6+i),v*4,.75+v*1.3),x,y,null,0,RE+6,1);}}
  {const w=q-.8;if(w>0){const v=max(0,w-.35),u=min(1,w/.35);ball(lerp(94,100,u)-v*20,lerp(140,y0-g*.6-10,u*u)+v*v*420,8+7*u+v*14,-w*14,0,RE);}}
  for(let i=0;i<46;i++){const w=q-.42-R1(i+950)*.5;if(w<0)continue;const x=R1(i+960)*200-10,s=i%2?-1:1,y=y0+(s<0?-g:g*.8)+w*w*(260+R1(i)*200)-w*70*(1+R1(i+3));splinter(x+(R1(i+970)-.5)*70*w,y,i+w*(R1(i+980)*20-10),2+R1(i+990)*6,1.6,WO+3+(i%3));}
  shake(q-.42,6,2.2,5);if(q>.62){const k=floor(t*24);E.sx=(E.sx||0)+round((R2(k,5)-.5)*4);}E.fade=ei(sg(q,1.62,1.9))*.0;};
const LANDX=[.1,.5,.3,.8,.95,.2,.65,1.05,.42,1.2];
// ---------- beat 6: the fall. Five rooms, one below the other; slow past each one, fast between ----------
const FT=22.4,FD=1.72,FP=392,SLOW=.2;
const fallAt=t=>{const p=(t-FT)/FD,i=floor(p),u=p-i,v=2*u-1;return(i+SLOW*u+(1-SLOW)*(.5+.5*sign(v)*pow(abs(v),5)))*FP;};const sign=v=>v<0?-1:1;
const flick=(t,i)=>{const k=noise(t*9+i*17,960+i);return k>.86?-1.2:k<.12?.2:.9+noise(t*15,970+i)*.8;};
const RIMS=[[OR+6,RE+5],[GO+6,TE+5],[OR+6,OR+4],[ST+6,BL+5],[RE+6,OR+5]];
const drawRoom=(i,X,Y,t,u)=>{const R=roomArt(i),o=R.o,cy=Y+96;bl(R.P,X,Y);
  // the line, a little further open as you go by
  const go=smooth(sg(u,.2,.8)),beat=.5+.5*sin(t*7);
  if(o.gap){const[y0,xa,xb,h,al]=o.gap,k=1+go*.75+beat*.08;const S=R.P;for(let y=-h;y<=h;y++)for(let x=xa;x<=xb;x++){const e=pow(max(0,1-pow((x-(xa+xb)/2)/((xb-xa)/2+1),2)),.5),kk=1+(k-1)*e,sy=round(y0+y/kk),c=S.d[sy*S.w+x];if(abs(y)<=h*.95)px(X+x,Y+y0+y,c);}
    lite(X+(xa+xb)/2,Y+y0,(xb-xa)*.72,26+go*18,1.3+beat*.9+go*1.4,.35,1,redder);}
  else{const[y,x,hw,h]=o.line,q=h*(.35+go*1.5)+beat*.5;lite(X+x,Y+y,hw*1.5,14+q*5,(i<2?.3:.8)+q*.45+beat*.5,.35,1,redder);lens(X+x,Y+y,hw,q,t,1);}
  // lamps breathe and gutter
  o.lamps.forEach(([x,y,r],k)=>{const f=flick(t,k+i*7);if(abs(f)>.5)lite(X+x,Y+y,r*1.5,r*1.5,f*(i===4?.8:1.5));if(f<-1)lite(X+x,Y+y,r*.8,r*.8,-2.5);});
  if(o.flames)o.flames.forEach(([x,y],k)=>{const b=floor(t*11+k*3.7)%3;rc(X+x-(b===1?1:0),Y+y-2-b,1,2,HO+6);px(X+x+(b===2?1:0),Y+y-1,HO+7);});
  if(o.ball){const[x,y,r]=o.ball;for(let k=0;k<16;k++){const a=R2(k,980)*TAU,d=sqrt(R2(k,981))*(r-1),n=floor(t*10+k*1.7);if(R2(n,k)>.55)rc(X+x+cos(a)*d,Y+y+sin(a)*d,1,1,R2(n,k)>.85?WHITE:HO+6);}const st=floor(t*5),sx=X+x-4+R1(st)*8,sy=Y+y-5+R1(st+3)*8;rc(sx-3,sy,7,1,WHITE);rc(sx,sy-3,1,7,WHITE);
    for(let k=0;k<34;k++){const a=k*2.4+t*.7,d=26+R2(k,983)*86,xx=X+x+cos(a)*d,yy=Y+y+18+sin(a)*d*.62;if(yy>Y+16&&yy<Y+168&&abs(xx-X-96)<86)each(xx-1,yy,3,2,(x,y,c)=>c!==NONE&&lum(c)<150?mp(levels(2),c):NONE);}}
  // the people: their heads go back to watch you come, and down to watch you go
  const L=u<.42?-1:u<.58?0:1;for(const h of R.heads){const hh=h.y1-h.y0;for(let y=h.y0;y<h.y1;y++){const d=(h.y1-1-y)/hh,k=L<0?-round(d*2.6)*h.f:L>0?round(d*2.4)*h.f:0;blx(R.heads.length?h.m:h.m,X+k,Y+(L>0?1:0),h.x0,h.x1,y,y+1);}}
  if(i===3)for(let k=0;k<18;k++){const y=(R2(k,985)*150-t*7*(1+R2(k,986)))%150;px(X+30+R2(k,987)*130+sin(t+k)*3,Y+20+(y+150)%150,ST+6);}
  if(i===4)for(let k=0;k<26;k++){const v=(t*(.5+R2(k,990)*.7)+R2(k,991))%1;px(X+50+R2(k,992)*92+sin(v*7+k)*5,Y+98-v*78,v<.4?HO+6:v<.7?OR+5:RE+4);}};
const near=k=>keep('near'+k,()=>{const L=mk(BW,460,PADX,0);on(L,()=>{for(let y=0;y<460;y++){const e=pow(abs(y-230)/230,3),a=5+e*34+noise(y*.06,1000+k)*13+noise(y*.31,1001+k)*4,b=5+e*34+noise(y*.055,1002+k)*13+noise(y*.29,1003+k)*4;rc(-10,y,a,1,BLACK);rc(190-b,y,b,1,BLACK);px(-10+a,y,STR[k][0]+2);px(189-b,y,STR[k][0]+3);}});return L;});
const BEAT6=t=>{const D=fallAt(t),v=(fallAt(t+.02)-fallAt(t-.02))/.04,s=(t-FT)/FD,i=cl(floor(s),0,4),u=s-i,sm=O.still?0:1;E.t=t;const dx=round(sin(s*2.2)*5*sm);
  for(let k=0;k<=5;k++){const y=k*FP-D+150-125;if(y>-320&&y<360)bl(strata(k),dx*.5,y);}
  for(let k=0;k<5;k++){const Y=round((k+.5)*FP-D+150-96);if(Y>-260&&Y<360){drawRoom(k,-HW+dx,Y,t,k===i?u:k<i?1:0);}}
  if(v>700&&sm){// the smear between rooms
    const S=FB.d,n=min(22,round((v-700)/50));for(let x=0;x<BW;x++){const w=2+floor(R1(x>>1)*n);for(let y=BH-1;y>=0;y--)if((y+(R1((x>>1)+40)*w|0))%w)S[y*BW+x]=S[min(BH-1,y+1)*BW+x];}}
  // stone age: the eye in the wall sees you. A punch in to twice the size on the way out
  if(i===4&&u>.5&&u<.78&&sm){const S=TMP.d;S.set(FB.d);const cx=90,cy=round((4.5)*FP-D+150-96)+101;for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)FB.d[y*BW+x]=S[cl(cy+PADY+((y-PADY-150)>>1),0,BH-1)*BW+cl(cx+PADX+((x-PADX-90)>>1),0,BW-1)];shake(t-FT-FD*4.5,3,8,9);}
  for(let k=0;k<5;k++){const y=(k+.5)*FP*1.6-D*1.6+150-230;if(y>-460&&y<360)bl(near(k),0,y);}
  const[A,B]=RIMS[u>.93&&i<4?i+1:u<.0&&i?i-1:i],ph=D/FP*1.5;tumble(ph,t,A,B,1,null,0,9,smooth(sg(u,.05,.3))*(1-smooth(sg(u,.74,.97))));debris(D/FP,v*sm);
  if(v>500){const k=floor(t*24);E.sx=round((R2(k,7)-.5)*3*sm);}
};
// ---------- beat 7: the black water ----------
const T7=31,T8=35,T9=37.6,T10=42.2;
// the picture of the deep, in parts: its two sides, its shaft of light, its hanging pins one by one
const ABYSS=()=>keep('abyss',()=>{const P=copy(PICK('abyss',192,256)),real=!!(O.art&&O.art.abyss),pins=[],W_=192;if(real){const seen=new Uint8Array(W_*256),ok=(x,y)=>{const l=lum(P.d[y*W_+x]);return l>34;};
    for(let y=72;y<256;y++)for(let x=33;x<153;x++){const q=y*W_+x;if(seen[q]||!ok(x,y)||(x>93&&x<98&&y<122)||(y<130&&(x<34||x>156))||(y>126&&y<166&&(x<48||x>144)))continue;const st=[[x,y]],px_=[];seen[q]=1;let edge_=0;while(st.length){const[a,b]=st.pop();px_.push([a,b]);if(a<34||a>152)edge_=1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const m=a+dx,n=b+dy;if(m<0||n<0||m>=W_||n>=256)continue;const r=n*W_+m;if(!seen[r]&&ok(m,n)&&!(m>93&&m<98&&n<122)){seen[r]=1;st.push([m,n]);}}}
      if(edge_||px_.length>560||px_.length<1)continue;const xs=px_.map(p=>p[0]),ys=px_.map(p=>p[1]),x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys);if(x1-x0>26)continue;const L=mk(x1-x0+3,y1-y0+3,(x1-x0+3)>>1,(y1-y0+3)>>1);for(const[a,b]of px_){L.d[(b-y0+1)*L.w+a-x0+1]=P.d[b*W_+a];P.d[b*W_+a]=P.d[60*W_+70];}pins.push({L,x:(x0+x1)/2,y:(y0+y1)/2,n:px_.length});}}
  const side=s=>cut(P,s<0?0:98,0,s<0?94:94,256,(c,x,y)=>lum(c)>8),l=side(-1),r=side(1),shaft_=real?cut(P,78,0,34,120,(c)=>lum(c)>14):null;if(shaft_)for(let y=0;y<120;y++)for(let x=78;x<112;x++){l.d[y*W_+x]=r.d[y*W_+x]=NONE;}
  return{l,r,shaft:shaft_,pins,dark:real?P.d[60*W_+70]:VO};});
// the thousands. Each has a place in the dark, a slow turn, and a place in the lashes
const NS=640,STAR=[];for(let i=0;i<NS;i++){const d=pow(R1(i+1200),2.6),k=i%7,row=floor(i/7),n=ceil(NS/7),up=row%2?1:-1,m=floor(row/2),N2=ceil(n/2);STAR.push({x:R1(i+1210)*216-18,y:R1(i+1220)*390-45,d,a:R1(i+1230)*TAU,w:(R1(i+1240)-.5)*.9,s:d<.3?1+round(d*4):2+round(d*7),k,up,th:(m+.5+(k%2)*.5)/N2*Pi,f:R1(i+1250)});}
const RAYS=()=>keep('rays',()=>{const A=new Uint8Array(BW*BH),D=new Uint16Array(BW*BH);for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const X=x-PADX-90+.5,Y=(y-PADY-150+.5)*1.12;A[y*BW+x]=floor((atan2(Y,X)/TAU+.5)*256)&255;D[y*BW+x]=round(hypot(X,Y));}return{A,D};});
// eye pictures: made at fifteen a second at most, and kept as colour numbers
const EYES=new Map();let ECV=null;const eyeAt=(r,open,lx,ly,spin)=>{r=round(r);open=round(open*50)/50;lx=round(lx*12)/12;ly=round(ly*12)/12;spin=round(spin*4)/4;const key=[r,open,lx,ly,spin].join();let L=EYES.get(key);if(L)return L;const w=2*r+7,h=2*ceil(r*.62)+11;L=mk(w,h,w>>1,h>>1);
  if(typeof godEye==='undefined'){on(L,()=>{lens(0,0,r,open*r*.5,0,1);disc(0,0,open*r*.27,BLACK);});}else{if(!ECV)ECV=document.createElement('canvas');ECV.width=w;ECV.height=h;const q=ECV.getContext('2d',{willReadFrequently:true});godEye(q,{x:w>>1,y:h>>1,r,open,look:[lx,ly],hurt:0,t:spin,lash:0});const D=new Uint32Array(q.getImageData(0,0,w,h).data.buffer);let lp=0,lc=NONE;for(let i=0;i<D.length;i++){const v=D[i];if(v>>>24<128)continue;if(v!==lp){lp=v;lc=col(v&255,v>>8&255,v>>16&255);}L.d[i]=lc;}}
  if(EYES.size>40)EYES.clear();EYES.set(key,L);return L;};
// the same eye drawn fast at any size, for the frames where it fills the screen: its iris is taken from godEye once and turned, its white is worked out once
const IR=()=>keep('iris'+(typeof godEye),()=>{const R0=160,L=eyeAt(R0,1,0,0,0),q=ceil(R0*.47)+1,I=mk(q*2+1,q*2+1,q,q);on(I,()=>bl(L,0,0,null,false,-q,q+1));const m=300,D=mk(m*2+1,m*2+1,m,m),ir=R0*.47,sc=['16080c','240c10','38141a','50202a'].map(hex),re=hex('8a1812');for(let y=-m;y<=m;y++)for(let x=-m;x<=m;x++){const d=hypot(x,y);let c;if(d<ir-2)continue;if(d<ir+9)c=sc[0];else c=sin(atan2(y,x)*9+sin(d*.22)*1.4)>.93&&d>ir*1.15?re:sc[d<ir*1.35?3:d<ir*1.7?2:1];D.d[(y+m)*D.w+x+m]=c;}return{I,D,R0,sc,red:['4a0c0c','8a1812','d02c1e','ff5a3a','ffb088'].map(hex)};});
const eyeFast=(X,Y,r,open,lx,ly,spin)=>{const{I,D,R0,sc,red}=IR(),k=R0/r,ir=r*.47-1,pr=r*.27,ix=lx*r*.26,iy=ly*r*.16,ed=max(1,r/38),C=cos(spin*.12),S=sin(spin*.12),t=T.d;for(let x=max(-r+1|0,-X-T.ox);x<r&&X+x+T.ox<T.w;x++){const u=x/r,l=lidH(u,r,open),o=ed*2.2+.5*(1-abs(u)),h=floor(l+o);for(let y=-h;y<=h;y++){const yy=Y+y+T.oy;if(yy<0||yy>=T.h)continue;const v=abs(y);let c;if(v>l){const e=(v-l)/ed;c=e<.9?red[open<.03?3:4-min(2,floor(abs(u)*3))]:e<1.7?red[2]:red[0];if(abs(u)>.94)c=red[1];}
  else{const dx=x-ix,dy=y-iy,d=dx*dx+dy*dy,sh=v>l*.8&&y<0;if(d<ir*ir){let a=dx,b=dy;if(d>pr*pr){a=dx*C-dy*S;b=dx*S+dy*C;}c=I.d[(round(b*k)+I.oy)*I.w+round(a*k)+I.ox];if(sh&&d>pr*pr&&c!==NONE)c=mp(levels(-1),c);if(c===NONE)c=sc[0];}else{const q=D.d[(round(dy*k)+D.oy)*D.w+round(dx*k)+D.ox];c=sh?sc[0]:q===undefined||q===NONE?sc[1]:q;}}
  t[yy*T.w+X+x+T.ox]=c;}}};
const lidH=(u,r,open)=>open*r*.58*pow(max(0,1-u*u),.72);
const BUB=(q,n,x0,w,v,seed)=>{for(let i=0;i<n;i++){const p=q-R2(i,seed)*.5,s=R2(i,seed+1),y=330-p*(v*(.6+s))-R2(i,seed+4)*120,x=x0+(R2(i,seed+2)-.5)*w*(1+p*.4)+sin(p*6+i)*3;if(p<0||y<-50)continue;const r=s*4.5;if(r<1.2)px(x,y,WT+6);else{oval(x,y,r,r,WT+5);px(x-r*.4,y-r*.5,WT+7);if(r>3)px(x-r*.4+1,y-r*.5,WHITE);}}};
const water=(sy,q)=>{// everything under the surface, then the surface: a bright broken edge and long flat glints under it
  for(let y=max(-55,sy);y<355;y++){const d=y-sy,l=d<6?3:d<18?2:d<46?1:0;rc(-10,y,BW,1,d<46&&((y*7)%5===0)?WT+max(0,l-1):WT+l);if(d<60)for(let k=0;k<3;k++){const x=((R2(y,k)*260+q*(14+d)*(k%2?1:-1))%260+260)%260-40,w=(6+R2(y,k+3)*22)*(1-d/70);if(R2(y,k+6)<.55-d*.006)rc(x,y,w,1,WT+min(7,5-floor(d/18)+(k===0?1:0)));}}};
const wave=(x,q)=>{const d=abs(x-90),f=q*150;return -7*exp(-pow((d-f)/12,2))*exp(-q*1.1)+4*exp(-pow((d-f*.7)/12,2))*exp(-q*1.2);};
const HIT=.46;
const BEAT7A=t=>{const q=t-T7,w=q-HIT,sink=w>.62?ei(sg(w,.62,1.05))*330:0,sy=q<HIT?round(lerp(520,176,q/HIT)):round(176+8*sin(w*3)*exp(-w*2)-sink);
  // the red of the last room, small and high above
  const up=lerp(-50,-190,q/HIT);if(q<HIT+.7){lite(90,up,1,1,0);for(let j=0;j<70;j++){const k=(1-j/70)*34;rc(90-k,up+j,k*2,1,j<16?RE+3:j<36?RE+2:RE+1);}}
  if(q<HIT)for(let i=0;i<34;i++){const x=R1(i+1300)*200-10,y=((R1(i+1310)*500-q*1500)%500+500)%500-80;rc(x,y,1,26+R1(i)*30,i%4?VO+3:CR+4);}
  if(sy<356)water(sy,q);
  if(q<HIT){tumble(9+q*2,t,CR+7,RE+5,1-.35*q,levels(-2));return;}
  if(sy<330){BUB(w,80,90,90,330,1330);const o=T.oy;T.oy+=round(60+130*eo(sg(w,0,.7))-sink*.6);tumble(9.9+w*.35,t,WT+7,null,.5+w*.25,into(WT,1,6));T.oy=o;}
  // the crown: sheets of water thrown up in a ring, near side over far
  const col_=(a,near)=>{const s=sin(a),c=cos(a),h0=(70+R1(floor(a*9)+1320)*78)*(near?1:.8),tt=w/.98,h=h0*4*tt*(1-tt)*1.25,x=90+c*(26+w*74),y=sy+wave(x,w)+s*(6+w*13);if(h<2)return;const lean=c*h*.34;for(let j=0;j<h;j++){const u=j/h,wd=(1-u)*(near?13:10)*(1+.3*sin(u*9+a*7))+1.4;const X=x+lean*u*u,l=near?(u>.8?7:6):(u>.7?5:4);rc(X-wd/2,y-j,wd,1,WT+l-1);rc(X-wd/2,y-j,max(1,wd*.28),1,u>.62?WHITE:WT+min(7,l+1));}
    for(let k=0;k<3;k++){const v=h0*(1.1+k*.22),yy=y-v*4*tt*(1-tt*.92),xx=x+c*(h*.34+w*(30+k*26));if(tt>.1&&yy<sy)rc(xx,yy,k===0?3:2,k===0?3:2,k%2?WT+7:WHITE);}};
  for(let k=0;k<27;k++)if(sin(k/27*TAU)<0)col_(k/27*TAU,0);
  if(w<.5)for(let j=0;j<90*sin(sg(w,.12,.62)*Pi);j++)rc(90-(6-j*.05),sy-j,12-j*.1,1,j%7<2?WT+7:WT+6);   // the jet that jumps up in the middle
  for(let x=-10;x<190;x++){const y=round(sy+wave(x,w));rc(x,y,1,2,abs(wave(x,w))>2?WHITE:WT+6);rc(x,y+2,1,1,WT+4);if(y>sy)rc(x,sy-1,1,y-sy,BLACK);else rc(x,y+3,1,max(0,sy-y),WT+3);}
  for(let k=0;k<27;k++)if(sin(k/27*TAU)>=0)col_(k/27*TAU,1);
  if(w<.09)E.flash=O.still?0:.5;shake(w,8,5,14);
  E.sy=(E.sy||0);};
// 32.6 to 35: under. No sound. The dark is full of pins
const deep=(q,o={})=>{const A=ABYSS(),out=o.out||0,rise=round(-q*7),Y=22+rise,X=-6;all(A.dark);
  if(A.shaft){const f=.5+.5*sin(q*1.3);bl(A.shaft,X,Y-8,out>.2?levels(-round(out*6)):f>.7?levels(1):null);for(let y=-55;y<Y-8;y++)rc(X+95,y,2,1,out>.3?A.dark:HO+7);}
  const par=round(q*2.2+out*110);bl(A.l,X-par,Y);bl(A.r,X+par,Y);
  // the sides go on above and below the picture
  for(const[L,s]of [[A.l,-1],[A.r,1]]){bl(L,X+s*(par+10),Y+256,levels(-1),false,0,90);bl(L,X+s*(par+14),Y-256,levels(-2),false,150,256);}};
const seen=(q)=>{// your rack, sinking with you, lit from above
  tumble(10.6+q*.16,q,CR+7,null,1.05,levels(-2),0,4,.55);};
const BEAT7B=t=>{const q=t-32.6;deep(q);
  for(const s of STAR){if(s.d>.8&&s.f<.3)continue;const z=.2+s.d,x=s.x+sin(q*.3+s.a)*4*z,y=s.y-q*10*z,a=s.a+s.w*q*1.2,tw=s.f>.86&&sin(q*5+s.f*90)>.4;bl(tiny(s.s,a,s.d<.05?VO+4:s.d<.16?ST+4:s.d<.4?CS+4:s.d<.7?CS+5:tw?WHITE:CR+5,s.d>.3?RE+3:undefined),x,y);}
  ABYSS().pins.forEach((p,i)=>bl(p.L,p.x-6+sin(q*.7+i*1.9)*(1+p.n*.006),p.y+22-q*(7+min(9,p.n*.03))+sin(q*.9+i)*1.6));
  // the ones that were yours, further off, still in their colours
  for(let i=0;i<5;i++){const x=[38,146,64,128,96][i]+sin(q*.5+i)*4,y=[96,120,206,238,60][i]-q*8,p=pin3(lostK(i),.5+i*1.7+q*.28*(i%2?1:-1),sin(q*.4+i)*.7,q*.4+i,.62+.1*(i%3));blrim(p,x,y,levels(-2),-1,CR+6,-1);}
  seen(q);
  // one of yours, close enough to touch, turns over as it goes by
  const u=sg(q,.35,2.4);if(u>0&&u<1){const x=lerp(214,36,u),y=lerp(250,84,u)+sin(u*5)*8;blrim(pin3(lostK(0),-.9+u*1.5,.9-u*1.4,u*4,2.6),x,y,levels(-1),-1,CR+7,-1);}
  BUB(q+.35,34,90,120,110,1340);if(q<.35)E.fade=0;};
// ---------- beat 8: the stars are lashes ----------
const LASHN=13;
const starTo=(s,r,open,grow)=>{const R=r*(1.02+.2*s.k)+14+s.k*4,th=s.th,x=90-cos(th)*R*1.02,y=150-s.up*(sin(th)*(r*.5+s.k*23)+lidH(cos(th)*.9,r,open)*.6+10),a=atan2(x-90,-(y-150)*1.35);return[x,y,a+(s.up>0?0:0)];};
const lashes=(r,open,g,t,drain,blow=0)=>{for(const up of [1,-1]){const n=up<0?LASHN-1:LASHN;for(let i=0;i<n;i++){const u=-.84+1.68*(up<0?(i+.5)/(LASHN-1):i/(n-1)),l=lidH(u,r,open)+1,a=(u*1.05+sin(t*1.3+i*.9)*.05+blow*sin(t*31+i)*.12)*1,s=(up>0?.74+.36*(1-u*u):.5+.16*(1-u*u))*g*(r/100),h=21*s,x=90+u*r+sin(a)*h,y=150-up*(l+cos(a)*h),k=i%3===1?lostK(i):rackK(i*3+1),d=drain*1.9-abs(u)*.9;if(s<.12)continue;
  const L=pin3(k,up>0?a:Pi-a,blow*.5,0,round(s*10)/10),m=d>.9?into(VO,1,5):d>.6?levels(-6):d>.3?levels(-3):null;blrim(L,x,y,m,0,d>.9?RE+(up>0?4:3):RE+5,up>0?1:-1);}}};
const BEAT8=t=>{const q=t-T8,q0=q+2.4,line=eio(sg(q,.55,1.05)),turn_=q=>eio(sg(q,.18,.6)),go=sg(q,1.0,2.1);deep(min(q0,2.4+.1)+0,{out:ei(sg(q,.9,2.1))});
  const r=100;
  for(const s of STAR){const z=.2+s.d,x0=s.x+sin(2.4*.3+s.a)*4*z,y0=s.y-24*z,a0=s.a+s.w*2.88,del=abs(x0-90)*.0016,tu=turn_(q-del),[x1,y1,a1]=starTo(s,r,0),aT=atan2(x0-90,-(y0-150)*1.2);let da=((aT-a0)%TAU+TAU*1.5)%TAU-Pi;const g=back(sg(go,s.k*.05+s.f*.2,.6+s.k*.05+s.f*.2),.7),x=lerp(x0,x1,g),y=lerp(y0,y1,g),a=g>0?aT+((((a1-aT)%TAU)+TAU*1.5)%TAU-Pi)*min(1,g):a0+da*tu,sz=round(lerp(s.s,6+s.k*1.6,min(1,g)));
    const red=line>0&&abs(x-90)<line*110;bl(tiny(sz,a,g>.5?(s.k<2?CR+5:s.k<4?CS+5:VO+5):s.d<.05?VO+4:s.d<.16?ST+4:s.d<.4?CS+4:s.d<.7?CS+5:CR+5,g>.3?RE+3:s.d>.3?RE+3:undefined),x,y);if(red&&s.d>.5&&g<.5)px(x,y+(y<150?2:-2),RE+6);}
  const pg=ei(sg(q,.9,1.6));if(pg<1)ABYSS().pins.forEach((p,i)=>{const x=p.x-6,y=p.y+22-2.4*(7+min(9,p.n*.03)),d=hypot(x-90,y-150)||1;bl(p.L,x+(x-90)/d*pg*190,y+(y-150)/d*pg*190);});
  if(go>0)lashes(r,0,back(sg(go,.35,.95),1.1),t,sg(q,1.9,2.5));
  if(line>0){const w=line*112,b=1+.6*sin(q*9);rc(90-w,150,w*2,1,HO+6);rc(90-w,149,w*2,1,RE+5);rc(90-w,151,w*2,1,RE+4);for(const s of [-1,1])if(line<1){rc(90+s*w-3,147,7,7,HO+5);rc(90+s*w-1,145,3,11,WHITE);rc(90+s*w-6,149,13,3,WHITE);}lite(90,150,w*1.2+6,20+b*6,1.5+b,.4,1,redder);}};
// ---------- beat 9: it opens ----------
const OPEN=38.62;
const rays=(spin,amt,r,wv,t)=>{const{A,D}=RAYS(),S=FB.d,n=S.length,sp=floor(spin*256)&255,c=[VO,VO+1,RE+0,RE+1,RE+2,RE+3];for(let i=0;i<n;i++){const d=D[i];if(d<r*.42){S[i]=BLACK;continue;}const a=A[i]+sp&255,b=a>>3,f=a&7;let l=(b&1?2:1)+(b%5===0?1:0);if(f===0)l=0;const w=d-wv;if(w>-26&&w<8)l+=w>0?1:3-((-w)>>3);l=floor((l-(d>230?1:0))*amt+.5);if(((d+(b*37))%61)<2&&l>1)l--;S[i]=c[l<0?0:l>5?5:l];}};
const BEAT9=t=>{const q=t-T9,w=t-OPEN,peek=.07*smooth(sg(q,.1,.4))*(1-sg(q,.72,.8));let r=100,open=peek,lx=0,ly=0,spin=0;
  if(w<0){lx=q<.38?-1.4:q<.42?0:q<.62?1.2:.2;lx=q<.2?-1.2:lerp(-1.2,1.3,eio(sg(q,.24,.58)));all(VO);r=100+round(4*sg(q,.78,1.0)*-1);
    for(const s of STAR){const[x,y,a]=starTo(s,r,0);const j=q>.8?(R2(floor(t*24),floor(s.f*999))-.5)*2.4:0;bl(tiny(round(6+s.k*1.6),a+sin(t*2+s.k)*.03,s.k<2?CR+5:s.k<4?CS+5:VO+5,RE+3),x+j,y);}
    if(open>.01)lite(90,150,130,54,3.4*open/.07,.4,1,redder);else lite(90,150,120,22,2,.4,1,redder);eyeFast(90,150,r,open,lx,0,0);lashes(r,open,1,t,1);if(q>.8&&q<1.02){for(let i=0;i<3;i++)rc(-10,149+i,BW,1,[RE+5,HO+7,RE+4][i]);}return;}
  // all at once
  open=min(1.0,ring(cl(w/.62),1.15,4.2)*.92)*(1-0);const bl_=w>2.55&&w<2.75?abs((w-2.65)/.1):1;open*=bl_<1?max(.04,bl_):1;r=lerp(100,152,back(cl(w/.4),1.6))+8*sg(w,1.7,2.4);spin=w*1.2+7*eo(cl(w/1.6))*3;
  const G=[[0,0,0],[.42,0,0],[.62,-.8,-.5],[.98,-.8,-.5],[1.12,.9,.1],[1.45,.9,.1],[1.6,.1,.85],[1.86,.1,.85],[2.02,0,0],[9,0,0]];for(let i=0;i<G.length-1;i++)if(w>=G[i][0]&&w<G[i+1][0]){const u=eo((w-G[i][0])/(G[i+1][0]-G[i][0]));lx=lerp(G[i][1],G[i+1][1],u);ly=lerp(G[i][2],G[i+1][2],u);}
  rays(w*.05+.12*eo(cl(w)),1.45-.6*sg(w,.4,2),r,w*330,t);
  for(const s of STAR){const[x,y,a]=starTo(s,r,open),d=hypot(x-90,y-150),b=w*w*420*(.5+s.f)*(s.k>2||s.f>.45?1:.0)+(1-exp(-w*4))*14;bl(tiny(round((6+s.k*1.6)*(1+min(1.2,w*.8))),a+(s.k>2?w*(s.f-.5)*9:sin(t*1.7+s.k)*.05),s.k<2?CR+6:s.k<4?CS+6:VO+6,RE+4),x+(x-90)/d*b,y+(y-150)/d*b);}
  eyeFast(90+round(w<.5?(R2(floor(t*24),3)-.5)*6*(1-w*2):0),150,r,open,lx,ly,spin);
  // wet light running round the rim, and the lid's own weight
  lashes(r,open,1.02+.1*sin(t*2),t,1,exp(-w*2.4));
  if(w<.75)for(const k of [0,.09,.18]){const R=(w-k)*430;if(R>10&&R<330)for(let e=0;e<(k?2:4);e++)oval(90,150,R-e,(R-e)*.82,k?RE+5:[WHITE,HO+7,HO+6,HO+5][e],ceil(R*7));}
  for(let i=0;i<26;i++){const v=w*(.8+R1(i+1400)),a=R1(i+1410)*TAU,d=20+v*(150+R1(i+1420)*160);if(w<1.2)pin3dust(i,a,d,v);}
  if(!O.still){if(w<.05)E.flash=.85;else if(w<.1)E.flash=.35;}shake(w,13,2.6,33);if(w>.5&&w<2.4){const k=floor(t*24);E.sx=(E.sx||0)+round((R2(k,5)-.5)*2.2);E.sy=(E.sy||0)+round((R2(k,6)-.5)*2.2);}
  // and then it comes for you: the ball in the middle of it fills everything
  const f=sg(t,41.35,T10);if(f>0){const R=lerp(r*.27,250,ei(f)),B=R;disc(90,150,R+3,WO+0);disc(90,150,R,hexc('08040c'));disc(90,150,R*.93,hexc('180c24'));disc(90,150,R*.72,hexc('2c1a44'));each(90-R,150-R,R*1.2,R*1.1,(x,y)=>{const a=(x-90)/R,b=(y-150)/R;if(a*a+b*b>.86)return NONE;const h=hypot(a+.38,b+.42);return h<.2?hexc('8a6cb8'):h<.52?hexc('4a2f70'):NONE;});for(const[hx,hy]of [[-.22,-.26],[.2,-.3],[.03,.14]]){disc(90+hx*R,150+hy*R+R*.03,R*.165,hexc('4a2f70'));disc(90+hx*R,150+hy*R,R*.145,BLACK);}if(f>.45)dim(-10,-55,BW,BH,round((f-.45)*14.5));}};
const pin3dust=(i,a,d,v)=>{const x=90+cos(a)*d,y=150+sin(a)*d*.85;if(i%4===0)blrim(pin3(rackK(i),a+v*8,sin(v*5+i),v*3,.6+v*.5),x,y,levels(-2),0,RE+6,1);else splinter(x,y,a+v*9,3+R1(i)*6,1.8,WO+3);};
// ---------- beat 10: one lane in the dark, and your rack comes down on it ----------
const QV={x:90,y:128},LW=.155;   // its vanishing point, and half its width for each row below that
const plank=(i,j)=>keep('plank'+i+'/'+j,()=>null);
const LANEB=10,LANES=7,SLATE=['141e24','22323a','33434a','465a60','596f72','6f8580','8fa8a2','c4dcd0'];   // the arena's own lane, the colour of drowned wood
const BEAT10=t=>{const q=t-T10,all_=1.15;all(BLACK);
  // far dust, falling
  for(let i=0;i<70;i++){const y=((R1(i+1500)*400+q*(5+R1(i+1510)*10))%400)-50;px(R1(i+1520)*200-10,y,i%6?VO+3:VO+5);}
  for(const s of STAR){if(s.f>.34)continue;const k=.3+s.d,x=s.x+sin(q*.3+s.a)*3,y=((s.y+45-q*7*k)%390+390)%390-45;bl(tiny(2+round(s.d*7),s.a+s.w*q,s.d<.1?VO+3:s.d<.4?VO+4:CS+3),x,y);}
  const LT=i=>1.35+[0,.2,.4,.6,.76,.9,1.02,1.13,1.23,1.44][i];
  // it watches: nearly shut, over the end of the lane, following each pin down
  let last=-1;for(let i=0;i<10;i++)if(q>LT(i)-.12)last=i;const op=.0+.34*eo(sg(q,.5,1.1))-.0-(.34-.0)*eio(sg(q,2.95,3.25)),slot=PL(max(0,last)),lx=last<0?0:cl((slot[0]-90)/70,-1,1),ey=66-round(sin(q*1.1)*2),er=74;
  if(q>.3){const e=eyeAt(er,max(0,op),lx,op>0?.8:0,floor(q*2)*.25);for(let k=0;k<1;k++){}const S=LASHN;if(q>.45)for(let i=0;i<S;i++){const u=-.84+1.68*i/(S-1),l=lidH(u,er,max(0,op)),a=u*1.05+sin(t*1.3+i*.9)*.05,s=(.5+.26*(1-u*u))*eo(sg(q,.45,.85));if(s>.1)blrim(pin3(rackK(i*3+1),a,0,0,round(s*10)/10),90+u*er+sin(a)*21*s,ey-l-1-cos(a)*21*s,into(VO,0,3),0,RE+3,1);}bl(e,90,ey);if(q<.45){for(let x=0;x<80*(q-.3)/.15;x++){px(90+x,ey,HO+6);px(90-x,ey,HO+6);}}}
  // boards come out of the dark, near ones first, and lock
  const bound=(s,b)=>[90+(b/LANEB*2-1)*LW*s*3.0,QV.y+s];for(let j=0;j<LANES;j++)for(let i=0;i<LANEB;i++){const s1=228*pow(.655,j),s0=228*pow(.655,j+1),tt=.12+j*.1+R2(i,j+1600)*.22,u=sg(q,tt,tt+.34);if(u<=0)continue;const k=back(u,1.2),a=R2(i,j+1610)*TAU,D=(1-k)*(210+R2(i,j+1620)*120),ox=cos(a)*D,oy=abs(sin(a))*D*(j%2?1:.6)+ (1-k)*40,rot=(1-k)*(R2(i,j+1630)-.5)*7;const[ax,ay]=bound(s1,i),[bx]=bound(s1,i+1),[cx_,cy]=bound(s0,i+1),[dx]=bound(s0,i),mx=(ax+bx+cx_+dx)/4,my=(ay+cy)/2,C=cos(rot),S=sin(rot),P=[[ax,ay],[bx,ay],[cx_,cy],[dx,cy]].map(([x,y])=>[mx+(x-mx)*C-(y-my)*S+ox,my+(x-mx)*S+(y-my)*C+oy]);
      const v=R1(i+1640),base=u<1?5:j<2?5:j<4?4:j<6?3:2,ll=cl(base-1+(v>.72?1:v<.3?-1:0)+(R2(i,j+1650)>.85?-1:0),0,7),l=hexc(SLATE[ll]);poly(P,l);if(u>=1){for(let n=0;n<2;n++){const f=.25+R3(i,j,n)*.6;ln(lerp(ax,bx,f),ay-1,lerp(dx,cx_,f),cy+1,hexc(SLATE[max(0,ll-1)]));}ln(ax,ay,dx,cy,hexc(SLATE[max(0,base-4)]));if(q-tt-.34<.07)poly(P,hexc(SLATE[7]));}else ln(P[0][0],P[0][1],P[1][0],P[1][1],hexc(SLATE[7]));}
  // sides and gutters, once it has locked; and the red line along it
  if(q>1.05){const g=sg(q,1.05,1.25);for(const s of [-1,1]){for(let y=0;y<226*g;y++){const s_=8+y,x=90+s*LW*s_*3;rc(s>0?x:x-max(1,s_*.045),QV.y+s_,max(1,s_*.045),1,hexc(SLATE[y>120?6:4]));rc(s>0?x+s_*.045:x-s_*.045-s_*.03,QV.y+s_,max(1,s_*.03),1,hexc(SLATE[0]));}}
    rc(90-LW*3*140,QV.y+140,LW*6*140,3,RE+4);rc(90-LW*3*140,QV.y+140,LW*6*140,1,RE+6);}
  // the rack
  const ds=[];for(let i=0;i<10;i++){const w=q-LT(i),[x,y,s]=PL(i);ds.push([y,()=>{if(w<-.16)return;const L=pin3(rackK(i),w<0?w*2.4*(i%2?1:-1):sin(w*30)*.12*exp(-w*8)*(i%2?1:-1),w<0?-.25:0,w<0?w*20:0,s),H=pinArt(rackK(i)),hh=(H.bot-H.top+1)/2*s;let yy=y-hh;if(w<0){const u=1+w/.16;yy-=lerp(260,0,u*u);for(let n=1;n<4;n++)bl(L,x,yy-n*24,into(RE,0,3-n+1));}else yy-=abs(sin(w*20))*7*exp(-w*13);ell(x,y,9*s,2.4*s,hexc(SLATE[0]));blrim(L,x,yy,null,0,RE+(w>0&&w<.1?7:5),-1);
      if(w>0&&w<.36){const r=(8+w*110)*s;for(let n=0;n<26;n++){const a=n/26*TAU;rc(x+cos(a)*r,y+sin(a)*r*.27-abs(sin(n*2.1))*w*30*(1-w*2.6),2,1,w<.14?WHITE:hexc(SLATE[6]));}for(let n=0;n<5;n++)splinter(x+(R2(n,i)-.5)*150*w,y-abs(R2(n,i+9))*150*w+w*w*400,n+w*20,3,1.2,hexc(SLATE[5]));}}]);}
  ds.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());for(let i=0;i<10;i++){const w=q-LT(i);if(w>0&&w<.3)shake(w,i===9?8:3.2,i===9?6:10,i+70);}
  if(q>LT(9)&&q<LT(9)+.05&&!O.still)E.flash=.3;
  // its name. The light goes out of everything else
  const n=q-3.3;if(n>0){const k=n<.1?2:n<.2?3:4,L=FB.d,m=into(VO,0,4),e=levels(-k);for(let y=max(0,PADY+86);y<BH;y++)for(let x=0;x<BW;x++){const p=y*BW+x;L[p]=mp(e,L[p]);}title(n);}
  // and down into the lane you will bowl on
  const d=sg(q,5.05,5.6);if(q>=5.05)finale(q-5.05);};
const PL=i=>{const R=[[0,-1.5],[0,.5],[0,-.5],[0,1.5],[1,0],[1,-1],[1,1],[2,-.5],[2,.5],[3,0]],[r,c]=R[i],s=[38,52,72,100][r];return[90+c*s*.285,QV.y+s,[.5,.7,.95,1.3][r]];};
const title=(n)=>{const put=(s,sz,y,d)=>{const w=n-d;if(w<0)return;const L=word(s,sz),u=back(sg(w,0,.2),1.4),X=90,Y=y-round((1-u)*30);for(const[a,b,c]of [[0,3,RE+1],[0,2,RE+2],[-1,0,BLACK],[1,0,BLACK],[0,-1,BLACK],[0,1,BLACK]])bl(L,X+a,Y+b,flat(c));bl(L,X,Y,flat(w<.08?WHITE:CR+6));const g=((w-.3)*190)|0;if(w>.3&&w<1.6)each(X-L.ox,Y-L.oy,L.w,L.h,(x,y,c)=>{const i=x-X+L.ox,j=y-Y+L.oy;return L.d[j*L.w+i]!==NONE&&abs(i+j*.6-g)<5?WHITE:NONE;});};put('The ancient',26,138,0);put('god',62,190,.38);shake(n,4,8,90);shake(n-.38,7,7,91);};
const LINE0=320;   // where the red line stands as that game opens; o.S replaces any of these
// the game's own picture of the lane, as GODSC draws it, or a plain one if it isn't there
const lastPic=()=>keep('last'+(typeof GODSC!=='undefined'?1:0),()=>{const c=document.createElement('canvas');c.width=180;c.height=300;const q=c.getContext('2d',{willReadFrequently:true}),proj=(x,y)=>({X:90+(x-180)*212.5/(851-y),Y:-47+96140/(851-y),k:212.5/(851-y)}),cm={id:'lane',proj};
  if(typeof GODSC!=='undefined'&&GODSC.back)try{GODSC.back(q,cm,Object.assign({act:1,at:0,t:0,open:.12,look:[0,.2],eye:null,hurt:0,line:{y:LINE0,flash:0},strip:null,bowl:null,charge:0,power:0,hp:1,dead:0,still:!!O.still,lost:(O.lost||[]).length},O.S||{}));const L=fromCv(c,1);return{L,img:c};}catch(e){}
  const L=mk(180,300);on(L,()=>{all(BLACK);for(let y=68;y<300;y++){const d=(96140/(y+47)),hw=106*212.5/d;for(let x=0;x<180;x++){const X=(x+.5-90)*d/212.5;if(abs(X)<106){const i=floor((X+106)/15.2);px(x,y,hexc(SLATE[cl((R1(i+1700)>.5?5:4)-(d>780?2:d>700?1:0)-((X+106)/15.2-i<.06?2:0),0,7)]));}else if(abs(X)<112)px(x,y,hexc(SLATE[1]));}}const ly=round(-47+96140/(851-390));rc(90-106*212.5/461,ly,212*212.5/461,2,RE+4);lens(90,36,62,0,0,0);});return{L,img:null};});
const finale=w=>{// a whip down: everything smears, and the lane is there
  const u=sg(w,0,.42),P=lastPic(),S=FB.d;const run=ei(min(1,u*1.0));if(u<.5){const n=2+floor(u*60);for(let x=0;x<BW;x++){const o=floor(R1(x>>1)*n);for(let y=0;y<BH;y++){const s=y+floor(run*900)+o;S[y*BW+x]=s<BH?S[min(BH-1,s-s%max(1,floor(n/3)))*BW+x]:BLACK;}}return;}
  const v=(u-.5)*2,off=w<.42?round((1-v)*(1-v)*340):round(-10*sin(min(1,(w-.42)/.34)*Pi)*exp(-(w-.42)*3));all(BLACK);bl(P.L,0,off);if(w<.42){const n=round((1-v)*26)+1;for(let x=0;x<BW;x++){const o=floor(R1(x>>1)*n);for(let y=0;y<BH;y++)S[y*BW+x]=S[min(BH-1,(y-(y+o)%n)<0?0:y-(y+o)%n)*BW+x];}}
  // a taller phone sees a little past the picture: the dark goes on above it, the boards run on below
  for(let y=-55;y<0;y++)for(let x=-10;x<190;x++){const c=P.L.d[min(299,-y-1)*180+cl(x,0,179)];if(at(x,y+max(0,off))===NONE||y+off<0)px(x,y+off,c===NONE?BLACK:mp(levels(-1-floor(-y/9)),c));}
  for(let y=300;y<355;y++)for(let x=0;x<180;x++){const k=347/(y+47);px(x,y,P.L.d[299*180+cl(round(90+(x-90)*k),0,179)]);}};
// ---------- the reel ----------
const REEL=[[0,BEAT1],[6.9,BEAT2],[8.4,BEAT3],[11,BEAT3B],[13.2,BEAT4],[15.8,BEAT4B],[17.4,BEAT4C],[18.4,BEAT4D],[20.5,BEAT5],[FT,BEAT6],[T7,BEAT7A],[T7+1.6,BEAT7B],[T8,BEAT8],[T9,BEAT9],[T10,BEAT10]];
// the sounds, by the names GODSND knows
const CUE=[[5.28,'flicker'],[5.74,'flicker'],...LAND.map((a,i)=>[8.4+a,'reverse',{n:i}]),[11.15,'seam'],[13.25,'tilt'],[17.82,'notebook'],[20.86,'split'],[21.5,'fall'],...[0,1,2,3,4].map(i=>[FT+FD*i+.28,'strata',{i}]),[T7+HIT-.02,'plunge'],[32.7,'drift'],[37.1,'hush'],[OPEN,'open'],[OPEN+1.8,'roar'],...[1.35,1.55,1.75,1.95,2.11,2.25,2.37,2.48,2.58,2.79].map((a,i)=>[T10+a,'land',{n:i,last:i===9}]),[T10+3.3,'title']].sort((a,b)=>a[0]-b[0]);
// the calm version: one picture for each moment, held, with slow fades between
const HOLD=[[1.95,null],[4.5,null],[8.3,'flicker'],[10.9,'reverse'],[12.75,'seam'],[15.3,'tilt'],[17.6,null],[20.35,'notebook'],[21.9,'split'],[FT+FD*.5,'fall'],[FT+FD*1.5,null],[FT+FD*2.5,null],[FT+FD*3.5,null],[FT+FD*4.45,null],[34.2,'drift'],[37.05,'hush'],[40.95,'open'],[T10+4.6,'title'],[LEN,null]],HL_=LEN/HOLD.length;
const paint=t=>{T=FB;FB.ox=PADX;FB.oy=PADY;E={};all(BLACK);let i=REEL.length-1;while(i&&t<REEL[i][0])i--;REEL[i][1](t);T=FB;};
const draw=(c,t,o)=>{if(o)O=o;t=cl(t,0,LEN);const H=c.canvas.height;if(O.still){const i=min(HOLD.length-1,floor(t/HL_)),u=(t-i*HL_)/HL_,d=.22;paint(HOLD[i][0]);E.tilt=(E.tilt||0);E.sx=E.sy=0;E.flash=0;E.fade=i===HOLD.length-1&&u>d?0:max(i?1-u/d:0,(u-1+d)/d,0);E.fade=min(1,E.fade);}else paint(t);show(c,H);};
// what each shot needs, painted ahead of time, a little at a time
const JOBS=[()=>HALL(),()=>{const H=HALL();big('hl',H.L);},()=>{const H=HALL();big('hc',H.crowd);big('ht',H.trim);big('hu',H.cup);},()=>{for(const s of [30,60])for(const d of '178')word(d,s);},()=>deck(),()=>macro(),()=>{for(const m of [0,1,2])big('mech'+m,MECH[m]());},()=>{for(let i=0;i<6;i++)pageArt(i);},...[0,1,2,3,4,5].map(i=>()=>strata(i)),...[0,1,2,3,4].map(i=>()=>roomArt(i)),...[0,1,2,3,4].map(i=>()=>near(i)),()=>ABYSS(),()=>RAYS(),()=>IR(),()=>lastPic(),()=>{pinArt('plain');for(let i=0;i<10;i++){pinArt2(rackK(i));pinArt2(lostK(i));}},()=>turned('cupc'+(HALL().real?1:0),cupCrop(),0,72,HALL().real?2:1.1),()=>turned('pad',pad(),0,48,2),()=>paint(20.1)];
// warm(o) paints the next one and says whether all are done: call it in quiet moments before the film (o as for start) and the film opens without a wait
let SIG='',LEFT=[],RUN=null;const ready=o=>{O=o||{};const g=Object.keys(O.art||{}).filter(k=>{const i=O.art[k];return i&&(i.complete===undefined||i.complete&&i.naturalWidth);}).sort().join()+'|'+(O.rack||[]).join()+'|'+(O.lost||[]).slice(0,10).join()+'|'+(typeof GODSC)+(O.still?1:0);if(g===SIG)return;SIG=g;for(const k in KEEP)delete KEEP[k];for(const k in PINK)delete PINK[k];PINS.clear();TURN.clear();TINY.clear();LEFT=JOBS.slice();};
const job=()=>{const f=LEFT.shift();if(f)try{f();}catch(e){}return!LEFT.length;},warm=o=>{if(RUN)return true;ready(o);return job();};
const start=o=>{stop();ready(o);
  const host=O.host||document.body,box=document.createElement('div'),cv=document.createElement('canvas'),skip=document.createElement('button');
  box.style.cssText='position:fixed;inset:0;z-index:9999;background:#020103;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none';cv.width=W;cv.height=300;cv.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);image-rendering:pixelated';
  skip.type='button';skip.textContent='Skip';skip.style.cssText="position:absolute;right:max(6px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));min-width:64px;min-height:44px;padding:0 12px;border:0;background:transparent;color:#b08f68;font:400 15px/44px 'Fugaz One','Jost',sans-serif;text-shadow:0 1px 0 #020103,0 0 3px #020103;opacity:0;pointer-events:none;transition:opacity .4s";
  box.append(cv,skip);host.appendChild(box);const c=cv.getContext('2d');
  // whole screen: 180 across, as tall as the phone asks for from 300 to 390; on anything wider the picture keeps its shape in the middle
  const fit=()=>{const w=box.clientWidth||innerWidth,h=box.clientHeight||innerHeight,H=cl(round(W*h/w),300,390);if(cv.height!==H)cv.height=H;const k=min(w/W,h/H),K=h/w>300/W?w/W:k;cv.style.width=W*K+'px';cv.style.height=H*K+'px';};fit();
  // o.rect: where the game's own 180x300 picture is on the page; the film's last picture then settles exactly onto it
  const dock=t=>{const r=typeof O.rect==='function'?O.rect():O.rect;if(!r||!r.width||t<LEN-.4)return;const u=smooth(cl((t-LEN+.4)/.36)),W0=parseFloat(cv.style.width),H0=parseFloat(cv.style.height),k0=W0/W,k=lerp(k0,r.width/W,u),x=lerp((box.clientWidth||innerWidth)/2,r.left+r.width/2,u),y=lerp((box.clientHeight||innerHeight)/2,r.top+150*r.width/W,u);cv.style.transform='translate(-50%,-50%) translate('+(x-(box.clientWidth||innerWidth)/2)+'px,'+(y-(box.clientHeight||innerHeight)/2)+'px) scale('+k/k0+')';};
  const R=RUN={box,raf:0,t:0,last:0,cue:0,over:false,fit};addEventListener('resize',fit);
  const end=()=>{if(R.over)return;R.over=true;cancelAnimationFrame(R.raf);const d=O.done;if(d)d();};
  skip.addEventListener('click',e=>{e.stopPropagation();end();});setTimeout(()=>{if(!R.over){skip.style.opacity='1';skip.style.pointerEvents='auto';}},O.still?0:1000);/* less motion asked for: Skip is there at once */
  const say=(n,a)=>{try{if(O.snd)O.snd(n,a);}catch(e){}},cues=O.still?HOLD.map((h,i)=>[i*HL_+.1,h[1]]).filter(h=>h[1]):CUE;
  try{if(typeof GODSND!=='undefined'&&GODSND.setCut)GODSND.setCut(MARKS);}catch(e){}
  const tick=now=>{if(R.over||RUN!==R)return;R.raf=requestAnimationFrame(tick);const dt=R.last?min(.4,(now-R.last)/1000):0;R.last=now;if(!document.hidden)R.t+=dt;while(R.cue<cues.length&&cues[R.cue][0]<=R.t){const q=cues[R.cue++];say(q[1],q[2]);}
    const a=performance.now();try{draw(c,R.t);}catch(e){console.error('cutscene',e);end();return;}if(LEFT.length&&performance.now()-a<9)job();dock(R.t);if(R.t>=LEN)end();};
  const go=()=>{if(R.over||RUN!==R)return;ready(O);const t0=performance.now();while(LEFT.length&&performance.now()-t0<1600)job();try{if(O.begin)O.begin();}catch(e){}R.raf=requestAnimationFrame(tick);};
  const F=document.fonts,imgs=Promise.all(Object.values(O.art||{}).map(im=>im&&im.decode&&!(im.complete&&im.naturalWidth)?im.decode().catch(()=>0):0));Promise.race([Promise.all([imgs,F&&F.load?F.load("30px 'Fugaz One'",'The ancient god 178').catch(()=>0):0]),new Promise(r=>setTimeout(r,1500))])
    .then(()=>{for(const k in KEEP)if(k[0]==='w')delete KEEP[k];go();});};
const stop=()=>{const R=RUN;RUN=null;if(!R)return;R.over=true;cancelAnimationFrame(R.raf);removeEventListener('resize',R.fit);R.box.remove();};
// where the score's turns belong, for GODSND.setCut
const MARKS={win:0,off:FREEZE,turn:8.4,room:13.2,split:20.5,fall:FT,water:T7+HIT,move:T8,hush:37.5,open:OPEN,lane:T10,title:T10+3.3,end:LEN};
// for GODLOSE (lose.js), which draws with the same hand: the engine, the hall and the eye. frame paints one picture: f gets the effects (fade, flash, tilt, sx, sy)
const kit={frame(c,o,f){if(o)ready(o);T=FB;FB.ox=PADX;FB.oy=PADY;E={};all(BLACK);f(E);T=FB;show(c,c.canvas.height);},ramps:{WO,WA,RE,GO,BL,TE,ST,CR,VO,OR,HO,BLACK,WHITE,NONE},
  num:{cl,lerp,sg,eo,ei,eio,smooth,back,ring,R1,R2,noise},px,rc,ln,thick,poly,disc,ell,each,mk,on,col,bl,blx,blrim,lite,dim,levels,redder,into,flat,mp,lum,twice,unpack,img,keep,edge,turned,shake,bay,
  HALL,big,hall,board,confetti,flashes,MECH,pad,macro,lens,eyeFast,lashes,rays,rackK,lostK,cup,pin3,ready};
return{start,stop,draw,warm,LEN,MARKS,CUE,kit};
})();
