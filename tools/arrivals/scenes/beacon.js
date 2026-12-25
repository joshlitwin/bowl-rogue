// Beacon: up the outside of the tower on a window cleaner's cradle, through the cloud, to the lamp on top; it blinks, the city blinks back, and we go down the lift with its light.
{const ID='beacon';
// small drawing tools: hard edges only
const K=(A,k,f)=>A.keep(ID+k,f),lay=(A,k,w,h,f)=>K(A,k,()=>{const v=A.mk(w,h);f(v.getContext('2d',{willReadFrequently:true}),v);return v;});
const R=(q,x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const v of p){a=Math.min(a,v[1]);b=Math.max(b,v[1]);}for(let y=Math.floor(a);y<=b;y++){const X=[],v=y+.5;for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((e,f)=>e-f);for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);if(r>l)q.fillRect(l,y,r-l,1);}}};
const ln=(q,x0,y0,x1,y1,col,w=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));q.fillStyle=col;for(let i=0;i<=n;i++)q.fillRect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w);};
const edge=(q,v,col)=>{const w=v.width,h=v.height,im=q.getImageData(0,0,w,h),D=im.data,s=new Uint8Array(w*h);for(let i=0;i<w*h;i++)s[i]=D[i*4+3]>128?1:0;const n=parseInt(col.slice(1),16);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;if((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])){D[i*4]=n>>16;D[i*4+1]=n>>8&255;D[i*4+2]=n&255;D[i*4+3]=255;}}q.putImageData(im,0,0);};
const SKY=['#2a6cae','#3583c5','#5686bd','#6e84b5','#9d84aa','#bb899e','#de8b83','#f4916e','#f8a561'],DEEP=['#142a52','#1f4a86','#3a6aa8','#6e84b5','#9d84aa','#bb899e','#de8b83','#f4916e','#f8a561'];
const B0='#1c0f12',B1='#3d2421',B2='#553029',B3='#703d32',B4='#8e4c38',B5='#b7643e',HOT='#f8a561',YE='#ffd98a';
const GR=['#123f3a','#1f7a5c','#3fc07c','#80fb8f','#e6ffdc'],AM=['#4a2412','#a0521a','#f09428','#ffd060','#fff2c8'];
// a bank of cloud from many round heads, the sun low on the right
const bank=(A,k,w,h,L,cols)=>A.paint(ID+k,w,h,(x,y)=>{let hit=null;for(let i=L.length-1;i>=0;i--){const d=L[i],a=(x-d[0])/d[2],b=(y-d[1])/(d[2]*.86);if(a*a+b*b<1){hit=[a,b];break;}}if(!hit)return null;const v=.42+hit[0]*.3-hit[1]*.42;return A.ramp(cols,Math.max(.02,v),x,y);});
const PUFF=['#6e84b5','#8a86b0','#a88aa6','#cf8c92','#ee9a80','#fbc08c','#ffe0b0'];
// ---------- the face of the tower ----------
const FW=136,FH=104,NF=8;
const deco=(q,x,y,w)=>{R(q,x,y,w,34,B2);R(q,x,y,w,2,B4);R(q,x,y+2,w,1,B0);R(q,x,y+31,w,3,B0);for(let i=0;i<w-6;i+=10){poly(q,[[x+3+i,y+26],[x+8+i,y+8],[x+13+i,y+26]],B3);ln(q,x+8+i,y+8,x+13+i,y+26,B5);ln(q,x+3+i,y+26,x+8+i,y+8,B1);R(q,x+7+i,y+19,3,7,B1);}};
const frame=(q,x,y)=>{R(q,x-3,y-3,54,72,B0);R(q,x-2,y-2,52,1,B3);R(q,x+49,y-2,2,70,B5);R(q,x-3,y+66,56,4,B4);R(q,x-3,y+66,56,1,HOT);R(q,x-3,y+70,56,2,B0);};
const bars=(q,x,y)=>{R(q,x+23,y,2,66,B0);R(q,x,y+20,48,2,B0);R(q,x+25,y,1,66,B2);};
const room=(q,x,y,a,b,f)=>{R(q,x,y,48,66,a);R(q,x,y+50,48,16,b);if(f)f(x,y);};
const front=A=>lay(A,'front',FW+10,FH*NF,(q,v)=>{
  R(q,0,0,FW,FH*NF,B1);
  // brickwork
  for(let y=0;y<FH*NF;y+=4){R(q,0,y,FW,1,'#331d1c');for(let x=(y>>2)%2*5;x<FW;x+=10)R(q,x,y,1,4,'#331d1c');for(let i=0;i<4;i++)if(A.hash(y,i)<.5)R(q,(A.hash(y,i+5)*14|0)*10+(y>>2)%2*5+1,y+1,9,3,A.hash(y,i+9)<.5?'#4a2a25':'#442622');}
  for(let k=0;k<NF;k++){const y=FH*(NF-1-k);for(const x of[12,76])deco(q,x-4,y+72,56);R(q,0,y+70,FW,2,B0);R(q,0,y+69,FW,1,B4);
    const W=[12,76],desk=(x,y)=>{R(q,x+2,y+46,30,3,B3);R(q,x+4,y+49,3,17,B1);R(q,x+27,y+49,3,17,B1);};
    for(let j=0;j<2;j++){const x=W[j],yy=y+2;frame(q,x,yy);
      if(k===0&&j===0)room(q,x,yy,'#e09a4c','#8e4c38',()=>{R(q,x,yy,48,14,'#c07a3c');desk(x,yy);poly(q,[[x+8,yy+34],[x+20,yy+34],[x+24,yy+40],[x+5,yy+40]],'#1f7a5c');R(q,x+13,yy+40,2,6,B1);R(q,x+5,yy+40,19,1,YE);R(q,x+34,yy+12,9,9,'#fff0c8');R(q,x+38,yy+14,1,4,B0);R(q,x+38,yy+17,3,1,B0);R(q,x+33,yy+36,12,30,B2);for(let i=0;i<3;i++){R(q,x+34,yy+38+i*9,10,7,B3);R(q,x+38,yy+41+i*9,2,1,HOT);}});
      if(k===0&&j===1)room(q,x,yy,'#f0b060','#a76a3c',()=>{for(let i=0;i<13;i++){R(q,x,yy+i*3,48,2,i%2?'#d8a468':'#e8bc80');R(q,x,yy+i*3+2,48,1,'#8e5a3a');}R(q,x+40,yy+38,1,12,B1);R(q,x+38,yy+50,4,3,B1);});
      if(k===1&&j===0)room(q,x,yy,'#2c1e2c','#201622',()=>{poly(q,[[x+30,yy+16],[x+44,yy+16],[x+44,yy+66],[x+30,yy+66]],'#c07a3c');poly(q,[[x+30,yy+66],[x+44,yy+66],[x+34,yy+60],[x+10,yy+66]],'#5a3a34');R(q,x+4,yy+40,16,26,'#3a2832');R(q,x+4,yy+40,16,1,'#6a4640');R(q,x+4,yy+6,18,12,'#3a2a3a');});
      if(k===1&&j===1)room(q,x,yy,'#eeb464','#9a5a38',()=>{R(q,x,yy,48,10,'#d0904c');desk(x+8,yy);R(q,x+17,yy+39,13,7,B1);R(q,x+19,yy+33,9,7,'#fff0c8');R(q,x+16,yy+45,15,1,B0);R(q,x+4,yy+18,14,10,'#b7643e');R(q,x+5,yy+19,12,8,'#5686bd');R(q,x+24,yy,1,12,B0);poly(q,[[x+18,yy+18],[x+22,yy+12],[x+27,yy+12],[x+31,yy+18]],'#1f7a5c');R(q,x+18,yy+18,13,1,'#fff2c8');});
      if(k===2)room(q,x,yy,j?'#ffc870':'#ffcf78','#c87a3e',()=>{for(let i=0;i<48;i++)R(q,x+i,yy+50,1,1,'#fff0b0');const s=y2=>{for(let i=0;i<48;i++)R(q,x+i,yy+y2+Math.sin((i+j*20)/47*Math.PI)*7,1,2,(i>>2)%3===0?'#c33a2c':(i>>2)%3===1?'#3a9a7a':'#fff6d8');};s(3);for(const[a,b,c]of[[9,15,'#e0523a'],[36,13,'#3fa07c'],[22,17,'#e88a2a']]){R(q,x+a,yy,1,b-4,B2);A.disc(q,x+a,yy+b,5.4,c);R(q,x+a-3,yy+b-3,2,3,'#fff0c0');R(q,x+a-2,yy+b-6,5,1,B0);R(q,x+a-2,yy+b+5,5,1,B0);}});
      if(k===3&&j===0)room(q,x,yy,'#d88a48','#7a4030',()=>{R(q,x,yy,48,12,'#b86e3a');for(let i=0;i<9;i++){R(q,x+i,yy,1,66-i*2,i%3?'#7d2c2c':'#9c3a34');R(q,x+47-i,yy,1,66-i*2,i%3?'#7d2c2c':'#a84238');}poly(q,[[x+27,yy+22],[x+35,yy+22],[x+39,yy+33],[x+23,yy+33]],'#fff0b8');R(q,x+30,yy+33,2,20,B1);A.glow(q,x+31,yy+28,17,'#ffd98a',.8);});
      if(k===3&&j===1)room(q,x,yy,'#c87e44','#6a3a2c',()=>{R(q,x+3,yy+6,42,60,B2);for(let r=0;r<4;r++){R(q,x+5,yy+8+r*15,38,12,B0);let bx=x+5;for(let i=0;i<14&&bx<x+40;i++){const w=2+(A.hash(i,r)*3|0),h=7+(A.hash(r,i+4)*5|0);R(q,bx,yy+20+r*15-h,w,h,['#9c3a34','#3a6a5a','#b7643e','#5686bd','#d8a468'][A.hash(i,r+20)*5|0]);bx+=w;}}});
      if(k>=4)room(q,x,yy,'#4a4a78','#6a5480',()=>{for(let i=0;i<66;i++)for(let p=0;p<48;p++)R(q,x+p,yy+i,1,1,A.ramp(['#2f4a7c','#4c5c8c','#7a6a94','#b07a8c','#d8887c'],i/70+(p-24)*.004,p,i));poly(q,[[x+4,yy+66],[x+24,yy],[x+32,yy],[x+12,yy+66]],'#8494b8');});
      if(k!==2)bars(q,x,yy);else{R(q,x+23,yy,2,66,B1);}
      if(k===3&&j===0){R(q,x+4,yy+62,34,6,'#a84238');R(q,x+4,yy+62,34,1,'#d8685a');R(q,x+4,yy+67,34,1,B0);}
      if(k===3&&j===1){R(q,x-2,yy+56,52,10,B4);R(q,x-2,yy+56,52,1,HOT);R(q,x-2,yy+65,52,1,B0);for(let i=0;i<16;i++){const p=x+i*3+1;ln(q,p,yy+56,p+(i%3-1)*2,yy+47-(i*5)%7,i%2?'#3a7a4a':'#2a5a3c');if(i%3===0)R(q,p-1,yy+45,3,3,'#e0523a');}}}
    // piers: one lit side each
    for(const x of[0,64,128]){R(q,x,y,8,FH,B3);R(q,x,y,1,FH,B0);R(q,x+6,y,2,FH,x===128?HOT:B5);R(q,x+7,y,1,FH,x===128?'#ffc88a':B4);R(q,x+3,y,1,FH,B2);for(let i=0;i<FH;i+=13)R(q,x+1,y+i,6,1,B1);}}
  // the side that has the sun
  R(q,FW,0,8,FH*NF,'#d8784a');for(let y=0;y<FH*NF;y+=4)R(q,FW,y,8,1,'#b7643e');R(q,FW,0,1,FH*NF,'#ffd098');R(q,FW+7,0,1,FH*NF,'#8e4c38');for(let y=0;y<FH*NF;y+=26)R(q,FW+3,y+4,3,14,B2);});
