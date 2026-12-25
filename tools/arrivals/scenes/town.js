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
// Bluffs Alley: the village under the great ship. The houses put their lights out, one after another; its underside opens; what light there is comes down on the alley's roof. Pins drift up. We tilt down it, past the hatch, through the attic, to the lane.
(()=>{
const A=ARR.A,K=A.K,{cl,sg,lerp,io,eo,ei,back,hash}=A,{floor,round,sin,cos,min,max,abs,exp,PI,hypot,atan2,sqrt}=Math,NONE=K.NONE;
const SK=K.ramp('2a1830 412443 553150 6c425a 815565 9a6a70 bd9080 e2c49a'),HU=K.ramp('0e0a12 1a141e 2a222e 3b303f 4e4152 66566a 8a7688 b8a0ae'),GR=K.ramp('120a08 1e110d 2b1914 3a231b 4e3024 664232 845a44 a87c5c'),
 RO=K.ramp('200a0a 3c1414 63231f 802f26 a14d32 c26e3b dc9450 f2c070'),WA=K.ramp('150d18 2a1c2c 3d2f44 55405a 6e5470 8c6e88 b096a4 dcc4c0'),TI=K.ramp('100806 1f100b 321b11 4a2a1a 633c26 82553a a87850 d4a878'),
 LI=K.ramp('4a200e 8a4418 c8702a e69b45 f5b95a fbe584 fff4c0 fffbe8'),BO=K.ramp('32202c 5c4450 8c6c70 b89890 dcc4ac f2e2c4 fff4dc fffdf4'),RE=K.ramp('3a0c10 64181a 902420 b83428 dc5038 f48060');
const PIN={id:'tw',b:BO,r:RE,o:GR,lx:-.25,ly:-.8,lz:.55};
const LEN=5.0,CUT=2.76,HY=26;   // the ship's opening is at HY
const SKY=()=>K.keep('tw-sky',()=>K.on(K.mk(180,390,0,45),()=>{for(let y=-45;y<345;y++)for(let x=0;x<180;x++){const w=K.noise2(x*.018+3,y*.05,11),v=K.noise2(x*.06,y*.17,29),d=hypot((x-90)/115,(y-118)/75);let l=1.1+max(0,1.15-d)*3.4+(w-.5)*2.6+(v-.5)*.8;K.px(x,y,SK+max(0,min(6,floor(l+.25+A.thr(x&3,y&3)*.4))));}}));
// ---- the village. Each house keeps its windows in LIT, with the moment it goes dark
const LIT=[];let H_=0;
const win=(x,y,w,h,id)=>{K.rc(x-1,y-1,w+2,h+2,WA);K.rc(x,y,w,h,WA+1);LIT.push({x,y,w,h,id});};
const house=(x,b,w,h,r,o={})=>{const id=o.id===undefined?H_++:o.id,x1=x+w,wr=o.red?RO:WA,sh=o.far?-1:0;   // front wall x..x1, foot at b, wall h high, roof r high
  K.rc(x-1,b-h-1,w+2,h+2,GR);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let l=2+(i<2?2:i<w*.45?1:0)-(j<2?1:0)+sh;if(!o.far&&(j%4===3)&&hash(i>>2,j+x)>.35)l-=1;K.px(x+i,b-h+j,(o.red?RO+max(0,l-1):WA+l));}
  if(o.side){const e=3;for(let j=0;j<=r;j++){const u=j/r,a=x-e+(1-u)*r*.55,c=x1+e-(1-u)*r*.35;K.rc(a-1,b-h-r+j,c-a+2,1,GR);for(let i=round(a);i<c;i++){const k=(j+(floor((i+(j>>2&1)*2)/4)&1))%4;K.px(i,b-h-r+j,RO+max(0,(k===3?1:3)+(i<a+3?2:i>c-6?-1:0)+(j<1?2:0)+sh));}}K.rc(x-e-1,b-h+1,w+e*2+2,1,GR);}
  else{for(let j=0;j<=r;j++){const u=j/r,m=x+w/2,k=u*(w/2+3);K.rc(m-k-2,b-h-r+j,k*2+4,1,GR);for(let i=round(m-k);i<=m+k;i++){const d=min(i-(m-k),(m+k)-i);K.px(i,b-h-r+j,d<3.2?RO+(i<m?5:3)+sh:(o.red?RO+1:WA+2+(i<m?1:0))+0);}}}
  if(o.chim){const cx=x+w*(o.chim),cy=b-h-r*.75;K.rc(cx-1,cy-8,7,11,GR);K.rc(cx,cy-7,5,9,RO+2);K.rc(cx,cy-7,2,9,RO+4);K.rc(cx-1,cy-8,7,2,GR+4);}
  (o.w||[]).forEach(q=>win(round(x+q[0]),round(b-q[1]),q[2]||4,q[3]||5,id));if(o.door){const d=x+o.door;K.rc(d-1,b-12,8,12,GR);K.rc(d,b-11,6,11,TI+3);K.rc(d,b-11,2,11,TI+4);K.px(d+4,b-5,LI+3);}return id;};
// the game's lettering, but with an f that keeps to the line: two of the face's own, side by side and this small, can't be read
const sign=(s,z)=>K.keep('tw-sign'+s+z+K.word('l',z).w,()=>{const L=K.mk(260,z*2,0,0),g=k=>K.from(A.word(k,z,'#ffffff')),l=g('l');let t=z*2,b=0,X=0;for(let y=0;y<l.h;y++)for(let x=0;x<l.w;x++)if(l.d[y*l.w+x]!==NONE){t=min(t,y);b=max(b,y);}
    const xs=g('x');let xt=z*2;for(let y=0;y<xs.h;y++)for(let x=0;x<xs.w;x++)if(xs.d[y*xs.w+x]!==NONE)xt=min(xt,y);const th=max(2,round(z*.13));
    K.on(L,()=>{for(const p of s.split(/(f)/)){if(!p)continue;if(p!=='f'){const w=g(p);K.bl(w,X,0);X+=w.w-8;continue;}let a=99,e=0;for(let x=0;x<l.w;x++)if(l.d[t*l.w+x]!==NONE){a=min(a,x);e=max(e,x);}
      K.bl(l,X,0);K.rc(X+a+1,t,e-a+th+2,th,WA);K.px(X+e+th+2,t+th,WA);let q=99,r=0;for(let x=0;x<l.w;x++)if(l.d[(xt+1)*l.w+x]!==NONE){q=min(q,x);r=max(r,x);}K.rc(X+q-2,xt+1,r-q+th+3,th,WA);X+=l.w-8+th;}});
    let x0=999,x1=0;for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if(L.d[y*L.w+x]!==NONE){x0=min(x0,x);x1=max(x1,x);}const o=K.mk(x1-x0+1,b-t+8,(x1-x0+1)>>1,(b-t+1)>>1);for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++)if(y+t<L.h)o.d[y*o.w+x]=L.d[(y+t)*L.w+x+x0];return o;});
