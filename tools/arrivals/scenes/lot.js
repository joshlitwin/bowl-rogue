// Sherbourne Alley: after hours, wet asphalt. The world is upside down in a puddle; the neon finds its letters there first. A drop breaks it and we look up. The door opens, its light falls across the ground and we follow it back down to the water; another drop, and what settles there is the lane, upside down. We look up again.
(()=>{const A=ARR.A,ID='lot';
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
const INK='#0c0812',PK=['#4a0c38','#8c1060','#d81880','#fc2c98','#fc7cc0','#fff0dc'],NV=['#0a0f24','#101838','#17244f','#223468','#38508c'],BN=['#1c1014','#301a1a','#482a20','#6c4020','#a06c28','#d09c3c','#f8dc88'],CY='#40e0fc';
const letters=s=>A.keep(ID+'lt'+s,()=>{const L=[];let i=0;s.split(' ').forEach((w,r)=>{for(let k=1;k<=w.length;k++)L.push([r,k,i++]);});return L;});
const build=()=>{const K={};
  const g=G(180,300);
  g.each(0,0,180,300,(x,y)=>ramp([NV[1],NV[1],NV[2],NV[3]],.15+y/330,x,y));for(let i=0;i<46;i++)g.p(hash(i,1)*180,hash(i,2)*170,hash(i,3)>.7?'#fff4dc':'#7088c0');
  // a moon, thin cloud across it, and the wires
  for(let y=-13;y<=13;y++)for(let x=-13;x<=13;x++){const d=Math.hypot(x,y);if(d<12.4)g.p(126+x,40+y,d>11.3?'#a89cb0':(Math.hypot(x+4,y+5)<3||Math.hypot(x-4,y-1)<2.4||Math.hypot(x+2,y-6)<2)?'#d0c0b8':x+y>9?'#d8c8bc':'#fff0dc');}
  for(const[x,y,w]of[[96,46,64],[104,50,42],[14,66,58],[22,70,30],[128,78,52],[34,22,40]]){g.r(x,y,w,3,NV[3]);g.r(x+5,y,w-12,1,NV[4]);g.r(x-6,y+2,w+8,1,NV[3]);}
  for(const[y,s]of[[56,20],[62,24]])for(let x=0;x<180;x++){const v=Math.round(y+Math.sin((x+30)/240*Math.PI)*s-x*.12);g.p(x,v,INK);}
  for(const x of[52,58,71]){const v=Math.round(56+Math.sin((x+30)/240*Math.PI)*20-x*.12);g.ell(x,v-3,2,2,INK);g.r(x-3,v-2,2,1,INK);g.p(x+1,v-6,INK);g.p(x,v-5,INK);}
  // far trees and a street's windows beyond them
  for(let x=0;x<180;x++){const h=58+Math.round(Math.sin(x*.11)*7+Math.sin(x*.31+2)*4+hash(x>>1,9)*4);g.r(x,300-h-56,1,h+56,BN[1]);g.p(x,300-h-56,BN[2]);}
  // the two lamps in the leaves
  const tree=(cx,cy,R,lx,ly)=>{g.r(cx-2,cy,5,300-cy,BN[0]);for(let k=0;k<60;k++){const a=hash(k,cx)*7,r=Math.sqrt(hash(k,cx+1))*R,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.8,q=5+hash(k,cx+2)*6;g.ell(x,y,q,q*.7,(i,j)=>{const d=Math.hypot(i-lx,j-ly)/(R*1.15);return hash(i>>1,(j>>1)+k)>.86?undefined:BN[d<.32?5:d<.6?4:d<.95?3:d<1.3?2:1];});}g.edge;};
  tree(8,112,34,24,96);tree(172,128,26,160,116);
  for(const[x,y]of[[24,92],[160,112]]){g.r(x,y,3,300-y,INK);g.r(x,y,1,300-y,BN[4]);g.r(x-6,y-4,15,4,INK);g.r(x-5,y-1,13,3,'#fff4dc');g.r(x-3,y+2,9,2,BN[6]);}
  // the sign on the roof: its legs, its box, its double line of tube
  for(const x of[34,86,140]){g.r(x,196,5,20,INK);g.r(x+1,196,1,20,BN[3]);}g.ln(38,214,86,198,INK,2);g.ln(90,198,140,214,INK,2);
  g.r(6,98,168,100,INK);g.each(8,100,164,96,(x,y)=>{const e=Math.min(x-8,171-x,y-100,195-y);return e<2?PK[1]:e<7?PK[0]:e===7?INK:(y%6===0?'#120a20':'#1c1030');});g.r(8,100,164,1,PK[2]);g.r(6,196,168,3,INK);
  for(let k=0;k<12;k++)g.p(12+k*14.2,103,PK[2]);
  // the building: a low roof, boards, two windows, a door under a canopy
  g.r(0,214,180,6,INK);g.r(0,214,180,1,BN[4]);g.r(0,215,180,3,BN[2]);g.each(0,220,180,80,(x,y)=>{const v=(y-220)%7;return v===0?BN[0]:v===1?'#5a3834':hash(x>>3,(y-220)/7|0)>.8?'#38242c':'#442c30';});
  for(const x of[18,122]){g.r(x,230,42,34,INK);g.each(x+2,232,38,30,(i,j)=>{const w=(i-x-2)%13===12||j===246;return w?INK:BN[j<240?5:j<250?4:3];});g.r(x-1,264,44,3,BN[3]);g.r(x-1,264,44,1,BN[5]);
    for(let k=0;k<3;k++){const p=G(12,20);p.lathe(5,0,17,v=>PIN(v)*1.9,Array(6).fill(BN[1]));g.put(p,x+3+k*13,246);}}
  g.r(66,232,48,7,INK);g.r(67,233,46,2,PK[2]);g.r(67,235,46,3,PK[1]);g.r(69,239,42,61,INK);g.r(70,240,2,60,BN[4]);g.r(108,240,2,60,BN[4]);
  g.r(73,243,34,57,'#241420');for(const x of[73,91]){g.r(x+1,244,15,56,'#3c2434');g.r(x+3,248,11,26,INK);g.each(x+4,249,9,24,(i,j)=>(i+j)%9<3?NV[4]:NV[3]);g.r(x+3,280,11,14,'#2c1828');}g.r(87,272,2,10,BN[5]);g.r(92,272,2,10,BN[5]);g.r(89,243,2,57,INK);
  // two cars, nose in
  const car=(cx,m,H)=>{const y=300-H,W=30;g.r(cx-W+3,300-7,9,7,INK);g.r(cx+W-12,300-7,9,7,INK);g.poly([[cx-19,y],[cx+19,y],[cx+25,y+15],[cx-25,y+15]],INK);g.poly([[cx-17,y+1],[cx+17,y+1],[cx+23,y+15],[cx-23,y+15]],m[2]);g.poly([[cx-14,y+4],[cx+14,y+4],[cx+18,y+14],[cx-18,y+14]],(i,j)=>(i-j)%17<4?NV[4]:NV[1]);g.r(cx-W,y+14,W*2,H-19,INK);g.r(cx-W+1,y+15,W*2-2,H-21,m[1]);g.r(cx-W+1,y+15,W*2-2,2,m[3]);g.r(cx-W+1,y+17,W*2-2,2,m[2]);g.r(cx-W+1,y+H-11,W*2-2,3,m[0]);
    g.r(cx-W-1,y+H-9,W*2+2,5,INK);g.r(cx-W,y+H-8,W*2,2,'#a0a0b8');g.r(cx-W,y+H-6,W*2,1,'#505068');g.r(cx-W+3,y+20,9,5,INK);g.r(cx+W-12,y+20,9,5,INK);g.r(cx-W+4,y+21,7,3,'#d82030');g.r(cx+W-11,y+21,7,3,'#d82030');g.r(cx-W+4,y+21,2,1,'#fc9080');g.r(cx+W-11,y+21,2,1,'#fc9080');g.r(cx-7,y+21,14,6,INK);g.r(cx-6,y+22,12,4,'#d0c8a0');};
  car(24,['#3c0810','#7c1420','#a82430','#f07060'],42);car(159,['#54300c','#a06820','#d09830','#fce080'],38);
  // the night on all of it, once with the sign dead and once alive
  const lit=on=>{const o=G(180,300);o.each(0,0,180,300,(x,y)=>{if(Math.hypot(x-126,y-40)<12.4&&!(g.at(x,y)<'#a'))return g.at(x,y);const v=A.rgb(g.at(x,y)),d1=Math.hypot(x-25,y-96)/74,d2=Math.hypot(x-161,y-116)/60,w=cl(1-d1)+cl(1-d2)+(y>228&&y<266&&(Math.abs(x-39)<22||Math.abs(x-143)<22)?.55:0),q=T=>Math.floor(cl(T)*5+thr(x,y))/5;
      const dy=y<98?98-y:y>198?(y-198)*.8:0,dx=x<6?6-x:x>174?x-174:0,n=on?q(1-Math.hypot(dx,dy)/92)*(y>198&&y<214?.5:1):0,sky=y<244-40&&g.at(x,y)[1]<'4'&&y<200;const a=sky?.92:.5,W=q(w*1.1)*.75;
      return A.hex(v[0]*(a+W+n*1.0)+n*(sky?9:34),v[1]*(a*1.0+W*.82+n*.1),v[2]*(a*1.25+W*.45+n*.3)+n*(sky?4:13));});return o.cv();};
  K.off=lit(0);K.on=lit(1);
  // the ground: stones, wet, two painted lines, and the hole the puddle shows through
  const wob=y=>Math.sin(y*.031+1)*8+Math.sin(y*.083)*3+Math.sin(y*.19+3)*1.2,hole=(x,y)=>{if(y<20||y>318)return -1.6-Math.hypot(y<20?20-y:y-318,Math.max(0,Math.abs(x-92)-(y<20?34:30)));const a=Math.min(1,(y-20)/46),b=Math.min(1,(318-y)/60),w=76*Math.sqrt(a*(2-a))*Math.sqrt(b*(2-b));return Math.min(x-(92-w+wob(y)*Math.min(a,b)),(92+w+wob(y+90)*Math.min(a,b))-x);};K.hole=hole;
  // two painted lines, solid, their ends chipped off
  const lineAt=(x,y)=>{const w=1.5+y*.011,n=Math.sin(y*.9)*.35;return Math.min(Math.abs(x-(90-31-y*.2)),Math.abs(x-(90+31+y*.2)))<w+n;},ends=(x,y)=>y>13+hash(x>>1,3)*7&&y<372+hash(x>>1,5)*9,line=(x,y)=>lineAt(x,y)&&ends(x,y);
  const crack=A.keep(ID+'ck',()=>{const S=new Set();for(const[x0,y0,dx,dy,n]of[[-2,64,1,.55,34],[182,92,-1,.4,30],[-2,236,1,-.35,28],[182,268,-1,.62,40],[30,330,1,.25,70],[128,392,.5,-1,44]]){let x=x0,y=y0;for(let i=0;i<n;i++){const k=hash(i>>2,x0*7+y0);x+=dx+(k-.5)*1.1;y+=dy+(hash(i>>2,y0)-.5)*1.5;S.add(Math.round(x)+','+Math.round(y));if(i===Math.floor(n*.55)){let X=x,Y=y;for(let j=0;j<n*.3;j++){X+=dx*.5+(hash(j>>1,y0+5)-.5);Y-=dy*.8+.4;S.add(Math.round(X)+','+Math.round(Y));}}}}return S;});
  // wet: a few shallow places that hold the light, long and flat
  const WET=[[14,40,30,5],[150,46,34,6],[168,196,20,9],[6,150,17,8],[4,300,20,10],[52,352,54,11],[150,338,40,10],[120,384,60,9]],wet=(x,y)=>{let v=0;for(const[a,b,p,q]of WET){const d=1-Math.hypot((x-a)/p,(y-b)/q)-Math.sin(x*.21+b)*.12;if(d>v)v=d;}return v;};
  const ground=on=>A.paint(ID+'gr'+on,180,440,(x,y)=>{const e=hole(x,y);if(e>0)return null;const m=Math.sin(x*.05+y*.021)+Math.sin(y*.047-x*.03),v=wet(x,y),ck=crack.has(x+','+y),ch=crack.has(x+','+(y-1)),L=line(x,y);
    let c=y<3?INK:y<9?(y===3?'#5c5468':'#383040'):y===9?INK:L?(hash(x>>1,y>>2)>.9?'#74707c':'#a09890'):m>.8?'#25212d':m<-.9?'#19151f':'#1f1b27';
    if(y>9&&v>0&&!L)c=v>.5?'#33405f':v>.16?'#2a3048':(y&1)?'#2a3048':'#0f0c16';if(y>9&&!v&&!L&&hash(x,y)>.988)c='#332e3e';
    if(ck)c='#0b0910';else if(ch&&!L)c='#363042';
    if(e>-1.5)c=y>150?'#5c74b8':'#38508c';else if(e>-2.6)c='#0a0812';else if(e>-7)c=mix(c,'#0a0812',.5);
    if(on){const n=Math.floor((cl(1-Math.abs(e)/40)*.7+(v>.5?.45:v>.16?.3:0))*4+thr(x,y)*.9)/4,p=A.rgb(c);c=A.hex(p[0]*(1+n*.8)+n*26,p[1]*(1+n*.05)+n*2,p[2]*(1+n*.35)+n*13);}return c;});
  K.gr=[ground(0),ground(1)];
  K.red=A.paint(ID+'red',180,440,(x,y)=>x>90&&y>176&&y<222&&hole(x,y)>1&&line(x,y)&&thr(x,y)<.55?'#c01824':null);K.lin=A.paint(ID+'lin',180,440,(x,y)=>hole(x,y)>1&&line(x,y)&&thr(x,y)<.3?'#586084':null);
  // the light out of the door, as wide as a lane
  // clear bands, no dither: a fine dither that moves on a moving picture flickers
  K.wedge=(()=>{const flat=A.paint(ID+'wd',180,330,(x,y)=>{const d=(x-90)/(17+y*.3);if(Math.abs(d)>1)return null;const b=Math.floor((d+1)*5.5);return b===2||b===3?'#d048a0':b===7||b===8?'#38a8cc':b&1?'#5474b8':'#4460a4';}),k=A.mk(180,330),q=k.getContext('2d');for(let y=0;y<330;y+=22){q.globalAlpha=.8*(1-y/345);q.drawImage(flat,0,y,180,22,0,y,180,22);}
    q.globalAlpha=1;q.globalCompositeOperation='destination-out';for(let y=20;y<319;y++){let x0=-1,x1=-1;for(let x=0;x<180;x++)if(hole(x,y)>0){if(x0<0)x0=x;x1=x;}if(x0>=0){q.globalAlpha=.3;q.fillStyle='#000';q.fillRect(x0,y,x1-x0+1,1);}}return k;})();
  // the doorway once it is open: the lane's own light, no more than that
  K.door=(()=>{const q=G(34,57);q.each(0,0,34,57,(x,y)=>{const u=Math.abs(x-16.5),f=y-20;if(y<9)return '#0a1024';if(y<17)return y<11?'#1c2c54':(x%5<2?'#e8d8c0':'#101a38');if(y<20)return '#0a1024';const w=6+f*.36,d=(x-16.5)/w;if(u>w)return '#101a38';return d<-.3&&d>-.7?'#d83c98':d>.3&&d<.7?'#40b8dc':(x+(y>>2))&1?'#5c80c8':'#4c6cb4';});return q.cv();})();
return K;};
// the neon: each letter stutters and holds
const lt=(i,t)=>{const a=.16+i*.078,d=t-a;return d<0?0:d<.035?1:d<.075?0:d<.1?1:d<.13?.3:1;};
const DROP=[[.42,46,78,20],[1.52,108,118,95],[1.95,60,196,34],[3.84,88,150,210]],DOOR=3.15,DOWN=[3.28,3.84],LANE=3.84,ROLL=[4.32,4.88];
// the lot, right way up, into its own sheet: 180 by 300, the ground at its foot
const world=(t,o,K,open)=>{const k=A.keep(ID+'u',()=>A.mk(180,300)),q=k.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;const L=letters(o.name),W=o.name.split(' '),on=L.reduce((s,l)=>s+(lt(l[2],t)>.5?1:0),0)/L.length,fr=t>1.42?(t<1.46?.4:1):0;
  q.drawImage(K.off,0,0);const n=Math.round((on*.6+fr*.4)*6)/6;if(n>0){q.globalAlpha=n;q.drawImage(K.on,0,0);q.globalAlpha=1;}
  // frame tubes
  const F=(x,y,w,h,col,e)=>{px(q,x,y,w,e,col);px(q,x,y+h-e,w,e,col);px(q,x,y,e,h,col);px(q,x+w-e,y,e,h,col);};if(fr){F(8,100,164,96,PK[3],5);F(9,101,162,94,PK[4],1);F(17,109,146,78,PK[5],1);F(16,108,148,80,PK[2],1);}else F(17,109,146,78,'#4a3448',1);
  // the letters
  const S=[24,26],Y=[134,166];W.slice(0,2).forEach((w,r)=>{const full=A.word(w,S[r],PK[5]),x0=Math.round(90-full.width/2);A.name(q,w,90,Y[r],S[r],'#54304c','#140818');
    L.filter(l=>l[0]===r).forEach(([,k,i])=>{const v=lt(i,t);if(v<.2)return;const a=k===1?0:A.word(w.slice(0,k-1),S[r],PK[5]).width-6,b=k===w.length?full.width+4:A.word(w.slice(0,k),S[r],PK[5]).width-6;q.save();q.beginPath();q.rect(x0+a-(k===1?3:0),Y[r]-30,b-a+(k===1?3:0),60);q.clip();A.name(q,w,90,Y[r],S[r],v>.5?PK[5]:PK[4],v>.5?PK[3]:PK[1]);q.restore();});});
  if(open>0){const w=Math.round(17*Math.min(1,open));q.drawImage(K.door,17-w,0,2*w,57,90-w,243,2*w,57);px(q,90-w-2,243,2,57,'#8ca4e0');px(q,90+w,243,2,57,'#8ca4e0');}
  return[k,n];};
ARR.add(ID,{len:5.05,brief:2.75,stillAt:2.85,marks:{drip:.42,buzz:.16,letter_first:.16,letter_last:1.25,frame_on:1.42,drop:1.52,look_up:1.95,up:2.7,door:DOOR,light_out:3.22,drop_lane:LANE,go_in:ROLL[0],through_door:4.6,settle:ROLL[1]},cues:[],
draw(c,t,o){const K=A.keep(ID,build),im=o.lane||A.wall(o.id);if(t>=ROLL[1]){A.under(c,o);return;}
  // G: the row where the ground meets what stands on it. Up to the sign, down after the light, up to the lane
  const up=io(sg(t,1.95,2.72)),down=io(sg(t,DOWN[0],DOWN[1])),roll=io(sg(t,ROLL[0],ROLL[1])),ln=t>=ROLL[0],G=Math.round(ln?lerp(-38,300,roll):lerp(lerp(-38,256,up)-(t>2.72&&t<3.0?Math.sin((t-2.72)/.28*Math.PI)*2:0),-38,down)),mv=ln?roll>0&&roll<1:up>0&&up<1||down>0&&down<1;
  const open=io(sg(t,DOOR,DOOR+.4)),[U,n]=world(t,o,K,open);px(c,0,-45,180,390,INK);
  // above the ground: the lot, and the second time the lane itself
  if(ln)c.drawImage(im,0,G-300,180,300);else if(G>-45){c.drawImage(U,0,G-300);if(G-300>-45)px(c,0,-45,180,G-300+45,NV[1]);}
  if(ln&&G>255)px(c,0,-45,180,G-300+45,'#0a0604');
  // in the water: the same on its head, a row at a time; a ripple moves whole bands of it a little, and never more than three
  const D=DROP.map(([a,x,y,R])=>{const d=t-a,T=R>150?.52:1.1;return d>0&&d<T?{x,y,r:R*eo(Math.min(1,d/(T*.86))),a:(1-d/T)*(R>50?3.4:2),d,T,R}:null;}).filter(Boolean),big=D.find(q=>q.R>150),LN=t>=LANE;
  for(let y=18;y<320;y++){const Y=G+y;if(Y<-46||Y>345)continue;const sy=cl(299-y,0,299),b4=y>>2,wv=mv?Math.round(Math.sin(b4*1.1+t*9)*1.2):Math.round(Math.sin(b4*.8+t*2.2)*.7);
    if(LN&&!big)c.drawImage(im,0,sy,180,1,wv,Y,180,1);else c.drawImage(U,0,sy,180,1,wv,Y,180,1);
    for(const q of D){const dy=(y-q.y)*1.5;if(Math.abs(dy)>=q.r)continue;const hw=Math.sqrt(q.r*q.r-dy*dy),sx=Math.max(0,Math.round(q.x-hw)),w=Math.min(180,Math.round(q.x+hw))-sx;if(w<1)continue;const off=Math.max(-3,Math.min(3,Math.round(Math.sin(b4*1.7-q.d*15)*q.a)));c.drawImage(q===big?im:U,sx,sy,w,1,sx+off,Y,w,1);}}
  mul(c,LN?'#d4d0ea':'#b4b0d4',0,Math.max(-45,G+18),180,390);
  if(!LN){c.drawImage(K.lin,0,G);if(o.hint&&t>1.66&&t<1.92)c.drawImage(K.red,0,G);}
  // rings
  for(const q of D){for(let e=0;e<(q.R>50?3:2);e++){const r=q.r-e*(4+q.r*.12);if(r<2)continue;const m=Math.ceil(r*4);for(let i=0;i<m;i++){const A2=i/m*Math.PI*2,X=q.x+Math.cos(A2)*r,Y=q.y+Math.sin(A2)*r/1.5;if(K.hole(X,Y)>0&&(q.d<q.T*.5||thr(X|0,Y|0)>q.d/q.T-.4))px(c,X,G+Y,1,1,Math.sin(A2)>0?(n>.4?PK[4]:'#8ca4e0'):(e?NV[3]:NV[4]));}}
    if(q.d<.22){const h=(q.R>50?16:6)*Math.sin(q.d/.22*Math.PI);px(c,q.x-1,G+q.y-h,2,h,'#c0d0fc');px(c,q.x-1,G+q.y-h-3,3,3,'#fff4dc');}}
  // the drop on its way
  for(const[a,x,y,R]of DROP){const f=sg(t,a-.26,a);if(f>0&&f<1&&R>50){const Y=lerp(-60,G+y,f*f);px(c,x-1,Y-7,2,8,'#c0d0fc');px(c,x-1,Y,3,3,'#fff4dc');}}
  c.drawImage(K.gr[0],0,G);if(n>0){c.globalAlpha=n;c.drawImage(K.gr[1],0,G);c.globalAlpha=1;}
  // the door's light, let out along the wet ground; the ground takes it, the water only a little
  if(open>0&&!ln){const L=Math.round(330*io(sg(t,3.22,3.8))),fo=1-sg(t,LANE+.1,ROLL[0]);if(L>0&&fo>0){c.globalAlpha=Math.ceil(fo*6)/6;c.drawImage(K.wedge,0,0,180,L,0,G,180,L);c.globalAlpha=1;}}
  // moths at the lamp
  if(!ln)for(let i=0;i<4;i++){const a=t*(3+i)+i*2;px(c,25+Math.cos(a)*(8+i*3)+Math.sin(a*2.3)*3,G-205+Math.sin(a*1.4)*6+i,1,1,'#f8dc88');}
  // the ground goes into the dark as the lane comes to rest
  if(ln&&roll>.55){const m=Math.ceil(sg(roll,.55,.97)*5);mul(c,['#ffffff','#a8a0b8','#605870','#302a38','#161218','#0a0604'][m],0,G,180,390);if(m>=5)px(c,0,G,180,390,'#0a0604');}
}});
})();
