// Allan Gardens: through wet leaves, one behind another; the glasshouse lights itself pane by pane; a hand wipes the fogged doors and there is the lane.
{const ID='palm';
// small drawing tools: hard edges only
const K=(A,k,f)=>A.keep(ID+k,f),lay=(A,k,w,h,f)=>K(A,k,()=>{const v=A.mk(w,h);f(v.getContext('2d',{willReadFrequently:true}),v);return v;});
const R=(q,x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const v of p){a=Math.min(a,v[1]);b=Math.max(b,v[1]);}for(let y=Math.floor(a);y<=b;y++){const X=[],v=y+.5;for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((e,f)=>e-f);for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);if(r>l)q.fillRect(l,y,r-l,1);}}};
const ln=(q,x0,y0,x1,y1,col,w=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));q.fillStyle=col;for(let i=0;i<=n;i++)q.fillRect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w);};
const edge=(q,v,col)=>{const w=v.width,h=v.height,im=q.getImageData(0,0,w,h),D=im.data,s=new Uint8Array(w*h);for(let i=0;i<w*h;i++)s[i]=D[i*4+3]>128?1:0;const n=parseInt(col.slice(1),16);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;if((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])){D[i*4]=n>>16;D[i*4+1]=n>>8&255;D[i*4+2]=n&255;D[i*4+3]=255;}}q.putImageData(im,0,0);};
const NIGHT=['#16161f','#1f1e2b','#2a2735','#343044'],G=['#16301a','#24461f','#2f5a1e','#4a7a1f','#669b21','#89bc2a','#b4d84e','#e4f08a'],DK='#0c1710';
const LIT=['#424b28','#69612b','#85ad3f','#b4d34e','#e6e070','#f7e792','#fffbd8'],WOOD=['#3a2212','#4b2f19','#6e3f1b','#9b6327','#bb7d2a','#e6b04e'];
// ---------- leaves: a rib, lobes cut in from the edge, light from the upper left, wet
// drawn flat at the size and angle it is seen at: one rib, six wedges a side, the upper side in the light
const LT=[[['#1d4420','#23502a'],['#16351f','#1a3d23'],'#3f7a34'],[['#3f7a1f','#4d8a24'],['#265020','#2c5a22'],'#8ab83a'],[['#5f9c20','#74b028'],['#34661f','#3d7322'],'#c4e25c']];
const leafArt=(A,i,L,W,ang,flip,o,d)=>lay(A,'lv'+i,440,440,(q,v)=>{const ca=Math.cos(ang),sa=Math.sin(ang),at=(u,s)=>{const w=W*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(1,Math.max(0,u)),o.pt))),o.pw)*s,x=u*L+Math.abs(s)*0,y=-Math.sin(u*2.6)*o.bend+w,X=x*ca-y*sa,Y=x*sa+y*ca;return[220+(flip?-X:X),220+Y];};
  const T=LT[d],N=6;for(const s of[-1,1]){const lit=(s<0);for(let k=0;k<N;k++){const a=.02+k/N*.96,b=.02+(k+1)/N*.96,ea=Math.min(1,k===0?0:a+.13),eb=Math.min(1,k===N-1?1:b+.13),P=[];for(let j=0;j<=3;j++)P.push(at(a+(b-a)*j/3,0));for(let j=6;j>=0;j--){const f=j/6,nt=1-o.cut*Math.pow(Math.abs(f*2-1),5)*(f>.5&&k===N-1||f<.5&&k===0?0:1);P.push(at(ea+(eb-ea)*f,s*nt));}poly(q,P,(lit?T[0]:T[1])[k&1]);}
    for(let k=1;k<N;k++){const a=.02+k/N*.96,p=at(a,0),r=at(Math.min(1,a+.13),s*(1-o.cut));ln(q,p[0],p[1],r[0],r[1],lit?T[1][1]:'#10261a',d?2:1);}}
  for(let u=-.12;u<1;u+=.01){const p=at(u,0);R(q,p[0]-1,p[1]-1,u<.6?3:2,u<.6?3:2,T[2]);}edge(q,v,DK);edge(q,v,DK);});
