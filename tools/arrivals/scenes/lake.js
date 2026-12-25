// Cherry Beach: a full moon, the tide goes out further than it should, the lighthouse comes round over what it left, and on the third sweep it is boards.
// The painting stands at 1x in the middle of a taller picture. By the last sweep the view has tilted until it sits exactly where the lane's window shows it.
{const ID='lake',T0=45,WH=500,HZ=122,PY=100,TILT=92,LAMP=[117,106];
const K=(A,k,f)=>A.keep(ID+k,f),lay=(A,k,w,h,f)=>K(A,k,()=>{const v=A.mk(w,h);f(v.getContext('2d',{willReadFrequently:true}),v);return v;});
const R=(q,x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const v of p){a=Math.min(a,v[1]);b=Math.max(b,v[1]);}for(let y=Math.floor(a);y<=b;y++){const X=[],v=y+.5;for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((e,f)=>e-f);for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);if(r>l)q.fillRect(l,y,r-l,1);}}};
const ln=(q,x0,y0,x1,y1,col,w=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));q.fillStyle=col;for(let i=0;i<=n;i++)q.fillRect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w);};
const edge=(q,v,col)=>{const w=v.width,h=v.height,im=q.getImageData(0,0,w,h),D=im.data,s=new Uint8Array(w*h);for(let i=0;i<w*h;i++)s[i]=D[i*4+3]>128?1:0;const n=parseInt(col.slice(1),16);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;if((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])){D[i*4]=n>>16;D[i*4+1]=n>>8&255;D[i*4+2]=n&255;D[i*4+3]=255;}}q.putImageData(im,0,0);};
const recol=(A,k,src,f)=>K(A,k,()=>{const v=A.mk(src.width,src.height),q=v.getContext('2d');q.drawImage(src,0,0);const im=q.getImageData(0,0,v.width,v.height),D=im.data,M=new Map();for(let i=0;i<D.length;i+=4){if(D[i+3]<128)continue;const c=D[i]<<16|D[i+1]<<8|D[i+2];let o=M.get(c);if(!o){o=f([D[i],D[i+1],D[i+2]]);M.set(c,o);}D[i]=o[0];D[i+1]=o[1];D[i+2]=o[2];}q.putImageData(im,0,0);return v;});
// the moonlit night, and the same thing with the lamp on it
const dim=([r,g,b])=>[r*.6,g*.66,b*.74+4].map(v=>Math.round(v/3)*3),lit=([r,g,b])=>{const l=(r+g+b)/3;return[r*1.35+34,g*1.3+26,b*1.1+8].map(v=>Math.min(255,Math.round((l>150?Math.min(v,[255,246,205][0]):v)/3)*3));};
const sky=(A,q)=>{const S=['#050f1e','#07182c','#0a2440','#0c3151'];q.drawImage(A.paint(ID+'sky',180,PY+T0,(x,y)=>A.ramp(S,Math.min(.999,y/(PY+T0-30)),x,y)),0,-T0);
  for(let i=0;i<46;i++){const x=A.hash(i,1)*180|0,y=-T0+A.hash(i,2)*136|0;R(q,x,y,1,1,i%5?'#5d7a94':'#fef1b0');if(i%11===0){R(q,x-1,y,3,1,'#5d7a94');R(q,x,y-1,1,3,'#5d7a94');R(q,x,y,1,1,'#fef1b0');}}
  // long clouds, lit from below by the moon
  for(const[cx,cy,w,s]of[[52,72,104,1],[150,50,96,2],[18,26,80,3],[120,8,70,4],[60,-22,110,5]])for(let j=0;j<9;j++){const u=j/8;for(let k=0;k<6;k++){const l=w*(.25+.5*A.hash(s*9+k,j>>1))*Math.sin(Math.PI*(.18+u*.7)),x=cx-w/2+A.hash(s*7+k,3)*w*.8;R(q,x-l/2,cy+j-4,l,1,j<3?'#12365a':j<6?'#1b456c':j===6?'#3d6485':'#86987f');}}
};
const ground=(A,q,cols,key)=>{const[base,d1,d2,d3]=cols;R(q,0,HZ+18,180,400,base);for(let y=HZ+18;y<WH-T0;y++){const d=(y-HZ)/320,n=d<.3?3:2;for(let i=0;i<n;i++){const h=A.hash(y*7+i,key),l=(3+d*44)*(.5+h),x=A.hash(y*5+i,key+1)*220-20;if(A.hash(y+i*31,key+2)<.8)R(q,x,y,l,1+(d>.35?1:0)+(d>.7?1:0),h<.45?d1:h<.86?d2:d3);}}};
const water=A=>lay(A,'water',200,WH,(q,v)=>{q.translate(0,T0);ground(A,q,['#090e15','#0c3151','#0b2138','#1b456c'],11);q.translate(0,-T0);q.drawImage(v,0,0,20,WH,180,0,20,WH);});
const sandArt=(A,q)=>{ground(A,q,['#452718','#5a321c','#65391d','#804e27'],23);
  // ripples the water left, and pools with the sky in them
  for(let y=HZ+20;y<WH-T0;y+=2+((y-HZ)/36|0)){const d=(y-HZ)/320;for(let x=-10;x<180;){const l=6+d*30+A.hash(x,y)*18*d;if(A.hash(x+3,y)<.55){R(q,x,y+Math.round(Math.sin(x*.06+y)*d*3),l,1+(d*2|0),'#33190f');R(q,x+2,y+1+(d*2|0)+Math.round(Math.sin(x*.06+y)*d*3),l-3,1,'#91602f');}x+=l+4+d*12;}}
  for(const[x,y,w,h]of[[150,160,42,5],[20,176,50,6],[96,196,34,5],[168,246,50,9],[84,292,64,10],[14,330,60,11],[150,356,76,13],[60,410,90,16]]){for(let j=-h;j<=h;j++){const l=w*Math.sqrt(1-j*j/(h*h+1))*(.86+.14*A.hash(j,x));R(q,x-l/2,y+j/1.6,l,1,j<-h*.55?'#1c0f0a':j<h*.35?'#0b2138':'#0c3151');if(j===Math.round(h*.2))R(q,x-l*.2,y+j/1.6,l*.3,1,'#86987f');}}};