const dancer=(A,k)=>lay(A,'dn'+k,30,50,(q,v)=>{const f=k%2,p=k>>1,D='#2c1620';A.disc(q,15,9,4.4,D);if(p===0){poly(q,[[11,14],[19,14],[20,28],[25,48],[6,48],[11,28]],D);ln(q,12,16,f?3:5,f?8:22,D,2);ln(q,18,16,f?26:24,f?20:7,D,2);R(q,11,3,8,3,D);}else if(p===1){poly(q,[[10,14],[20,14],[19,30],[20,48],[16,48],[15,32],[13,48],[9,48],[11,30]],D);ln(q,19,16,25,f?7:10,D,2);ln(q,25,f?7:10,24,f?2:5,D,2);ln(q,11,16,5,24,D,2);R(q,9,3,12,2,D);R(q,12,0,7,4,D);}else{poly(q,[[10,14],[20,14],[20,48],[10,48]],D);ln(q,18,17,24,22+f,D,2);poly(q,[[22,18+f],[25,18+f],[29,34+f],[23,35+f]],'#a0521a');ln(q,24,18+f,19,12,'#a0521a');R(q,23,24+f,1,6,'#ffd060');}});
const cat=(A,f)=>lay(A,'cat'+f,40,22,(q,v)=>{const C='#e88a3a',D='#b85a24',H='#ffc070';for(let y=0;y<13;y++){const w=Math.sqrt(1-Math.pow((y-13)/13,2))*13;R(q,20-w,y+5,w*2,1,C);}R(q,10,6,20,1,H);R(q,13,5,14,1,H);for(const x of[15,20,25])ln(q,x,6,x+1,11,D);A.disc(q,10,13,5.4,C);poly(q,[[5,10],[6,5],[10,9]],C);poly(q,[[11,9],[14,5],[15,11]],C);R(q,6,9,7,1,H);R(q,7,14,3,1,D);R(q,11,14,2,1,D);R(q,5,16,3,1,'#fff0d0');const T=[[31,16],[34,17],[36,15-f*3],[36,12-f*4]];for(let i=1;i<4;i++)ln(q,...T[i-1],...T[i],C,3);R(q,T[3][0]-1,T[3][1]-1,3,3,'#fff0d0');edge(q,v,B0);});
// the cradle, and the one who works on it, from behind
const cradle=A=>lay(A,'cradle',150,70,(q,v)=>{const y=52;R(q,8,y,134,7,'#8a8f9c');R(q,8,y,134,2,'#d8d4c8');R(q,8,y+5,134,2,'#4a4a5c');for(let x=14;x<140;x+=12)R(q,x,y+3,6,1,'#5f6474');R(q,8,20,134,3,'#c8962c');R(q,8,20,134,1,'#ffe08a');R(q,8,36,134,2,'#9a6a1e');for(const x of[10,52,96,137]){R(q,x,20,3,33,'#c8962c');R(q,x+2,20,1,33,'#7a4e14');}for(const x of[2,136]){R(q,x,30,12,20,'#a02a20');R(q,x,30,12,2,'#e8604a');R(q,x+9,30,3,20,'#6a1a16');R(q,x+3,36,5,5,'#ffd060');R(q,x+4,16,3,14,'#5f6474');}edge(q,v,B0);});
const worker=(A,f)=>lay(A,'wk'+f,44,64,(q,v)=>{const N='#2c4a78',N1='#3f69a0',N2='#1c3052',S='#d8885c';R(q,13,58,7,4,'#2a1a18');R(q,22,58,7,4,'#2a1a18');poly(q,[[13,36],[29,36],[29,58],[22,58],[21,43],[20,58],[13,58]],N);R(q,27,38,2,20,N1);R(q,13,38,2,20,N2);
  poly(q,[[12,20],[30,20],[30,38],[13,38]],'#e8dcc0');R(q,27,21,3,17,'#fff6dc');R(q,12,21,2,17,'#a89a84');poly(q,[[15,28],[28,28],[29,38],[14,38]],N);ln(q,16,20,25,29,N,2);ln(q,27,20,18,29,N,2);R(q,20,28,2,2,'#ffd060');
  R(q,17,15,8,6,S);R(q,15,7,12,9,S);R(q,14,12,2,3,S);R(q,26,12,2,3,'#f0a878');R(q,15,13,12,3,'#4a2a1c');poly(q,[[14,11],[15,5],[20,2],[26,4],[28,11]],'#c03a2a');R(q,14,10,14,2,'#7a1c18');R(q,24,4,3,6,'#e8604a');
  // the arm and the squeegee
  const h=[[36,8],[38,16],[36,25],[31,13]][f];ln(q,28,23,h[0]-4,(h[1]+24)/2+1,'#e8dcc0',4);ln(q,h[0]-4,(h[1]+24)/2+1,h[0],h[1],S,3);R(q,h[0]-1,h[1]-6,2,7,'#4a4a5c');R(q,h[0]-7,h[1]-8,14,2,'#d8d4c8');R(q,h[0]-7,h[1]-6,14,1,'#2a2a34');ln(q,13,23,9,33,'#cabfa4',4);ln(q,9,33,11,40,S,3);edge(q,v,B0);});
