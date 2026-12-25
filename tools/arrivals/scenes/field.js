// The drawing kit the field, town, eclipse and orbit arrivals share (the same block heads each of the four files; the first one in makes it).
// The picture is a buffer of colour numbers, 180 by 390, y from -45. The low 12 bits are a colour, the top 4 a shade (-8 to 7): light is a change of shade, and dusk is a change of table at the end.
ARR.A.K||(ARR.A.K=(A=>{
  const {min,max,floor,round,sin,cos,sqrt,hypot,ceil,abs}=Math,W=180,H=390,OY=45,NONE=65535,TAU=Math.PI*2;
  const COL=[],MAP=new Map(),col=v=>{if(typeof v==='string')v=parseInt(v.replace('#',''),16);let i=MAP.get(v);if(i===undefined){i=COL.length;if(i>4000)return 0;COL.push({v,b:-1,l:0});MAP.set(v,i);}return i;};
  const ramp=s=>{const v=s.split(' ').map(h=>parseInt(h,16)),b=COL.length;v.forEach((c,l)=>COL.push({v:c,b,l,n:v.length}));return b;};   // a run of steps, dark to light: base+level
  const sh=(c,n)=>{let s=c>>12;if(s>7)s-=16;s+=n;s=s<-8?-8:s>7?7:s;return(c&4095)|((s&15)<<12);};
  const shade=(i,s)=>{const k=COL[i];if(!s)return k.v;if(k.b>=0){const l=k.l+s;return COL[k.b+(l<0?0:l>=k.n?k.n-1:l)].v;}let r=k.v>>16,g=k.v>>8&255,b=k.v&255;if(s<0){const q=Math.pow(.76,-s);r*=q*.98;g*=q*.96;b*=Math.min(1,q*1.06);}else{const q=s*.16;r+=(255-r)*q;g+=(236-g)*q;b+=(200-b)*q;}return round(r)<<16|round(g)<<8|round(b);};
  // a table from colour numbers to screen colours. f changes a colour [r,g,b] on the way (dusk, a beam); key names the change
  const LUTS={};const lut=(key,f)=>{let L=LUTS[key];if(!L||L.n!==COL.length){L=LUTS[key]={n:COL.length,t:new Uint32Array(65536)};for(let i=0;i<COL.length;i++)for(let s=-8;s<8;s++){const v=shade(i,s);let q=[v>>16,v>>8&255,v&255];if(f)q=f(q[0],q[1],q[2]);L.t[i|((s&15)<<12)]=(255<<24|min(255,max(0,round(q[2])))<<16|min(255,max(0,round(q[1])))<<8|min(255,max(0,round(q[0]))))>>>0;}}return L.t;};
  const mk=(w,h,ox=0,oy=0)=>({w,h,ox,oy,d:new Uint16Array(w*h).fill(NONE)});const FB=mk(W,H,0,OY);let T=FB;const on=(L,f)=>{const o=T;T=L;try{f(L);}finally{T=o;}return L;};
  const KEEP={},keep=(k,f)=>KEEP[k]||(KEEP[k]=f());
  const px=(x,y,c)=>{x=round(x)+T.ox;y=round(y)+T.oy;if(x>=0&&y>=0&&x<T.w&&y<T.h)T.d[y*T.w+x]=c;},at=(x,y)=>{x=round(x)+T.ox;y=round(y)+T.oy;return x>=0&&y>=0&&x<T.w&&y<T.h?T.d[y*T.w+x]:NONE;};
  const rc=(x,y,w,h,c)=>{let a=round(x)+T.ox,b=round(y)+T.oy,e=min(T.w,a+round(w)),f=min(T.h,b+round(h));a=max(0,a);b=max(0,b);if(e<=a)return;for(;b<f;b++)T.d.fill(c,b*T.w+a,b*T.w+e);};
  const ln=(x0,y0,x1,y1,c)=>{const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))));for(let i=0;i<=n;i++)px(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c);};
  const ell=(x,y,rx,ry,c)=>{for(let j=ceil(y-ry);j<=y+ry;j++){const k=1-(j-y)*(j-y)/max(.01,ry*ry);if(k<0)continue;const w=rx*sqrt(k),a=ceil(x-w),b=floor(x+w);if(b>=a)rc(a,j,b-a+1,1,c);}};
  const poly=(p,c)=>{let a=1e9,b=-1e9;for(const q of p){a=min(a,q[1]);b=max(b,q[1]);}a=max(ceil(a-.5),-T.oy);b=min(floor(b-.5),T.h-T.oy-1);for(let y=a;y<=b;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length],v=y+.5;if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((q,w)=>q-w);for(let i=0;i+1<X.length;i+=2){const l=ceil(X[i]-.5),r=floor(X[i+1]-.5);if(r>=l)rc(l,y,r-l+1,1,c);}}};
  const each=(x,y,w,h,f)=>{x=round(x);y=round(y);const x0=max(-T.ox,x),y0=max(-T.oy,y),x1=min(T.w-T.ox,x+round(w)),y1=min(T.h-T.oy,y+round(h));for(let j=y0;j<y1;j++){let q=(j+T.oy)*T.w+x0+T.ox;for(let i=x0;i<x1;i++,q++){const c=f(i,j,T.d[q]);if(c!==NONE)T.d[q]=c;}}};
  // put a layer down, its origin at x,y. n: shade it by so many steps; one: every pixel this colour; keepIf(i,j): only where true
  const bl=(L,x,y,n=0,fx=false,one=-1)=>{x=round(x)+T.ox;y=round(y)+T.oy-L.oy;x-=fx?L.w-1-L.ox:L.ox;const a=max(0,-x),b=min(L.w,T.w-x);for(let j=max(0,-y);j<min(L.h,T.h-y);j++){let p=(y+j)*T.w+x+a;for(let i=a;i<b;i++,p++){const c=L.d[j*L.w+(fx?L.w-1-i:i)];if(c!==NONE)T.d[p]=one>=0?one:n?sh(c,n):c;}}};
  // the same, turned by a and scaled by s
  const turn=(L,x,y,a=0,s=1,n=0,sy=s)=>{const C=cos(a),S=sin(a),R=ceil(hypot(max(L.ox,L.w-L.ox)*s,max(L.oy,L.h-L.oy)*sy))+1;x=round(x);y=round(y);each(x-R,y-R,R*2+1,R*2+1,(i,j)=>{const u=i-x,v=j-y,X=floor((u*C+v*S)/s+L.ox+.5),Y=floor((v*C-u*S)/sy+L.oy+.5);if(X<0||Y<0||X>=L.w||Y>=L.h)return NONE;const c=L.d[Y*L.w+X];return c===NONE?NONE:n?sh(c,n):c;});};
  const lite=(x,y,rx,ry,amt,pw=1)=>each(x-rx,y-ry,rx*2+1,ry*2+1,(i,j,c)=>{if(c===NONE)return NONE;const u=(i-x)/rx,v=(j-y)/ry,d=u*u+v*v;if(d>=1)return NONE;const a=abs(amt)*Math.pow(1-sqrt(d),pw),k=floor(a+A.thr(i&3,j&3));return k?sh(c,amt<0?-k:k):NONE;});
  const edge=(L,c,out)=>{const s=L.d.slice(),w=L.w,h=L.h,g=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[y*w+x]!==NONE;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=g(x,y),n=g(x-1,y)+g(x+1,y)+g(x,y-1)+g(x,y+1);if(out?!f&&n:f&&n<4)L.d[y*w+x]=c;}return L;};
  const from=(cv,ox=0,oy=0)=>{const w=cv.naturalWidth||cv.width,h=cv.naturalHeight||cv.height,k=A.mk(w,h),q=k.getContext('2d',{willReadFrequently:true});q.drawImage(cv,0,0);const D=q.getImageData(0,0,w,h).data,L=mk(w,h,ox,oy);for(let i=0;i<w*h;i++)if(D[i*4+3]>127){const v=D[i*4]<<16|D[i*4+1]<<8|D[i*4+2];L.d[i]=COL.length<3000||MAP.has(v)?col(v):col(v&0xf8f8f8);}return L;};
  const art=(id,n=0)=>{const im=A.art(id,n);return im?keep('art'+id+n,()=>from(im)):mk(1,1);};
  // the lane the game is about to show, as a layer 180 by 390
  const LANES=new WeakMap(),lane=o=>{const k=o.lane||keep('nolane'+o.id,()=>({}));let L=LANES.get(k);if(!L){const v=A.mk(W,H),q=v.getContext('2d');q.imageSmoothingEnabled=false;q.translate(0,OY);A.under(q,o);L=from(v,0,OY);LANES.set(k,L);}return L;};
  const word=(s,size)=>keep('w'+s+size+(document.fonts&&document.fonts.check("20px 'Fugaz One'")),()=>{const k=A.word(s,size,'#ffffff'),L=from(k);let a=L.w,b=0,t=L.h,e=0;for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if(L.d[y*L.w+x]!==NONE){a=min(a,x);b=max(b,x);t=min(t,y);e=max(e,y);}const o=mk(b-a+1,e-t+1);for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++)o.d[y*o.w+x]=L.d[(y+t)*L.w+x+a];o.ox=o.w>>1;o.oy=o.h>>1;return o;});   // trimmed, origin in its middle
  // ---- a pin, solid, any way up. a: turn in the picture, p: tipped toward us (+, head first) or away; f runs 0 head to 1 foot. R: {b:body ramp, r:stripe ramp, o:outline, lx,ly,lz:light}
  const PR=[[0,.03],[.02,.06],[.06,.086],[.1,.092],[.15,.088],[.22,.072],[.3,.063],[.36,.069],[.44,.094],[.54,.133],[.64,.161],[.7,.166],[.78,.158],[.88,.128],[.96,.1],[1,.088]],rad=f=>{let i=0;while(i<PR.length-2&&PR[i+1][0]<f)i++;const a=PR[i],b=PR[i+1],u=(f-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u;};
  const PINS=new Map(),pin3=(h,a,p,R)=>{h=max(3,round(h));const qa=((round(a/TAU*64)%64)+64)%64,qp=round(p/TAU*64),key=R.id+'|'+h+'|'+qa+'|'+qp;let L=PINS.get(key);if(L)return L;a=qa/64*TAU;p=qp/64*TAU;const cp=cos(p),Ax=sin(a)*cp,Ay=-cos(a)*cp,Az=sin(p);
    if(h<11){L=mk(h+4,h+4,(h+4)>>1,(h+4)>>1);on(L,()=>{for(let i=0;i<=h*2;i++){const f=i/h/2,r=max(.3,rad(f)*h*.95),X=Ax*(.5-f)*h,Y=Ay*(.5-f)*h;for(let q=-r;q<=r;q+=.5)px(X+cos(a)*q,Y+sin(a)*q,f>.24&&f<.37&&h>5?R.r+3:R.b+(q*(R.lx*cos(a)+R.ly*sin(a))>-.2*r?5:3));}});if(R.o>=0&&h>6)edge(L,R.o,true);PINS.set(key,L);return L;}
    const B=ceil(h*.56)+3;L=mk(B*2+1,B*2+1,B,B);const ex=cos(a),ey=sin(a);let gx=Ay*0-Az*ey,gy=Az*ex,gz=Ax*ey-Ay*ex;if(gz<0){gx=-gx;gy=-gy;gz=-gz;}   // across the pin, and the way its near side faces
    const n=ceil(h/.55),ll=hypot(R.lx,R.ly,R.lz);on(L,()=>{for(let q=0;q<=n;q++){const f=Az>=0?1-q/n:q/n,r=rad(f)*h,X=Ax*(.5-f)*h,Y=Ay*(.5-f)*h,sl=(rad(min(1,f+.03))-rad(max(0,f-.03)))/.06,st=(f>.225&&f<.275)||(f>.315&&f<.365);
      const one=(px_,qv)=>{const nx=(px_*ex+qv*gx)/r+Ax*sl,ny=(px_*ey+qv*gy)/r+Ay*sl,nz=qv*gz/r+Az*sl,m=hypot(nx,ny,nz)||1,l=(nx*R.lx+ny*R.ly+nz*R.lz)/m/ll;let v=l>.8?6:l>.45?5:l>.1?4:l>-.3?3:l>-.62?2:1;if(l>.955&&!st)v=7;px(X+px_*ex+qv*gx,Y+px_*ey+qv*gy,(st?R.r+max(0,v-1):R.b+v));};
      for(let s=-r;s<=r;s+=.6)one(s,sqrt(max(0,r*r-s*s)));
      if(q===n&&Az<-.08)for(let s=-r;s<=r;s+=.5)for(let v=-1;v<=1;v+=.12){const w=sqrt(max(0,r*r-s*s))*v,d=hypot(s,w)/r;px(X+s*ex+w*gx,Y+s*ey+w*gy,d>.86?R.b+3:d>.42?R.b+1:R.b+0);}}});
    // close the pinholes a turned pin can have, then the outline
    const s=L.d.slice(),w=L.w;for(let y=1;y<L.h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(s[i]===NONE&&(s[i-1]!==NONE)+(s[i+1]!==NONE)+(s[i-w]!==NONE)+(s[i+w]!==NONE)>2)L.d[i]=s[i-1]!==NONE?s[i-1]:s[i+1];}
    if(R.o>=0)edge(L,R.o,true);if(PINS.size>900)PINS.clear();PINS.set(key,L);return L;};
  const noise=(x,s)=>{const i=floor(x),f=x-i,u=f*f*(3-2*f);return A.hash(i,s)*(1-u)+A.hash(i+1,s)*u;},noise2=(x,y,s)=>{const j=floor(y),f=y-j,u=f*f*(3-2*f);return noise(x,s+j*57)*(1-u)+noise(x,s+j*57+57)*u;};
  let CV=null;const show=(c,t)=>{if(!CV){CV=A.mk(W,H);CV.q=CV.getContext('2d');CV.im=CV.q.createImageData(W,H);CV.u=new Uint32Array(CV.im.data.buffer);}const u=CV.u,s=FB.d;for(let i=0;i<u.length;i++)u[i]=t[s[i]];CV.q.putImageData(CV.im,0,0);c.drawImage(CV,0,-OY);};
  const lum=c=>{const v=COL[c&4095].v;return((v>>16)*3+(v>>8&255)*6+(v&255))/10;};return{col,lum,ramp,sh,lut,mk,on,keep,px,at,rc,ln,ell,poly,each,bl,turn,lite,edge,from,art,lane,word,pin3,noise,noise2,show,FB,NONE,TAU,OY};
})(ARR.A));
// Spit Alley: a pale morning, rows of soil, and a crop of pins coming up. Through the farm gate, down the one empty furrow, and it is laid with boards.
(()=>{
const A=ARR.A,K=A.K,{cl,sg,lerp,io,eo,ei,back,hash}=A,{floor,round,sin,cos,min,max,abs,exp,PI}=Math,NONE=K.NONE;
const SO=K.ramp('2a120a 47200f 663212 8a4c1c a8642a c8862f e0a548 f2c468'),SK=K.ramp('a86a3c c88a4c dc9e4e e8b45c f2c66c fad67e fde29a fff0c4'),BO=K.ramp('5a2c14 9a5a26 c48438 e0a850 f2cc80 fbe4b0 fff2d0 fffaec'),
 RE=K.ramp('5c160c 8c2014 b83020 d84028 e8604a f08a68'),WO=K.ramp('1e0d08 38190d 552a14 74401e 95592a b4743a d09450 e8b870'),DK=K.ramp('0a0504 170b07 26130c 3a1e12'),LEAF=K.ramp('1e2410 343c16 56601e 80862c a8a840');
const PIN={id:'fd',b:BO,r:RE,o:SO+1,lx:-.62,ly:-.5,lz:.55};
const LEN=5.1,LAND=4.9,F=165;
// the camera: how high it is, where the horizon sits on the screen, how far down the furrow
const cam=t=>{const u=io(sg(t,1.75,3.95)),d=io(sg(t,2.75,4.05));return{z:lerp(0,.12,sg(t,0,1.75))+u*10.5,h:lerp(1.22,.98,io(sg(t,1.8,2.7)))+d*.5,y:lerp(118,31,d),x:lerp(.10,0,u)};};
const RW=.8;   // how far apart the rows are
// the soil: ridges running away from us, lit on the side the sun is, every clod its own step. u across one row 0..1
const soil=(X,Z,s,x,y)=>{const n=floor(X/RW+.5),u=X/RW+.5-n,mid=n===0;let l;
  if(mid)l=u<.1?1:u<.2?2:u<.8?3:u<.9?4:2;               // the empty furrow: flat, raked
  else l=u<.14?0:u<.26?2:u<.5?5:u<.68?4:u<.84?3:1;
  const m=s<9?3:s<18?6:s<36?10:s<72?20:s<140?34:52,cz=floor(Z*m*.8),cx=floor(X*m),h=hash(cx+901,cz);
  if(h>.965)l+=1.2;else if(h<.05)l-=1;else if(h>.93&&hash(cx+901,cz+1)>.965)l-=1.6;   // clods, and the dark under them
  if(mid){const g=abs(u-.5);if(g<.075)l+=g<.05?-.9:0;else if(g<.095)l+=u<.5?-.4:1.2;if(floor(X*46)%5===0)l-=.6;}   // the track something round left
  if(s<9)l=lerp(l,4.2,cl((9-s)/9));
  l=floor(l+(s<14?A.thr(x&3,y&3)*.9:.5));return SO+(l<0?0:l>6?6:l);};
const ground=(C)=>{const y0=floor(C.y)+1;for(let y=y0;y<345;y++){const s=(y-C.y)/C.h;if(s<=.01)continue;const Z=C.z+F/s,q=(y+45)*180;for(let x=0;x<180;x++)K.FB.d[q+x]=soil((x-90)/s+C.x,Z,s,x,y);}};
// the sky: long level bands of cloud, the way the painting has them; taller than the screen so it can slide up
const BARS=[[168,-20,150,9],[196,70,170,7],[236,-30,96,6],[250,104,140,5],[92,10,190,11],[36,60,190,10]];   // each: row, left, length, thickness
const SKY=()=>K.keep('fd-sky',()=>K.on(K.mk(220,330),L=>{for(let y=0;y<330;y++)for(let x=0;x<220;x++){const v=lerp(3,6.9,Math.pow(y/330,1.15)),e=v%1;L.d[y*220+x]=SK+floor(v)+(e>.9&&A.thr(x&3,y&3)<(e-.9)*10?1:0);}
  for(const[y,x,w,h]of BARS)for(let j=0;j<h;j++){const k=j/(h-1),in0=floor(hash(j>>1,y)*9+abs(k-.45)*w*.34),in1=floor(hash(j>>1,y+7)*9+abs(k-.6)*w*.3),c=SK+(y>150?(j<2?7:k<.65?3:2):(j<2?5:k<.65?2:1));K.rc(x+in0,y+j,w-in0-in1,1,c);}}));
// the far side of the fields: a low line of trees, a farmhouse, the windmill's tower
const FAR=()=>K.keep('fd-far',()=>K.on(K.mk(320,40,100,34),()=>{for(let x=-100;x<220;x++){const h=2+K.noise(x*.13,5)*5+(hash(x,3)>.7?1:0);K.rc(x,-h,1,h+2,SO+2);K.rc(x,-h,1,1,SO+4);if(hash(x,9)>.6)K.px(x,-h+2,SO+3);}
    K.rc(120,-12,17,12,WO+3);K.rc(120,-12,4,12,WO+5);K.poly([[117,-11],[128,-20],[140,-11]],RE+1);K.poly([[117,-11],[128,-20],[129,-20],[121,-11]],RE+3);K.rc(131,-19,3,5,WO+2);K.rc(126,-8,3,3,SK+7);K.rc(131,-8,3,3,WO+1);
    K.poly([[152,1],[154,-25],[158,-25],[161,1]],WO+2);K.ln(152,0,154,-25,WO+5);K.ln(153,0,155,-25,WO+4);K.poly([[152,-25],[156,-30],[160,-25]],WO+1);}));
// a pin with its foot at x,y: g how far up out of the soil, k how far the wind has it over
const plant=(L,h,x,y,g,k)=>{const T=K.FB,top=round(y)-h+round((1-g)*h*1.02),ox=round(x)-L.ox,oy=L.oy-(h>>1);for(let j=0;j<L.h;j++){const Y=top+j-oy;if(Y>y||Y<-45||Y>344)continue;const v=cl((y-Y)/h),d=ox+round(k*h*v*v*.55),p=(Y+45)*180;for(let i=0;i<L.w;i++){const X=d+i;if(X<0||X>179)continue;const c=L.d[j*L.w+i];if(c!==NONE)T.d[p+X]=c;}}};
const CROP=[];for(let r=0;r<34;r++)for(let i=-9;i<=9;i++)if(i)CROP.push({X:i*RW+(hash(i,r)-.5)*.14,Z:1.25+(33-r)*.86+(hash(r,i+40)-.5)*.3+(i&1)*.4,s:.64+hash(i+7,r)*.16,q:hash(i,r+90),i,r:33-r});
CROP.sort((a,b)=>b.Z-a.Z);
const END=[{Z:-9}];
const gust=(p,t)=>{const a=t-2.35-(p.X+6)*.05-p.Z*.018;return a<0?0:exp(-a*2.2)*sin(min(a*7,PI*.5)+max(0,a-.22)*7.5)*1.35;};
// the gate: five bars and a painted board, 176 wide, hinge on the left; drawn once, then swung
const plank=(x,y,w,h,s)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const g=K.noise2((x+i)*.06,(y+j)*.9,s);let l=j===0?6:j===h-1?1:3+(g>.62?1:g<.3?-1:0)+(j<h*.35?1:0);if(hash(floor((x+i)/5)*3+s,y+j)>.93)l-=1;K.px(x+i,y+j,WO+l);}K.rc(x,y-1,w,1,DK+1);K.rc(x,y+h,w,1,DK+1);};
const GATE=o=>K.keep('fd-gate'+o.name+K.word(o.name,22).w,()=>{const L=K.mk(166,112,0,4);K.on(L,()=>{
    K.poly([[8,98],[14,98],[154,6],[148,6]],WO+2);K.ln(8,97,148,6,WO+4);K.ln(14,99,154,7,DK+1);
    for(const[y,h]of[[2,8],[78,8],[96,8]])plank(2,y,160,h,y);
    for(const x of[0,154]){K.rc(x,-2,9,108,DK+1);K.rc(x+1,-1,7,106,WO+3);K.rc(x+1,-1,2,106,WO+6);K.rc(x+6,-1,2,106,WO+1);for(const y of[5,81,99]){K.rc(x+3,y,2,2,DK);K.px(x+3,y,SK+6);}}
    // the board: three planks, limewashed once, the name in dark paint
    K.rc(9,18,145,54,DK+1);for(let k=0;k<3;k++)for(let j=0;j<17;j++)for(let i=0;i<143;i++){const x=10+i,y=19+k*17.5+j,w=K.noise2(i*.05,j*.7+k*9,55+k),q=K.noise2(i*.16,(j+k*20)*.25,91);let c=j===0?BO+5:j===16?WO+2:w>.72?BO+3:BO+4;if(q>.8&&j>0)c=WO+(w>.5?5:4);if(i<2)c=BO+5;K.px(x,y,c);}
    for(const x of[14,148])for(const y of[23,41,58]){K.rc(x,y,2,2,DK+1);K.px(x-1,y-1,BO+6);}
    const cut=o.name.lastIndexOf(' '),two=K.word(o.name,22).w>132&&cut>0,put=(s,z,Y)=>{while(K.word(s,z).w>132&&z>10)z--;const V=K.word(s,z);K.bl(V,82,Y+1,0,false,BO+6);K.bl(V,81,Y,0,false,RE+1);
      for(let y=0;y<V.h;y++)for(let x=0;x<V.w;x++)if(V.d[y*V.w+x]!==NONE&&K.noise2(x*.2,y*.45,12)>.79)K.px(81-V.ox+x,Y-V.oy+y,WO+3);};
    if(two){put(o.name.slice(0,cut),23,33);put(o.name.slice(cut+1),21,57);}else put(o.name,24,45);   // where the paint has gone
  });return L;});