const bottle=(q,x,y,f)=>{poly(q,[[x,y],[x+9*f,y-2],[x+9*f,y+3],[x,y+5]],'#1d5a4a');R(q,Math.min(x+9*f,x+14*f),y-1,5,3,'#1d5a4a');R(q,Math.min(x+f,x+6*f),y,5,1,'#9fd4a8');R(q,x-1,y+5,12,1,'#1c0f0a');};
const ribs=(A)=>lay(A,'ribs',96,70,(q,v)=>{for(let i=0;i<8;i++){const x=10+i*10,h=20+Math.sin((i+1)/9*Math.PI)*30,b=60-i*1.2;let px0=x,py0=b;for(let k=1;k<=10;k++){const u=k/10,X=x+Math.sin(u*2.2)*9-u*3,Y=b-h*u;ln(q,px0,py0,X,Y,'#2a160d',4-(u*2|0));ln(q,px0-1,py0,X-1,Y,'#a06831',1);px0=X;py0=Y;}}
  poly(q,[[2,58],[92,49],[94,53],[4,64]],'#65391d');ln(q,3,58,92,49,'#c67f32');edge(q,v,'#120a08');});
// the boat in front, sails up, as in the painting
const boat=A=>lay(A,'boat',84,150,(q,v)=>{const hull=[[6,112],[78,108],[68,128],[18,130]];ln(q,39,4,39,112,'#2c1a12',2);poly(q,[[37,10],[36,104],[7,103]],'#fef1b0');poly(q,[[37,42],[36,104],[17,104],[30,60]],'#eac778');poly(q,[[42,18],[72,100],[42,103]],'#dbab81');poly(q,[[42,18],[58,60],[56,101],[42,103]],'#f3d890');for(let y=30;y<100;y+=17){ln(q,37-(y-8)*.3,y,36,y+2,'#c9975a');ln(q,42,y+4,43+(y-14)*.33,y+2,'#b07f51');}
  ln(q,37,10,7,103,'#fffbe0');poly(q,[[41,2],[41,9],[29,6]],'#c02418');R(q,8,104,64,2,'#4a2814');poly(q,hull,'#9d170d');poly(q,[[6,112],[78,108],[76,113],[8,117]],'#fef1b0');poly(q,[[8,117],[76,113],[74,116],[10,119]],'#d2a85e');poly(q,[[13,124],[71,121],[68,128],[18,130]],'#5f0d0a');for(const x of[24,38,52])R(q,x,119,3,2,'#f3a840');edge(q,v,'#0b0a10');});