const TOWN=o=>K.keep('tw-town'+o.name+K.word(o.name,18).w,()=>{LIT.length=0;H_=0;return K.on(K.mk(180,460,0,45),()=>{
  // far hill and what stands on it
  for(let x=0;x<180;x++){const y=176+K.noise(x*.03,3)*9-sin(x/180*PI)*-6+abs(x-90)*-.10;K.rc(x,y,1,180,WA+1);K.rc(x,y,1,1,WA+3);if(hash(x,1)>.62)K.rc(x,y-1-floor(hash(x,2)*3),1,3,WA+1);}
  const F={far:1};house(4,190,15,9,8,{...F,w:[[3,7,3,4],[9,7,3,4]]});house(27,186,12,8,8,{...F,side:1,w:[[4,6,3,3]]});house(112,184,14,8,7,{...F,side:1,w:[[3,6,3,3],[8,6,3,3]]});house(158,187,16,10,8,{...F,w:[[4,7,3,4],[10,7,3,4]]});house(60,185,13,8,8,{...F,w:[[5,6,3,4]]});house(84,183,12,7,7,{...F,side:1,w:[[4,5,3,3]]});
  // the spire
  K.poly([[139,190],[139,150],[144,128],[149,150],[149,190]],GR);K.rc(140,151,8,40,WA+2);K.rc(140,151,3,40,WA+4);for(let j=0;j<21;j++){const k=j/21*4;K.rc(144-k,130+j,k*2+1,1,WA+1);K.rc(144-k,130+j,k,1,WA+4);}K.rc(144,122,1,8,HU+5);K.rc(142,124,5,1,HU+5);win(143,157,2,5,H_++);win(143,170,2,5,H_-1);
  // the water tower
  for(const[a,b]of[[36,31],[42,42],[48,53]])for(const d of[0,1])K.ln(a+d,150,b+d,200,GR+(d?1:3));for(const y of[162,176,189])K.ln(36-(y-150)*.1,y,49+(y-150)*.1,y,GR+3);K.ln(35,162,49,176,GR+1);K.ln(48,162,33,176,GR+1);K.rc(32,132,21,19,GR);for(let i=0;i<19;i++)K.rc(33+i,133,1,17,TI+(i<3?6:i<7?5:i<12?4:2)-(i%4===3?1:0));K.rc(33,139,19,1,TI+1);K.rc(33,146,19,1,TI+1);K.poly([[30,133],[42.5,121],[55,133]],GR);K.poly([[32,132],[42.5,123],[42.5,132]],RO+4);K.poly([[42.5,123],[53,132],[42.5,132]],RO+2);
  // the near hill
  for(let x=0;x<180;x++){const y=207+K.noise(x*.05,9)*7-abs(x-90)*.07;for(let j=round(y);j<415;j++){const g=K.noise2(x*.05,j*.16,41);K.px(x,j,GR+(j<y+1.5?4:g>.62?3:2));}if(hash(x,5)>.55)K.rc(x,y-1,1,2,GR+3);}
  house(-6,236,30,17,17,{red:1,chim:.65,w:[[9,13,5,6],[18,13,5,6]]});house(156,234,30,18,17,{red:1,chim:.2,w:[[5,14,5,6],[13,14,5,6]]});house(20,222,20,12,11,{side:1,chim:.7,w:[[4,9],[12,9]]});house(142,220,19,12,12,{w:[[4,9],[11,9]]});
  // the street, cobbled, out of the alley's door toward us
  for(let y=296;y<415;y++){const k=20+(y-296)*1.15;for(let i=round(-k);i<k;i++){const X=floor((i/(k)*9)+((y>>2)&1)*.5),e=hash(X,y>>2);K.px(90+i,y,GR+(y%4===3?1:e>.66?5:e>.3?4:3)-(abs(i)>k-3?1:0));}}
  house(-12,296,38,25,20,{red:0,side:1,chim:.55,door:25,w:[[14,18,6,7]]});house(155,297,38,24,21,{red:1,w:[[4,17,6,7],[14,17,6,7]]});
  // the alley: wide, low, every bulb lit
  const x=31,w=118,b=297;K.rc(x-1,b-52,w+2,53,GR);for(let j=0;j<51;j++)for(let i=0;i<w;i++){const k=i%8;K.px(x+i,b-51+j,TI+(k===7?1:k===0?4:3)-(i>w*.7?1:0)-(j<4?1:0));}
  for(let j=0;j<34;j++){const u=j/33,k=lerp(26,64,u);K.rc(90-k-1,212+j,k*2+2,1,GR);for(let i=round(-k);i<k;i++){const q=(j+(floor((i+200+(j>>2&1)*3)/6)&1))%5;K.px(90+i,212+j,RO+(q===4?1:hash(floor((i+200)/6),j/5|0)>.7?4:3)+(i<-k+4?1:i>k*.55?-1:0)+(j<1?2:0));}}
  K.rc(25,246,130,3,GR);K.rc(26,246,128,1,TI+6);K.rc(26,247,128,1,TI+4);
  // the hatch in the ridge
  K.rc(72,209,36,5,GR);K.rc(73,210,34,3,TI+5);
  // the sign
  K.rc(35,250,110,22,GR);K.rc(36,251,108,20,TI+1);K.rc(37,252,106,18,HU+1);let S=22;while(sign(o.name,S).w>103)S--;const W1=sign(o.name,S);K.bl(W1,91,262,0,false,RE+1);K.bl(W1,90,261,0,false,LI+5);
  // doors, windows
  K.rc(78,275,24,22,GR);for(const d of[79,91]){K.rc(d,276,10,21,TI+4);K.rc(d,276,1,21,TI+6);K.rc(d+2,278,6,9,LI+3);K.rc(d+2,278,6,2,LI+4);K.rc(d+4,278,1,9,TI+3);}K.px(88,288,LI+6);K.px(91,288,LI+6);
  for(const q of[40,56,110,126]){K.rc(q-1,277,14,13,GR);K.rc(q,278,12,11,LI+3);K.rc(q,278,12,3,LI+4);K.rc(q+5,278,2,11,TI+2);K.rc(q,283,12,1,TI+2);K.rc(q-2,290,16,2,TI+5);}
  // lamps along the street, bushes in front
  for(const q of[18,162]){K.rc(q,268,2,34,GR);K.rc(q,268,1,34,HU+5);K.rc(q-2,262,6,7,GR);K.rc(q-1,263,4,5,LI+4);}
  for(let x=0;x<180;x++){const y=330-abs(x-90)*.32+K.noise(x*.21,8)*7;if(abs(x-90)>40)for(let j=round(y);j<415;j++)K.px(x,j,GR+(j<y+1&&hash(x,4)>.4?3:1));}
});});
// ---- the ship: a dish seen from under its rim. Ring and angle of every pixel are worked out once; the plates turn
const SX=200,SY=150,POL=()=>K.keep('tw-pol',()=>{const r=new Float32Array(SX*SY),a=new Float32Array(SX*SY);for(let y=0;y<SY;y++)for(let x=0;x<SX;x++){const u=(x-100)/148,v=(y-75)/64;r[y*SX+x]=hypot(u,v);a[y*SX+x]=atan2(v,u);}return{r,a};});
const ship=(cy,t,open)=>{const P=POL(),D=K.FB.d,rot=t*.11,cx=90;
  for(let y=0;y<SY;y++){const Y=round(cy)+y-75;if(Y<-45||Y>344)continue;for(let x=10;x<190;x++){const i=y*SX+x,r=P.r[i];if(r>=1)continue;const a=P.a[i]+rot,s=sin(P.a[i]);let l;
    if(r<.2){const k=r/.2;if(k>.86)l=5;else if(k<open*.86){D[(Y+45)*180+x-10]=LI+(k<open*.5?7:k<open*.74?6:5);continue;}else{const q=((a*1.4-k*2.2)/PI*4%1+1)%1;l=q<.16?1:q<.3?4:3;}}
    else{const ring=r<.29?0:r<.46?1:r<.66?2:r<.84?3:4,n=[24,16,28,40,64][ring],u=((a/(PI*2)*n)%1+1)%1,id=floor(a/(PI*2)*n)+ring*100,e=[.2,.29,.46,.66,.84,1][ring],f=[.29,.46,.66,.84,1,1][ring],v=(r-e)/(f-e);
      l=2.1+(hash(id,3)-.5)*1.1+s*.7+(ring===0?1.3:0);if(v<.09||u<.05)l=.6;else if(v<.2)l+=1;if(ring===2&&hash(id,8)>.7&&u>.3&&u<.7&&v>.35&&v<.65)l-=1.2;if(r>.955)l=s>0?5.4:4;if(open>0&&r<.6)l+=open*2.2*(1-r/.6);}
    D[(Y+45)*180+x-10]=HU+max(0,min(7,floor(l+A.thr(x&3,y&3)*.55)));}}
  // rows of lit ports, turning with it
  for(const[q,n,on,w]of[[.75,64,.62,2],[.92,90,.5,2],[.375,26,.55,1]])for(let i=0;i<n;i++){if(hash(i>>2,q*100)>on)continue;const a=i/n*PI*2-rot,X=cx+cos(a)*148*q,Y=cy+sin(a)*64*q;if(X<-3||X>182)continue;const tw=hash(i,floor(t*1.5))>.94;K.rc(X,Y,w,w>1&&sin(a)>.2?2:1,LI+(tw?2:hash(i,2)>.5?5:4));}
};
// a column of light: half width w0 at y0 to w1 at y1. Slides of dust in it
const beam=(x,y0,w0,y1,w1,amt,t,skip)=>{const D=K.FB.d;for(let y=max(-45,round(y0));y<min(345,y1);y++){const u=(y-y0)/max(1,y1-y0),w=lerp(w0,w1,u);for(let i=max(0,Math.ceil(x-w));i<=min(179,x+w);i++){const d=abs(i-x)/w,q=(y+45)*180+i,k=amt<.5?0:amt<1.2||d>.66?1:2;if(k>0&&!(skip&&K.lum(D[q])<20))D[q]=K.sh(D[q],k);}}
  for(let i=0;i<9;i++){const v=((hash(i,61)+t*(.12+hash(i,62)*.12))%1),y=y1-(y1-y0)*v,w=lerp(w1,w0,v)*.86,X=x+(hash(i,63)*2-1)*w;if(y>y0&&y<y1)K.px(X,y,LI+6);}};
