// Junction: you are the last pin. Up the conveyor, over the wheel, down the chute into the empty cup; the doors part and the rack is set down on the boards.
(()=>{
  const K='#030201',G0='#1a1613',G1='#2e2926',G2='#4a433e',G3='#69625d',G4='#9f9083',G5='#d3c0ac',CR='#f3e4cc',B0='#2c1808',B1='#553210',B2='#7c4e19',B3='#b17223',B4='#e99d12',B5='#efbf71',B6='#fff0b8',R0='#5a0201',R1='#a00603',R2='#d82816',R3='#ff7a4a';
  const LEN=5.4,VB=215,RW=78,SP=RW*Math.PI/4,TH=.6109,T1=1.3,TURN=2.45,T2=T1+TURN*RW/VB,TL=T2+.52,HOLD=3.55,DOOR=3.5,DOWN=3.7,LAND=4.5,UP=4.62,TAU=Math.PI*2;
  const DX=Math.sin(TH),DY=-Math.cos(TH);   // up the belt
  const TX=0,TY=0,CX=TX+RW*Math.cos(TH),CY=TY+RW*Math.sin(TH);   // the wheel's middle; the belt meets it at 0,0
  // where a pin is when it has gone s along the line (0: it leaves the belt for the wheel)
  const Q=s=>{if(s<0)return[TX+DX*s,TY+DY*s,TH];const f=TH+s/RW;if(f<TH+TURN)return[CX-RW*Math.cos(f),CY-RW*Math.sin(f),f];const e=TH+TURN,q=(s-TURN*RW)/VB,u=Math.min(1,q/.52);return[CX-RW*Math.cos(e)+22*(1-Math.pow(1-Math.min(1,q/.22),2)),CY-RW*Math.sin(e)+VB*q+820*q*q,e+(TAU-e)*u*u*(3-2*u)];};
  const S=t=>(t-T1)*VB,END=Q(S(TL)),PX=[[54.5,73],[78.5,73],[102.5,73],[126.5,73],[64.5,83],[90.5,83],[116.5,83],[76.5,94],[104.5,94],[90.5,108]];
  const big=b=>175+(b-90)*2.1,WX=END[0]-90.5,WY=END[1]-(big(108)-19);   // the deck's own corner in the world
  const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const k of p){a=Math.min(a,k[1]);b=Math.max(b,k[1]);}for(let y=Math.ceil(a-.5);y<=b-.5;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=y+.5)!==(n[1]<=y+.5))X.push(m[0]+(y+.5-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((u,v)=>u-v);for(let i=0;i+1<X.length;i+=2){const x=Math.round(X[i]),w=Math.round(X[i+1])-x;if(w>0)q.fillRect(x,y,w,1);}}};
  const cv=(A,k,w,h,f)=>A.keep('machine'+k,()=>{const m=A.mk(w,h),q=m.getContext('2d');q.imageSmoothingEnabled=false;f(q,(x,y,w,h,c)=>A.px(q,x,y,w,h,c));return m;});
  const rivet=(r,x,y)=>{r(x,y,2,2,B5);r(x+1,y+1,2,2,K);r(x,y,2,2,B4);r(x,y,1,1,B6);};
  // the shop behind it all: plates, pipes, furnace mouths. Tiles at 256
  const back=A=>cv(A,'back',256,256,(q,r)=>{r(0,0,256,256,G0);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=i*64+(j%2)*32,y=j*64;for(const X of[x,x-256]){r(X+1,y+1,62,62,(i+j)%3?'#1f1a16':'#241e19');r(X+1,y+1,62,1,G1);r(X+1,y+1,1,62,G1);for(const[a,b]of[[4,4],[58,4],[4,58],[58,58]])r(X+a,y+b,2,2,G1);}}
      for(let y=0;y<256;y++)for(let x=0;x<256;x++){let g=0;for(const[a,b]of[[70,60],[198,188]]){let dx=Math.abs(x-a),dy=Math.abs(y-b);dx=Math.min(dx,256-dx);dy=Math.min(dy,256-dy);g=Math.max(g,1-Math.hypot(dx,dy)/84);}if(g>0&&A.thr(x,y)<g*1.15)r(x,y,1,1,g>.52?B1:B0);}
      const pipe=(x,w)=>{r(x-1,0,w+2,256,K);r(x,0,w,256,B1);r(x+2,0,2,256,B2);r(x+3,0,1,256,B3);r(x+w-3,0,3,256,B0);for(let y=20;y<256;y+=64){r(x-3,y,w+6,9,K);r(x-2,y+1,w+4,7,B2);r(x-2,y+1,w+4,1,B4);r(x-2,y+7,w+4,1,B0);}};pipe(18,11);pipe(33,7);pipe(150,14);pipe(236,8);
      r(0,118,256,12,K);r(0,119,256,10,G2);r(0,120,256,2,G3);r(0,127,256,2,G1);for(let x=8;x<256;x+=16)r(x,123,2,2,G4);
      for(const[a,b]of[[70,60],[198,188]]){A.disc(q,a,b,26,K);A.disc(q,a,b,25,G2);A.disc(q,a-1,b-1,23,G3);A.disc(q,a,b,20,K);for(let y=-19;y<=19;y++)for(let x=-19;x<=19;x++)if(Math.hypot(x,y)<18.6)r(a+x,b+y,1,1,A.ramp([R0,R1,'#d85a10',B4,B6],.12+(y+19)/38*.75+(A.hash(x>>1,3)-.5)*.35,a+x,b+y));for(const x of[-11,-1,9])r(a+x,b-19,3,38,K);for(const y of[-22,20])for(const x of[-10,8])r(a+x,b+y,2,2,G5);}});
  // the conveyor's frame, along the slope. u runs up it, w across it, away from the pins
  const BW=420,BH=560,BX=-330,BY=-70,belt=A=>A.paint('machinebelt',BW,BH,(x,y)=>{const X=x+BX,Y=y+BY,u=X*DX+Y*DY,w=X*Math.cos(TH)+Y*Math.sin(TH);if(w<0||w>58||u>8)return null;const m=((u%62)+62)%62;
      if(w<1)return K;if(w<5)return G2;if(w<6)return G3;if(w<9)return K;if(w<11)return B6;if(w<13)return B5;if(w<19)return(m>28&&m<32&&w>14&&w<18)?(m<30&&w<16?B6:K):B4;if(w<21)return B3;if(w<22)return K;
      if(w>47){if(w<48)return K;if(w<50)return B4;if(w<55)return B2;if(w<57)return B1;return K;}
      const a=Math.abs(w-22-(m<31?m*.8:(62-m)*.8));if(a<1.2)return G4;if(a<4)return G3;if(a<5.2)return G2;if(a<6.4)return K;if(m<1.5)return K;if(m<6)return B2;if(m<7.2)return K;const e=Math.hypot(m-31-0,w-35);return A.thr(x,y)<.5?G0:'#120e0c';});
  // the wheel, in fifteen turns of three degrees
  const wheel=(A,n)=>A.paint('machinewheel'+n,204,204,(x,y)=>{const X=x-101.5,Y=y-101.5,r=Math.hypot(X,Y);if(r>99)return null;const a=Math.atan2(Y,X)-n*TAU/120,L=(-X*.62-Y*.78)/Math.max(1,r),pk=((a+TAU*4)%(TAU/8))-TAU/16;
      if(r>RW-11){   // the pockets: a pair of horns for each pin
        const d=Math.abs(pk)*r;if(r<RW-6){return r>RW-7||r<RW-10?K:L>.3?G5:L>-.3?G4:G3;}const e=23.4;if(d>e&&r<88)return d<e+1||r>87?K:d<e+3?(L>0?B5:B4):L>0?B4:B2;return null;}
      if(r>58)return r>66||r<59?K:r>64?(L>.2?G5:L>-.4?G3:G2):r>61?(L>.4?G4:G2):(L<-.2?G4:G1);
      if(r<20){if(r>19)return K;if(r>14)return L>.35?B6:L>-.2?B4:B2;if(r>13)return K;if(r>6)return L>0?B3:B1;return r>5?K:G4;}
      const s=Math.sin(pk)*r;if(Math.abs(s)<4.5)return Math.abs(s)>3.4?K:s*(Math.cos(a)>0?1:-1)<-.6?G4:G2;const h=Math.abs(r-39);if(h<3)return h>2?K:G2;return null;});
  const rot=(A,H,n)=>cv(A,'pin'+H+'_'+n,H+8,H+8,(q)=>{const p=A.pin('plain',H);q.translate((H+8)/2,(H+8)/2);q.rotate(n/64*TAU);q.drawImage(p,-Math.floor(p.width/2),-Math.floor(p.height/2));});
  const gear=(c,A,x,y,R,n,a,body,rim)=>{const p=[];for(let i=0;i<n;i++)for(const[k,s]of[[-.34,R],[-.2,R+7],[.2,R+7],[.34,R]]){const q=a+(i+k)*TAU/n;p.push([x+Math.cos(q)*s,y+Math.sin(q)*s]);}poly(c,p.map(([a,b])=>[a-1,b-1]),rim);poly(c,p,body);A.disc(c,x,y,R*.62,rim);A.disc(c,x+1,y+1,R*.62,body);A.disc(c,x,y,R*.2,rim);A.disc(c,x,y,R*.14,K);};
  // the chute: a brass pipe cut open. 60 wide, tiles at 64
  const chute=A=>cv(A,'chute',72,64,(q,r)=>{r(9,0,54,64,'#0c0907');r(12,0,48,64,'#15100c');r(18,0,3,64,'#1f1812');for(const x of[0,60]){r(x,0,12,64,K);r(x+1,0,10,64,B2);r(x+2,0,3,64,B4);r(x+3,0,1,64,B6);r(x+8,0,3,64,B1);}r(0,20,72,14,K);r(0,21,72,12,B3);r(0,21,72,2,B5);r(0,31,72,2,B1);r(12,20,48,14,'#15100c');for(const x of[3,67])r(x,26,2,2,B6);});
  // ---- the deck
  const cast=(A,nm)=>cv(A,'cast'+nm,180,150,(q,r)=>{for(let y=0;y<127;y++)for(let x=0;x<180;x++){const u=(x-90)/92,l=.86-Math.abs(u+.32)*.72-(u>.5?.1:0);r(x,y,1,1,A.ramp([B0,B1,B2,B3,B3,B4,B5],l*(y>126?1.05:.86),x,y));}
      const band=(y,h)=>{r(0,y-1,180,h+2,K);for(let j=0;j<h;j++)for(let x=0;x<180;x++){const u=(x-90)/92,l=.95-Math.abs(u+.32)*.66-Math.abs(j-h*.3)/h*.75;r(x,y+j,1,1,A.ramp([B0,B1,B2,B3,B4,B5,B6],l,x,y+j));}};
      band(30,9);band(112,10);band(123,3);for(let x=6;x<180;x+=12)rivet(r,x,116);for(let x=9;x<180;x+=18)rivet(r,x,14),rivet(r,x,22);
      // the plate with the name
      r(9,48,162,61,K);for(let y=49;y<108;y++)for(let x=10;x<170;x++){const u=(x-90)/92;r(x,y,1,1,A.ramp([B0,B0,B1,B2],.7-Math.abs(u+.3)*.7-(y<54?.25:0),x,y));}r(10,107,160,1,B4);r(169,49,1,59,B3);for(const[x,y]of[[13,52],[164,52],[13,102],[164,102]])rivet(r,x,y);
      const p=nm.split(' '),z=p.pop(),l1=p.join(' ');let s=25;while(s>12&&A.word(l1,s,B4).width>142)s--;for(const[w,y]of[[l1,65],[z,90]]){for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,2],[2,2],[2,3],[1,3],[0,2]])A.name(q,w,90+i,y+j,s,K,null);A.name(q,w,91,y+1,s,B2,null);A.name(q,w,90,y,s,B4,null);const k=A.word(w,s,B4),W=k.width,g=k.getContext('2d').getImageData(0,0,W,k.height).data,on=(i,j)=>i>=0&&j>=0&&g[(j*W+i)*4+3]>0;for(let j=1;j<k.height;j++)for(let i=1;i<W;i++)if(on(i,j)){const X=Math.round(90-W/2)+i,Y=Math.round(y-s)+j;if(!on(i,j-1)||!on(i-1,j))r(X,Y,1,1,B6);else if(!on(i+1,j)||!on(i,j+1))r(X,Y,1,1,B3);}}
      // teeth along the bottom
      for(let x=2;x<180;x+=16){r(x,127,10,7,K);r(x+1,127,8,5,G3);r(x+1,127,2,5,G5);}});
  const door=(A,s)=>cv(A,'door'+s,92,300,(q,r)=>{for(let y=0;y<300;y++)for(let x=0;x<92;x++){const X=s?x:x-92,l=.62-Math.abs(X*.004)-y/760+(s?-.04:.04);r(x,y,1,1,A.ramp([G0,G1,G2,G3],l,x,y));}
      const E=s?0:70;r(E,0,22,300,K);for(let y=0;y<300;y++)for(let x=1;x<21;x++){const X=s?x:21-x,b=((X+y)%22)<11,w=A.hash((x+E)>>1,y>>1);r(E+x,y,1,1,b?(w>.965?B2:x<3&&!s||x<2?B5:B4):(w>.96?G2:G0));}
      for(const y of[34,118,202,286]){const x=s?25:3;r(x,y,64,2,K);r(x,y+2,64,1,G4);}for(let y=8;y<300;y+=21)for(const x of s?[26,86]:[3,64]){r(x,y,3,3,K);r(x,y,2,2,G5);}
      for(const y of[52,136,220]){const x=s?34:12;r(x-1,y-1,48,50,K);r(x,y,46,48,G1);r(x,y+47,46,1,G4);r(x+45,y,1,48,G3);for(let j=6;j<44;j+=8){r(x+5,y+j,36,4,K);r(x+5,y+j+3,36,1,G3);}}});
  const CUP={},cup=(A,w)=>cv(A,'cup'+w,w+4,w+4,(q,r)=>{const h=Math.round(w*.95);for(let y=0;y<h;y++){const e=y<h*.35?w*.3+w*.2*(y/(h*.35)):w*.5,a=Math.round(e);for(let x=-a;x<=a;x++){const u=x/(w*.5);r(w/2+2+x,1+y,1,1,Math.abs(x)>=a||y===0||y===h-1?K:A.ramp([B1,B2,B3,B4,B5,B6],.9-Math.abs(u+.35)*.8,x+9,y));}}r(2,Math.round(h*.7),w+1,1,K);});
  const clean=new WeakMap(),bare=(A,o)=>{if(!o.lane)return null;let k=clean.get(o.lane);if(k)return k;k=A.mk(180,300);const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(o.lane,0,0,180,300);const im=q.getImageData(0,0,180,300),D=im.data,s=new Uint8ClampedArray(D),w=y=>45+.314*(y-70);
      for(let y=52;y<127;y++)for(let x=38;x<144;x++){let X=x,Y=y;if(y<70)X=30;else if(Math.abs(x-90)>w(y)-3)continue;else{Y=127+(y-70)%6;X=90+(x-90)*w(Y)/w(y);if(Math.abs(X-90)<2)X=94;X=Math.round(X);}for(let i=0;i<3;i++)D[(y*180+x)*4+i]=s[(Y*180+X)*4+i];}q.putImageData(im,0,0);clean.set(o.lane,k);return k;};
  const puff=(c,A,x,y,u,n,sd,w)=>{if(u<=0||u>=1)return;for(let i=0;i<n;i++){const a=A.hash(i,sd),X=x+(a-.5)*w*(1+u*1.5),Y=y-u*(10+A.hash(i,sd+1)*16),R=(2+A.hash(i,sd+2)*4)*(1-u)*(.5+Math.min(1,u*6)*.5);if(R>.7){A.disc(c,X+1,Y+1,R,G3);A.disc(c,X,Y,R-.6,G5);}}};
  ARR.add('machine',{len:LEN,brief:3.1,stillAt:3.2,marks:{belt:0,clack1:.2,clack2:.49,clack3:.77,wheel:T1,overTheTop:1.75,letGo:T2,cup:TL,rackFull:TL+.12,doorsPart:DOOR,lower:DOWN,setDown:LAND,liftAway:UP,land:5.22},cues:[],draw(c,t,o,A){
    for(let n=0;n<15;n++)wheel(A,n);back(A);belt(A);cast(A,o.name);door(A,0);door(A,1);
    const s=S(t);
    const slot=i=>{const[x,b]=PX[9-i];return[90.5+(x-90.5)*2.15+WX,big(b)-19+WY];},fall=i=>{const u=s+i*SP,p=Q(u),q=i&&i<9?A.io(A.sg(u,S(TL)-SP*1.1,S(TL))):0;if(q>0){const e=slot(i);p[0]+=(e[0]-END[0])*q;p[1]+=(e[1]-END[1])*q;}return p;};
    // the camera hangs back from the pin a little, then drops with it
    let mx=0,my=0;for(let i=0;i<8;i++){const p=Q(Math.min(S(t-.02*i),S(TL)));mx+=p[0]/8;my+=p[1]/8;}
    const w1=A.io(A.sg(t,.85,1.75)),fr=A.io(A.sg(t,T2-.02,TL+.02)),ax=A.lerp(A.lerp(mx-74,CX-60,w1),WX,A.io(A.sg(t,T2-.3,T2+.14))),ay=A.lerp(A.lerp(my-168,CY-172,w1),WY,fr*fr);
    const cx=Math.round(ax),cy=Math.round(ay),deck=t>T2+.12;
    if(t<4.1){
      const b=back(A),bx=-(((cx*.5)%256)+256)%256,by=-(((cy*.5)%256)+256)%256;for(let j=0;j<3;j++)for(let i=0;i<2;i++)c.drawImage(b,Math.round(bx)+i*256,Math.round(by)+j*256-45-(j?0:0));
      gear(c,A,150-cx*.72-20,250-cy*.72-60,40,11,s*.018,G1,G3);gear(c,A,60-cx*.72-20,80-cy*.72-60+10,24,8,-s*.026,G1,G3);
      const X=x=>x-cx,Y=y=>y-cy;
      // chute and its mouth
      const hx=Math.round(X(END[0])),hy=Math.round(Y(CY+36)),ch=chute(A);for(let y=hy+20;y<350;y+=64)if(y>-110)c.drawImage(ch,hx-29,y);
      c.drawImage(belt(A),X(BX),Y(BY));
      const post=(x,y)=>{A.px(c,x-6,y,13,400,K);A.px(c,x-5,y,11,400,G2);A.px(c,x-4,y,2,400,G4);for(let j=12;j<400;j+=26)A.px(c,x-1,y+j,3,3,K);};post(X(CX),Y(CY));
      c.drawImage(wheel(A,(((Math.round(s/RW/(TAU/120)-TH/(TAU/120)+1.5)%15)+15)%15)),X(CX)-102,Y(CY)-102);
      // shelves on the belt, then the pins: nine ahead, us last
      for(let i=-9;i<6;i++){const u=s+i*SP-26;if(u>-6||u<-520)continue;const p=Q(u),x=X(p[0]),y=Y(p[1]);for(let j=-20;j<=2;j++){const a=x+Math.cos(TH)*(j+13),b=y+Math.sin(TH)*(j+13);A.px(c,a-1,b-1,3,5,K);}for(let j=-19;j<=1;j++){const a=x+Math.cos(TH)*(j+13),b=y+Math.sin(TH)*(j+13);A.px(c,a,b,1,3,j<-15?B6:B4);A.px(c,a,b+2,1,1,B2);}}
      for(let i=9;i>=0;i--){const u=s+i*SP,p=fall(i);if(u>S(TL)||deck&&u>S(TL)-SP*1.1)continue;const x=X(p[0]),y=Y(p[1]);if(x<-40||x>220||y<-100||y>400)continue;const wob=i?0:Math.round(Math.sin(t*22)*.6);A.spr(c,rot(A,46,((Math.round(p[2]/TAU*64)%64)+64)%64),x,y+wob);}
      // lip of the chute in front of the pins
      if(hy>-60&&hy<360){poly(c,[[hx-46,hy-8],[hx-30,hy-8],[hx-17,hy+20],[hx-30,hy+20]],K);poly(c,[[hx-44,hy-6],[hx-32,hy-6],[hx-20,hy+19],[hx-29,hy+19]],B3);poly(c,[[hx-44,hy-6],[hx-41,hy-6],[hx-27,hy+19],[hx-29,hy+19]],B5);poly(c,[[hx+32,hy-8],[hx+48,hy-8],[hx+32,hy+20],[hx+19,hy+20]],K);poly(c,[[hx+34,hy-6],[hx+46,hy-6],[hx+31,hy+19],[hx+22,hy+19]],B2);poly(c,[[hx+34,hy-6],[hx+37,hy-6],[hx+25,hy+19],[hx+22,hy+19]],B4);}
      // nearest of all: pipes and a lamp in its cage, going by dark
      const F=1.55,fx=x=>Math.round(x-cx*F),fy=y=>Math.round(y-cy*F);for(const[x,y,w,h]of[[-240,260,22,300],[-150,-420,18,330],[330,-300,26,700]]){A.px(c,fx(x),fy(y),w,h,K);A.px(c,fx(x)+3,fy(y),2,h,B1);A.px(c,fx(x)-4,fy(y)+60,w+8,14,K);A.px(c,fx(x)-3,fy(y)+62,w+6,2,B1);}
      const lx=fx(-85),ly=fy(-95);A.px(c,lx+13,ly-300,3,300,K);poly(c,[[lx,ly+14],[lx+8,ly],[lx+22,ly],[lx+30,ly+14]],K);A.px(c,lx+4,ly+14,22,7,B6);A.px(c,lx+6,ly+21,18,4,B5);for(let j=0;j<40;j++)for(let i=-26;i<56;i++){const e=(1-j/40)*(1-Math.abs(i-15)/42);if(e>0&&A.thr(i+64,j)<e*.4)A.px(c,lx+i,ly+25+j,1,1,B4);}
    }
    if(!deck)return;
    // ---- the deck, seen from the front. dy: how far below the frame it still is
    const dy=Math.round(WY-cy),dn=A.io(A.sg(t,DOWN,LAND)),clk=t>LAND?Math.max(0,1-(t-LAND)/.12):0,up=A.ei(A.sg(t,UP,LEN-.1)),dp=A.sg(t,DOOR,DOOR+.75),dr=dp<.12?A.ei(dp/.12)*5:5+95*A.io((dp-.12)/.88),hit=t>TL?Math.exp(-(t-TL)*9)*Math.cos((t-TL)*38)*3:0,sh=clk?Math.round(clk*2)*(Math.floor(t*30)%2?1:-1):0;
    c.save();c.translate(Math.round(WX)-cx,dy);
    if(dn<1){const k=t>DOOR?bare(A,o):null;A.px(c,0,t<3.86?-32:-45,180,390,'#0a0604');if(k)c.drawImage(k,0,0);}else A.under(c,o);
    if(dr<99){const L=Math.round(-2-dr),R=Math.round(90+dr);A.px(c,0,48,180,14,K);c.drawImage(door(A,0),L,48);c.drawImage(door(A,1),R,48);A.px(c,L+92,48,1,300,dr>1?B6:K);if(dr>1)A.px(c,R-1,48,1,300,B6);
    }
    const pos=(i)=>{const[x,b]=PX[i];return[90.5+(x-90.5)*A.lerp(2.15,1,dn),A.lerp(big(b),b,dn)];},H=Math.round(A.lerp(38,17,dn)),cw=Math.max(8,Math.round(H*.42)),lift=up*165;
    const have=i=>t>=TL-(9-i)*SP/VB;
    const rows=[[0,1,2,3],[4,5,6],[7,8],[9]];
    rows.forEach((R,ri)=>{const pp=R.map(pos),y=pp[0][1]-H*.93-cw*.55+(ri===3?hit:hit*.3)-lift+sh,x0=pp[0][0]-cw,x1=pp[pp.length-1][0]+cw,bh=Math.max(3,Math.round(H*.17));
      // rods up into the casting
      for(const x of(R.length>1?[x0+cw*.9,x1-cw*.9]:[x0+cw])){const w=Math.max(3,Math.round(H*.13)),top=Math.min(y,60-A.lerp(0,120,dn)-lift);A.px(c,x-w/2-1,top,w+2,y-top,K);A.px(c,x-w/2,top,w,y-top,G3);A.px(c,x-w/2,top,1,y-top,G5);A.px(c,x+w/2-1,top,1,y-top,G2);}
      if(t<UP||up<.9){if(dn<1)R.forEach((i,j)=>{if(have(i)){const p=A.pin('plain',H),[x,b]=pp[j];c.drawImage(p,Math.round(x-p.width/2),Math.round(b+(ri===3?hit:hit*.3)-p.height+1));}});}
      A.px(c,x0-1,y-1,x1-x0+2,bh+2,K);A.px(c,x0,y,x1-x0,bh,B3);A.px(c,x0,y,x1-x0,1,B6);A.px(c,x0,y+bh-1,x1-x0,1,B1);if(bh>4)for(let x=x0+4;x<x1-3;x+=9)A.px(c,x,y+2,2,2,B5);
      R.forEach((i,j)=>c.drawImage(cup(A,cw),Math.round(pp[j][0]-cw/2-2),Math.round(y+bh-1)));});
    // the pins drop behind the casting and come out of its underside
    for(const i of[2,1,0]){const u=s+i*SP;if(u>=S(TL)||i&&u<S(TL)-SP*1.1)continue;const p=fall(i);A.spr(c,rot(A,46,((Math.round(p[2]/TAU*64)%64)+64)%64),p[0]-WX,p[1]-WY);}
    // the casting, close to us: it stays behind as the rack goes down
    const cyy=Math.round(-36-A.ei(A.sg(t,3.86,4.46))*170+hit*.5);if(cyy>-200){c.drawImage(cast(A,o.name),0,cyy);
      // steam as the cup takes the pin
      puff(c,A,90,cyy+134,(t-TL)/.5,9,40,70);puff(c,A,18,cyy+132,(t-DOWN)/.6,6,60,30);puff(c,A,162,cyy+132,(t-DOWN)/.6,6,70,30);}
    puff(c,A,90,112,(t-LAND)/.5,12,80,60);
    // two lamps that say the doors are about to go
    if(dr<60)for(const m of[0,1]){const x=m?164+dr*2:8-dr*2,g=t<DOOR+.3?.5+.5*Math.sin((t-TL)*7+m*Math.PI):.2,on=g>.45;for(let j=-26;j<=26;j++)for(let i=-26;i<=26;i++){const e=1-Math.hypot(i,j)/26;if(e>0&&A.thr(x+i+64,j+64)<e*g*.75)A.px(c,x+4+i,236+j,1,1,e>.5?R1:R0);}A.px(c,x-3,242,14,6,K);A.px(c,x-2,243,12,4,G3);A.px(c,x-2,243,12,1,G5);A.px(c,x-1,229,10,13,K);A.px(c,x,230,8,12,on?R2:R1);A.px(c,x+1,231,2,8,on?R3:R2);A.px(c,x+(on?3:5),233,2,5,on?B6:R0);}
    // one more than ten
    if(o.hint&&t>2.98&&t<3.42){const u=t<3.1?A.eo(A.sg(t,2.98,3.1)):1-A.ei(A.sg(t,3.24,3.42)),x=Math.round(188-u*13);A.px(c,x-12,140,40,5,K);A.px(c,x-11,141,40,3,B4);A.px(c,x-11,141,40,1,B6);const p=A.pin('plain',38);c.drawImage(p,x-9,103);}
    c.restore();
  }});
})();
