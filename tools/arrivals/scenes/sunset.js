// Riverdale Alley: a rooftop at the end of the day. The sun comes down onto the city, the windows light, the lamps over the painted wall come on; then we draw back and it was the alley's big window.
(()=>{const A=ARR.A,ID='sunset';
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
const INK='#1c1018',SKY=['#3c1c64','#52205e','#72245c','#981c50','#b81c48','#d03040','#e44834','#f07030','#f89838'],BR=['#2a1020','#3c1626','#54202c','#6c2a30','#843838','#a04a40'];
const SX=88,SY0=70,SY1=178,HOR=206;
const tow=(g,x,w,base,h,k)=>{const y=base-h;g.r(x,y,w,h,k);if(w>12){g.r(x+3,y-5,w-6,5,k);if(w>18){g.r(x+6,y-11,w-12,6,k);g.r(x+(w>>1),y-24,2,14,k);}}else g.r(x+2,y-3,3,3,k);};
const build=()=>{const K={};
  // far, middle and near rows of the city. The windows are lists, so they can come on one by one
  const city=(seed,w,base,lo,hi,c0,c1,gap)=>{const g=G(w,200),W=[];let x=-4,i=0;while(x<w){const bw=10+Math.floor(hash(i,seed)*22),h=lo+Math.floor(hash(i,seed+1)**1.6*(hi-lo));tow(g,x,bw,base,h,c0);for(let j=base-h+1;j<base;j++)g.p(x+bw-1,j,c1);g.each(x,base-h,1,h,()=>c1);if(gap)for(let yy=base-h+4;yy<base-4;yy+=gap+1)for(let xx=x+3;xx<x+bw-3;xx+=gap)if(hash(xx*7+yy,seed+3)>.62)W.push([xx,yy,hash(xx+yy*9,seed+4)]);x+=bw+(hash(i,seed+5)>.7?3:0);i++;}g.r(0,base,w,200-base,c0);return{cv:g.cv(),W};};
  K.far=city(11,230,150,10,44,'#963058','#a83c5c',0);K.mid=city(23,230,150,16,66,'#64204e','#742856',5);
  {const g=G(230,200);const near=city(37,230,150,14,40,INK,'#30162a',4);K.near=near;}
  // the tall one from the painting, with its beacon
  {const g=G(40,150),k=INK;g.r(17,0,3,30,k);g.r(14,24,9,10,k);g.r(10,34,17,20,k);g.r(6,48,25,102,k);g.r(3,74,31,76,k);g.r(0,100,38,50,k);g.r(33,75,1,75,'#381a30');g.r(30,49,1,26,'#381a30');K.tall=g.cv();K.tw=[];for(let y=40;y<148;y+=8)for(let x=10;x<30;x+=7)if(hash(x,y)>.3)K.tw.push([x,y,hash(x*3,y)]);}
  // clouds: flat bars with a lit under edge
  const cloud=(w,s)=>{const g=G(w,16);for(let j=0;j<4;j++){const a=hash(j,s)*w*.35,b=w*(.45+hash(j,s+1)*.5);g.r(a,3+j*3,b-a+j*3,3,j<2?'#8c2858':'#c83850');g.r(a+4,5+j*3,b-a-6,1,j<2?'#b83058':'#f06848');}return g.cv();};
  K.cl=[cloud(76,1),cloud(56,5),cloud(90,9),cloud(40,13)];
  K.sun=r=>0;K.sung=A.paint(ID+'sun',95,95,(x,y)=>{const d=Math.hypot(x-47,y-47);if(d>46.5)return null;const v=(y-47)/47;return d>45?'#fcb040':v>.62?'#f88828':v>.3?((y%6<2)?'#f88828':'#fcb030'):v>.05?(y%7<1?'#fcb030':'#fccc40'):'#fcd850';});
  // light round the sun, in rings
  K.halo=A.paint(ID+'halo',220,220,(x,y)=>{const d=Math.hypot(x-110,y-110)/108;return d<1&&(1-d)*.95>thr(x,y)?(d<.62?'#fc9030':'#f06038'):null;});
  // the river under the city
  // our own roof: a brick wall with the name painted on it, and a water tower
  {const w=180,h=220,g=G(w,h);
    // the wall: x 12 to 180, a stepped top with a stone cap
    const top=x=>x<28?46:x<52?34:x<140?22:x<164?34:46;
    g.each(8,0,172,h,(x,y)=>{const T=top(x);if(y<T)return;if(y<T+5)return y===T?'#d8785c':y<T+3?'#9c4a48':BR[0];const row=Math.floor((y-22)/5),v=(y-22)%5,off=row&1?5:0,b=Math.floor((x+off)/10),u=(x+off)%10;if(v===4||u===9)return BR[0];const k=hash(b,row+7);return v===0&&k>.5?BR[4]:BR[k>.86?4:k>.5?3:k>.16?2:1];});
    g.each(8,46,3,h,()=>'#c86050');g.each(8,46,1,h,()=>INK);
    // the painted sign: old white paint, thin in places
    g.each(20,50,152,74,(x,y,o)=>{const e=Math.min(x-20,171-x,y-50,123-y);const m=o===BR[0];if(e<2)return m?'#a88868':'#e8cc9c';if(e<4)return o;return hash(x>>1,y>>1)>.93?o:m?'#3c1230':hash(x>>2,y>>1)>.88?'#6c1c40':'#581838';});
    // bricked-up window and pipe
    for(const X of[34,100]){g.r(X,140,26,40,INK);g.r(X+2,142,22,36,'#3c1626');g.r(X+12,142,2,36,INK);g.r(X+2,158,22,2,INK);g.r(X-2,180,30,4,'#9c4a48');g.r(X-2,180,30,1,'#d8785c');}
    g.r(173,46,5,h,INK);g.r(174,46,2,h,'#84404c');for(let y=60;y<h;y+=34)g.r(171,y,9,3,INK);
    K.gable=g.cv();}
  {const g=G(74,190),c=36,P=['#1c1018','#2c1622','#40202c','#5a2c34','#7c3c3c','#b85c48'];
    for(const x of[12,60]){g.ln(x+(x<36?4:-4),84,x,190,INK,4);}g.r(33,84,5,106,INK);for(let k=0;k<3;k++){const y=96+k*32;g.ln(14,y,58,y+26,INK,2);g.ln(58,y,14,y+26,INK,2);g.r(12,y+28,50,3,INK);}
    g.r(6,80,61,6,INK);g.r(6,80,61,1,'#b85c48');
    g.lathe(c,28,52,()=>25,P);g.each(11,28,51,52,(x,y,o)=>{if(!o)return;if((y-28)%13===10)return INK;if((y-28)%13===9)return P[4];return (x-11)%5===0?P[0]:undefined;});
    g.poly([[36.5,2],[67,29],[6,29]],(x,y)=>{const u=(x-36.5)/Math.max(1,(y-2)*1.12);return u<-.75?P[4]:u<-.3?P[5]:u<.1?P[4]:u<.5?P[3]:P[2];});g.r(6,28,61,2,INK);g.r(36,0,1,4,INK);
    g.r(44,60,2,130,'#5a2c34');g.r(50,60,2,130,'#5a2c34');for(let y=62;y<190;y+=5)g.r(44,y,8,1,'#7c3c3c');
    K.tower=g.edge(INK).cv();}
  // a bent-neck lamp over the painted wall
  {const g=G(22,20);g.r(9,16,2,4,INK);g.ln(10,17,10,6,'#40202c',2);g.ln(10,5,4,3,'#40202c',2);g.lathe(6,3,6,pr([[0,2],[1,6,1]]),['#1c1018','#2c1622','#40202c','#5a2c34','#a84c44','#d8785c']);K.goose=g.edge(INK).cv();}
  K.pool=A.paint(ID+'gp',120,90,(x,y)=>{const u=Math.abs(x-60)/(12+y*.62),v=y/90;return u<1?ramp(['#000000','#3c2008','#84501c','#d09040'],(1-u*u)*(1-v)*1.35,x,y):null;});
  const bird=k=>{const g=G(13,9);[[[0,1],[3,3],[6,5],[9,3],[12,1]],[[0,4],[3,3],[6,4],[9,3],[12,4]],[[1,8],[3,5],[6,3],[9,5],[11,8]]][k].forEach((p,i,a)=>{if(i)g.ln(a[i-1][0],a[i-1][1],p[0],p[1],INK,i===2||i===3?2:1);});return g.cv();};K.bird=[0,1,2].map(bird);
  {const g=G(9,8);g.ell(4,4,3,2,INK);g.r(1,1,3,3,INK);g.r(6,5,3,1,INK);K.sit=g.cv();}
  // the window's own timber, for drawing back through it
  K.tim=A.paint(ID+'tim',180,60,(x,y)=>y<2?'#8a4a2c':y<4?'#b8683c':y>57?'#0c0604':(y%14===0?'#2a140c':Math.sin(x*.09+Math.floor(y/14)*3)>.8?'#5c3018':'#4a2614'));
  return K;};
const LIT=['#f8b030','#fcd860','#f07030'];
// the whole view, 180 by 390, at a moment
const view=(c,t,o,K)=>{const s=io(sg(t,.15,2.35)),sy=lerp(SY0,SY1,s),g=s*.9;   // g: how far the evening has gone
  // sky: the flat bars of the painting, coming down as the light goes
  const hs=[-45,-14,14,40,66,92,116,140,164];for(let i=0;i<9;i++){const y=hs[i]+i*0-(1-g)*(26-i*1.5);const a=SKY[i],k=Math.min(8,i+1);px(c,0,i?y:-45,180,260-y,mix(SKY[k],a,.35+.65*g));}
  for(let i=1;i<9;i++){const y=Math.round(hs[i]-(1-g)*(26-i*1.5));for(let x=0;x<180;x+=2){px(c,x+(y&1),y-1,1,1,mix(SKY[Math.min(8,i+1)],SKY[i],.35+.65*g));px(c,x+(~y&1),y-3,(x>>1)%2,1,mix(SKY[Math.min(8,i+1)],SKY[i],.35+.65*g));}}
  if(g>.5)for(let i=0;i<16;i++)if(hash(i,71)<(g-.5)*2.4&&Math.sin(t*3+i*2)>-.7)px(c,hash(i,72)*180,-44+hash(i,73)*66,1,1,'#fcd8a0');
  c.drawImage(K.halo,SX-110,Math.round(sy)-110);c.drawImage(K.sung,SX-47,Math.round(sy)-47);
  [[-10,22,3.4,0],[112,2,2.2,1],[80,64,4.6,2],[14,108,5.8,3],[140,118,5,1]].forEach(([x,y,v,k])=>c.drawImage(K.cl[k],Math.round(x+t*v),y));
  // the city: three rows, sinking at three speeds as we rise a little on our heels
  const up=(1-s);
  const row=(R,y,x,cols,a,b)=>{c.drawImage(R.cv,x,y);for(const[wx,wy,h]of R.W){const at=a+(wx/230*.55+h*.45)*(b-a);if(t>at)px(c,wx+x,wy+y,2,t<at+.07?1:2,cols[h>.8?2:h>.45?1:0]);}};
  row(K.far,Math.round(56+up*4),-20,LIT,9,9);row(K.mid,Math.round(66+up*8),-30,['#e87038','#f8a040','#d04848'],1.0,2.7);
  c.drawImage(K.tall,137,Math.round(76+up*12));for(const[x,y,h]of K.tw){const at=1.0+(y/150*.4+h*.6)*1.2;if(t>at)px(c,137+x,y+Math.round(76+up*12),2,3,LIT[h>.6?1:0]);}if(t>1.6&&(t*1.3)%1<.5){px(c,154,Math.round(75+up*12),3,2,'#f83048');}
  row(K.near,Math.round(76+up*12),-14,LIT,.8,2.5);
  // the river: the sun's road on it, broken by the current
  const ry=Math.round(HOR+up*12);px(c,0,ry,180,140,'#54205a');for(let y=0;y<50;y++){const Y=ry+y,k=y/50;const w=Math.max(2,(16+y*.5)*(.5+.5*Math.sin(y*1.7+t*3.1+hash(y,3)*6)));if(y%2===0||hash(y,5)>.5){px(c,SX-w+Math.sin(y*.9+t*2)*3,Y,w*2,1,y<14?'#f88828':y<30?'#e44834':'#b82c4c');if(hash(y,9)>.45)px(c,SX-w*.4,Y,w*.8,1,y<22?'#fcc840':'#f07030');}const q=hash(y,11)*180;px(c,(q+t*9*(1+k))%200-20,Y,14+k*20,1,y&1?'#74285f':'#40184e');}
  px(c,0,ry,180,1,'#fc9838');px(c,0,ry-2,180,2,INK);
  if(o.hint&&t>2.2&&t<2.62)px(c,0,ry+10,180,2,'#e81820');
  // birds: a loose string of them, right to left
  for(let i=0;i<9;i++){const x=212-(t-.1)*74-Math.abs(i-3)*11-hash(i,41)*6,y=78+(i-3)*7*(i<3?1:.8)-t*9+Math.sin(t*3+i)*3;if(x<-14||x>184)continue;const f=Math.floor((t*7+i*.37)%4);c.drawImage(K.bird[[0,1,2,1][f]],Math.round(x),Math.round(y));}
  // our roof
  const r2=Math.round(up*26),lamp=t>1.72?(t<1.78?.5:t<1.83?.15:1):0;
  c.drawImage(K.gable,0,176+r2);
  // two lines of old paint
  const by=176+r2;const[w1,w2]=[o.name.split(' ').slice(0,-1).join(' '),o.name.split(' ').slice(-1)[0]];
  A.name(c,w1,103,by+73,27,'#f8e4b8','#2a0c20');A.name(c,w2,103,by+102,26,'#fcb848','#2a0c20');
  // light over the wall
  SH.start('#ffffff');{const q=A.keep(ID+'-sheet').getContext('2d');q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle=mix('#f0c0a8','#9c7088',s);q.beginPath();
    q.rect(8,by+45+46,172,300);q.rect(28,by+45+34,136,14);q.rect(52,by+45+22,88,14);q.fill();q.globalCompositeOperation='lighter';if(lamp)for(const x of[52,103,154]){q.globalAlpha=lamp;q.drawImage(K.pool,x-60,by+45+36);}}SH.lay(c);
  for(const x of[52,103,154]){const y=by+(x===103?6:18)+ (x===103?0:0);c.drawImage(K.goose,x-6,y+(x===103?0:-1));if(lamp>.4){px(c,x-5,y+10,11,2,'#fcd860');px(c,x-3,y+12,7,1,'#fff4c0');}}
  // pigeons on the cap; the lamps coming on puts them up
  for(let i=0;i<5;i++){const x0=[60,68,79,118,126][i],go=1.76+i*.04,u=t-go;if(u<0){c.drawImage(K.sit,x0,by+15-(hash(i,Math.floor(t*4))>.8?1:0));}else{const x=x0+u*(40+i*16)*(i<2?-1:1),y=by+12-u*96+u*u*18;if(y>-60)c.drawImage(K.bird[[0,1,2,1][Math.floor((t*13+i)%4)]],Math.round(x),Math.round(y));}}
  // the water tower, nearer than anything
  c.drawImage(K.tower,-35,Math.round(118+up*44));
};
ARR.add(ID,{len:5.2,brief:3.2,stillAt:2.5,marks:{birds:.2,sun_sinks:.3,windows:.9,lamps_on:1.72,pigeons:1.78,sun_down:2.35,draw_back:3.15,window_frame:3.3,lane:4.3,settle:4.9},cues:[],
draw(c,t,o){const K=A.keep(ID,build);
  if(t<3.15){view(c,t,o,K);return;}
  // drawing back: the view shrinks into the middle pane; the room comes in round it
  if(t>=4.9){A.under(c,o);return;}
  const u=io(sg(t,3.15,4.9)),e=Math.pow(u,.75);
  const V=A.keep(ID+'v',()=>A.mk(180,390)),vc=V.getContext('2d');vc.setTransform(1,0,0,1,0,45);if(t<4.14){vc.save();view(vc,t,o,K);vc.restore();}
  // the pane, in screen: from the whole screen to its place in the painting
  const L=lerp(0,61,e),R=lerp(180,119,e),k=(R-L)/58,H0=36*k,open=io(sg(t,3.15,3.75)),oy=lerp(90-29*k*1,11,e);
  let T=lerp(-45,11,e),B=T+H0;const T2=lerp(-45,lerp(20,11,e),open),B2=lerp(345,lerp(20,11,e)+H0,open);
  const ly=T2-11*k,lx=L-61*k;
  // the lane picture, as big as the pane says it is
  px(c,0,-45,180,390,'#0a0604');c.imageSmoothingEnabled=false;
  const im=o.lane||A.wall(o.id);const top=B2,sh=(300-47)*k;
  c.drawImage(im,0,0,180,11,Math.round(lx),Math.round(T2-11*k),Math.round(180*k),Math.round(11*k));
  c.drawImage(im,0,47,180,im.height-47,Math.round(lx),Math.round(B2),Math.round(180*k),Math.round((im.height-47)*k));
  c.drawImage(im,0,11,180,36,Math.round(lx),Math.round(T2),Math.round(180*k),Math.round(B2-T2));
  // our view inside the pane until it is small enough to be the painting
  const f=sg(t,3.98,4.14);if(f<1){const q=lerp(1,.33,e),cw=(R-L)/q,ch=(B2-T2)/q,sx=cl(SX-(88-61)/58*cw,0,180-Math.min(180,cw)),cy=SY1+45-lerp(.572,.53,e)*ch;c.save();if(f>0){const m=A.keep(ID+'m',()=>A.mk(180,390)),mc=m.getContext('2d');mc.imageSmoothingEnabled=false;mc.globalCompositeOperation='source-over';mc.clearRect(0,0,180,390);mc.drawImage(V,sx,cl(cy,0,390-Math.min(390,ch)),Math.min(180,cw),Math.min(390,ch),Math.round(L),Math.round(T2)+45,Math.round(R-L),Math.round(B2-T2));mc.globalCompositeOperation='destination-out';const d=Math.floor(f*8);mc.drawImage(A.paint(ID+'d'+d,180,390,(x,y)=>thr(x,y)<(d+.5)/8?'#000000':null),0,0);c.drawImage(m,0,-45);}else c.drawImage(V,sx,cl(cy,0,390-Math.min(390,ch)),Math.min(180,cw),Math.min(390,ch),Math.round(L),Math.round(T2),Math.round(R-L),Math.round(B2-T2));c.restore();}
}});
})();