// ---- the way down: the sky and roofs outside, then the alley's own roof sawn through, its attic, and the lane. Rows are lane rows, so it ends at 0
const BACK=()=>K.keep('tw-back',()=>K.on(K.mk(180,620,0,0),()=>{for(let y=0;y<620;y++)for(let x=0;x<180;x++){const w=K.noise2(x*.02+8,y*.04,13),g=y/620;K.px(x,y,SK+max(0,min(5,floor(.9+g*3+(w-.5)*3+A.thr(x&3,y&3)*.5))));}
  
  for(let x=0;x<180;x++){const y=420+K.noise(x*.04,6)*18-abs(x-90)*.25;K.rc(x,y,1,220,WA+1);K.rc(x,y,1,1,WA+3);}
  const Q=LIT.slice(),h=H_;house(-14,474,42,30,24,{w:[[24,22,6,7]],chim:.7});house(152,470,44,28,24,{side:1,w:[[6,20,6,7]],chim:.3});house(6,452,26,16,14,{far:1,w:[[6,12],[15,12]]});house(150,446,24,16,14,{far:1,side:1,w:[[6,12],[14,12]]});house(38,440,18,12,11,{far:1,side:1,w:[[6,9]]});house(122,438,18,12,11,{far:1,w:[[6,9]]});LIT.length=0;LIT.push(...Q);H_=h;K.each(0,380,180,240,(x,y,q)=>q<SK||q>=SK+8?K.sh(q,-2):NONE);}));
