// College Alley: league night from low behind the crowd. Six lanes, six balls, one after another, and the crowd goes up with them; the lane in the middle is dark. Then its lamp comes on, and it is ours.
(()=>{const A=ARR.A,ID='league';
// a small raster to paint with, once: hard pixels, no smoothing. g.cv() hands back a canvas
const G=(w,h)=>{const d=new Array(w*h).fill(null),g={w,h,d,
  p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)d[y*w+x]=c;},at:(x,y)=>x>=0&&y>=0&&x<w&&y<h?d[y*w+x]:null,
  r(x,y,W,H,c){for(let j=Math.max(0,Math.round(y));j<Math.min(h,Math.round(y)+H);j++)for(let i=Math.max(0,Math.round(x));i<Math.min(w,Math.round(x)+W);i++)d[j*w+i]=c;},
  each(x,y,W,H,f){for(let j=Math.max(0,y|0);j<Math.min(h,y+H);j++)for(let i=Math.max(0,x|0);i<Math.min(w,x+W);i++){const v=f(i,j,d[j*w+i]);if(v!==undefined)d[j*w+i]=v;}},
  ell(x,y,a,b,c){g.each(Math.floor(x-a),Math.floor(y-b),2*a+3,2*b+3,(i,j)=>((i-x)/(a+.3))**2+((j-y)/(b+.3))**2<=1?(typeof c==='function'?c(i,j):c):undefined);},
  ln(x0,y0,x1,y1,c,t=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)g.r(x0+(x1-x0)*i/n-(t>>1),y0+(y1-y0)*i/n-(t>>1),t,t,c);},
  poly(P,c){const Y=P.map(q=>q[1]);for(let y=Math.max(0,Math.ceil(Math.min(...Y)-.5));y<Math.min(h,Math.max(...Y));y++){const X=[],v=y+.5;P.forEach((m,i)=>{const n=P[(i+1)%P.length];if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));});X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2)for(let x=Math.max(0,Math.round(X[i]));x<Math.min(w,Math.round(X[i+1]));x++)d[y*w+x]=typeof c==='function'?c(x,y):c;}},
  // a turned shape: f(v) is the half width at v (0 top, 1 bottom); m is six steps, dark to light; light from the upper left
  lathe(cx,y,H,f,m){for(let j=0;j<H;j++){const a=f(j/(H-1));if(a<=0)continue;for(let i=Math.round(cx-a);i<=Math.round(cx+a);i++){const u=(i-cx)/Math.max(1,a);g.p(i,y+j,m[u<-.82?2:u<-.62?4:u<-.32?5:u<-.05?4:u<.35?3:u<.68?2:u<.88?1:2]);}}},
  edge(c){const s=d.slice(),q=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!s[y*w+x]&&(q(x-1,y)||q(x+1,y)||q(x,y-1)||q(x,y+1)))d[y*w+x]=c;return g;},
  put(o,x,y,fy){for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++){const v=o.d[(fy?o.h-1-j:j)*o.w+i];if(v)g.p(x+i,y+j,v);}},
  cv(){const k=A.mk(w,h),q=k.getContext('2d'),im=q.createImageData(w,h),D=im.data;for(let i=0;i<w*h;i++)if(d[i]){const p=A.rgb(d[i]);D[i*4]=p[0];D[i*4+1]=p[1];D[i*4+2]=p[2];D[i*4+3]=255;}q.putImageData(im,0,0);return k;}};return g;};