const drop=(q,x,y,s=1)=>{R(q,x-s,y,2*s+1,s+1,'#9ebeb7');R(q,x-s,y-1,1+s,1,'#e8fff0');R(q,x-s,y+s+1,2*s+1,1,DK);};
const flower=A=>lay(A,'flower',86,84,(q,v)=>{const cx=43,cy=42;for(let y=0;y<84;y++)for(let x=0;x<86;x++){const a=Math.atan2(y-cy,x-cx),r=Math.hypot(x-cx,y-cy);let hit=null;for(const k of[0,2,4,1,3]){const c=k*1.2566-1.4;let d=a-c;d=Math.atan2(Math.sin(d),Math.cos(d));const w=.74,R0=38*(1-Math.pow(Math.abs(d)/w,3)*.5)+Math.sin(d*14+k)*1.4;if(Math.abs(d)<w&&r<R0)hit=[d/w,r/R0,k];}if(!hit)continue;let L=.25+hit[1]*.62-(hit[0]+.1)*.22+(Math.sin(hit[0]*16)>.72?-.12:0);if(hit[1]>.94)L+=.15;if(Math.abs(hit[0])>.93)L-=.3;q.fillStyle=['#4a1026','#911344','#b91b33','#cb496c','#e25b7a','#f4859a','#ffc0c0'][Math.min(6,A.cl(L,.02,.97)*6.6|0)];q.fillRect(x,y,1,1);}ln(q,43,42,62,14,'#ba9338',4);ln(q,42,41,61,13,'#f7bd51',2);for(const[a,b]of[[56,18],[62,20],[58,12],[65,14],[61,9],[67,9]])R(q,a,b,3,3,'#ffe48a');edge(q,v,'#2a0c1a');});
// layers of leaves: which leaf, where its stem is held, how it lies, when it goes and which way
const LV=[[150,46,{bend:12,pt:.8,pw:.7,cut:.24}],[170,30,{bend:22,pt:.7,pw:.6,cut:.05}],[120,40,{bend:-10,pt:.85,pw:.75,cut:.14}]];
const PL=[ // x,y of the stem, angle, leaf, depth 0 far 3 near, start, side
 [-20,40,.35,2,0,.95,-1],[205,20,2.75,2,0,1.02,1],[-14,150,-.25,1,0,1.0,-1],[200,140,3.35,2,0,1.08,1],[196,250,3.45,1,0,1.05,1],[-20,240,-.35,2,0,1.1,-1],
 [-24,-10,.6,1,1,.62,-1],[206,60,2.95,0,1,.68,1],[-26,120,.05,0,1,.72,-1],[204,190,3.3,1,1,.7,1],[-20,300,-.5,0,1,.78,-1],[206,330,3.75,0,1,.8,1],
 [-30,-30,.75,0,2,.1,-1],[214,-20,2.3,2,2,.18,1],[-34,215,-.12,0,2,.3,-1],[216,150,3.0,2,2,.22,1],[-20,352,-.75,1,2,.36,-1],[60,395,-1.15,0,2,.5,-1],[214,300,3.55,0,2,.42,1]];