const buoy=(A,name)=>lay(A,'buoy'+name,104,156,(q,v)=>{const X=52;
  // cage and lamp
  for(const s of[-1,1]){ln(q,X+s*20,64,X+s*7,22,'#5e1210',3);ln(q,X+s*20-1,64,X+s*7-1,22,s<0?'#e0523a':'#9d170d',1);}ln(q,X-15,46,X+15,46,'#9d170d',2);ln(q,X-18,58,X+11,24,'#6a0f0c');ln(q,X+18,58,X-11,24,'#6a0f0c');R(q,X-9,18,18,5,'#9d170d');R(q,X-9,18,18,1,'#e0523a');R(q,X-5,6,10,12,'#f3a840');R(q,X-5,6,4,12,'#fff2c0');R(q,X-6,3,12,3,'#5e1210');R(q,X-2,0,4,3,'#5e1210');
  // the bell
  poly(q,[[X-6,52],[X-3,40],[X+4,40],[X+7,52]],'#c67f32');R(q,X-4,42,2,9,'#f9cd68');R(q,X-1,52,3,4,'#65391d');
  // the can: light from the moon on its left
  const T=['#5e1210','#8a150d','#a81c10','#c8301c'],C=['#8d744c','#c8a668','#ecd596','#fef1b0'];const rows=(y0,y1,P,w0,w1)=>{for(let y=y0;y<y1;y++){const w=w0+(w1-w0)*(y-y0)/(y1-y0),n=Math.round(w);for(let x=-n;x<=n;x++){const u=(x+n)/(2*n),L=1-Math.abs(u-.24)*1.5;R(q,X+x,y,1,1,P[Math.max(0,Math.min(3,Math.floor(L*4+(A.thr(x+64,y)-.5)*.45)))]);}}};
  rows(62,72,T,34,42);rows(72,126,C,42,42);rows(126,140,T,42,38);rows(140,149,T,38,24);
  for(let x=-42;x<=42;x++){const k=Math.round(2*Math.sqrt(1-x*x/1800));R(q,X+x,70+k,1,1,'#3c0a08');R(q,X+x,125+k,1,1,'#3c0a08');}for(let i=-3;i<4;i++)R(q,X+i*11-1,66,2,2,'#3c0a08');for(const[x,y,l]of[[-30,74,9],[12,74,6],[31,74,12],[-10,117,8],[24,113,12]]){R(q,X+x,y,1,l,'#a2622c');R(q,X+x+1,y+2,1,l-4,'#c08a4a');}
  const ws=name.split(' '),n=ws.length,sz=n>2?19:20;ws.forEach((w,i)=>A.name(q,w,X,99+(i-(n-1)/2)*17,sz,'#7d120b'));
  edge(q,v,'#0b0a10');for(let i=0;i<16;i++)R(q,X-30+A.hash(i,41)*58,136+A.hash(i,42)*10,3,1,'#3a5a3a');});
