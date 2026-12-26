// ================= the ending (24 December): up out of the dark, after the ancient god has gone out =================
// GODEND.start(o), GODEND.LEN, GODEND.draw(c,t,o), GODEND.stop(). The same contract as GODCUT (docs/design/god-fight.md); the mirror of its fall.
// The picture is a 200x410 buffer of colour numbers (16 bits), looked up in a table of real colours at the end, the way cut.js works (the engine and the turned
// pins started from it). So a lamp coming back, a room warming and a ghost turning living are all changes of number, worked out once and kept.
// draw() paints any moment by itself: nothing is carried between frames, and chance comes from a seeded hash.
// The middle 180x300 of the picture is x 0..179, y 0..299; a taller phone shows up to 45 more rows above and below.
const GODEND=(()=>{
const W=180,PADX=10,PADY=55,BW=W+2*PADX,BH=300+2*PADY,NONE=65535,MAXC=12288;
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
  const q=(v,k,d)=>Math.min(255,Math.round((n>0?v*(1+n*.2)+n*k:v*Math.pow(d,-n))/5)*5);return col(q(CR_[i],9,.8),q(CG_[i],5,.715),q(CB_[i],1,.76));}));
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
// (each row's first and last filled columns are kept with the layer, and whether it is filled all the way between, so empty corners cost nothing)
const spans=L=>{const w=L.w,h=L.h,s=L.d,S=new Int16Array(h*3);for(let j=0;j<h;j++){let a=0,b=w;const q=j*w;while(a<w&&s[q+a]===NONE)a++;while(b>a&&s[q+b-1]===NONE)b--;let f=1;for(let i=a;i<b;i++)if(s[q+i]===NONE){f=0;break;}S[j*3]=a;S[j*3+1]=b;S[j*3+2]=f;}return L.sp=S;};
const bl=(L,x,y,m)=>{x=round(x)+T.ox-L.ox;y=round(y)+T.oy;const s=L.d,t=T.d,y0=y-L.oy,A=max(0,-y0),B=min(L.h,T.h-y0),W0=max(0,-x),W1=min(L.w,T.w-x);if(W1<=W0||B<=A)return;const S=L.sp||spans(L);
  for(let j=A;j<B;j++){const a=max(W0,S[j*3]),b=min(W1,S[j*3+1]);if(b<=a)continue;let p=(y0+j)*T.w+x+a,q=j*L.w+a;
    if(!m){if(S[j*3+2]){if(b-a>14)t.set(s.subarray(q,q+b-a),p);else for(let i=a;i<b;i++)t[p++]=s[q++];}else for(let i=a;i<b;i++,p++,q++){const c=s[q];if(c!==NONE)t[p]=c;}}
    else{const M=m.a;for(let i=a;i<b;i++,p++,q++){const c=s[q];if(c!==NONE){const k=M[c];t[p]=k===NONE-1?mp(m,c):k;}}}}};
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
// a canvas read into a layer
const fromCv=(cv,cut=128)=>{const w=cv.width,h=cv.height,L=mk(w,h),D=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;for(let i=0;i<w*h;i++)if(D[i*4+3]>=cut)L.d[i]=col(D[i*4],D[i*4+1],D[i*4+2]);return L;};
const img=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);return fromCv(c);};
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
const pin3=(k,ang,pit,spin,s=1)=>{const qa=((round(ang/TAU*48)%48)+48)%48,qp=round(cl(pit,-1.5,1.5)/.131),qs=((round(spin/TAU*16)%16)+16)%16,qz=round(s*20),key=k+'|'+qa+'|'+qp+'|'+qs+'|'+qz;let r=PINS.get(key);if(r)return r;
  const A=s>1.2?pinArt2(k):pinArt(k),E=A.E,n=A.bot-A.top+1,a=qa/48*TAU,p=qp*.131,sp=qs/16*TAU;s=qz/20/(A.two||1);const cp=cos(p),ax=sin(a),ay=-cos(a),az=sin(p),R=ceil(max(n/2*s*cp+10*(A.two||1)*s*abs(az),11*(A.two||1)*s))+3;r=mk(R*2+1,R*2+1,R,R);const st=max(1,ceil(1/max(.35,s*cp)*0+s*1.6)),N=n*st,mid=n/2;
  for(let q=0;q<N;q++){const i=az>=0?N-1-q:q;let row=min(A.bot,A.top+floor(i/st));const e=E[row];if(az>.12)row=max(row,A.top+2);if(e[0]<0)continue;const rad=max(.6,(e[1]-e[0]+1)/2*s),h=(mid-i/st)*s,X=ax*cp*h,Y=ay*cp*h,m=max(.62,rad*abs(az)),B=ceil(max(rad,m))+1,cap=(q===N-1)&&abs(az)>.12,ex=(e[0]+e[1])/2,ew=(e[1]-e[0])/2;
    for(let y=floor(Y-B);y<=Y+B;y++)for(let x=floor(X-B);x<=X+B;x++){const dx=x-X,dy=y-Y,al=dx*ax+dy*ay,b=dx*-ay+dy*ax;if((al/m)*(al/m)+(b/rad)*(b/rad)>1.02)continue;let c;
      if(cap&&az<0){const d=hypot(al/m,b/rad);c=d>.82?CR+3:d>.45?WA+3:WA+1;}
      else{const u=cl(b/rad,-1,1)*(az>.12&&i<3*st?.5:1),th=Math.asin(u)+sp,f=cos(th)>=-.05,v=sin(th),sx=cl(round(ex+v*ew),min(e[0]+1,e[1]),max(e[1]-1,e[0])),w=A.L;c=w.d[row*w.w+sx];if(c===NONE)c=OUT();if(!f)c=mp(levels(-2),w.d[row*w.w+cl(round(ex),e[0],e[1])]);
        const nx=-ay*u,ny=ax*u-abs(az)*.3;if(nx*.6+ny*.8>.62)c=mp(levels(-1),c);}
      const o=(y+R)*r.w+x+R;if(o>=0&&o<r.d.length)r.d[o]=c;}}
  edge(r,OUT());if(PINS.size>3600){let n=1200;for(const q of PINS.keys()){if(!n--)break;PINS.delete(q);}}PINS.set(key,r);return r;};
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

// the same with fewer in-between drawings, for the many: 24 turns, a few leans, a few sizes
const pinq=(k,a,p,s)=>pin3(k,round(a/TAU*24)/24*TAU,round(p/.39)*.39,0,round(s*10)/10);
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
const copy=L=>({...L,sp:null,d:L.d.slice()});
// the red line in any of its widths: a lens from edge to edge, wet lips, heat inside. h is how far it is open
const lens=(cx,y,hw,h,t=0,wet=0,f=1)=>{for(let x=ceil(-hw);x<=hw;x++){const u=x/hw,k=pow(max(0,1-u*u),.6),l=h*k*(1+.16*sin(x*.23+t*2)+.1*sin(x*.61-t*3)),a=round(y-l),b=round(y+l*.8);if(h<.5||b-a<1){px(cx+x,y,abs(u)>.93?RE+3:RE+5);continue;}
  const n=b-a;for(let j=a;j<=b;j++){const d=min(j-a,b-j),m=d/n*2;px(cx+x,j,d===0?RE+(j===a?6:4):d===1&&n>5?RE+3:n<5?(m>.6?HO+5:RE+6):m>.78&&n>9?HO+7:m>.5?HO+6:m>.25?HO+5:RE+6);}
  if(wet&&n>5&&R2(x,7)<.12){const d=R2(x,9);px(cx+x,a+1,WHITE);if(d<.5)rc(cx+x,a,1,1+floor(n*.5*d+2*abs(sin(t*1.3+x))),RE+5);}}};