const leafAt=(A,i)=>{const[x,y,a,k,d,,side]=PL[i],sc=[1.05,1.3,1.62][d],fl=side>0;return leafArt(A,i,LV[k][0]*sc,LV[k][1]*sc,fl?Math.PI-a:a,fl,LV[k][2],d);};
// the eight that are wet: leaf, and where on it
const WET=[[12,86,60],[12,128,44],[13,-70,58],[13,-52,92],[14,94,-14],[14,140,-6],[16,50,-62],[17,4,-80]];
const FLY=[[30,60,1],[62,132,2],[150,92,1],[118,40,1],[90,188,2],[24,206,1],[158,236,2],[74,262,1],[164,160,1],[48,22,1],[106,104,1],[12,120,1]];
const fly=(c,A,x,y,b,s,red)=>{if(b<=.05)return;const C=red?['#5a1010','#c02a1c','#ff6a4a']:['#5c7a24','#b4d84e','#fbffc0'];if(b>.4)A.glow(c,x,y,8+s*2,C[0],b*1.2);if(b>.25)A.glow(c,x,y,4+s,C[1],b*1.8);R(c,x-1,y,s+2,s,C[1]);R(c,x,y-1,s,s+2,C[1]);R(c,x,y,s,s,b>.5?C[2]:C[1]);};
// ---------- the glasshouse ----------
const CX=90,SP=196,DR=84,RISE=150,RIBS=9;   // spring line, half width, height of the dome
const domeAt=(x,y)=>{const v=(SP-y)/RISE;if(v<0||v>=1)return null;const w=DR*Math.pow(1-Math.pow(v,2.15),.52);const a=(x-CX)/w;if(Math.abs(a)>=1)return null;return{v,w,a:Math.asin(a)/(Math.PI/2)};};
const RG=[0,.14,.3,.46,.61,.75,.87,.96];
// what each pixel of the glasshouse is, for dark, half and full light; and which pane, so the panes can come on one at a time
const house=A=>K(A,'house',()=>{const N=180*390,pane=new Uint8Array(N),lay3=[0,1,2].map(()=>A.mk(180,390)),ctx=lay3.map(k=>k.getContext('2d')),ims=ctx.map(q=>q.createImageData(180,390));const put=(l,i,h)=>{const p=A.rgb(h),D=ims[l].data;D[i*4]=p[0];D[i*4+1]=p[1];D[i*4+2]=p[2];D[i*4+3]=255;};
  // plants inside, as shapes against the light
  const palmAt=(px,py,h,s)=>{const L=[];for(let k=0;k<9;k++){const a=-Math.PI/2+(k-4)*.42;for(let r=0;r<s;r++){const x=px+Math.cos(a)*r,y=py-h+Math.sin(a)*r*.8+r*r/s*.75;L.push([x,y,Math.max(1,(1-r/s)*4)]);}}return L;};
  const inside=new Uint8Array(N),dab=(x,y,w,h,v)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=Math.round(x+i),Y=Math.round(y+j)+45;if(X>=0&&X<180&&Y>=0&&Y<390)inside[Y*180+X]=v;}};
  for(const[x,y,h,s,v]of[[90,200,96,46,1],[52,200,62,36,1],[130,200,66,38,1],[32,200,30,24,2],[150,200,34,24,2],[72,200,34,24,2],[112,200,30,26,2]]){for(let j=0;j<h;j++)dab(x-1+Math.sin(j*.05)*2,y-j,3,1,v===1?3:2);for(const[a,b,w]of palmAt(x+Math.sin(h*.05)*2,y,h,s))dab(a,b,2,w,v);}
  for(let i=0;i<60;i++){const x=10+A.hash(i,1)*160,h=8+A.hash(i,2)*22;for(let j=0;j<h;j++)dab(x-(h-j)*.28,SP+24-j,(h-j)*.56+1,1,2);}
  const W=(x,y)=>{// the low wall and wings
    return y>=SP&&y<SP+66;};
  for(let y=-45;y<345;y++)for(let x=0;x<180;x++){const i=(y+45)*180+x,d=domeAt(x+.5,y);let p=0,c=null,u=0;
    if(d){let r=0;while(r<7&&d.v>=RG[r+1])r++;const ab=(d.a+1)/2*RIBS,k=Math.floor(ab),f=ab-k,ew=d.w*Math.cos(d.a*Math.PI/2)*Math.PI/2*2/RIBS,near=Math.min(f,1-f)*ew;const top=d.v-RG[r];
      const rib=near<(k===0||k===RIBS-1?.7:1.1),ring=top*RISE<2.2&&r>0,edgeOf=Math.abs(x+.5-CX)>d.w-2.2;
      if(rib||ring||edgeOf||d.v>.96){put(0,i,edgeOf?'#24381f':ring?'#1c2a1a':'#1a2618');put(1,i,edgeOf?G[3]:G[1]);put(2,i,edgeOf?G[4]:ring?(top*RISE<1?'#85ad3f':'#2c3c1c'):G[1]);p=0;pane[i]=1+r*RIBS+k;continue;}
      pane[i]=1+r*RIBS+k;u=1-Math.hypot((x-CX)/95,(y-(SP-34))/150);
      const sh=((x+y*2)%46<5&&d.a<-.1),ins=inside[i];
      put(0,i,sh&&!ins?'#3f4660':ins?'#1d2a22':A.ramp(['#20243a','#28304a','#2f3a50'],A.cl(.7-d.a*.6-d.v*.2),x,y));
      if(ins){put(1,i,ins===3?'#2a2012':'#2c4a1c');put(2,i,ins===3?'#5a3a18':A.ramp(['#3a6a1e','#5a8c24','#85ad3f'],A.cl(u*1.1-.1+(ins===2?-.25:0)),x,y));}
      else{put(1,i,A.ramp(['#424b28','#69702b','#85943f'],A.cl(u),x,y));put(2,i,A.ramp(LIT,A.cl(.2+u*.95),x,y));}continue;}
    if(y>=SP&&y<SP+66&&x>=2&&x<178){// the drum under the dome: tall panes between posts
      const yy=y-SP,k=Math.floor((x-2)/16),f=(x-2)%16;if(yy<7){const h=yy===0?'#e6b04e':yy<3?WOOD[4]:yy<6?WOOD[2]:'#1c120a';put(0,i,yy===0?'#4a4a50':yy<3?'#33302e':'#1a1614');put(1,i,yy<3?WOOD[2]:WOOD[0]);put(2,i,h);pane[i]=100+k;continue;}
      if(yy>=50){const br=(yy-50)%5===4||((x+((yy-50)/5|0)*6)%12===0);put(0,i,yy===50?'#3a3436':br?'#120e10':'#221a1a');put(1,i,yy===50?WOOD[3]:br?'#1c120a':WOOD[0]);put(2,i,yy===50?WOOD[5]:br?WOOD[0]:yy<56?WOOD[3]:WOOD[2]);pane[i]=100+k;continue;}
      pane[i]=100+k;if(f<2||f===15||yy===22||yy===23){put(0,i,'#1a2618');put(1,i,G[1]);put(2,i,f===0?G[4]:G[1]);continue;}u=1-Math.abs(x-CX)/150-(yy-7)/160;const ins=inside[i];put(0,i,ins?'#1d2a22':'#262c40');put(1,i,ins?'#2c4a1c':'#69702b');put(2,i,ins?(A.thr(x,y)<.4?'#5a8c24':'#3a6a1e'):A.ramp(LIT,A.cl(.1+u*.85),x,y));}
  }
  ctx.forEach((q,l)=>q.putImageData(ims[l],0,0));
  // the finial, a crown of iron
  ctx.forEach((q,l)=>{q.save();q.translate(0,45);const C=[['#1a2618','#2c3440','#4a5260'],[WOOD[0],WOOD[2],WOOD[3]],[WOOD[1],WOOD[3],WOOD[5]]][l],y=SP-RISE;R(q,76,y+4,28,5,C[1]);R(q,76,y+4,28,1,C[2]);R(q,80,y-4,20,8,C[0]);for(let i=0;i<5;i++)R(q,81+i*4,y-3,2,6,l===2?LIT[5]:C[1]);R(q,78,y-6,24,2,C[2]);poly(q,[[82,y-6],[90,y-16],[98,y-6]],C[1]);R(q,89,y-30,2,14,C[2]);R(q,87,y-24,6,3,C[2]);R(q,88,y-33,4,3,C[2]);
    // the porch: the name over the doors
    const L=l;R(q,44,SP+2,92,5,C[0]);poly(q,[[36,SP+8],[90,SP-32],[144,SP+8]],C[0]);poly(q,[[42,SP+6],[90,SP-29],[138,SP+6]],C[1]);for(let y=SP-26;y<SP+6;y+=5)R(q,90-(y-SP+29)*1.3,y,(y-SP+29)*2.6,1,C[0]);ln(q,36,SP+7,90,SP-32,C[2],2);ln(q,90,SP-32,144,SP+7,C[2],2);A.disc(q,90,SP-13,7.4,C[0]);A.disc(q,90,SP-13,5.4,l===2?LIT[5]:l===1?LIT[2]:'#28304a');for(let a=0;a<4;a++){const g=a*.785;ln(q,90-Math.cos(g)*5,SP-13-Math.sin(g)*5,90+Math.cos(g)*5,SP-13+Math.sin(g)*5,C[0]);}
    R(q,30,SP+8,120,2,C[2]);R(q,30,SP+10,120,56,C[0]);R(q,33,SP+12,114,52,C[1]);R(q,33,SP+12,114,1,C[2]);
    q.restore();});
  return{lay:lay3,pane};});