// ---------- the top of it ----------
const crown=(A,name,m)=>lay(A,'crown'+name+m,140,330,(q,v)=>{const X=70,G=m===1?GR:m===2?AM:null,face=(x0,x1,y0,y1,n)=>{R(q,x0,y0,x1-x0,y1-y0,B2);for(let y=y0;y<y1;y+=4)R(q,x0,y,x1-x0,1,B1);const w=(x1-x0)/n;for(let i=0;i<=n;i++){const x=Math.round(x0+i*w)-2;R(q,Math.max(x0,x),y0,4,y1-y0,B3);R(q,Math.min(x1-1,x+3),y0,1,y1-y0,B5);}R(q,x1-5,y0,5,y1-y0,B5);R(q,x1-2,y0,2,y1-y0,HOT);R(q,x0,y0,2,y1-y0,B1);},cap=(x0,x1,y)=>{R(q,x0,y,x1-x0,5,B4);R(q,x0,y,x1-x0,1,G?G[3]:HOT);if(G)R(q,x0+2,y+1,x1-x0-4,1,G[2]);R(q,x0,y+4,x1-x0,1,B0);R(q,x1-4,y+1,4,3,HOT);};
  // shaft of the tower, going down
  face(24,116,160,330,4);for(let r=0;r<7;r++)for(let i=0;i<4;i++){const x=32+i*23-(i>1?1:0),y=182+r*26,l=A.hash(r,i+3)<.62;R(q,x-1,y-1,11,18,B0);R(q,x,y,9,16,l?'#f0a850':'#4c4468');if(l){R(q,x,y,9,5,YE);if(A.hash(i,r+9)<.4)R(q,x+5,y+7,3,9,B3);}else R(q,x+5,y,2,16,'#7a6a94');R(q,x+4,y,1,16,B0);}
  // the board
  face(12,128,96,160,1);R(q,16,102,108,53,B0);R(q,17,103,106,51,'#2a1620');for(let y=106;y<152;y+=3)R(q,18,y,104,1,'#331b26');R(q,17,103,106,1,B4);R(q,17,153,106,1,B4);cap(8,132,92);cap(10,130,158);
  for(let i=0;i<8;i++){const x=22+i*13;R(q,x,152,6,4,B4);R(q,x+1,151,4,1,'#fff2c8');}
  const ws=name.split(' '),n=ws.length;ws.forEach((w,i)=>{const y=129+(i-(n-1)/2)*23;for(const[a,b,k]of[[2,2,B0],[1,1,'#7a3a18'],[0,0,'#ffc860']]){const g=A.word(w,n>2?20:27,k);q.drawImage(g,Math.round(X-g.width/2)+a,y-(n>2?20:27)+b);}const g=A.word(w,n>2?20:27,'#fff2c8');q.drawImage(g,0,0,g.width,(n>2?20:27)-3,Math.round(X-g.width/2),y-(n>2?20:27),g.width,(n>2?20:27)-3);});
  // the steps up to the lamp
  face(34,106,74,92,5);for(let i=0;i<4;i++){R(q,42+i*15,79,8,13,B0);R(q,43+i*15,80,6,12,'#6a4038');for(let y=82;y<92;y+=3)R(q,43+i*15,y,6,1,B0);}cap(30,110,70);face(48,92,58,70,3);cap(44,96,54);
  // the lamp itself
  const L=G||['#1c2c34','#2c4a50','#3f6a6c','#6a9a94','#b8d8c8'];for(let y=22;y<54;y++)for(let x=-13;x<=13;x++){const u=Math.abs(x)/13,w=Math.abs((y-38)/16),r=(y-22)%5;R(q,X+x,y,1,1,A.ramp(L,Math.max(.02,(G?1.25:.75)-u*.75-w*.35-(r===0?.25:0)+(x<-5&&x>-9?.2:0)),x+16,y));}
  for(const x of[-14,-5,5,14])R(q,X+x-(x>0?0:1),22,2,32,B0);R(q,X-16,18,32,5,B3);R(q,X-16,18,32,1,G?G[3]:HOT);R(q,X+11,19,5,3,HOT);poly(q,[[X-15,18],[X-8,9],[X+8,9],[X+15,18]],B2);poly(q,[[X+4,9],[X+8,9],[X+15,18],[X+8,18]],B5);R(q,X-4,5,8,4,B3);R(q,X-1,-1,2,7,B0);R(q,X-15,17,30,1,B0);edge(q,v,B0);});
