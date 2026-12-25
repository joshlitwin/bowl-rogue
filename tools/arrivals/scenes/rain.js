// Queen Street: inside the train on the elevated line. The city goes by in smears, it brakes, the platform slides in and settles, the doors open and we get off.
(()=>{
  const K='#010108',N0='#031030',N1='#0a2152',N2='#10336c',N3='#1c689c',N4='#4f9bc2',N5='#7cc4dd',V0='#1a0630',V1='#3a0848',V2='#6a0460',V3='#a00c78',PK='#f738a6',PL='#ffa0d8',CY='#03e9f0',CL='#b0fcff',YE='#f3db5e',YD='#b08a2c',CR='#fff4c0';
  const STOP=2.75,OPEN=2.95,GO=4.05,LEN=5.3,KD=150,D=t=>t<STOP?KD*(STOP-t)*(STOP-t):0,V=t=>t<STOP?2*KD*(STOP-t):0;
  const WA=.8,WB=1.25,wx0=16-D(WA),wx1=164-D(WB);   // the dark wall between two signs, in the platform's own measure
  const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const k of p){a=Math.min(a,k[1]);b=Math.max(b,k[1]);}for(let y=Math.ceil(a-.5);y<=b-.5;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=y+.5)!==(n[1]<=y+.5))X.push(m[0]+(y+.5-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((u,v)=>u-v);for(let i=0;i+1<X.length;i+=2){const x=Math.round(X[i]),w=Math.round(X[i+1])-x;if(w>0)q.fillRect(x,y,w,1);}}};
  const cv=(A,k,w,h,f)=>A.keep('rain'+k,()=>{const m=A.mk(w,h),q=m.getContext('2d');q.imageSmoothingEnabled=false;f(q,(x,y,w,h,c)=>A.px(q,x,y,w,h,c));return m;});
  const box=(r,x,y,w,h,f,hi,lo)=>{r(x-1,y-1,w+2,h+2,K);r(x,y,w,h,f);if(hi){r(x,y,w,1,hi);r(x,y,1,h,hi);}if(lo){r(x,y+h-1,w,1,lo);r(x+w-1,y,1,h,lo);}};
  // ---- outside: three depths of city
  const sky=A=>A.paint('rainsky',180,250,(x,y)=>A.ramp([N0,V0,V1,V2,V2,V3],y/235,x,y));
  const far=A=>cv(A,'far',240,200,(q,r)=>{let x=0,i=0;while(x<240){const w=12+Math.floor(A.hash(i,1)*16),h=50+Math.floor(A.hash(i,2)*70),X=x;r(X,200-h,w,h,V0);r(X,200-h,w,1,V2);if(A.hash(i,3)>.6){r(X+(w>>1),200-h-14,1,14,V0);r(X+(w>>1),200-h-15,1,1,PK);}for(let b=204-h;b<196;b+=4)for(let a=X+2;a<X+w-2;a+=3)if(A.hash(a,b)>.72)r(a,b,1,2,A.hash(b,a)>.7?YD:'#5a2a78');x+=w;i++;}});
  const mid=A=>cv(A,'mid',360,250,(q,r)=>{let x=0,i=0;while(x<360){const w=Math.min(360-x,36+Math.floor(A.hash(i,11)*22)),h=120+Math.floor(A.hash(i,12)*95),y=250-h;r(x,y,w,h,K);r(x+1,y+1,w-2,h,N1);r(x+1,y+1,2,h,N3);r(x+3,y+1,w-5,1,N3);r(x+w-5,y+1,4,h,N0);r(x+6,y-6,10,6,K);r(x+7,y-5,8,5,N1);r(x+w-14,y-12,1,12,K);
      for(let b=y+7;b<246;b+=9)for(let a=x+6;a<x+w-9;a+=8){const v=A.hash(a,b);r(a,b,5,5,N0);if(v>.68){r(a,b,5,5,v>.9?CR:YE);r(a,b+3,5,2,YD);if(v>.8)r(a+2,b,1,5,K);}else if(v>.5){r(a,b,5,5,N2);r(a,b,5,1,N4);}else r(a,b,5,1,N2);}x+=w;i++;}});
  // neon that has gone by before we can read it
  const SG=[[-1190,60,34,96,CY,CL],[-1085,96,104,26,PK,PL],[-985,48,22,120,PK,PL],[-880,120,84,34,YE,CR],[-800,52,30,84,CY,CL],[-742,92,92,24,PK,PL]];
  // the platform wall we slide along, and the doorway of the alley in it. The doorway is x 34..146 on the screen once we have stopped
  const FX=-wx1,PT=70,plat=A=>cv(A,'plat',FX+230,440,(q,r)=>{q.translate(0,PT);const W=FX+230;r(0,-PT,W,440,N0);r(0,-PT,W,PT,'#040a22');for(let x=8;x<W;x+=40){r(x,-PT,6,PT,K);r(x+1,-PT,2,PT,N1);}for(const y of[-52,-22]){r(0,y,W,8,K);r(0,y+1,W,5,N1);r(0,y+1,W,1,N3);for(let x=4;x<W;x+=10)r(x,y+3,1,1,N4);}
      for(let y=0;y<206;y+=8)for(let x=-(y/8%2)*8;x<W;x+=16){const v=A.hash(x,y);r(x+1,y+1,14,6,v>.8?N2:v>.35?N1:'#07193f');r(x+1,y+1,14,1,v>.8?N3:N2);}
      r(0,0,W,16,K);r(0,14,W,2,N3);for(let x=6;x<W;x+=40){r(x,3,26,5,N1);r(x,3,26,1,N4);r(x+3,8,20,2,CL);}
      const pillar=x=>{r(x-1,14,14,192,K);r(x,14,12,192,N1);r(x+1,14,2,192,N4);r(x+3,14,3,192,N2);r(x+9,14,3,192,N0);for(let y=24;y<200;y+=22){r(x,y,12,2,K);r(x+2,y+3,1,1,N5);}};
      // a drinks machine, a bench with somebody's umbrella, a poster with a pin on it
      const a=FX-150;box(r,a,104,38,100,N2,N4,N1);r(a+4,109,30,52,K);r(a+5,110,28,50,CY);r(a+5,110,28,2,CL);for(let j=0;j<3;j++){r(a+5,125+j*15,28,2,N2);for(let i=0;i<4;i++){const k=[PK,YE,'#e8f0ff',V3][(i+j*3)%4];r(a+7+i*7,116+j*15,4,9,k);r(a+7+i*7,116+j*15,1,9,CR);r(a+8+i*7,114+j*15,2,2,N0);}}r(a+4,166,30,6,N0);r(a+6,168,16,1,CY);r(a+4,180,30,14,K);r(a+6,182,26,10,N0);r(a+28,170,4,5,YE);
      for(let y=0;y<44;y++)for(let x=-14;x<52;x++)if(A.thr(x+64,y)<(1-y/44)*(1-Math.abs(x-19)/36)*.55)r(a+x,206+y,1,1,CY);
      const b=FX-84;box(r,b,64,40,58,V1,V3,V0);r(b+3,67,34,52,V2);for(let y=0;y<52;y++)for(let x=0;x<34;x++)if(A.thr(x,y)<(y/52)*.9)r(b+3+x,67+y,1,1,PK);const pn=A.pin('plain',42);q.drawImage(pn,b+20-(pn.width>>1),71);
      box(r,b-4,176,56,6,N3,N5,N2);r(b,183,3,22,K);r(b+46,183,3,22,K);box(r,b-4,162,56,4,N2,N4,N1);poly(q,[[b+42,164],[b+46,164],[b+44,204]],V3);r(b+43,158,2,8,K);
      pillar(FX-24);pillar(FX+192);
      // the doorway: a deep frame, cyan tubes, brick beside it
      r(FX+20,14,140,192,K);r(FX+21,15,138,191,N1);r(FX+21,15,2,191,N3);r(FX+27,14,126,192,K);r(FX+28,15,2,191,CY);r(FX+150,15,2,191,CY);r(FX+29,15,1,191,CL);r(FX+151,15,1,191,CL);r(FX+31,14,3,192,V1);r(FX+146,14,3,192,V1);
      // wet floor
      r(0,206,W,170,'#050d2a');for(let y=206,n=4;y<370;y+=n,n+=1.4)r(0,y,W,1,N1);for(let y=206;y<250;y++)for(let x=16;x<164;x++){const e=1-Math.abs(x-90)/78,k=(1-(y-206)/50)*e;if(A.thr(x,y)<k*.7)r(FX+x,y,1,1,(x+y*3)%7<3?PK:V3);}
      r(0,206,W,1,N4);});
  const sign=(A,nm)=>{const p=nm.split(' '),z=p.pop(),l1=p.join(' ');return cv(A,'sign'+nm,150,74,(q,r)=>{const tube=(x,y,w,h,c,l)=>{r(x+2,y,w-4,2,c);r(x+2,y+h-2,w-4,2,c);r(x,y+2,2,h-4,c);r(x+w-2,y+2,2,h-4,c);r(x+1,y+1,1,1,c);r(x+w-2,y+1,1,1,c);r(x+1,y+h-2,1,1,c);r(x+w-2,y+h-2,1,1,c);r(x+4,y,w-8,1,l);r(x,y+4,1,h-8,l);};
      for(const x of[22,126]){r(x-1,0,4,18,K);r(x,0,1,18,N4);}r(5,13,140,53,K);r(7,15,136,49,N0);r(7,15,136,1,N3);r(7,63,136,1,N1);for(let y=16;y<63;y++)for(let x=8;x<142;x++){const e=1-Math.hypot((x-75)/74,(y-42)/32);if(e>0&&A.thr(x,y)<e*1.1)r(x,y,1,1,V1);}
      tube(10,18,130,43,CY,CL);
      let s=20;while(s>10&&A.word(l1,s,PK).width>122)s--;for(const[w,y]of[[l1,31],[z,49]]){A.name(q,w,75,y,s,V3,K);A.name(q,w,75,y-1,s,PK,null);const hi=A.word(w,s,PL),g=hi.getContext('2d').getImageData(0,0,hi.width,hi.height).data,W=hi.width;for(let j=1;j<hi.height;j++)for(let i=0;i<W;i++)if(g[(j*W+i)*4+3]&&!g[((j-1)*W+i)*4+3])r(Math.round(75-W/2)+i,Math.round(y-1-s)+j,1,1,PL);}});};
  // ---- inside
  const HX=24,HY=40,HW=132,HH=222;
  const inside=A=>cv(A,'in',180,390,(q,r)=>{q.translate(0,45);r(0,-45,180,390,N0);
      for(let y=-45;y<40;y++)for(let x=0;x<180;x++)r(x,y,1,1,A.ramp([N0,N0,N1,N2,N3],1-Math.abs(y-8)/46-Math.abs(x-90)/330,x,y));
      r(0,-20,180,1,K);r(0,-19,180,1,N2);
      r(20,3,140,9,K);r(22,4,136,6,CR);r(22,8,136,2,YE);r(20,3,4,8,N3);r(156,3,4,8,N3);for(let x=48;x<150;x+=26)r(x,4,1,6,YD);
      // side walls: panels, a lit edge by the door, rivets
      for(const s of[0,1]){const m=(x,w)=>s?180-x-w:x;r(m(0,24),20,24,242,N1);r(m(0,24),20,24,1,N3);r(m(3,16),60,16,128,K);r(m(4,14),61,14,126,'#06143a');r(m(4,14),61,14,1,N2);for(let y=61;y<187;y++)for(let x=0;x<14;x++)if(((x+y)%26)<3)r(m(4,14)+x,y,1,1,N1);
        r(m(2,18),196,18,1,K);r(m(2,18),197,18,1,N3);for(const y of[204,212,220])r(m(4,14),y,14,2,N0);for(const y of[52,192,254]){r(m(4,1),y,1,1,N5);r(m(18,1),y,1,1,N5);}r(m(20,4),34,4,228,N0);r(m(21,1),34,1,228,N3);}
      // the line's map: a lamp for each stop
      r(28,17,124,16,K);r(29,18,122,14,N2);r(29,18,122,1,N4);r(32,21,116,8,'#040a22');r(38,25,104,1,N3);
      r(HX-3,HY-4,HW+6,HH+8,K);r(HX-2,HY-3,HW+4,2,N4);r(HX-2,HY-3,1,HH+4,N3);r(HX+HW+1,HY-3,1,HH+4,N3);
      // floor: ribbed rubber running to the door, a worn yellow edge
      for(let y=262;y<345;y++){const k=(y-137)/125;for(let x=0;x<180;x++){const u=(x-90)/k,m=((u%11)+11)%11;r(x,y,1,1,m<1.6?K:m<2.8?N2:y<290?N1:N0);}}
      for(let x=0;x<180;x+=1){r(x,262,1,7,((x+3)%14)<10?YE:K);r(x,268,1,1,YD);}r(0,261,180,1,K);r(0,269,180,2,K);
      q.clearRect(HX,HY,HW,HH);});
  const door=(A,s)=>cv(A,'door'+s,66,222,(q,r)=>{r(0,0,66,222,K);r(1,1,64,220,N2);r(1,1,64,2,N4);r(s?64:1,1,1,220,N4);r(s?1:63,1,2,220,s?N5:N0);for(let y=3;y<220;y++)for(let x=3;x<63;x++){const u=(s?x:66-x)/66;if(A.thr(x,y)<.2+u*.3-y/900)r(x,y,1,1,N3);}
      r(6,10,53,138,K);r(7,11,51,136,N1);r(7,146,51,1,N4);r(9,13,47,132,K);
      r(6,156,53,1,N4);r(6,157,53,46,N1);r(6,202,53,1,K);for(let y=162;y<200;y+=6)r(9,y,47,2,K),r(9,y+2,47,1,N3);r(2,206,62,14,N3);r(2,206,62,1,N5);for(let x=4;x<62;x+=6)r(x,210+(x%4),2,1,N2);
      const h=s?4:58;r(h,96,4,26,K);r(h+1,97,2,24,YE);r(h+1,97,1,24,CR);r(1,1,64,1,K);
      q.clearRect(10,14,45,130);for(const[x,y]of[[10,14],[54,14],[10,143],[54,143]])r(x,y,1,1,K);for(const[x,y,w,h]of[[10,14,3,1],[10,15,1,2],[52,14,3,1],[54,15,1,2],[10,143,3,1],[52,143,3,1]])r(x,y,w,h,K);});
  // somebody going home: a coat, a hat, a wet umbrella. Always from behind
  const man=A=>cv(A,'man',92,230,(q,r)=>{const B='#02071c',body=(o,c)=>{poly(q,[[34-o,52-o],[46,46-o],[62,46-o],[76+o,54],[84+o,78],[88+o,140],[86+o,230],[20-o,230],[22-o,140],[26-o,78]],c);poly(q,[[44-o,30],[64+o,30],[63+o,48],[46-o,48]],c);A.disc(q,54,32,12+o,c);poly(q,[[30-o,25-o],[36,23-o],[72,23-o],[79+o,25-o],[80+o,28+o],[70,30+o],[38,30+o],[29-o,28+o]],c);poly(q,[[41-o,24],[43-o,10-o],[48,6-o],[53,8-o],[59,6-o],[65+o,9-o],[68+o,24]],c);};
      body(1,K);body(0,B);poly(q,[[44,11],[48,8],[53,10],[59,8],[63,11],[66,20],[43,20]],N0);r(42,19,25,4,V1);r(52,10,1,8,K);
      // light from the door side
      const im=q.getImageData(0,0,92,230),D=im.data;for(let y=1;y<230;y++)for(let x=1;x<91;x++){const i=(y*92+x)*4;if(!D[i+3])continue;let d=0;while(d<7&&x-d>0&&D[((y*92+x-d)*4)+3])d++;if(d===2)r(x,y,1,1,y<30?PL:PK);else if(d===3||(d<6&&A.thr(x,y)<.5))r(x,y,1,1,V2);}
      r(56,60,1,170,K);r(57,70,1,160,N1);poly(q,[[30,92],[36,90],[38,150],[30,152]],N0);r(30,96,1,50,V2);
      // umbrella, dripping
      poly(q,[[26,150],[36,150],[33,214],[29,214]],K);poly(q,[[27,151],[35,151],[32,212],[30,212]],V2);r(28,151,1,40,PK);r(31,151,1,58,V1);r(30,214,2,8,N4);r(30,140,3,11,YE);r(28,146,8,5,B);});
  ARR.add('rain',{len:LEN,brief:2.6,stillAt:3.6,marks:{ride:0,neon1:.12,neon2:.4,darkWall:.85,brake:1.3,signSeen:2.1,stop:STOP,chime:2.8,doorsOpen:OPEN,signBuzz:3.05,stepOff:GO,land:5.2},cues:[],draw(c,t,o,A){
    const d=D(t),v=V(t),go=A.io(A.sg(t,GO,LEN-.06)),cam=.38*go,sc=z=>z/Math.max(.02,z-cam),VX=90,VY=137,op=A.sg(t,OPEN,OPEN+.55),open=op<.18?A.ei(op/.18)*4:4+58*A.io((op-.18)/.82);
    // the carriage: leans into the brake, rocks back when it stops
    const s=t-STOP,rock=t<STOP?2.4*A.sg(t,1.1,2.2):2.4*Math.exp(-3*s)*Math.cos(s*9),bump=t<STOP?Math.round((A.hash(Math.floor(t*11),5)-.4)*Math.min(1,v/500)*1.4):0;
    const at=(z,f)=>{const k=sc(z);c.save();c.translate(VX,VY);c.scale(k,k);c.translate(-VX,-VY);f(k);c.restore();};
    c.save();if(cam===0){c.beginPath();c.rect(HX,HY,HW,HH);c.clip();}
    if(cam>0)A.px(c,0,-45,180,390,'#0a0604');
    if(d>140){c.drawImage(sky(A),0,20);const f=far(A),m=mid(A),fx=-((4000-d)*.05%240),mx=-((40000-d)*.32%360);for(let i=0;i<2;i++)c.drawImage(f,Math.round(fx)+i*240,38);for(let i=0;i<2;i++)c.drawImage(m,Math.round(mx)+i*360,48);
      // rails of the line beside ours
      const rx=Math.round((d*.7)%30);A.px(c,0,204,180,3,K);A.px(c,0,205,180,1,N3);A.px(c,0,226,180,40,K);for(let x=rx-30;x<180;x+=30){A.px(c,x,206,3,20,K);for(let j=0;j<20;j++)A.px(c,x+j*1.5,206+j,2,1,K);}A.px(c,0,226,180,1,N2);
      for(const[wx,y,w,h,a,b]of SG){const x=wx+d,sm=Math.min(60,v*.045);if(x>200+sm||x+w<-60-sm)continue;for(let j=0;j<h;j++){const e=Math.round(sm*(.5+A.hash(j,w)*.6)),X=Math.round(x);c.fillStyle=A.hash(j,w)>.5?V1:V0;c.fillRect(X-e,y+j,w+2*e,1);const q=Math.min(j,h-1-j);if(q<2||((j>>2)%3===1&&q>3)){c.fillStyle=a;c.fillRect(X-(e>>1),y+j,w+e,1);if(q!==1){c.fillStyle=b;c.fillRect(X+4,y+j,w-8,1);}}}}
      // the dark between
      const a=wx0+d,b=wx1+d;if(a<170&&b>20){A.px(c,a,0,b-a,300,'#02040f');for(let i=0;i<9;i++){const x=a+i*70;A.px(c,x-12,0,26,300,K);A.px(c,x+13,0,2,300,N0);}
        if(a<HX&&b>HX+HW){   // the glass gives the carriage back: the bench behind us
          const L='#0a1a40',M='#122a58';A.px(c,HX,54,HW,4,YD);A.px(c,HX,54,HW,1,YE);for(let i=0;i<4;i++){const x=20+i*37;A.px(c,x,150,33,34,L);A.px(c,x+1,150,31,1,N3);A.px(c,x+3,153,27,28,M);A.px(c,x,186,33,8,M);A.px(c,x,186,33,1,N4);A.px(c,x+3,194,27,14,'#060f2c');}A.px(c,30,58,2,150,YD);A.px(c,146,58,2,150,YD);
          if(o.hint){const p=A.pin('plain',34);c.save();c.globalAlpha=.55;c.drawImage(p,Math.round(127-p.width/2),153);c.restore();}}}
    }
    if(d<420){at(1,()=>{const X=Math.round(d);c.drawImage(plat(A),X-FX,32-PT);if(o.lane)c.drawImage(o.lane,0,0,180,300,X+34.2,52.06,111.6,186);A.px(c,X+34,22,112,30.2,'#0a0604');if(cam>0)A.px(c,X+34,238,112,40,'#0a0604');});
      if(cam>0)at(.7,()=>{c.drawImage(plat(A),0,206+PT,FX+230,150,-FX,238,FX+230,150);});
      // rain off the canopy, between the train and the doorway
      if(cam<.36)at(.62,()=>{for(let i=0;i<26;i++){const x=20+i*5.6+A.hash(i,3)*4,p=(t*(1.5+A.hash(i,4)*.5)+A.hash(i,5))%1;A.px(c,x+d*1.2-v*.012*p,40+p*200,1,7,i%4?N3:N5);const h=(p*7)%1;if(p>.93)A.px(c,x+d*1.2-2+h*4,238,3,1,N5);}});
      at(.455,()=>{const b=t<3.05?(t>2.2&&t<2.27||t>2.5&&t<2.56?0:1):1;c.globalAlpha=b?1:.45;c.drawImage(sign(A,o.name),Math.round(15+d*1.25),29+Math.round(Math.sin(t*3)*.6));c.globalAlpha=1;});}
    c.restore();
    // ---- the carriage itself, nearest
    if(cam<.26){const k=sc(.3);c.save();c.translate(VX,VY);c.scale(k,k);c.translate(-VX,-VY+bump);
      // rain on the glass, inside each door's own window
      for(const s of[0,1]){const X=s?90+open:24-open;c.save();c.beginPath();c.rect(HX,HY,HW,HH);c.clip();c.beginPath();c.rect(Math.round(X)+10,54,45,130);c.clip();
        for(let i=0;i<30;i++){const h=n=>A.hash(i+s*40,n),sp=.35+h(1)*.8,sl=Math.min(3.2,v/230),y=54+((h(2)*150+t*sp*70)%150),x=X+10+((h(3)*70-(1176-d)*.22*sp)%70+70)%70-8,l=5+h(4)*9;for(let j=0;j<l;j++)A.px(c,x+j*sl,y-j/(1+sl*.9),sl>1?2:1,1,j?N4:CL);}
        for(let i=0;i<14;i++){A.px(c,X+12+A.hash(i,s+20)*40,56+A.hash(i,s+30)*124,1,2,N5);}
        for(let j=0;j<130;j+=1){const x=X+44-j*.34;if(j<92){A.px(c,x,54+j,(j%3)?0:2,1,N4);}}c.restore();
        c.save();c.beginPath();c.rect(HX,HY,HW,HH);c.clip();c.drawImage(door(A,s),Math.round(X),HY);c.restore();}
      c.drawImage(inside(A),0,-45);
      // what is outside lights the edges and the floor
      let L=null,g=0;for(const[wx,y,w,h,a]of SG){const x=wx+d+w/2,q=1-Math.abs(x-90)/120;if(q>g){g=q;L=a;}}if(t>1.9){g=Math.max(0,1-d/110)*(.55+.45*op);L=PK;}
      if(g>.15){A.px(c,HX-1,HY+10,1,HH-14,L);A.px(c,HX+HW,HY+10,1,HH-14,L);if(g>.5){A.px(c,HX-4,HY+22,1,HH-40,L);A.px(c,HX+HW+3,HY+22,1,HH-40,L);}
        const L2=L===PK?V3:L===CY?N3:YD;const n=Math.round(g*4)/4;for(let y=271;y<345;y++){const w=(t>OPEN?20+open*.8:46)*(1+(y-262)/110),q=n*(1-(y-262)/100);for(let x=Math.ceil(90-w);x<90+w;x++){const e=1-Math.abs(x-90)/w;const k=q*Math.min(1,e*2.4),T=A.thr(x,y);if(T<k*.95){c.fillStyle=T<k*.42-.12?L:L2;c.fillRect(x,y,1,1);}}}}
      // the map: we get to our stop
      const n=t<.5?2:t<1.7?3:4;for(let i=0;i<6;i++){const on=i<n||(i===n&&(t>STOP||Math.floor(t*4)%2)),X=40+i*20;A.px(c,X-1,23,4,5,K);A.px(c,X,23,2,4,i>4?N3:on&&i===4?PK:on?YE:N3);}
      c.restore();
      const kk=sc(.28);if(cam<.24){c.save();c.translate(VX,VY);c.scale(kk,kk);c.translate(-VX,-VY+bump);
        // straps on their rail
        A.px(c,0,12,180,4,K);A.px(c,0,13,180,2,N4);A.px(c,0,13,180,1,CL);
        for(let i=0;i<4;i++){const X=[36,70,112,146][i],th=.115*(t<STOP?rock+.35*Math.sin(t*9+i):2.4*Math.exp(-2.4*s)*Math.cos(s*8-i*.12)),l=i%3?14:17;for(let j=0;j<l;j++)A.px(c,X+th*j-1,15+j,4,1,K),A.px(c,X+th*j,15+j,2,1,j%7?V3:PK);const hx=X+th*(l+6),hy=15+l+5;for(let j=-7;j<=7;j++)for(let k=-7;k<=7;k++){const r=Math.hypot(j,k);if(r<7.4&&r>3){A.px(c,hx+k+1,hy+j,1,1,r>6.4||r<3.9?K:k+j<-3?CR:YE);}}}
        c.restore();}
      const kz=sc(.24);if(cam<.2){c.save();c.translate(VX,VY);c.scale(kz,kz);c.translate(-VX,-VY+bump);c.drawImage(man(A),Math.round(112+rock*1.6),132);
        // the pole by the door
        const X=11;A.px(c,X-1,-45,8,400,K);A.px(c,X,-45,6,400,YD);A.px(c,X+1,-45,3,400,YE);A.px(c,X+1,-45,1,400,CR);for(const y of[40,250]){A.px(c,X-2,y,10,7,K);A.px(c,X-1,y+1,8,5,N3);A.px(c,X-1,y+1,8,1,N5);}c.restore();}
    }
  }});
})();