// ----- the hall. Layers: the empty hall, the crowd, the bunting, the cup. 192 wide, its middle at x 96 -----
const HALL=()=>keep('hall',()=>{const P=copy(PICK('hall',192,256)),real=!!(O.art&&O.art.hall);
  const crowd=cut(P,0,50,192,122,(c,x,y)=>{if(!real)return false;const l=lum(c),wall=x<70?172-(x*.735):x>122?172-((191-x)*.735):0;return(x<66||x>126)&&y>50+(x<96?x:191-x)*.7&&y<wall-2&&(l<40||l>90||(y>108&&l<=80&&hueless(c)<.75))&&!(x>=144&&y>=140&&l>60);});
  const trim=real?cut(P,0,0,192,46,(c,x,y)=>{const l=lum(c);return l>55&&!(x>61&&x<131&&y>32)&&!(hypot(x-38,y-42)<4.5||hypot(x-153,y-42)<4.5)&&!((x>42&&x<62||x>130&&x<150)&&y>42);}):mk(192,46);trim.h=P.h;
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
// ---------- shared with the fall: the rock and what is in it, the paper, the splinters, the boards that lift like piano keys ----------
// bits of paper: their time stops when the hall's does
const CONF=[RE+5,GO+5,CR+6,TE+4,RE+4,GO+6,CR+5,OR+5];
const confetti=(tc,n,seed,z,dx,dy,y0=-60,h=420,slow=1)=>{for(let i=0;i<n;i++){const d=R2(i,seed),v=(26+d*30)*z*slow,s=1+(z>1&&d>.55?1:0)+(z>2&&d>.8?1:0),x=((R2(i,seed+1)*240+sin(tc*(1.2+d)+i)*7*z+dx*(.6+d*.8))%240+240)%240-30,y=((R2(i,seed+2)*h+tc*v+dy*(.6+d*.8))%h+h)%h+y0,f=sin(tc*(5+d*6)+i*2.1),c=CONF[floor(R2(i,seed+3)*8)],lit=f>.2?c:mp(levels(-2),c);
  if(abs(f)<.3)rc(x,y,2*s,1,lit);else if(f>0)rc(x,y,s,2*s,lit);else rc(x,y,2*s,s,lit);}};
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
const blrimOnly=(L,x,y,dx,c)=>{x=round(x)+T.ox-L.ox;y=round(y)+T.oy-L.oy;const w=L.w,h=L.h,s=L.d;for(let j=max(0,-y);j<min(h,T.h-y);j++)for(let i=max(0,-x);i<min(w,T.w-x);i++)if(s[j*w+i]!==NONE&&(i+dx<0||i+dx>=w||s[j*w+i+dx]===NONE))T.d[(y+j)*T.w+x+i]=c;};
const splinter=(x,y,a,n,w,c)=>{const C=cos(a)*n,S=sin(a)*n;poly([[x-C-S*w/n,y-S+C*w/n],[x+C-S*w/n*.4,y+S+C*w/n*.4],[x+C*.8+S*w/n,y+S*.8-C*w/n],[x-C*.86+S*w/n,y-S*.86-C*w/n]],c);ln(x-C,y-S,x+C*.8,y+S*.8,c+1);};
const near=k=>keep('near'+k,()=>{const L=mk(BW,460,PADX,0);on(L,()=>{for(let y=0;y<460;y++){const e=pow(abs(y-230)/230,3),a=5+e*34+noise(y*.06,1000+k)*13+noise(y*.31,1001+k)*4,b=5+e*34+noise(y*.055,1002+k)*13+noise(y*.29,1003+k)*4;rc(-10,y,a,1,BLACK);rc(190-b,y,b,1,BLACK);px(-10+a,y,STR[k][0]+2);px(189-b,y,STR[k][0]+3);}});return L;});
const KEYS=19,KW=.0725,KX=-.94;
const keysOn=(L,X,Y,f,m)=>{for(const[ya,yb,part]of [[129,199,0],[204,306,1]])for(let i=0;i<KEYS;i++){const a=KX+i*KW,b=a+KW;if(part===0&&(a<-.545||b>.335))continue;const h=f(i,part);if(h<.6)continue;
  for(let y=ya;y<=yb;y++){const k=y-HVY,x0=round(HVX+a*k),x1=round(HVX+b*k),n=round(h*k/111);if(x1>x0){rc(X+x0,Y+y-0,x1-x0,1,WA+0);}}
  for(let y=ya;y<=yb;y++){const k=y-HVY,x0=round(HVX+a*k),x1=min(round(HVX+b*k),part&&y<246?145:x1cap(y)),n=round(h*k/111),lit=h>9?1:0;if(x1<=x0)continue;const yy=Y+y-n+T.oy;if(yy<0||yy>=T.h)continue;for(let x=x0;x<x1;x++){const xx=X+x+T.ox;if(xx<0||xx>=T.w)continue;let c=L.d[(y+L.oy)*L.w+x+L.ox];if(m)c=mp(m,c);if(x===x0&&n>1)c=mp(levels(-3),c);else if(lit)c=mp(levels(1),c);T.d[yy*T.w+xx]=c;}}
  {const k=yb-HVY,x0=round(HVX+a*k),x1=round(HVX+b*k),n=round(h*k/111);if(part===0)for(let j=0;j<n;j++)rc(X+x0,Y+yb-j,x1-x0,1,j===n-1?WO+7:j>n-3?WO+3:j<2?WA+0:WO+((j%5)===0?1:2));}}};
const x1cap=y=>y<204?999:145+(y>246?(y-246)*.52:0);
const boardAt=(x,y)=>floor(((x-HVX)/(y-HVY)-KX)/KW);
// ---------- when everything happens, in seconds. The sounds read the same table ----------
const TT={out:1.75,first:2.5,ball:3.3,rack:[3.6,3.83,4.03,4.2],wave:4.35,full:5.5,lift:5.95,
 snap:[9,10.75,12.25,13.5,14.55],hit:15.3,burst:16.15,cup:18.35,deck:18.95,joy:21.3,lamps:22.35,quiet:22.95,blink:24.5,black:26.2},LEN=26.8;
const kindsOf=(a,d)=>a&&a.length?a:d,rackK=i=>{const K=kindsOf(O.rack,['plain']);return K[i%K.length];},lostK=i=>{const K=kindsOf(O.lost,['plain']);return K[i%K.length];},freeK=i=>{const K=kindsOf(O.freed,kindsOf(O.lost,['plain']));return K[i%K.length];};
// every pin it ever took: most are kinds the game knows, asked for by name (an unknown name gives a plain pin)
const EVERY='plain red glass king crown lantern anchor house plain rookie sleeper pennant duckpin target twin runaway spare quick plain burner channel tall edge legacy wreath furnace mirror veteran bench pledge'.split(' ');
const anyK=i=>EVERY[floor(R1(i+3300)*EVERY.length)];
// ---------- the small ones: a body, its shaded side and a band. k: which of 14 dresses; lit 0 black, 1 waking, 2 its own colours ----------
const DRESS=[[CR+6,CR+4,RE+4],[RE+5,RE+3,CR+6],[GO+5,GO+3,RE+4],[TE+5,TE+3,CR+6],[BL+6,BL+4,CR+7],[CR+7,CR+5,RE+5],[OR+5,OR+3,CR+6],[PI+5,PI+3,CR+6],[CR+6,CR+4,BL+5],[GR+6,GR+4,CR+7],[VO+7,VO+5,GO+6],[ST+7,ST+5,RE+4],[WO+6,WO+4,CR+7],[CR+6,CR+4,TE+4]];
const PH=f=>f<.2?.16:f<.36?.1:f<.72?.1+(f-.36)*.42:.25-(f-.72)*.36;   // half a pin's width down its height, the head first
const SMALL=[];const small=(n,a,k,lit)=>{const q=((round(a/TAU*24)%24)+24)%24,id=((n*24+q)*16+k)*3+lit;let r=SMALL[id];if(r)return r;const A=q/24*TAU,S=sin(A),C=cos(A),R=ceil(n/2)+1,D=DRESS[k],c0=lit===2?D[0]:lit?WA+4:BLACK,c1=lit===2?D[1]:lit?WA+2:BLACK,c2=lit===2?D[2]:lit?RE+3:BLACK;r=mk(R*2+1,R*2+1,R,R);
  for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const al=x*S-y*C,cr=x*C+y*S,f=.5-al/n;if(f<0||f>1)continue;const h=max(PH(f)*n,n<7?.55:n<11?.8:1.05);if(abs(cr)>h)continue;r.d[(y+R)*r.w+x+R]=n>5&&abs(f-.29)<(n>11?.07:.06)?c2:n>5&&cr>h-(n>11?2:1.1)?c1:c0;}
  if(!lit&&n>6)rim(r,-1,0,VO+3);return SMALL[id]=r;};
const mini=(x,y,n,a,k,lit=2)=>{if(n<2.6){const c=lit===2?DRESS[k][0]:lit?WA+4:BLACK;px(x,y,c);if(n>=1.7)px(x,y-1,c);return;}bl(small(min(20,round(n)),a,k,lit),x,y);};
// ---------- grades: how a colour looks with the lamps out, and with them all back ----------
const q5=v=>max(0,min(255,round(v/5)*5));
const grade=(name,r,g,b,sat,lift=0)=>FLAT['g'+name]||(FLAT['g'+name]=map(i=>{if(i===BLACK)return BLACK;const l=lum(i);if(lift&&l<13)return i;const m=v=>l+(v-l)*sat;return col(q5(m(CR_[i])*r+lift),q5(m(CG_[i])*g+lift*.6),q5(m(CB_[i])*b+lift*.2));}));
const NIGHT=[()=>grade('n0',.22,.22,.34,.45),()=>grade('n1',.42,.4,.52,.6),()=>grade('n2',.7,.66,.72,.8)];
const LIVE=()=>grade('live',1.22,1.1,.94,1.18,6),LIVEC=()=>grade('livec',1.34,1.14,.86,1.1,8),EDGE=()=>grade('edge',1.6,1.45,1.05,.8,50),HOT_=()=>grade('hot',1.9,1.8,1.5,.6,90);
// light that travels: a ring going out from (cx,cy). Outside it the lamps are still out; the front itself is white-hot, then it settles. box in screen px
const wave=(x0,y0,w,h,cx,cy,R,sq=1,n0=0,hot=1)=>{x0=max(-T.ox,round(x0));y0=max(-T.oy,round(y0));const x1=min(T.w-T.ox,x0+w),y1=min(T.h-T.oy,y0+h);if(R-25>hypot(max(cx-x0,x1-cx),max(cy-y0,y1-cy)*sq))return;const N=[NIGHT[n0](),NIGHT[min(2,n0+1)](),NIGHT[2](),EDGE(),HOT_()];
  for(let y=y0;y<y1;y++){let p=(y+T.oy)*T.w+T.ox+x0;const dy=(y-cy)*sq,d2=dy*dy;for(let x=x0;x<x1;x++,p++){const c=T.d[p];if(c===NONE||c===BLACK)continue;const d=sqrt((x-cx)*(x-cx)+d2)-R+BAY[(y&3)<<2|(x&3)]*9;let m;if(d>34)m=N[0];else if(d>18)m=N[1];else if(d>7)m=N[2];else if(!hot||d<-15)continue;else m=d>-3?N[4]:N[3];const k=m.a[c];T.d[p]=k===NONE-1?mp(m,c):k;}}};
const whole=(m,x0=-PADX,y0=-PADY,w=BW,h=BH)=>{x0=max(-T.ox,round(x0));y0=max(-T.oy,round(y0));const x1=min(T.w-T.ox,x0+w),y1=min(T.h-T.oy,y0+h);for(let y=y0;y<y1;y++)for(let x=x0,p=(y+T.oy)*T.w+T.ox+x0;x<x1;x++,p++){const c=T.d[p];if(c!==NONE){const k=m.a[c];T.d[p]=k===NONE-1?mp(m,c):k;}}};
// a sparkle: four arms
const star=(x,y,n,c=WHITE,c2=HO+6)=>{x=round(x);y=round(y);rc(x-n,y,n*2+1,1,c2);rc(x,y-n,1,n*2+1,c2);const m=n>>1;rc(x-m,y,m*2+1,1,c);rc(x,y-m,1,m*2+1,c);if(n>4){px(x-1,y-1,c2);px(x+1,y-1,c2);px(x-1,y+1,c2);px(x+1,y+1,c2);}};
// a lamp coming on: u seconds since the light reached it
const flare=(x,y,r,u,gain=1)=>{if(u<0)return;const f=exp(-u*4.5);lite(x,y,r*(1.5+2.4*f),r*(1.5+2.4*f),(1.1+3.4*f)*gain,.4);if(f>.25&&!O.still)star(x,y,round(r*.35+r*1.1*f));};
// rings on black water, seen from height: a circle on the floor of the plane
const pool=(sx,sy,R,k,c,gap=0)=>{const n=min(420,ceil(R*4));for(let i=0;i<n;i++){if(gap&&R2(i>>2,floor(R))<gap)continue;const a=i/n*TAU;px(sx+cos(a)*R,sy+sin(a)*R*k,c);}};
const flipped=(L,x,y,m,t,sway,cut=.5)=>{x=round(x)-L.ox;y=round(y);const s=L.d;for(let j=0;j<L.h;j++){const q=L.oy-1-j;if(q<0)break;const Y=y+floor(j*.8)+T.oy;if(Y<0||Y>=T.h)continue;if((j%3===2)&&j>3)continue;const dx=round(sin(j*.7+t*3)*sway*(j/12)),fade=j/L.h;for(let i=0;i<L.w;i++){const c=s[q*L.w+i];if(c===NONE)continue;const X=x+i+dx+T.ox;if(X<0||X>=T.w||BAY[(Y&3)<<2|(X&3)]<fade*.9-cut*.2)continue;T.d[Y*T.w+X]=mp(m,c);}}};
// ---------- the five rooms on the way up. Each picture is taken apart: the closed room, the opening, the people ----------
// who: the box round a person, what each part of them is made of once they are living (rows from the top of the box), and how they greet you
const SKIN='sk',MAT={sk:[WO,2],hair:[WA,-1],grey:[ST,1],white:[CR,0],cream:[CR,-1],hat:[WA,-1],tan:[WO,0],leather:[OR,-1],dark:[CA,0],brown:[WA,0],navy:[BL,0],teal:[TE,0],red:[RE,0],orange:[OR,1],gold:[GO,0],pink:[PI,0],green:[GR,0],habit:[CS,0],stone:[ST,0],fur:[WA,1]};
const RISE=[
 {k:'stones',c:[94,99],hw:52,lens:12,flames:[[53,118],[65,120],[126,118],[138,116]],lamps:[[53,118,11],[65,120,11],[126,118,11],[138,116,11],[121,73,12]],warm:1,
  who:[[45,121,56,137,0],[56,121,69,139,0],[126,121,137,138,0],[138,118,147,134,0]].map((b,i)=>({b,th:150,mat:(y,x,h)=>y<3?'hair':y<5?'sk':y<11?(x<3||x>8?'sk':'fur'):'sk',up:'torch',i})),R:RE},
 {k:'crypt',c:[96,151],hw:64,lens:7,flames:[[13,87],[17,84],[21,86],[25,83],[29,86],[52,85],[55,87],[137,85],[140,87],[158,85],[163,83],[168,86],[173,84],[178,87],[72,101],[119,101]],lamps:[[21,86,20],[168,86,20],[53,86,11],[138,86,11],[72,101,9],[119,101,9]],warm:1,
  who:[[14,100,29,146,1],[49,98,59,127,1],[133,98,143,127,-1],[165,100,179,146,-1]].map((b,i)=>({b,th:62,grey:.45,mat:(y,x,h,l)=>{const s=h>40,f=b[4];return y<(s?8:6)&&l<100?'sk':y===(s?22:14)||y===(s?23:14)?'cream':i%2?'leather':'habit';},up:'arms',i})),R:BL},
 {k:'tavern',c:[96,152],hw:37,lens:4,flames:[[64,52],[79,68],[112,72],[56,76],[136,76]],lamps:[[129,53,20],[64,54,14],[79,68,10],[112,72,9],[56,77,11],[136,77,11]],
  who:[{b:[30,86,53,151],hat:[37,48,7],hair:'grey',sh:[35,104],col:'white',skin:1},{b:[121,84,137,123],hat:[123,131,6],hair:'hair',sh:[134,97],col:'red',skin:1},{b:[144,87,166,151],hat:[147,159,6],hair:'hair',sh:[162,106],col:'teal',skin:-1}].map((p,i)=>({...p,th:50,grey:.32,mat:(y,x,h,l)=>{const s=h/65,Y=y/s,X=x-(p.hat[0]-p.b[0]),w=p.hat[1]-p.hat[0];if(Y<7)return'hat';if(Y<16)return l>135?(i===0?'white':'grey'):'sk';if(Y>48)return'brown';if(X<-1||X>w)return Y>27&&(X<-3||X>w+3)&&Y<33?'sk':p.col;if(Y<20&&l<100)return p.col;return'leather';},up:'hat',i})),R:OR},
 {k:'deco',c:[96,159],hw:41,lens:3,flames:[],lamps:[[20,66,18],[172,66,18],[42,75,13],[150,75,13],[55,80,8],[137,80,8]],
  who:[{b:[23,93,42,143],hat:[27,36,4],hair:'hair',sh:[25,106],coat:'navy',trou:'cream'},{b:[49,92,63,131],hat:[53,60,3],hair:'hair',sh:[52,102],coat:'red',trou:'stone'},{b:[121,93,141,130],hat:[128,135,3],hair:'grey',sh:[138,104],coat:'teal',trou:'brown'}].map((p,i)=>({...p,th:112,grey:9,mat:(y,x,h,l,c)=>{const Y=y/h;if(Y<.09)return'gold';if(Y<.21)return'sk';if(Y<.5){if(hueless(c)>(i===2?.7:.44))return p.coat;return x<3||x>h*.36?'sk':'white';}if(Y>.95)return'dark';return p.trou;},up:'hat',i})),R:TE},
 {k:'seventies',c:[97,132],hw:25,lens:2,flames:[],ball:[96,54,9],lamps:[[48,66,16],[141,68,15],[72,76,9],[119,76,9]],
  who:[{b:[11,80,39,154],sh:[34,99],hair:'hair',shirt:'gold',trou:'navy',f:1},{b:[156,81,184,155],sh:[161,100],hair:'dark',shirt:'pink',trou:'cream',f:-1}].map((p,i)=>({...p,th:170,grey:.3,mat:(y,x,h)=>{const X=p.f>0?x:27-x;if(y<9&&(y<4||X<14))return p.hair;if(y<13)return'sk';if(y<16)return X>13&&X<18?'sk':p.shirt;if(y<33)return p.shirt;if(y<36)return X<8?'sk':'gold';if(y>69)return'dark';return p.trou;},up:'disco',i})),R:OR}];
// the red of an open line, and the light and dark in it
const isHot=c=>{const r=CR_[c],g=CG_[c],b=CB_[c];return r>90&&r>g*1.7&&r>b*1.5||r>200&&g>150;};
const vheal=(L,M)=>{const w=L.w;for(let x=0;x<w;x++)for(let y=0;y<L.h;y++){if(M.d[y*w+x]===NONE)continue;let a=y,b=y;while(a>=0&&M.d[a*w+x]!==NONE)a--;while(b<L.h&&M.d[b*w+x]!==NONE)b++;const n=b-a,m=y-a,k=m<n/2?a-m+1:b+(b-y)-1;for(let j=a+1;j<b;j++){const u=(j-a)/n,src=u<.5?max(0,a-(j-a)+1):min(L.h-1,b+(b-j)-1);L.d[j*w+x]=M.d[src*w+x]===NONE?L.d[src*w+x]:L.d[(u<.5?max(0,a):min(L.h-1,b))*w+x];}y=b;}return L;};
const biggest=L=>{const w=L.w,h=L.h,seen=new Uint8Array(w*h);let best=[];for(let i=0;i<w*h;i++)if(L.d[i]!==NONE&&!seen[i]){const s=[i],q=[];seen[i]=1;while(s.length){const p=s.pop();q.push(p);const x=p%w;for(const n of [p-w,p+w,x?p-1:-1,x<w-1?p+1:-1,p-w-1,p-w+1,p+w-1,p+w+1])if(n>=0&&n<w*h&&!seen[n]&&L.d[n]!==NONE){seen[n]=1;s.push(n);}}if(q.length>best.length)best=q;}const o=mk(w,h);for(const p of best)o.d[p]=L.d[p];return o;};
const ROOM=r=>keep('up'+r,()=>{const o=RISE[r],P=copy(PICK(o.k,192,192)),real=!!(O.art&&O.art[o.k]),live=o.warm?LIVEC():LIVE(),who=[],[cx,cy]=o.c;
  if(real)o.who.forEach(p=>{const[x0,y0,x1,y1]=p.b;let M=cut(P,x0,y0,x1-x0,y1-y0,(c)=>lum(c)>p.th&&(!p.grey||hueless(c)<p.grey));M=biggest(M);who.push({...p,M});});
  for(const p of who)heal(P,p.M);
  // the opening: everything hot round the line, and whatever is inside it. The floor closes over it
  const gap=mk(192,192);if(real){const wx=[51,98,40,45,40][r],wy=[13,32,3,2,2][r];for(let y=cy-wy;y<=cy+wy;y++)for(let x=max(0,cx-wx);x<=min(191,cx+wx);x++){const p=y*192+x,c=P.d[p];const e2=pow((x-cx)/[54,35][r],2)+pow((y-cy+(r?0:(x-cx)*.06))/[13,9][r],2),inL=r<2&&e2<1;if(inL||isHot(c)&&(r!==1&&r!==0||r===1&&(abs(y-cy)<4||abs(x-96)<4||abs(x-96)<36&&abs(y-cy)<11))||(r===4||r===3||r===2)&&y>=cy-wy&&y<=cy+wy&&CR_[c]>CG_[c]*2.1)gap.d[p]=c;}
    const e=copy(gap);for(let y=1;y<191;y++)for(let x=1;x<191;x++){const p=y*192+x;if(e.d[p]===NONE&&(e.d[p-192]!==NONE||e.d[p+192]!==NONE)&&r<2)gap.d[p]=P.d[p];}}
  if(r===1){const m=mk(192,192);for(let y=120;y<184;y++)for(let x=91;x<102;x++)if(gap.d[y*192+x]!==NONE&&abs(x-96)<5)for(const k of [-1,0,1])m.d[y*192+x+k]=1;heal(P,m);const g2=copy(gap);for(let y=120;y<184;y++)for(let x=90;x<103;x++)if(abs(y-cy)>10)g2.d[y*192+x]=NONE;vheal(P,g2);}else vheal(P,gap);
  if(r===0&&real)for(let y=80;y<150;y++)for(let x=42;x<150;x++){const q=y*192+x;if(isHot(P.d[q])&&abs(x-94)<(y<100?48:40)&&!(y<96&&x>138)){const b=P.d[q];P.d[q]=hex(lum(b)>120?'74606a':lum(b)>70?'5c4a5c':'463650');}}
  const L=mk(192,192);for(let i=0;i<L.d.length;i++)L.d[i]=P.d[i]===NONE?NONE:mp(live,P.d[i]);
  for(const p of who){const[x0,y0,x1,y1]=p.b,h=y1-y0,w=x1-x0,A=mk(w,h,0,0),G=mk(w,h,0,0),Mx=(x,y)=>x>=0&&x<w&&y>=0&&y<h&&p.M.d[(y+y0)*192+x+x0]!==NONE;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!Mx(x,y))continue;const c=p.M.d[(y+y0)*192+x+x0],l=lum(c);G.d[y*w+x]=c;const[R,b]=MAT[p.mat(y,x,h,l,c)]||[CR,0],side=(x+x0)<96?1:-1;
      // the light comes from the middle of the room: near edge bright, far edge and the folds dark
      let v=r===2?1.2+l/42:r===3?3+(l-120)/45:3.6;if(!Mx(x+side,y))v+=1.4;else if(!Mx(x-side,y)||!Mx(x-side*2,y)&&w>14)v-=1.5;if(!Mx(x,y-1))v+=.8;if(r!==2&&h>30&&y>h*.45&&noise(x*.9+p.i*7,3400)>.62)v-=1;if(r===1)v-=.6;A.d[y*w+x]=R+cl(round(v+b),1,7);}
    if(r===4){const e=p.f>0?17:w-1-17;A.d[6*w+e]=WA+1;A.d[5*w+e]=A.d[5*w+e-p.f]=WA+2;A.d[9*w+e-p.f]=A.d[9*w+e]=p.f>0?WA+1:RE+3;}p.A=A;p.G=G;}
  return{L,P,gap,who,o,real};});
