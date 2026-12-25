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
// Tower Alley: very quiet. The Earth turns up from below, a pin tumbles by, then a wrench. We float in at the airlock and hang at its inner door. A breath; the iris opens; a ball drifts out, and then there is weight again, and the lane lights up from where it lands.
(()=>{
const A=ARR.A,K=A.K,{cl,sg,lerp,io,eo,ei,back,hash}=A,{floor,round,sin,cos,min,max,abs,exp,PI,hypot,atan2,sqrt,pow,asin}=Math,NONE=K.NONE;
const SP=K.ramp('0b0708 0f090a 2d1810 3c2216 593621 8a5a36 c3a782 f8f0dc'),OC=K.ramp('0a1428 12284a 1d3d68 2a578f 43779e 539ecb 90c8dc e0f4f4'),LA=K.ramp('12201c 20362c 3a5644 587a5a 7c9a6a a8b880 d0d8a0 f0f0c8'),DE=K.ramp('2a1410 54301c 8a5834 be8955 d8a870 efc77f f0deb2 fff4d8'),CO=K.ramp('24344c 44607c 6c8da5 aacdd3 dcecea f8f9ee ffffff ffffff'),
 HU=K.ramp('0a0a14 1a1c2c 32364c 545c72 808a9a acb6ba d6dad2 f8f6e8'),DK=K.ramp('05060c 0c0e18 161a28 242a3c 363e54 505a70 74809a a4b0c0'),OR=K.ramp('2c0f08 5c2410 97421a cc6a28 ee9440 fbc070 ffe4a8 fff8e0'),SL=K.ramp('080a1c 10163a 1a2660 28408c 3c60b4 6090d4 a0c4ec e4f4fc'),
 BO=K.ramp('142038 2c4468 5c7898 a8aeb0 dcd4c0 f2e8d0 fff6e2 fffef6'),RE=K.ramp('30101c 5c1822 902420 bc3428 dc5038 f48060'),LM=K.ramp('1a2408 3c5410 6c9018 a8d428 d4ff3a f0ffa0');
const PIN={id:'or',b:BO,r:RE,o:SP,lx:.5,ly:-.72,lz:.5};
const LEN=5.15,IN0=3.98,GR0=4.46,THUD=4.68,TR=52,DP=.9,RI=104;   // the hatch's radius, how deep the lock is, and the inner hatch's radius once we are at it (wider than the screen)
const R=235,EH=200;
const TEX=()=>K.keep('or-tex',()=>K.on(K.mk(700,200),L=>{for(let y=0;y<200;y++)for(let x=0;x<700;x++){const a=K.noise2(x*.014+4,y*.024,5)+(K.noise2(x*.05,y*.075,8)-.5)*.42+(K.noise2(x*.16,y*.2,9)-.5)*.12,sw=K.noise2(x*.012,y*.02,60)*40,b=K.noise2(x*.017+y*.012,(y+sw)*.055,21)+(K.noise2(x*.06,(y+sw)*.13,22)-.5)*.46+(K.noise2(x*.2,(y+sw)*.3,24)-.5)*.14;let c;
    if(b>.66)c=CO+(b>.71?5:4);else if(b>.635)c=CO+3;else if(a>.56){const d=K.noise2(x*.03,y*.06,40)+(a-.56)*.8;c=d>.62?DE+(d>.72?4:3):LA+(a<.58?2:d>.45?4:3);}else c=OC+(a>.52?4:3);L.d[y*700+x]=c;}}));
const MAP=()=>K.keep('or-map',()=>{const u=new Float32Array(180*EH),v=new Int16Array(180*EH),l=new Float32Array(180*EH);for(let y=0;y<EH;y++)for(let x=0;x<180;x++){const nx=(x-90)/R,ny=(y-R)/R,q=nx*nx+ny*ny,i=y*180+x;if(q>1){u[i]=-1;l[i]=(sqrt(q)-1)*R;continue;}const z=sqrt(1-q);u[i]=atan2(nx,z*.8-ny*.6)*170+200;v[i]=max(0,min(199,floor((asin(max(-1,min(1,z*.6+ny*.8)))/PI+.5)*230-10)));l[i]=nx*.55-ny*.62+z*.42;}return{u,v,l};});
const earth=(top,t)=>{const M=MAP(),T=TEX(),D=K.FB.d,ro=t*7;top=round(top);for(let y=-6;y<EH;y++){const Y=top+y;if(Y<-45||Y>344)continue;for(let x=0;x<180;x++){let d;const p=(Y+45)*180+x;if(y>=0){const i=y*180+x;if(M.u[i]>=0){const c=T.d[M.v[i]*700+(floor(M.u[i]+ro)%700+700)%700],l=M.l[i],e=R-hypot(x-90,y-R);let n=0;if(l<.5)n=-floor((.5-l)*5+A.thr(x&3,y&3));if(e<2){D[p]=CO+4;continue;}if(e<5){D[p]=OC+(e<3.5?6:5);continue;}if(e<9&&A.thr(x&3,y&3)>(e-5)/4)n+=1;D[p]=n?K.sh(c,n):c;continue;}d=M.l[i];}else d=hypot(x-90,y-R)-R;
    if(d<1.5)D[p]=OC+5;else if(d<3.2)D[p]=OC+3;else if(d<6&&A.thr(x&3,y&3)<(6-d)/3)D[p]=OC+2;}}};
const WR=()=>K.keep('or-wrench',()=>K.on(K.mk(17,56,8,28),L=>{const m=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)K.px(x+i,y+j,HU+(i===0?6:i<w*.4?5:i>w-2?2:4));};m(-3,-16,6,34);K.rc(-1,-12,2,24,HU+3);K.ell(0,-19,7,7,HU+5);K.ell(-1,-20,5,5,HU+6);K.ell(0,20,6.5,6.5,HU+4);K.ell(-1,19,4,4,HU+6);for(let y=-28;y<-18;y++)for(let x=-2;x<=2;x++)K.px(x,y,NONE);for(let y=0;y<56;y++)for(let x=0;x<17;x++)if(hypot(x-8,y-48)<2.8)L.d[y*17+x]=NONE;K.edge(L,DK,false);}));
// ---- the module we come in by, seen end on, its middle at 0,0 and its hatch open air
const HULL=o=>K.keep('or-hull'+o.name+K.word(o.name,22).w,()=>{const L=K.mk(260,260,130,130);K.on(L,()=>{let z=46;while(K.word(o.name,z).w>300)z--;const W1=K.word(o.name,z),rt=72,k0=1;
  for(let y=-128;y<=128;y++)for(let x=-128;x<=128;x++){const r=hypot(x,y),a=atan2(y,x);if(r>=118||r<TR)continue;const lx=(x*.5-y*.72)/r,bl=max(0,(y*.9-x*.2)/r);let c;const seg=n=>{const u=((a/(PI*2)*n)%1+1)%1;return min(u,1-u)*PI*2*r/n;};
    if(r<56){const l=-lx;c=r<53?DK:DK+max(1,min(6,round(3+l*3)));}                                      // the lip, its far side catching the light
    else if(r<59)c=OR+(r<57?2:lx>0?4:3);
    else if(r<83){let l=4.6+lx*1.5-(r>81?1.6:r<60.5?1:0);c=HU+max(1,min(7,floor(l+A.thr(x&3,y&3)*.8)));if(bl>.72&&r>79)c=OC+5;
      // the name goes round over the top; below it, warning stripes
      let q=atan2(x,-y);if(abs(q)<1.3&&r>=60){c=r<61.2||r>81.6?DK:DK+(lx>.35?3:2);if(abs(q)>1.27)c=DK;let n=0;for(let k=0;k<4;k++){const u=floor(q*rt*2+W1.w/2+(k&1)),v=floor((rt-r)*2+W1.h/2+(k>>1));if(u>=0&&v>=0&&u<W1.w&&v<W1.h&&W1.d[v*W1.w+u]!==NONE)n++;}if(n>1)c=CO+5;}
      if(abs(q)>2.05&&r>63&&r<77){const s=((a*rt+(r-63))/9%2+2)%2;c=s<1?OR+(r<64?6:4):DK+1;if(r>75.8)c=DK+(s<1?3:1);}
      if(abs(abs(q)-1.62)<.2&&r>64&&r<76){const e=hypot((abs(q)-1.62)*rt,r-70);if(e<5.4)c=e>4.4?DK:e>3?HU+3:lx*0+HU+(e<1.5&&floor(r)%2===0?2:6);}}
    else if(r<86)c=DK+(r<84?0:lx>0?5:2);
    else if(r<112){const s=seg(12),l=4.1+lx*2.4-(r-86)*.03-(hash(floor(a/(PI*2)*12+12),3)>.6?.7:0);c=HU+max(1,min(7,floor(l+A.thr(x&3,y&3)*.8)));if(s<1)c=HU+1;else if(s<2.1)c=HU+min(7,max(2,floor(l+1.5)));else if(s<6&&abs(r-90)<1.4||s<6&&abs(r-107)<1.4)c=abs(s-4.4)<.9?HU+(lx>0?7:2):c;if(bl>.55&&r>103&&A.thr(x&3,y&3)<(r-101)/11)c=OC+4;}
    else c=r>116.5?DK:bl>.4?OC+(r<114?4:6):lx>.35?HU+7:DK+3;
    K.px(x,y,c);}
  // small port windows with somebody's lamp on, a handrail, a vent
  for(const[a,w]of[[-2.62,1],[-.52,1],[.4,0],[2.75,0]]){const x=cos(a)*98,y=sin(a)*98;K.ell(x,y,7,7,DK);K.ell(x,y,6,6,HU+6);K.ell(x,y,4.6,4.6,DK);K.ell(x,y,4,4,w?OR+5:SL+2);if(w)K.rc(x-3,y+1,6,2,OR+3);K.px(x-1,y-2,w?OR+7:SL+6);K.px(x-2,y-1,w?OR+7:SL+5);}
  for(let i=-14;i<=14;i++){const a=-PI/2+i*.011;K.rc(cos(a)*103,sin(a)*103,1,2,OR+4);K.px(cos(a)*103,sin(a)*103-1,OR+6);}
});return L;});
const WING=()=>K.keep('or-wing',()=>K.on(K.mk(230,74,0,37),()=>{K.rc(0,-5,230,10,DK);K.rc(0,-4,230,8,HU+3);K.rc(0,-4,230,2,HU+6);for(let x=6;x<230;x+=9){K.ln(x,-3,x+8,3,HU+1);}for(const s of[-1,1])for(let k=0;k<4;k++){const x=24+k*50,y=s<0?-36:7;K.rc(x-1,y-1,47,31,DK);for(let j=0;j<29;j++)for(let i=0;i<45;i++){const g=i%9===0||j%7===0;K.px(x+i,y+j,SL+(g?6:((i+j*1.4+k*13)%62<14?5:3)+(j<9&&s<0?0:-(j%7>4?1:0))));}K.rc(x,y,45,1,OR+5);}}));
const DOOR=()=>K.keep('or-door',()=>K.on(K.mk(108,108,54,54),()=>{for(let y=-52;y<=52;y++)for(let x=-52;x<=52;x++){const r=hypot(x,y);if(r>52)continue;const lx=(x*.5-y*.72)/52;let l=3.6+lx*2.2+(K.noise2((x+60)*.08,(y+60)*.3,3)-.5)*.6;if(abs(x)<1)l=0;else if(abs(x)<2.4)l=x<0?5.5:2;if(r>48)l=r>50.5?1:l+1;if(abs(abs(x)-27)<1&&abs(y)<34)l=x<0||x>27?2:5.4;K.px(x,y,HU+max(0,min(7,floor(l+A.thr(x&3,y&3)*.7))));}
  // braces, a row of vents over the top, and the two long handles
  for(const q of[-1,1])for(let k=0;k<36;k++)for(let w=0;w<4;w++){const x=q*(5+k*.95),y=-22+k*1.15+w;if(hypot(x,y)<47)K.px(x,y,w===0?HU+7:w===3?HU+1:HU+5);}
  for(let k=0;k<3;k++)for(const q of[-1,1]){K.rc(q<0?-27+k*3:4,-40+k*5,23-k*3,3,DK);K.rc(q<0?-26+k*3:5,-39+k*5,21-k*3,1,DK+3);}
  for(const q of[-1,1]){K.rc(q*6-2,-7,4,24,DK);K.rc(q*6-1,-6,2,22,OR+4);K.rc(q*6-1,-6,1,22,OR+6);}
  for(let x=-46;x<=46;x++)if(abs(x)>2)for(let y=30;y<37;y++){if(hypot(x,y)>47)continue;const q=((x+y)/7%2+2)%2;K.px(x,y,q<1?OR+4:DK+1);}}));
