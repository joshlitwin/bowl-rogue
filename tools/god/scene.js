// ================= the god's arena (24 December): a lane hanging in the black water under the city, the eye above its far end =================
// GODSC.back(c,cm,S) paints the whole 180x300 behind the pins, lane included; GODSC.front(c,cm,S) paints what goes over them (never row 278 down).
// Everything is worked out from S alone; what is kept between calls is only drawings. GODSC.eyeAt(S) says where the eye and its pupil are, for the hit test.
const GODSC=(()=>{
  const W=180,H=300,TAU=Math.PI*2,hx=s=>[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)];
  const u32=s=>{const q=hx(s);return(255<<24|q[2]<<16|q[1]<<8|q[0])>>>0;},U=s=>s.split(' ').map(u32),C=s=>s.split(' ').map(q=>'#'+q);
  const cl=(v,a,b)=>v<a?a:v>b?b:v,c01=v=>cl(v,0,1),mix=(a,b,u)=>a+(b-a)*u,seg=(v,a,b)=>c01((v-a)/(b-a)),ease=u=>u*u*(3-2*u),out=u=>1-Math.pow(1-u,3),fr=v=>v-Math.floor(v);
  const hs=(a,b=0)=>{let h=(Math.imul(a+17,374761393)^Math.imul(b+71,668265263))|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
  const B8=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(x,y)=>(B8[(y&3)*4+(x&3)]+.5)/16;
  const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k;};
  const px=(c,x,y,w,h,q)=>{c.fillStyle=q;c.fillRect(x,y,w,h);};
  // a canvas painted pixel by pixel: f(x,y) gives a 32-bit colour or 0 for clear
  function paint(w,h,f,y0=0){const k=mk(w,h),q=k.getContext('2d'),im=q.createImageData(w,h),d=new Uint32Array(im.data.buffer);for(let y=y0,i=y0*w;y<h;y++)for(let x=0;x<w;x++,i++)d[i]=f(x,y);q.putImageData(im,0,0);return k;}
  const RED=C('4a0c0c 8a1812 d02c1e ff5a3a ffb088'),HOT=C('ffb038 ffe08a fff6d0'),FOAM=C('4a6468 86a4a2 c4dcd0');

  // ---------- the lane: its real width comes from the game when it is there ----------
  const HL=(typeof G!=='undefined'&&G&&G.L?180-G.L:156),GW=22,Z=y=>851-y,XX=(x,y)=>90+(x-180)*212.5/Z(y),YY=y=>-47+96140/Z(y),yOf=Y=>851-96140/(Y+47.5);
  const colOf=q=>q.x!==undefined?q.x:typeof colX==='function'?colX(q.c):180+q.c*44.85,FAR=66;
  // the ramps: one per act, the last for the dawn. 0 seam, 1..5 boards dark to light, 6 the light on the water; 7.. the same lit by the eye; 14.. gutter; 18.. rim
  const LR=['1c272d 33434a 3e5056 485b60 53676a 5f7473 6f8580 40161a 662c2a 763a34 86463c 965446 a46650 b87c60 070d14 0c1720 142530 1f3540 27414b 3c5a60 5a7a78 0a141c',
            '2e353d 4a525a 565f65 62696e 6e7577 7a8180 8a928c 541a1c 803430 904038 a04e42 ae5e4c bc7058 cc8668 0a0c14 11141f 1b2130 283040 30364a 4c5268 6e7486 0c0f1a',
            '35292f 514549 5e5154 6a5d5e 766968 827572 92867e 5c1618 8e302a a23c30 b44a38 c25a42 d06c4e e08460 100810 1c0e18 2c1622 40202c 4e2834 744048 a05c58 140a12',
            '4a3a36 725e50 80695a 8e7664 9c8470 ac947c c4aa88 725040 a87c5a b88a64 c89a70 d6aa7e e4bc8e f4d2a0 141a28 1e2838 2c3a4c 445468 4a586a 70808a a4a898 182030'].map(U);
  let LIX=null;
  // which ramp step each pixel of the lane is; 255 is void
  function laneIx(){if(LIX)return LIX;const a=LIX=new Uint8Array(W*H).fill(255),bw=HL*2/14;
    for(let Y=FAR-3;Y<H;Y++){const z=96140/(Y+47.5),y=851-z,k=212.5/z;for(let X=0;X<W;X++){const x=180+(X+.5-90)*z/212.5,s=x-180,ax=Math.abs(s),i=Y*W+X;
      if(ax<HL){const b=Math.floor((s+HL)/bw),u=fr((s+HL)/bw),end=-12+hs(b,3)*17;if(y<end)continue;
        let v=2+Math.floor(hs(b,1)*3);const row=Math.floor((y+hs(b,5)*160)/150),ju=fr((y+hs(b,5)*160)/150);v+=hs(b*31+row,9)<.3?1:hs(b*31+row,9)>.82?-1:0;
        const bl=Math.floor((180+(X-.5-90)*z/212.5-180+HL)/bw);if(bl!==b)v=k>.45?0:1;else if(k>.33&&Math.floor((yOf(Y-1)+hs(b,5)*160)/150)!==row)v=1;
        else{const g=hs(Math.floor(s*1.1),Math.floor(y/26)+b*7);if(k>.36&&g<.09&&v>2)v-=1;else if(k>.4&&g>.95)v+=1;
          const kn=hs(b,row+40);if(kn>.86){const kx=(u-.5)*bw,ky=(ju-.4)*150,d=Math.hypot(kx,ky*.55);if(d<2.6)v=1;else if(d<4.4)v=2;}}
        const e=HL-ax;if(e<3/k*.55)v=1;else if(e<9)v=Math.max(1,v-(by(X,Y)<.6?1:0));
        if(y<end+7)v=5;v=cl(v,0,5);
        const lit=c01(1-(y+6)/70);if(by(X,Y)<lit*.95)v+=7;a[i]=v;}
      else if(ax<HL+GW){const u=(ax-HL)/GW;if(y<-8+hs(Math.floor(ax/5),s<0?1:2)*22)continue;a[i]=u<.12?14:u<.45?15:u<.78?16+(hs(X,Y)<.06?1:0):15;if(hs(Math.floor(y/46),s<0?11:12)<.09&&u>.2&&u<.8)a[i]=21;}
      else if(ax<HL+GW+6){if(y<4)continue;const gap=hs(Math.floor(y/38),s<0?21:22)<.12;if(gap&&fr(y/38)>.3)continue;const u=(ax-HL-GW)/6;a[i]=u<.4?20:u<.75?19:18;}
      // the arrows, inlaid and nearly worn away, where the game has them
      if(ax<HL)for(let n=-2;n<=2;n++){const cx=180+n*HL/3,ay=398+Math.abs(n)*14;if(y>=ay&&y<ay+22&&Math.abs(x-cx)<=(y-ay)/22*8)a[i]=hs(X,Y)<.12?1:0;}}}
    return a;}
  // a drawing made over and over: pixels are worked out in d, then put down in one go
  const SC={};function scratch(k,w,h){let o=SC[k];if(!o){const cv=mk(w,h),q=cv.getContext('2d'),im=q.createImageData(w,h);o=SC[k]={cv,d:new Uint32Array(im.data.buffer),put(){q.putImageData(im,0,0);return cv;}};}return o;}
  // where the lane, gutters and all, covers a row: [from, to)
  const LX=[];const laneX=Y=>LX[Y]||(LX[Y]=Y<FAR+3?[90,90]:[Math.ceil(90-(HL+GW)*212.5*(Y+47.5)/96140)+1,Math.floor(90+(HL+GW)*212.5*(Y+47.5)/96140)-1]);
  // a round hole of radius R at x,y, seen in strips (a clip that shape is slow)
  function disc(c,k,ox,oy,x,y,R){for(let Y=0;Y<186;Y+=2){const e=Y+1-y,w=Math.floor(Math.sqrt(Math.max(0,R*R-e*e)));if(!w)continue;const a=Math.max(0,x-w,ox),b=Math.min(W,x+w,ox+k.width);if(b>a&&Y-oy>=0)c.drawImage(k,a-ox,Y-oy,b-a,2,a,Y,b-a,2);}}
  // two drawings through a dithered edge: where f(x,y)>threshold the second shows
  let MX=null,MI=null,MD=null;const bits=k=>k.u32||(k.u32=new Uint32Array(k.getContext('2d').getImageData(0,0,k.width,k.height).data.buffer));
  function blend(c,a,b,f){if(!MX){MX=mk(W,H);MI=MX.getContext('2d').createImageData(W,H);MD=new Uint32Array(MI.data.buffer);}const A=bits(a),B=bits(b);for(let y=0,i=0;y<H;y++){const v=f(y);for(let x=0;x<W;x++,i++)MD[i]=by(x,y)<v?B[i]:A[i];}MX.getContext('2d').putImageData(MI,0,0);c.drawImage(MX,0,0);}
  const cache={},keep=(k,f)=>cache[k]||(cache[k]=f());
  // barnacles, weed and chains on the edges, drawn once per act
  function laneCv(n){return keep('lane'+n,()=>{const a=laneIx(),P=LR[n],k=paint(W,H,(x,y)=>{const v=a[y*W+x];return v===255?0:P[v];},FAR-3),q=k.getContext('2d');
    const B=n===3?C('5a6470 9aa49c d8d0b0 141a28'):n===2?C('5a3038 9a6860 caa08c 180a10'):C('34484c 6c8886 a8beb0 0a1218'),wd=n===3?C('2c4a3a 4a7050'):n===2?C('2a1420 48202c'):C('10261f 1e3e30');
    for(let i=0;i<96;i++){const sd=i&1?1:-1,y=4+Math.pow(hs(i,60),1.25)*520,kk=212.5/Z(y),off=hs(i,61)<.45?HL-2+hs(i,62)*7:HL+GW-1+hs(i,62)*9,X=Math.round(XX(180+sd*off,y)),Y=Math.round(YY(y)),r=kk>.42&&hs(i,63)<.55?2:1;if(X<-2||X>W+2)continue;
      if(hs(i,64)<.3&&off>HL+5){const L=2+Math.floor(hs(i,65)*9*kk*2);for(let j=0;j<L;j++)px(q,X+(j>3&&hs(i,j)<.4?sd:0),Y+j,1,1,wd[j<L/2?1:0]);}
      if(r===2){px(q,X-1,Y-1,4,3,B[3]);px(q,X-1,Y-2,3,1,B[1]);px(q,X-1,Y-1,1,2,B[1]);px(q,X+1,Y-1,1,2,B[0]);px(q,X,Y,1,1,B[3]);px(q,X-1,Y-2,1,1,B[2]);}
      else{px(q,X,Y,2,1,B[0]);px(q,X,Y-1,1,1,B[hs(i,66)<.5?2:1]);}}
    return k;});}
  // light through moving water, one ramp step up: 20 drawings, five or six a second
  const NCA=20;
  function causCv(n,f){return keep('ca'+n+'_'+f,()=>{const a=laneIx(),P=LR[n],w=f/NCA*TAU;return paint(W,H,(X,Y)=>{const v=a[Y*W+X];if(v>13||v===0||v===7)return 0;const z=96140/(Y+47.5),x=(X-90)*z/212.5,y=851-z;
      const s=Math.sin(x*.052+Math.sin(y*.031+w)*1.7+w)+Math.sin(y*.044-x*.021+Math.sin(x*.037-w)*1.5-w);return Math.abs(s)<.13&&by(X,Y)<.8?P[v+1]:0;},FAR-3);});}

  // ---------- pins in the dark: a small set of drawings, turned ----------
  const half=f=>f<.2?.16:f<.36?.095:f<.72?.095+(f-.36)*.44:.253-(f-.72)*.36;   // half a pin's width down its height, the head first
  const TINT=[C('2e3244 1d1629 2c141c'),C('6a6468 362644 5a2020'),C('9c8f80 402c50 8a2a20'),C('fff2d8 c99a5a d02c1e'),C('4a3260 a488bc c02c20 0a0812'),
    C('e8503a 8a1812 fff2d8'),C('f0b838 a86818 fff2d8'),C('58b070 24603c fff2d8'),C('5aa0d8 245078 fff2d8'),C('a878d0 584080 ffe08a'),C('3c1a28 5c2c38 8a1812'),C('2c1c3c 5c4474 7a1c1c 06060c'),C('5a2430 d88a68 ff5a3a 12060c'),C('6c6070 362644 8a2a2c'),C('a4968c 4a374a a83028')],NA=24;
  function pinCv(s,a,t){a=((Math.round(a/TAU*NA)%NA)+NA)%NA;return keep('p'+s+'_'+a+'_'+t,()=>{const w=s+4,k=mk(w,w),q=k.getContext('2d'),A=a/NA*TAU,S=Math.sin(A),K=Math.cos(A),m=(w-1)/2,T=TINT[t];
    for(let y=0;y<w;y++)for(let x=0;x<w;x++){const dx=x-m,dy=y-m,al=dx*S-dy*K,cr=dx*K+dy*S,f=.5-al/s;if(f<0||f>1)continue;const h=Math.max(half(f)*s,s<7?.6:s<11?.85:1.05);if(Math.abs(cr)>h){if(T[3]&&Math.abs(cr)<h+1)px(q,x,y,1,1,T[3]);continue;}
      px(q,x,y,1,1,s>5&&Math.abs(f-.29)<(s>11?.07:.06)?T[2]:s>5&&cr>h-(s>11?1.5:1)?T[1]:T[0]);}
    return k;});}
  function pin(c,x,y,s,a,t){const k=pinCv(s,a,t);c.drawImage(k,Math.round(x-k.width/2),Math.round(y-k.height/2));}

  // ---------- the void behind it all, one drawing per act ----------
  const VD=['07050b 0b0a14 0f111e 15131e 1d1629','07050b 0e0a16 190e22 211530 291a37','0a040a 14080f 220c16 34121c 4a1a20','0b0912 14101e 1f182c 2e2440 46344a'].map(U);
  function voidCv(n){return keep((art()?'voidA':'void')+n,()=>{const P=VD[n],k=paint(W,H,(x,y)=>{let v;
      if(n===3)v=3.9-y/62+Math.sin(x*.05)*.25;
      else{const d=Math.hypot(x-90,(y-48)*1.25);v=(n===0?1.5-d/70:n===1?2.5-d/62:3.3-d/60)+Math.max(0,1-y/26)*(n===2?0:2)+Math.sin(x*.043+y*.03)*.3+Math.sin(y*.071-x*.02)*.25;}
      const i=Math.floor(v),f=v-i;return P[cl(i+(by(x,y)<f?1:0),0,4)];}),q=k.getContext('2d');
    if(n===2||art())return k;
    // other lanes, hanging broken in the distance on their chains
    const D=n===3?C('283248 36405a 48506c'):n===1?C('0c0f1c 151a2c 20273e'):C('070e18 0c1826 132536');
    for(const [x0,y0,x1,y1,w0,w1] of [[-6,92,34,71,7,3],[186,112,150,88,8,3],[8,38,31,30,2,1],[170,60,146,52,3,2],[60,17,38,22,1,2]]){const N=Math.abs(x1-x0);for(let i=0;i<=N;i++){const u=i/N,X=Math.round(mix(x0,x1,u)),Y=Math.round(mix(y0,y1,u)),h=Math.max(1,Math.round(mix(w0,w1,u)));if(i>N-5&&hs(i,x0+99)<.4)continue;
          px(q,X,Y,1,h,D[1]);px(q,X,Y,1,1,D[2]);px(q,X,Y+h,1,1,D[0]);if(h>4&&i%5===0)px(q,X,Y+1,1,h-1,D[0]);}
      for(const u of [.22,.7]){const X=Math.round(mix(x0,x1,u));for(let Y=Math.round(mix(y0,y1,u))-1;Y>=0;Y--)if(Y%3)px(q,X,Y,1,1,D[Y%3===1?1:0]);}}
    // the surface, far above: the last lamps of the city, broken up by the water
    if(n<2)for(let i=0;i<26;i++){const X=Math.floor(hs(i,80)*176),Y=Math.floor(hs(i,81)*7);px(q,X,Y,2+Math.floor(hs(i,82)*5),1,hs(i,83)<.22?'#6a4a28':n?'#262c48':'#1a3448');}
    return k;});}
  // ---------- the painted void (assets/pixellab/god-fight/reduced/abyss.png), taken apart so it can move and break ----------
  // 192x256, cut 6 px each side, never scaled; the lane covers everything below it. ribs: the walls; bits: the ledges, each its own drawing
  const AX0=6,AY0=-14,DARK=0x07050b,LEDGE=new Set([0x1e2c36,0x30434a,0x4d5666,0x676769,0x4e4a52,0x423039,0x2e3244,0xbdad93]);let ART;
  const BITS=[{id:'l1',box:[12,48,57,94]},{id:'r1',box:[133,42,192,115]},{id:'l2',poly:[[0,102],[30,111],[63,121],[64,133],[52,141],[36,134],[0,124]],all:1},{id:'r2',poly:[[192,102],[165,110],[134,126],[135,134],[158,146],[192,134]],all:1},{id:'l0',box:[0,82,16,96],all:1},{id:'r0',box:[175,82,192,95],all:1}];
  const inPoly=(P,x,y)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[e,f]=P[j];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)k=!k;}return k;};
  function art(){if(ART!==undefined)return ART;const im=typeof window!=='undefined'&&window.GODART&&window.GODART.abyss;if(!im||!im.complete||!im.naturalWidth)return null;
    try{const w=im.naturalWidth,h=im.naturalHeight,k=mk(w,h),q=k.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0);const d=q.getImageData(0,0,w,h).data,v=new Int32Array(w*h);for(let i=0;i<v.length;i++)v[i]=d[i*4]<<16|d[i*4+1]<<8|d[i*4+2];
      const own=new Uint8Array(w*h),rim=C2=>C2===DARK;
      BITS.forEach((b,n)=>{let x0=w,y0=h,x1=0,y1=0;const B=b.box||[0,96,192,150];for(let y=B[1];y<B[3];y++)for(let x=B[0];x<B[2];x++){const i=y*w+x,c=v[i];if(own[i]||rim(c)&&!b.all||b.poly&&!inPoly(b.poly,x+.5,y+.5)||!b.all&&!LEDGE.has(c))continue;own[i]=n+1;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}b.x=x0;b.y=y0;b.w=x1-x0+1;b.h=y1-y0+1;});
      // the ribs keep neither the ledges, nor the shaft, nor the small pins in the middle: those are drawn live
      const ribs=(x,y)=>{const i=y*w+x,c=v[i];if(c===DARK||own[i])return 0;if(x>58&&x<134)return 0;if(y>74&&y<112&&x>33&&x<158&&(c===0xf3e2b8||c===0xbdad93||c===0x676769||x>36&&x<150))return 0;return c;};
      return ART={w,h,v,own,ribs};}catch(e){return ART=null;}}
  // how the painting's colours answer to the light: 0 as painted, else red from the eye or warm from above
  const LUM=c=>((c>>16)*3+(c>>8&255)*5+(c&255)*2)/10,RL=U('12060c 2a0e16 4c1a20 7c2c26 b4482e e07c44'),WL=U('1c1626 3c2e44 6c5054 a47c62 dcb080 ffe4b4'),asU=c=>(255<<24|(c&255)<<16|(c&0xff00)|c>>16)>>>0;
  const LIGHT=[(x,y)=>[.5-Math.hypot(x-90,(y-46)*1.3)/115,RL],(x,y)=>[1.05-Math.hypot(x-90,(y-46)*1.2)/105,RL],(x,y)=>[1.5-Math.hypot(x-90,(y-50)*1.1)/150,RL],(x,y)=>[1.35-Math.abs(x-90)/170-y/300,WL]];
  const tone=(c,x,y,n)=>{const [f,P]=LIGHT[n](x,y);return by(x,y)<f?P[cl(Math.floor(LUM(c)/19+.25+by(y,x)*.5),0,5)]:asU(c);};
  function ribsCv(n){const A=art();return keep('ribs'+n,()=>paint(W,A.h,(x,y)=>{const c=A.ribs(x+AX0,y);return c?tone(c,x,y+AY0,n):0;}));}
  function bitCv(j,n){const A=art(),b=BITS[j];return keep('bit'+j+'_'+n,()=>paint(b.w,b.h,(x,y)=>{const i=(y+b.y)*A.w+x+b.x;return A.own[i]===j+1?tone(A.v[i],x+b.x-AX0,y+b.y+AY0,n):0;}));}
  // the walls, spread by sp px, the ledges swaying or (brk 0..1) torn off and adrift
  function walls(c,n,t,sp,brk){const k=ribsCv(n),a=Math.round(sp);c.drawImage(k,0,0,90,k.height,-a,AY0,90,k.height);c.drawImage(k,90,0,90,k.height,90+a,AY0,90,k.height);
    BITS.forEach((b,j)=>{const sd=b.x<96?-1:1,X=b.x-AX0,Y=b.y+AY0,g=ADR[j],bob=Math.sin(t*.7+j*1.9);let x=X+sd*(n===0||n===3?0:Math.round(bob*.6)),y=Y+Math.round(bob*(j<2?.5:1)*.9);if(brk>0&&(j<2||j>3)){if(brk>=1)return;const v=brk*brk;x=mix(X,EC[0]-b.w/2,v);y=mix(Y,EC[1]-b.h/2,v)-Math.sin(brk*Math.PI)*12;const q=bitCv(j,n),w=Math.round(b.w*(1-v*.8)/2),h=Math.round(b.h*(1-v*.8)/2);c.drawImage(q,b.w/2-w|0,b.h/2-h|0,w*2,h*2,Math.round(x+b.w/2-w),Math.round(y+b.h/2-h),w*2,h*2);return;}if(brk>0){const u=ease(brk);x=mix(X,g[0],u)+Math.sin(t*.31+j*2)*3*u;y=mix(Y,g[1],u)+Math.sin(t*.43+j)*4*u-Math.sin(u*Math.PI)*16;}c.drawImage(bitCv(j,n),Math.round(x),Math.round(y));});}
  const EC=[90,46],ADR=[[-9,16],[146,4],[-36,112],[157,99],[27,2],[134,1]];
  // the thin light from the city, falling on the lid
  const SHAFT=C('f3e2b8 bdad93 676769 4d5666 2e3244');
  function shaft(c,y1,t,st,f){for(let y=0;y<y1;y++){const u=y/y1,i=cl(Math.floor(u*4.2+by(1,y)*.9+(1-f)*2.2),0,4);if(f<1&&hs(y>>1,Math.floor(t*3))>.35+f*.6)continue;px(c,89,y,2,1,SHAFT[i]);if(u<.5&&by(0,y)<.5-u)px(c,y&1?88:91,y,1,1,SHAFT[4]);}
    if(!st)for(let j=0;j<7;j++){const v=fr(t*.035*(1+j%3)+hs(j,44)),y=Math.floor(v*y1);px(c,Math.round(90+Math.sin(t*.5+j*2.3)*5),y,1,1,SHAFT[v<.5?2:3]);}}
  // the chains that hold the lane up; in the last act they have snapped
  function chains(c,n,at,t){const K=n===3?C('4a3a44 8a7468'):C('291a24 4a3a42');
    for(const [sd,y,lx] of [[-1,44,-9],[1,44,9],[-1,205,-3],[1,205,3]]){const X0=XX(180+sd*(HL+GW+3),y),Y0=YY(y),snap=n===2?1:0,L=snap?mix(Y0,9+hs(y,sd+4)*8,ease(seg(at,.55,1.1))):Y0,q=snap?C('3a1a24 6a3438'):K;
      for(let j=0;j<L;j++){const Y=snap?Y0-j*.55:Y0-j,X=X0+(snap?sd*(j*.7+Math.sin(j*.5+t*1.4)*1.2):lx*(j/Y0)+Math.sin(t*.6+j*.03)*(1-j/Y0)*(j/Y0)*4);if(Y<0)break;const m=Math.floor(j)%4;if(m===3)continue;px(c,Math.round(X)-(m===1?1:0),Math.round(Y),m===1?3:1,1,q[m===1?1:0]);if(m===1)px(c,Math.round(X),Math.round(Y),1,1,q[0]);}}}

  // ---------- the walls of the last act: every pin it ever took, in rings, heads to the eye, sliding in for ever ----------
  const TW=250,TX=125,TY=51,NR=63,LF=Math.log(1.17),NTU=24;let PL=null;
  function polar(){if(PL)return PL;const n=TW*H,l=new Float32Array(n),a=new Float32Array(n),r=new Float32Array(n);for(let y=0,i=0;y<H;y++)for(let x=0;x<TW;x++,i++){const dx=x+.5-TX,dy=y+.5-TY,d=Math.max(1,Math.hypot(dx,dy));r[i]=d;l[i]=Math.log(d)/LF;a[i]=(Math.atan2(dy,dx)/TAU+1)%1;}
    return PL={l,a,r};}
  const TB=U('0a040a 170a14 2a1220 44202e 6a3238 96503e c87a4c f0b070'),TC=[U('0a040a 1c0a10 3c1016 641a1a 8c2a1e b83c26 e05a34 ff9060'),U('0a040a 1a120c 342012 543818 7c5420 a4782c d0a040 ffd070'),U('0a040a 0c1416 122824 1c4038 2c5c4c 46806a 70a888 a8d8b0'),U('0a040a 100e20 1c1a3a 2c2c5a 40447c 5c64a0 8890c8 c0c8f0')];
  function tunnel(f){f=((f%NTU)+NTU)%NTU;return keep('tu'+f,()=>{const p=polar(),k=mk(TW,H),q=k.getContext('2d'),im=q.createImageData(TW,H),d=new Uint32Array(im.data.buffer),u0=f/NTU,ring=u0*4,rot=u0*7;
    for(let y=0,i=0;y<H;y++)for(let x=0;x<TW;x++,i++){const R=p.r[i];if(R<52){d[i]=TB[0];continue;}const v=p.l[i]+ring,ri=Math.floor(v),fv=v-ri,m=((ri%4)+4)%4,w=p.a[i]*NR+(m&1?.5:0)+rot,j=Math.floor(w),fu=w-j-.5,h=hs(m,(j%7+7)%7);
      const L=R*.146,cr=Math.abs(fu)/NR*TAU*R,fh=(fv-.04)/.92;let lv=R<100?mix(.6,4.9,c01((R-54)/36)):mix(4.9,2.3,c01((R-100)/120));
      if(fh<0||fh>1||h<.04){d[i]=TB[0];continue;}const hw=Math.max(.5,half(fh)*L);if(cr>hw){d[i]=TB[R>70&&R<150&&fh>.5?1:0];continue;}
      lv+=mix(1.3,-1.1,fh)+(fu>0&&cr>hw-1.4&&L>9?-1:0)+(h-.5)*.35;const li=cl(Math.floor(lv+by(x,y)*.4),1,7),band=L>7&&Math.abs(fh-.29)<.07;
      d[i]=band?TC[0][cl(li,1,7)]:h>.86?TC[Math.floor((h-.86)/.035)%4][li]:TB[li];}
    q.putImageData(im,0,0);return k;});}
  // one pass over the picture round the eye: rings of force, beams of light. Only while something is happening
  let FXKEY='';
  function polarFx(c,ex,ey,key,f){const p=polar(),o=scratch('fx',TW,186),ox=ex-TX,oy=ey-TY;key+='/'+ox+','+oy;if(key!==FXKEY){FXKEY=key;const d=o.d;d.fill(0);
      const yA=Math.max(0,-oy),yB=Math.min(186,186-oy);for(let y=yA;y<yB;y++){const L=laneX(y+oy);for(let x=Math.max(0,-ox),i=y*TW+x;x<Math.min(TW,W-ox);x++,i++){const X=x+ox;if(X>=L[0]&&X<L[1])continue;const v=f(p.r[i],p.a[i],x,y);if(v)d[i]=v;}}o.put();}
    c.drawImage(o.cv,ox,oy);}
  const FXH=U('8a1812 d02c1e ff5a3a ffb038 ffe08a fff6d0');

  // ---------- the eye ----------
  const REST=[{X:90,Y:46,r:42,open:.13},{X:90,Y:43,r:46,open:.55},{X:90,Y:51,r:58,open:1}];
  // where the eye is, how far open and where its pupil sits; S.eye, S.open and S.look win when they are given. px,py,pr the pupil; ir the iris
  function eyeAt(S){const n=cl((S.act||1)-1,0,2),A=REST[n],P=REST[Math.max(0,n-1)],at=S.at||0,t=S.t||0,st=S.still,g=S.eye,op=S.open===undefined||S.open===null?A.open:S.open;
    let u=n?ease(seg(at,n===2?.45:.35,1.15)):1,X=A.X,Y=mix(P.Y,A.Y,u),r=mix(P.r,A.r,u),open=op;
    if(n===2&&!st)X+=Math.round(Math.sin(t*.55)*26*seg(at,1.2,3));
    if(n===0)open=op*(st?1:1+.28*Math.sin(t*1.15));
    else if(at<1.9){const o0=P.open;if(st)open=mix(o0,op,ease(seg(at,0,1.2)));
      else if(n===1)open=at<.6?o0+Math.max(0,Math.sin(at*15))*.13*(1+at):mix(o0,op,out(seg(at,.6,.95)))+Math.sin(seg(at,.7,1.9)*Math.PI*3)*.13*(1-seg(at,.7,1.9));
      else open=at<.5?mix(o0,.015,ease(seg(at,0,.3))):mix(.015,op,out(seg(at,.55,.85)))+Math.sin(seg(at,.8,1.9)*Math.PI*3)*.1*(1-seg(at,.8,1.9));}
    if(n===1&&!st&&at>2&&!S.bowl&&!(S.hurt>0)){const b=fr(t/6.3)*6.3;if(b<.24)open*=Math.abs(b-.12)/.12;}   // a slow blink now and then
    if(g){X=g.X;Y=g.Y;r=g.r;}
    let lk=S.look;if(!lk)lk=n===0||st?[0,.1]:n===1?[Math.sin(t*.7)*.7+Math.sin(t*1.9)*.2,.75]:[Math.sin(t*.9)*.18,.12];
    X=Math.round(X);Y=Math.round(Y);return{X,Y,r,open:Math.max(0,open),look:lk,px:X+lk[0]*r*.26,py:Y+lk[1]*r*.16,pr:r*.27,ir:r*.47};}
  const NL=11,FALL=[7,2,9,4,0,6,10,3,8,1,5],EW=260,EH=190,EX=130,EY=110;   // the order the lashes come loose in
  const lashU=i=>-.86+1.72*i/(NL-1),alive=hp=>Math.ceil(c01(hp)*NL);
  const SWAP=new Map([['16080c','3a1c20'],['240c10','8a5048'],['38141a','c08a70'],['50202a','e4bc98'],['8a1812','b03a2c']].map(([a,b])=>[u32(a),u32(b)]));   // wide open, its white is lit: the target reads at a glance
  let EK=null,EQ=null,EKEY='';
  function crack(q,E,i,lit,hot){const inn=(x,y)=>Math.abs(y-EY)<GEYE.lidH((x-EX)/E.r,E.r,E.open)-1,line=(x,y,a,n,sd,f)=>{let A=a;for(let j=0;j<n;j++){if(j%5===0)A=a+(hs(sd,j)-.5)*1.5;x+=Math.cos(A);y+=Math.sin(A);const X=Math.round(x),Y=Math.round(y);if(inn(X,Y))f(X,Y,j,A);}};
    const a=i*2.399+.4,x=EX+E.px-E.X+Math.cos(a)*E.pr*.7,y=EY+E.py-E.Y+Math.sin(a)*E.pr*.7,n=E.r*(.34+.34*hs(i,90))*lit;let br=null;
    line(x,y,a,n,i,(X,Y,j,A)=>{if(j<n*.55){px(q,X-1,Y,3,1,HOT[0]);px(q,X,Y-1,1,3,HOT[0]);}if(j===Math.floor(n*.45))br=[X,Y,A];});
    line(x,y,a,n,i,(X,Y,j)=>px(q,X,Y,1,1,j<n*.8?HOT[2]:HOT[hot?1:0]));   // the hot thread down the middle, then a branch
    if(br)line(br[0],br[1],br[2]+(hs(i,77)<.5?.9:-.9),n*.4,i+40,(X,Y)=>px(q,X,Y,1,1,HOT[1]));}
  // o:{hurt,t,lash 0..1,n lashes left,cr cracks,bare its pupil is out bowling,white 0..1,grow the pupil coming back}
  function eyeCv(E,o){const key=[E.r.toFixed(1),E.open.toFixed(3),(E.look[0]*E.r*.26).toFixed(0),(E.look[1]*E.r*.16).toFixed(0),o.hurt.toFixed(2),Math.floor(o.t*10),o.lash.toFixed(2),o.n,o.cr.toFixed(1),o.bare.toFixed(2),o.white>0,o.gather.toFixed(1)].join();if(key===EKEY)return EK;EKEY=key;
    if(!EK){EK=mk(EW,EH);EQ=EK.getContext('2d',{willReadFrequently:true});}const q=EQ,t=Math.floor(o.t*10)/10,r=E.r;q.clearRect(0,0,EW,EH);
    if(o.lash>0)for(let i=0;i<NL;i++){if(FALL.indexOf(i)<NL-o.n)continue;const u=lashU(i),l=GEYE.lidH(u,r,E.open),up=c01(o.lash*1.6-Math.abs(u)*.6),s=r*(.29+.1*(1-u*u))*mix(.7,1,up);if(up<=0)continue;
      const a=u*mix(1.75,1.05,up)+Math.sin(t*1.3+i*.9)*.06;const z=Math.max(6,Math.round(s));pin(q,EX+u*r+Math.sin(a)*z*.5,EY-l-1-Math.cos(a)*z*.5,z,a,o.white?12:o.lash<.6?11:4);}
    godEye(q,{x:EX,y:EY,r,open:E.open,look:E.look,hurt:0,t,lash:0});
    if(o.white||o.hurt>0){const w=Math.ceil(r)+3,h=Math.ceil(r*.62)+4,im=q.getImageData(EX-w,EY-h,w*2,h*2),d=new Uint32Array(im.data.buffer),ix=E.px-E.X+w,iy=E.py-E.Y+h,R2=Math.pow(r*.47+1,2);
      for(let y=0,i=0;y<h*2;y++)for(let x=0;x<w*2;x++,i++){const v=d[i];if(!v)continue;if(o.white&&(x-ix)*(x-ix)+(y-iy)*(y-iy)>=R2&&Math.abs(y-h)<=GEYE.lidH((x-w)/r,r,E.open)){const s=SWAP.get(v);if(s)d[i]=s;}if(o.hurt>0){const m=o.hurt*1.5-Math.hypot(x-ix,y-iy)/r*.55,b=by(x,y);if(b<m-.45)d[i]=FXH[5];else if(b<m-.1)d[i]=FXH[4];else if(b<m+.12)d[i]=FXH[3];}}q.putImageData(im,EX-w,EY-h);}
    if(o.bare>0){const X=Math.round(EX+E.px-E.X),Y=Math.round(EY+E.py-E.Y),R=E.pr+1;for(let y=-Math.ceil(R);y<=R;y++)for(let x=-Math.ceil(R);x<=R;x++){const d=Math.hypot(x,y);if(d>R||d<R*(1-o.bare)||Math.abs(Y+y-EY)>=GEYE.lidH((X+x-EX)/r,r,E.open))continue;px(q,X+x,Y+y,1,1,d>R*.88?RED[3]:d>R*.7?RED[2]:d>R*.45?(by(X+x,Y+y)<.5?RED[1]:RED[0]):by(X+x,Y+y)<.3?RED[0]:'#0a0204');}}
    for(let i=0;i<Math.ceil(o.cr);i++)crack(q,E,i,c01(o.cr-i),fr(t*.4+hs(i,8))<.4);
    if(o.gather>0){const X=EX+E.px-E.X,Y=EY+E.py-E.Y;for(let i=0;i<40;i++){const a=i/40*TAU,R=E.ir+1+((i&1)?1:0);const x=Math.round(X+Math.cos(a)*R),y=Math.round(Y+Math.sin(a)*R);if(i/40<o.gather&&Math.abs(y-EY)<GEYE.lidH((x-EX)/r,r,E.open)-1)px(q,x,y,1,1,HOT[i&1]);}}
    return EK;}
  function halo(c,X,Y,r,n,t,st){const m=n===2?1:n===1?.8:.55,b=st?0:Math.floor((Math.sin(t*1.15)+1)*1.5),R=Math.round(r*(1.25+m*.5)),P=n===2?U('6a2020 a03424'):n===1?U('2a1428 521a24'):U('200c14 3c1014');
    const k=keep('ha'+n+'_'+R+'_'+b,()=>paint(R*2,R*2,(x,y)=>{const d=Math.hypot(x+.5-R,(y+.5-R)*1.7)/R,v=(1-d)*(1.15+b*.13)*m;return by(x,y)<v-.55?P[1]:by(x,y)<v?P[0]:0;}));c.drawImage(k,X-R,Y-R);}

  // ---------- pins adrift ----------
  let ST=null;
  function stars(){if(ST)return ST;ST=[];for(let i=0,m=0;ST.length<120&&m<900;m++){const X=hs(m,1)*196-8,Y=hs(m,2)*215,y=yOf(Y);if(Y>FAR&&Math.abs(X-90)*Z(y)/212.5<HL+GW+4)continue;const d=hs(m,3);ST.push({X,Y,s:d<.5?4:d<.76?6:d<.93?9:14,tn:d<.5?1:d<.76?(hs(m,4)<.5?1:0):d<.93?(hs(m,4)<.5?2:1):2,a:hs(m,5)*TAU,w:(hs(m,6)-.5)*.5,R:hs(m,8),i:i++});}return ST;}
  function drift(c,n,S,E,big){const t=S.still?0:S.t||0,at=S.at||0,L0=Math.log(34),L1=Math.log(250),u=n===1?(S.still?1:ease(seg(at,.7,1.7))):0;
    for(const p of stars()){if(big!==undefined&&(p.s>13)!==big)continue;let x=p.X+Math.sin(t*.11+p.i)*3,y=p.Y+Math.sin(t*.17+p.i*2.1)*3-(p.s>8?1:0),a=p.a+t*p.w,s=p.s,tn=p.tn;
      if(u>0){const v=fr(p.R-t*(.02+.016*(p.i%3))),lr=mix(L0,L1,v),R=Math.exp(lr),th=p.a+t*.07-lr*.9,x2=E.X+Math.cos(th)*R,y2=E.Y+Math.sin(th)*R*.92;x=mix(x,x2,u);y=mix(y,y2,u);if(u>.6){a=th-Math.PI/2+Math.sin(t+p.i)*.3;s=R<54?4:R<72?6:R<104?9:p.i%3?14:18;tn=R<54?0:R<72?1:p.i%7===0?10:p.i%3?13:14;}}
      if(x<-9||x>189||y<-9||y>235)continue;pin(c,x,y,s,a,tn);}
    if(big)return;
    if(n===1&&!S.still){c.fillStyle='#4a3a5c';for(let i=0;i<44;i++){const v=fr(hs(i,30)-t*(.05+.04*hs(i,31))),lr=mix(L0,L1,v),th0=hs(i,32)*TAU+t*.1;for(let j=0;j<6;j++){const l=lr+j*.02,th=th0-l*.9;c.fillRect(Math.round(E.X+Math.cos(th)*Math.exp(l)),Math.round(E.Y+Math.sin(th)*Math.exp(l)*.92),1,1);}}}
    if(n===0){c.fillStyle='#30434a';for(let i=0;i<16;i++){const y=60+hs(i,40)*130,x=(hs(i,41)*180+t*(2+hs(i,42)*3))%180;if(fr(t*.13+hs(i,43))<.6)c.fillRect(Math.round(x),Math.round(y),2+(i%4),1);}}}

  // ---------- on the lane ----------
  const linePt=(y,half)=>[Math.round(XX(180-half,y)),Math.round(XX(180+half,y)),Math.round(YY(y))];
  function redLine(c,L,t,st,dim=1){if(!L)return;const br=st?2:Math.round((.5+.5*Math.sin(t*1.15))*4),g=st?10:Math.floor(fr(t*.16)*36),fl=Math.round(c01(L.flash||0)*8),dm=Math.round(dim*4),Y=Math.round(YY(L.y)),y0=Y-10,id='rl'+[L.y,br,g,fl,dm];
    c.drawImage(keep(id,()=>{const k=mk(W,21),q=k.getContext('2d');q.translate(0,-y0);redLine0(q,{y:L.y,flash:fl/8},br/4,g/36,st,dm/4);return k;}),0,y0);}
  function redLine0(c,L,br,gl,st,dim){const [a,b,Y]=linePt(L.y,HL),fl=c01(L.flash||0),w=b-a;
    for(let x=a;x<=b;x++){const e=Math.min(x-a,b-x)/w;if(by(x,Y-2)<(.35+.4*br+fl)*dim*Math.min(1,e*6))px(c,x,Y-2,1,1,'#5a2a2c');if(by(x,Y+2)<(.55+.4*br+fl)*dim)px(c,x,Y+2,1,1,'#5a2a2c');}
    px(c,a,Y+1,w+1,1,RED[1]);px(c,a,Y-1,w+1,1,RED[0]);px(c,a,Y,w+1,1,RED[fl>.4?4:3]);
    const g=gl*1.4-.2;for(let x=a;x<=b;x++)if(Math.abs((x-a)/w-g)<.1&&(x&1))px(c,x,Y,1,1,RED[4]);   // wet light sliding along it
    if(fl>0&&!st){const n=Math.ceil(fl*5);for(let j=1;j<=n;j++){for(let x=a+j*2;x<=b-j*2;x++)if(by(x,Y-j)<fl*(1-j/7)){px(c,x,Y-1-j,1,1,RED[2]);px(c,x,Y+1+j,1,1,RED[2]);}}}}
  // what the great ball will take: its column and the pins either side (RIVALR in the game), the same boards gone the colour of the lid
  const REACH=(typeof RIVALR==='number'?RIVALR:46)+7,SR=U('260c12 38141a 421820 4a1c24 522028 5a252d 66303a');
  function strip(c,Q,t,st){if(!Q)return;const x=colOf(Q),w=c01(Q.warn===undefined?1:Q.warn),hw=REACH,full=w>=.7,hi=full&&(st||Math.sin(t*4.2)>-.1),on=full?1:.55;
    c.drawImage(keep('st'+x+full+hi,()=>{const I=laneIx(),k=paint(W,278,(X,Y)=>{const e=212.5*(Y+47.5)/96140,u=(X+.5-90)/e+180-x,v=I[Y*W+X];return v>13||Math.abs(u)>hw||by(X,Y)>=on?0:SR[v%7];},FAR-3),q=k.getContext('2d');for(let Y=Math.round(YY(2));Y<278;Y++){const e=212.5*(Y+47.5)/96140,a=Math.round(90+(x-hw-180)*e),b=Math.round(90+(x+hw-180)*e);
        const s=e>.42?2:1;px(q,a-s,Y,s,1,RED[hi?3:2]);px(q,b,Y,s,1,RED[hi?3:2]);px(q,a,Y,1,1,RED[0]);px(q,b-1,Y,1,1,RED[0]);}return k;}),0,0);
    // arrows coming down it, toward the player
    for(let Y=Math.round(YY(2));Y<278;Y++){const k=212.5*(Y+47.5)/96140,m=fr((yOf(Y)-(st?0:t*46))/60)*60;if(m<20){const cw=m/20*30;for(const sd of [-1,1])px(c,Math.round(90+(x+sd*(30-cw)-180)*k-1),Y,Math.max(1,Math.round(k*7)),1,full?'#9c3026':'#74261f');}}}
  // ---------- the great ball ----------
  const BR=50,BY0=-30,BY1=690,bowlY=u=>mix(BY0,BY1,u),bowlU=y=>(y-BY0)/(BY1-BY0);   // where it is at u, and the u at which it reaches a row
  const HO=[[-.27,.24],[.27,.24],[0,-.27]].map(([a,b])=>{const l=Math.hypot(a,b,1);return[a/l,b/l,1/l];}),BP=U('08040c 160a22 281640 402860 64489a 9c80d0'),BX=U('0a0204 4a0c0c d02c1e ff5a3a ffb088');
  function ballCv(r,ro){const N=36,f=((Math.round(ro/TAU*N)%N)+N)%N;return keep('b'+r+'_'+f,()=>{const A=f/N*TAU,S=Math.sin(A),K=Math.cos(A);return paint(r*2+1,r*2+1,(X,Y)=>{const x=(X-r)/(r+.3),y=(r-Y)/(r+.3),q=x*x+y*y;if(q>1)return 0;const z=Math.sqrt(1-q),oy=y*K-z*S*-1,oz=z*K-y*S,ed=Math.sqrt(q);
      // the ball's own marks, turned with it: three holes on one side, a shut red lid on the other
      for(const h of HO){const d=x*h[0]+oy*h[1]+oz*h[2];if(d>.975)return d>.984||oy>h[1]?BX[0]:BX[2];if(d>.962)return BP[1];}
      if(oz<0&&Math.abs(x)<.72){const l=.05+.05*(1-x*x*2),d=Math.abs(oy);if(d<l*.6)return BX[3];if(d<l*1.5)return BX[2];if(d<l*2.4)return BX[1];}
      let v=(-x*.45+y*.62+z*.75)*3.3+.6;const sw=Math.sin(x*5+Math.sin(oy*4.2+1)*1.7+oz*3.2);v+=sw>.72?.9:sw<-.8?-.7:0;
      if(ed>.9&&y>-.1)return y>.25&&r>8?BX[2]:BX[1];const hl=Math.hypot(x+.36,y-.42);if(hl<.13)return u32('e8dcff');v=cl(Math.floor(v+by(X,Y)*.7),0,5);return BP[ed>.93?0:v];});});}
  function bowlAt(cm,u){const y=bowlY(u),k=212.5/Z(y);return{y,k,r:Math.max(3,Math.round(BR*k)),Y:YY(y)};}
  // what it does to the boards under it: a trench of torn, wet wood behind, drawn below the pins
  function wake(c,Q,t){const x=colOf(Q),u=c01(Q.u),y1=bowlY(u),o=scratch('wake',W,278),d=o.d,P=U('8a9a96 6a3430 1c1a24 4a6468 86a4a2 c4dcd0');d.fill(0);for(let Y=FAR;Y<278;Y++){const y=yOf(Y);if(y>y1-6)break;const age=(y1-y)/300,k=212.5/Z(y),w=BR*k*.62*Math.max(0,1-age*.85);if(w<.6)continue;const X=90+(x-180)*k;
        for(let i=Math.max(0,Math.round(X-w));i<=X+w&&i<W;i++)if(by(i,Y)<.75-age*.6)d[Y*W+i]=Math.abs(i-X)/w>.75?P[0]:hs(i,Y)<.25?P[1]:P[2];
        const v=w+(y1-y)*k*.28;if(age<.75)for(const sd of [-1,1])if(hs(Y,sd+5)>age){const X0=Math.round(X+sd*v);for(let i=X0;i<X0+(k>.4?2:1);i++)if(i>=0&&i<W)d[Y*W+i]=P[age<.25?5:age<.5?4:3];}}
    c.drawImage(o.put(),0,0);}
  function greatBall(c,cm,Q,S){const u=c01(Q.u),b=bowlAt(cm,u),x=colOf(Q),st=S.still;if(u<=0)return;
    const X=Math.round(90+(x-180)*b.k),Y=Math.round(b.Y),r=b.r,sc=b.k/.4;c.save();c.beginPath();c.rect(0,0,W,278);c.clip();
    if(u<.05){const s=u/.05;c.beginPath();c.rect(0,0,W,Math.round(mix(FAR+2,Y+4,s)));c.clip();}   // it comes up out of the pit
    {const h=Math.max(2,Math.round(r*.2));for(let j=-h;j<=h;j++){const w=Math.round(r*1.06*Math.sqrt(1-j*j/(h*h+1)));px(c,X-w,Y+j,w*2+1,1,'#0c0810');}}
    // the wave it pushes in front
    if(!st)for(let j=0;j<4;j++){const rr=r*(1.12+j*.24)+Math.sin((S.t||0)*20+j)*.8,ry=rr*.36;for(let i=0;i<=40;i++){const a=(-.06+1.12*i/40)*Math.PI,px0=Math.round(X+Math.cos(a)*rr),py=Math.round(Y+Math.sin(a)*ry);if(hs(i,j*9+Math.floor((S.t||0)*14))>.08+j*.2)px(c,px0,py-(j===0&&r>9?1:0),r>12?2:1,j===0&&r>9?2:1,FOAM[2-Math.min(2,j)]);}}
    const hop=st?0:Math.round(Math.abs(Math.sin(u*31))*1.4*sc*.6);c.drawImage(ballCv(r,(b.y-BY0)/BR),X-r,Y-2*r-hop);
    // splinters: boards and pins torn up along the way
    if(!st)for(let n=0;n<150;n++){const e=n/150*.97,a=(u-e)/.17;if(a<0||a>1)continue;const y=bowlY(e)+hs(n,1)*20,k=212.5/Z(y),sd=hs(n,2)<.5?-1:1,vx=(.5+hs(n,3)*1.6)*sd,X0=90+(x-180)*k+sd*BR*k*.7,h=(1.2+hs(n,4)*1.6)*4*a*(1-a*.92),sx=X0+vx*a*62*k,sy=YY(y)-h*42*k+a*a*20*k;
        if(n%14===0){pin(c,sx,sy,k>.4?14:9,hs(n,5)*TAU+a*sd*9,3);continue;}const s=k>.42?2:1,q=hs(n,6);px(c,Math.round(sx),Math.round(sy),s+(q<.4?s:0),q<.4?1:s,q<.3?'#a4b0a6':q<.6?'#6c5a50':q<.85?FOAM[2]:RED[3]);}
    c.restore();}

  // ---------- its end ----------
  function dawnCv(l){return keep('dawn'+l,()=>{const P=U('5a5068 8c6c6c c89870 f0c890 ffeec0');return paint(W,H,(x,y)=>{const dx=x-90,dy=y+70,a=dx/dy,ray=Math.sin(a*17+1)*.5+Math.sin(a*41)*.3,wd=c01(1-Math.abs(a)/.62),v=(wd*(1.05+ray*.55)*c01(1.15-y/270))*l/8;const f=v*2.6-.5,i=Math.floor(f);if(f<0||by(x,y)>.5+f*.2)return 0;return P[cl(i+(by(x,y)<f-i?1:0),0,4)];});});}
  const risen=(i,d,t)=>{const u=seg(d,.66+hs(i,51)*.12,1.02),x=90+(hs(i,50)-.5)*(i<NL?110:176),y=mix(i<NL?56:70+hs(i,52)*150,i<NL?14+hs(i,53)*150:hs(i,53)*190,out(u))-t*(1.2+hs(i,54)*2)*(u>=1?1:u);return{u,x:x+Math.sin(t*.4+i*1.7)*4*u,y:((y%236)+236)%236-6,s:i<NL?14:hs(i,55)<.4?9:6,a:hs(i,56)*TAU+t*(hs(i,57)-.5)*1.4,tn:[3,5,6,7,8,9][i%6]};};
  function dying(c,cm,S){const d=c01(S.dead),t=S.t||0,st=S.still,E0=eyeAt(S),n=cl((S.act||3)-1,0,2),dawn=seg(d,.7,1),fall=ease(seg(d,.42,.6));
    if(d<.68){const sh=st?0:Math.round((d<.42?2+d*8:0)*(hs(Math.floor(d*90),7)-.5)*2),X=E0.X+sh,Y=E0.Y;
      c.drawImage(voidCv(d<.42?2:0),0,0);const Rm=mix(260,0,fall);
      if(Rm>4){const k=tunnel(st?0:Math.floor(t*6+seg(d,.1,.6)*seg(d,.1,.6)*110));if(Rm<250)disc(c,k,X-TX,Y-TY,X,Y,Rm);else c.drawImage(k,X-TX,Y-TY);}
      if(n===2&&art()&&fall<1)walls(c,2,st?0:t,34+fall*50,1);
      const lt=seg(d,.12,.4)*(1-seg(d,.5,.6));if(lt>0)polarFx(c,X,Y,'b'+Math.floor(d*130),(R,a,x,y)=>{const w=a*TAU+(st?0:d*2.2),v=Math.sin(w*7)+Math.sin(w*13+2)*.6+Math.sin(w*3-1)*.5,q=v-1.75+lt*2+(1-R/250)*.35+(by(x,y)-.5)*.35;return q>1.2?FXH[5]:q>.75?FXH[4]:q>.35?FXH[3]:q>.12?FXH[1]:0;});
      const sq=ease(seg(d,.4,.52)),E=Object.assign({},E0,{X,Y,r:Math.round(E0.r*(1+.06*seg(d,0,.4)*(st?0:Math.sin(d*60))-.12*sq)),open:Math.round(E0.open*(1-sq)*40)/40});
      if(d<.525){E.px=X+E.look[0]*E.r*.26;E.py=Y+E.look[1]*E.r*.16;E.pr=E.r*.27;E.ir=E.r*.47;c.drawImage(eyeCv(E,{hurt:st?0:Math.round(seg(d,.22,.4)*9)/10,t:st?0:t,lash:1-sq,n:Math.round(alive(S.hp||0)*(1-seg(d,.05,.4))),cr:mix(9,18,seg(d,0,.2)),bare:0,white:n===2,gather:0}),X-EX,Y-EY);}
      // the lashes let go, one after another
      for(let i=0;i<NL&&!st;i++){const u=seg(d,.05+i*.025,.05+i*.025+.26);if(u<=0||u>=1)continue;const w=lashU(i);pin(c,X+w*E0.r*(1+u*1.2),Y-GEYE.lidH(w,E0.r,E0.open)-u*46+u*u*90,14,u*9*(i&1?1:-1)+w,3);}
      if(d>=.5){const g=d<.57?ease(seg(d,.5,.57)):1-ease(seg(d,.6,.675)),w=Math.round(mix(E0.r*.88,96,ease(seg(d,.5,.57)))*(d<.57?1:g));const XX0=Math.round(mix(X,90,seg(d,.5,.57)));if(w>0){px(c,XX0-w,Y-1,w*2+1,3,RED[2]);px(c,XX0-w,Y,w*2+1,1,d<.6?HOT[2]:RED[4]);for(let x=-w;x<=w;x++){if(by(XX0+x,Y-3)<.4)px(c,XX0+x,Y-3,1,1,RED[1]);if(by(XX0+x,Y+3)<.4)px(c,XX0+x,Y+3,1,1,RED[1]);}}}
      const f=seg(d,.5,.62);if(f>0&&f<1&&!st)polarFx(c,X,Y,'r'+Math.floor(d*130),(R,a,x,y)=>{const e=Math.abs(R-f*280);return e<3?FXH[5]:e<7&&by(x,y)<.6?FXH[3]:e<16&&by(x,y)<.35?FXH[1]:0;});}
    else{const dy=y=>st?dawn:c01((mix(-60,H+60,ease(seg(d,.72,.94)))-y)/60),sp=st?0:(1-ease(seg(d,.66,.84)))*40;if(dawn<=0)c.drawImage(voidCv(0),0,0);else blend(c,voidCv(0),voidCv(3),dy);
      if(art()){const k0=ribsCv(0),k3=ribsCv(3),lit=dawn>.4;c.drawImage(lit?k3:k0,0,0,90,k0.height,-sp,AY0,90,k0.height);c.drawImage(lit?k3:k0,90,0,90,k0.height,90+Math.round(sp),AY0,90,k0.height);shaft(c,Math.round(200*ease(seg(d,.69,.76))),t,st,1);}
      if(dawn>0)c.drawImage(dawnCv(Math.max(1,Math.ceil(dawn*8))),0,0);
      for(let i=0;i<54;i++){const p=risen(i,d,st?0:t);if(p.u>0)pin(c,p.x,p.y,p.s,p.a,p.tn);}}
    if(d<.66)chains(c,2,9,st?0:t);
    // the lane: cold once the eye has gone, then warm from the top down
    const edge=(a,b,g)=>y=>c01((mix(FAR-g,H+g,ease(seg(d,a,b)))-y)/g),q=st?1e-4:44;if(d<.5)c.drawImage(laneCv(n),0,0);else if(d<.64)blend(c,laneCv(n),laneCv(0),edge(.5,.63,q));else if(d<.74)c.drawImage(laneCv(0),0,0);else if(d<.96)blend(c,laneCv(0),laneCv(3),edge(.74,.95,q));else c.drawImage(laneCv(3),0,0);
    if(!st&&(d<.5||d>.96))c.drawImage(causCv(d<.5?n:3,Math.floor(t*5)%NCA),0,0);
    if(S.line&&d<.68)redLine(c,S.line,t,st,1-seg(d,.5,.66));}

  // ---------- the whole picture ----------
  // boards rippling: the lane redrawn row by row round a wave at screen row Yw
  function ripple(c,k,k2,Yw,amp){const a=FAR-3;for(let Y=a;Y<279;Y++){const e=(Y-Yw)/15,b=Math.exp(-e*e),g=.35+(Y-60)/200,s=Math.round(b*amp*g),dx=Math.round(Math.sin((Y-Yw)*.38)*Math.exp(-Math.pow((Y-Yw+14)/24,2))*amp*.55*g);c.drawImage(Y<Yw?k:k2,0,Math.min(H-1,Math.max(0,Y+s)),W,1,dx,Y,W,1);}
    c.drawImage(k2,0,279,W,21,0,279,W,21);}
  // the front of the wave: bowed, brightest at its lip, so it reads as something running down the boards
  function lip(c,yw){const z=96140/(Math.max(FAR,yw)+47.5),w=HL*212.5/z,g=.5+(yw-60)/160,o=scratch('lip',W,60),d=o.d,y0=Math.round(yw)-36,n=Math.round(12*g),P=[FXH[5],FXH[2],FXH[3],FXH[1]];d.fill(0);for(let x=Math.max(0,Math.round(90-w));x<Math.min(W,90+w);x++){const u=(x-90)/w,y=Math.round(yw+(1-u*u)*9*g-5*g),h=Math.max(1,Math.round(2*g*(1-Math.abs(u)*.4)));if(y<FAR||y>277)continue;
      for(let Y=y-n;Y<y+h*2;Y++){const i=Y-y0;if(i<0||i>=60||Y<=FAR||Y>277)continue;const j=y-Y;let v=0;if(j<=-h)v=P[1];else if(j<=0)v=P[0];else if(j<=h)v=P[2];else if(by(x,Y)<.8*(1-j/n))v=j<n*.4?P[1]:P[3];if(v)d[i*W+x]=v;}}c.drawImage(o.put(),0,y0);}
  function back(c,cm,S){c.imageSmoothingEnabled=false;c.globalAlpha=1;const n=cl((S.act||1)-1,0,2),st=!!S.still,t=S.t||0,T=st?0:t,at=S.at===undefined?9:S.at,hp=S.hp===undefined?1:S.hp,hu=c01(S.hurt||0),ch=c01(S.charge||0);
    if(S.dead>0)return dying(c,cm,S);
    const E=eyeAt(S),chg=n>0&&at<2,ne=n===2?c01(seg(at,.55,1.25)):n;
    const FX={X:E.X,Y:E.Y};if(hu>0&&!st){const j=Math.floor((1-hu)*26);E.X+=Math.round((hs(j,3)-.5)*9*hu);E.Y-=Math.round(5*hu*hu)-Math.round((hs(j,4)-.5)*6*hu);const q=1-.3*Math.pow(hu,3);E.open*=q;}E.open=Math.round(E.open*50)/50;
    // behind
    if(n===2){const R=st?(at>.6?400:0):ne*300;if(R<300){c.drawImage(voidCv(1),0,0);const S1=Object.assign({},S,{at:9});if(art()){drift(c,1,S1,E,false);if(R<=0)walls(c,1,T,0,0);}else drift(c,1,S1,E);}
      if(R>0){
        const ox=Math.round(mix(90,E.X,.7))-TX,k=tunnel(st?0:Math.floor(t*5+ch*10-hu*hu*7+(at<2?-Math.pow(2-at,2)*9:0)));if(R<300)disc(c,k,ox,E.Y-TY,E.X,E.Y,R);else{c.drawImage(k,ox,E.Y-TY);if(E.Y>TY)px(c,0,0,W,E.Y-TY,'#0a040a');}if(R>=300&&(ox>0||ox+TW<W)){px(c,0,0,Math.max(0,ox),H,'#0a040a');px(c,ox+TW,0,W,H,'#0a040a');}if(art()){const u=st?1:out(seg(at,.55,1.5));walls(c,2,T,34*u+(st?0:Math.sin(T*.5)*1.5*u+hu*hu*7),u);}}}
    else{c.drawImage(voidCv(n===1&&at<.7?0:n),0,0);halo(c,E.X,E.Y,E.r,n,T,st);if(art()){const cr=n===1&&at<.7?0:n;drift(c,n,S,E,false);shaft(c,E.Y-GEYE.lidH(0,E.r,E.open)-1,T,st,n?.35:1);walls(c,cr,T,0,0);drift(c,n,S,E,true);}else drift(c,n,S,E);}
    chains(c,n===2&&at<.55?1:n,at,T);
    // force going out from it
    if(!st&&chg&&at>.55&&at<1.5){const f=Math.floor((at-.55)*32)/32/.95*290;polarFx(c,E.X,E.Y,'c'+f,(R,a,x,y)=>{const e=R-f;return e>-3&&e<2?FXH[5]:e>-8&&e<=-3?FXH[3]:e>-26&&e<0&&by(x,y)<(e+26)/40?FXH[1]:0;});}
    if(!st&&hu>0){const h0=Math.round(hu*28)/28,f=(1-h0)*300,g=f-46,pw=n===2&&hu>.45?(hu-.45)/.55:0;polarFx(c,FX.X,FX.Y,'h'+n+h0,(R,a,x,y)=>{const e=R-f,e2=R-g;if(e>-4&&e<2)return FXH[5];if(e>-10&&e<=-4)return FXH[3];if(e2>-2&&e2<1)return FXH[4];if(e>-34&&e<0&&by(x,y)<(e+34)/52)return FXH[1];
        if(pw>0){const w=a*TAU,v=Math.sin(w*9+1)+Math.sin(w*17)*.7,q=v-1.5+pw*1.1-R/420;if(q>.25)return FXH[4];if(q>0)return FXH[2];}return 0;});}
    const ls=n===0?.3:n===1?(st?1:mix(.3,1,out(seg(at,.65,1.5)))):n===2&&at<1.2&&!st?mix(1,.7,Math.sin(seg(at,0,1.2)*Math.PI)):1,Q=S.bowl,bare=Q?(Q.u<=0?0:1-seg(Q.u,.86,1)):0;
    c.drawImage(eyeCv(E,{hurt:st?Math.round(hu*4)/10:Math.round(Math.pow(hu,1.5)*9.5)/10,t:T,lash:ls,n:alive(hp),cr:(1-c01(hp))*11,bare,white:n===2&&at>.5?1:0,gather:n===2?ch:0}),E.X-EX,E.Y-EY);
    // the lane
    const fa=Math.floor(T*5)%NCA;
    if(chg&&!st&&at<1.75){const yw=mix(FAR-20,310,seg(at,.6,1.7));if(at<.6)c.drawImage(laneCv(n-1),0,0);else{ripple(c,laneCv(n),laneCv(n-1),yw,-8);lip(c,yw);}}
    else{const ln=st&&chg&&at<.6?n-1:n;if(hu>.25&&!st){ripple(c,laneCv(n),laneCv(n),mix(FAR,250,1-hu),-6*hu);if(n===2&&hu>.35)lip(c,mix(FAR,250,1-hu));}else{c.drawImage(laneCv(ln),0,0);if(!st)c.drawImage(causCv(ln,fa),0,0);}}
    strip(c,S.strip,T,st);if(Q&&Q.u>0)wake(c,Q,T);redLine(c,S.line,T,st);
    if(ch>0)gutters(c,ch,T,st);}
  // power gathering: the gutters fill with light, from the player up to the eye
  function gutters(c,ch,t,st){const top=mix(196,FAR+3,ease(ch)),held=ch>=1;for(let Y=Math.round(top);Y<278;Y++){const k=212.5*(Y+47.5)/96140;for(const sd of [-1,1]){const a=90+sd*(HL+4)*k,b=90+sd*(HL+GW-4)*k,x0=Math.round(Math.min(a,b)),x1=Math.round(Math.max(a,b)),f=st?0:Math.sin(Y*.22+t*(held?2.4:13));if(x1<0||x0>W)continue;px(c,x0,Y,Math.max(1,x1-x0),1,held?(f>.5?HOT[0]:f>-.3?'#d86a28':'#a8442c'):Y<top+3?HOT[2]:f>.55?HOT[1]:f>-.4?HOT[0]:'#d86a28');}}}

  function front(c,cm,S){c.imageSmoothingEnabled=false;const st=!!S.still,t=S.t||0,hu=c01(S.hurt||0),ch=c01(S.charge||0),d=c01(S.dead||0);
    if(d>0){if(d>.72&&!st)for(let i=60;i<70;i++){const u=seg(d,.7+hs(i,1)*.1,1.05);if(u<=0)continue;const x=hs(i,2)*180,y=262-out(u)*(60+hs(i,3)*190);if(y>8)pin(c,x+Math.sin(t+i)*3,y,9,hs(i,4)*TAU+t*(hs(i,5)-.5)*2,[3,5,6,7,8,9][i%6]);}return;}
    if(S.bowl)greatBall(c,cm,S.bowl,S);
    // power streaming down the lane into your ball
    if(ch>0&&ch<1&&!st){const B=S.ball||{X:90,Y:236},N=Math.round(24+ch*90);for(let i=0;i<N;i++){const v=fr(t*(.8+hs(i,1)*.7)+hs(i,2)),a=hs(i,3)*TAU,R=(1-v)*(1-v)*(50+hs(i,4)*110),w=a+(1-v)*1.6,x=Math.round(B.X+Math.cos(w)*R),y=Math.round(B.Y+Math.sin(w)*R*.62);if(y>276||y<70)continue;px(c,x,y,v>.45?2:1,v>.45?2:1,HOT[v>.75?2:v>.4?1:0]);if(v<.8)for(let j=1;j<4;j++){const w2=w+.07*j;px(c,Math.round(B.X+Math.cos(w2)*(R+3*j)),Math.min(277,Math.round(B.Y+Math.sin(w2)*(R+3*j)*.62)),1,1,j<2?HOT[0]:'#a8442c');}}
      const r=Math.round(mix(26,15,ch)+Math.sin(t*16));for(let i=0;i<48;i++)if(i/48<ch){const a=i/48*TAU-TAU/4,x=Math.round(B.X+Math.cos(a)*r),y=Math.round(B.Y+Math.sin(a)*r);if(y<278)px(c,x,y,1,1,HOT[(i+Math.floor(t*12))%3]);}}
    // knocked loose: the lashes just lost, and splinters of the lid
    if(hu>0&&!st){const E=eyeAt(S),a=1-hu,n0=alive(S.hp===undefined?1:S.hp),lost=NL-n0;for(let j=0;j<3;j++){const i=lost-1-j;if(i<0)break;const u=lashU(FALL[i]);pin(c,E.X+u*E.r*(1+a*1.3)+u*20*a,E.Y-GEYE.lidH(u,E.r,E.open)-8-a*70+a*a*150,14,u+a*11*(u<0?-1:1),j?3:5+i%4);}
      for(let i=0;i<34;i++){const w=hs(i,70)*TAU,v=.4+hs(i,71),x=E.px+Math.cos(w)*(E.pr+out(a)*95*v),y=E.py+Math.sin(w)*(E.pr*.6+out(a)*56*v)+a*a*50;if(y>200||hs(i,72)<a*a)continue;const s=hs(i,73)<.35*(1-a)+.1?3:hs(i,73)<.6?2:1;px(c,Math.round(x),Math.round(y),s,s,HOT[2-Math.min(2,Math.floor(a*3.2))]);}}}
  // the next drawings an act will need, one at a time: call it in quiet moments (returns true when there is nothing left)
  const WD={};let WK=null;function warm(act){const n=cl(act-1,0,2),A=!!art(),did=(k,f)=>{k+=A?'A':'';if(WD[k])return false;WD[k]=1;f();return true;};
    if(did('polar',polar)||did('ix',laneIx)||did('stars',stars))return false;
    for(const i of n===2?[0,1,2,3]:[n]){if(did('l'+i,()=>laneCv(i))||did('v'+i,()=>voidCv(i)))return false;if(A){if(did('r'+i,()=>ribsCv(i)))return false;if(did('b'+i,()=>BITS.forEach((b,j)=>bitCv(j,i))))return false;}}
    if(n===2)for(let f=0;f<NTU;f++)if(did('t'+f,()=>tunnel(f)))return false;for(let f=0;f<NCA;f++)if(did('c'+n+'_'+f,()=>causCv(n,f)))return false;
    if(n===2)for(let l=1;l<9;l++)if(did('d'+l,()=>dawnCv(l)))return false;
    for(let i=0;i<4;i++)if(did('p'+n+i,()=>{WK=WK||mk(W,H);back(WK.getContext('2d'),null,{act:n+1,at:9,t:i*.7,hp:1,line:{y:320,flash:0}});}))return false;
    return true;}
  return{back,front,eyeAt,bowlY,bowlU,REACH,bowlAt,warm,LANE:HL,REST,pin};})();