const ghosted=()=>grade('ghost',.72,.86,.94,.5);
const fxl=(L,x,y,f)=>{x=round(x)-L.ox;y=round(y)-L.oy;for(let j=max(0,-y-T.oy);j<min(L.h,T.h-T.oy-y);j++)for(let i=max(0,-x-T.ox);i<min(L.w,T.w-T.ox-x);i++){const c=L.d[j*L.w+i];if(c===NONE)continue;const k=f(c,i,j);if(k!==NONE)T.d[(y+j+T.oy)*T.w+x+i+T.ox]=k;}};
// one of them. X,Y: the picture's corner; w: seconds since the line shut; reach: how far the light has got
const person=(r,p,X,Y,t,w,reach)=>{const[x0,y0,x1,y1]=p.b,cx=(x0+x1)/2,cy=(y0+y1)/2,[lx,ly]=RISE[r].c,d0=hypot(cx-lx,cy-ly),u=w-d0/300,up=u<.06?0:back(sg(u,.06,.34),2.4),side=cx<96?-1:1,go=r>0&&p.i!==1&&u>.5?(u-.5):0,ry=go?-(go*go*150+go*20):0,sw=go?round(sin(t*2+p.i)*2):0,bob=u>.35&&!go?-abs(round(sin((u-.35)*9+p.i)*1.8)):0,PX=X+x0+sw,PY=Y+y0+round(ry)+bob+(r===0&&u>.06?-abs(round(sin((u)*8+p.i*1.3)*4)):0);
  if(PY>330||PY<-140)return;const L=p.A,hat=p.up==='hat',hy=hat?p.hat[2]:0;
  if(w<-9||u<0||!L){const f=O.still?0:sin(t*2+p.i*2)*.5;fxl(p.G,PX,PY,(c,i,j)=>{const e=hypot(i+x0-lx,j+y0-ly)-reach;if(e<0)return L.d[j*L.w+i];return e<10?CR+7:bay(i,j)<(j/L.h-.62)*1.5+f*.12?NONE:mp(e<26?levels(1):ghosted(),c);});return;}
  if(hat&&up>.02){const hx=x0+0,n=p.hat;fxl(L,PX,PY,(c,i,j)=>j<hy?NONE:c);
    // the head it was on
    const mx=(n[0]+n[1])/2-x0,hw=(n[1]-n[0])/2-1.5,[HR]=MAT[p.hair];ell(PX+mx,PY+hy,hw,min(5,hw),HR+2);ell(PX+mx-side*-.5,PY+hy-1,hw*.7,3,HR+3);fxl(L,PX,PY,(c,i,j)=>j<hy?NONE:j<hy+2&&abs(i-mx)<hw?mp(levels(0),c):NONE);
    const lift=up*(p.b[3]-p.b[1])*.24,wv=u>.4?sin((u-.4)*11)*3:0,X2=PX+mx+side*(4+6*up)+wv,Y2=PY+hy-lift-2,sx=PX+p.sh[0]-x0,sy=PY+p.sh[1]-y0,S=MAT[p.col||'white'][0],q=r===2?3:2,ex=lerp(sx,X2,.5)+side*4,ey=lerp(sy,Y2,.42);
    thick(sx,sy,ex,ey,q+2,S+1,q+1);thick(ex,ey,X2,Y2+3,q+1,S+1,q);thick(sx,sy,ex,ey,q,S+4);thick(ex,ey,X2,Y2+4,q-.4,S+5,q-1);disc(X2,Y2+2,1.6,WO+6);
    fxl(L,X2-mx,Y2-hy+1,(c,i,j)=>j<hy&&i>=n[0]-x0-2&&i<=n[1]-x0+2?c:NONE);return;}
  if(p.up==='torch'){fxl(L,PX,PY,c=>c);return;}
  if(p.up==='arms'){fxl(L,PX,PY,c=>c);if(up>.02){const h=y1-y0,s=h>40?1:.62,sy=PY+(h>40?14:9),mx=PX+(x1-x0)/2,S=MAT[p.mat(16,5,h,150)][0],a=lerp(1.2,-1.05,up)+(u>.4?sin(u*9+p.i)*.16:0);for(const k of [-1,1]){const x2=mx+k*(4*s+cos(a)*11*s),y2=sy+sin(a)*13*s;thick(mx+k*4*s,sy,x2,y2,4.6*s,S+2,6.4*s);thick(mx+k*4*s,sy-1,x2,y2-1,2.6*s,S+4,3.4*s);disc(x2+k*cos(a)*2,y2+sin(a)*3,1.5*s+.4,WO+6);}}return;}
  // the seventies: one arm at the ceiling, hips to the beat
  {const b=u>.3?round(sin((u-.3)*13)*1.6):0,f=p.f,cutX=f>0?27:4;fxl(L,PX,PY,(c,i,j)=>{const e=j<34?b:j<52?round(b*.5):0,ii=i-e;if(ii<0||ii>=L.w)return NONE;const k=L.d[j*L.w+ii];if(j>20&&j<40&&up>.1&&(f>0?ii>22:ii<5))return NONE;return k;});
    if(up>.02){const S=MAT[p.shirt][0],sx=PX+p.sh[0]-x0+b-f*3,sy=PY+p.sh[1]-y0-1,pump=u>.3?abs(sin((u-.3)*6.5)):1,a=lerp(1.1,-1.0,up*(.6+.4*pump)),x2=sx+f*cos(a)*11,y2=sy+sin(a)*13,x3=x2+f*cos(a-.15)*10,y3=y2+sin(a-.15)*12;thick(sx,sy,x2,y2,6.4,S+2,5.4);thick(x2,y2,x3,y3,5.4,S+2,4);thick(sx,sy,x2,y2,4,S+5,3.6);thick(x2,y2,x3,y3,3.6,S+5,2.4);disc(x3+f,y3-1,2,WO+6);thick(x3+f,y3-1,x3+f*3,y3-6,1.4,WO+6);}}};
// the opening, squashed toward its line as it shuts. h: 1 as painted
const opening=(R,X,Y,h,t)=>{const[cx,cy]=R.o.c,r=RISE.indexOf(R.o);if(R.real&&r<2){const S=R.gap,B=r?33:13;for(let y=-ceil(B*h)-1;y<=ceil(B*h)+1;y++){const sy=round(y/h);if(abs(sy)>B)continue;for(let x=0;x<192;x++){const c=S.d[(cy+sy)*192+x];if(c!==NONE)px(X+x,Y+cy+y,isHot(c)||c===BLACK||lum(c)<14?c:mp(NIGHT[1](),c));}}}
  if(!R.real||r>=1)lens(X+cx,Y+cy,r===1?35:R.o.hw,R.o.lens*h*(r===1?.7:1),t,1);};
