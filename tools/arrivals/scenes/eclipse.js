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
// Downsview Alley: noon through a rock arch, long boards of stone. The moon goes over the sun, its shadow runs at us, the stars are all there at once; by the light of the ring the odd stones out there are pins. The sun comes back along the boards, and they are a lane.
(()=>{
const A=ARR.A,K=A.K,{cl,sg,lerp,io,eo,ei,back,hash}=A,{floor,round,sin,cos,min,max,abs,exp,PI,hypot,atan2,sqrt,pow,log}=Math,NONE=K.NONE;
// every stuff has its noon steps and, NT further on, its steps by the light of the ring
const SK=K.ramp('b0687c c47c80 d59282 e4aa86 f0c088 f8d498 fce6b4 fff6da'),RO=K.ramp('2a1218 4e2320 7a3a28 a35532 c4713e dc9450 f0b870 fde0a0'),GR=K.ramp('4a2020 743626 9c5030 bc6c3c d28848 e4a45c f2c07c fce0a8'),
 ME=K.ramp('6a3a58 86486a a25a70 bc6e74 d08674 e0a07a ecba88 f8d8a4'),VE=K.ramp('241a18 38301e 525028 6c7034 8a8c44 a8a658 c8c078 e4dca0'),ST=K.ramp('4a2018 74361f 9c5030 b8683a cc7e48 dc9858 ecb674 f8d49c'),BA=K.ramp('3e1a14 5a2618 723220 8a402a a05236 b86844 cc8456 e0a070');
const NT=K.ramp('04040f 070818 0d0e2d 16143a 221a44 31244e 4c3560 6f4a70')-SK;
K.ramp('0c0a0c 171214 231a1c 332224 4e2c28 7c4630 c88444 fbd288');K.ramp('120a18 20132a 301e3a 46304e 6b3a4a a05a44 d5914f fbd890');K.ramp('0a0818 161028 251a3a 372750 4e3659 744458 b44e50 e07a5c');
K.ramp('050508 0a0a0e 121216 1c1a20 2a2228 463030 7c5030 c88a4c');K.ramp('1a1018 38283a 5e4854 907672 bca492 e0ccac f6e8ca fffaea');K.ramp('1c0810 340c14 541418 7c2020 a43428 c84c34 e07048 f4a070');
const SU=K.ramp('d8843c f4bf6e fbd890 fdf3d2 fffdf2'),MO=K.ramp('100e14 1d1a19 2c2424'),RL=K.ramp('a01818 e03424 ff7a50');
const PIN={id:'ec',b:ST,r:BA,o:RO,lx:0,ly:-.85,lz:.5};
const LEN=5.1,SUN=90,DK0=1.92;
const cam=t=>{const u=io(sg(t,2.98,4.3));return{u,hz:lerp(168,43,u),h:lerp(1,1.25,u),z:u*7,ar:1+pow(sg(t,2.98,3.85),1.6)*.8};};
// ---- the arch we stand under, with the name cut in its lintel
const mouth=(x,y)=>{const u=abs(x-90+K.noise(y*.07,4)*7-3.5)/(62+K.noise(y*.16,8)*5),top=55+pow(min(1.4,u),3.4)*56+K.noise(x*.12,2)*4;return u>1?-.6-hypot((u-1)*62,max(0,108-y)*.8):min((y-top),(1-u)*62);};   // above 0: open air, and how far from the rock
const ARCH=o=>K.keep('ec-arch'+o.name+K.word(o.name,20).w,()=>{const L=K.mk(180,390,0,45);K.on(L,()=>{for(let y=-45;y<345;y++)for(let x=0;x<180;x++){const m=mouth(x,y);if(m>0)continue;const d=-m,bend=y+sin(x*.03)*5+K.noise(x*.04,6)*9,s=K.noise2(x*.022,bend*.16,3),n=K.noise2(x*.11,y*.2,19),str=floor(bend/7);let l=2.2+(s-.5)*3.6+(n-.5)*1.5+(hash(str,2)-.5)*1.1;
      if(((bend%7)+7)%7<1&&K.noise(x*.09,str+40)>.36)l-=1.8;if(d<1.2)l=6.6;else if(d<3.5)l=max(l+1.4,5);else if(d<8)l+=.7;K.px(x,y,RO+max(1,min(7,floor(l+A.thr(x&3,y&3)*.35))));}
    for(let k=0;k<9;k++){let x=hash(k,31)*180,y=-45+hash(k,32)*330;for(let i=0;i<14+hash(k,33)*26;i++){if(K.at(x,y)!==NONE&&mouth(x,y)<-4){K.px(x,y,RO+1);if(K.at(x+1,y)!==NONE)K.px(x+1,y,RO+4);}x+=hash(i,k+50)*2.4-1.2;y+=1;}}
    for(let y=SB[1]-2;y<SB[1]+SB[3]+3;y++)for(let x=SB[0]-2;x<SB[0]+SB[2]+2;x++){const a=x-SB[0],b=y-SB[1],in_=a>=0&&b>=0&&a<SB[2]&&b<SB[3];if(!in_){K.px(x,y,RO+(b<0||a<0?0:5));continue;}K.px(x,y,RO+(b<1||a<1?0:b>SB[3]-2||a>SB[2]-2?3:K.noise2(x*.03,y*.25,90)>.66?2:1));}
    // boulders at its feet
    for(const[x,y,r]of[[-2,300,30],[30,322,19],[182,306,32],[150,330,17],[60,344,12]])for(let j=-r;j<=r;j++)for(let i=-r*1.3;i<=r*1.3;i++){const u=i/(r*1.3),v=j/r,q=u*u+v*v+(K.noise2((x+i)*.12,(y+j)*.12,9)-.5)*.35;if(q>1)continue;const l=3.1-v*2.6-abs(u-.0)*1+(K.noise2((x+i)*.2,(y+j)*.25,14)-.5)*1.8;K.px(x+i,y+j,RO+(q>.9?0:max(1,min(6,floor(l+A.thr((x+i)&3,(y+j)&3)*.4)))));}
  });return L;});
const SB=[7,17,166,28];
const BED=()=>K.keep('ec-bed',()=>{const a=new Float32Array(180*390);for(let y=-45;y<345;y++)for(let x=0;x<180;x++){const bend=y+sin(x*.03)*5+K.noise(x*.04,6)*9,n=floor(bend/14);a[(y+45)*180+x]=(345-n*14)/390+(hash(n,71)-.5)*.1;}return a;});
const LETTERS=o=>K.keep('ec-name'+o.name+K.word(o.name,20).w,()=>{let s=24;while(K.word(o.name,s).w>154)s--;return K.word(o.name,s);});
const NY=31;
// ---- far country
const FAR=()=>K.keep('ec-far',()=>K.on(K.mk(240,70,30,60),L=>{for(let x=-30;x<210;x++){const d=abs(x-90)/90,y1=-5-pow(d,1.6)*30-K.noise(x*.07,3)*9,y2=-2-pow(d,2)*17-K.noise(x*.11,7)*7;
    for(let y=round(y1);y<2;y++){const e=y-y1,g=K.noise2(x*.09+y*.12,y*.32,12);K.px(x,y,ME+(e<1.5?6:g>.63?3:g<.3?1:2));}for(let y=round(y2);y<2;y++){const e=y-y2,g=K.noise2(x*.1,y*.4,33);K.px(x,y,RO+(e<1.2?6:g>.6?4:2));}}
  for(const[x,w,h]of[[2,15,24],[163,20,29],[30,7,13]])for(let j=0;j<h;j++){const k=w/2*(1+j/h*.35)+(hash(j>>1,x)-.5)*2;for(let i=round(-k);i<=k;i++)K.px(x+i,-h+j,RO+(j<1?7:i<-k+2?5:i>k*.4?1:(j%5===4?2:3)));}L.ox=120;}));
const cactus=(x,y,h)=>{const T=(x0,y0,w,q)=>{for(let j=0;j<q;j++)for(let i=0;i<w;i++)if(!(j===0&&(i===0||i===w-1)))K.px(x0+i,y0+j,VE+(i===0?5:i<w*.45?4:i===w-1?1:3)-(i%3===2?1:0));},w=max(3,round(h*.15)),a=max(2,round(h*.11));{T(x-w/2,y-h,w,h);T(x-w/2-a*2,y-h*.72,a,h*.3);for(let i=0;i<a;i++)K.rc(x-w/2-a*2,y-h*.42+i,a*2+1,1,VE+(i<1?4:2));T(x+w/2+a,y-h*.86,a,h*.34);for(let i=0;i<a;i++)K.rc(x+w/2-1,y-h*.52+i,a*2+1,1,VE+(i<1?4:2));}};
// the boards of rock: Z runs away, seams between them, cracks and grit on them
const front=t=>t<1.35?1e6:exp(lerp(5,-.6,pow(sg(t,1.35,1.92),.8)));   // how far off the shadow's edge is
const ground=(C,t)=>{const D=K.FB.d,F=150,zf=front(t),dk=t>=1.92;for(let y=max(-45,floor(C.hz)+1);y<345;y++){const s=(y-C.hz)/C.h,Z=C.z+F/s,q=(y+45)*180,pre=F/s,m=s<14?4:s<34?10:s<80?22:44,cz=floor(Z*m*.6),near=(pre-zf)/max(.12,zf*.09);
  for(let x=0;x<180;x++){const X=(x-90)/s,b=X/.42+.5,n=floor(b),u=b-n,sz=floor(Z*.75+hash(n,3)*9),e=Z*.75+hash(n,3)*9-sz;let l=3.5+(hash(n,1)-.5)*2.2+(hash(n*7+3,sz)-.5)*.8;
    if(s>5&&(u<.55/s/.42+.02||u>1-.03))l=1;else if(u<.12)l+=1;else if(u>.86)l-=.7;if(s>10&&e*F<s*.022*F/ (Z-C.z)*1.2&&e<.05)l=min(l,1.4);
    const h=hash(floor(X*m)+611,cz);if(h>.965)l+=.9;else if(h<.035)l-=1;if(s>18&&K.noise(X*9+n*13,n+5)<.16)l-=.9;
    const dark=dk||near>A.thr(x&3,y&3);if(dark)l+=max(0,1.6-abs(x-90)/(20+(y-C.hz)*.42))*1.15-.5;else if(near>-1.4)l-=1;
    D[q+x]=(dark?NT:0)+GR+max(0,min(dark?6:7,floor(l+A.thr(x&3,y&3)*.45)));}}};
const STARS=[];for(let i=0;i<120;i++)STARS.push([hash(i,20)*180,-45+hash(i,21)*225,hash(i,22),hash(i,23)]);
const TW=()=>K.keep('ec-weed',()=>K.on(K.mk(27,27,13,13),()=>{for(let k=0;k<9;k++){const a=k*.7,r=6+hash(k,5)*6;for(let i=0;i<44;i++){const b=i/44*PI*2,x=cos(b)*r*(.5+hash(k,6)*.6),y=sin(b)*r;K.px(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),VE+(hash(i>>2,k)>.55?6:hash(i>>2,k+20)>.5?4:2));}}}));
// what the pins look like until then: stubs of weathered rock, no two alike
const STONE=i=>K.keep('ec-stone'+i,()=>K.on(K.mk(15,20,7,18),L=>{const h=9+floor(hash(i,81)*6),w=2.2+hash(i,82)*1.6,lean=(hash(i,83)-.5)*3,cap=hash(i,84)>.5;for(let j=0;j<h;j++){const v=j/h,k=w*(cap&&v<.35?1.25:.75+v*.55)+(hash(j>>1,i+90)-.5)*1.4,x0=(1-v)*lean;for(let q=round(x0-k);q<=x0+k;q++)K.px(q,-h+j+1,RO+(j<1?6:q<x0-k*.3?5:q>x0+k*.45?2:(j%4===3?2:4)));}K.edge(L,RO+1,true);}));
const RACK=[];for(let r=3;r>=0;r--)for(let i=0;i<=r;i++)RACK.push([(i-r/2),r]);
const day=c=>{const b=c&4095;return b>=SK+NT&&b<SK+NT*2?b-NT:c;};
ARR.add('eclipse',{len:LEN,brief:2.5,stillAt:2.6,marks:{moon:.1,shadow_runs:1.35,dark:1.92,stars:1.95,ring_flares:1.98,through_the_arch:3.0,light_runs_down:3.92,lane:4.9},cues:[],draw(c,t,o){const D=K.FB.d,C=cam(t),L=K.lane(o);
  const sy=lerp(SUN,15,C.u),sx=lerp(90,85,C.u),R=lerp(19,17,C.u),dark=t>=1.92,sd=sg(t,1.38,1.9);
  // the sky: hot and hazy, and dark from the horizon up when the shadow comes
  const HZ=K.keep('ec-haze',()=>{const a=new Float32Array(180*390);for(let y=-45;y<345;y++)for(let x=0;x<180;x++)a[(y+45)*180+x]=K.noise(x*.02+y*.013,floor(y*.14))*.5;return a;});
  for(let y=-45;y<min(345,C.hz+2);y++){const up=(C.hz-y)/200,q=(y+45)*180;for(let x=0;x<180;x++){const d=hypot(x-sx,y-sy),w=HZ[q+x];let l=5.4-up*5+w+max(0,1-d/62)*3.4*(1-sg(t,.2,1.3)*.55)-sg(t,.5,1.4)*.8;const k=dark||(sd>0&&(1-up*1.05)*.5+sd*1.5-1+(abs(x-90)/90)*-.12>A.thr(x&3,y&3)*.25+.25);
      if(k)l=1.7+(y-C.hz+110)/110*2.1+w*.8+max(0,1-(d-R)/30)*2.6;D[q+x]=(k?NT:0)+SK+max(0,min(7,floor(l+A.thr(x&3,y&3)*.8)));}}
  if(t>1.95)for(const[X,Y,a,b]of STARS){const y=Y*(1-C.u*.45)-C.u*18,e=sg(t,1.95+a*.05,2.05+a*.05);if(y>C.hz-3||hypot(X-sx,y-sy)<R+5||!e)continue;const tw=sin(t*3+a*30)>.75;K.rc(X,y,b>.8?2:1,b>.8?2:1,b>.5?SU+3:SK+NT+7);if(b>.93){const r=e<1?5:tw?2:3;K.rc(X-r,y,r*2+1,1,SU+1);K.rc(X,y-r,1,r*2+1,SU+1);K.rc(X-1,y,3,1,SU+3);K.rc(X,y-1,1,3,SU+3);}}
  // the sun, and the moon that nobody sees until it is in the way
  const mo=t<1.92?lerp(39,0,pow(sg(t,-.25,1.92),.9)):t<3.15?0:io(sg(t,3.15,4.2))*13,mx=sx+mo*(t<2?.86:1),my=sy-mo*(t<2?.5:.2);
  {const r=R+.6;if(dark){const f=t<2.03?sg(t,1.92,2.03):1-io(sg(t,2.03,2.6))*.62;K.each(sx-54,sy-54,109,109,(x,y,q)=>{const d=hypot(x-sx,y-sy);if(d>R+34||d<R)return NONE;const a=atan2(y-sy,x-sx),ray=K.noise(a*4.2+7,3)*.55+K.noise(a*11,5)*.45,v=(1-(d-R)/(9+ray*25*(.7+f*.6)))*(1.1+f*.8);return v>.25+A.thr(x&3,y&3)*.95?(v>1.55?SU+2:v>1.05?SU+1:SU):NONE;});}
    K.ell(sx,sy,r,r,SU+(dark?4:3));if(!dark){K.ell(sx,sy,R-2,R-2,SU+4);}
    // the moon's disc: the colour of the sky it is in front of, until it is dark
    K.each(sx-26,sy-26,53,53,(x,y)=>{const e=hypot(x-sx,y-sy),d=hypot(x-mx,y-my);if(d>R-(dark?.9:.2)||(!dark&&e>r+.5))return NONE;return dark?MO+(d>R-4&&x>mx?0:1):SK+(sd>.35?NT+3:0)+(y-sy>A.thr(x&3,y&3)*18-6?2:1);});
    // the last bead of sun
    if(dark&&t<2.75){const k=t<2.03?eo(sg(t,1.94,2.03)):1-io(sg(t,2.03,2.75)),bx=sx-R*.72,by=sy-R*.66,q=round(26*k);if(q>0){K.ell(bx,by,1.5+4.5*k,1.5+4.5*k,SU+4);for(let i=-q;i<=q;i++){const w=max(0,2.4*(1-abs(i)/q));K.rc(bx+i,by-w/2,1,max(1,w),SU+3);K.rc(bx-w/2,by+i,max(1,w),1,SU+3);if(abs(i)<q*.45){K.px(bx+i,by+i,SU+2);K.px(bx+i,by-i,SU+2);}}}}}
  if(!dark)for(let i=0;i<2;i++){const a=t*1.1+i*2.6,x=128+cos(a)*17-i*14,y=112+sin(a)*5+i*9,f=sin(t*2+i)>.6?1:0;K.ln(x-5,y-2+f,x-1,y,RO+1);K.ln(x+1,y,x+5,y-2+f,RO+1);K.rc(x-1,y,3,1,RO);}
  // far country, turned over to the dark as the shadow reaches it
  const fd=t>1.42,y0=C.hz+1;{const T=FAR(),k=1+C.u*.25;K.turn(T,90,y0,0,k,0);if(fd)K.each(0,y0-85,180,87,(x,y,q)=>q>=RO&&q<BA+8?q+NT:NONE);}
  // what is on this layer goes dark by its own depth
  const put=(z,f)=>{const n=front(t)<z||dark;const M=K.keep('ec-tmp',()=>K.mk(180,390,0,45));M.d.fill(NONE);K.on(M,f);const s=M.d;for(let i=0;i<s.length;i++)if(s[i]!==NONE)D[i]=n&&s[i]<SK+NT?s[i]+NT:s[i];};
  ground(C,t);
  put(12,()=>{const g=1+C.u*.7;cactus(33-C.u*70,C.hz+12*g,34*g);cactus(150+C.u*60,C.hz+9*g,25*g);cactus(131+C.u*20,C.hz+4*g,11*g);});
  // ten standing stones, a long way down the boards
  const ry=lerp(C.hz+16,70,C.u),rs=lerp(.62,1,C.u);put(9,()=>{for(const[i,[x,r]]of RACK.entries()){const h=round(lerp(13,18,C.u)*(1+(3-r)*.03)),X=90+x*24*rs,Y=ry+(3-r)*10.5*rs;K.ell(X,Y,h*.24,1.6*rs,GR);if(dark)K.bl(K.pin3(h,0,0,PIN),X,Y-h/2);else K.bl(STONE(i),X,Y);}});
  // a tumbleweed, that stops when the light does
  {const v=t<1.7?t:1.7+(1-exp(-(t-1.7)*3))/3,x=-14+v*96,b=302-abs(sin(v*5.2))*13*(1-sg(t,1.75,2.2))-C.u*20;if(x<200&&C.ar<1.6)put(.7,()=>{K.ell(x+2,304-C.u*20,10,2.4,GR+1);K.turn(TW(),x,b-11,v*6.4,1);});}
  if(o.hint&&t>=2.0&&t<2.04)K.each(92,267,68,1,()=>RL);
  // the arch
  if(C.ar<1.79){const s=C.ar,Q=ARCH(o),W1=LETTERS(o),ax=90,ay=238,D1=D,N=dark?NT:0,wash=t>1.5&&!dark,bed=BED(),wv=floor(sg(t,1.5,1.92)*9)/9*1.12;const Y=y=>(y-ay)/s+ay,X=x=>(x-ax)/s+ax;
    const lx=90-W1.ox,ly=NY-W1.oy,on=(x,y)=>x>=0&&y>=0&&x<W1.w&&y<W1.h&&W1.d[y*W1.w+x]!==NONE,gl=dark?eo(sg(t,1.95,2.5)):0;
    for(let y=-45;y<345;y++){const v=floor(Y(y)+.5);if(v<-45||v>344)continue;const p=(v+45)*180;for(let x=0;x<180;x++){const u=floor(X(x)+.5);if(u<0||u>179)continue;let k=Q.d[p+u];if(k===NONE)continue;const qn=wash&&bed[p+u]<wv;
        if(v>=ly-1&&v<=ly+W1.h+2){const a=u-lx,b=v-ly,lit=dark&&gl>abs(u-90)/90*.8,N2=dark||qn?NT:0;let q=-1;if(on(a,b))q=!on(a,b-1)||!on(a-1,b)?(lit?SU:RO+N2):lit?SU+2:RO+N2+(dark?6:6);else if(on(a,b-1)||on(a,b-2))q=lit?SU+3:RO+N2+7;if(q>=0){D1[(y+45)*180+x]=q;continue;}if(u>=SB[0]&&u<SB[0]+SB[2]&&v>SB[1]&&v<SB[1]+SB[3]){D1[(y+45)*180+x]=k+N2;continue;}}
        else if(dark){const m=k-RO;if(m<6&&m>1&&v>-10&&!(v>=SB[1]-2&&v<SB[1]+SB[3]+3))k-=1;}
        D1[(y+45)*180+x]=(dark||qn?NT:0)+k;}}}
  // the sun comes back the way the shadow came: a straight edge of daylight down the sky and along the boards. What is behind it is the alley
  if(t>3.9){const g=sg(t,3.92,4.9),yh=C.hz+8,yf=g<.3?lerp(-52,yh,g/.3):C.hz+C.h*150/exp(lerp(log(C.h*150/8),-1.05,(g-.3)/.7)),bw=10+max(0,yf-60)*.2,bd=8+max(0,yf-60)*.05;
    for(let y=-45;y<min(345,yf+4);y++){const q=(y+45)*180,e=yf-y;for(let x=0;x<180;x++){const h=A.thr(x&3,y&3);if(e<4){if(h<e/4+.05)D[q+x]=day(D[q+x]);}else if(e<bw)D[q+x]=day(D[q+x]);else if(e<bw+bd&&h>(e-bw)/bd)D[q+x]=day(D[q+x]);else D[q+x]=L.d[q+x];}}}
  K.show(c,K.lut('ec'));
}});
})();