const POST=()=>K.keep('fd-post',()=>K.on(K.mk(26,190,13,20),()=>{K.rc(-10,-14,20,182,DK);for(let y=-13;y<168;y++)for(let x=-9;x<9;x++){const g=K.noise2(x*.5,y*.07,17);K.px(x,y,WO+(x<-6?6:x<-3?5:x>5?1:g>.62?4:g<.34?2:3));}K.poly([[-11,-13],[-9,-19],[9,-19],[11,-13]],WO+5);K.rc(-9,-19,18,1,WO+7);K.rc(-11,-13,22,2,DK+1);for(let y=128;y<168;y+=1)for(let x=-9;x<9;x++)if(hash(x,y)>1-(y-128)/60)K.px(x,y,SO+2);}));
// the crow: sitting, then two wing shapes
const CROW=n=>K.keep('fd-crow'+n,()=>{const L=K.mk(44,36,22,34);K.on(L,()=>{const d=DK+1;
    if(n===0){K.poly([[-15,0],[-4,-13],[4,-19],[8,-13],[5,-5],[-3,-3]],d);K.ell(6,-19,4.6,4.4,d);K.poly([[9,-22],[16,-18],[9,-17]],d);K.poly([[-19,3],[-15,-1],[-8,-5],[-6,-1]],d);K.ln(-2,-4,-2,1,d);K.ln(2,-4,2,1,d);K.ln(-9,-6,2,-13,DK+3);K.ln(-8,-4,3,-10,DK+3);K.ln(0,-15,4,-17,WO+3);K.px(7,-20,SK+6);K.ln(3,-22,7,-23,WO+3);}
    else{K.poly([[-15,-9],[-3,-14],[8,-14],[13,-11],[6,-7],[-5,-6]],d);K.ell(12,-13,4,3.6,d);K.poly([[15,-15],[21,-12],[15,-11]],d);K.poly([[-20,-6],[-12,-12],[-9,-7]],d);K.px(13,-14,SK+6);
      if(n===1){K.poly([[-4,-12],[-15,-32],[-9,-31],[-5,-33],[2,-27],[7,-13]],d);K.ln(-3,-13,-11,-28,DK+3);K.ln(1,-14,-3,-28,DK+3);}else{K.poly([[-4,-11],[-14,1],[-8,1],[-3,2],[3,-3],[7,-11]],d);K.ln(-3,-9,-9,-1,DK+3);}}});return L;});