const DOOR={x:58,y:SP+66,w:64,h:84};
const facade=(A,o,l)=>lay(A,'fc'+o.name+l,180,500,q=>{const H=house(A);q.drawImage(H.lay[l],0,0);q.translate(0,45);
  // the board
  const bd=[['#141a16','#1c2420'],['#1c2a14','#2c3c1c'],['#14301c','#1c4426']][l];R(q,24,SP+8,132,58,l===2?WOOD[4]:l===1?WOOD[2]:'#2a2a2c');R(q,24,SP+8,132,1,l===2?WOOD[5]:l===1?WOOD[3]:'#4a4a50');R(q,26,SP+10,128,54,DK);R(q,27,SP+11,126,52,bd[0]);for(let y=0;y<52;y+=2)R(q,27,SP+11+y,126,1,bd[1]);
  const ws=o.name.split(' '),two=ws.length>2?[ws.slice(0,-2).join(' '),ws[ws.length-2],ws[ws.length-1]]:ws;const lines=ws.length>2?[ws.slice(0,2).join(' '),ws.slice(2).join(' ')]:ws;lines.forEach((w,i)=>A.name(q,w,90,SP+37+(i-(lines.length-1)/2)*22,lines[0].length>10?18:24,l===2?'#ffe48a':l===1?'#8a8a3a':'#3a4640',DK));
  // the way down to the doors
  const D=DOOR,c=[['#1a1e2a','#222838','#1a2618','#2c3440'],['#4a5426','#69702b',G[1],WOOD[2]],['#b4d34e','#e6e070',G[1],WOOD[4]]][l];R(q,0,D.y,180,300,l===2?'#2a3a20':'#141a16');
  for(let x=0;x<180;x++)for(let y=D.y;y<455;y++){if(x>D.x-8&&x<D.x+D.w+8&&y<D.y+D.h)continue;const v=l===0?.1:(l===1?.3:.62)-Math.abs(x-90)/170-Math.max(0,y-D.y-D.h)/160;const h=A.hash(x>>1,y>>2);if(y>=D.y+D.h&&Math.abs(x-90)<30+(y-D.y-D.h)*.9)R(q,x,y,1,1,A.ramp(['#1c1a20','#3a3426','#6a5a34','#a8924c','#e6d078'],A.cl(v+.1+((y-D.y)%9<1||((x+((y/9)|0)*8)%19)===0?-.2:0)),x,y));else{const r=y/7|0,m=(x+r*5)%11,n=(y%7),b=n===1&&m>2&&m<7||n===2&&m>1&&m<9;R(q,x,y,1,1,G[Math.max(0,Math.min(5,Math.floor(v*4.4)+(b?1:0)-(n===6?1:0)))]);}}
  R(q,D.x-8,D.y,D.w+16,D.h+2,DK);R(q,D.x-6,D.y,D.w+12,D.h,c[3]);R(q,D.x-6,D.y,2,D.h,l===2?WOOD[5]:c[3]);R(q,D.x-2,D.y+2,D.w+4,D.h-2,DK);for(const x of[D.x,D.x+D.w/2+1]){const w=D.w/2-1;R(q,x,D.y+4,w,D.h-4,c[3]);for(const[y0,h]of[[7,15],[25,20],[48,20]])for(let yy=0;yy<h;yy++){const f=l===2?FOG:[c[0],c[1]],g=y0+yy;R(q,x+3,D.y+g,w-6,1,f[l===2?Math.max(1,Math.min(4,Math.round(3.6-Math.abs(g-34)/18))):g<30?1:0]);}R(q,x+3,D.y+72,w-6,8,DK);R(q,x+4,D.y+73,w-8,6,c[3]);}
  R(q,86,D.y+42,2,9,l===2?'#fff2b0':c[3]);R(q,93,D.y+42,2,9,l===2?'#fff2b0':c[3]);R(q,D.x-14,D.y+D.h,D.w+28,3,c[3]);R(q,D.x-14,D.y+D.h+3,D.w+28,2,DK);
  // beds either side
  for(let i=0;i<34;i++){const x=(i%2?A.hash(i,3)*46:134+A.hash(i,3)*46),y=D.y+30+A.hash(i,4)*62,s=8+A.hash(i,5)*15;for(let k=0;k<7;k++){const a=-Math.PI*(k+.5)/7;ln(q,x,y,x+Math.cos(a)*s,y+Math.sin(a)*s,DK,3);ln(q,x,y,x+Math.cos(a)*s*.9,y+Math.sin(a)*s*.9,l===2?G[3+(k+i)%3]:l===1?G[1+(k+i)%2]:G[0]);}if(i%4===0&&l){A.disc(q,x,y-s*.7,3.4,'#5d1c2e');A.disc(q,x,y-s*.7,2.4,l===2?'#e25b7a':'#7a2440');R(q,x-1,y-s*.7-1,2,2,l===2?'#ffc0c0':'#911344');}}
});
const FOG=['#4d6032','#5e743a','#6f8844','#81994e','#93a95c'];
const night=A=>lay(A,'night',180,390,q=>{q.drawImage(A.paint(ID+'nt',180,390,(x,y)=>A.ramp(NIGHT,A.cl(y/330),x,y)),0,0);q.translate(0,45);for(let i=0;i<60;i++)R(q,A.hash(i,1)*180,-45+A.hash(i,2)*190,1,1,i%4?'#5a5668':'#f7e792');A.disc(q,150,2,13,'#f7e792');A.disc(q,153,4,10.4,'#fff6c0');for(const[x,y,w]of[[143,-3,5],[150,7,6],[156,-4,4],[146,2,3]])R(q,x,y,w,2,'#e6cf78');
  // tall palms behind
  for(const[x,y,h,s]of[[10,216,150,34],[170,220,112,30],[28,220,96,24],[152,226,150,26]]){for(let j=0;j<h;j++)R(q,x+Math.sin(j*.02)*6-1,y-j,3,1,(j%5)?'#1c1a1e':'#3a2418');const X=x+Math.sin(h*.02)*6;for(let k=0;k<11;k++){const a=-Math.PI/2+(k-5)*.5;for(let r=0;r<s;r++){const px=X+Math.cos(a)*r,py=y-h+Math.sin(a)*r*.7+r*r/s*.7;R(q,px,py,2,2+(1-r/s)*3,r%4===3?'#2f551b':'#1b3318');}}}
  R(q,0,216,180,180,'#101a14');for(let x=0;x<180;x+=3){const h=10+A.hash(x,5)*22;R(q,x,216-h,4,h+4,'#142018');}});
