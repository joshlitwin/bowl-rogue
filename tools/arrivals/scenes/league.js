// College Alley: league night from low behind the crowd. Six lanes, six balls, one after another, and the crowd goes up with them; the lane in the middle is dark. Its lamp comes on, the crowd stands aside, and we walk up to it.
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
// The middle lane is the game's own from the first frame, small; the hall round it is drawn afresh for every distance, so nothing is a picture blown up.
const {cl,sg,lerp,io,eo,ei,back,hash,thr,px,mix,ramp}=A;
const INK='#1c0c08',W0=['#1c0c08','#2c1610','#40201a','#5c3020','#884c2c','#b0683c'],LA=['#884018','#b86024','#e09038','#f4b450','#fcd484','#fff0c0'],RED=['#3c0c10','#6c1418','#981c20','#b82c28','#e04c38'],CR=['#5c4034','#987860','#d0b088','#f0dcb0','#fff4d8'],BRS=['#4a200c','#8c4418','#c87428','#f0a840','#fcd878','#fff4c0'];
const DY=128,N=7,DW=25.7,VY=96.4,Z0=DW/96,EK=1/Z0;   // the pins stand on row DY; seven lanes, each DW wide there; the floor runs away to row VY. Z0: how small the game's lane is from the back of the hall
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
  K.up=(()=>{const cv=g.cv(),q=cv.getContext('2d');q.globalCompositeOperation='multiply';q.drawImage(A.paint(ID+'upl',260,390,(x,y)=>ramp(['#4a3432','#6c4c42','#94705c','#b08c70'],cl((y-40)/75)*(.75+.25*Math.cos((x-130)/90)),x,y)),0,0);return cv;})();
  // pins
  const pin=(h,b)=>{const q=G(Math.ceil(b*4)+4,h+3),cx=Math.floor(q.w/2);q.lathe(cx,1,h,v=>PIN(v)*b,['#7c5848','#b08c70','#d8b894','#f4e0b8','#fff4dc','#fffaf0']);const y=1+Math.round(h*.24);q.each(0,y,q.w,2,(x,yy,o)=>o?RED[3]:undefined);return q.edge('#30140c');};
  K.pin=[12,13,14,15,16,17,18].map(h=>pin(h,1.02+(h-12)*.085).cv());K.pinD=K.pin.map((_,i)=>{const p=pin(12+i,1.02+i*.085);p.d.forEach((v,j)=>{if(v)p.d[j]=mix(v,'#1c1012',.72);});return p.cv();});K.pinU=(()=>{const p=pin(13,1.12),o=G(p.w,p.h);o.put(p,0,0,1);o.d.forEach((v,i)=>{if(v)o.d[i]=v===RED[3]?'#c02c28':mix(v,'#3a2628',.5);});return o.cv();})();K.pinT=[0,1,2,3,4,5,6,7].map(a=>{const p=pin(15,1.35),o=G(22,22),A2=a*Math.PI/4;for(let y=0;y<22;y++)for(let x=0;x<22;x++){const X=x-10.5,Z=y-10.5,u=X*Math.cos(A2)+Z*Math.sin(A2)+p.w/2,v=-X*Math.sin(A2)+Z*Math.cos(A2)+p.h/2;const k=p.at(Math.floor(u),Math.floor(v));if(k)o.p(x,y,k);}return o.cv();});
  // balls, three steps of size
  K.ball=[['#1c4c8c','#3c84d0','#a0d8f8'],['#8c1c1c','#d84028','#fcb080'],['#2c6c34','#5cb050','#c8f09c'],['#7c2c74','#c858a8','#fcb8e0'],['#a05c10','#f0a030','#fff0a0'],['#1c6c6c','#38b0a0','#b8f8e0']].map(q=>[3,5,8,12,17].map(r=>{const b=G(r*2+3,r*2+3),m=r+1;b.ell(m,m,r,r,(x,y)=>{const u=(x-m+y-m)/r;return Math.hypot(x-m+r*.4,y-m+r*.45)<r*.22?q[2]:u>.65?mix(q[0],'#000000',.35):u>.1?q[0]:q[1];});return b.edge(INK).cv();}));
  // hanging lamps
  const shade=(R)=>{const s=G(R*2+4,R+6),cx=R+1.5;s.r(cx-1,0,3,4,BRS[1]);s.lathe(cx,3,Math.round(R*.7),v=>2+(R-2)*Math.sqrt(Math.sin(v*Math.PI/2)),BRS);s.r(cx-R,2+Math.round(R*.7),R*2+1,1,BRS[1]);return s.edge(INK);},dk=s=>{s.d.forEach((v,i)=>{if(v)s.d[i]=mix(v,'#1a0c0a',.78);});return s;};
  K.sh=R=>A.keep(ID+'s'+R,()=>shade(R).cv());K.shd=R=>A.keep(ID+'d'+R,()=>dk(shade(R)).cv());for(let R=10;R<23;R++)K.sh(R);K.shd(10);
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
const HIT=[.78,1.02,1.26,null,1.74,1.98,2.22],ON=2.72,GO=3.3,IN=4.35;
// the rack as the game stands it: x from the middle, row under the back row, size at full distance
const RACK=[];[[-36,-12,12,36],[-24,0,24],[-12,12],[0]].forEach((R,r)=>R.forEach(x=>RACK.push([x*(1+.03*r),[1,11,23,37][r],r])));
// the floor at a distance: z is the size of the game's lane, FY the row its back pins stand on. li: how lit each lane is
const P32=h=>{const p=A.rgb(h);return(255<<24|p[2]<<16|p[1]<<8|p[0])>>>0;};
const floor=(c,z,FY,li)=>{const F=A.keep(ID+'fl',()=>{const k=A.mk(180,345),q=k.getContext('2d'),im=q.createImageData(180,345);return{k,q,im,D:new Uint32Array(im.data.buffer),B:['#5e3018','#8a4e26','#b97a36','#dba552','#f0c878','#fce6a8'].map(P32),d:['#170e0b','#2a1a15','#6b3f2a','#8a5638'].map(P32),h:Array.from({length:4096},(_,i)=>hash(i,17)),T:Array.from({length:16},(_,i)=>thr(i&3,i>>2))};});
  const y0=Math.max(-45,Math.round(FY)),D=F.D;for(let y=y0;y<345;y++){const s=1+(y-FY)/(118*z),w=96*z*s,row=(y-y0)*180,ap=s>2.6,line=s>2.6&&s<2.655;
    for(let x=0;x<180;x++){const q=(x+.5-90)/w+3.5,i=Math.floor(q),f=(q-i)*96;let v;if(line)v=F.d[0];else if(!ap&&(f<7||f>89)){const e=f<7?f:f-96;v=e>-1.6&&e<1.6?F.d[2]:e>6||e<-6?F.d[0]:F.d[1];}
      else{const wd=ap?4.8:10.25,b=Math.floor((ap?f:f-7)/wd),kb=F.h[((i+9)*37+b*7+(ap?900:0))&4095],k0=F.h[((i+9)*37+b*7+(ap?900:0)+Math.floor((ap?Math.log(s)*4.2:Math.log(s)*5.2)+kb*3)*131)&4095],k=ap?.25+.3*kb+.3*k0:k0,bf=(ap?f:f-7)/wd-b,l=i<0||i>6?.7:li[i];let L=1.55+k*1.15+l*(1.75-Math.min(1.35,(s-1)*.62))-(bf*wd*z*s<.8?.7:0);const n=Math.floor(L+F.T[(y&3)*4+(x&3)]*.8);v=F.B[n<0?0:n>5?5:n];}
      D[row+x]=v;}}
  F.q.putImageData(F.im,0,0);c.drawImage(F.k,0,0,180,345-y0,0,y0,180,345-y0);};