const drawUp=(r,X,Y,t)=>{const R=ROOM(r),o=R.o,[cx,cy]=o.c,w=t-TT.snap[r],reach=w<0?-1:w*300,GX=X+cx,GY=Y+cy,sm=!O.still;
  bl(R.L,X,Y);
  // the ball of mirrors, and its spots going round the walls
  if(o.ball&&w>.1){const[x,y,q]=o.ball;for(let k=0;k<64;k++){const a=k*2.4+t*1.3,d=20+R2(k,983)*92,xx=X+x+cos(a)*d,yy=Y+y+22+sin(a)*d*.7;if(yy>Y+14&&yy<Y+166&&abs(xx-X-96)<86)lite(xx,yy,4,3,4.5,.1,.3);}for(let k=0;k<26;k++){const a=R2(k,980)*TAU,d=sqrt(R2(k,981))*(q-1),n=floor(t*12+k*1.7);if(R2(n,k)>.4)rc(X+x+cos(a)*d,Y+y+sin(a)*d,1,1,R2(n,k)>.7?WHITE:HO+6);}star(X+x-3,Y+y-3,4+floor(t*7)%4);}
  for(const[x,y,q]of o.lamps)flare(X+x,Y+y,q,w-hypot(x-cx,y-cy)/300,o.k==='crypt'?.9:.75);
  wave(X,Y,192,192,GX,GY,reach,1,0);
  // small lights burn, or catch as the ring goes by
  for(let k=0;k<o.flames.length;k++){const[x,y]=o.flames[k],u=w-hypot(x-cx,y-cy)/300,b=floor(t*12+k*3.7)%3;if(u<0){if(b)px(X+x,Y+y,RE+4);continue;}const h=round(2+5*exp(-u*5)+(b===1?1:0));rc(X+x-1,Y+y-h+2,3,h-1,OR+5);rc(X+x-(b===2?1:0),Y+y-h,1,h,HO+6);px(X+x,Y+y,WHITE);}
  // the red light, before
  if(w<.05){const br=O.still?.5:.5+.5*sin(t*6),pre=sg(w,-.28,-.04);lite(GX,GY,o.hw*1.7,34+pre*16,2+br+pre*2.4,.4,1,redder);opening(R,X,Y,w<0?1+.05*sin(t*5)+pre*.45*(1-sg(w,-.05,0)):lerp(1,.25,sg(w,0,.05)),t);}
  for(const p of R.who)person(r,p,X,Y,t,w,reach);
  // shut: a white bar that overshoots the lane, sparks thrown out of both ends, then only paint
  if(w>=0){const hw=o.hw,y=Y+cy;if(w>.05){const g=w<.12?2:w<.22?1:0,ov=round(lerp(26,0,sg(w,.05,.4)));if(w<.36&&sm){rc(GX-hw-ov,y-g,hw*2+ov*2+1,g*2+1,w<.12?WHITE:HO+7);if(g)rc(GX-hw+4,y-g-1,hw*2-8,g*2+3,HO+6),rc(GX-hw,y-g+1,hw*2,g*2-1,WHITE);}else for(let x=-hw;x<=hw;x++)px(GX+x,y,w<.6?RE+6:R2(x>>1,r+50)<.12&&r<2?RE+2:RE+4),px(GX+x,y+1,RE+(w<.6?4:2));}
    if(sm&&w<.7)for(let k=0;k<44;k++){const s=k%2?1:-1,v=60+R2(k,r+60)*170,a=-R2(k,r+61)*1.5,u=w/.7,x=GX+s*(hw*R2(k,r+62)+v*w*cos(a)),yy=y+v*w*sin(a)*.8+w*w*200;if(R2(k,r+63)>u)rc(x,yy,u<.3?2:1,1,u<.25?WHITE:u<.55?HO+6:RE+5);}}};
// ---------- 1. black water: one spark goes out, one pin lights, then thousands. Then they lift ----------
// a plain of pins standing in black water to the horizon, in lane-like depth: a pin 42 high at depth 1
const PLAIN=()=>keep('plain',()=>{const a=[];for(let j=0;j<64;j++){const Z=-.38+j*.5+(j>24?(j-24)*(j-24)*.022:0),n=ceil(100*(Z+1)/42)+2;for(let i=-n;i<=n;i++){const h=R3(i,j,1),X=(i+(j&1)*.5)*42+(h-.5)*14,z=Z+(R3(i,j,2)-.5)*.16;if(Z<3.1&&abs(X)<(Z<1.2?66:78))continue;a.push({X,Z:z,d:hypot(X/40,z-1),k:floor(R3(i,j,4)*14),q:floor(R3(i,j,3)*997),r:R3(i,j,5),near:z<3.4});}}a.sort((p,q)=>q.Z-p.Z);return a;});
// yours: the pin that lights first, your ball, and your rack in its triangle behind
const CREW=[{f:1,X:0,Z:1}].concat([0,1,2,3,4,5,6,7,8,9].map(i=>{const r=i<1?0:i<3?1:i<6?2:3,c=i-[0,1,3,6][r];return{i,r,X:(c-r/2)*42*(1+r*.1),Z:1.5+r*.36};}));
const camAt=t=>{const u=smooth(sg(t,TT.ball-.3,TT.full+.1)),rs=max(0,t-TT.lift-.35);return{z:lerp(.36,-.95,u),h:lerp(98,158,u)+pow(rs,2.6)*85,y:lerp(86,120,u)+ei(sg(t,TT.lift+.3,TT.lift+2.3))*330};};
const altAt=(d,r,t)=>{const a=t-TT.lift-min(.8,d*.04)-r*.3;return a<0?0:a*16+pow(a,2.6)*150;};
const litAt=p=>TT.wave+pow(p.d/36,.62)*1.15+p.r*.05;
const SKY=()=>keep('sky',()=>{const a=[];for(let i=0;i<430;i++){const d=R1(i+3500);a.push({x:R1(i+3501)*216-18,y:-R1(i+3502)*230,z:d,n:d<.6?2:d<.86?4:d<.96?7:11,a:R1(i+3503)*TAU,w:(R1(i+3504)-.5)*.7,k:floor(R1(i+3505)*14),r:R1(i+3506)});}return a.sort((p,q)=>p.n-q.n);});
const ribs=()=>keep('ribs',()=>{const P=PICK('abyss',192,256),L=mk(BW,256,PADX,0),D=lum(P.d[100*192+96]);for(let y=0;y<256;y++)for(let x=0;x<192;x++){const c=P.d[y*192+x],e=(noise(y*.11,3920)-.5)*22;if(x>48+e&&x<144+e*.7||lum(c)<14||lum(c)>150)continue;if(y>74&&y<112&&x>33&&x<158&&lum(c)>95)continue;if(x+4<BW)L.d[y*BW+x+4]=c;}return L;});
const GLOOM=[()=>grade('n0',.22,.22,.34,.45),()=>grade('n1',.42,.4,.52,.6),()=>levels(0),()=>grade('dusk',1.25,1.05,.95,1.1,8)];
const projAt=C=>(X,Z,alt)=>{const z=Z-C.z;return[90+X/z,C.y+(C.h-alt)/z,1/z];};
const DARK=t=>{const C=camAt(t),yh=round(C.y),proj=projAt(C);
  const glow=sg(t,TT.wave+.5,TT.full+.3)*3;
  // the ribs of the place, found by the light of the pins
  if(glow>.4){const g=min(3,floor(glow)),R=ribs(),y0=yh-216+(yh-120)*.1;bl(R,0,y0,GLOOM[g]());if(y0>-60)bl(R,0,y0-256,GLOOM[g]());}
  // the hanging ones, all the way up. They fall behind slowly: you climb faster
  const S=SKY(),rise=max(0,yh-120);for(const p of S){const tl=TT.full-.55+(-p.y/230)*.55+p.r*.15,u=t-tl;if(u<0)continue;const y=yh-6+p.y+rise*(p.z*.9-.25)*1.0,x=90+(p.x-90)*(1+rise*.0016*p.z)+sin(t*.5+p.a)*2;if(y<-60||y>(rise>20?360:yh-4))continue;mini(x,y,p.n+(rise>60&&p.n>6?p.z*4:0),p.a+t*p.w,p.k,u<.1?1:2);}
  // water: a thin line of the far shore, and rings
  if(t<TT.lift+1.5){if(glow>0)for(let x=-10;x<190;x++)if(bay(x,yh)<glow/4)px(x,yh,glow>2?BL+3:BL+1);}
  const ringAt=(X,Z,w,v,c,n=2)=>{const[sx,sy,k]=proj(X,Z,0);for(let i=0;i<n;i++){const R=(w*v-i*13)*k;if(R>2&&w*v<230)pool(sx,sy,R,.27,c,sg(w*v,60,230));}};
  // the plain. Far ones are points of light, nearer ones are pins, the nearest wear their own art
  const P=PLAIN(),spark=t<TT.out?sparkAt(t):null;
  // their light on the water, in broken strokes, the way a town's lies on a harbour
  if(glow>.5&&t<TT.lift+1.6)for(let i=0;i<170;i++){const x=R1(i+3620)*200-10,k=floor(R1(i+3621)*14),y0=yh+6+R1(i+3622)*34,n=50+R1(i+3623)*120*(C.h/150),u=t-TT.wave-.7-R1(i+3624)*.6,g=1-sg(t,TT.lift+.5,TT.lift+1.6);if(u<0)continue;const c=R1(i+3625)<.5?HO+3:DRESS[k][1];for(let y=y0+20;y<y0+n*min(1,u*2)*g;y+=2){const f=(y-y0)/n,q=floor(t*6+i)+round(y);if(R2(q,i)<f*.8+.1)continue;const w=1+floor((y-yh)*.022*(1+R2(q,i+1)));rc(x+sin(y*.22+t*2.6+i)*(1+(y-yh)*.018),y,w,1,f<.3?c:f<.65?c-1:max(c-2,c&~7));}}
  for(const p of P){const alt=altAt(p.d,p.r,t),z=p.Z-C.z;if(z<.62)continue;const k=1/z,x=90+p.X*k;if(x<-24||x>204)continue;const bob=p.near?sin(t*1.7+p.q)*1.1:0,y=C.y+(C.h-alt)*k+bob*k,n=42*k,u=t-litAt(p);if(y-n>360||y<-60)continue;const wy=C.y+C.h*k;
    if(u<0){if(!p.near)continue;const sd=spark?1-hypot(x-spark[0],(y-n/2)-spark[1])/46:0;if(n>13&&(sd>.1||u>-.0)){bl(pinq(anyK(p.q),0,0,k),x,y-n/2,sd>.1?into(RE,0,1+round(sd*4)):flat(BLACK));}
      else if(n>7&&t>TT.first&&hypot(x-90,y-190)<70)bl(small(round(n*.95),0,0,0),x,y-n/2);continue;}
    const a=alt>3?sin(p.q+alt*.02)*min(1,alt/90)*1.6*(p.r-.3):sin(t*1.7+p.q)*.05,fl=u<.09;
    const far=n<2.4?2:n<6?1:0;if(far&&p.r*1.2>[0,.62,.5][far])continue;
    if(far===2){const tw=(floor(t*3)+p.q)%7===0;px(x,y-1,fl?WHITE:u<.3?HO+6:p.r<.42?HO+(tw?6:n>1.4?4:3):DRESS[p.k][1]-(tw?0:1));continue;}
    if(n<14.5){const m=min(14,round(n));if(alt<60&&n>4)bl(small(max(3,m-2),Pi,p.k,1),x+(floor(t*4+p.q)%3===0?1:0),wy+n*.42);bl(small(m,a,p.k,2),x,y-n/2,fl?HOT_():far?levels(-2):n<9?levels(-1):null);if(fl&&n>6)star(x,y-n*.6,2);continue;}
    const id=anyK(p.q);if(alt<70)flipped(pinq(id,0,0,k),x,wy+2-round(n*.5),levels(-3),t,2);
    bl(pinq(id,a,alt>90?[-.6,0,.6][p.q%3]:0,k),x,y-n/2,fl?HOT_():u<.2?levels(1):null);}
  // rings: the spark's, the first pin's, then the wave's
  if(t>TT.out&&t<TT.first+1)ringAt(0,.93,t-TT.out,60,t<TT.out+.5?RE+3:VO+3,1);
  if(t>TT.first&&t<TT.first+3)ringAt(0,.98,t-TT.first,64,WT+6,3);
  if(t>TT.wave&&t<TT.wave+1)ringAt(0,1.2,t-TT.wave,260,CR+6,2);
  if(t>TT.lift&&t<TT.lift+1.6)for(let i=0;i<15;i++){const X=(R1(i+3600)-.5)*330,Z=.7+R1(i+3601)*3,w=t-TT.lift-.3-R1(i+3602)*.5;if(w>0&&w<.9)ringAt(X,Z,w,46,w<.4?WT+6:BL+2,1);}
  if(t<RIDE0){flow(t,0);flow(t,1);crewDark(t,C,proj);flow(t,2);flow(t,3);}
  if(spark){const[x,y,r]=spark;lite(x,y,30*r,30*r,2.4,.5,1,redder);if(r>.55)for(let i=-round(9*(r-.55)*2.2);i<=9*(r-.55)*2.2;i++){px(x+i,y,HO+5);}rc(x-1,y,3,1,RE+6);px(x,y,WHITE);px(x,y-1,HO+6);px(x,y+1,RE+5);
    for(let i=1;i<9;i++){const b=sparkAt(t-i*.05);if(b&&R2(i,floor(t*20))>.3)px(b[0]+sin(i*2+t*9)*1.4,b[1]-1,RE+max(2,6-i));}}};