const pr=P=>v=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;const a=P[i],b=P[i+1],u=A.cl((v-a[0])/(b[0]-a[0]||1));return a[1]+(b[1]-a[1])*(b[2]?u:A.io(u));};   // a profile through [v,width] points; a third value makes the way to that point straight
const PIN=pr([[0,.42],[.03,.78],[.1,1],[.17,.86],[.27,.66],[.36,.84],[.5,1.55],[.64,1.98],[.76,1.82],[.9,1.28],[.985,.98],[1,.9]]);
// light: a sheet of light is laid over the picture and multiplied in. sh(fill) starts one, add(sprite,x,y,strength) lays light on it, lay(c) puts it down
const SH=(()=>{let q,k;return{start(fill){k=A.keep(ID+'-sheet',()=>A.mk(180,390));q=k.getContext('2d');q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle=fill;q.fillRect(0,0,180,390);q.globalCompositeOperation='lighter';},add(im,x,y,a=1){if(a<=0)return;q.globalAlpha=Math.min(1,a);q.drawImage(im,Math.round(x),Math.round(y)+45);},box(x,y,w,h,col,a=1){q.globalAlpha=a;q.fillStyle=col;q.fillRect(Math.round(x),Math.round(y)+45,Math.round(w),Math.round(h));},lay(c){c.save();c.globalCompositeOperation='multiply';c.drawImage(k,0,-45);c.restore();}};})();
const mul=(c,col,x=0,y=-45,w=180,h=390)=>{c.save();c.globalCompositeOperation='multiply';A.px(c,x,y,w,h,col);c.restore();};
const {cl,sg,lerp,io,eo,ei,back,hash,thr,px,mix,ramp}=A;
const INK='#1c0c08',W0=['#1c0c08','#2c1610','#40201a','#5c3020','#884c2c','#b0683c'],LA=['#884018','#b86024','#e09038','#f4b450','#fcd484','#fff0c0'],RED=['#3c0c10','#6c1418','#981c20','#b82c28','#e04c38'],CR=['#5c4034','#987860','#d0b088','#f0dcb0','#fff4d8'],BRS=['#4a200c','#8c4418','#c87428','#f0a840','#fcd878','#fff4c0'];
const DY=128,N=7,DW=25.7,VY=92;   // the pins stand on row DY; seven lanes, each DW wide there; the floor runs away to row VY
const sc=y=>(y-VY)/(DY-VY),lx=(i,y)=>90+(i-3.5)*DW*sc(y);
const build=()=>{const K={};
  // the hall, lit; the dark is laid over it
  const g=G(260,390),Y=45,ox=40;   // 40 to spare each side
  g.r(0,0,260,390,W0[1]);
  // roof: boards going away and big trusses
  g.each(0,0,260,Y+62,(x,y)=>{const s=(Y+110-y)/60,b=Math.floor((x-130)/(11*s)+60),f=(x-130)/(11*s)+60-b;return f*11*s<1?W0[0]:hash(b,Math.floor(y/(9*s)))>.6?W0[2]:W0[1];});
  for(const[y,h]of[[8,9],[46,7],[76,5]]){g.r(0,y,260,h,W0[3]);g.r(0,y,260,1,W0[5]);g.r(0,y+h-2,260,2,W0[0]);g.r(0,y+h,260,2,W0[0]);const n=y<20?44:y<60?32:22;for(let x=130-n*5;x<260;x+=n){g.ln(x,y-1,x+n/2,y-h*2.2,W0[3],3);g.ln(x+n/2,y-h*2.2,x+n,y-1,W0[3],3);g.ln(x,y-2,x+n/2,y-h*2.2-1,W0[4],1);}g.r(0,Math.round(y-h*2.2)-2,260,3,W0[3]);g.r(0,Math.round(y-h*2.2)-2,260,1,W0[4]);}
  // pennants along the near truss
  for(let k=0;k<20;k++){const x=k*14-4,y=56+Math.round(Math.sin((k%5+.5)/5*Math.PI)*6);g.r(x,y,14,1,W0[4]);g.poly([[x+2,y+1],[x+12,y+1],[x+7,y+14]],(i,j)=>[RED[3],BRS[3],CR[2],RED[2]][k%4]);g.ln(x+10,y+1,x+7,y+12,[RED[1],BRS[1],CR[1],RED[0]][k%4]);}
  // the long board over the pins
  const by=Y+58;g.r(0,by-3,260,3,INK);g.each(0,by,260,36,(x,y)=>{const v=y-by;return v<1?BRS[4]:v<3?BRS[2]:v===3?INK:v>33?BRS[1]:v===33?BRS[3]:v===32?INK:(x*7+y*3)%37===0?RED[2]:RED[v<9?2:1];});g.r(0,by+36,260,3,INK);
  // seven pits
  for(let i=0;i<N;i++){const x0=ox+lx(i,DY),x1=ox+lx(i+1,DY);g.r(x0,by+39,x1-x0,Y+DY-by-39,'#0c0505');g.r(x0,by+39,x1-x0,2,W0[2]);g.r(x0-2,by+39,4,Y+DY-by-36,RED[2]);g.r(x0-2,by+39,1,Y+DY-by-36,RED[4]);g.r(x0+1,by+39,1,Y+DY-by-36,INK);}
  g.r(0,by+39,ox-1,Y+DY-by-39,W0[1]);g.r(ox+181,by+39,40,Y+DY-by-39,W0[1]);
  // the floor
  g.each(0,Y+DY,260,390,(x,y)=>{const yy=y-Y,s=sc(yy),q=(x-ox-90)/(DW*s)+3.5,i=Math.floor(q),f=(q-i)*DW,e=1/s;if(i<0||i>=N)return ((x-ox-90)/s*1.3+400)%9<e*1.3?W0[1]:W0[2];
    if(f<e*.9||f>DW-e*.9)return INK;if(f<2.6||f>DW-2.6)return f<1.5||f>DW-1.5?W0[4]:W0[1];const b=Math.floor((f-2.6)/2.3),bf=(f-2.6)/2.3-b,k=hash(b+i*11,Math.floor(Math.log(s)*3.2+b*.37)),z=cl((yy-DY)/150);
    if(yy<DY+2)return LA[1];const L=.92-z*.34+(k-.5)*.3-(bf<.13*e?.3:0);const a=Math.abs(f-DW/2);return ramp(LA,L+(a<2?.06:0),x,y);});
  // arrows and the foul line
  for(let i=0;i<N;i++)for(let k=-2;k<=2;k++){const y=DY+66+Math.abs(k)*5,s=sc(y),x=ox+90+((i-3)*DW+k*3.6)*s;for(let j=0;j<6;j++)g.r(x-j*.4,Y+y+j,1+Math.round(j*.8),1,'#a03c18');}
  K.hall=g.cv();
  // pins
  const pin=(h,b)=>{const q=G(Math.ceil(b*4)+4,h+3),cx=Math.floor(q.w/2);q.lathe(cx,1,h,v=>PIN(v)*b,['#7c5848','#b08c70','#d8b894','#f4e0b8','#fff4dc','#fffaf0']);const y=1+Math.round(h*.24);q.each(0,y,q.w,2,(x,yy,o)=>o?RED[3]:undefined);return q.edge('#30140c');};
  K.pin=[14,15,16,18].map((h,i)=>pin(h,1.25+i*.08).cv());K.pinT=[0,1,2,3,4,5,6,7].map(a=>{const p=pin(15,1.35),o=G(22,22),A2=a*Math.PI/4;for(let y=0;y<22;y++)for(let x=0;x<22;x++){const X=x-10.5,Z=y-10.5,u=X*Math.cos(A2)+Z*Math.sin(A2)+p.w/2,v=-X*Math.sin(A2)+Z*Math.cos(A2)+p.h/2;const k=p.at(Math.floor(u),Math.floor(v));if(k)o.p(x,y,k);}return o.cv();});
  // balls, three steps of size
  K.ball=[['#1c4c8c','#3c84d0','#a0d8f8'],['#8c1c1c','#d84028','#fcb080'],['#2c6c34','#5cb050','#c8f09c'],['#7c2c74','#c858a8','#fcb8e0'],['#a05c10','#f0a030','#fff0a0'],['#1c6c6c','#38b0a0','#b8f8e0']].map(q=>[3,5,8,12,17].map(r=>{const b=G(r*2+3,r*2+3),m=r+1;b.ell(m,m,r,r,(x,y)=>{const u=(x-m+y-m)/r;return Math.hypot(x-m+r*.4,y-m+r*.45)<r*.22?q[2]:u>.65?mix(q[0],'#000000',.35):u>.1?q[0]:q[1];});return b.edge(INK).cv();}));
  // hanging lamps
  const shade=(R)=>{const s=G(R*2+4,R+6),cx=R+1.5;s.r(cx-1,0,3,4,BRS[1]);s.lathe(cx,3,Math.round(R*.7),v=>2+(R-2)*Math.sqrt(Math.sin(v*Math.PI/2)),BRS);s.r(cx-R,2+Math.round(R*.7),R*2+1,1,BRS[1]);return s.edge(INK);},dk=s=>{s.d.forEach((v,i)=>{if(v)s.d[i]=mix(v,'#1a0c0a',.78);});return s;};
  K.shade=shade(10).cv();K.shd=dk(shade(10)).cv();K.big=shade(24).cv();K.bigd=dk(shade(24)).cv();
  // light on one lane: the pit, then down the boards
  const WM=['#000000','#4a2c20','#8c5c40','#c89468','#fff0d0'];
  K.lane=[0,1,2,3,4,5,6].map(i=>A.paint(ID+'ln'+i,180,390,(x,y)=>{const yy=y-45;if(yy<99)return null;const s=yy<DY?1:sc(yy),q=Math.abs((x-90)/(DW*s)+3-i),z=yy<DY?0:(yy-DY)/217;const v=(1-Math.pow(q/(.62+z*.12),yy<DY?6:3))*(1-z*.7)*1.15;return v>0?ramp(WM,Math.min(.99,v),x,y):null;}));
  K.glow=A.paint(ID+'gl',180,200,(x,y)=>{const v=(1-Math.abs(y-120)/100)*.62*(1-Math.abs(x-90)/220);return v>0?ramp(['#000000','#30180e','#603820','#a06840'],v,x,y):null;});
  // the crowd: backs of heads, lit from the lanes. arms down or up
  const who=(k,up)=>{const q=G(56,104),cx=27,h=hash(k,1),B='#150806',R='#c86830',S=['#5c1a1c','#2c2434','#4a2c14','#243028'][k%4];
    q.ell(cx,64,19+h*3,22,B);q.r(cx-20,66,40,40,B);q.ell(cx,36,9,11,B);q.r(cx-4,42,9,9,B);
    if(k%3===0){q.ell(cx,31,10,9,B);q.r(cx-10,32,3,14,B);q.r(cx+8,32,3,14,B);}else if(k%3===1){q.ell(cx,29,10,6,B);q.r(cx-11,31,8,2,B);}else{q.ell(cx+1,25,5,4,B);}
    q.each(0,47,56,57,(x,y,o)=>{if(!o||Math.abs(x-cx)<5&&y<52)return;const a=(x-cx)/20,z=cl(1.15-Math.abs(a)*.55-(y-50)/44+(y<60?.1:0));return ramp([B,mix(S,B,.5),S,mix(S,'#fcb060',.28)],z,x,y);});{const L=mix(S,'#fcd484',.55),n=5+(k*3)%4;for(let i=-n;i<=n;i++)if(hash(i+k*9,4)>.22){q.r(cx+i*2,66-Math.round(2-(i/n)**2*2),1,3,L);}q.ell(cx,78,5,5,L);q.ell(cx,78,3.6,3.6,mix(S,B,.4));q.lathe(cx,74,9,v=>PIN(v)*1.1,[L,L,L,L,L,L]);}q.ln(cx-9,50,cx,53,mix(S,'#fcd484',.4));q.ln(cx,53,cx+9,50,mix(S,'#fcd484',.4));
    if(up){q.ln(cx-17,56,cx-24,34,B,7);q.ln(cx-24,34,cx-20,12,B,6);q.ell(cx-20,9,3,4,B);q.ln(cx+17,56,cx+24,36,B,7);q.ln(cx+24,36,cx+21,15,B,6);q.ell(cx+21,11,3,4,B);}else{q.r(cx-22,58,6,46,B);q.r(cx+17,58,6,46,B);}
    const s=q.d.slice(),a=(x,y)=>x>=0&&y>=0&&x<56&&s[y*56+x];for(let y=0;y<104;y++)for(let x=0;x<56;x++)if(a(x,y)){if(!a(x,y-1))q.p(x,y,'#fcc060');else if(!a(x,y-2))q.p(x,y,R);else if(!a(x-1,y)||!a(x+1,y))q.p(x,y,'#7c3818');}return q.cv();};
  K.who=[0,1,2,3,4,5,6].map(k=>[who(k,0),who(k,1)]);
  return K;};
