// Bremner: sinking into the tank. Weed and rock slide up past, a shoal turns all at once, the glass comes up out of the murk with the alley's plate seen from behind.
// Something big rises under us and goes over; it is only a ray, and when its tail has gone by we are on the dry side.
(()=>{
  const K='#07110f',W0='#0c211d',W1='#12302a',W2='#19433a',W3='#28594a',W4='#467350',W5='#7d9458',W6='#9aa963',W7='#d8c376',W8='#fbeeb0',V0='#1d3c2c',V1='#375b34',V2='#5a7438',V3='#778b3c',V4='#a4b352',E0='#241a14',E1='#3a2e24',E2='#4f4032',E3='#6c543c',E4='#987b47',O0='#7a2410',O1='#c83c18',O2='#f0601c',O3='#ffa030',O4='#ffd870',B0='#2c1c0c',B1='#5a3c18',B2='#8a6228',B3='#bf923c',B4='#e6c060',B5='#fff0a8';
  const LEN=5.4,TURN=1.32,RAY=2.05,COVER=2.92,OUT=3.45,HOIST=4.45,DEEP=620,TAU=Math.PI*2;
  const cam=t=>{const u=Math.min(1,t/2.35);return DEEP*(1-Math.pow(1-u,2.1));};
  const poly=(q,p,col)=>{const M=typeof col!=='string';if(M)q.beginPath();q.fillStyle=col;let a=1e9,b=-1e9;for(const k of p){a=Math.min(a,k[1]);b=Math.max(b,k[1]);}a=Math.max(a,-46);b=Math.min(b,700);for(let y=Math.ceil(a-.5);y<=b-.5;y++){const X=[];for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=y+.5)!==(n[1]<=y+.5))X.push(m[0]+(y+.5-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((u,v)=>u-v);for(let i=0;i+1<X.length;i+=2){const x=Math.max(-2,Math.round(X[i])),w=Math.min(700,Math.round(X[i+1]))-x;if(M){const a=Math.max(0,x),n=Math.min(180,x+w)-a;if(n>0)q.rect(a,y,n,1);}else if(w>0)q.fillRect(x,y,w,1);}}if(M)q.fill();};
  const cv=(A,k,w,h,f)=>A.keep('tank'+k,()=>{const m=A.mk(w,h),q=m.getContext('2d');q.imageSmoothingEnabled=false;f(q,(x,y,w,h,c)=>A.px(q,x,y,w,h,c));return m;});
  const nz=(A,x,s)=>{const i=Math.floor(x),f=x-i;return A.lerp(A.hash(i,s),A.hash(i+1,s),f*f*(3-2*f));};
  const water=A=>A.paint('tankwater',180,620,(x,y)=>A.ramp([W5,W4,W3,W2,W2,W1,W1,W0],Math.min(1,y/560+Math.abs(x-60)/900),x,y));
  // the rock we go down beside: lumps, each lit from up and left
  const rock=(A,s)=>cv(A,'rock'+s,84,1040,(q,r)=>{const e=[];for(let i=0;i<150;i++){const y=(i/150)*1040+A.hash(i,s)*10,w=nz(A,y/90,s+40)*34+8,x=w*A.hash(i,s+1),R=9+A.hash(i,s+2)*12;e.push([x,y,R]);}
      r(0,0,7,1040,E1);for(const[x,y,R]of e){A.disc(q,x,y,R+1,K);A.disc(q,x,y,R,E1);A.disc(q,x-1,y-2,R-2,E2);if(R>12){for(let j=-R;j<R*.2;j++)for(let i=-R;i<R*.7;i++)if(Math.hypot(i,j)<R-2&&Math.hypot(i-5,j-6)>R-3)r(x+i,y+j,1,1,E3);r(x-R*.3,y-R*.72,R*.5,1,E4);}if(A.hash(x*7|0,s)>.72)r(x+2,y+3,3,2,E0);}
      const im=q.getImageData(0,0,84,1040).data,al=(x,y)=>x>=0&&y>=0&&x<84&&y<1040&&im[(y*84+x)*4+3]>0;for(let y=1;y<1039;y++)for(let x=1;x<83;x++)if(al(x,y)&&!al(x,y-1)&&A.hash(x>>1,y)>.45){r(x,y-1,1,2,V3);if(A.hash(x,y)>.6)r(x,y-3,1,2,V2);}});
  // a strand of weed, leaves in pairs, bending more the further it is from its root
  const weed=(c,A,x,y0,y1,t,k,cols)=>{const st=9*k;for(let y=y1,i=0;y>y0;y-=st,i++){if(y<-60||y>360)continue;const f=(y1-y)/300,s=Math.sin(t*1.7+y*.018+x)*(3+f*10)*(k>2?1.6:k),X=x+s,g=(i&1)?1:-1,tip=Math.min(1,(y-y0)/60);if(k>2){const d=g*(x>90?-1:1),L=(30+A.hash(i,x|0)*16)*(.4+.6*tip),D=8+Math.sin(t*1.5+i)*4;for(const e of[1,-1]){poly(c,[[X,y],[X+e*L*.45,y-D-10],[X+e*L,y-D-L*.62],[X+e*L*.62,y-D+1],[X,y+7]],cols[0]);poly(c,[[X+e*L*.12,y-1],[X+e*L*.45,y-D-7],[X+e*L*.8,y-D-L*.42]],cols[1]);}poly(c,[[X-3,y+12],[X+3,y+12],[X+3,y-st-2],[X-2,y-st-2]],cols[0]);continue;}A.px(c,X-1*k,y-st,Math.max(1,2*k),st+1,cols[0]);const L=(7+A.hash(i,x|0)*5)*k*(.4+.6*tip);for(const d of[g,-g]){const z=d===g?1:.7;for(let j=0;j<L*z;j++){const h=Math.max(1,(j<L*z*.55?3:2)*k*(j>L*z-2?.5:1));A.px(c,X+d*(j+1),y-j*.85-(d===g?0:st*.5),1.6*Math.max(1,k*.8),h,j<2?cols[0]:cols[1]);if(cols[2]&&j>1&&j<L*z-1)A.px(c,X+d*(j+1),y-j*.85-(d===g?0:st*.5),1,1,cols[2]);}}}};
  // a fish from the side, half turned and end on
  const fish=(A,z,f,y)=>cv(A,'fish'+z+f+y,30,20,(q,r)=>{const C=y?[O1,O3,O4,B5]:[O0,O2,O1,O3],w=[z,z*.62,z*.24][f],h=z*.58;const S=(o,c)=>{for(let j=-h-o;j<=h+o;j++){const e=Math.sqrt(Math.max(0,1-Math.pow(j/(h+o),2)))*(w+o);q.fillStyle=c;q.fillRect(Math.round(14-e),Math.round(10+j),Math.round(e*2),1);}const T=[z*.95,z*.6,z*.1][f];poly(q,[[14-w+2,10-2-o],[14-w-T-o,10-h*.95-o],[14-w-T*.6-o,10],[14-w-T-o,10+h*.95+o],[14-w+2,10+2+o]],c);poly(q,[[14-w*.3,10-h+1],[14+w*.1,10-h-3-o],[14+w*.5,10-h+2]],c);};
      S(1,K);S(0,C[1]);for(let j=1;j<=h;j++){const e=Math.sqrt(Math.max(0,1-Math.pow(j/h,2)))*w;r(14-e,10+j,e*2,1,j>h*.5?C[0]:y?C[1]:C[2]);}for(let j=-h;j<-h*.4;j++){const e=Math.sqrt(Math.max(0,1-Math.pow(j/h,2)))*w*.7;r(14-e,10+j+1,e*1.6,1,C[y?2:3]);}if(f<2&&z>5)r(14+w*.45,9,1,h*.8,C[0]);});
  const SH=36,shoal=(c,A,t,cy,hint)=>{const cx=t<TURN?-46+t*104:-46+TURN*104+20*(1-Math.exp(-(t-TURN)*5))-Math.max(0,t-TURN-.1)*62;
      for(let i=0;i<SH;i++){const h=n=>A.hash(i*17+5,n*31+60),z=5+Math.floor(h(1)*3)+(i%9===0?3:0),d=(h(2)*.08),u=A.sg(t,TURN+d,TURN+d+.2),f=u<.2?0:u<.42?1:u<.62?2:u<.8?1:0,left=u>=.5;let x=cx+(h(3)-.5)*128+Math.sin(t*2+i)*3,y=cy+(h(4)-.5)*96+Math.sin(t*2.7+i*1.7)*3+(t>TURN?(t-TURN)*26*(h(5)-.1):0);
        if(hint){const dx=x-hint[0],dy=y-hint[1],r=Math.hypot(dx,dy);if(r<34&&r>0){x+=dx/r*(34-r);y+=dy/r*(34-r)*.8;}}
        if(x<-20||x>200)continue;const k=fish(A,z,f,i%4===1);c.save();c.translate(Math.round(x),Math.round(y));if(left)c.scale(-1,1);if(!left&&u>0&&u<.5)c.translate(0,0);c.drawImage(k,-14,-10);c.restore();}};
  // the plate: brass, on a chain. back: its other side, the letters cut right through, so the hall's lamp shines out of them
  const plate=(A,nm,back)=>cv(A,'plate'+nm+back,150,72,(q,r)=>{const p=nm.split(' '),z=p.pop(),l1=p.join(' ');let s=25;while(s>12&&A.word(l1,s,B4).width>128)s--;
      const shape=(o,c)=>{r(4-o,8-o,142+2*o,56+2*o,c);};shape(2,K);shape(0,back?B1:B2);q.clearRect(0,4,5,5);q.clearRect(145,4,5,5);q.clearRect(0,63,5,5);q.clearRect(145,63,5,5);for(const[x,y]of[[4,8],[143,8],[4,61],[143,61]])r(x,y,3,3,K);
      for(let y=9;y<63;y++)for(let x=5;x<145;x++){if((x<8||x>141)&&(y<12||y>59))continue;const l=back?.42-Math.abs(x-75)/360-(y-9)/210:.86-Math.abs(x-46)/130-(y-9)/150;r(x,y,1,1,A.ramp(back?[B0,B0,B1,B2]:[B1,B2,B3,B4],l,x,y));}
      const E=back?B2:B5;r(8,8,134,1,E);r(4,12,1,48,E);r(8,12,134,1,back?B0:B1);r(8,60,134,1,back?B0:B4);r(8,12,1,49,back?B0:B1);r(141,12,1,49,back?B0:B4);for(const x of[11,137])for(const y of[15,56]){r(x,y,3,3,K);r(x,y,2,2,back?B2:B5);}
      if(back){q.save();q.translate(150,0);q.scale(-1,1);}
      for(const[w,y]of[[l1,27],[z,48]]){if(back){A.name(q,w,75,y,s,K,null);A.name(q,w,75,y,s-0,W8,K);A.name(q,w,76,y+1,s,B4,null);A.name(q,w,75,y,s,W8,null);}else{A.name(q,w,76,y+1,s,B5,null);A.name(q,w,75,y,s,B0,null);const k=A.word(w,s,B0),W=k.width,g=k.getContext('2d').getImageData(0,0,W,k.height).data,on=(i,j)=>g[(j*W+i)*4+3]>0;for(let j=1;j<k.height;j++)for(let i=1;i<W;i++)if(on(i,j)&&(!on(i,j-1)||!on(i-1,j)))r(Math.round(75-W/2)+i,Math.round(y-s)+j,1,1,K);else if(on(i,j)&&!on(i,j+1))r(Math.round(75-W/2)+i,Math.round(y-s)+j,1,1,B1);}}
      if(back)q.restore();});
  const chain=(c,A,x,y0,y1,back)=>{for(let y=y1,i=0;y>y0;y-=5,i++){if(i&1){A.px(c,x-1,y-6,3,7,K);A.px(c,x,y-5,1,5,back?B1:B4);}else{A.px(c,x-3,y-6,7,7,K);A.px(c,x-2,y-5,5,5,back?B1:B3);A.px(c,x-2,y-5,1,4,back?B2:B5);A.px(c,x-1,y-4,3,3,K);}}};
  // the glass at the bottom, from the water's side: a riveted frame, green film, and the arc where somebody's glove has been
  const GH=300,glassy=A=>cv(A,'glass',180,GH,(q,r)=>{for(let y=0;y<GH;y++)for(let x=0;x<180;x++){const lamp=1-Math.hypot((x-90)/100,(y-112)/120),l=.1+Math.max(0,lamp)*.95;r(x,y,1,1,A.ramp(['#081613','#0c211b','#1c3322','#4a4a28',B1],l,x,y));}
      // far off through it: a lamp, and the boards going away
      for(let n=-5;n<=5;n++)for(let y=190;y<GH;y++){const X=90+n*(6+(y-190)*.3);if(X>0&&X<180&&A.thr(X|0,y)<.6)r(X,y,1,1,n%5?'#1c3322':'#4a4a28');}
      // the film, and the wiped part
      for(let y=0;y<GH;y++)for(let x=0;x<180;x++){const a=Math.atan2(y-250,x-90),R=Math.hypot(x-90,(y-250)*1.02),wipe=(R>84&&R<196&&a<-.5&&a>-2.64);const n=nz(A,x/14+nz(A,y/17,3)*4,5)*.5+nz(A,y/11+x/40,6)*.5;if(!wipe&&A.thr(x,y)<.45+n*.5)r(x,y,1,1,n>.55?W3:W2);else if(wipe){const st=(R/7|0)%4;if(st===0&&A.thr(x,y)<.2)r(x,y,1,1,W3);if(R<86||R>194)r(x,y,1,1,W4);}}
      const F=(x,y,w,h)=>{r(x-1,y-1,w+2,h+2,K);r(x,y,w,h,'#20382c');};F(-2,0,15,GH);F(167,0,15,GH);F(-2,0,184,14);r(0,1,180,1,W4);r(12,14,1,GH,W3);r(3,14,2,GH,'#2f5040');r(170,14,1,GH,'#2f5040');r(0,3,180,2,'#2f5040');for(let y=22;y<GH;y+=20)for(const x of[6,172]){r(x,y,3,3,K);r(x,y,2,2,W4);}for(let x=20;x<170;x+=20){r(x,7,3,3,K);r(x,7,2,2,W4);}});
  const bed=A=>cv(A,'bed',180,150,(q,r)=>{const h=x=>nz(A,x/34,21)*26+nz(A,x/11,22)*7+(x<40?(40-x)*.5:0)+(x>140?(x-140)*.55:0);for(let x=0;x<180;x++){const y0=Math.round(44-h(x));r(x,y0-1,1,1,K);for(let y=y0;y<150;y++){const d=y-y0,s=h(x+3)-h(x-3);r(x,y,1,1,d<2?(s>0?E4:E3):A.ramp([E3,E2,E1,E0],d/64+(s<0?.14:0),x,y));}}
      for(let i=0;i<46;i++){const x=A.hash(i,31)*180,y=52+A.hash(i,32)*90,R=2+A.hash(i,33)*5;A.disc(q,x,y+1,R+1,K);A.disc(q,x,y,R,E2);A.disc(q,x-1,y-1,R*.6,E3);if(R>4)r(x-2,y-R+1,3,1,E4);}});
  // the ray, from above, its nose toward the top. Points are (across, along), 1 = half its span
  const RO=[[0,-.5],[.07,-.53],[.13,-.46],[.2,-.36],[.42,-.24],[.7,-.1],[.9,.02],[1,.12],[.84,.14],[.62,.2],[.4,.33],[.24,.45],[.13,.52],[.05,.56]];
  const RS=[];for(let i=0;i<190;i++)RS.push(i);
  const mesh=(A,c,col)=>c.createPattern(cv(A,'mesh'+col,64,64,(q,r)=>{for(let y=0;y<64;y++)for(let x=y&1;x<64;x+=2)r(x,y,1,1,col);}),'repeat');
  const ray=(c,A,x,y,R,t,far)=>{const fl=Math.sin(t*4.6),pt=(a,b,k)=>{const s=Math.abs(a);return[x+a*R*k*(1-.1*s*(1+fl)),y+(b*k-.16*fl*s*s+.05*Math.sin(t*4.6-1)*s)*R];},O=k=>[...RO.map(p=>pt(p[0],p[1],k)),...RO.slice(1).reverse().map(p=>pt(-p[0],p[1],k))];
      const tail=(w,col,o)=>{for(let j=0;j<R*1.15;j++){const Y=y+R*.52+j;if(Y<-46||Y>345)continue;const f=j/(R*1.15),ww=Math.max(1,R*.042*(1-f)*w+o);A.px(c,x+Math.sin(f*3.4-t*4)*f*R*.16-ww/2,Y,ww,1,col);}};
      if(far){poly(c,O(1),far);tail(1,far,0);return;}
      tail(1,K,2);tail(1,'#3a4a3c',0);tail(.4,'#6d7a5c',0);const o=O(1);poly(c,o.map(([a,b])=>[a+(a>x?2:-2),b+(b>y?2:-2)]),K);poly(c,o,'#27382f');poly(c,O(.93).map(([a,b])=>[a-R*.012,b-R*.012]),'#33483b');
      // light on the forward edge of each wing, a darker hollow each side of the back, the ridge
      for(const s of[-1,1]){poly(c,[pt(.13*s,-.45,1),pt(.2*s,-.35,1),pt(.42*s,-.23,1),pt(.7*s,-.09,1),pt(.96*s,.09,1),pt(.68*s,-.02,1),pt(.42*s,-.14,1),pt(.2*s,-.24,1)],s<0?'#5c7352':'#486048');poly(c,[pt(.07*s,-.36,1),pt(.24*s,-.2,1),pt(.25*s,.24,1),pt(.08*s,.47,1)],mesh(A,c,'#27382f'));poly(c,[pt(.1*s,-.3,1),pt(.2*s,-.18,1),pt(.2*s,.2,1),pt(.09*s,.42,1)],'#27382f');
        poly(c,[pt(.24*s,-.3,1),pt(.7*s,-.06,1),pt(.9*s,.06,1),pt(.5*s,.04,1),pt(.24*s,-.12,1)],mesh(A,c,s<0?'#5c7352':'#486048'));}
      poly(c,[pt(0,-.5,1),pt(.09,-.4,1),pt(.115,-.1,1),pt(.07,.32,1),pt(0,.56,1),pt(-.07,.32,1),pt(-.115,-.1,1),pt(-.09,-.4,1)],mesh(A,c,'#486048'));poly(c,[pt(0,-.48,1),pt(.06,-.4,1),pt(.085,-.1,1),pt(.05,.3,1),pt(0,.54,1),pt(-.05,.3,1),pt(-.085,-.1,1),pt(-.06,-.4,1)],'#486048');poly(c,[pt(-.035,-.44,1),pt(.02,-.42,1),pt(.03,.1,1),pt(-.01,.46,1),pt(-.06,0,1)],mesh(A,c,'#7d9458'));poly(c,[pt(-.03,-.4,1),pt(-.01,-.4,1),pt(-.005,.05,1),pt(-.02,.3,1),pt(-.04,0,1)],'#7d9458');
      for(let k=0;k<9;k++){const b=-.36+k*.09,z=.012*(1-Math.abs(k-3)*.07);poly(c,[pt(-z*1.6,b,1),pt(0,b-.018,1),pt(z*1.6,b,1),pt(0,b+.03,1)],'#9aa963');}
      for(const i of RS){const a=(A.hash(i,81)*2-1)*(i<70?.86:.3),b=A.hash(i,82)*.62-.24,s=Math.abs(a);if(s<(i<70?.13:.07)||b<-.42+s*.42+.04||b>.42-s*.36)continue;const p=pt(a,b,1),q=R*(i<70?.012+A.hash(i,83)*.014:.004+A.hash(i,83)*.006)*(1.1-s*.5);if(p[1]<-60||p[1]>360||p[0]<-15||p[0]>195)continue;if(q>1.6){const z=Math.round(q*2)/2,g=Math.ceil(z)+2;c.drawImage(cv(A,'spot'+z,g*2+2,g*2+2,Q=>{A.disc(Q,g+1,g+1,z+.6,'#1a2721');A.disc(Q,g,g,z,'#9aa963');if(z>3)A.disc(Q,g-z*.2,g-z*.2,z*.55,'#d8c376');}),Math.round(p[0])-g,Math.round(p[1])-g);}else A.px(c,p[0],p[1],q>.9?2:1,q>.9?2:1,'#9aa963');}};
  const bub=(c,A,x,y,r)=>{if(r<1.2){A.px(c,x,y,1,1,W6);return;}if(r<2.2){A.px(c,x-1,y-2,3,1,W6);A.px(c,x-1,y+2,3,1,W4);A.px(c,x-2,y-1,1,3,W6);A.px(c,x+2,y-1,1,3,W4);A.px(c,x-1,y-1,1,1,W8);return;}for(let a=0;a<30;a++){const q=a/30*TAU;A.px(c,x+Math.cos(q)*r,y+Math.sin(q)*r,1,1,Math.sin(q+.7)<0?W6:W4);}A.px(c,x-r*.45,y-r*.5,2,2,W8);A.px(c,x+r*.4,y+r*.4,1,1,W6);};
  ARR.add('tank',{len:LEN,brief:2.88,stillAt:3.9,marks:{plunge:0,bubbles:.15,shoalTurns:TURN,plateFromBehind:1.75,rayRises:RAY,rayOver:COVER,tailPasses:3.3,dry:3.4,plateSwings:3.2,hoist:HOIST,plateGone:5.0,land:5.2},cues:[],draw(c,t,o,A){
    // the ray's way over us decides what is water and what is not
    const w=A.sg(t,RAY,COVER),q=Math.max(0,t-COVER),ry=q?150-420*q-1700*q*q:A.lerp(402,150,Math.pow(w,.8)),R=52*Math.pow(10.8,Math.pow(w,1.5)),rx=A.lerp(112,90,w),half=t>=COVER,cut=half?-45:345;
    const clip=(a,b,f)=>{if(b<=a)return;c.save();c.beginPath();c.rect(0,a,180,b-a);c.clip();f();c.restore();};
    if(!half||cut>-45)clip(-45,half?Math.min(345,cut):345,()=>{
      const y=cam(t),sy=Math.round(y);c.drawImage(water(A),0,-45-Math.round(y*.36));
      // light from the top left, in slabs, as the painting has it
      const top=-60-y*.62;for(let i=0;i<5;i++){const s=Math.sin(t*.9+i*1.9)*5,x=[-34,2,38,78,122][i]+s,w=[26,18,34,14,22][i],l=[330,260,390,230,300][i],k=1.05;const S=(a,e,col)=>poly(c,[[x+a,top],[x+w-a,top],[x+w*1.7-a*2+e*k*.34,top+e],[x+w*.9+a+e*k*.34,top+e*.93]],col);if(top+l>-46){S(0,l,i%2?W3:W4);S(w*.16,l*.72,i%2?W4:W5);if(i%2===0)S(w*.28,l*.42,W6);}}
      // the surface going away above
      const f=40-y*.9;if(f>-60)for(let x=0;x<180;x++){const h=Math.round(Math.sin(x*.09+t*3)*3+Math.sin(x*.21-t*4)*2);A.px(c,x,-46,1,Math.max(0,f+h+46),W7);A.px(c,x,f+h,1,3,W8);A.px(c,x,f+h+3,1,3+((x*7)%5),W6);if((x+Math.floor(t*20))%9<4)A.px(c,x,f+h-9-(x%4),2,1,W8);}
      // far weed
      for(const[x,a,b]of[[36,250,760],[74,330,760],[112,210,760],[146,300,760]])weed(c,A,x,a-y*.6,b-y*.6,t,.8,[V0,W3]);
      // the glass and what is behind it
      const gy=Math.round(26+(cam(2.35)-y)*.8);if(gy<346){c.drawImage(glassy(A),0,gy);const s=Math.round(Math.sin(t*2.2)*1.5);chain(c,A,40+s*.5,gy+14,gy+64,true);chain(c,A,140+s*.5,gy+14,gy+64,true);c.drawImage(plate(A,o.name,true),15+s,gy+52);
        // a bar or two of shine on the glass, over everything behind it
        for(let j=0;j<120;j++){const X=30+j*.5;if(j%3)A.px(c,X,gy+134-j,6,1,j%2?W3:W4);}}
      // rock on both sides, weed on the rock
      c.drawImage(rock(A,1),-25,130-sy);c.save();c.translate(205,0);c.scale(-1,1);c.drawImage(rock(A,2),0,250-sy);c.restore();
      weed(c,A,20,360-y,DEEP+262-y,t,1,[V1,V3,V4]);weed(c,A,163,470-y,DEEP+266-y,t+1,1,[V1,V3,V4]);weed(c,A,17,170-y,420-y,t+2,1,[V1,V2]);weed(c,A,170,300-y,560-y,t+3,1,[V1,V2]);
      const by=DEEP+238-sy,PXY=[37,by+26];if(by<346&&R<330){c.drawImage(bed(A),0,by);if(o.hint){const p=cv(A,'pint',20,30,(q,r)=>{const k=A.pin('plain',30),g=k.getContext('2d').getImageData(0,0,k.width,k.height),D=g.data;for(let i=0;i<D.length;i+=4){D[i]=D[i]*.62+10;D[i+1]=D[i+1]*.74+14;D[i+2]=D[i+2]*.72+14;}const m=A.mk(k.width,k.height);m.getContext('2d').putImageData(g,0,0);q.drawImage(m,10-(k.width>>1),0);});c.drawImage(p,PXY[0]-10,PXY[1]-26);c.drawImage(bed(A),20,27,36,8,20,by+27,36,8);}}
      if(by<346&&R<330){        weed(c,A,66,by-40,by+30,t+4,1,[V1,V3,V4]);weed(c,A,120,by-26,by+34,t+5,.9,[V1,V2]);weed(c,A,166,by-60,by+30,t+6,1,[V1,V3,V4]);}
      if(R<330)shoal(c,A,t,A.lerp(120,178,A.sg(t,.5,2.3)),t>1.98?[PXY[0],PXY[1]-10]:null);
      if(by<360&&R<330)for(let i=0;i<26;i++){const h=n=>A.hash(i*13+3,n*7+300),q=Math.max(0,t-1.98),g=1-Math.exp(-q*7),a=(i*.618%1)*TAU,rr=Math.sqrt((i+.5)/26),x=PXY[0]+Math.cos(a)*(rr*15+g*(38+h(2)*34))+Math.sin(t*3+i)*2,y=PXY[1]-12+Math.sin(a)*(rr*19+g*(30+h(3)*24))-g*16+Math.sin(t*4+i*2)*1.5,L=q>0?Math.cos(a)<0:i%2,k=fish(A,6+(i%3),q>0&&q<.08?1:0,i%5===1);c.save();c.translate(Math.round(x),Math.round(y));if(L)c.scale(-1,1);c.drawImage(k,-14,-10);c.restore();}
      // bubbles: a rush of them as we go in, then a few
      for(let i=0;i<46;i++){const b=A.hash(i,91)*.5,q=t-b*.4,X=90+(A.hash(i,92)-.5)*170*(.4+q)+Math.sin(t*5+i)*2,Y=200+A.hash(i,93)*190-q*(300+A.hash(i,94)*330)-0;if(q>0&&Y>-60)bub(c,A,X,Y,1+A.hash(i,95)*5);}
      for(let i=0;i<16;i++){const p=(t*.45+A.hash(i,96))%1;bub(c,A,20+A.hash(i,97)*140+Math.sin(t*4+i)*3,350-p*420,.8+A.hash(i,98)*2.4);}
      // leaves nearest to us, going by dark
      weed(c,A,-4,250-y*1.5,900-y*1.5,t,2.6,[K,'#10261f']);weed(c,A,186,700-y*1.5,1330-y*1.5,t+2,2.8,[K,'#10261f']);
    });
    if(half&&cut<345)clip(Math.max(-45,cut),345,()=>{
      A.under(c,o);const dim=1-A.io(A.sg(t,3.7,4.7));
      if(dim>0){const n=Math.round(dim*5)/5;A.dark(c,n*.62,'#04120f');
        // the tank's light on the boards, still moving
        for(let y=Math.max(70,Math.round(ry+R*.3));y<300;y++){const k=(y+73)/220,Y=5200/(y+73),W=Math.min(90,71*k),a=Math.sin(Y*.42+t*1.7)*1.6,b=Y*.55-t*1.3,e=dim*(.62-Math.abs(y-185)/420);for(let x=Math.ceil(90-W);x<90+W;x++){if(A.thr(x,y)>=e)continue;const X=(x-90)/k,v=Math.sin(X*.17+a+Math.sin(X*.06+b)*1.1)+Math.sin(X*.085-b*1.4+t);if(v<.1&&v>-.1){c.fillStyle=v<.035&&v>-.035?W4:W3;c.fillRect(x,y,1,1);}}}}
      // and there it goes, in the window over the lane
      const v=A.sg(t,3.25,4.7);if(v>0&&v<1){c.save();c.beginPath();c.rect(4,12,172,34);c.clip();const X=A.lerp(120,-20,v),Y=30-Math.sin(v*3)*5,fl=Math.sin(t*8)*5;poly(c,[[X-9,Y],[X-2,Y-3],[X+4,Y-6-fl],[X+7,Y-5-fl],[X+7,Y-1],[X+24,Y+2],[X+7,Y+2],[X+6,Y+4+fl*.6],[X+1,Y+3]],K);poly(c,[[X-7,Y],[X-2,Y-2],[X+4,Y-5-fl],[X+6,Y-1],[X+4,Y+1]],'#486048');c.restore();}
      // the plate the right way round
      const h=A.sg(t,HOIST,5.12),up=h<.16?-Math.sin(h/.16*Math.PI)*5:Math.pow((h-.16)/.84,1.7)*245,sw=t-3.0,s=Math.exp(-sw*1.1)*Math.sin(sw*5.2)*7*(h>0?1-h:1),py=Math.round(84-up);
      if(py>-130){for(const x of[40,140])chain(c,A,x+s*.6,-46,py+13,false);if(h<=0)for(let j=0;j<8;j++)for(let x=0;x<130;x++)if(A.thr(x,j)<.5)A.px(c,26+s+x+3,py+68+j*1,1,1,'#04120f');c.drawImage(plate(A,o.name,false),Math.round(15+s),py);
        // a shine crosses it, and it drips
        const g=A.sg(t,3.55,3.95);if(g>0&&g<1)for(let j=10;j<62;j++)for(let i=0;i<9;i++){const X=Math.round(g*190-20-j*.5+i);if(X>6&&X<142&&(i<6||i===8)&&A.thr(X,j)<.6)A.px(c,15+s+X,py+j,1,1,B5);}
        for(let i=0;i<9;i++){const q=(t-3.1)*1.1-A.hash(i,71)*1.1;if(q>0&&q<.8&&h<=0)A.px(c,24+s+A.hash(i,72)*132,py+66+q*q*380,1,3,i%2?W6:W8);}}
    });
    if(t>=RAY&&ry+R*1.75>-60)ray(c,A,rx,ry,R,t);
  }});
})();