const BO={x:42,y:258},BU={x:128,y:292};
const put=(q,v,x,y,a,px,py)=>{q.save();q.translate(Math.round(x),Math.round(y));if(a)q.rotate(a);q.drawImage(v,-px,-py);q.restore();};
const pnt=(A,n)=>recol(A,'p'+n,A.art(ID,n),c=>{const h=A.hex(...c);return({'#123555':[12,49,81],'#153a5a':[12,49,81],'#10151a':[9,14,21],'#16191c':[9,14,21],'#4b2a18':[69,39,24]})[h]||c;});
// the whole beach as the tide leaves it, drawn once: plain, and with the hint
const beach=(A,o,pins)=>lay(A,'beach'+(pins?1:0)+o.name,180,WH,q=>{q.imageSmoothingEnabled=false;q.translate(0,T0);sky(A,q);sandArt(A,q);q.drawImage(pnt(A,1),0,PY);q.drawImage(ribs(A),-22,280);bottle(q,98,232,1);bottle(q,64,350,-1);bottle(q,30,262,1);bottle(q,150,398,1);
  for(const[x,y,s]of[[84,262,4],[28,382,6],[118,372,5]])for(let i=0;i<5;i++){const a=i*1.2566-1.57;ln(q,x,y,x+Math.cos(a)*s,y+Math.sin(a)*s*.6,'#d0703a',2);}
  // the buoy's chain and its block
  R(q,78,322,20,11,'#120a08');R(q,79,323,18,8,'#64574d');R(q,79,323,18,2,'#a09080');for(let i=0;i<8;i++){R(q,96+i*4,322-Math.sin(i/7*3.1)*-5-i*2.6,3,2,'#120a08');R(q,96+i*4,321-Math.sin(i/7*3.1)*-5-i*2.6,2,1,'#c67f32');}
  const P=[];if(pins)for(let r=0;r<6;r++){const y=149+r*r*.75+r*6,s=.13+r*.024,n=Math.round(17-r*.8);for(let i=0;i<n;i++)P.push([(i+.5+(r%2?.5:0))*180/n+(A.hash(i,r+90)-.5)*5,y+(A.hash(r,i+70)-.5)*4,s]);}
  const pin=A.pin('plain',64),dp=(x,y,s)=>{const w=pin.width*s,h=pin.height*s;R(q,x-w*.7,y-1,w*1.6,Math.max(1,3*s*3),'#1c0f0a');q.drawImage(pin,Math.round(x-w/2),Math.round(y-h),Math.round(w),Math.round(h));};let bo=0,bu=0;for(const p of P.concat([[0,1e4,0]])){if(!bo&&p[1]>BO.y){bo=1;R(q,8,BO.y-3,84,5,'#1c0f0a');put(q,boat(A),BO.x,BO.y+3,BOA,42,129);}if(!bu&&p[1]>BU.y){bu=1;R(q,86,BU.y-5,90,8,'#1c0f0a');put(q,buoy(A,o.name),BU.x,BU.y+4,BUA,52,148);}if(p[2])dp(...p);}
});
const BOA=-.3,BUA=.17;
// it leans, goes, and lands at .62 of the way; then one small rock back
const settle=(A,t,a)=>{const u=A.sg(t,a,a+.6);if(u<.62)return Math.pow(u/.62,2.6);const v=(u-.62)/.38;return 1-Math.sin(v*Math.PI*1.5)*.09*(1-v)*(1-v)*2;};
const shift=(A,t)=>Math.round(-TILT*A.io(A.sg(t,2.5,3.45)));
// the beam as rows: the lamp at (lx,ly), its middle at angle a (PI is left, PI/2 is toward us, 0 is right)
const rowx=(lx,ly,a,y)=>{const s=Math.sin(a);if(s<.015)return Math.cos(a)<0?-1e4:1e4;return lx+(y-ly)*Math.cos(a)/s;};
const SW=[[1.75,2.5,0],[2.7,3.34,1],[3.45,4.68,0]];
// everything slow is drawn before the first frame, not in the middle of a move
const WARM={},warm=(k,f)=>{if(!WARM[k]){WARM[k]=1;f();}};
ARR.add(ID,{len:4.78,brief:2.8,stillAt:1.0,marks:{bell:.25,tideOut:.6,buoySettles:1.32,boatSettles:1.57,tideFar:1.8,sweep1:1.95,sweep2:2.85,sweep3:3.6,boards:3.95,home:4.65},cues:[],draw(c,t,o,A){
  if(!A.art(ID,0)||!A.art(ID,1)){A.under(c,o);return;}
  const {sg,io}=A;warm('warm'+o.name+(o.hint?1:0),()=>{const v=A.mk(180,390).getContext('2d'),B=beach(A,o,false);for(const[a,b]of[['dk',dim],['lt',lit]])recol(A,a+o.name,B,b);if(o.hint)recol(A,'lp'+o.name,beach(A,o,true),lit);ARR.S.lake.draw(v,.7,o,A);return 1;});const sy=shift(A,t),night=io(sg(t,1.3,1.9)),B=beach(A,o,false),bl=(v,y0,h,x0=0,w=180)=>c.drawImage(v,x0,y0+T0,w,h,x0,y0+sy,w,h);
  // ---- until the tide is out
  const u=sg(t,.6,1.85);
  if(u<1){c.drawImage(K(A,'open'+o.name,()=>{const v=A.mk(180,WH),q=v.getContext('2d');q.translate(0,T0);sky(A,q);q.save();sandArt(A,q);q.restore();q.drawImage(ribs(A),-22,280);bottle(q,98,232,1);bottle(q,64,350,-1);bottle(q,30,262,1);bottle(q,150,398,1);q.drawImage(pnt(A,1),0,PY);return v;}),0,-T0);
    const w=water(A),ye=x=>{const y=A.lerp(400,HZ-1,1-Math.pow(1-u,1.9)),d=(y-HZ)/260;return y+(Math.sin(x*.05+t*2)*9+Math.sin(x*.13-t*3)*4+Math.sin(x*.021+1)*12)*d;},p0=pnt(A,0);
    for(let x=0;x<180;x+=2){const e=Math.round(u>0?ye(x):400),d=(e-HZ)/260;c.drawImage(p0,x,0,2,Math.min(40,Math.max(0,e-PY)),x,PY,2,Math.min(40,Math.max(0,e-PY)));const y1=PY+40;if(e>y1){for(let y=y1;y<e;y+=24){const k=Math.min(24,e-y),of=Math.round(Math.sin(t*1.5+y*.21)*(2+(y-HZ)*.02));c.drawImage(w,(x+of+360)%180,y+T0,2,k,x,y,2,k);}}
      if(u>0&&e<395){const f=1+Math.round(d*3);R(c,x,e-f,2,f,'#dfe6c8');R(c,x,e,2,2+d*9,'#1a1716');R(c,x,e+2+d*9,2,1+d*7,(x>>1)%2?'#2a1a14':'#33190f');if(A.hash(x,(t*9|0))<.35)R(c,x,e-f-3-d*6,2,1,'#86987f');}}
    // the moon's road, over water, and thin over wet sand
    for(let y=PY+40;y<346;y+=2+((y-HZ)/60|0)){const d=(y-HZ)/220,e=ye(47),on=u<=0||y<e,w0=8+d*17,n=1+(d*1.6|0);if(!on&&A.hash(y,5)<.5)continue;const w2=w0*(.35+.65*A.hash(y,(t*5+A.hash(y,8)*3)|0))*(on?1:.55),x=47+Math.sin(y*.5+t*3)*2.5*(1+d*2);if(d<.14)continue;R(c,x-w2/2,y,w2,n,on?(A.hash(y,(t*4|0)+9)<.5?'#fef1b0':'#f3a840'):'#86602f');if(on)R(c,x-w2/2-5-d*8,y+1,4+d*6,1,'#c67f32');}
    // the boat, then the buoy: they ride the swell, then sit down
    const k1=settle(A,t,1.2),k2=settle(A,t,.95),b1=Math.sin(t*2.1)*2*(1-sg(t,.7,1.2)),b2=Math.sin(t*2.6+.6)*2.6*(1-sg(t,.55,.95));
    if(t<1.22){for(let j=0;j<16;j++){const w2=(46-j*2)*(.6+.5*A.hash(j,(t*5|0)));if(j%2)R(c,BO.x-w2/2+Math.sin(j+t*4)*2,BO.y+j*2,w2,1,j<5?'#5f0d0a':'#86602f');}}else R(c,8,BO.y-3,84,5,'#1c0f0a');
    put(c,boat(A),BO.x,BO.y-4*(1-Math.min(1,k1))+b1+3*k1,BOA*k1+(t<1.22?Math.round(Math.sin(t*1.7)*1.4)*.02:0),42,129);if(t<1.22)R(c,BO.x-34,BO.y-5,68,1,'#1b456c');
    if(t<.88){for(let j=0;j<22;j++){const w2=(26-j*.7)*(.4+.9*A.hash(j,(t*6|0))),s=A.hash(j,(t*3|0)+7)*2-1;R(c,BU.x+s*(30-j*.6)-w2/2,BU.y+1+j*2.2,w2,j>9?2:1,j<7?(j%3?'#5e1210':'#8a150d'):j%4===1?'#c8a668':j%4===3?'#8d744c':'#54503f');}}else R(c,86,BU.y-5,90,8,'#1c0f0a');
    put(c,buoy(A,o.name),BU.x,BU.y-5*(1-Math.min(1,k2))+b2+4*k2,BUA*k2,52,148);
    if(t<.88){const y=BU.y-12;for(let i=0;i<9;i++)R(c,BU.x-46+i*11+Math.sin(t*3+i)*2,y+Math.abs(i-4)*-.6+(i%2),8,1,i%3?'#1b456c':'#86987f');R(c,BU.x-36,y+3,72,18,'#090e15');for(let i=0;i<8;i++)R(c,BU.x-34+i*9+Math.sin(t*4+i*2)*2,y+4+(i*5)%14,7,1,i%2?'#5e1210':'#0c3151');}
    if(night>0)c.save(),c.globalAlpha=night*.42,R(c,0,-T0,180,390,'#04101f'),c.restore();
  }else{
    const DK=recol(A,'dk'+o.name,B,dim);c.drawImage(DK,0,sy-T0);if(night<1){c.save();c.globalAlpha=1-night;c.drawImage(B,0,sy-T0);c.restore();}
  }
  // ---- the lighthouse comes round
  const lx=LAMP[0],ly=LAMP[1]+sy;
  for(let i=0;i<3;i++){const[a,b,pins]=SW[i];if(t<a||t>b)continue;const k=sg(t,a,b),q=i===2?io(k)*.55+k*.45:k,an=Math.PI*(1.04-q*1.08),hw=.17,L=pins&&o.hint?recol(A,'lp'+o.name,beach(A,o,true),lit):recol(A,'lt'+o.name,B,lit),src=u<1?null:L;
    if(i===2){laneBehind(c,o,A,lx,ly,an+hw*.2);}
    for(let y=Math.max(-T0,ly+1);y<T0+300;y++){let x0=rowx(lx,ly,Math.min(Math.PI,an+hw),y),x1=rowx(lx,ly,Math.max(0,an-hw),y);const f=(A.thr(y,y>>2)-.5)*2;if(i===2)x0=Math.max(x0,rowx(lx,ly,Math.min(Math.PI,an+hw*.2),y));x0=Math.round(A.cl(x0+f*2,0,180));x1=Math.round(A.cl(x1-f*2,0,180));if(x1<=x0)continue;if(src)c.drawImage(src,x0,y-sy+T0,x1-x0,1,x0,y,x1-x0,1);else{c.globalAlpha=.32;R(c,x0,y,x1-x0,1,'#fdeeab');c.globalAlpha=1;}
      // the light itself, near the lamp
      const w=x1-x0,near=1-(y-ly)/110;if(near>0&&(y&1))for(let x=x0+(y&2?1:0);x<x1;x+=2)if(near*.8>A.thr(x>>1,y>>1))R(c,x,y,1,1,'#fdeeab');}
    A.glow(c,lx,ly,9,'#fff6cd',1);R(c,lx-2,ly-1,4,3,'#fffbe8');}
  if(t>SW[2][1]){A.under(c,o);return;}
  if(t>=SW[2][0]){// the hall's ceiling comes down over the sky
    const v=Math.round(A.lerp(-70,0,A.back(sg(t,3.85,4.4),1.1)));if(v>-70){R(c,0,-T0,180,v+T0,'#0a0604');if(o.lane){c.drawImage(o.lane,0,0,180,11,0,v,180,11);const w=Math.round(180*sg(t,3.85,4.45));if(w)c.drawImage(o.lane,0,11,w,5,0,11,w,5);}}}
}});
// everything the beam has already crossed is the lane
function laneBehind(c,o,A,lx,ly,a){const im=o.lane;for(let y=Math.max(-T0,ly+1);y<T0+300;y++){const x=Math.round(A.cl(rowx(lx,ly,A.cl(a,0,Math.PI),y)+(A.thr(y,y>>2)-.5)*4,0,180));if(x<=0)continue;if(y<300&&im)c.drawImage(im,0,y,x,1,0,y,x,1);else R(c,0,y,x,1,'#0a0604');}}
}
