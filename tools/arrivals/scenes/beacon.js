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
// a small far cloud: flat lit top, round-cornered, shadow under
const wisp=(A,k,w,L)=>lay(A,k,w,22,q=>{for(const[x,y,l]of L)poly(q,[[x+3,y],[x+l-3,y],[x+l,y+3],[x+l,22],[x,22],[x,y+3]],'#cf8c92');for(const[x,y,l]of L)R(q,x+3,y,l-6,2,'#f0aa86');for(const[x,y,l]of L){R(q,x+l*.2,y+2,l*.5,2,'#dd9a8e');}R(q,0,16,w,1,'#a88aa6');q.clearRect(0,17,w,5);});
const WISP=[[[0,10,70],[14,5,34],[40,7,22]],[[0,9,64],[20,3,30]],[[0,11,78],[10,7,24],[36,4,30]],[[0,10,60],[26,5,26]]];
// three banks, one behind another: flat lit tops, three close tones
const BANKH=250,BT=[['#e2a390','#d1938f','#bf8a96'],['#dc9c90','#c98d92','#b88699'],['#d3958f','#c0888f','#ab7f98']];
const banks=A=>lay(A,'banks',180,BANKH,q=>{const L=[[0,[[-14,14,74],[52,2,66],[104,20,90]]],[74,[[-20,10,60],[30,18,72],[92,0,100]]],[148,[[-10,4,92],[74,16,60],[126,8,70]]]];
  L.forEach(([y0,P],n)=>{const T=BT[n],lob=(x,y,w,r,c)=>{for(let i=0;i<w;i++){const e=Math.min(i,w-1-i),h=e<r?r-Math.sqrt(r*r-(r-e)*(r-e)):0;R(q,x+i,y0+y+h,1,BANKH,c);}};for(const[x,y,w]of P)lob(x,y,w,20,T[0]);for(const[x,y,w]of P)lob(x+1,y+5,w-4,20,T[1]);for(const[x,y,w]of P)lob(x-8,y+34,w+6,16,T[2]);});
  // its underside, ragged and long
  for(let x=0;x<180;x++){const h=16+Math.sin(x*.07)*7+Math.sin(x*.19+2)*4;q.clearRect(x,BANKH-h,1,h);R(q,x,BANKH-h-5,1,5,'#a07a96');}});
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
const DX=72,DY=200;   // where the lift's doors stand on the screen
const crown=(A,name,m)=>lay(A,'crown'+name+m,140,330,(q,v)=>{const X=70,G=m===1?GR:m===2?AM:null,face=(x0,x1,y0,y1,n)=>{R(q,x0,y0,x1-x0,y1-y0,B2);for(let y=y0;y<y1;y+=4)R(q,x0,y,x1-x0,1,B1);const w=(x1-x0)/n;for(let i=0;i<=n;i++){const x=Math.round(x0+i*w)-2;R(q,Math.max(x0,x),y0,4,y1-y0,B3);R(q,Math.min(x1-1,x+3),y0,1,y1-y0,B5);}R(q,x1-5,y0,5,y1-y0,B5);R(q,x1-2,y0,2,y1-y0,HOT);R(q,x0,y0,2,y1-y0,B1);},cap=(x0,x1,y)=>{R(q,x0,y,x1-x0,5,B4);R(q,x0,y,x1-x0,1,G?G[3]:HOT);if(G)R(q,x0+2,y+1,x1-x0-4,1,G[2]);R(q,x0,y+4,x1-x0,1,B0);R(q,x1-4,y+1,4,3,HOT);};
  // shaft of the tower, going down
  face(24,116,160,224,2);face(12,128,226,330,5);
  // the roof terrace, and the lift that comes up to it
  R(q,46,170,48,54,B0);R(q,48,172,44,52,B4);R(q,48,172,44,1,G?G[3]:HOT);R(q,52,178,36,46,B0);for(let k=0;k<5;k++)R(q,58+k*5,174,3,2,k===4?GR[3]:B1);
  for(const x of[32,102]){R(q,x-1,181,10,26,B0);R(q,x,182,8,24,'#f0a850');R(q,x,182,8,7,YE);R(q,x+4,182,1,24,B0);}
  cap(4,136,222);for(let x=6;x<136;x+=8)if(x<44||x>94){R(q,x,212,1,10,B0);}R(q,5,211,40,2,B5);R(q,95,211,40,2,HOT);
  for(let r=2;r<5;r++)for(let i=0;i<5;i++){const x=20+i*23,y=182+r*28,l=A.hash(r,i+3)<.62;R(q,x-1,y-1,11,18,B0);R(q,x,y,9,16,l?'#f0a850':'#4c4468');if(l){R(q,x,y,9,5,YE);if(A.hash(i,r+9)<.4)R(q,x+5,y+7,3,9,B3);}else R(q,x+5,y,2,16,'#7a6a94');R(q,x+4,y,1,16,B0);}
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
// everything slow is drawn before the first frame, not in the middle of a move
const WARM={},warm=(k,f)=>{if(!WARM[k]){WARM[k]=1;f();}};
const herm=(t,P)=>{let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;const[a,p,m]=P[i],[b,r,n]=P[i+1],h=b-a,u=Math.max(0,Math.min(1,(t-a)/h));return(2*u*u*u-3*u*u+1)*p+(u*u*u-2*u*u+u)*h*m+(-2*u*u*u+3*u*u)*r+(u*u*u-u*u)*h*n;};
// up past the offices and the party, slow at the cat, then on into the cloud
const CL=[[.12,0,0],[1.08,168,70],[1.52,181,30],[2.15,300,250],[3.2,560,250]];
// and down: the picture slides up, the roof's edge follows, two landings, the lane
const SLAB=345,ZS=200,LY=SLAB+ZS+45,DN=[[3.98,0,0],[4.72,280,430],[5.4,LY,0]];
const shaft=A=>lay(A,'shaft',180,ZS,q=>{const W=['#14302a','#1c4636','#2a6448','#3f8a5e'];
  for(let f=0;f<2;f++){const y=f*100;R(q,0,y,180,100,W[1]);
    for(let r=0;r<17;r++){const yy=y+15+r*5;for(let i=-1;i<13;i++){const x=i*15+(r&1)*7,d=Math.abs(x+7-90)+r*7,k=d<52?3:d<92?2:d<140?1:0;R(q,x,yy,14,4,W[k]);}}
    // the slab of the floor above, its edge, a lamp under it
    R(q,0,y,180,15,B0);R(q,0,y+1,180,7,B2);R(q,0,y+1,180,1,B5);R(q,0,y+8,180,2,B3);for(let x=6;x<180;x+=21)R(q,x,y+4,2,2,B4);R(q,58,y+11,64,3,B0);R(q,60,y+14,60,5,B0);R(q,61,y+14,58,4,GR[3]);R(q,68,y+14,44,3,GR[4]);
    // the landing's doors, shut, a line of light between them
    R(q,48,y+30,84,70,B0);R(q,50,y+32,80,68,'#4f7a56');R(q,50,y+32,80,2,GR[3]);R(q,55,y+37,70,63,B0);for(const x of[57,91]){R(q,x,y+39,32,61,'#23483a');R(q,x,y+39,32,2,'#4f7a56');R(q,x+4,y+46,24,22,'#1a372d');R(q,x+4,y+72,24,24,'#1a372d');R(q,x+4,y+46,24,1,'#3a6a50');R(q,x+4,y+72,24,1,'#3a6a50');}R(q,89,y+39,2,61,YE);R(q,137,y+62,7,12,B0);R(q,138,y+63,5,10,B4);R(q,140,y+65,2,2,GR[3]);
    for(const x of[14,162]){R(q,x-1,y+15,6,85,B0);R(q,x,y+15,4,85,'#2c5a48');R(q,x,y+15,1,85,'#6ab88a');}}});
// the lift we ride in: brass posts, a folding gate, a dial over it that turns
const cage=(c,o,A,t,top)=>{const op=A.io(A.sg(t,4.98,5.4)),lift=Math.round(A.io(A.sg(t,5.06,5.42))*74),side=Math.round(A.io(A.sg(t,5.06,5.42))*12);c.save();c.beginPath();c.rect(0,top,180,900);c.clip();
  // the gate folds to both sides
  const w=80*(1-op)+7,N=3;for(const s of[0,1]){const at=i=>s?173+side-w*i/N:7-side+w*i/N;if(w>16)for(let i=0;i<N;i++)for(let y=24;y<345;y+=64){ln(c,at(i),y,at(i+1),y+64,B1);ln(c,at(i),y+64,at(i+1),y,B1);R(c,(at(i)+at(i+1))/2-1,y+31,3,3,B5);}
    for(let i=1;i<=N;i++){const x=at(i);R(c,x-1,24,4,322,B0);R(c,x,24,2,322,i===N?B5:B4);R(c,x,24,1,322,i===N?HOT:B5);}}
  for(const x of[-side,172+side]){R(c,x-1,-45,10,390,B0);R(c,x,-45,8,390,B3);R(c,x+(x<90?6:0),-45,1,390,HOT);R(c,x+3,-45,2,390,B2);}
  const y=-lift;R(c,0,-45+y,180,72,B0);R(c,0,-45+y,180,69,B2);R(c,0,20+y,180,4,B4);R(c,0,20+y,180,1,HOT);R(c,0,-2+y,180,1,B3);for(let x=6;x<180;x+=12)if(x<56||x>118){R(c,x,3+y,6,13,B1);R(c,x,3+y,6,1,B4);}
  for(let j=0;j<=18;j++){const h=Math.round(Math.sqrt(361-j*j)*1.35);R(c,90-h-2,18-j+y,h*2+4,1,B0);R(c,90-h,18-j+y,h*2,1,j>15?HOT:'#f0d8a0');if(j<16){const k=Math.round(Math.sqrt(256-j*j)*1.35);R(c,90-k,18-j+y,k*2,1,'#2a1620');}}
  for(let i=0;i<=6;i++){const a=Math.PI*(1-i/6)*.88+.19;R(c,90+Math.cos(a)*16-1,18-Math.sin(a)*12+y,2,2,i===6?GR[3]:YE);}const a=Math.PI*(1-A.io(A.sg(t,4.1,5.3)))*.88+.19;ln(c,90,17+y,90+Math.cos(a)*14,17-Math.sin(a)*11+y,GR[4],1);R(c,88,16+y,4,3,HOT);
  c.restore();};
// the cradle's cables, the cleaner, the bucket
const rig=(c,A,CX,CY,on,cv)=>{
    for(const x of[6,140]){R(c,CX+x-1,-45,1,CY+62,B0);R(c,CX+x,-45,1,CY+62,'#d8d4c8');R(c,CX+x+1,-45,1,CY+62,'#6a6a78');for(let y=-45;y<CY+14;y+=6)R(c,CX+x,y,1,2,'#8a8f9c');}
    cv(worker(A,on),CX+34,CY-8);
    cv(cradle(A),CX,CY);R(c,CX+94,CY+40,14,12,'#3a6a8c');R(c,CX+94,CY+40,14,2,'#7ab0c8');R(c,CX+105,CY+42,3,10,'#264a66');R(c,CX+96,CY+38,10,2,'#f4f0e0');ln(c,CX+94,CY+40,CX+101,CY+31,B0);ln(c,CX+101,CY+31,CX+107,CY+40,B0);R(c,CX+112,CY+30,2,22,'#b7643e');R(c,CX+109,CY+27,8,4,'#d8d4c8');
};
ARR.add(ID,{len:5.55,brief:3.3,stillAt:3.55,marks:{cradleJerk:.12,offices:.3,party:.75,cat:1.12,cloudIn:1.9,cloudOut:2.75,green:2.95,cityAnswers:3.12,amber:3.4,cityAnswers2:3.52,intoLamp:3.92,shaft:4.35,stop:5.4},cues:[],draw(c,t,o,A){
  const{sg,io,eo,ei,lerp}=A,im=A.art(ID,0);if(!im){A.under(c,o);return;}
  const cv=(v,x,y)=>c.drawImage(v,Math.round(x),Math.round(y));warm('warm'+o.name,()=>{front(A);roofs(A);WIN(A);banks(A);shaft(A);for(const m of[0,1,2])crown(A,o.name,m);const v=A.mk(180,390).getContext('2d');ARR.S.beacon.draw(v,3.3,o,A);return 1;});
  // the cloud comes down over us: below it the street side, above it the top
  const by=Math.round(-45-BANKH+(t-1.85)*400),mid=by+BANKH/2;
  if(mid<345){c.save();if(mid>-45){c.beginPath();c.rect(0,mid,180,400);c.clip();}
    const D=herm(Math.max(.12,t),CL);
    cv(A.paint(ID+'sky1',180,520,(x,y)=>{const k=y/520*8.99,i=Math.floor(k),f=k-i;return f>.82&&A.thr(x,y)<(f-.82)/.18?SKY[Math.min(8,i+1)]:SKY[Math.min(8,i)];}),0,-176+D*.14);
    // far city, the painting itself at twice its size; then nearer roofs. Both sink as we rise
    const cy=172+D*.24;c.drawImage(im,136,12,44,28,122,Math.round(cy),88,56);R(c,122,cy+56,60,200,'#6f5161');for(let i=0;i<60;i++)R(c,130+A.hash(i,1)*50,cy+58+A.hash(i,2)*150,2,2,i%3?'#8e6470':'#f8a561');
    for(let i=0;i<3;i++){const p=wisp(A,'cl'+i,78,WISP[i]);cv(p,[120,136,112][i]+t*2,[60,-20,-110][i]+D*.3);}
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
    cv(cat(A,t>1.2&&t<1.31||t>1.4&&t<1.49?1:0),15,wy(3)+42);
    // the cradle, close
    const sw=t<.12?0:Math.sin((t-.12)*9)*2.2*Math.exp(-(t-.12)*2.2),j=t>.12&&t<.2?1:0,CX=-6+sw,CY=204+j;
    rig(c,A,CX,CY,t<.3?3:t>1.05&&t<1.55?1:Math.floor((t-.3)*5)%4,cv);   // the work waits for the cat
  c.restore();}
  // ---------- above the cloud
  const S=Math.round(herm(Math.max(3.98,t),DN));
  if(mid>-45&&S<SLAB+45){c.save();if(mid<345){c.beginPath();c.rect(0,-45,180,mid+45);c.clip();}
    const up=1-eo(sg(t,2.35,3.3)),tw=Math.round(up*56),gl=t>=2.95&&t<3.28?1:t>=3.4&&t<3.7?2:0,op=Math.round(eo(sg(t,3.88,4.22))*17);
    cv(A.paint(ID+'sky2',180,390,(x,y)=>{const k=Math.min(.999,y/268)*9,i=Math.floor(k),f=k-i;return f>.82&&A.thr(x,y)<(f-.82)/.18?DEEP[Math.min(8,i+1)]:DEEP[Math.min(8,i)];}),0,-45-S*.25);
    for(let i=0;i<14;i++)R(c,A.hash(i,31)*180,-45+A.hash(i,32)*90-S*.25,1,1,i%4?'#6e84b5':'#ffe8c0');
    for(let i=0;i<4;i++)cv(wisp(A,'cs'+i,78,WISP[(i+1)%4]),[-34,126,-44,136][i]+t*(1.5+i),[78,46,158,176][i]+up*(20+i*5)-S*.45);
    c.drawImage(im,0,14,180,26,0,Math.round(196+up*16-S*.7),180,26);
    const ry=Math.round(214+up*30-S*.85);R(c,0,Math.round(222+up*16-S*.7),180,300,'#6f5161');cv(roofs(A),0,ry);R(c,0,ry+150,180,120,'#2c1a1c');
    // the city answers: a wave of lit windows going out from the tower
    for(const[x,y,w,h]of WIN(A)){const d=(Math.abs(x-90)+y*.5)/210,g=A.hash(x,y);let on=g<.3;for(const s of[3.1,3.5]){const u=t-s-d*.3-g*.05;if(u>0&&u<.16)on=true;else if(u>-.08&&u<=0)on=false;else if(u>=.16&&s>3.3)on=g<.75;}R(c,x,ry+y,w,h,on?(y>90?'#ffb850':'#ffd98a'):y>50?B0:'#4a3040');}
    if(o.hint&&t<3.66){R(c,1,ry+57,25,1,'#e8402c');R(c,2,ry+58,23,1,'#7a1c18');}
    const cy=22+tw-S;
    if(gl){const P=gl===1?GR:AM,b=gl===1?2.95:3.4,a=Math.min(sg(t,b,b+.08),1-sg(t,b+.22,b+.3));   // its beam, two flat steps, behind the tower
      for(const[len,h,k]of[[92,.17,.26],[74,.12,.24],[50,.08,.3]]){c.globalAlpha=k*a;for(let i=14;i<len;i++){const w=Math.round((i-8)*h)+1;R(c,90-i,cy+38-w,1,w*2,P[3]);R(c,89+i,cy+38-w,1,w*2,P[3]);}}c.globalAlpha=.3*a;A.disc(c,90,cy+38,34,P[2]);c.globalAlpha=1;}
    cv(crown(A,o.name,gl),20,cy);
    // the lift: a green edge first, then the car's light
    const dx=DX,dy=DY+tw-S,dh=46;R(c,dx,dy,36,dh,GR[1]);R(c,dx+2,dy,32,dh,GR[2]);R(c,dx+8,dy+3,20,2,GR[4]);R(c,dx+4,dy+dh-9,28,9,GR[1]);R(c,dx+6,dy+8,1,dh-17,GR[1]);R(c,dx+29,dy+8,1,dh-17,GR[1]);
    for(const s of[0,1]){const w=18-op,x=s?dx+18+op:dx;R(c,x,dy,w,dh,B2);R(c,s?x:x+w-1,dy,1,dh,op||t>3.84?GR[4]:B0);if(op)R(c,s?x+1:x+w-2,dy,1,dh,GR[3]);for(let i=0;i<2;i++)if(w>6+i*6)R(c,s?dx+30-i*7:dx+4+i*7,dy+3,2,dh-6,B4);}
    if(op>3)for(let i=0;i<6;i++)R(c,dx+18-op-i,dy+dh+i,op*2+i*2,1,i<3?GR[3]:GR[2]);
    c.restore();
    // the cradle goes home past us
    const dr=sg(t,3.9,4.5);if(dr>0&&dr<1)rig(c,A,18,lerp(-125,350,dr*dr*(1.5-.5*dr)),2,cv);
  }
  if(by<345&&by+BANKH>-45)cv(banks(A),0,by);
  // ---------- down
  if(S>0){const y=SLAB-S;if(LY-S<400){c.save();c.translate(0,LY-S);A.under(c,o);c.restore();}cv(shaft(A),0,y);if(S<LY){const z=LY-S-45-Math.round(16*sg(t,5.05,5.35));c.drawImage(shaft(A),0,0,180,14,0,z,180,14);}if(t<5.44)cage(c,o,A,t,y+15);if(y>-60){R(c,0,y-3,180,3,B0);R(c,0,y-2,180,2,HOT);}}
}});
}