// ---------- the doors, close: wet with fog, and somebody's hand
const WIPE=[[3.4,3.74,[[30,104],[90,74],[150,100]]],[3.8,4.04,[[152,124],[92,142],[34,154]]],[4.1,4.34,[[34,176],[92,196],[152,206]]]];
const along=(P,u)=>{const v=u*(P.length-1),i=Math.min(P.length-2,Math.floor(v)),f=v-i,g=k=>P[A3(k,P.length)],p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),h=j=>.5*(2*p1[j]+(p2[j]-p0[j])*f+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*f*f+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*f*f*f);return[h(0),h(1)];},A3=(k,n)=>Math.max(0,Math.min(n-1,k));
const hand=A=>lay(A,'hand',64,440,(q,v)=>{const C='#b9784a',D='#875030';// a bare hand, flat to the glass, seen from behind: one soft mass, three breaks where the fingers part
  poly(q,[[17,20],[19,9],[24,5],[28,6],[31,3],[36,2],[40,5],[45,7],[49,12],[51,22],[52,40],[48,54],[42,64],[22,64],[16,54],[14,44],[8,38],[3,30],[3,24],[8,22],[13,28],[17,33]],C);
  poly(q,[[46,8],[49,12],[51,22],[52,40],[48,54],[42,64],[34,64],[42,54],[46,40],[46,24]],D);poly(q,[[14,44],[8,38],[4,31],[8,33],[14,38],[19,46],[22,58],[18,56]],D);
  for(const[x,y,h]of[[26,7,17],[34,5,19],[42,8,16]])R(q,x,y,1,h,D),R(q,x,y-2,1,4,'#2a160e');
  poly(q,[[19,62],[45,62],[48,78],[17,78]],'#9c2c24');poly(q,[[19,62],[26,62],[25,78],[17,78]],'#c8402f');R(q,17,76,31,3,'#5d1410');
  poly(q,[[16,79],[49,79],[64,440],[0,440]],'#2c3a56');poly(q,[[16,79],[23,79],[12,440],[0,440]],'#445a80');poly(q,[[43,79],[49,79],[64,440],[50,440]],'#1a2438');for(const y of[118,176,240])ln(q,18,y,40,y+7,'#1a2438',1);edge(q,v,'#1c100a');});