const sparkAt=t=>{if(t<0)t=0;const u=sg(t,.35,TT.out),y=lerp(46,198,u*u*.55+u*.45);return[90+sin(t*3.1)*7*u*(1-u)*2.2,y,lerp(1,.45,sg(t,0,.8))];};
// where the ball and the pins of yours go once they are off the water: they keep these places all the way up
const orbit=(i,t)=>{const a=t*1.15+i/10*TAU,b=i%2;return[cos(a)*(b?62:47),sin(a)*(b?21:14)+(b?-10:12)+sin(t*2.1+i*1.9)*5,sin(a)];};
const crewDark=(t,C,proj)=>{const L=[],go=t-TT.lift;
  const place=(X,Z,i,del)=>{const w=go-del,[x0,y0,k0]=proj(X,Z,0),y=C.y+(C.h-0)*k0,e=smooth(sg(w,.1,1.25));return{w,x0,y0,k0,e};};
  CREW.forEach((c,n)=>{const lt=c.f?TT.first:TT.rack[c.r]+(c.i-[0,1,3,6][c.r])*.035,u=t-lt,del=c.f?0:.12+c.r*.12,P=place(c.X,c.Z,n,del),fa=-t*1.7+2.2,hero=c.f?[cos(fa)*26,-34+sin(fa)*7+sin(t*3)*3,-.2]:orbit(c.i,t),k=lerp(P.k0,c.f?.8:.62+.2*hero[2],P.e),wob=P.w>0&&P.w<1.2?sin(P.w*9)*1.5*(1-P.w/1.2):0,lift=P.w>0?eo(sg(P.w,0,.7))*9*(1-P.e):0;
    const hx=90+hero[0],hy=heroY(t)+hero[1],x=lerp(P.x0,hx,P.e)+wob,y=lerp(P.y0-21*P.k0-lift-(P.w>0?P.w*8:0),hy,P.e)+(go<0?sin(t*1.7+n*2)*1.1*P.k0:0);L.push({z:lerp(-c.Z,hero[2]*.4,P.e),d(){
      const id=c.f?freeK(0):rackK(c.i),ang=P.e*(c.f?cos(fa)*.3:cos(t*1.15+c.i/10*TAU)*.42+sin(t*2.7+c.i)*.12)+(go<0?sin(t*1.7+n)*.04:0),pit=round(P.e*(c.f?.2:sin(t*1.3+c.i)*.4)/.27)*.27,L=pin3(id,ang,pit,0,k);
      if(u<0){const s=t<TT.out?sparkAt(t):null,sd=s?1-hypot(x-s[0],y-s[1])/64:0,ft=c.f?0:sg(t,TT.first+.05,TT.first+.4);if(sd>.08)blrim(L,x,y,into(RE,0,1+round(sd*2)),s[0]<x?-1:1,RE+min(6,2+round(sd*5)),-1);else blrim(L,x,y,flat(BLACK),x<90?1:-1,ft>0&&abs(c.X)<100?WA+3:VO+(t<TT.first?1:2),1);return;}
      if(go<1.2)flipped(L,x,P.y0+2-round(21*P.k0)+(go>0?go*30:0),levels(-3),t,2.4,go>0?-go:0);
      bl(L,x,y,u<.08?HOT_():u<.22?EDGE():null);if(c.f&&u<2.2)lite(x,y,54,60,1.4*(1-sg(u,1.5,2.2))+2*exp(-u*4),.5);
      if(u<.45&&!O.still)star(x-3*k,y-14*k,round((c.f?13:7)*(1-u/.45)));}});});
  // the ball: the first pin's light finds one side of it, then all of it
  {const u=t-TT.ball,P=place(-44,1.12,0,.05),r=lerp(15*P.k0,15,P.e),x=lerp(P.x0,90,P.e),y=lerp(P.y0-r-(P.w>0?eo(sg(P.w,0,.7))*7:sin(t*1.7)*1),heroY(t),P.e);L.push({z:lerp(-1.12,0,P.e),d(){const B=ball3(round(r),go>0?-go*go*1.2:0,-.4+max(0,go)*.5,RE);if(u<0){const s=t<TT.out?sparkAt(t):null,sd=s?1-hypot(x-s[0],y-s[1])/74:0;if(sd>.05)blrim(B,x,y,into(RE,0,2),1,RE+3+round(sd*3),-1);else blrim(B,x,y,flat(BLACK),1,t>TT.first?RE+min(5,2+floor((t-TT.first)*6)):VO+1,0);return;}
      if(go<1)flipped(B,x,P.y0+2-round(r)+(go>0?go*30:0),levels(-3),t,2.4,go>0?-go:0);bl(B,x,y,u<.1?EDGE():null);}});}
  L.sort((a,b)=>a.z-b.z).forEach(o=>o.d());};
// ---------- 2 and 3. Up, through every alley, deepest first. The rock is the fall's own ----------
const FP=392,SN=TT.snap,CT=[9.4,11.1,12.6,13.82,14.82];   RIDE0=TT.lift+1.1;   // CT: when each room is in the middle of the picture, a moment after its line shuts
// how far up, in rooms: 0 at the stones, 4 at the seventies. Slow as each line shuts, a rush between
const riseAt=t=>{const f=u=>{const a=u*u*u,b=(1-u)*(1-u)*(1-u);return .2*u+.8*a/(a+b);};if(t<CT[0]){const u=(t-RIDE0)/(CT[0]-RIDE0);return u<0?-1.5:-1.5+1.5*(.13*u+.87*u*u*u/(u*u*u+(1-u)*(1-u)*(1-u)*(1-u*.3)));}for(let i=0;i<4;i++)if(t<CT[i+1])return i+f((t-CT[i])/(CT[i+1]-CT[i]));const u=(t-CT[4])/(TT.hit-CT[4]);return 4+.2*u+.63*u*u*u;};
const depth=t=>(4.5-riseAt(t))*FP;
const speed=t=>(depth(t-.02)-depth(t+.02))/.04;
// your ball: pressed low when it speeds up, thrown high when it slows
const heroY=t=>{if(t<TT.lift)return 150;const a=(speed(t+.1)-speed(t-.14))/.24,k=sg(t,TT.lift,TT.lift+1.6),e=sg(t,RIDE0+.3,RIDE0+1);return 150-20*smooth(k)+e*cl(a*.012,-34,30)+sin(t*2.3)*3-ei(sg(t,TT.hit-.25,TT.hit))*22;};
const UPS=[0,1,2,3,4].map(i=>4-i);
// the crowd of pins that rises with you. Two depths behind, one beside, and a few huge ones close to the glass
const FLOW=()=>keep('flow',()=>{const a=[];for(let i=0;i<122;i++){const c=i<80?0:i<110?1:i<119?2:3,h=R1(i+3700);a.push({c,x:c===3?(i&1?-12+h*18:174+h*18):c===2?(i&1?4+h*44:132+h*44):90+(h-.5)*(c?170:190),y:R1(i+3701)*520,v:[.55,.8,1.15,1.9][c]*(.85+R1(i+3702)*.3),n:[5+floor(R1(i+3703)*4),11+floor(R1(i+3703)*6),.62+R1(i+3703)*.22,1.55+R1(i+3703)*.35][c],a:R1(i+3704)*TAU,w:(R1(i+3705)-.5)*[3,3.4,3.2,2.2][c],k:floor(R1(i+3706)*14),q:floor(R1(i+3707)*997)});}return a;});
const flow=(t,c,m)=>{const T0=TT.lift+.6,W=t-T0,den=sg(t,T0,T0+1.6),cam=depth(T0)-depth(t);if(W<0)return;for(const p of FLOW()){if(p.c!==c||R1(p.q+9)>den)continue;
  // they climb at their own steady pace; the camera's rush and rest make them stream or hang
  const run=W*250*p.v-cam*(.32+.1*p.c)*(p.c===3?1.2:1),y=((p.y-run)%560+560)%560-120,x=p.x+sin(W*1.3+p.q)*(4+3*p.c),a=p.a*.25+sin(W*p.w+p.a)*(.7+.3*p.c)*(p.q%3?1:3);
  if(c<2)mini(x,y,p.n,a,p.k);else{const L=pinq(c===3?['plain','red','house'][p.q%3]:anyK(p.q%12),a,[-.7,0,.7][p.q%3],p.n);if(c===3)blrim(L,x,y,levels(-2),x<90?1:-1,HO+5,-1);else bl(L,x,y,m);}}};
// pins out of the open line and up the lane, thrown wide as they come
const pour=(r,X,Y,t)=>{const o=RISE[r],cx=X+o.c[0],cy=Y+o.c[1],t0=SN[r]-.95;for(let i=0;i<96;i++){const b=t0+i*.0104,w=t-b;if(w<0||w>1.15)continue;const s=(R2(i,r+70)-.5)*2,z=1+w*w*2.6,x=cx+s*o.hw*.8*(1+w*1.9)+sin(w*5+i)*3,y=cy-w*(45+R2(i,r+71)*110)-w*w*170+(1-min(1,w*6))*3,n=min(30,(5+R2(i,r+72)*3)*z),a=s*w*2.4+sin(i+w*7)*.5;if(y<-70||y>340)continue;if(n<17)mini(x,y,n,a,floor(R2(i,r+73)*14),w<.06?1:2);else bl(pinq(anyK(i%12),a,[-.7,0,.7][i%3],n/42),x,y);}};
const crew=(t,m)=>{const Y=heroY(t),L=[],v=speed(t),lean=cl((speed(t+.05)-speed(t-.05))/2600,-.5,.5);
  for(let i=0;i<10;i++){const[x,y,z]=orbit(i,t),dy=-z*4+cl(v*.006,0,12)*(1-z)*.6;L.push([z*.4,()=>bl(pin3(rackK(i),cos(t*1.15+i/10*TAU)*.42+sin(t*2.7+i)*.12,round((sin(t*1.3+i)*.4+lean*.5)/.27)*.27,0,round((.62+.2*z)*20)/20),90+x,Y+y+dy,z<-.55?levels(-1):null)]);}
  const F=min(4,kindsOf(O.freed,['plain']).length);for(let i=0;i<F;i++){const a=-t*1.7+i/F*TAU+2.2;L.push([sin(a)*.3-.05,()=>{const x=90+cos(a)*26,y=Y-34+sin(a)*7+sin(t*3+i)*3+(i?(1-eo(sg(t,TT.lift+1.7,TT.lift+2.6)))*220:0);bl(pin3(freeK(i),cos(a)*.3,.2,0,.8),x,y);if(floor(t*9+i*3)%7===0)star(x-4,y-9,3);}]);}
  L.push([0,()=>{const B=ball3(15,-t*3.4,t*.7,RE);bl(B,90,Y,m);if(v>420&&!O.still)for(let i=0;i<14;i++){const x=90-14+i*2.1,n=(v-420)*.02*(.4+R2(i,floor(t*24)));rc(x,Y+sqrt(max(0,225-(x-90)*(x-90)))+2,1,n,i%3?HO+5:RE+5);}}]);
  L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());};
// the underside of the league's own lane: joists, boards, and the light through the gaps
const UNDER=()=>keep('under',()=>{const L=mk(BW,300,PADX,300);on(L,()=>{rc(-10,-300,BW,300,BLACK);for(let b=0;b<11;b++){const x=-10+b*19;for(let y=-300;y<0;y++)for(let i=0;i<18;i++){const v=noise2((x+i)*.5,y*.05,b+3800);px(x+i,y,i===0?RE+5:i===17?RE+3:WA+cl(floor(1.4+v*3+(i<3?1:0)+(y>-6?1:0)),0,5));}}
  for(const y of [-24,-96,-168]){rc(-10,y,BW,15,WA+1);rc(-10,y,BW,2,WA+4);rc(-10,y+13,BW,2,BLACK);for(let b=0;b<11;b++){px(b*19-2,y+7,ST+5);px(b*19+4,y+7,ST+5);}}});return L;});