const roofs=A=>lay(A,'roofs',180,150,(q,v)=>{const b=(x,y,w,c0,c1,c2,k)=>{R(q,x,y,w,150-y,c0);R(q,x+w-3,y,3,150-y,c2);R(q,x,y,w,2,c1);R(q,x,y,1,150-y,B0);R(q,x+w,y,1,150-y,B0);R(q,x-1,y-1,w+2,1,B0);};
  b(-4,14,30,'#6a4654','#a76a70','#de8b83');b(24,24,22,'#5c3d4c','#8e5c68','#c87c7a');b(134,18,24,'#6a4654','#a76a70','#de8b83');b(156,8,28,'#5c3d4c','#8e5c68','#de8b83');
  b(-8,52,34,B2,B4,B5);b(26,66,30,B1,B3,B5);b(128,58,26,B1,B3,B5);b(152,46,34,B2,B4,HOT);
  // a water tank
  R(q,6,36,14,14,B3);R(q,16,36,4,14,B5);poly(q,[[4,36],[13,28],[22,36]],B4);R(q,7,50,2,4,B0);R(q,17,50,2,4,B0);R(q,166,30,2,16,B0);R(q,160,34,14,1,B0);R(q,162,38,10,1,B0);
  b(-6,96,44,B1,B3,B4);b(38,108,30,'#2c1a1c',B2,B3);b(120,102,26,'#2c1a1c',B2,B3);b(146,92,40,B1,B3,B5);});