// when each lane's ball lands: left to right, with a beat missed in the middle
const HIT=[.78,1.02,1.26,null,1.74,1.98,2.22],ON=2.72,GO=3.35;
const pinsAt=i=>{const c=lx(i+.5,DY),P=[];[[4,4.9,0],[3,5.4,2],[2,6,4],[1,0,7]].forEach(([n,w,y],r)=>{for(let j=0;j<n;j++)P.push([c+(j-(n-1)/2)*w,DY-1+y,r]);});return P;};
ARR.add(ID,{len:5.2,brief:3.0,stillAt:3.1,marks:Object.assign({hall:0,quiet:2.4,lamp_on:ON,forward:GO,past_crowd:3.6,wall_lights:4.42,settle:4.95},Object.fromEntries(HIT.map((h,i)=>['strike'+(i+1),h]).filter(v=>v[1]))),cues:[],
draw(c,t,o){const K=A.keep(ID,build);
  const u=io(sg(t,GO,4.45)),k=lerp(1,3.13,u*u*.45+u*.55),q=t>=ON?(t<ON+.05?.55:t<ON+.1?.25:1):0;
  // k is how near we are; the pins' row goes from DY to 72 as it grows
  const FY=lerp(DY,72,u),X=x=>90+(x-90)*k,Yy=y=>FY+(y-DY)*k;
  const drift=Math.round(Math.sin(t*.7)*0);
  if(t<4.98){
    c.drawImage(K.hall,130-90/k,Math.max(0,45+DY-(FY+45)/k),180/k,Math.min(390,390/k),0,-45,180,390);
    // the name on the long board
    if(k<2.4){const n=A.keep(ID+'nm',()=>{const m=A.mk(180,34);return m;}),nc=n.getContext('2d');nc.clearRect(0,0,180,34);A.name(nc,o.name,90,18,26,'#fcd878','#1c0608');c.drawImage(n,Math.round(X(0)),Math.round(Yy(59)),Math.round(180*k),Math.round(34*k));}
    if(k<1.02)px(c,((t*38)%240)-30,Yy(61),16,1,'#fff4c0');
    // pins, and the pins that fly
    const dr=(im,x,y)=>c.drawImage(im,Math.round(X(x)-im.width*k/2),Math.round(Yy(y)-im.height*k),Math.round(im.width*k),Math.round(im.height*k));
    for(let i=0;i<N;i++){const h=HIT[i];if(i===3&&t>3.72)continue;pinsAt(i).forEach(([x,y,r],j)=>{const f=h===null?-1:t-h-(3-r)*.022;
        if(i===3&&j===3&&o.hint&&t>1.98&&t<2.42){c.save();c.translate(Math.round(X(x)),Math.round(Yy(y)));c.scale(1,-1);c.drawImage(K.pin[r],-Math.floor(K.pin[r].width/2),0);c.restore();return;}
        if(f<0){dr(K.pin[r],x,y);return;}if(f>.85)return;const vx=(hash(i*10+j,1)-.5)*58,vy=-52-hash(i*10+j,2)*66;const yy=y+vy*f+190*f*f;if(yy>y+3&&f>.4)return;const im=K.pinT[Math.floor((f*(3+hash(j,i)*4)+hash(j,3))*8)%8];dr(im,x+vx*f,yy+3);});}
    // balls
    [0,1,2,4,5,6].forEach((i,n)=>{const h=HIT[i],b=sg(t,h-1.05,h);if(b<=0||t>h+.05)return;const z=1/(lerp(1/6.4,1,b)),yy=VY+(DY-VY)*z,x=90+(i-3)*DW*z,r=Math.min(4,Math.max(0,Math.round((z-1)*1.15))),im=K.ball[n][r];if(yy>350)return;px(c,x-im.width*.3,yy-1,im.width*.9,2+r*.6,INK);c.drawImage(im,Math.round(x-im.width/2),Math.round(yy-im.height+1));});
    // light
    SH.start(q?'#4a3432':'#402c2c');SH.add(K.glow,0,-86,.9);SH.add(K.glow,0,-20,.6);if(k<2.4)SH.box(0,Yy(56),180,42*k,'#a07c68');if(k<1.02){for(let i=0;i<N;i++){const h=HIT[i];if(i===3){SH.add(K.lane[3],0,-45,q);continue;}const s=h!==null&&t>h?Math.exp(-(t-h)*2.2)*Math.cos((t-h)*13)*.14:0;SH.add(K.lane[i],0,-45,(q?.62:.86)+s);}
      if(o.hint&&t>1.98&&t<2.42)SH.add(K.lane[3],0,-45,.34);}
    else{const L=A.keep(ID+'-sheet').getContext('2d');L.imageSmoothingEnabled=false;for(let i=0;i<N;i++){L.globalAlpha=i===3?1:.62*(1-u*.4);L.drawImage(K.lane[i],90-90/k,Math.max(0,45+DY-(FY+45)/k),180/k,390/k,0,0,180,390);}}
    SH.lay(c);
    // small lamps over each lane, that swing when it goes
    for(let i=0;i<N;i++){const h=HIT[i],on=i===3?q:1,a=(h!==null&&t>h?Math.sin((t-h)*9)*Math.exp(-(t-h)*1.2)*7:0)+(i===3&&t>ON?Math.sin((t-ON)*8)*Math.exp(-(t-ON)*1.5)*3:0),x=lx(i+.5,DY),L=42+(i&1?2:0);const im=on>.4?K.shade:K.shd,Lx=X(x+a),Ly=Yy(L);if(Ly<-90)continue;for(let y=-45;y<Ly;y+=2)px(c,X(x)+(Lx-X(x))*(y+60)/(Ly+60),y,Math.max(1,k*.8),2,on>.4?'#8c4418':'#1c0c08');c.drawImage(im,Math.round(Lx-im.width*k/2),Math.round(Ly),Math.round(im.width*k),Math.round(im.height*k));if(on>.4){px(c,Lx-6*k,Ly+10*k,12*k,2*k,'#fff4c0');px(c,Lx-3*k,Ly+12*k,6*k,k,'#fffae0');}}
  }
  // the lane itself comes up under the light, first where the pins are
  const v=sg(t,3.72,4.4);if(v>0){const im=o.lane||A.wall(o.id),z=k/3.13,y0=Math.round(FY-72*z),pic=()=>{c.drawImage(im,Math.round(90-90*z),y0,Math.round(180*z),Math.round(300*z));};
    const top=Math.round(FY-17*z),end=lerp(FY+32*z,345,v*(.4+.6*v));c.save();c.beginPath();for(let y=top;y<end;y+=2){const h=(y<FY?43:42+(y-FY)/z*.4)*z;c.rect(Math.round(90-h),y,Math.round(h*2),2);}c.clip();px(c,0,-45,180,390,'#0a0604');pic();c.restore();
    // the wall at the end: the same lanes again, coming up one after another, and the room with them
    const W0=4.42;if(t>W0){c.save();c.beginPath();for(let i=0;i<9;i++)if(t>W0+i*.06)c.rect(i*20,-45,20,390);c.clip();px(c,0,-45,180,390,'#0a0604');pic();for(let i=0;i<9;i++){const d=t-W0-i*.06;if(d>0&&d<.09){mul(c,d<.045?'#4a3430':'#a08070',i*20,-45,20,113);}}c.restore();}}
  // the crowd: they go up as each ball lands, then lean out of our way
  const rows=[[0,214,1.18,'#000'],[1,258,1.6,'#000']];
  for(const[r,y0,par]of rows){for(let i=0;i<(r?5:6);i++){const x=r?[2,48,92,138,184][i]:[-4,31,66,116,150,186][i],p=(i+r*3)%7,near=cl(x/180),tm=lerp(.78,2.22,near),d=t-tm-.03,up=d>0&&d<.62+hash(i,r)*.25||(t>ON+.06&&t<ON+.75+hash(i,r)*.2),hop=up?Math.abs(Math.sin(cl((d<1?d:t-ON-.06)/.5)*Math.PI))*9:Math.sin(t*2.2+i*2+r)*1;
      const g=u*u,X2=90+(x-90)*(1+g*2.6*par),Y2=y0+Math.round(hash(i,r+20)*9)+g*230*par-hop;if(Y2>345||X2<-60||X2>240)continue;const im=K.who[p][up?1:0];c.drawImage(im,Math.round(X2-27),Math.round(Y2-24));px(c,X2-(r?27:20),Y2+79,r?56:41,200,'#150806');}}
}});
})();
