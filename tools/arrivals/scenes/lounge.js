// Harbord Alley: a dark lounge, a pull cord, three lamps, the jukebox warming up. The needle goes down, everything but the jukebox goes dark, and lamp by lamp the room comes on from it and runs toward you down the lane.
(()=>{const A=ARR.A,ID='lounge';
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
const OUT='#140603',GOLD=['#3a1a08','#7a4210','#b8741c','#e0a030','#fcd060','#fff4b8'],WOOD=['#200c06','#38150a','#52230f','#6c3216','#85451f','#a05a2a'],CREAM=['#5a3c28','#8c6a48','#bc9c70','#dcc498','#f4e4bc','#fffbe8'],RED=['#30060a','#58080c','#84100f','#ac1c16','#d83a24','#f47048'];
const board=(g,x0,y0,w,h,bw,m,s)=>g.each(x0,y0,w,h,(x,y)=>{const b=Math.floor(x/bw),u=x-b*bw,k=hash(b,s);if(u===0)return m[0];if(u===1)return m[4];if(u===bw-1)return m[1];const gr=Math.sin(y*.045+k*40+Math.sin(u*.8+k*9)*1.6);return m[gr>.93?1:gr<-.96?3+(k>.6?1:0):k>.66?3:2];});
// the wall: 400 wide (two places to look at), 390 tall
const cup=(H,kind)=>{const g=G(60,H+6),cx=30;
  if(kind<2){const top=Math.round(H*.5);for(const s of[-1,1])for(let a=0;a<60;a++){const q=a/59*Math.PI,x=cx+s*(12+Math.sin(q)*(kind?7:10)),y=8+(1-Math.cos(q))*H*(kind?.13:.15);g.r(x-1,y-1,3,3,GOLD[a<20?4:a<42?3:2]);}
    g.lathe(cx,3,top,pr(kind?[[0,11],[.1,10],[.6,9],[1,2.5]]:[[0,17],[.08,15.5],[.5,14],[.8,9],[1,3]]),GOLD);g.r(cx-(kind?11:17),3,kind?23:35,1,GOLD[5]);g.r(cx-(kind?9:15),4,kind?19:31,1,GOLD[0]);
    g.lathe(cx,3+top,Math.round(H*.2),pr([[0,3],[.4,2],[.55,4],[.7,2],[1,6]]),GOLD);}
  else{for(let a=0;a<40;a++){const q=a/40*Math.PI*2;for(let r=9;r<15;r++)g.p(cx+Math.cos(q)*r,17+Math.sin(q)*r,GOLD[(a+(r>12?1:0))%3===0?2:r<11?3:4]);}g.ell(cx,17,10,10,GOLD[3]);g.ell(cx,17,8,8,RED[2]);g.lathe(cx,10,15,v=>PIN(v)*2.1,CREAM);g.lathe(cx,31,Math.round(H*.7)+3-31,pr([[0,3],[.4,2],[.6,4],[1,6]]),GOLD);}
  const b=3+Math.round(H*.7);g.lathe(cx,b,3,()=>9,GOLD);g.r(cx-11,b+3,23,H-b+3,WOOD[1]);g.r(cx-11,b+3,23,1,WOOD[4]);g.r(cx-11,b+4,2,H-b+2,WOOD[3]);g.r(cx-6,b+6,13,4,GOLD[3]);g.r(cx-6,b+6,13,1,GOLD[5]);return g.edge(OUT);};
const shoe=(g,x,y)=>{for(let k=0;k<2;k++){const a=x+k*9;g.poly([[a,y],[a+4,y],[a+5,y+3],[a+9,y+5],[a+9,y+8],[a,y+8]],RED[3]);g.r(a,y,2,8,CREAM[3]);g.r(a+5,y+3,2,2,CREAM[4]);g.r(a,y+7,9,1,CREAM[1]);g.r(a,y+8,9,1,OUT);}};
const crest=()=>{const g=G(108,108),c=53.5;g.each(0,0,108,108,(x,y)=>{const r=Math.hypot(x-c,y-c),a=(x-c+y-c)/r;if(r>53)return;if(r>51.5)return OUT;if(r>45)return r>50||r<46?GOLD[a<0?3:1]:GOLD[a<-1.1?5:a<-.4?4:a<.5?3:a<1.1?2:1];if(r>44)return OUT;return r>41&&a<0?RED[1]:RED[(x*3+y)%29===0?3:2];});
  for(const s of[-1,1])for(let k=0;k<4;k++){const y=36+k*9,L=22-Math.abs(k-1.2)*3;g.r(s<0?40-L:67,y,L,5,CREAM[3]);g.r(s<0?40-L:67,y,L,1,CREAM[5]);g.r(s<0?40-L:67,y+4,L,1,CREAM[1]);g.r(s<0?40-L:67,y+5,L,1,RED[0]);}
  const p=G(50,84);p.lathe(25,3,77,v=>PIN(v)*9.6,CREAM);p.each(0,20,50,11,(x,y,o)=>o&&(y-20)%6<4?RED[x<20?4:x<30?3:2]:undefined);p.edge(OUT);g.put(p,28,12);return g;};
const shade=(R)=>{const g=G(R*2+4,Math.round(R*.95)+8),cx=R+1.5,h=Math.round(R*.62);g.r(cx-2,0,5,5,GOLD[2]);g.lathe(cx,4,h,v=>4+(R-4)*Math.sqrt(Math.sin(v*Math.PI/2)),GOLD);g.r(cx-R,4+h,R*2+1,2,GOLD[1]);return g.edge(OUT);};
const JW=140,JH=250,JX=70,JY=66,R0=64;
const juke=on=>{const g=G(JW,JH);
  g.each(0,0,JW,JH-8,(x,y)=>{const dx=x-JX+.5,up=y<JY,r=up?Math.hypot(dx,y-JY):Math.abs(dx),e=R0-r,a=up?(dx*.7+(y-JY)*.9)/R0:(dx>0?.65:-.6);if(e<0)return;if(e<1.5)return OUT;
    if(e<6)return GOLD[e<2.5?2:a<-.5?(e<4?5:4):a<.2?(e<4?4:3):(e<4?3:2)];if(e<7)return OUT;
    if(e<18){const u=(e-7)/11,T=on?['#b43c08','#e87818','#fcb838','#fff0a0','#fff8d0']:['#2c140c','#4a2a1c','#6c4830','#8c6a4c','#a88864'],i=u<.12?0:u<.3?1:u<.42?3:u<.55?4:u<.72?2:u<.88?1:0;return Math.round(y+(up?Math.atan2(dx,1)*0:0))%26===0&&!up?GOLD[1]:T[i];}
    if(e<19)return OUT;if(e<24)return RED[a<-.3?(e<21?5:4):e<21?3:2];if(e<25)return OUT;
    // inside: a mirrored fan behind the record
    if(y<JY+46){const q=Math.atan2(y-(JY+34),dx),k=Math.floor((q+7)*4.2)&1,rr=Math.hypot(dx,y-JY-34);return on?(rr<18?'#fff0a0':k?'#f0a030':'#c86a18'):(k?'#3a1c0e':'#2a120a');}
    return '#1a0805';});
  // the record shelf
  g.r(JX-39,JY+44,78,2,GOLD[on?4:2]);
  // the band of titles
  const by=JY+48;g.r(2,by-2,JW-5,26,OUT);g.each(3,by,JW-7,22,(x,y)=>{const v=y-by;return v<2?RED[5]:v<4?RED[4]:v>19?RED[1]:RED[3];});for(let k=0;k<6;k++){const X=JX-37+k*13;g.r(X-1,by+4,12,14,OUT);g.r(X,by+5,10,12,CREAM[on?5:3]);for(let j=0;j<4;j++)g.r(X+1,by+6+j*3,5+(k*7+j*5)%4,1,j&1?RED[3]:'#5a3c28');}
  for(const s of[0,1]){const X=s?JW-28:7;for(let k=0;k<3;k++){g.r(X+k*6,by+6,5,9,OUT);g.r(X+k*6,by+6,4,8,GOLD[4]);g.r(X+k*6,by+6,4,2,GOLD[5]);}}
  // the grille
  const gy=by+25,gb=JH-14;g.each(JX-38,gy,77,gb-gy,(x,y)=>{const dx=x-JX+.5,v=y-gy,a=Math.abs(dx);if(a>37||v<1||y>gb-2)return OUT;const w=36-Math.max(0,(v-60)*.25);const l=(x+y)%10,m=((x-y)%10+10)%10;if(a<3)return GOLD[a<1?5:3];if(Math.abs(a-20)<1.5&&v>4)return GOLD[3];if(l<2||m<2)return l===0||m===0?GOLD[on?4:3]:GOLD[1];return on?RED[2]:RED[0];});
  g.ell(JX,gy+20,12,12,OUT);g.ell(JX,gy+20,11,11,(x,y)=>GOLD[(x+y-JX-gy-20)<-6?5:(x+y-JX-gy-20)<5?4:2]);g.ell(JX,gy+20,8,8,RED[3]);{const p=G(12,18);p.lathe(6,1,15,v=>PIN(v)*2,CREAM);g.put(p,JX-6,gy+11);}
  g.r(3,JH-16,JW-7,12,OUT);g.each(4,JH-15,JW-9,10,(x,y)=>GOLD[(y-JH+15)<2?4:(y-JH+15)<6?2:1]);g.r(10,JH-5,14,5,OUT);g.r(JW-26,JH-5,14,5,OUT);return g;};
const build=()=>{const K={},g=G(400,390),Y=45;
  board(g,0,0,400,300,17,WOOD,3);
  // the beam at the top, the rail, the panels below it, the floor
  g.r(0,0,400,13,WOOD[1]);g.r(0,11,400,2,WOOD[4]);g.r(0,13,400,2,WOOD[0]);g.each(0,15,400,4,(x,y,o)=>(x+y)&1?WOOD[1]:undefined);
  g.r(0,300,400,6,WOOD[4]);g.r(0,300,400,1,WOOD[5]);g.r(0,305,400,2,OUT);
  g.each(0,307,400,45,(x,y)=>{const u=x%50,v=y-307;if(u<6)return u===0?WOOD[4]:WOOD[2];if(u===6||v===4||u===49||v===40)return WOOD[0];if(v<4||v>40)return WOOD[2];return u===7||v===5?WOOD[0]:u===48||v===39?WOOD[4]:WOOD[u>12&&u<43&&v>10&&v<34?3:2];});
  g.each(0,352,400,38,(x,y)=>{const v=y-352,sp=26+v*1.2,u=((x-200)/sp+20),b=Math.floor(u);return v<1?OUT:(u-b)*sp<1?WOOD[1]:hash(b,Math.floor(v/13+b*.4))>.5?WOOD[4]:WOOD[3];});
  const S=(s,x,y,sh=3)=>{s.d.forEach((v,i)=>{if(v){const X=x+i%s.w+sh,Yy=y+(i/s.w|0)+sh+1,o=g.at(X,Yy);if(o)g.p(X,Yy,mix(o,'#0c0403',.62));}});g.put(s,x,y);};
  // the name, carved and gilded, on a board of its own
  const nb=G(172,34);nb.each(1,1,170,32,(x,y)=>{const c=Math.min(x-1,170-x,y-1,32-y);if((x<5||x>166)&&(y<5||y>28)&&Math.hypot(x<5?5-x:x-166,y<5?5-y:y-28)>4.6)return;return c<1?GOLD[1]:c<3?GOLD[y<5||x<4?4:2]:c<4?OUT:RED[(y*5+x*2)%31===0?2:1];});nb.edge(OUT);S(nb,4,Y+31);K.board=nb.cv();
  S(crest(),36,Y+72);
  // trophies on a shelf, shoes under it
  const sy=Y+236;g.r(6,sy,168,5,WOOD[5]);g.r(6,sy,168,1,'#c88040');g.r(6,sy+5,168,2,OUT);g.each(8,sy+7,164,12,(x,y,o)=>mix(o,'#0c0403',.6));
  S(cup(54,0),0,sy-59);S(cup(66,1),60,sy-71);S(cup(56,2),120,sy-61);
  // the second place: gold records and the jukebox
  for(const[X,Yy,R]of[[206,Y+66,13],[206,Y+106,13],[374,Y+66,13],[374,Y+106,13]]){const f=G(36,40);f.r(1,1,34,38,WOOD[0]);f.r(2,2,32,36,WOOD[5]);f.r(4,4,28,32,OUT);f.ell(17.5,19,11,11,(x,y)=>GOLD[(Math.round(Math.hypot(x-17.5,y-19))%3?3:2)+((x-17)*(y-19)<-10?1:0)]);f.ell(17.5,19,3,3,RED[3]);f.p(17,19,OUT);S(f,X-18,Yy-18);}
  g.each(222,Y+290,136,18,(x,y,o)=>((x-290)/70)**2+((y-Y-300)/9)**2<1?mix(o,'#0c0403',.7):undefined);
  S(juke(0),290-JX,Y+298-JH,4);K.wall=g.cv();{const j=juke(1);K.on=j.cv();j.d.forEach((v,i)=>{if(v)j.d[i]='#8a6048';});K.jm=j.cv();}
  K.shade=shade(30).cv();{const dk=R=>{const q=shade(R);q.d.forEach((v,i)=>{if(v)q.d[i]=mix(v,'#160c12',.8);});return q.cv();};K.shd=dk(30);K.shD=[13,17,23,31].map(dk);}K.pull=(()=>{const q=G(9,15);q.lathe(4,1,12,pr([[0,1],[.3,1.5],[.8,3.4],[1,2]]),GOLD);return q.edge(OUT).cv();})();
  // light: an oval pool under a lamp, in hard steps
  const pool=(w,h,cx,cy,rx,ry,cols,cone)=>A.paint(ID+'pool'+w+h+rx,w,h,(x,y)=>{const d=Math.hypot((x-cx)/rx,(y-cy)/ry);let v=cl(1.25*(1-d));if(cone&&y<cy){const u=Math.abs(x-cx)/(22+(y-cone)*.9);if(y<cone)return;const k=(y-cone)/(cy-cone);v=Math.min(1,cl(1.6*(1-u))*.9*(1-k*k*k)+v*Math.min(1,k*2.2)*(.5+.5*k*k*k));}return ramp(cols,v,x,y);});
  const WARM=['#000000','#38200e','#7a4c28','#b88450','#e8c08c','#fff0d0'];
  K.lamp=pool(240,330,120,150,118,170,WARM,46);K.jl=pool(240,360,120,170,118,176,['#000000','#3c1808','#7c3810','#c06c28','#f0a860','#ffe0b0']);
  K.jg=pool(120,60,60,60,58,56,['#000000','#3c1c0c','#70381a','#a05c30']);
  // the front of the bar, close to us: glasses and bottles against the light
  const f=G(420,86);f.r(0,58,420,28,'#0a0403');f.r(0,58,420,2,'#4a220e');f.r(0,60,420,1,'#241008');const bot=(x,h,w,n)=>{f.lathe(x,58-h,h,pr([[0,n],[.3,n],[.42,w],[1,w]]),['#0a0403','#0a0403','#120705','#1c0c08','#2c150c','#7a4420']);},gl=(x)=>{f.lathe(x,30,12,pr([[0,8],[1,1,1]]),['#0a0403','#120705','#1c0c08','#2c150c','#3a1c10','#7a4420']);f.r(x,42,1,14,'#4a2814');f.r(x-5,56,11,2,'#4a2814');};
  bot(16,50,7,2);bot(34,40,8,3);gl(150);gl(172);bot(214,46,7,2);bot(394,52,7,2);bot(376,38,9,3);K.bar=f.cv();
  // the room above the lane: the wall goes up, then the ceiling comes out over our heads with its lamps. 180 x 300, its bottom edge is the top of the painting
  const u=G(180,300);u.each(0,240,180,60,(x,y)=>{return y<243?WOOD[0]:y<247?WOOD[5]:y<249?WOOD[1]:x%15===0?'#5c2a12':'#73371a';});
  u.each(0,0,180,240,(x,y)=>{const v=240-y,z=34/(34+v)*1,s=1/z,b=Math.floor((x-90)/(9*s)+50),fr=((x-90)/(9*s)+50-b)*9*s;return fr<1?WOOD[0]:hash(b,Math.floor((1-z)*9+b*.3))>.55?WOOD[2]:WOOD[1];});
  for(let k=1;k<7;k++){const z=1-k*.128,v=34/z-34,h=Math.round(4/z),y=240-Math.round(v);u.r(0,y-h,180,h,WOOD[3]);u.r(0,y-h,180,1,WOOD[1]);u.r(0,y-1,180,1,WOOD[5]);u.r(0,y,180,Math.max(1,h>>1),WOOD[0]);}
  K.up=u.cv();K.sh=[13,17,23,31].map(r=>shade(r).cv());K.lp=[34,48,66,92].map((r,i)=>pool(r*2,Math.round(r*1.7),r,Math.round(r*.7),r,Math.round(r*.9),['#000000','#3a200e','#80502a','#c08c54','#ffe4b0']));
  K.name=k=>k;return K;};
const LAMPS=[[1,-112,34],[0,-84,146],[2,-150,142],[3,-206,40]];
ARR.add(ID,{len:5.1,brief:3.05,stillAt:1.35,marks:{pull1:.36,click1:.45,pull2:.86,click2:.95,pan:1.5,tubes:2.0,bubbles:2.1,record_drop:2.62,arm:2.62,needle:3.0,music:3.02,room:3.26,lamp1:3.3,lamp2:3.5,lamp3:3.7,lamp4:3.9,tilt:3.72,lane1:4.16,lane2:4.32,lane3:4.48,lane4:4.64,lane5:4.8},cues:[],
draw(c,t,o){const K=A.keep(ID,build);
  if(t<3.26){
    const cam=lerp(0,200,io(sg(t,1.5,2.3))),on1=t>=.45?(t<.5?.55:t<.54?.25:1):0,on2=t>=.95?(t<1?.5:t<1.04?.25:1):0,sw=(a,b)=>t<b?0:Math.sin((t-b)*6.5)*Math.exp(-(t-b)*1.1)*a,s1=sw(2.5,.45),s2=sw(2,.95);
    c.drawImage(K.wall,-Math.round(cam),-45);
    if(cam<180)A.name(c,o.name,90-cam,51,23,GOLD[3+(t>.5?1:0)],'#2a0806');
    // the jukebox: light climbs its tubes
    const jx=290-JX-cam,jy=298-JH,w=io(sg(t,2.0,2.5));
    if(w>0){const top=Math.round(lerp(JH-14,0,w));c.save();c.beginPath();c.rect(Math.round(jx),jy+top,JW,JH-top);c.clip();c.drawImage(K.on,Math.round(jx),jy);c.restore();
      if(w<1){px(c,jx+8,jy+Math.max(top,30),10,2,'#fff8d0');px(c,jx+JW-20,jy+Math.max(top,30),10,2,'#fff8d0');}
      for(let i=0;i<26;i++){const s=((hash(i,1)+t*(.22+hash(i,2)*.2))%1),L=JH-14-JY,D=L+88,q=s*D;if(q>w*D)continue;const sd=i&1?1:-1,r=R0-12.5+Math.sin(t*5+i)*2.6;let x,y;if(q<L){x=JX+sd*r;y=JH-14-q;}else{const a=(q-L)/88*Math.PI/2;x=JX+sd*Math.cos(a)*r;y=JY-Math.sin(a)*r;}const b=hash(i,3)>.6?2:1;px(c,jx+x-1,jy+y,b,b,'#fffbe8');if(b>1)px(c,jx+x-1,jy+y+2,1,1,'#fcb838');}}
    // the record and the arm
    {const x=jx+JX,y=jy+JY+36,d=-26+26*Math.pow(sg(t,2.2,2.62),2.2),hop=t>2.62?-Math.abs(Math.sin((t-2.62)*17))*3*Math.exp(-(t-2.62)*11):0,rec=(yy,sp)=>{A.keep(ID+'rec',()=>{const g=G(60,22);g.ell(29,12,28,8,'#050202');g.ell(29,10,28,8,'#1c100e');g.ell(29,10,25,7,'#0c0605');g.ell(29,10,20,5.4,'#1c100e');g.ell(29,10,18,4.9,'#0c0605');g.ell(29,10,9,2.8,RED[4]);g.ell(29,10,8,1.6,RED[3]);g.p(29,10,OUT);return g.cv();});c.drawImage(A.keep(ID+'rec'),Math.round(x-29),Math.round(yy-10));const a=sp*9,q=Math.cos(a)*20,z=Math.sin(a)*5.5;px(c,x+q-1,yy+z-1,3,1,'#8a5a48');px(c,x-q-1,yy-z-1,3,1,'#5a3428');};
      px(c,x-1,y-34,2,36,GOLD[w>.6?3:1]);px(c,x-22,y+4,44,3,GOLD[w>.6?3:1]);px(c,x-22,y+7,44,1,OUT);rec(y+d+hop,t>3?t-3:0);
      const a=lerp(-1.25,-2.75,back(sg(t,2.62,3.0),.8)),ax=x+33,ay=y-6;for(let i=0;i<30;i++)px(c,ax+Math.cos(a)*i,ay-Math.sin(-a)*i*.36*-1+(t<3.0?-3:0),2,2,i>26?RED[4]:GOLD[i<4?2:5]);px(c,ax-2,ay-3,5,15,OUT);px(c,ax-1,ay-2,3,14,GOLD[w>.6?4:2]);px(c,ax-3,ay-6,7,5,OUT);px(c,ax-2,ay-5,5,3,GOLD[w>.6?5:3]);}
    // shine across the gold as the second lamps come on
    if(t>.95&&t<1.55){const X=lerp(-10,200,sg(t,.98,1.5));for(const[a,b]of[[30,180],[90,168],[150,176]]){const d=Math.abs(a-X);if(d<15){const q=d<7?3:2;for(let i=-q;i<=q;i++){px(c,a-cam-9+i,b+9,1,1,'#ffffff');px(c,a-cam-9,b+9+i,1,1,'#ffffff');}}}}
    if(o.hint&&t>1.12&&t<1.48){const b=1-io(sg(t,1.2,1.4)),X=30-cam,Y=192;for(let i=-10;i<=10;i++){const k=Math.sqrt(1-(i/12)**2),y=Y+Math.round((1-k)*-9*b);px(c,X+i,Y+4,1,3,'#b8741c');px(c,X+i,y,1,2,'#e8301c');}}
    // light
    const beat=t>3.02?.94+.06*Math.cos((t-3.02)*18):1,dm=1-Math.round(sg(t,3.03,3.23)*6)/6;SH.start(t<.45?'#1a1220':on2?mix('#1c1220','#4a3034',dm):'#30202a');
    SH.add(K.lamp,-30-cam+s1*2,-35,on1*dm);if(on2){SH.add(K.lamp,-126-cam+s2*2,-25,on2*.85*dm);SH.add(K.lamp,72-cam-s2*2,-28,on2*.8*dm);SH.add(K.lamp,170-cam-s2*2,-35,on2*.75*(1-.4*w)*dm);}if(w>0){SH.add(K.jl,170-cam,0,w*beat);SH.add(K.jm,jx,jy,w);}SH.lay(c);
    // the lamps, nearer than the wall
    const f=cam*1.22;for(const[X,L,on,s]of[[90,-15,on1,s1],[-6,-5,on2,s2],[192,-8,on2,-s2],[350,-15,on2,s2]]){const x=X-f+s*2.4;if(x<-34||x>214)continue;for(let y=-45;y<L;y+=3)px(c,X-f+(x-X+f)*(y+60)/(L+60),y,2,3,on?'#5a3010':'#140a0a');const ON=on&&dm>.5;c.drawImage(ON?K.shade:K.shd,Math.round(x-32),L);if(ON){px(c,x-20,L+23,41,3,'#fff4b8');px(c,x-13,L+26,27,2,'#fffbe8');px(c,x-24,L+23,4,2,'#fcd060');px(c,x+21,L+23,4,2,'#fcd060');}}
    // the cord we pull: down, click, and it springs back
    {const pl=(a)=>t<a?0:t<a+.09?eo((t-a)/.09)*13:13*Math.exp(-(t-a-.09)*9)*Math.cos((t-a-.09)*22),d=pl(.36)+pl(.86),x=128-f+Math.sin(t*2.6+1)*2.4*Math.exp(-t*.4)+s1,L=134+d;if(x>-8){for(let y=-45;y<L;y+=3)px(c,128-f+(x-128+f)*(y+45)/(L+45),y,1,3,on1?'#fcd060':'#8a6a50');c.drawImage(K.pull,Math.round(x-4),Math.round(L));if(!on1&&t<.4)px(c,x-1,L+5,1,3,'#fff4b8');}}
    // dust in the light, then the bar
    if(on1&&dm>.5)for(let i=0;i<14;i++){const z=.8+hash(i,7)*.6,x=((hash(i,5)*240-cam*z+t*4*(hash(i,6)-.5))%240+240)%240-30,y=20+((hash(i,8)*230+t*5*z)%230);if(Math.sin(t*2+i*2)>-.2)px(c,x,y,1,1,'#e8b870');}
    c.drawImage(K.bar,-Math.round(cam*1.2),271);return;}
  // the room, dark but for the jukebox at its far end; the lamps come on from there, over our heads, then down the lane
  const u=io(sg(t,3.72,4.62)),off=Math.round(lerp(214,0,u)),F=[3.5,3.3,3.7,3.9],lit=F.reduce((n,f)=>n+(t>=f?1:0),0),JB=163;
  c.save();c.translate(0,off);A.lane(c,o);c.drawImage(K.up,0,-300);for(const x of[23,88,149])px(c,x,-60,1,60,OUT);
  c.drawImage(K.board,2,-52);A.name(c,o.name,90,-35,23,GOLD[4],'#2a0806');
  // light on the wall, in steps; the jukebox is its own
  if(t<3.72){const k=A.keep(ID+'w'+lit,()=>A.paint(ID+'wl'+lit,180,128,(x,y)=>{const Y=y-60,d=Math.hypot((x-JB)/60,(Y-28)/58),a=Math.hypot((x-150)/92,(Y+30)/70),b=Math.hypot((x-40)/92,(Y+30)/70);let v=cl(1.3-d*1.15);if(lit>0)v=Math.max(v,cl(1.35-a*.9));if(lit>1)v=Math.max(v,cl(1.35-b*.9));if(lit>2)v=1;return Math.abs(x-JB)<17&&Y>9&&Y<47?'#ffffff':ramp(['#241820','#4c3034','#8c5c48','#d09870','#ffffff'],v,x,y);}));c.save();c.globalCompositeOperation='multiply';c.drawImage(k,0,-60);c.restore();}
  const st=[4.16,4.32,4.48,4.64,4.8],yy=[68,96,140,190,244,300];let fy=46;st.forEach((a,i)=>{fy=lerp(fy,yy[i+1],eo(sg(t,a,a+.16)));});
  if(fy<300){const k=A.keep(ID+'fall',()=>A.paint(ID+'fallp',180,40,(x,y)=>thr(x,y)<(y+1)/40?(y>18&&thr(x+2,y+1)<(y-14)/26?'#3c2a40':'#7c5c58'):null));c.save();c.globalCompositeOperation='multiply';c.beginPath();c.rect(0,68,180,300);c.clip();c.drawImage(k,0,Math.round(fy)-20);px(c,0,Math.round(fy)+20,180,300,'#3c2a40');c.restore();}
  c.restore();
  // the ceiling's light and its lamps
  if(off>-45){SH.start('#ffffff');const q=A.keep(ID+'-sheet').getContext('2d'),h=Math.max(0,off-60+45);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle='#30202a';q.fillRect(0,0,180,h);q.globalCompositeOperation='lighter';q.save();q.beginPath();q.rect(0,0,180,h);q.clip();LAMPS.forEach(([s,y,x],i)=>{const on=t>=F[i]?(t<F[i]+.05?.5:1):0;if(!on)return;const im=K.lp[s];q.globalAlpha=on;q.drawImage(im,Math.round(x-im.width/2),Math.round(y+off-im.height*.2)+45);});q.globalAlpha=1;q.drawImage(K.jg,JB-60,off-60-34+45);q.restore();SH.lay(c);}
  LAMPS.forEach(([s,y,x],i)=>{const on=t>=F[i],im=K.sh[s],r=[13,17,23,31][s],Y=y+off,X=x+(on?Math.sin((t-F[i])*7)*Math.exp(-(t-F[i])*1.4)*(1+s):0);if(Y>330||Y<-90)return;px(c,x,Y-14-s*8,1+(s>>1),15+s*8,OUT);c.drawImage(on?im:K.shD[s],Math.round(X-r-1.5),Math.round(Y));if(on){const b=Y+4+Math.round(r*.62);px(c,X-r*.7,b,r*1.4,2,'#fff4b8');px(c,X-r*.45,b+2,r*.9,1+(s>>1),'#fffbe8');}});
  // what is above the lane goes back into the dark
  const d=sg(t,4.5,4.95);if(d>0){const n=Math.ceil(d*5);mul(c,['#ffffff','#a08890','#5a4850','#30242a','#180e12','#0a0604'][n],0,-45,180,45+off);if(d>=1)px(c,0,-45,180,45,'#0a0604');}
  if(off<45)px(c,0,300+off,180,45,'#0a0604');}});
})();