// windows of the city, near and far: [x,y,w,h]
const WIN=A=>K(A,'win',()=>{const L=[];for(const[x0,x1,y0,y1,s]of[[0,22,18,50,5],[27,44,28,62,5],[137,154,22,54,5],[159,178,12,44,5],[0,22,58,92,6],[29,52,72,104,6],[131,150,64,98,6],[156,180,52,88,6],[0,34,102,150,7],[42,64,114,150,7],[123,142,108,150,7],[150,180,98,150,7]])for(let y=y0;y<y1;y+=s+2)for(let x=x0+2;x<x1-3;x+=s)L.push([x,y,s>5?3:2,s>6?4:3]);return L;});
const climb=(A,t)=>{const v=u=>u<.12?0:u<.7?(u-.12)*(u-.12)/1.16:(u-.41);return v(t)*205+(t>1.35?-Math.sin(A.sg(t,1.35,2.2)*Math.PI)*0:0);};
// everything slow is drawn before the first frame, not in the middle of a move
const WARM={},warm=(k,f)=>{if(!WARM[k]){WARM[k]=1;f();}};
ARR.add(ID,{len:5.3,brief:3.15,stillAt:3.3,marks:{cradleJerk:.12,offices:.3,party:.85,cat:1.55,cloudIn:2.15,cloudOut:2.75,green:3.0,cityAnswers:3.12,amber:3.5,cityAnswers2:3.62,intoLamp:4.0,shaft:4.3,stop:5.15},cues:[],draw(c,t,o,A){
  const{sg,io,eo,ei,lerp}=A,im=A.art(ID,0);if(!im){A.under(c,o);return;}
  const cv=(v,x,y)=>c.drawImage(v,Math.round(x),Math.round(y));warm('warm'+o.name,()=>{front(A);roofs(A);WIN(A);for(const m of[0,1,2])crown(A,o.name,m);const v=A.mk(180,390).getContext('2d');shaft(v,o,A,4.3,.1);ARR.S.beacon.draw(v,2.8,o,A);return 1;});
  if(t<2.72){
    const D=climb(A,t);
    cv(A.paint(ID+'sky1',180,520,(x,y)=>{const k=y/520*8.99,i=Math.floor(k),f=k-i;return f>.82&&A.thr(x,y)<(f-.82)/.18?SKY[Math.min(8,i+1)]:SKY[Math.min(8,i)];}),0,-176+D*.14);
    // far city, the painting itself at twice its size; then nearer roofs. Both sink as we rise
    const cy=172+D*.24;c.drawImage(im,136,12,44,28,122,Math.round(cy),88,56);R(c,122,cy+56,60,200,'#6f5161');for(let i=0;i<60;i++)R(c,130+A.hash(i,1)*50,cy+58+A.hash(i,2)*150,2,2,i%3?'#8e6470':'#f8a561');
    for(let i=0;i<3;i++){const p=K(A,'cl'+i,()=>bank(A,'clp'+i,70,24,Array.from({length:9},(_,j)=>[10+j*6.4,15+A.hash(j,i)*3-Math.sin(j/8*3.14)*5,4+A.hash(j,i+4)*4]),PUFF));cv(p,[120,136,112][i]+t*2,[60,-20,-110][i]+D*.3);}
    const ny=250+D*.5;c.drawImage(roofs(A),140,0,40,150,142,Math.round(ny),40,150);
    // the tower
    const fy=345-FH*NF+Math.round(D)+20,fr=front(A);cv(fr,-2,fy);
    const wy=k=>fy+FH*(NF-1-k)+2;
    // the party: two windows of it, in time with each other
    const b=t*3.6,f=Math.floor(b)%2,hop=Math.round(Math.abs(Math.sin(b*Math.PI))*3);
    for(const[x,k,s]of[[10,0,0],[28,1,1],[75,2,0],[95,0,1],[107,1,0]]){const y=wy(2)+66,d=dancer(A,k*2+((f+s)&1));const h=48;c.drawImage(d,0,0,30,h,x-2+(s?0:0)+Math.round(Math.sin(b*1.57+s*3)*1.5),y-h-(((f+s)&1)?hop:0)+2,30,h);R(c,33-2,wy(2),2,66,B1);}
    for(const x of[62,126,0])c.drawImage(fr,x,FH*(NF-3),10,70,x-2,wy(2)-2,10,70);c.drawImage(fr,8,FH*(NF-3)+66,120,6,6,wy(2)+64,120,6);
    for(let i=0;i<10;i++){const u=(t*.6+A.hash(i,60))%1,x=12+(i*37)%112;if(x>56&&x<76)continue;R(c,x,wy(2)+4+u*44,1,2,['#e0523a','#3fa07c','#fff6d8'][i%3]);}
    // the cat, one flick of the tail as we pass
    cv(cat(A,t>1.62&&t<1.72||t>1.82&&t<1.9?1:0),15,wy(3)+42+(Math.sin(t*3)>0?0:0));
    // the cradle, close
    const sw=t<.12?0:Math.sin((t-.12)*9)*2.2*Math.exp(-(t-.12)*2.2),j=t>.12&&t<.2?1:0,CX=-6+sw,CY=204+j;
    for(const x of[6,140]){R(c,CX+x-1,-45,1,CY+62,B0);R(c,CX+x,-45,1,CY+62,'#d8d4c8');R(c,CX+x+1,-45,1,CY+62,'#6a6a78');for(let y=-45;y<CY+14;y+=6)R(c,CX+x,y,1,2,'#8a8f9c');}
    const wf=[0,1,2,3][Math.floor(Math.max(0,t-.3)*5)%4],on=t<.3?3:wf;cv(worker(A,on),CX+34,CY-8);
    cv(cradle(A),CX,CY);R(c,CX+94,CY+40,14,12,'#3a6a8c');R(c,CX+94,CY+40,14,2,'#7ab0c8');R(c,CX+105,CY+42,3,10,'#264a66');R(c,CX+96,CY+38,10,2,'#f4f0e0');ln(c,CX+94,CY+40,CX+101,CY+31,B0);ln(c,CX+101,CY+31,CX+107,CY+40,B0);R(c,CX+112,CY+30,2,22,'#b7643e');R(c,CX+109,CY+27,8,4,'#d8d4c8');
  }else{
    // ---------- above the cloud
    const up=1-eo(sg(t,2.6,3.5)),push=ei(sg(t,3.98,4.36)),tw=Math.round(up*64),gl=t>=3.0&&t<3.36?1:t>=3.5&&t<3.86?2:t>=3.98?1:0;
    cv(A.paint(ID+'sky2',180,390,(x,y)=>{const k=Math.min(.999,y/268)*9,i=Math.floor(k),f=k-i;return f>.7&&A.thr(x,y)<(f-.7)/.3?DEEP[Math.min(8,i+1)]:DEEP[Math.min(8,i)];}),0,-45);
    for(let i=0;i<22;i++)R(c,A.hash(i,31)*180,-45+A.hash(i,32)*100,1,1,i%4?'#6e84b5':'#ffe8c0');
    for(let i=0;i<4;i++){const p=K(A,'cs'+i,()=>bank(A,'csp'+i,100,26,Array.from({length:14},(_,j)=>[8+j*6.4,17+A.hash(j,i+20)*3-Math.sin(j/13*3.14)*(5+i),4+A.hash(j,i+24)*4]),PUFF));cv(p,[-40,118,-52,132][i]+t*(1.5+i),[70,40,150,168][i]+up*(20+i*5));}
    c.drawImage(im,0,14,180,26,0,Math.round(196+up*16),180,26);
    const ry=Math.round(214+up*30);cv(roofs(A),0,ry);R(c,0,ry+150,180,60,'#2c1a1c');
    // the city answers: a wave of lit windows going out from the tower
    for(const[x,y,w,h]of WIN(A)){const d=(Math.abs(x-90)+y*.5)/210,g=A.hash(x,y);let on=g<.3;for(const s of[3.12,3.62]){const u=t-s-d*.3-g*.05;if(u>0&&u<.16)on=true;else if(u>-.08&&u<=0)on=false;else if(u>=.16&&s>3.5)on=g<.75;}R(c,x,ry+y,w,h,on?(y>90?'#ffb850':'#ffd98a'):y>50?B0:'#4a3040');}
    if(o.hint&&t<3.42){R(c,1,ry+71,25,1,'#e8402c');R(c,2,ry+72,23,1,'#7a1c18');}
    cv(crown(A,o.name,gl),20,22+tw);
    if(gl){const P=gl===1?GR:AM,a=gl===1&&t<3.9?sg(t,3.0,3.06)*(1-sg(t,3.28,3.36)):gl===2?sg(t,3.5,3.56)*(1-sg(t,3.78,3.86)):1;A.glow(c,90,60+tw,58,P[1],1.1*a);A.glow(c,90,60+tw,34,P[2],1.3*a);A.glow(c,90,60+tw,15,P[3],1.4*a);
      for(const s of[-1,1])for(let i=20;i<88;i++){const w=(i-14)*.16;for(let y=-w;y<=w;y++)if((1-i/92)*a>A.thr(i,y+40))R(c,90+s*i,60+tw+y,1,1,P[2]);}cv(K(A,'lamp'+gl,()=>{const v=A.mk(34,36);v.getContext('2d').drawImage(crown(A,o.name,gl),53,18,34,36,0,0,34,36);return v;}),73,40+tw);}
    // ---------- into the lamp, and down
    if(t>=3.98){const s=lerp(.07,1,io(Math.pow(sg(t,4.12,5.24),1.35))),hole=lerp(0,260,ei(sg(t,4.1,4.55))),rad=lerp(14,330,push),yy=lerp(60,150,io(sg(t,3.98,4.4)));
      const rings=(r0)=>{const n=13;for(let i=n;i>=1;i--){const r=rad*i/n;if(r<=r0)break;const col=[GR[1],GR[2],GR[3],GR[2],GR[1],GR[2],GR[4]][i%7];
        for(let y=Math.max(-45,Math.ceil(yy-r));y<=Math.min(344,yy+r);y++){const w=Math.sqrt(Math.max(0,r*r-(y-yy)*(y-yy))),h=Math.sqrt(Math.max(0,r0*r0-(y-yy)*(y-yy)));if(h>=w)continue;if(h<1)R(c,90-w,y,w*2,1,col);else{R(c,90-w,y,w-h,1,col);R(c,90+h,y,w-h,1,col);}}}};
      if(hole>0){const dr=()=>shaft(c,o,A,t,s);if(hole>205)dr();else{const v=lay(A,'tmp',180,390,()=>{}),q=v.getContext('2d');q.save();q.translate(0,45);shaft(q,o,A,t,s);q.restore();for(let y=Math.max(-45,Math.ceil(yy-hole));y<=Math.min(344,yy+hole);y++){const h=Math.round(Math.sqrt(Math.max(0,hole*hole-(y-yy)*(y-yy))));if(h)c.drawImage(v,90-h,y+45,h*2,1,90-h,y,h*2,1);}}}
      if(hole<215)rings(hole);}
  }
  // the cloud: in from above, over us, and away below
  const cb=K(A,'bank',()=>{const L=[];for(let i=0;i<120;i++){const u=i/120,y=A.hash(i,1)*400+40;L.push([A.hash(i,2)*200-10,y,14+A.hash(i,3)*16]);}L.sort((a,b)=>a[1]-b[1]);for(let i=0;i<14;i++){L.unshift([i*15-6,34+A.hash(i,6)*12,13+A.hash(i,7)*8]);L.push([i*15-6,440+A.hash(i,8)*10,12+A.hash(i,9)*10]);}const b=bank(A,'bankp',180,478,L,PUFF),v=A.mk(180,478),q=v.getContext('2d');R(q,0,70,180,370,'#a88aa6');q.drawImage(b,0,0);return v;});
  if(t>2.1&&t<3.3){const y=lerp(-540,360,sg(t,2.12,3.26));cv(cb,0,y);}
  if(t>5.24)A.under(c,o);
}});
// looking straight down the lift: floor after floor going by, the lamp's light running ahead of us, the lane at the bottom. Every pixel of wall is worked out from its depth
const WALL=[['#120a0c','#241417','#3d2421','#553029','#703d32','#8e4c38','#b7643e','#f8a561'],['#0c1412','#12261f','#1c4030','#2a5e44','#3f8458','#5cb070','#8ad88a','#d8ffc8']].map(p=>p.map(h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;}));
let GEO=null,SIM=null,SCV=null;
function shaft(c,o,A,t,s){const N=180*390;if(!GEO){GEO={z:new Float32Array(N),u:new Float32Array(N),f:new Uint8Array(N),th:new Float32Array(N)};for(let y=0;y<390;y++)for(let x=0;x<180;x++){const i=y*180+x,a=(x-89.5)/90,b=(y-194.5)/195,p=Math.abs(a),q=Math.abs(b),m=Math.max(p,q,.004);GEO.z[i]=1/m;GEO.f[i]=p>q?(a<0?0:1):(b<0?2:3);GEO.u[i]=(p>q?b:a)/m;GEO.th[i]=A.thr(x,y)-.5;}SCV=A.mk(180,390);SIM=SCV.getContext('2d').createImageData(180,390);}
  const D=new Uint32Array(SIM.data.buffer),Z=1/s,cam=15-Z,L=2.1,run=2+A.sg(t,4.15,4.75)*16;
  for(let i=0;i<N;i++){const z=GEO.z[i];if(z>Z){D[i]=0;continue;}const u=GEO.u[i],f=GEO.f[i],d=z+cam,k=Math.floor(d/L),v=d/L-k,au=u<0?-u:u;let l;
    if(f<2){ // side walls: brick, a rail down each, a girder at every floor
      const row=Math.floor(v*9),br=((u+1)*5+(row&1)*.5)%1;l=v*9-row<.16||br<.08?1:2+((row*7+Math.floor((u+1)*5+(row&1)*.5)*3+k)%5===0?1:0);
      if(v<.1)l=v<.035?6:v<.075?4:0;if(au>.3&&au<.4)l=au<.33?6:au<.37?4:0;if(f===1&&l>0&&l<6)l+=1;}
    else{ // the landings: a pair of doors, brass round them, a line of light where they meet
      l=au>.62?((Math.floor((u+1)*9)&1)?2:3):0;if(au<.66){if(v>.2&&v<.8)l=au<.03?7:au>.6?6:(Math.floor(au*14)&1)?4:3;else if(v>.15&&v<.85)l=5;else l=2;}
      if(v<.1)l=v<.035?6:v<.075?4:0;if(f===3&&l>1&&l<7)l-=1;}
    if(au>.965)l=0;
    const g=Math.max(1.5-Math.abs(z-run)*.33,1.5-(Z-z)*1.1),fall=z*.16,w=l-fall+Math.max(0,g)*1.6+GEO.th[i]*.9;D[i]=WALL[g>.15+GEO.th[i]*.6?1:0][w<0?0:w>7?7:w|0];}
  const q=SCV.getContext('2d');q.putImageData(SIM,0,0);R(c,0,-45,180,390,'#120a0c');c.drawImage(SCV,0,-45);
  const w=180*s,h=390*s;R(c,90-w/2,150-h/2,w,h,'#0a0604');if(o.lane)c.drawImage(o.lane,0,0,180,300,Math.round(90-w/2),Math.round(150-150*s),Math.round(w),Math.round(300*s));if(s<.97){R(c,90-w/2-1,150-h/2-1,w+2,1,'#d8ffc8');R(c,90-w/2-1,150+h/2,w+2,1,'#8ad88a');R(c,90-w/2-1,150-h/2,1,h,'#8ad88a');R(c,90+w/2,150-h/2,1,h,'#d8ffc8');}}
}