const fogT=A=>K(A,'fog',()=>{const T=new Float32Array(180*390).fill(9);WIPE.forEach(([a,b,P])=>{for(let k=0;k<=48;k++){const w=k/48,[x,y]=along(P,A.io(w)),t=a+(b-a)*w;for(let j=-25;j<=25;j++)for(let i=-24;i<=24;i++){if(i*i/576+j*j/625>1)continue;const X=Math.round(x+i),Y=Math.round(y+j)+45;if(X<0||X>179||Y<0||Y>389)continue;const n=Y*180+X;if(T[n]>t)T[n]=t;}}});return T;});
const fogC=A=>A.paint(ID+'fogc',180,390,(x,y)=>{const d=x*.62+y+Math.sin(x*.04)*5,b=d>96&&d<150||d>164&&d<178||d>330&&d<372;return FOG[(y>318?1:2)+(b?1:0)];});
let FI=null;
// everything slow is drawn before the first frame, not in the middle of a move
const WARM={},warm=(k,f)=>{if(!WARM[k]){WARM[k]=1;f();}};
ARR.add(ID,{len:5.25,brief:2.4,stillAt:2.75,marks:{leaf1:.1,leaf2:.62,leaf3:.95,firstPane:1.55,finial:2.4,toDoors:2.65,fogged:3.2,wipe1:3.4,wipe2:3.8,wipe3:4.1,doorsOpen:4.42,home:5.08},cues:[],draw(c,t,o,A){
  const{sg,io,eo,ei,lerp}=A,cv=(v,x,y)=>c.drawImage(v,Math.round(x),Math.round(y));warm('warm'+o.name,()=>{const v=A.mk(180,390).getContext('2d');hand(A);for(const q of[1.6,3.3])ARR.S.palm.draw(v,q,o,A);return 1;});
  if(t<3.2){
    const zu=sg(t,2.62,3.2),z=zu*zu*(1.6-.6*zu),s=Math.pow(4.9,z);
    c.save();if(z>0){c.translate(90,Math.round(lerp(DOOR.y+40,150,z)));c.scale(s,s);c.translate(-90,-(DOOR.y+40));}
    cv(night(A),0,-45);
    // pane by pane from the ground up
    const H=house(A),im=[0,1,2].map(l=>facade(A,o,l)),up=sg(t,1.55,2.4);
    if(up<=0)cv(im[0],0,-45);else if(t>2.6)cv(im[2],0,-45);else{cv(im[0],0,-45);const step=(y0,h,x0,w,T)=>{const u=t-T;if(u<=0)return;cv2(c,im[u<.06||u>.1&&u<.13?1:2],x0,y0,w,h);};
      // below the dome in upright strips, then the dome's own panes
      const row=k=>1.62+k*.1;
      const m=K(A,'masks'+o.name,()=>{const M=[];for(let r=0;r<8;r++)for(let k=0;k<RIBS;k++){const id=1+r*RIBS+k;let x0=999,x1=-1,y0=999,y1=-1;for(let y=0;y<390;y++)for(let x=0;x<180;x++)if(H.pane[y*180+x]===id){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}if(x1<0)continue;const w=x1-x0+1,h=y1-y0+1,v=[1,2].map(l=>{const q=A.mk(w,h),g=q.getContext('2d');g.drawImage(im[l],-x0,-y0);const I=g.getImageData(0,0,w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(H.pane[(y+y0)*180+x+x0]!==id)I.data[(y*w+x)*4+3]=0;g.putImageData(I,0,0);return q;});M.push({r,k,x:x0,y:y0-45,v});}return M;});
      for(let k=0;k<11;k++)step(SP,66,2+k*16-(k?0:2),16+(k===10?4:k?0:2),1.55+Math.abs(k-5)*.012+A.hash(k,2)*.07);
      for(const p of m){const u=t-row(p.r)-A.hash(p.k,p.r+3)*.09-.03;if(u>0)cv(p.v[u<.06||u>.09&&u<.12?0:1],p.x,p.y);}
      {const v=im[t<1.66?0:t<1.72||t>1.77&&t<1.8?1:2];porch(c,v);cv2(c,v,0,SP+66,180,150);}if(t>2.4)cv2(c,im[2],70,SP-RISE-40,40,50);}
    if(up>0&&z<=0){const g=Math.min(1,up*1.2);for(let i=0;i<26;i++){const x=A.hash(i,81)*180,y=60+A.hash(i,82)*250;if(A.hash(i,83)<.4)continue;}}
    c.restore();
    // fireflies between us and it
    if(z<=0)for(const[x,y,s2]of FLY){const h=A.hash(x,y),b=Math.max(0,Math.sin(t*2.6+h*6.3));fly(c,A,x+Math.sin(t*1.1+h*9)*9-(z*(90-x)),y+Math.sin(t*1.7+h*5)*6,b,s2);}
    // the leaves in front, one behind another, let go in turn
    for(let i=0;i<PL.length;i++){const[x,y,,,d,at,side]=PL[i],u=sg(t,at,at+.62),q=back2(u);if(u>=1)continue;const v=leafAt(A,i),br=Math.round(Math.sin(t*1.9+i*1.3)*(1+d*.5)*(1-u));
      c.save();c.translate(Math.round(x+side*q*150),Math.round(y+q*34+br));if(u>0)c.rotate(side*-q*.5);c.drawImage(v,-220,-220);
      WET.forEach(([l,a,b],n)=>{if(l===i&&u<.3)drop(c,a,b,n%3?2:1);});c.restore();
      if(d===2&&u>0)for(let j=0;j<2;j++){const f=(t-at)*1.1-j*.1;if(f>0&&f<1)R(c,x-side*(60+j*40)+side*f*20,y+20+j*12+f*f*330,2,3+f*3,'#c8e8dc');}}
    if(t<1.35){const q=ei(sg(t,.5,1.2));c.save();c.translate(Math.round(158+q*90),Math.round(262+q*40));c.rotate(-.35+q*.5+Math.sin(t*1.5)*.02);c.drawImage(flower(A),-43,-42);c.restore();}
    // the one that does not blink
    if(o.hint&&t>1.12&&t<1.54){const X=164-(t-1.12)*14,Y=280+Math.sin(t*4)*2;fly(c,A,X,Y,.95,2,true);}
    return;}
  // ---------- at the doors
  A.under(c,o);const T=fogT(A),tf=Math.min(t,4.45),g=lay(A,'glass',180,390,()=>{}),q=g.getContext('2d',{willReadFrequently:true});
  {const F=K(A,'fogd',()=>new Uint32Array(fogC(A).getContext('2d').getImageData(0,0,180,390).data.buffer));FI=FI||q.createImageData(180,390);const D=new Uint32Array(FI.data.buffer),n=F.length;
    for(let i=0;i<n;i++)D[i]=tf>=T[i]?0:F[i];for(let i=180;i<n-180;i++)if(D[i]&&(!D[i+1]||!D[i-1]||!D[i+180]||!D[i-180]))D[i]=0xff8cd2c0;q.putImageData(FI,0,0);
    // water the hand pushed aside, running down
    for(const p of WIPE)for(let j=0;j<3;j++){const u=.18+j*.32,[x,y]=along(p[2],u),f=tf-(p[0]+(p[1]-p[0])*u)-.06;if(f<=0)continue;const l=Math.round(Math.min(46,f*f*90+f*26)),X=Math.round(x+j*5-4),Y=Math.round(y+66);if(T[A.cl(Y+4,0,389)*180+A.cl(X,0,179)]<9)continue;q.clearRect(X,Y,2,l);R(q,X,Y+l,2,3,'#c0d28c');}}
  q.drawImage(lay(A,'bars',180,390,g=>{const v=(x,w)=>{R(g,x-1,0,w+2,390,DK);R(g,x,0,w,390,G[2]);R(g,x,0,1,390,G[5]);R(g,x+w-1,0,1,390,G[0]);},h=(y,w)=>{R(g,0,y-1,180,w+2,DK);R(g,0,y,180,w,G[2]);R(g,0,y,180,1,G[5]);R(g,0,y+w-1,180,1,G[0]);};for(const y of[62,176,290])h(y,4);v(82,6);v(92,6);v(0,4);v(176,4);R(g,89,0,2,390,DK);for(const x of[76,98]){R(g,x-1,188,7,34,DK);R(g,x,189,5,32,WOOD[4]);R(g,x,189,2,32,'#ffe48a');}}),0,0);
  // two leaves hung at the edges of the picture, swinging into the room
  const a=1.98*io(sg(t,4.42,5.1));if(a<=0)c.drawImage(g,0,-45);else if(a<1.97){const f=220,C=Math.cos(a),S=Math.sin(a);for(let sx=0;sx<90;sx++){const den=f*C-(sx-89.5)*S;if(den<=0)break;const p=f*sx/den;if(p>=90)break;const k=f/(f+p*S),h=Math.round(390*k),y=Math.round(150-195*k);c.drawImage(g,Math.floor(p),0,1,390,sx,y,1,h);c.drawImage(g,179-Math.floor(p),0,1,390,179-sx,y,1,h);}
    // the edge of each leaf, and the dark it throws as it turns
    const k=f/(f+90*S),ex=Math.round(90+(-90+90*C)*k),y=Math.round(150-195*k),h=Math.round(390*k);if(ex>0){R(c,ex,y,3,h,DK);R(c,ex,y,1,h,G[4]);R(c,177-ex,y,3,h,DK);R(c,179-ex,y,1,h,G[4]);}}
  // the hand
  let hx=null;for(const[a,b,P]of WIPE)if(t>=a&&t<=b)hx=along(P,io(sg(t,a,b)));const W=WIPE.map(p=>[p[2][0],p[2][2]]);if(!hx){const go=(p,q2,a,b,e)=>{const u=e(sg(t,a,b));return[lerp(p[0],q2[0],u),lerp(p[1],q2[1],u)];};hx=t<3.4?go([8,330],W[0][0],3.2,3.4,eo):t<3.8?go(W[0][1],W[1][0],3.74,3.8,io):t<4.1?go(W[1][1],W[2][0],4.04,4.1,io):go(W[2][1],[200,430],4.34,4.75,u=>u*u);}
  if(t<4.75){c.save();c.translate(Math.round(hx[0]),Math.round(hx[1]));c.rotate(Math.round((hx[0]-90)*.0022*24)/24);c.drawImage(hand(A),-32,-34);c.restore();}
}});
const back2=u=>u<.18?-(u/.18)*(1-u/.18)*.16:(v=>v*v*(3-2*v))((u-.18)/.82);
const cv2=(c,v,x,y,w,h)=>{if(w>0&&h>0)c.drawImage(v,Math.round(x),Math.round(y+45),w,h,Math.round(x),Math.round(y),w,h);};
const porch=(c,v)=>{for(let y=SP-34;y<SP+8;y++){const w=Math.round((y-(SP-34))*1.36);if(w>0)cv2(c,v,90-w,y,w*2,1);}cv2(c,v,24,SP+8,132,58);};
}