// the game's lane with its edges carried on past the picture's own, for when it is smaller than the screen: 360 wide, 279 tall
const WX=new WeakMap(),wide=im=>{let k=WX.get(im);if(k)return k;k=A.mk(360,279);const q=k.getContext('2d');q.imageSmoothingEnabled=false;q.save();q.scale(-1,1);q.drawImage(im,0,0,90,279,-90,0,90,279);q.drawImage(im,90,0,90,279,-360,0,90,279);q.restore();q.drawImage(im,0,0,180,279,90,0,180,279);
  for(let y=72;y<261;y++){const a=.344*(y+46),b=55.5+(y-72)*.486,m=(a+b)/2;for(let d=90;d<b&&d<180;d++)if(d>=a){const v=d<a+2||d>b-2?'#170e0b':Math.abs(d-m)<2+(y-72)*.012?'#6b3f2a':'#2a1a15';px(q,180+d,y,1,1,v);px(q,179-d,y,1,1,v);}}
  WX.set(im,k);return k;};
ARR.add(ID,{len:4.5,brief:2.4,stillAt:3.1,marks:Object.assign({hall:0,quiet:2.4,lamp_on:ON,forward:GO,past_crowd:3.6,wall_lights:3.8,settle:IN},Object.fromEntries(HIT.map((h,i)=>['strike'+(i+1),h]).filter(v=>v[1]))),cues:[],
draw(c,t,o){const K=A.keep(ID,build);if(t>=IN+.01){A.under(c,o);return;}
  const u=io(sg(t,GO,IN)),k=Math.exp(u*Math.log(EK)),z=k*Z0,q=t>=ON?(t<ON+.05?.6:t<ON+.1?.2:1):0,FY=lerp(DY,72,(k-1)/(EK-1)),X=x=>90+(x-90)*k,Yy=y=>FY+(y-DY)*k,im=o.lane||A.wall(o.id);
  px(c,0,-45,180,390,'#0c0505');
  // the floor, each lane under its own lamp; a lamp that swings moves its light
  floor(c,z,FY,HIT.map((h,i)=>i===3?q:(q?1-.75*eo(sg(t,ON+.1,ON+.7)):1)+(h!==null&&t>h?Math.exp(-(t-h)*2.2)*Math.cos((t-h)*13)*.35:0)));
  // the pits
  const pt=Math.round(Yy(97));px(c,0,pt,180,Math.round(FY)-pt,'#0c0505');px(c,0,pt,180,2,W0[2]);for(let i=0;i<=N;i++){const x=Math.round(X(lx(i,DY))),w=Math.round(2+k);px(c,x-(w>>1)-1,pt,w+2,FY-pt,INK);px(c,x-(w>>1),pt,w,FY-pt,RED[2]);px(c,x-(w>>1),pt,1,FY-pt,RED[4]);}
  // our own lane: the game's, at this distance
  const pic=()=>{c.imageSmoothingEnabled=z<.985;c.imageSmoothingQuality='high';c.drawImage(wide(im),0,0,360,279,90-180*z,FY-72*z,360*z,279*z);c.imageSmoothingEnabled=false;};
  const shape=()=>{c.beginPath();for(let y=Math.round(FY-16*z);y<FY+189*z;y++){const h=y<FY?45*z:(55.5+(y-FY)/z*.486)*z;c.rect(Math.round(90-h),y,2*Math.round(h),1);}};
  c.save();shape();c.clip();pic();
  if(q<1){mul(c,q>.5?'#b09488':q?'#7c6460':'#5c4648');}else if(u<.96){c.beginPath();for(let y=Math.round(FY);y<FY+189*z;y++){const h=Math.round((40.6+(y-FY)/z*.344)*z);c.rect(90-h,y,2*h,1);}c.clip();c.globalCompositeOperation='screen';const g=.62*(1-u);for(let e=0;e<5;e++){const a=Math.round(FY+189*z*e/5);px(c,0,a,180,Math.round(FY+189*z*(e+1)/5)-a,mix('#000000',['#c89040','#b07a36','#8c5c28','#6a441c','#4c3014'][e],g));}}c.restore();
  // the roof, the long board and its name
  const st=Math.round(Yy(58));if(st>-45-36*k){c.drawImage(K.up,40,0,180,100,0,st-3-100,180,100);const sh=Math.round(36*k);px(c,0,st-3,180,sh+6,INK);px(c,0,st,180,sh,'#8a1c1c');px(c,0,st,180,Math.round(sh*.2),'#a82420');px(c,0,st,180,1,BRS[4]);px(c,0,st+1,180,2,BRS[2]);px(c,0,st+3,180,1,INK);px(c,0,st+sh-4,180,1,INK);px(c,0,st+sh-3,180,1,BRS[3]);px(c,0,st+sh-2,180,2,BRS[1]);
    if(k<2.6)A.name(c,o.name,90,st+Math.round(18*k),Math.round(26*k),'#fcc060',INK);if(k<1.02)px(c,((t*38)%240)-30,st+3,16,1,'#fff4c0');}
  // a lamp over each lane, that swings when it goes
  for(let i=0;i<N;i++){const h=HIT[i],on=i===3?q:1,a=(h!==null&&t>h?Math.sin((t-h)*9)*Math.exp(-(t-h)*1.2)*7:0)+(i===3&&t>ON?Math.sin((t-ON)*8)*Math.exp(-(t-ON)*1.5)*3:0),x=lx(i+.5,DY),Lx=X(x+a),Ly=Yy(40+(i&1?2:0)),R=Math.round(10*Math.min(k,2.2));if(Ly<-90)continue;const p=(on>.4?K.sh:K.shd)(R);for(let y=-45;y<Ly;y+=2)px(c,X(x)+(Lx-X(x))*(y+60)/(Ly+60),y,k>1.7?2:1,2,on>.4?'#8c4418':'#1c0c08');c.drawImage(p,Math.round(Lx-p.width/2),Math.round(Ly));if(on>.4){const b=Math.round(Ly)+3+Math.round(R*.7);px(c,Lx-R*.6,b,R*1.2,2,'#fff4c0');px(c,Lx-R*.3,b+2,R*.6,1,'#fffae0');}}
  // the masking parts from the middle as we come: behind it, the alley's own wall
  const w=Math.round(94*io(sg(t,3.72,4.3)));if(w>0){const top=Math.round(FY-72*z),bot=Math.round(FY+189*z),y0=Math.min(pt,k>3.4?-45:pt);c.save();c.beginPath();c.rect(90-w,y0,2*w,bot-y0);c.clip();px(c,0,-45,180,top+45,'#0a0604');c.beginPath();c.rect(0,top,180,bot-top);c.clip();pic();c.restore();
    for(const x of[90-w-3,90+w]){const h=Math.round(FY)-y0;px(c,x-1,y0,5,h,INK);px(c,x,y0,3,h,RED[2]);px(c,x,y0,1,h,RED[4]);}}
  if(z<.93)RACK.forEach(([x,y,r])=>{const p=(q>.5?K.pin:K.pinD)[Math.round(cl(lerp(0,5,(z-Z0)/(1-Z0))+r*.4,0,6))];c.drawImage(p,Math.round(90+x*z-p.width/2),Math.round(FY+y*z-p.height+1));});
  // before the lamp: at the back, on the right
  if(o.hint&&t>2.46&&t<ON+.1){const p=K.pinU,[x,y]=RACK[3];px(c,90+x*z-3,FY+y*z-12,7,13,'#0c0505');c.drawImage(p,Math.round(90+x*z-p.width/2),Math.round(FY+y*z-p.height+1));}
  // the other racks, and the pins that fly
  if(t<GO+.1)for(let i=0;i<N;i++){const h=HIT[i];if(h===null)continue;const cx=90+(i-3)*DW;RACK.forEach(([a,b,r],j)=>{const x=cx+a*Z0,y=DY+b*Z0,f=t-h-(3-r)*.022;if(f<0){const p=K.pin[r>1?1:0];c.drawImage(p,Math.round(x-p.width/2),Math.round(y-p.height+1));return;}if(f>.85)return;const vx=(hash(i*10+j,1)-.5)*58,vy=-52-hash(i*10+j,2)*66,yy=y+vy*f+190*f*f;if(yy>y+3&&f>.4)return;const p=K.pinT[Math.floor((f*(3+hash(j,i)*4)+hash(j,3))*8)%8];c.drawImage(p,Math.round(x+vx*f-11),Math.round(yy-14));});}
  // balls
  [0,1,2,4,5,6].forEach((i,n)=>{const h=HIT[i],b=sg(t,h-1.05,h);if(b<=0||t>h+.05)return;const d=1/(lerp(1/7,1,b)),yy=VY+(DY-VY)*d,x=90+(i-3)*DW*d,r=Math.min(4,Math.max(0,Math.round((d-1)*1.15))),p=K.ball[n][r];if(yy>350)return;px(c,x-p.width*.3,yy-1,p.width*.9,2+r*.6,INK);c.drawImage(p,Math.round(x-p.width/2),Math.round(yy-p.height+1));});
  // the foot of the lane comes up last
  const m=Math.round(66*(1-io(sg(t,3.92,IN))));if(m<66){px(c,0,279+m,180,66,'#0a0604');c.drawImage(im,0,279,180,21,0,279+m,180,21);}
  // the crowd: up as each ball lands, up again for the lamp; then they stand aside, left and right, the nearest first
  for(const r of[0,1])for(let i=0;i<(r?5:6);i++){const x=r?[2,48,92,138,184][i]:[-4,31,66,116,150,186][i],p=(i+r*3)%7,tm=lerp(.78,2.22,cl(x/180)),d=t-tm-.03,up=d>0&&d<.62+hash(i,r)*.25||(t>ON+.06&&t<3.42+hash(i,r)*.12),hop=up?Math.abs(Math.sin(cl((d<1?d:t-ON-.06)/.5)*Math.PI))*9:Math.sin(t*2.2+i*2+r);
    const side=x<90?-1:1,far=Math.abs(x-90),a=3.42+(r?0:.1)+far*.0008,m=sg(t,a,a+.72),g=io(m)*.55+m*m*.45,X2=x+side*g*(150-far*.55),Y2=(r?258:214)+Math.round(hash(i,r+20)*9)+g*(r?70:46)-hop-(m>0&&m<1?Math.abs(Math.sin(m*9))*3:0);if(m>=1||Y2>345||X2<-30||X2>210)continue;
    const im=K.who[p][up?1:0];c.drawImage(im,Math.round(X2-27),Math.round(Y2-24));px(c,X2-(r?27:20),Y2+79,r?56:41,200,'#150806');}
}});
})();
