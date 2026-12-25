// Liberty: a tube warms up. The green hills draw themselves, we fly low over the grid behind a wire ball, under the alley's name, and look down on a rack in wire. One scan fills it in.
(()=>{
  const LEN=4.96,W=180,HH=390,T0=.3,FLY=1.1,PITCH=3.35,DOWN=4.1,SCAN=4.1,SEND=4.9,HIT=2.75,ZS=5.03,TAU=Math.PI*2,HZ=122,VPY=-73.3;
  const COL=['#0f1812','#143020','#1c4c28','#257237','#36a951','#4bd465','#6cf584','#c4ffc8','#5a1408','#b02812','#ff5a34'].map(h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;});
  const L=new Uint8Array(W*HH);let im=null,U=null,cvs=null;   // the tube's own picture, in levels of green; wiped at the start of every frame
  const set=(x,y,l)=>{x=Math.round(x);y=Math.round(y)+45;if(x>=0&&x<W&&y>=0&&y<HH)L[y*W+x]=l;};
  const dot=(x,y,l)=>{x=Math.round(x);y=Math.round(y)+45;if(x<0||x>=W||y<0||y>=HH)return;const i=y*W+x;if(L[i]<l)L[i]=l;};
  // a line of light with its glow. u: how much of it has been drawn
  const ln=(x0,y0,x1,y1,l,halo=1,u=1)=>{x1=x0+(x1-x0)*u;y1=y0+(y1-y0)*u;const dx=x1-x0,dy=y1-y0,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)));if(!(n<4000))return;let a=0,b=n;
    if(dy){const p=(-46-y0)/dy*n,q=(346-y0)/dy*n;a=Math.max(a,Math.min(p,q));b=Math.min(b,Math.max(p,q));}else if(y0<-46||y0>346)return;if(dx){const p=(-1-x0)/dx*n,q=(181-x0)/dx*n;a=Math.max(a,Math.min(p,q));b=Math.min(b,Math.max(p,q));}
    const st=Math.abs(dy)>Math.abs(dx);for(let i=Math.ceil(a);i<=b;i++){const x=n?x0+dx*i/n:x0,y=n?y0+dy*i/n:y0;dot(x,y,l);if(halo&&l>3){if(st){dot(x-1,y,l-3);dot(x+1,y,l-3);}else{dot(x,y-1,l-3);dot(x,y+1,l-3);}}}};
  const cv=(A,k,w,h,f)=>A.keep('crt'+k,()=>{const m=A.mk(w,h),q=m.getContext('2d');q.imageSmoothingEnabled=false;f(q,(x,y,w,h,c)=>A.px(q,x,y,w,h,c));return m;});
  const inTube=(x,y,g)=>{const a=12-g,b=168+g,c=-6-g,d=240+g,R=24+g;if(x<a||x>=b||y<c||y>=d)return false;const dx=Math.max(a+R-x,x-(b-R),0),dy=Math.max(c+R-y,y-(d-R),0);return dx*dx+dy*dy<=R*R;};
  const cab=A=>cv(A,'cab',180,390,(q,r)=>{q.translate(0,45);const K='#070b08',C=['#121a14','#1c2a20','#263629','#334534','#43583f','#586952','#697e62','#858676'];
      for(let y=-45;y<345;y++)for(let x=0;x<180;x++){if(inTube(x,y,0))continue;let c;
        if(inTube(x,y,1))c=K;else if(inTube(x,y,7)){const t=y<20?.08:y>215?.62:x<90?.2:.42;c=A.ramp([K,C[0],C[1],C[2],C[3]],t+(inTube(x,y,4)?-.1:.12),x,y);}else if(inTube(x,y,8))c=K;else if(inTube(x,y,10))c=y<100&&x<100?C[7]:x>120||y>200?C[2]:C[5];else c=A.ramp([C[1],C[2],C[3],C[4]],.78-Math.abs(x-60)/300-(y+45)/900,x,y);r(x,y,1,1,c);}
      r(0,-45,180,20,C[1]);for(let x=8;x<172;x+=9){r(x,-40,6,10,K);r(x,-30,6,1,C[5]);}r(0,-25,180,2,K);r(0,-23,180,1,C[6]);
      // under the tube: a shelf of knobs, lamps and a speaker
      r(0,255,180,2,K);r(0,257,180,1,C[7]);r(0,258,180,87,C[2]);for(let y=258;y<345;y++)for(let x=0;x<180;x++)if(A.thr(x,y)<.75-(y-258)/50)r(x,y,1,1,C[3]);
      r(8,264,72,30,K);r(9,265,70,28,C[0]);for(let i=0;i<8;i++){r(12+i*8,267,5,24,K);r(17+i*8,267,1,24,C[5]);}
      for(const x of[104,130]){A.disc(q,x+1,281,12,K);A.disc(q,x,279,11,K);A.disc(q,x,279,10,'#7a4a20');A.disc(q,x,278,9,'#ae6e37');A.disc(q,x-1,277,7,'#dea252');A.disc(q,x-2,275,4,'#fbdd76');if(x>110)r(x-1,268,2,7,K);}
      for(let i=0;i<3;i++){r(150,266+i*10,22,8,K);r(151,267+i*10,20,6,C[3]);r(151,267+i*10,20,1,C[7]);r(151,272+i*10,20,1,C[1]);}
      for(const[x,y]of[[4,-18],[174,-18],[4,248],[174,248]]){r(x-1,y-1,4,4,K);r(x,y,2,2,C[7]);r(x+1,y+1,1,1,K);}
      r(0,300,180,1,K);r(0,301,180,1,C[5]);r(0,302,180,43,C[1]);for(let y=308;y<340;y+=6){r(14,y,152,3,K);r(14,y+3,152,1,C[4]);}});
  // two ranges of hills: peaks as [x,height], round a world 360 wide
  const RG=[[[0,20],[22,38],[40,16],[66,46],[92,18],[120,30],[146,12],[176,42],[204,20],[232,34],[262,14],[290,48],[318,22],[340,32],[360,20]],[[0,10],[30,58],[62,12],[88,26],[110,8],[150,14],[178,70],[212,16],[236,30],[262,10],[300,52],[332,18],[360,10]]];
  const hills=(h,off,k,l,u,grow)=>{const P=RG[k],X=x=>x-off;for(let w=-1;w<2;w++)for(let i=0;i+1<P.length;i++){const x0=X(P[i][0]+w*360),x1=X(P[i+1][0]+w*360);if(x1<0||x0>W)continue;const y0=h-P[i][1]*grow,y1=h-P[i+1][1]*grow;
      for(let x=Math.max(0,Math.ceil(x0));x<Math.min(W,x1);x++){const y=y0+(y1-y0)*(x-x0)/(x1-x0);for(let j=Math.round(y);j<h;j++)set(x,j,0);}
      if(x0/W>u*1.15)continue;ln(x0,y0,x1,y1,l,1);const up=P[i][1]>P[i+1][1],[px,py,qx]=up?[x0,y0,x1]:[x1,y1,x0],hh=h-py;if(hh>14){for(const f of[.3,.62]){const ex=px+(qx-px)*f;ln(px,py,ex,h,l-2,0);}ln(px+(qx-px)*.34,py+hh*.36,px+(qx-px)*.1,py+hh*.62,l-2,0);if(up)ln(px,py,px+2,h,l-1,0);}}};
  const ball=(x,y,r,roll,yaw,u,l=6)=>{for(let j=-Math.ceil(r);j<=r;j++){const w=Math.sqrt(Math.max(0,r*r-j*j));for(let i=-Math.floor(w);i<=w;i++)set(x+i,y+j,0);}
      const cr=Math.cos(roll),sr=Math.sin(roll),cw=Math.cos(yaw),sw=Math.sin(yaw),pt=(a,b)=>{let X=Math.cos(b)*Math.cos(a),Y=Math.cos(b)*Math.sin(a),Z=Math.sin(b);const p=X*cr-Y*sr,q=X*sr+Y*cr;return[Z*cw+p*sw,q,p*cw-Z*sw];};   // it rolls round the axle across the way
      const cir=(f,n)=>{let p=f(0);for(let i=1;i<=n;i++){const q=f(i/n),z=(p[2]+q[2])/2;if(z>-.08)ln(x+p[0]*r,y+p[1]*r,x+q[0]*r,y+q[1]*r,z>.55?l:z>.2?l-1:l-2,0);p=q;}};
      const N=r>14?10:6;for(let k=0;k<N;k++)if(k/N<u)cir(v=>pt(k/N*TAU,(v-.5)*Math.PI),12);for(const b of r>14?[-1,-.55,0,.55,1]:[-.6,0,.6])if((b+1)/2<=u)cir(v=>pt(v*TAU,b),24);
      if(u>=1)for(let i=0;i<80;i++){const a=i/80*TAU;dot(x+Math.cos(a)*r,y+Math.sin(a)*r,l);}};
  const pyr=(x,y,s,l)=>{const T=[x,y-s*1.5],a=[x-s,y],b=[x+s*.35,y+s*.28],d=[x+s,y-s*.1];ln(...T,...a,l,1);ln(...T,...b,l,1);ln(...T,...d,l,1);ln(...a,...b,l,0);ln(...b,...d,l,0);ln(T[0]-s*.5,y-s*.75,T[0]+s*.175,y-s*.61,l-2,0);ln(T[0]+s*.175,y-s*.61,T[0]+s*.5,y-s*.8,l-2,0);};
  // the name in wire: only its edges, with a little depth behind
  const mask=(A,s,z)=>A.keep('crtm'+s+z,()=>{const k=A.word(s,z,'#ffffff'),g=k.getContext('2d').getImageData(0,0,k.width,k.height).data,m=new Uint8Array(k.width*k.height);for(let i=0;i<m.length;i++)m[i]=g[i*4+3]?1:0;return{w:k.width,h:k.height,m};});
  const word=(A,s,z,x,y,l,d,u)=>{const M=mask(A,s,z),w=M.w,h=M.h,m=M.m,X=Math.round(x-w/2),Y=Math.round(y-z),e=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&m[j*w+i],far=w*u;
      for(let k=d;k>=0;k--)for(let j=0;j<h;j++){const yy=Y+j+k;if(yy<-45||yy>344)continue;for(let i=0;i<Math.min(w,far);i++)if(m[j*w+i]){const ed=!e(i-1,j)||!e(i+1,j)||!e(i,j-1)||!e(i,j+1);set(X+i+k,yy,k?(ed?(k===d?3:1):1):ed?l:2);}}};
  const PR=[1.2,2.2,2.2,2.2,1.4,1.4,1.4,2.2,3.2,3.6,4.2,4.2,4.2,4.2,3.4,3.2,2.4];
  // how far we have flown: easy, then a rush under the sign, then to a stop over the lane
  const ez=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return(b-a)*(u*u*u-u*u*u*u/2)+Math.max(0,t-b);},fly=t=>1.5*ez(t,FLY,1.6)+4.6*ez(t,2.9,PITCH)-6.1*ez(t,PITCH,DOWN);
  // the pyramid that gets knocked over: turned about the way we go (a) and then toppled (b)
  const tumble=(x,y,s,a,b,l)=>{const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),V=[[0,-.95,0],[-1,.55,-.8],[1,.55,-.8],[1,.55,.8],[-1,.55,.8]].map(([X,Y,Z])=>{const p=X*ca-Y*sa,q=X*sa+Y*ca,Q=q*cb-Z*sb,Zz=q*sb+Z*cb;return[x+p*s,y+Q*s+Zz*s*.3];});for(const[i,j]of[[1,2],[2,3],[3,4],[4,1]])ln(...V[i],...V[j],l,0);for(let i=1;i<5;i++)ln(...V[0],...V[i],l,1);};
  const wpin=(A,x,y,H,l)=>{const n=Math.max(4,Math.round(H));let pa=0,pb=0;for(let i=0;i<n;i++){const e=PR[Math.min(16,Math.floor(i/n*17))]*H/17,a=Math.round(x-e),b=Math.round(x+e),Y=Math.round(y)-n+1+i;for(let k=a;k<=b;k++)set(k,Y,0);if(!i||i===n-1)for(let k=a;k<=b;k++)set(k,Y,l);else{for(let k=Math.min(a,pa);k<=Math.max(a,pa);k++)set(k,Y,l);for(let k=Math.min(b,pb);k<=Math.max(b,pb);k++)set(k,Y,l);if(n>12&&(i===Math.round(n*.29)||i===Math.round(n*.41)))for(let k=a+1;k<b;k++)set(k,Y,l-1);}pa=a;pb=b;}};
  const PX=[[54.5,73],[78.5,73],[102.5,73],[126.5,73],[64.5,83],[90.5,83],[116.5,83],[76.5,94],[104.5,94],[90.5,108]];
  const data=new WeakMap(),real=(A,o)=>{let d=data.get(o.lane);if(d)return d;const k=A.mk(180,300);k.getContext('2d').drawImage(o.lane,0,0,180,300);d=new Uint32Array(k.getContext('2d').getImageData(0,0,180,300).data.buffer);data.set(o.lane,d);return d;};
  ARR.add('crt',{len:LEN,brief:2.55,stillAt:2.5,marks:{knob:.12,dot:T0,line:.44,opens:.56,hillsDraw:.75,ballDraw:1.0,fly:FLY,nameDraws:1.5,pyramidHit:HIT,underName:3.47,lookDown:PITCH,rackInWire:3.65,ballSettles:DOWN,scan:SCAN,land:SEND},cues:[],draw(c,t,o,A){
    if(!cvs){cvs=A.mk(W,HH);im=cvs.getContext('2d').createImageData(W,HH);U=new Uint32Array(im.data.buffer);}
    L.fill(0);
    const p=A.io(A.sg(t,PITCH,DOWN)),h=A.lerp(HZ,VPY,p),fade=1-A.sg(t,3.78,4.06),lift=A.io(A.sg(t,1.3,2)),
      F=fly(t),
      sway=Math.sin((t-FLY)*2.6)*13*A.sg(t,FLY,1.7)*(1-A.io(A.sg(t,2.6,3.5))),vx=90+sway,gd=A.sg(t,.72,1.25);
    if(t>T0){
      // stars, then two ranges of hills
      for(let i=0;i<34;i++){const y=h-60-A.hash(i,2)*120,b=Math.floor(t*3+A.hash(i,3)*9)%7;if(A.hash(i,4)<gd)dot((A.hash(i,1)*200-sway*.2+200)%200,y,b?3:5);}
      const hg=A.back(A.sg(t,.72,1.2),1.1);
      hills(h,90+sway*.5,0,3,gd,1*hg+.15*A.sg(t,FLY,PITCH));hills(h,89+sway*1.1,1,6,gd,1*hg+.25*A.sg(t,FLY,PITCH));
      // the ground
      for(let y=Math.max(-45,Math.round(h));y<345;y++)L.fill(0,(y+45)*W,(y+46)*W);
      const S=.157,uu=A.eo(A.sg(t,.78,1.3));for(let n=-26;n<=26;n++){const a=Math.abs(n),near=a===2;if(p>.5&&a>2&&fade<=0)continue;const l=near?6:a<2?5:a>13?2:a>8?3:4;ln(vx+n*S*8,h+8,90+sway*.25+n*S*(345-h),345,p>.55&&a>2?Math.round(l*fade):l,near||a%2===0?1:0,uu);}
      if(p<1||true){const f=F%1,red=o.hint&&t>2.34&&t<2.5;for(let n=1;n<15;n++){const g=300/(n+.25-f)*1.02,y=h+g;if(y>346||n/14>A.sg(t,.85,1.35)*1.05)continue;const l=g>70?5:g>36?4:3,rl=red&&n+Math.floor(F)===4;const x0=p>.6?90-.314*g:0,x1=p>.6?90+.314*g:179;ln(x0,y,x1,y,l,g>50?1:0);
          if(rl)for(let x=0;x<W;x++)set(x,y,9);}}
      ln(0,h,179,h,6,1,A.sg(t,.7,.9));ln(0,h+2,179,h+2,4,0,A.sg(t,.7,.9));ln(0,h+5,179,h+5,3,0,A.sg(t,.7,.9));
      // things that go by on either side
      for(let i=0;i<9;i++){const z=((i*1.5-F*1.02)%13.5+13.5)%13.5+.55,g=300/z*.62,X=(i%2?1:-1)*(.62+A.hash(i,7)*.75);if(g<14||t<1.15||p>.35)continue;pyr(vx+X*g,h+g,g*(.16+A.hash(i,8)*.09),g>80?6:g>34?5:3);}
      // the rack, small and far, then under us
      const m=t<2?0:Math.pow(A.sg(t,2,DOWN),2.6);
      if(m>.02){for(const[x,b]of PX){const g=(b-VPY)*A.lerp(.12,1,m);wpin(A,vx-sway*(1-.0)*g/400+(x-90)*A.lerp(.12,1,m),h+g,Math.max(4,17*A.lerp(.16,1,m)),6);}}
      // the wall over it
      if(p>.72){const y=A.lerp(-70,0,A.eo(A.sg(p,.72,1)));for(let j=-120;j<52;j++)for(let x=0;x<W;x++)set(x,y+j,0);for(let j=52;j<68;j++)for(let x=0;x<W;x++)if(y+j<56)set(x,y+j,0);for(const[a,b]of[[0,5],[10,4],[15,6]]){ln(a+4,y+a/3+1,179-a-4,y+a/3+1,b,0);ln(a+4,y+50-a/3,179-a-4,y+50-a/3,b,0);ln(a,y+5+a/3,a,y+46-a/3,b,0);ln(179-a,y+5+a/3,179-a,y+46-a/3,b,0);ln(a,y+5+a/3,a+4,y+a/3+1,b,0);ln(179-a,y+5+a/3,175-a,y+a/3+1,b,0);ln(a,y+46-a/3,a+4,y+50-a/3,b,0);ln(179-a,y+46-a/3,175-a,y+50-a/3,b,0);}
        ln(18,y+28,161,y+28,5,1);for(let n=-6;n<=6;n++)ln(90+n*4,y+30,90+n*11.5,y+44,4,0);let q=[18,28];for(const k of[[36,18],[52,26],[66,20],[76,26],[90,9],[104,26],[116,18],[128,14],[144,25],[161,20]]){ln(q[0],y+q[1],k[0],y+k[1],5,0);q=k;}}
      if(p>.86)for(const[x,y]of[[35,186],[63,178],[90,170],[117,178],[145,186]]){const Y=y+(VPY-h)*-1,u=1;ln(x,Y-9,x-4,Y+1,4,0,u);ln(x,Y-9,x+4,Y+1,4,0,u);ln(x-4,Y+1,x+4,Y+1,4,0,u);}
      // the name, a gate across the way
      const zz=(ZS-F)/1.02,g=300/Math.max(.05,zz);
      if(t>1.45&&zz>.2){const P=o.name.split(' '),z=P.pop(),l1=P.join(' '),s=Math.round(g/3.2);{const y=h-g*.62,nu=A.io(A.sg(t,1.5,1.95)),nv=A.sg(t,1.75,2.15),X=vx-sway*.4,hw=s<110?mask(A,l1,s).w/2*1.06:s*1.98,d=Math.max(1,Math.round(s/10)),y0=y-s*.92,y1=y+s*1.62;
          // the board: solid, so nothing behind runs through the letters
          const xa=Math.max(0,Math.ceil(X-hw)),xb=Math.min(W,X-hw+2*hw*nu),ya=Math.max(-45,Math.round(y0)),yb=Math.min(344,Math.round(y1));if(xb>xa)for(let Y=ya;Y<=yb;Y++)L.fill(0,(Y+45)*W+xa,(Y+45)*W+Math.floor(xb));
          for(const q of[-1,1]){const x=X+q*hw;ln(x+d,y1+d,x+d,h+g*.98,3,0,nu);ln(x,y0,x,h+g*.98,5,1,nu);}ln(X-hw,y0,X+hw,y0,5,1,nu);ln(X-hw,y1,X+hw,y1,5,1,nu);ln(X-hw+d,y1+d,X+hw+d,y1+d,3,0,nu);
          if(s>=110)for(const f of[-.8,-.4,0,.4,.8])ln(X+hw*f,y0,X+hw*f,y1,4,0);
          if(s<110){word(A,l1,s,X,y-s*.18,7,d,nu);word(A,z,s,X,y+s*.92,7,d,nv);}}}
      // one of the pyramids is standing in the way
      {const e=t-HIT,k=e>0?1-Math.exp(-e*4.2):0,z=2.3+(fly(HIT)-F)/1.02+k*1.15,G=300/z,X=-.22-k*.42,s=G*.13;if(z>.7&&t>1.2&&p<.4){const hop=e<=0?0:e<.34?Math.sin(e/.34*Math.PI)*.2:e<.54?Math.sin((e-.34)/.2*Math.PI)*.06:0,a=e<=0?0:-(1-Math.pow(1-Math.min(1,e/.54),1.6))*(Math.PI*2/3+Math.PI*2);const x=vx+X*G,y=h+G;for(let i=-Math.round(s);i<=s;i++)set(x+i,y,1);tumble(x,y-s*.55-hop*G,s,a,e>0?Math.sin(Math.min(1,e/.54)*Math.PI)*.7:0,6);}}
      // the ball we follow. It ends where the ball you will throw is waiting
      const bu=A.sg(t,.95,1.35),q=A.io(A.sg(t,3.3,DOWN)),roll=F*3.4,bx=A.lerp(90+Math.sin((t-FLY-.12)*2.6)*30*A.sg(t,FLY,1.7)*(1-A.io(A.sg(t,2.6,3.4))),90,q),kn=t>HIT&&t<HIT+.4?Math.sin((t-HIT)/.4*Math.PI):0,by=A.lerp(236-Math.abs(Math.sin(t*5.2))*2*(1-q)-kn*5,278,q),r=A.lerp(27,10,q);
      if(bu>0){for(let j=-3;j<=3;j++)for(let i=-Math.round(r*1.1);i<=r*1.1;i++)if((i*i)/(r*r*1.2)+j*j/9<1)set(bx+i,by+r+j,j===3||Math.abs(i)>r?1:0);ball(bx,by,r,roll,-Math.cos((t-FLY)*2.6)*.35*(1-q),bu,7);}
    }
    // the tube: a dot, a line, then the picture opens
    const open=t<T0?0:t<.44?1:t<.56?2:3,oh=A.eo(A.sg(t,.56,.76))*400,lw=A.eo(A.sg(t,.4,.54))*92,sy=t>SCAN?A.lerp(-48,436,Math.pow(A.sg(t,SCAN,SEND),1.3)):-999,bar=((t*150)%440)-50,D=sy>-60&&o.lane?real(A,o):null,edge=0xff04060a;
    for(let y=-45;y<345;y++){const row=(y+45)*W,dy=Math.abs(y-118);
      if(D&&y<sy){const e=(sy-y)/70;for(let x=0;x<W;x++){let v=y<0||y>=300?0xff04060a:D[y*W+x];if(e<1){const r=v&255,g=v>>8&255,b=v>>16&255,lu=(r*3+g*5+b*2)/2550;if(A.thr(x,y+64)>e*1.3)v=COL[Math.min(7,Math.floor(lu*9)+(e<.12?2:0))];}U[row+x]=v;}if(sy-y<3)for(let x=0;x<W;x++)U[row+x]=COL[sy-y<1.5?7:6];continue;}
      const lit=Math.abs(y-bar)<16&&(y&1),k=(y&1);for(let x=0;x<W;x++){let v=L[row+x];if(open<3||dy>oh)v=open<2||open===2&&0?0:0;if(!v)U[row+x]=k?COL[0]:0xff0e140c;else{if(lit&&v<7)v++;U[row+x]=COL[v];}}
      if(open===1){const R=t<.34?2:3;if(dy<=R)for(let x=90-R;x<=90+R;x++)if(Math.hypot(x-90,dy)<=R)U[row+x]=COL[Math.hypot(x-90,dy)<R-1?7:5];}
      if(open===2||open===3&&Math.abs(dy-oh)<2)if(open===3||dy<3)for(let x=Math.max(0,Math.ceil(90-lw));x<Math.min(W,90+lw);x++)U[row+x]=COL[open===3||dy<1.5?7:4];}
    const k=cvs.getContext('2d');k.putImageData(im,0,0);c.drawImage(cvs,0,-45);
    // the set it is in, until we are through the glass
    const z=1+.62*A.io(A.sg(t,.95,1.75));if(z<1.6){c.save();c.translate(90,118);c.scale(z,z);c.translate(-90,-118);c.drawImage(cab(A),0,-45);
      const on=t>.12,gl=A.sg(t,.56,.9);for(const[x,y]of[[158,248]]){A.px(c,x-3,y-3,8,8,'#070b08');A.px(c,x-2,y-2,6,6,on?'#dea252':'#5a3a1c');A.px(c,x-1,y-1,3,3,on?'#fff0a0':'#7a4a20');if(on)for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const e=1-Math.hypot(i,j)/9;if(e>0&&e<.6&&A.thr(i+64,j+64)<e*.7)A.px(c,x+i,y+j,1,1,'#ae6e37');}}
      {const a=-2.3+1.9*A.back(A.sg(t,.02,.26),1.4),sx=Math.sin(a),sy=-Math.cos(a);for(let j=4;j<11;j++)A.px(c,103+sx*j,278+sy*j,2,2,'#070b08');}   // somebody turns it on
      // the picture's light on the rim, and the room in the glass before it warms
      if(gl>0){const lim=Math.round(gl*4);for(let y=-12;y<248;y++)for(let x=5;x<176;x++){if(x>13&&x<166&&y>16&&y<218){x=165;continue;}if(!inTube(x,y,0)&&inTube(x,y,7)&&inTube(x,y,1+lim)&&A.thr(x,y)<(y>200?.75:.45))A.px(c,x,y,1,1,inTube(x,y,3)?'#36a951':'#257237');}}
      if(t<.9){const e=1-A.sg(t,.56,.9);for(let j=0;j<74;j++)for(const[a,w]of[[30,16],[52,5]]){const x=a+44-j*.5+t*34;for(let i=0;i<w;i++)if(inTube(x+i-6,10+j,0)&&A.thr(Math.round(x+i),j)<.4*e)A.px(c,x+i-6,10+j,1,1,'#334534');}}
      c.restore();}
  }});
})();