// where the lane's boards run: they all aim at (90,-50)
const VY=-50,bx=(b,y)=>90+(b-90)*(y-VY)/(70-VY);
const BOARDS=(()=>{const e=[-60,-20,20,49];for(let i=1;i<=9;i++)e.push(49+82*i/9);e.push(160,200,240);return e;})();
// a plank off an old gate, stood by the empty furrow with the name on it: drawn afresh at each size, never blown up
const SIGN=(o,w)=>K.keep('fd-sign'+w+o.name+K.word(o.name,20).w,()=>{const h=round(w*.5),L=K.mk(w+4,h+round(w*.42),(w+4)>>1,h+round(w*.4)),b=max(1,round(w/40));K.on(L,()=>{L.ox=0;L.oy=0;for(const x of[.16,.8]){const X=round(w*x),q=max(2,round(w*.06));K.rc(X-1,2,q+2,L.h,DK);K.rc(X,2,q,L.h,WO+3);K.rc(X,2,max(1,q>>1),L.h,WO+5);}
    K.rc(0,1,w+4,h,DK+1);for(let y=2;y<h;y++)for(let x=1;x<w+3;x++){const g=K.noise2(x*.05,y*.7,55);K.px(x,y,y<2+b?BO+5:y>=h-b?WO+3:abs(y-round(h/2))<1?WO+3:g>.74?BO+3:BO+4);}
    if(w>=36){const cut=o.name.lastIndexOf(' '),A1=cut>0?[o.name.slice(0,cut),o.name.slice(cut+1)]:[o.name],q=[];for(const[i,n]of A1.entries()){let z=round(w*(i?.22:.25));while(z>7&&K.word(n,z).w>w-6)z--;const V=K.word(n,z);K.bl(V,(w+4)>>1,round(h*(A1.length>1?(i?.7:.28):.5))+1,0,false,RE+1);}}
    for(const x of[3,w])for(const y of[4,h-4])if(w>50)K.px(x,y,DK);});L.ox=(w+4)>>1;L.oy=L.h-2;return L;});