const STONY=()=>keep('stony',()=>{const S=strata(5),L=mk(S.w,S.h+60,S.ox,0);for(let x=0;x<S.w;x++){const n=round(18+30*noise(x*.07,3900)+14*noise(x*.33,3901));for(let y=0;y<S.h+n-30;y++){const c=S.d[min(S.h-1,y%S.h)*S.w+x];L.d[y*L.w+x]=y>S.h+n-33?VO+4:c===BLACK?VO+1:c;}}return L;});
const RIDE=t=>{const D=depth(t),v=speed(t),p=riseAt(t),sm=!O.still,dx=sm?round(sin(p*2.1)*4):0;
  // while the rock is not here yet, the dark goes on below it
  const yR=5*FP-D+150-125;if(yR<340&&t<TT.lift+3)DARK(t);
  for(let k=0;k<=5;k++){const y=k*FP-D+150-125;if(y>-330&&y<360)bl(k===5?STONY():strata(k),dx*.5,y,k<5&&t>SN[4-k]+.25?levels(1):null);}
  const yU=-125-D+150;if(yU>-60){bl(UNDER(),0,yU);const g=sg(yU,-40,140);lite(90,yU,150,60+90*g,1+3*g,.5);}
  flow(t,0);
  for(let r=0;r<5;r++){const Y=round((4.5-r)*FP-D+150-96);if(Y>-200&&Y<360){drawUp(r,-6+dx,Y,t);pour(r,-6+dx,Y,t);}}
  flow(t,1);
  // the smear between rooms, upward
  if(v>760&&sm){const S=FB.d,n=min(18,round((v-760)/60));for(let x=0;x<BW;x++){const w=2+floor(R1(x>>1)*n);for(let y=0;y<BH-1;y++)if((y+(R1((x>>1)+40)*w|0))%w)S[y*BW+x]=S[max(0,y-1)*BW+x];}}
  for(let k=0;k<5;k++){const y=(k+.5)*FP*1.6-D*1.6+150-230;if(y>-460&&y<360)bl(near(k),0,y);}
  if(t>TT.lift+1.9)crew(t);else{const C=camAt(t);crewDark(t,C,projAt(C));}flow(t,2);flow(t,3);
  if(v>900&&sm)for(let i=0;i<22;i++){const x=R2(i,3950)*200-10,n=(v-700)*.05*(.5+R2(i,3951)),y=((R2(i,3952)*700+t*2600*(1+R2(i,3953)*.5))%700)-200;rc(x,y,1,n,i%3?CS+5:CR+6);}
  if(v>700){const k=floor(t*24);E.sx=round((R2(k,7)-.5)*3*sm);}
  for(const s of SN)if(t>=s&&t<s+.6)shake(t-s,5,8,3);};
// ---------- 4. the league hall: a held breath, the burst, and the boards going down like keys ----------
const HX=-6,HY=24,LX=93,LY=HY+202;   // the picture's corner, and the middle of the red line on the screen
// the board over the lane: bulbs, and a row of pins lit one after another. No words
const signCv=(n,on)=>keep('sign'+n+on,()=>{const L=mk(69,36);on_(L,()=>{rc(0,0,69,36,WA+0);rc(1,1,67,34,WA+1);rc(3,3,63,30,BLACK);for(let i=0;i<5;i++)bl(small(20,0,[0,2,1,2,0][i],i<n?2:1),11+i*12,18,i<n?null:levels(-2));for(let i=0;i<34;i++){const u=i/34*210,p=u<69?[u,0]:u<105?[68,u-69]:u<174?[174-u,35]:[0,210-u];px(p[0],p[1],!on?WA+3:(i+n)%3?GO+3:HO+7);}});return L;});
const on_=(L,f)=>on(L,f);
// the hall itself. s: crowd 0..1 how wild, gone (seats empty), sign, sway, spots
const hallUp=(t,s)=>{const H=HALL();bl(H.L,HX,HY);
  if(!s.gone)for(let i=0;i<22;i++){const a=(i<11?i*6:126+(i-11)*6),hop=s.crowd?abs(sin(t*(6.2+R1(i)*2.2)+R1(i+40)*6))*(1.5+R1(i+80)*5)*s.crowd:0;blx(H.crowd,HX+(s.crowd?round(sin(t*4+i)*.8):0),HY-round(hop),a,a+6+(i===10||i===21?6:0),0,H.crowd.h);}
  if(!s.gone&&s.crowd>.3)armsUp(t,s.crowd);
  if(H.real){for(let a=0;a<192;a+=4)blx(H.trim,HX,HY+round((sin(t*1.5+a*.05)+sin(t*2.3+a*.11)*.5)*1.1*(s.sway||0)*min(1,abs(a-96)/60)),a,a+4,0,46);if(s.crowd)H.bulbs.forEach(([x,y],i)=>{if((i+floor(t*7))%3===0)star(HX+x,HY+y,1,WHITE,WHITE);});}
  bl(signCv(s.sign===undefined?0:s.sign,s.sign>0),HX+62,HY+34);};
// arms, hats and scarves over the heads of the crowd
const armsUp=(t,k)=>{for(let i=0;i<30;i++){const left=i%2,m=R1(i+4000)*52+5,x=(left?m:185-m)+HX,y=HY+84+m*.55+R1(i+4001)*30-abs(sin(t*(6+R1(i+4002)*2)+i))*7*k,a=-1.57+sin(t*(7+R1(i+4003)*3)+i)*.45,n=6+R1(i+4004)*5,x2=x+cos(a)*n,y2=y+sin(a)*n;ln(x,y,x2,y2,CA+1);ln(x+1,y,x2+1,y2,BLACK);if(i%5===0){rc(x2-2,y2-2,5,2,[RE,GO,TE,CR,PI,OR][i/5|0]+4);rc(x2-1,y2-4,3,2,[RE,GO,TE,CR,PI,OR][i/5|0]+5);}else if(i%5===1){for(let j=0;j<9;j++)px(x2+j*(left?1:-1),y2+round(sin(t*9+j*.8+i)*1.6),(j>>1)%2?CR+6:RE+4);}else px(x2,y2,WO+4);}};
const popLights=(t,n,k=1)=>{for(let i=0;i<n;i++){const q=t*3.4+R1(i)*9,j=floor(q),u=q%1;if(u>.32)continue;const side=R3(i,j,3)<.5,mx=R3(i,j,4)*54+4,x=HX+(side?mx:191-mx),y=HY+76+mx*.62+R3(i,j,5)*40;lite(x,y,14,12,2.4*k);star(x,y,u<.14?4:2,WHITE,CR+7);}};
// two beams that follow whatever is flying
const beams=(t,k)=>{if(O.still)return;for(const s of [-1,1]){const x0=93+s*57,y0=HY+42,a=sin(t*1.9+s*1.2)*44;shaft(x0,y0,3,93-s*10+a,y0+190,17,1.5*k);}};
const BOARDF=(t)=>{const w=t-TT.burst;return(i,part)=>{const c=abs(i-9)/9;
    if(w<0){const q=t-TT.hit,tr=sg(q,.18,.85);return max(0,sin(q*34+i*2.3))*3.2*tr*tr*(part?1:.8)+(i===7&&q>.32&&q<.5?6*sin((q-.32)/.18*Pi):0)+(i===12&&q>.5&&q<.64?8*sin((q-.5)/.14*Pi):0);}
    const set=.95+(i/18)*.72+part*.05,up=(20+R2(i,4100+part)*40)*(1-c*.35);if(w<set)return up*min(1,w*22)*(.82+.18*sin(w*(17+R2(i,4102)*8)+i))*(1-.25*sg(w,.3,set));
    const u=(w-set)/.16;if(u<1)return up*.75*(1-u*u);const v=w-set-.16;return max(0,9*exp(-v*9)*abs(sin(v*22)));};};
// the boards as keys: each hinged at its far end and thrown up at the red line. What shows under them is hot
const keysUp=(L,f)=>{for(let i=0;i<KEYS;i++){const a=KX+i*KW,b=a+KW;for(const part of [0,1]){if(!part&&(a<-.545||b>.335))continue;const h=f(i,part);if(h<.6)continue;const ya=part?204:129,yb=part?306:199,at_=y=>{const k=y-HVY,q=part?1-sg(y,204,300):sg(y,129,199);return h*q*(part?1.05:.95);};
    const x0=y=>round(HVX+a*(y-HVY)),x1=y=>part?min(round(HVX+b*(y-HVY)),x1cap(y)):round(HVX+b*(y-HVY));
    // the hole it left
    for(let y=part?ya:yb-40;y<=(part?ya+46:yb);y++){const d=part?y-ya:yb-y,w=x1(y)-x0(y);if(w>0&&d<h*1.5)rc(HX+x0(y),HY+y,w,1,d<h*.35?HO+5:d<h*.7?RE+5:d<h*1.1?RE+3:RE+1);}
    let last=null;for(let y=yb;y>=ya;y--){const X0=x0(y),X1=x1(y);if(X1<=X0)continue;const Y=round(y-at_(y)),Y1=last===null?Y+1:max(Y+1,last);if(last!==null&&Y>=last&&!part)continue;for(let yy=Y;yy<Y1;yy++){const ry=HY+yy+T.oy;if(ry<0||ry>=T.h)continue;for(let x=X0;x<X1;x++){const rx=HX+x+T.ox;if(rx<0||rx>=T.w)continue;let c=L.d[(y+L.oy)*L.w+x+L.ox];if(x-X0<(h>9&&X1-X0>5?2:1))c=mp(levels(-3),c);else if(h>6&&(i%2))c=mp(levels(-1),c);T.d[ry*T.w+rx]=c;}}last=Y;}
    // its sawn end
    const ye=part?ya:yb,n=round(at_(ye)),X0=x0(ye),X1=x1(ye);if(part){rc(HX+X0,HY+ye-n-1,X1-X0,1,WO+7);rc(HX+X0,HY+ye-n-3,X1-X0,2,WA+2);}else if(n>1){rc(HX+X0,HY+ye-n+1,X1-X0,4,WA+3);rc(HX+X0,HY+ye-n+1,X1-X0,1,WO+7);}}}};
const FOUNT=()=>keep('fount',()=>{const a=[];for(let i=0;i<560;i++){const s=(R1(i+4200)-.5)*2,z=.5+R1(i+4201)*R1(i+4202)*1.6;a.push({b:i<230?R1(i+4203)*.1:.05+R1(i+4203)*R1(i+4213)*1.75,x:s*48,vx:s*50+(R1(i+4204)-.5)*150,vy:-(250+R1(i+4205)*250)*(.8+z*.3),z,n:5+z*7,a:R1(i+4206)*TAU,w:(R1(i+4207)-.5)*16,k:floor(R1(i+4208)*14),q:floor(R1(i+4209)*12),i});}return a.sort((p,q)=>p.z-q.z);});
const fountain=(t,front)=>{const w=t-TT.burst;if(w<0)return;for(const p of FOUNT()){if((p.z>.95)!==front)continue;const u=w-p.b;if(u<0||u>3.4)continue;const grow=1+u*.42*p.z,x=LX+p.x+p.vx*u,y=LY+p.vy*u+(310*p.z**.5)*u*u,n=p.n*grow;if(y>345||y<-70||x<-24||x>204)continue;if(p.vy+620*u*p.z**.5>0&&y>LY+4+(p.z-.5)*50)continue;if(n<16)mini(x,y,n,p.a+u*p.w,p.k,u<.05?1:2);else bl(pinq(EVERY[p.q],p.a+u*p.w*.6,[-.7,0,.7][p.i%3],min(1.6,n/40)),x,y,u<.06?HOT_():null);}};
const cupAt=t=>{const L=TT.cup,w=t-L;// down out of the rafters end over end; it lands on its foot, hops twice, rings
  if(w<0){const u=-w;return{y:-(u*140+u*u*560),a:u*9.5,x:-u*26};}const h=w<.34?26*4*(w/.34)*(1-w/.34):w<.54?9*4*((w-.34)/.2)*(1-(w-.34)/.2):0;return{y:-h,a:w<.34?-.34*sin(w/.34*Pi):.22*exp(-(w-.34)*5)*sin((w-.34)*24),x:0};};
const cupPic=()=>keep('cupP',()=>{const H=HALL();if(!H.real){const c=cup(),o=mk(c.w,c.h);for(let y=0;y<43;y++)for(let x=0;x<28;x++)o.d[y*c.w+x]=c.d[min(c.h-1,y*2+1)*c.w+min(c.w-1,x*2)];return{L:{...o,ox:14,oy:43},x:165,y:182};}
  const s=H.cup;let x0=999,x1=0,y0=999,y1=0;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(s.d[y*s.w+x]!==NONE){x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);}const w=x1-x0+1,h=y1-y0+1,L=mk(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)L.d[y*w+x]=s.d[(y+y0)*s.w+x+x0];L.ox=w>>1;L.oy=h;return{L,x:x0+(w>>1),y:y1+1};});