const RY=-300;   // the ridge
const DOWN=o=>K.keep('tw-down'+o.name+K.word(o.name,18).w,()=>K.on(K.mk(180,-RY+20,0,-RY+20),()=>{const at=-196,fl=-66,hl=34,hr=146;   // eaves line, attic floor, the hole's two sides
  // attic back wall
  for(let y=-300;y<-45;y++)for(let x=0;x<180;x++){const pk=-250-(56-abs(x-90))*.75,e=y-pk;if(e<0)continue;if(e<7&&abs(x-90)<57){K.px(x,y,e<1?GR:e<2.2?RO+6:e<4?(floor(x/5)%2?RO+4:RO+3):e<5?GR:TI+5);continue;}const k=x%13,g=K.noise2(x*.5,y*.05,23+floor(x/13));K.px(x,y,TI+(k===12?0:k===0?3:g>.68?3:g<.25?1:2));}
  for(const y of[-150,-104]){K.rc(0,y,180,5,TI);K.rc(0,y+1,180,3,TI+3);K.rc(0,y+1,180,1,TI+5);}
  K.rc(33,-238,114,29,GR);for(let y=-237;y<-210;y++)for(let x=34;x<146;x++)K.px(x,y,(y===-237?RO+5:y===-211?RO+1:RO+2-(x>120?1:0)));{let z=23;while(sign(o.name,z).w>100)z--;const V=sign(o.name,z);K.bl(V,91,-222,0,false,GR);K.bl(V,90,-223,0,false,BO+5);}for(const x of[37,142])for(const y of[-234,-215])K.px(x,y,BO+4);
  // a round window at the back, with the night in it
  K.ell(90,-172,17,17,TI);K.ell(90,-172,15,15,TI+5);K.ell(90,-172,12.5,12.5,SK+3);K.ell(94,-176,5,5,SK+5);K.rc(89,-185,2,26,TI+3);K.rc(77,-173,26,2,TI+3);
  // shelves of old things: balls, pins, boxes, a cup
  for(const[x0,w]of[[6,58],[118,58]]){K.rc(x0,-124,w,4,TI);K.rc(x0,-124,w,2,TI+5);K.rc(x0+4,-120,3,6,TI+1);K.rc(x0+w-7,-120,3,6,TI+1);}
  const ball=(x,y,r,R)=>{K.ell(x,y,r+1,r+1,GR);K.ell(x,y,r,r,R+2);K.ell(x-r*.2,y-r*.25,r*.7,r*.7,R+3);K.ell(x-r*.35,y-r*.45,r*.32,r*.32,R+5);K.px(x+r*.2,y-r*.1,GR);K.px(x+r*.5,y-r*.3,GR);K.px(x+r*.4,y+r*.25,GR);};
  ball(16,-131,6,RE);ball(31,-131,6,WA);ball(165,-131,6,SK);K.bl(K.pin3(26,0,0,PIN),48,-137,-1);K.bl(K.pin3(26,.1,0,PIN),128,-137,-1);
  K.rc(138,-137,17,13,GR);K.rc(139,-136,15,11,TI+5);K.rc(139,-136,15,2,TI+6);K.rc(145,-136,3,11,RO+3);
  for(const[x,w,h]of[[0,26,22],[24,17,15],[150,32,20],[138,14,11]]){K.rc(x,fl-h,w,h,GR);K.rc(x+1,fl-h+1,w-2,h-1,TI+4);K.rc(x+1,fl-h+1,w-2,2,TI+6);for(let j=6;j<h;j+=6)K.rc(x+1,fl-h+j,w-2,1,TI+2);K.rc(x+w/2-2,fl-h+4,4,3,TI+2);}
  // the trusses, close to us
  for(const s of[-1,1]){const X=q=>90+s*q;for(let k=0;k<7;k++){K.ln(X(58),at-44+k,X(96),fl-60+k,k===0||k===6?TI:TI+(k<3?6:4));}for(let k=0;k<8;k++)K.ln(X(72+k*s*s),at-20,X(72+k),fl,k===0||k===7?TI:TI+(k<3?5:3));}
  // the lamp that has been left on
  K.rc(90,-104,1,9,HU+1);
  // the roof: laths, felt and shingles, sawn at the hole
  for(const s of[-1,1]){const e=s<0?hl:hr;for(let i=0;i<60;i++){const x=s<0?e-i:e+i;if(x<0||x>179)continue;const y0=-268+i*.95;for(let j=0;j<26;j++){let c;if(j<13){const q=(j+(floor((i+(j>>2&1)*4)/8)&1))%6;c=RO+(q===5?1:j<2?6:hash(floor(i/8),j)>.75?5:4)-(s>0?1:0);}else if(j<15)c=GR;else if(j<22)c=TI+(j===15?6:4);else c=TI+1;K.px(x,y0+j,c);}K.px(x,y0-1,GR);K.px(x,y0+26,GR);}
    K.rc(s<0?e:e-3,-270,4,29,GR);K.rc(s<0?e+1:e-2,-269,2,27,TI+6);}
  // the hatch's two leaves, stood open
  for(const s of[-1,1]){const x=s<0?hl+2:hr-2;K.poly([[x,-268],[x-s*-3,-268],[x+s*-20*-1*0+s*9,-300],[x+s*5,-300]],GR);for(let j=0;j<31;j++)K.rc(x+s*(j*.26)-1,-268-j,4,1,TI+(j%8===7?2:s<0?5:4));}
  // the floor, sawn through too, and the lane's ceiling
  for(let y=fl;y<-45;y++)for(let x=0;x<180;x++){const j=y-fl;if(x>24&&x<156&&j<14)continue;K.px(x,y,j===0?TI+6:j<4?TI+4:j<5?GR:j<14?(floor(x/9)%3===0?TI+5:TI+1):GR);}
  K.rc(23,fl,2,15,TI+7);K.rc(155,fl,2,15,TI+7);
}));
const RISE=[];for(let i=0;i<13;i++)RISE.push({i,x:(hash(i,80)*2-1)*.62,t:1.74+i*.085+hash(i,81)*.05,v:120+hash(i,82)*50,h:17+floor(hash(i,83)*4),a:hash(i,84)*6.28,w:(hash(i,85)-.5)*3.2,p:hash(i,86)*6.28});
// the pins we go down among: x, height, first angle, drift, and where on the screen they are when the picture changes over
const BIG=[[92,250,.35,.62,96],[36,74,2.4,.3,190],[140,46,4.2,.18,130],[166,60,1.1,.34,330],[14,40,5.2,.2,300],[170,104,2.2,.5,470],[30,58,.6,.32,500],[104,44,3.4,.2,560],[66,82,2.8,.42,700]];
const lens=t=>{for(let i=0;i<BIG.length;i++){const b=BIG[i],v=t-CUT,y=b[4]-v*(260+b[3]*620);if(y<-60-b[1]||y>360+b[1])continue;const near=b[1]>200;K.bl(K.pin3(b[1],b[2]+v*(near?.8:i&1?1.1:-.9),sin(v*1.4+i)*(near?.25:.7),PIN),b[0]+sin(v*2+i)*(near?3:5),y);}};
ARR.add('town',{len:LEN,brief:2.86,stillAt:2.3,marks:{lights_out:.35,last_light:1.3,ship_opens:1.25,beam_down:1.55,hatch_opens:1.78,pins_rise:1.85,ride_down:2.4,roof:2.9,attic:3.15,lane:4.1},cues:[],draw(c,t,o){const D=K.FB.d;
  const scr=t>2.36?.5*560*(t-2.36)*(t-2.36):0;   // the tilt, gathering way
  if(t<CUT){
    K.bl(SKY(),0,0);const town=TOWN(o),op=back(sg(t,1.22,1.66),.6),sy=HY+sin(t*1.1)*1.6+lerp(-7,0,eo(sg(t,0,1.6))),bd=ei(sg(t,1.5,1.82))*.6+sg(t,1.5,1.82)*.4;
    ship(sy,t,max(0,min(1.08,op)));K.bl(town,0,0);
    // the windows, until each one goes
    for(const q of LIT){const off=.35+((q.id*7)%14)/14*.95+hash(q.id,6)*.05,k=t<off?1:t<off+.07?.4:0;if(k){K.rc(q.x,q.y,q.w,q.h,LI+(k===1?4:1));if(k===1){if(q.w>3)K.lite(q.x+2,q.y+3,12,10,1.7);K.rc(q.x,q.y,q.w,q.h,LI+4);K.rc(q.x,q.y,q.w,1,LI+5);if(q.w>3)K.rc(q.x+(q.w>>1),q.y,1,q.h,TI+2);if(q.h>4)K.rc(q.x,q.y+(q.h>>1),q.w,1,TI+2);}}}
    // with the lights out the village sinks back; the alley and the ground before it stay warm
    const dk=sg(t,.4,1.45)*2.4;K.each(0,118,180,227,(x,y,q)=>{const r=hypot((x-90)/74,(y-268)/52);const n=floor(dk*cl(r*1.25-.75)+A.thr(x&3,y&3));return n>0&&(q<SK||q>=SK+8)&&!(q>=LI&&q<LI+8)?K.sh(q,-n):NONE;});
    for(const q of[19,163])K.lite(q,266,17,17,1.6);K.lite(90,300,58,22,1.5);
    // bulbs round the sign, chasing
    for(let i=0;i<56;i++){const p=i<20?[37+i*5.6,250]:i<28?[145,250+(i-20)*3]:i<48?[143-(i-28)*5.6,272]:[34,272-(i-48)*3];K.px(p[0],p[1],LI+((i+floor(t*7))%4===0?3:6));}
    if(bd>0){const y1=lerp(sy+4,214,bd);beam(90,sy+2,24,y1,bd>=1?37:lerp(24,37,bd),2.1*min(1,bd*3),t);
      if(bd>=1){const u=eo(sg(t,1.76,2.18));K.lite(90,216,62,26,2.6*sg(t,1.8,1.95));for(const s of[-1,1]){const x=90+s*17,a=u*1.9;for(let j=0;j<17;j++){const X=x-s*cos(a)*j,Y=211-sin(a)*j;K.rc(X,Y,2,2,TI+(j>14?7:5));}}K.rc(74,210,32,3,LI+round(3+u*4));}
      else K.lite(90,y1,34,8,2);}
    for(const p of RISE){const a=t-p.t;if(a<0)continue;const y=214-p.v*a*min(1,a*1.6+.3),v=cl((214-y)/190);if(y<sy+6)continue;const w=lerp(35,22,v),x=90+p.x*w+sin(a*1.3+p.p)*3,s=lerp(1,.6,v);K.bl(K.pin3(p.h*s,p.a+p.w*a*.6,sin(a*.9+p.p)*.6,PIN),x,y);}
    if(o.hint){const u=sg(t,2.34,2.76);if(u>0)K.bl(K.pin3(11,3.14+u*.4,.2,PIN),121,112+u*92,-1);}
    for(let i=0;i<3;i++)for(let k=0;k<9;k++){const v=((t*.35+k/9+i*.3)%1),X=[14,171,34][i]+sin(v*5+i)*3+v*5,Y=[256,196,197][i]-v*26;if(hash(k,i)>v*.9)K.rc(X,Y,v>.4?2:1,1,SK+(v>.6?3:4));}   // chimney smoke
    if(scr>0){const n=min(70,round(scr));D.copyWithin(0,n*180);const T=TOWN(o);for(let y=345-n;y<345;y++)for(let x=0;x<180;x++){const k=T.d[(y+n+45)*180+x];D[(y+45)*180+x]=k===NONE?GR:K.sh(k,-1);}}
    if(t>1.8)lens(t);
  }else{
    // carries on at the speed the tilt had, slows by the attic, and settles on the lane
    const s=sg(t,CUT,4.78),Y=-412*(1-s)*(1-s)*(1+s*.92),L=K.lane(o);
    K.bl(BACK(),0,-293-(Y+412)*.42);
    if(-Y-45<345)K.bl(L,0,-Y);K.bl(DOWN(o),0,-Y+45*(1-io(sg(t,3.9,4.7))));
    const k=1-io(sg(t,4.3,4.82)),dim=round(3*(1-io(sg(t,4.1,4.82)))),top=round(-Y-45);if(dim>0)K.each(0,max(-45,top),180,390,(x,y,q)=>{const d=abs(x-90)-lerp(58,82,cl((y-top)/300));return d>0?K.sh(q,-min(dim,1+floor(d/9+A.thr(x&3,y&3)))):NONE;});
    if(k>.05)beam(90,-45,60,345,64,1.9*k,t*1.6,true);
    lens(t);
  }
  K.show(c,K.lut('tw'));
}});
})();