const SZ=12.4,SXW=-.5;
ARR.add('field',{len:LEN,brief:2.95,stillAt:1.35,marks:{pins_up:.2,crow:1.45,gate_opens:1.6,wind:2.4,back_row:3.45,boards:3.7,window_falls:4.45,window_lands:4.9},cues:[],draw(c,t,o){
  const C=cam(t),T=K.FB,L=K.lane(o);
  // sky, sun, far farms
  K.bl(SKY(),-20-(C.z*1.2),C.y-329);
  const dn=io(sg(t,2.6,4.3)),sx=lerp(38,30,dn),sy=C.y-lerp(48+t*1.2,16,dn),R=round(lerp(19,7,dn));K.ell(sx,sy,R+1,R+1,RE+4);K.ell(sx,sy,R,R,RE+3);K.each(sx-R-1,round(sy)+floor(R*.45),R*2+3,R,(x,y,q)=>q===RE+3?RE+4:NONE);
  // a few birds a long way up
  for(let i=0;i<5;i++){const x=112+i*9-abs(i-2)*2+t*5,y=C.y-86+abs(i-2)*5+i,f=sin(t*9+i*1.3)>0?-1:1;K.rc(x-3,y+f,2,1,SO+2);K.rc(x-1,y,3,1,SO+2);K.rc(x+2,y+f,2,1,SO+2);}
  const fs=C.y,fx=io(sg(t,2.2,4.1))*92;K.bl(FAR(),fx,fs+1+dn*6);const mx=156+fx,my=fs-24+dn*6;for(let k=0;k<4;k++){const a=t*1.5+k*PI/2;for(let q=2;q<13;q++){K.px(mx+cos(a)*q,my+sin(a)*q,WO+2);if(q>4)K.px(mx+cos(a+.16)*q,my+sin(a+.16)*q,SK+6);}}
  ground(C);
  // the crop, far to near
  let sign=false;for(const p of CROP.concat(END)){if(!sign&&p.Z<SZ){sign=true;const z=SZ-C.z,s=F/z;if(z<20){const w=max(8,round(s*.98/3)*3),x=90+(SXW-C.x)*s;K.bl(SIGN(o,w),x,C.y+C.h*s);}}if(p===END[0]||(p.i<0&&p.i>-2&&p.Z>11.1&&p.Z<13.4))continue;const z=p.Z-C.z;if(z<.62||z>27)continue;const s=F/z,h=round(p.s*s),x=90+(p.X-C.x)*s,y=C.y+C.h*s;if(x<-h||x>180+h||y>345+h)continue;const b=.18+p.Z*.075+p.q*.22,g0=sg(t,b,b+.38);if(g0<=0)continue;
    const g=back(g0,1.9);let k=gust(p,t)+sin(t*2.1+p.X*1.1+p.Z*.7)*.05;
    if(o.hint&&p.r===12&&p.i===1){const e=sg(t,2.86,2.94)*(1-sg(t,3.06,3.14));k=lerp(k,-1.1,e);}
    if(h>9){K.each(x-h*.02,y-h*.05,h*.62*g,max(2,h*.1),(i,j,q)=>{const u=(i-x-h*.28)/(h*.32),v=(j-y)/(h*.05);return u*u+v*v<1?K.sh(q,-2):NONE;});}
    if(h<3){K.rc(x,y-h*g,1,max(1,h*g),BO+5);continue;}
    const Q=K.pin3(h,0,0,PIN);plant(Q,h,x,y,min(1.06,g),k);
    if(h>10){const w=h*.13;for(let i=-w;i<=w;i++){const e=(1-(i*i)/(w*w))*h*.05+hash(round(i),p.r*20+p.i)*h*.03;K.rc(x+i,y-e,1,e+1,SO+(i<0?4:2));}if(g0<.8)for(let i=0;i<7;i++){const a=hash(i,p.r*31+p.i),v=sg(t,b,b+.5),r=max(1,h*.035);K.rc(x+(a-.5)*h*.9*v,y-sin(v*PI)*h*(.12+a*.22),r,r,SO+(i%3)+1);}}
  }
  // the gust itself: chaff in the air
  if(t>2.2&&t<3.7)for(let i=0;i<26;i++){const u=(t-2.2-hash(i,1)*.5)/(.75+hash(i,2)*.3);if(u<=0||u>=1)continue;const x=-10+u*210,y=C.y+20+hash(i,3)*190+sin(u*6+i)*7;K.rc(x,y,2+(i%3),1,i%3?SK+7:SK+4);if(i%4===0)K.rc(x+1,y-1,2,1,SK+6);}
  // the gate and its posts, in front of everything until we are through it
  const gz=1.02-C.z*.62;if(gz>.2){const s=1.02/gz,py=C.y+(172-118)*s,sw=back(io(sg(t,1.55,2.5)),.6)*1.36,x0=90-83*s,G=GATE(o),cs=max(.02,cos(sw)),jig=t>1.43&&t<1.7?sin((t-1.43)*42)*2.2*(1-sg(t,1.43,1.7)):0;
    // swung away from us: narrower, and the far edge smaller
    const w=166*s*cs,X0=round(x0+2);for(let i=0;i<w;i++){const X=X0+i;if(X<0||X>179)continue;const f=i/w,sx1=floor(f*166),v=s*(1-f*sin(sw)*.42),dy=py+(1-f)*0+(s-v)*30+jig*f;for(let Y=max(-45,floor(dy-4*v));Y<min(345,dy+108*v);Y++){const y2=floor((Y-dy)/v+4);if(y2<0||y2>=112)continue;const q=G.d[y2*166+sx1];if(q!==NONE)T.d[(Y+45)*180+X]=sw>.25?K.sh(q,sw>.9?-1:0):q;}}
    if(s<1.05){K.bl(POST(),2,py-6);K.bl(POST(),178,py-6);}else for(const[px,sd]of[[2,-1],[178,1]])K.turn(POST(),90+(px-90)*s,py-6*s,0,s);
  }
  if(t<2.75){const u=sg(t,1.45,2.7),hop=!u&&(t%1.1)<.12?-2:0;if(!u)K.bl(CROW(0),147,161+t*2+hop,0,true);else{const f=(t-1.45)*8.5,x=147-u*175-sin(u*3)*12,y=161-eo(u)*150-sin(f*PI*2)*2;K.bl(CROW(f%1<.5?1:2),x,y+8,0,true);}}
  // the back row comes up at the end of the furrow like the rest of the crop, and the boards are laid from under it
  {const u=sg(t,3.45,3.87),off=round((1-eo(u))*25);if(u>0)for(let y=48;y<70;y++){const Y=y+off;if(Y<70)for(let x=0;x<180;x++)T.d[(Y+45)*180+x]=L.d[(y+45)*180+x];}}
  if(t>3.5){const fl=y=>{for(let q=1;q<BOARDS.length;q++){const m=(q+q-1)/2,k=abs(m-9)/9,b=3.68+min(1,k/.6)*.6+hash(q,4)*.08,u=sg(t,b,min(LAND,b+.56));if(!u)continue;const Y=lerp(70,346,ei(u)*.35+u*.65);
      if(y>Y)continue;const a=max(0,round(bx(BOARDS[q-1],y))),e=min(180,round(bx(BOARDS[q],y)));if(e<=a)continue;const p=(y+45)*180,th=2+(Y-70)*.02;
      if(Y<345&&y>Y-th)for(let x=a;x<e;x++)T.d[p+x]=x===a||x===e-1?DK:WO+(y>Y-1?2:5);else for(let x=a;x<e;x++){T.d[p+x]=L.d[p+x];}
      if(Y<345&&y<=Y-th&&y>Y-th-1)for(let x=a;x<e;x++)T.d[p+x]=WO+7;}};for(let y=70;y<345;y++)fl(y);
    // the window comes down over the morning, painting and all, and stops with a thump
    const w=sg(t,4.45,LAND),E=round(lerp(-56,47,w*w))-(t>LAND&&t<LAND+.12?round(2*(1-(t-LAND)/.12)):0);if(w>0){for(let y=-45;y<=min(47,E);y++)T.d.set(L.d.subarray((y+45)*180,(y+46)*180),(y+45)*180);
      if(E<47){K.rc(0,E-5,180,7,DK);K.rc(0,E-4,180,1,DK+3);K.rc(0,E+2,180,1,DK);K.each(0,E+3,180,3,(x,y,q)=>K.sh(q,-2));}}
  }
  K.show(c,K.lut('fd'));
}});
})();