const STARS=[];for(let i=0;i<110;i++)STARS.push([hash(i,40)*200-10,hash(i,41)*420-60,hash(i,42),hash(i,43)]);
// where we are: c is how far in. Scale of a thing at depth z is 1/(1+z-c)
const CAM=t=>t<2.5?lerp(-3.3,0,io(sg(t,.25,2.5))):lerp(lerp(0,.5+DP,io(sg(t,3.02,3.68))),DP+.8,io(sg(t,4.5,4.98)));   // at DP+.5 we hang before the inner door
// a flat steel tool drawer's worth of small things that were left floating in the lock
const BITS=[[38,96,1.9,'bolt'],[143,84,-1.4,'nut'],[34,214,1.2,'pen'],[116,236,-1.7,'bolt'],[150,150,1.5,'nut']];
const bit=(x,y,a,k,n)=>{const g=K.keep('or-'+k,()=>K.on(K.mk(19,19,9,9),L=>{if(k==='bolt'){K.rc(-2,-2,5,10,HU+4);K.rc(-2,-2,2,10,HU+6);for(let j=0;j<8;j+=2)K.rc(-2,j,5,1,HU+2);K.rc(-4,-6,9,5,HU+5);K.rc(-4,-6,9,1,HU+7);K.rc(-4,-2,9,1,HU+2);}else if(k==='nut'){K.ell(0,0,6,5.4,OR+4);K.ell(-1,-1,4.4,4,OR+5);K.ell(0,0,2.4,2.4,DK);}else{K.rc(-1,-8,3,14,RE+3);K.rc(-1,-8,1,14,RE+5);K.rc(-1,-8,3,2,HU+6);K.rc(0,6,1,2,DK+5);}K.edge(L,DK,true);}));K.turn(g,x,y,a,1,n||0);};
// the player's own ball, cut out of the lane's picture, and the boards that were under it
const BALL=L=>K.keep('or-ball'+(L.id||(L.id=++IDS)),()=>{const b=K.mk(23,23,11,11);for(let y=0;y<23;y++)for(let x=0;x<23;x++)if(hypot(x-11,y-11)<10.6)b.d[y*23+x]=L.d[(y+222+45)*180+x+79];const q=K.mk(180,390,0,45);q.d.set(L.d);for(let y=221;y<250;y++)for(let x=74;x<110;x++)q.d[(y+45)*180+x]=L.d[(y+45)*180+x-36];return{b,q};});let IDS=0;
ARR.add('orbit',{len:LEN,brief:2.5,stillAt:2.7,marks:{earth_rises:.1,pin_passes:.6,wrench_passes:1.55,module:1.9,outer_door:2.95,breath:3.68,lock_light:IN0,inner_door:IN0+.02,gravity:GR0,ball_lands:THUD,lamps:THUD,lane:4.98},cues:[],draw(c,t,o){const D=K.FB.d,C=CAM(t),L=K.lane(o);
  // everything stops for the breath before the inner door
  const FZ=3.62,tb=t<FZ?t:t<IN0?FZ:t-(IN0-FZ),u1=io(sg(t,.25,2.45)),cx=round(lerp(140,90,u1)),cy=round(lerp(30,150,u1));
  const s0=C<.985?1/(1-C):999,rout=118*s0;
  if(s0<2.6){for(let i=0;i<D.length;i++)D[i]=SP+1;const nb=K.keep('or-neb',()=>{const a=new Int8Array(180*390);for(let y=0;y<390;y++)for(let x=0;x<180;x++){const b=1-abs((y-45)-(x*.62+22)-(K.noise(x*.03,4)-.5)*40)/34,v=b+(K.noise2((x+y*.6)*.03,(y-x*.5)*.05,71)-.5)*.9;a[y*180+x]=v>.75?2:v>.22+A.thr(x&3,y&3)*.2?1:0;}return a;});
    for(let i=0;i<D.length;i++)if(nb[i])D[i]=SP+1+nb[i];
    const pan=u1*-16;for(let k=0;k<62;k++){const[X,Y,a,b]=STARS[k],x=X+pan*(.3+a*.5),y=Y+pan*.8,tw=sin(tb*2.4+a*40)>.85;K.rc(x,y,b>.9?2:1,b>.9?2:1,(b>.75?CO:SP)+(b>.75?5:b>.4?6:5)-(tw?1:0));}
    {const x=26+pan*.4,y=26+pan*.5,q=sin(tb*2)>.4?8:7;K.rc(x-q,y,q*2+1,1,DE+3);K.rc(x,y-q-2,1,q*2+5,DE+3);K.rc(x-3,y-1,7,3,DE+5);K.rc(x-1,y-4,3,9,DE+5);K.rc(x-1,y-1,3,3,DE+7);}
    earth(t<1.6?lerp(214,172,eo(sg(t,0,1.6))):lerp(172,212,io(sg(t,1.6,2.6))),tb);
    const wg=WING(),sw=s0*.92;if(s0<1.2){K.turn(wg,cx+100*s0,cy,0,sw);K.each(cx-100*s0-230*sw,cy-37*sw,230*sw+1,74*sw,(x,y)=>{const u=floor((cx-100*s0-x)/sw),v=floor((y-cy)/sw+37);return u<0||u>=230||v<0||v>=74?NONE:wg.d[v*230+u];});}
  }
  const H=HULL(o),dO=DOOR(),B=BALL(L),s1=1/max(.02,1.06-C),oo=io(sg(t,2.95,3.45))*55,amb=t<IN0,rot=tb*4.5,Ri=TR/max(.02,1+DP-C),rho=io(sg(t,IN0+.02,IN0+.45))*RI*1.06,ow=Ri/RI,
    x0=max(0,floor(cx-rout)),x1=min(180,Math.ceil(cx+rout)+1),y0=max(-45,floor(cy-rout)),y1=min(345,Math.ceil(cy+rout)+1),landed=t>=THUD,shut=rho<RI*1.05&&!landed,w=1/ow,ph0=.35+rho/RI*.9,CO_=[0,1,2,3,4,5,6,7].map(i=>cos(ph0+i*PI/4)),SI_=[0,1,2,3,4,5,6,7].map(i=>sin(ph0+i*PI/4));
  // the lane lights in three steps away from where the ball came down
  const litY=y=>y>=176?THUD:y>=98?THUD+.13:THUD+.26;
  for(let y=y0;y<y1;y++){const a=t-litY(y),ln=a<0?-6:0;for(let x=x0;x<x1;x++){const dx=x-cx,dy=y-cy,r2=dx*dx+dy*dy;if(r2>rout*rout)continue;const p=(y+45)*180+x,rp=sqrt(r2);
    if(s0<900&&rp>=TR*s0){const u=floor(dx/s0+130.5),v=floor(dy/s0+130.5);if(u>=0&&v>=0&&u<260&&v<260){const k=H.d[v*260+u];if(k!==NONE)D[p]=k;}continue;}
    if(oo<54.5&&C<1){const ex=dx/s1,ey=dy/s1,side=ex<0?-1:1,ux=ex-side*oo;if(ux*side>=0||oo===0){const u=floor(ux+54.5),v=floor(ey+54.5);if(u>=0&&v>=0&&u<108&&v<108){const k=dO.d[v*108+u];if(k!==NONE){D[p]=rp/s1>47?K.sh(k,-1):k;continue;}}}}
    if(rp>=Ri){const z=TR/max(.5,rp)-1+C,a2=atan2(dy,dx),f=max(0,z/DP),pw=rp-Ri;   // the lock's wall, and the hatch's own rim, always as thick as this on the screen
      if(pw<12*min(1,ow+.15)){const l=(dx*.5-dy*.72)/rp,g=pw/min(1,ow+.15);let k=g<2?DK:g<4.2?OR+(l>0?4:3):g<10.5?HU+max(1,min(6,floor(3.4-l*2.2+A.thr(x&3,y&3)*.6))):DK;D[p]=k;continue;}
      const ph=((z*7.4)%1+1)%1,sg_=((a2/(PI*2)*10)%1+1)%1,near=max(0,1-rp/(TR*4));let l=1.5+sin(a2)*.9*(1-f)+(ph<.12?1.7:ph<.2?-1.3:0);if(sg_<.05)l-=1.2;let k=HU+max(0,min(5,floor(l+A.thr(x&3,y&3)*.6)));
      if(sin(a2)>.55&&f<.35&&C<.7)k=OC+max(1,min(5,floor(l+1.6)));
      if(z>.36&&z<.5&&sg_>.38&&sg_<.62){const on=amb?(cos(a2-rot)>.2?6:3):4;k=(amb?OR:LM)+max(1,on-floor(rp/45));}else{const n=amb&&t>3?floor(max(0,cos(a2-rot))*1.3+A.thr(x&3,y&3)*.7):0;if(n)k=K.sh(k,n);}
      D[p]=k;continue;}
    // the iris: eight steel leaves, each lapped over the next
    if(shut){const X=dx/ow,Y=dy/ow,V=X*CO_[7]+Y*SI_[7]>rho;let i=-1,pv=V;for(let q=0;q<8;q++){const n=X*CO_[q]+Y*SI_[q]>rho;if(n&&!pv){i=q;break;}pv=n;}
      if(i>=0){const h=(i+7)&7,d=X*CO_[i]+Y*SI_[i]-rho,e=rho-(X*CO_[h]+Y*SI_[h]),lg=CO_[i]*.45-SI_[i]*.8;
        let l=2.9+lg*1.5;if(d<1.1*w)l=6.5;else if(d<2.4*w)l+=1;if(e<1.4*w)l=.6;else if(e<4*w)l-=1;let k=HU+max(0,min(6,floor(l+A.thr(x&3,y&3)*.5)));
        if(d>38&&d<50&&e>7){const q=((e/9)%2+2)%2;k=q<1?OR+(d<39.5?6:4):DK+1;}const R0=X*X+Y*Y;if(R0>7744&&R0<8649&&e>22&&e<28)k=(amb?OR:LM)+4;if(rho>2)k=K.sh(k,-1);D[p]=k;continue;}}
    const k=(landed?L:B.q).d[p];D[p]=ln?K.sh(k,ln):k;}}
  // what floats out there: the pin first, slowly, then a wrench that keeps below the name
  if(t<2.6){const p=(t-.3)/1.75,x=-46+p*258,y=236-p*92+sin(p*3)*8;if(p>-.1&&p<1.15)K.bl(K.pin3(84-p*22,.7+t*1.25,sin(t*1.5+.4)*1.05,PIN),x,y);
    const w=(t-1.4)/1.35;if(w>-.1&&w<1.15){const q=K.keep('or-wr2',()=>WR());K.turn(q,-24+w*236,cy+88*min(1,s0)+20-w*10,t*1.5,.8);}}
  // small things left floating in the lock. They stop when the world does; so should the pin
  if(t>3.05&&t<5){const g=max(0,t-GR0),k=sg(t,3.05,3.68),e=lerp(.12,1,io(k));for(const[i,[bx,by,v,kind]]of BITS.entries()){const x=90+(bx-90)*e,y=150+(by-150)*e+(tb-3.6)*(i&1?5:-6)+g*g*1500;if(e<.45||y>360)continue;bit(x,y,tb*v*1.7+i+g*3*(i&1?1:-1),kind);}
    const tp=o.hint?t:tb,h=30*min(1,e*1.1),y=150+(64)*e-(tb-3.6)*5+g*g*1500;if(e>.3&&y<370)K.bl(K.pin3(h,1.1+tp*3.1,.45*sin(tp*1.6),PIN),90-(-46*e),y);}
  // the ball
  if(t>IN0+.1&&!landed){const u=sg(t,IN0+.1,GR0),g=max(0,t-GR0),gy=g/(THUD-GR0),x=90+sin(u*2.4)*3*(1-gy),y=lerp(lerp(136,150,eo(u)),233,gy*gy),z=lerp(.38,1,eo(u));if(rho>13)K.turn(B.b,x,y,(1-u)*-1.5,z>.97?1:z);
    if(gy>0)K.each(78,238,26,7,(i,j,c)=>{const a=(i-91)/(4+9*gy),b=(j-241)/(1+2.4*gy);return a*a+b*b<1?K.sh(c,-2):NONE;});}
  // it lands: a ring of dust, close to the boards
  if(landed&&t<THUD+.22){const u=(t-THUD)/.22;for(let k=0;k<10;k++){const a=k<5?-1:1,q=(k%5)/5;K.rc(90+a*(11+u*(14+q*16)),241-u*q*9,2,1,SL+6-floor(u*3));}}
  K.show(c,K.lut('or'));
}});
})();