const cupNow=(t)=>{const C=cupPic(),c=cupAt(t),L=C.L,X=HX+C.x+c.x,Y=HY+C.y+c.y;if(Y<-60)return;if(abs(c.a)<.03){bl(L,X,Y);}else{const mid={...L,ox:L.w>>1,oy:L.h>>1},T2=turned('cup',mid,c.a,40),h=L.h/2;bl(T2,X+sin(c.a)*(t<TT.cup?0:h),Y-(t<TT.cup?h:cos(c.a)*h));}
  const w=t-TT.cup;if(w>=0&&w<.5&&!O.still){for(let i=0;i<20;i++){const a=-R1(i+4300)*Pi,v=40+R1(i+4301)*90;rc(X+cos(a)*(16+v*w),Y+sin(a)*v*w*.7+w*w*150,1,1,w<.2?WHITE:GO+6);}}
  if(w>.1&&w<1.2)star(X-8,Y-L.h+6,round(7*sin(sg(w,.1,1.2)*Pi)));};
const drops=(t,t0,n,seed)=>{for(let i=0;i<n;i++){const q=(t-t0)*(.7+R2(i,seed)*.3)+R2(i,seed+1)*2.2,u=q%2.2,x=R2(i+floor(q/2.2)*31,seed+2)*200-10,z=.6+R2(i,seed+3)*.9,y=-60+u*70+u*u*160*z;if(t-t0<R2(i,seed+1)*0+u*0)continue;mini(x,y,(6+R2(i,seed+4)*7)*z,u*(R2(i,seed+5)*12-6)+i,floor(R2(i,seed+6)*14));}};
const HALLSHOT=t=>{const q=t-TT.hit,w=t-TT.burst,F=BOARDF(t),sm=!O.still,H=HALL();
  if(w<0){// everyone is there, in the dark, and nobody moves
    hallUp(t,{crowd:0,sign:0,sway:0});keysUp(H.L,sm?F:()=>0);
    const br=sg(q,.1,.85);wave(-10,-55,BW,BH,LX,LY,-90,1,0,0);
    lite(LX,LY,70+70*br,18+46*br*br,1+4.2*br,.4,1,redder);{const c=(x,y)=>x>143-6?0:1;lens(LX-7,LY,60,sm?.5+br*br*7*(1+.25*sin(q*40)):3,t,1);}
    // light up through the seams of the boards
    for(let i=0;i<=KEYS;i++){const a=KX+i*KW,n=round(80*br*(.4+R1(i+4400)*.6));for(let y=0;y<n;y++){const k=202+y-HVY,x=HVX+a*k;if(x<138&&bay(x,y)<br*(1-y/n)*1.4)px(HX+x,HY+204+y,br>.6?HO+6:RE+5);if(y<n*.6){const k2=199-y-HVY;if(a>-.52&&a<.3&&bay(y,i)<br*(1-y/n))px(HX+HVX+a*k2,HY+199-y,RE+5);}}}
    if(sm&&q>.2){const k=floor(t*24),m=br*2.4;E.sx=round((R2(k,5)-.5)*m);E.sy=round((R2(k,6)-.5)*m);for(let i=0;i<30;i++){const u=(q*1.4+R1(i+4410))%1;px(LX-60+R1(i+4411)*112,LY-u*46*br,u<.4?HO+6:RE+5);}}
    return;}
  const wild=sg(w,.12,.5);hallUp(t,{crowd:wild*(1.15-.3*sg(w,1.6,2.4)),sign:1+floor(t*6)%6,sway:1.6});
  keysUp(H.L,F);
  wave(-10,-55,BW,BH,LX,LY,sm?w*430:400,1,0);
  popLights(t,8,wild);beams(t,wild);
  // the way it came: open, then shut with the last of them
  const open=w<1.15?9*(1-.25*sin(w*30)*.5):9*(1-sg(w,1.75,1.9));if(open>.3){lite(LX-7,LY,96,44,2.6*open/9,.4);lens(LX-7,LY,60,open,t,1);
    // a column of light, whole pixels, straight up from it
    if(w<1.3&&sm){const a=1-sg(w,.5,1.3);for(let y=LY;y>-50;y-=1)for(let x=-54;x<=40;x++){const e=1-abs(x+7)/50-(LY-y)/520;if(bay(x,y+floor(t*40))<e*a*.75){const c=at(LX+x,y);if(c!==NONE)px(LX+x,y,mp(levels(2),c));}}}}
  else{const v=w-1.9;for(let x=-58;x<=50;x++)px(LX-7+x+0,LY,v<.12?WHITE:v<.3?HO+6:RE+4),px(LX-7+x,LY+1,RE+3);if(v<.35){lite(LX,LY,110,20,3*(1-v/.35));for(let i=0;i<30;i++){const s=i%2?1:-1;rc(LX+s*(56+v*(60+R1(i)*160)),LY-R1(i+9)*v*90,2,1,HO+6);}}}
  fountain(t,false);
  // planks thrown clear
  if(sm)for(let i=0;i<26;i++){const u=w-R1(i+4500)*.06,x=LX-50+R1(i+4501)*96+(R1(i+4502)-.5)*230*u,y=LY-(250+R1(i+4503)*210)*u+360*u*u;if(u>0&&y<340)splinter(x,y,i+u*(R1(i+4504)*18-9),5+R1(i+4505)*11,2.6,WO+3+(i%3));}
  // your rack and your ball come up through the middle of it
  for(let i=0;i<10&&w<2;i++){const u=w-.04-i*.022;if(u<0)continue;const a=i/10*TAU,x=LX-3+cos(a)*(14+u*62),y=LY-560*u+190*u*u+sin(a)*10,k=round((.6+u*.55)*10)/10;if(y>-60&&y<340)bl(pin3(rackK(i),cos(a)*.5+u*(i%2?5:-5),.4,0,k),x,y);}
  {const u=w;const x=LX-3+sin(u*2)*8,y=LY-470*u+235*u*u,r=min(26,12+u*11);if(u<1&&y>-60)ball(x,y,round(r),-u*14,u*2,RE);}
  fountain(t,true);cupNow(t);
  confetti(w*1.1,min(150,floor(w*140)),31,1,0,0,-70);confetti(w*1.2,min(44,floor(w*40)),35,2,0,0,-70);
  if(w<.42)shake(w,9,7,2);if(w<.05&&sm){E.flash=.9;E.fc=HO+7;}else if(w<.1&&sm){E.flash=.4;E.fc=HO+7;}
  shake(t-TT.cup,4,9,6);for(let i=0;i<19;i+=3)shake(w-.95-(i/18)*.72-.16,1.6,14,i);};
// ---------- the deck, close: they come down like rain and get up by themselves ----------
const DECK=()=>keep('deck',()=>{const L=mk(BW,BH,PADX,PADY);on(L,()=>{all(BLACK);
  // the mouth of the pit, a red curtain, brass round it
  for(let y=-55;y<140;y++)for(let x=-10;x<190;x++){const f=sin(x*.42+sin(y*.03)*1.2)*1.5+sin(x*.17)*.8,sh=y>92?-(y-92)*.05:0;px(x,y,RE+cl(floor(1.6+f*.7+sh+bay(x,y)*.6),0,4));}
  rc(-10,44,BW,30,WA+1);rc(-10,44,BW,2,GO+4);rc(-10,72,BW,2,GO+3);rc(-10,74,BW,3,BLACK);for(let i=0;i<13;i++){disc(i*16-6,59,4,WA+0);disc(i*16-6,59,3,GO+5);px(i*16-7,58,GO+7);}
  for(let y=132;y<355;y++){const b=(y-62)/238,z=1/b;for(let x=-10;x<190;x++){const X=(x-90)/b;px(x,y,abs(X)<232?lane(X,z,x,y,26,4.9-abs(X)*.0042-(y<146?1:0)+(y>150&&y<250?.4:0),41):abs(X)<240?BLACK:abs(X)<300?WA+cl(floor(3-(abs(X)-240)*.03),0,3):CA+1);}}
  rc(-10,131,BW,1,BLACK);rc(-10,132,BW,1,WO+7);
  lite(90,186,150,84,1.7,.5);
 });return L;});
// ten places: one in front, then two, three, four. The first place is kept for the pin that lit first
const SPOT=[[0,232,1.3],[-23,203,1.12],[23,203,1.12],[-40,179,.98],[0,179,.98],[40,179,.98],[-55,159,.86],[-18,159,.86],[18,159,.86],[55,159,.86]];
const UPAT=[1.7,1.34,1.46,1,1.1,1.22,.56,.68,.78,.88];
const deckKind=i=>{const f=kindsOf(O.freed,[]),L=kindsOf(f,kindsOf(O.lost,['plain']));return i===0?L[0]:i===4&&L[1]?L[1]:i===8&&L[2]?L[2]:rackK(i-1);};
const DECKSHOT=t=>{const q=O.still?2.32:t-TT.deck,sm=!O.still;bl(DECK(),0,0);
  if(sm)for(const s of [-1,1])shaft(90+s*84,-40,8,90+s*20+sin(t*2.2+s)*34,240,30,1.2);
  for(let i=0;i<13;i++)if((i+floor(t*8))%3===0){disc(i*16-6,59,3,HO+7);star(i*16-6,59,4,WHITE,HO+6);}
  // the rest of them, still raining into the pit behind
  if(sm)for(let i=0;i<84;i++){const u=(q*(.9+R1(i+4600)*.3)+R1(i+4601)*1.3)%1.3,x=R2(i+floor((q*(.9+R1(i+4600)*.3)+R1(i+4601)*1.3)/1.3)*50,4602)*190-5,y=-70+u*90+u*u*190;if(y<134)mini(x,y,8+R1(i+4603)*7,u*(R1(i+4604)*14-7)+i,floor(R1(i+4605)*14));}
  const order=[6,7,8,9,3,4,5,1,2,0];for(const i of order){const[X,Y,s]=SPOT[i],x0=90+X,id=deckKind(i),f=.03+R1(i+4620)*.2+(i===0?.42:0),up=UPAT[i],sd=i===0?1:X<0?-1:X>0?1:i%2?1:-1,h=21*s,w=q-f;
    if(w<-.34)continue;let a,x=x0,lift=0,p=0;
    if(w<0){const u=-w;a=sd*(Pi/2)+u*sd*15;lift=u*230+u*u*560;x+=sd*u*40;}
    else if(q<up){// lying where it fell: one bounce, a roll, then a twitch just before it gets up
      const b=w<.2?22*s*4*(w/.2)*(1-w/.2)*.5:w<.32?7*4*((w-.2)/.12)*(1-(w-.2)/.12)*.5:0,k=sg(q,up-.13,up);a=sd*(Pi/2+.12*k)+(w<.32?sd*.3*sin(w*24)*(1-w/.32):0);lift=b;x+=sd*4*(1-sg(w,0,.3))-sd*k*1.5;}
    else{const u=q-up,g=sg(u,0,.2);a=sd*(Pi/2)*(1-back(g,2.6))+(u>.2?-sd*.2*exp(-(u-.2)*5.5)*sin((u-.2)*19):0);lift=u<.24?15*s*4*(u/.24)*(1-u/.24):0;}
    const base=Y-lift,cx=x+sin(a)*h*(q<up?.15:1),cy=base-cos(a)*h-abs(sin(a))*6*s;
    // shadow, and its shine on the boards
    const sw=(9-min(8,lift*.07))*s;if(lift<130)ell(x+(q<up?sin(a)*3:0),Y+1,q<up?sw*1.9:sw,2.6*s,WA+3);
    const P=pin3(id,a,0,0,s);if(q>=up+.2)flipped(P,cx,Y+3,levels(-2),0,0,-.55);
    const nu=q-up-.2;bl(P,cx,cy,nu>=0&&nu<.05?EDGE():null);
    if(sm&&nu>=-.2&&nu<.35){for(let j=0;j<9;j++){const e=(j-4)*4*s*(1+max(0,nu+.2)*5);if(nu<.12)rc(x+e,Y+2-abs(R2(j,i)*4*(nu+.2)*3),2,1,CR+5);}}
    if((i===0||i===4&&deckKind(4)!==rackK(3)||i===8&&deckKind(8)!==rackK(7))&&nu>0&&nu<.8){const e=1-nu/.8;lite(x,Y-h,(i?34:60)*s,(i?38:70)*s,2.6*e,.5);if(sm)star(x-5*s,Y-h*1.65,round((i?6:12)*e));if(sm&&i===0)for(let j=0;j<26;j++){const g=j/26*TAU,r=14+nu*150;if(R2(j,3)>nu)rc(x+cos(g)*r,Y-h+sin(g)*r*.8,2,1,j%2?WHITE:HO+6);}}}
  if(sm){confetti(t*1.15,64,61,1,0,0,-60);confetti(t*1.3,26,65,2,0,0,-60);}
  // hats and hands at the front of the crowd
  if(sm)for(let i=0;i<15;i++){const x=i*13.4-4,h=296-abs(sin(t*7+i*1.7))*9+R1(i+4640)*12+(abs(i-7)<4?16:0),a=-1.57+sin(t*8+i*2)*.3;disc(x,h,6,BLACK);rc(x-8,h+5,17,80,BLACK);for(const k of [-1,1]){const x2=x+k*8+cos(a)*k*3,y2=h-15+sin(t*9+i+k)*3;thick(x+k*6,h+8,x2,y2,3.4,BLACK);if(k>0&&i%3===0){rc(x2-5,y2-2,11,2,[RE,TE,GO,OR,PI][i/3|0]+3);rc(x2-3,y2-6,7,4,[RE,TE,GO,OR,PI][i/3|0]+4);}}}
  if(sm){for(const u of UPAT)shake(q-u-.2,u===2?4:1.6,13,floor(u*99));if(q<.1)E.flash=q<.05?.35:.12,E.fc=HO+7;}
  if(!sm&&0)E.fade=0;};
// your rack at the far end of the hall's own lane, small
const farRack=(m)=>{FAR10.forEach(([r,c],i)=>{const y=122+r*3.4,k=(y-88)/111;bl(pin3(deckKind(9-i),0,0,0,.24+r*.015),HX+96+c*22*k,HY+y-5,m);});};
const FAR10=[0,1,2,3,4,5,6,7,8,9].map(i=>{const r=i<4?0:i<7?1:i<9?2:3,c=i<4?i-1.5:i<7?i-5:i<9?i-7.5:0;return[r,c];});
const litter=(m)=>{for(let i=0;i<120;i++){const k=20+R1(i+4700)*160,x=HVX+(R1(i+4701)*1.7-1.05)*k,y=HVY+k;if(x>136&&y>140)continue;const c=CONF[floor(R1(i+4702)*8)];rc(HX+x,HY+y,k>95?2:1,1,m?mp(m,c):c);}};
// ---------- the whole hall once more, on its feet. Then somebody goes round and puts the lamps out ----------
const JOYSHOT=t=>{const q=t-TT.joy,L=t-TT.lamps,sm=!O.still,k=L<0?1:1-sg(L,0,.3);
  hallUp(t,{crowd:1.15*k,sign:L<.05?1+floor(t*6)%6:0,sway:1.6});litter();farRack();if(L<.12){popLights(t,9);beams(t,1);}cupNow(max(t,TT.cup+1.3));
  {const u=(q*.9)%1.4;if(u<.5&&L<0){const C=cupPic(),x0=HX+C.x-20+u*90;for(let y=0;y<44;y++)for(let i=0;i<3;i++){const x=round(x0+i-y*.4),Y=HY+C.y-44+y,c=at(x,Y);if(c!==NONE&&hueless(c)>.4&&lum(c)>70&&x>HX+C.x-20&&x<HX+C.x+20)px(x,Y,WHITE);}}}
  for(let x=-58;x<=51;x++){px(LX-7+x,LY,RE+4);px(LX-7+x,LY+1,RE+3);}
  if(sm){confetti(t*1.1,150,31,1,0,0,-70);confetti(t*1.2,44,35,2,0,0,-70);}
  if(L>=0){if(L>.42)whole(NIGHT[0]());else if(L>.24)whole(NIGHT[1]());else if(L>.08)whole(NIGHT[2]());E.fade=L>.52?1:0;}
  if(q<.1&&sm){E.flash=q<.05?.3:.1;E.fc=HO+7;}};
// ---------- 5. everyone has gone. One lamp, the lane, a line of red paint ----------
const eyeOpen=t=>{const w=t-TT.blink;return w<0||w>1.5?0:w<.75?smooth(w/.75):w<1.05?1:1-smooth((w-1.05)/.45);};
const QUIET=()=>keep('quiet',()=>{const L=mk(BW,BH,PADX,PADY);on(L,()=>{all(BLACK);hallUp(0,{gone:1,sign:0,crowd:0});litter();farRack();const C=cupPic();bl(C.L,HX+C.x,HY+C.y);for(let x=-58;x<=51;x++){px(LX-7+x,LY,RE+4);px(LX-7+x,LY+1,RE+3);}});return L;});
const lamplit=n=>keep('lamplit'+n,()=>{const S=QUIET(),L=mk(BW,BH,PADX,PADY),N=[NIGHT[0](),NIGHT[1](),NIGHT[2]()];for(let y=-PADY;y<BH-PADY;y++)for(let x=-PADX;x<BW-PADX;x++){const p=(y+PADY)*BW+x+PADX,c=S.d[p];const d=hypot((x-90)/92,(y-236)/50),e=y>150&&d<1.25?(1.25-d)*3.1*(n/3):0,r=x>143&&y>150&&y<232?.8*(n/3):0,v=max(e,r)+bay(x,y)*.8-.35;L.d[p]=v>2.1?c:mp(N[v>1.25?2:v>.45?1:0],c);}return L;});
const QUIETSHOT=(t,H)=>{const q=t-TT.quiet,sm=!O.still,on1=q-.22,o=eyeOpen(t),n=on1<0?0:sm&&on1<.05?2:sm&&on1<.12?1:o>.6?2:3;if(q<.06)return;bl(lamplit(n),0,0);
  const sw=sm?sin(q*1.7)*2.2*exp(-q*.35):0,x=90+round(sw),yl=112;
  // the lamp on its chain, close to you
  for(let y=-55;y<yl;y++)if(y%4!==3)px(90+round(sw*(y+55)/(yl+55)),y,y%4===1?CA+3:CA+2);poly([[x-3,yl],[x+4,yl],[x+13,yl+11],[x-12,yl+11]],TE+2);poly([[x-3,yl],[x,yl],[x-5,yl+11],[x-12,yl+11]],TE+3);rc(x-12,yl+10,25,1,n?TE+5:TE+2);
  if(n){rc(x-6,yl+11,13,2,n>1?HO+7:HO+5);rc(x-3,yl+13,7,2,n>1?WHITE:HO+6);for(let y=yl+15;y<LY+30;y++){const u=(y-yl-15)/(LY+30-yl-15),w=8+u*60;for(let X=ceil(x-w);X<=x+w;X++){const e=(1-abs(X-x)/w);if(bay(X,y)<(.34*e+.1)*(1-u*.8)*n/3){const c=at(X,y);if(c!==NONE)px(X,y,mp(levels(1),c));}}}
    for(let i=0;i<26;i++){const u=(R1(i+4800)+t*(.012+R1(i+4801)*.02))%1,w=8+u*56,X=x+(R1(i+4802)*2-1)*w*.8+sin(t*.6+i)*4;if(sin(t*.9+i*2.3)>-.3)px(X,yl+16+u*92,CR+(u<.5?6:4));}}
  if(o>0){lite(86,LY,84,26+16*o,2.2*o,.4,1,redder);if(typeof godEye!=='function')lens(86,LY,62,9*o,t,0);else E.eye=o;}};
const eyeOver=(c,o,t,H)=>{const y=LY+((H-300)>>1);c.save();c.beginPath();c.rect(0,0,137,H);c.clip();const w=t-TT.blink,lk=w<.5?0:smooth(sg(w,.5,.72));godEye(c,{x:86,y,r:62,open:.05+.25*o,look:[lk*.1,-.05+lk*.32],hurt:0,t:3,lash:0});c.restore();};
// ---------- the whole of it ----------
const shotAt=t=>{if(t<RIDE0)DARK(t);else if(t<TT.hit)RIDE(t);else if(t<TT.deck)HALLSHOT(t);else if(t<TT.joy)DECKSHOT(t);else if(t<TT.quiet)JOYSHOT(t);else if(t<TT.black)QUIETSHOT(t);};
// the calm version: ten held pictures, each let up out of the dark and down into it again. The last one is the same for everybody, and it blinks
const CALM=[[0,2.4,3.25],[2.4,5.6,TT.full+.25]].concat(TT.snap.map((s,i)=>[5.6+i*2.5,8.1+i*2.5,CT[i]+.13]),[[18.1,20.6,TT.joy+.5],[20.6,TT.quiet+.15,TT.deck+2.3]]);
const paint=t=>{T=FB;E={};all(BLACK);if(!O.still||t>=TT.quiet+.15){shotAt(t);return;}
  for(const[a,b,at_]of CALM)if(t>=a&&t<b){shotAt(at_);E.flash=0;E.sx=E.sy=0;E.fade=1-min(sg(t,a,a+.6),1-sg(t,b-.5,b));return;}};
const draw=(c,t,o)=>{if(o)O=o;const H=c.canvas.height;t=cl(t,0,LEN);paint(t);show(c,H);if(E.eye)eyeOver(c,E.eye,t,H);};
// ---------- sounds: [seconds, name, args] ----------
const SCORE=still=>{const a=[],p=(t,n,x)=>a.push([t,n,x]);
  if(still){p(.3,'freed',{n:1});p(2.6,'rise');TT.snap.forEach((s,i)=>p(5.8+i*2.5,'lamp',{n:i}));p(18.3,'cheer');p(20.9,'stand',{i:9});}
  else{p(0,'hush');p(TT.first,'freed',{n:1});p(TT.ball,'freed',{n:2});TT.rack.forEach((s,i)=>p(s,'freed',{n:3+i}));p(TT.wave,'drift');p(TT.lift,'rise');
    TT.snap.forEach((s,i)=>{p(s-.34,'strata',{i:4-i});p(s,'lamp',{n:i});});p(TT.hit,'hush');p(TT.hit+.05,'seam');p(TT.burst,'burst');p(TT.burst+.4,'cheer');
    [0,6,12,18].forEach((b,i)=>p(TT.burst+1.11+(b/18)*.72,'land',{n:i}));p(TT.cup,'land',{last:true});[6,7,8,9,3,4,5,1,2,0].forEach((k,i)=>p(TT.deck+UPAT[k]+.2,'stand',{i}));p(TT.deck+1.95,'cheer');p(TT.lamps,'flicker');p(TT.lamps+.5,'hush');}
  p(TT.quiet+.22,'lamp',{n:0});p(TT.blink,'blink');return a.sort((x,y)=>x[0]-y[0]);};
// ---------- drawings made ahead, a few at a time, while the picture is still nearly black ----------
const base=()=>{const J=[PLAIN,SKY,FLOW,FOUNT,ribs,STONY,UNDER,HALL,cupPic,DECK,()=>lamplit(3),()=>lamplit(2),()=>lamplit(1)];for(let i=4;i>=0;i--){J.splice(5,0,()=>ROOM(i));J.push(()=>strata(i),()=>near(i));}
  return J;};
const jobs=()=>{const J=base();
  if(O.still)return J;const A=[];for(let t=TT.wave;t<TT.quiet;t+=.1)A.push(t);A.forEach(t=>{const f=()=>{T=FB;E={};all(BLACK);shotAt(t);};f.at=t;J.push(f);});return J;};
let run_=null;
const warm=o=>{if(o)O=o;for(const j of jobs())j();};
// one drawing a call, for quiet moments in the fight: only the ones that don't depend on which pins came home. true when done
let SJ=null;const step=o=>{if(run_)return false;if(!SJ){O=o||O;SJ=base();}const f=SJ.shift();if(f)try{f();}catch(e){}return!SJ.length;};
const stop=()=>{const r=run_;run_=null;if(!r)return;cancelAnimationFrame(r.raf);removeEventListener('resize',r.fit);r.cv.remove();r.sk.remove();PINS.clear();TURN.clear();};
const start=o=>{stop();O=o||{};const host=O.host||document.body,cv=document.createElement('canvas'),sk=document.createElement('button'),r=run_={cv,sk,raf:0};
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;display:block;background:#020103';
  sk.type='button';sk.textContent='Skip';sk.hidden=!O.still;/* less motion asked for: Skip is there at once */sk.style.cssText='position:absolute;right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));min-width:64px;min-height:44px;padding:0 16px;margin:0;border:0;background:none;color:#b8a48c;font:500 15px/44px Jost,sans-serif;text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000;cursor:pointer;z-index:2';
  r.fit=()=>{const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight,H=max(300,min(390,round(W*h/max(1,w))));if(cv.height!==H||cv.width!==W){cv.width=W;cv.height=H;}};r.fit();addEventListener('resize',r.fit);
  host.appendChild(cv);host.appendChild(sk);const c=cv.getContext('2d'),S=SCORE(!!O.still),J=jobs(),end=()=>{if(run_!==r)return;const d=O.done;stop();if(d)d();};sk.onclick=end;
  let t=0,last=null,k=0,j=0;const tick=now=>{if(run_!==r)return;if(last!==null)t+=min(.1,max(0,(now-last)/1000));last=now;
    while(k<S.length&&S[k][0]<=t){const[,n,a]=S[k++];try{O.snd&&O.snd(n,a);}catch(e){}}
    if(t>1&&sk.hidden)sk.hidden=false;if(t>=LEN){end();return;}
    const n0=performance.now();while(j<J.length&&performance.now()-n0<6){const f=J[j++];if(!(f.at<t))try{f();}catch(e){}}
    draw(c,t);r.raf=requestAnimationFrame(tick);};r.raf=requestAnimationFrame(tick);};
return{LEN,start,draw,stop,warm,step,TT,SCORE};
})();
