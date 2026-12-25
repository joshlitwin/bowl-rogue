// Lower Bay: a cafe closing, a cup rattles, and the road lets a piece of itself down like a lift, past what is buried, to the lane.
{const ID='sinkhole';
// small drawing tools: hard edges only
const K=(A,k,f)=>A.keep(ID+k,f),lay=(A,k,w,h,f)=>K(A,k,()=>{const v=A.mk(w,h);f(v.getContext('2d',{willReadFrequently:true}),v);return v;});
const R=(q,x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const poly=(q,p,col)=>{q.fillStyle=col;let a=1e9,b=-1e9;for(const v of p){a=Math.min(a,v[1]);b=Math.max(b,v[1]);}for(let y=Math.floor(a);y<=b;y++){const X=[],v=y+.5;for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length];if((m[1]<=v)!==(n[1]<=v))X.push(m[0]+(v-m[1])/(n[1]-m[1])*(n[0]-m[0]));}X.sort((e,f)=>e-f);for(let i=0;i+1<X.length;i+=2){const l=Math.round(X[i]),r=Math.round(X[i+1]);if(r>l)q.fillRect(l,y,r-l,1);}}};
const ln=(q,x0,y0,x1,y1,col,w=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));q.fillStyle=col;for(let i=0;i<=n;i++)q.fillRect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w);};
const edge=(q,v,col)=>{const w=v.width,h=v.height,im=q.getImageData(0,0,w,h),D=im.data,s=new Uint8Array(w*h);for(let i=0;i<w*h;i++)s[i]=D[i*4+3]>128?1:0;const n=parseInt(col.slice(1),16);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;if((x&&s[i-1])||(x<w-1&&s[i+1])||(y&&s[i-w])||(y<h-1&&s[i+w])){D[i*4]=n>>16;D[i*4+1]=n>>8&255;D[i*4+2]=n&255;D[i*4+3]=255;}}q.putImageData(im,0,0);};
const K0='#120a0a',N0='#221517',N1='#3a1c14',N2='#562718',N3='#7a3a1e',N4='#945124',N5='#ba7132',Y1='#db8c35',Y2='#eca544',Y3='#f9c157',Y4='#fed671',Y5='#fff0b0',RD='#a32615',RL='#c52e12',GN='#37462c',CM='#bf9366',LAVA='#f97015';
const EA=['#120a0a','#1c1012','#2a1714','#3a1f18','#4c2a1c','#623823','#7a4a2c'];
const brick=(q,A,x,y,w,h,P,s)=>{R(q,x,y,w,h,P[0]);for(let j=0;j<h;j+=5)for(let i=-1;i<w/11+1;i++){const X=x+i*11+(j/5&1)*5,k=A.hash(i+s*17,j+s);const a=Math.max(x,X),b=Math.min(x+w,X+10);if(b>a)R(q,a,y+j,b-a,Math.min(4,h-j),P[1+(k*3|0)]);if(b>a&&k>.75)R(q,a,y+j,b-a,1,P[3]);}};
const chair=(q,x,y,up,C)=>{const s=up?-1:1;R(q,x,y-s*(up?0:12),13,2,C);for(const i of[0,11]){R(q,x+i,up?y-12:y-12,2,12,C);}R(q,x+(up?0:0),up?y:y-26,2,up?13:14,C);R(q,x+11,up?y:y-26,2,up?13:14,C);R(q,x,up?y+9:y-26,13,2,C);R(q,x,up?y+5:y-21,13,1,C);};
// the street as it was: a cafe, straight on
const street=A=>lay(A,'street',180,390,q=>{q.translate(0,45);
  brick(q,A,0,-45,180,120,[N0,N1,'#46211a',N2],1);
  R(q,0,-45,180,9,K0);R(q,0,-36,180,4,N4);R(q,0,-36,180,1,Y1);R(q,0,-32,180,3,N0);for(let i=0;i<15;i++){R(q,i*12+2,-29,6,6,N3);R(q,i*12+2,-29,6,1,N5);R(q,i*12+2,-23,6,2,K0);}
  for(const[x,l]of[[18,1],[74,0],[130,1]]){R(q,x-4,-14,40,3,N4);R(q,x-4,-14,40,1,Y1);R(q,x-3,-11,38,68,K0);R(q,x,-8,32,60,l?Y2:'#1c1a28');if(l){for(let y=0;y<60;y++)for(let i=0;i<32;i++)R(q,x+i,-8+y,1,1,A.ramp([N5,Y1,Y2,Y3,Y4],A.cl(.95-Math.hypot((i-16)/34,(y-34)/62)),x+i,y));for(let i=0;i<9;i++){R(q,x+i,-8,1,60-i*3,i%3?RD:'#7d1c12');R(q,x+31-i,-8,1,60-i*3,i%3?RD:'#7d1c12');}}else{poly(q,[[x+4,52],[x+20,-8],[x+26,-8],[x+10,52]],'#2c2a3c');}R(q,x+15,-8,2,60,K0);R(q,x,18,32,2,K0);for(const s of[-13,36]){R(q,x+s,-10,10,64,K0);R(q,x+s+1,-9,8,62,GN);for(let j=0;j<62;j+=3)R(q,x+s+2,-8+j,6,1,'#22301e');R(q,x+s+1,-9,1,62,'#56683c');}R(q,x-4,53,40,4,N4);R(q,x-4,53,40,1,Y1);R(q,x-4,57,40,2,K0);}
  // the shopfront
  R(q,0,72,180,134,N2);for(let x=0;x<180;x+=6)R(q,x,72,1,134,N1);R(q,0,70,180,3,K0);
  R(q,8,98,108,80,K0);for(let y=0;y<74;y++)for(let x=0;x<102;x++)R(q,11+x,101+y,1,1,A.ramp([N5,Y1,Y2,Y3,Y4,Y5],A.cl(1.02-Math.min(Math.hypot((x-28)/62,(y-18)/60),Math.hypot((x-76)/62,(y-18)/60))*.95),x,y));
  R(q,11,160,102,15,Y1);R(q,11,160,102,1,N5);for(let i=0;i<9;i++)R(q,14+i*11,163,1,12,N5);
  R(q,74,132,38,3,N3);R(q,74,135,38,40,N4);for(let i=0;i<4;i++)R(q,77+i*9,139,6,30,N3);poly(q,[[80,132],[80,119],[94,119],[94,132]],'#8c6343');R(q,82,121,10,4,K0);R(q,96,126,3,6,Y5);R(q,101,126,3,6,Y5);R(q,106,125,4,7,RD);
  for(const x of[39,87]){R(q,x,100,1,10,K0);poly(q,[[x-7,117],[x-3,109],[x+4,109],[x+8,117]],GN);R(q,x-7,117,15,2,Y5);}
  // door
  R(q,122,96,36,110,K0);R(q,124,98,32,108,RD);R(q,124,98,2,108,'#e0502c');R(q,128,103,24,54,K0);for(let y=0;y<50;y++)for(let x=0;x<20;x++)R(q,130+x,105+y,1,1,A.ramp([Y1,Y2,Y3,Y4],A.cl(.9-y/80-x/50),x,y));R(q,139,105,2,50,K0);R(q,128,163,24,36,'#7d1c12');R(q,130,165,20,32,'#8f2214');R(q,150,158,3,6,Y4);R(q,8,178,108,28,N1);for(let i=0;i<5;i++){R(q,11+i*21,182,18,20,N2);R(q,11+i*21,182,18,1,N3);}R(q,6,175,112,4,N4);R(q,6,175,112,1,Y2);
  // awning
  for(let i=0;i<15;i++){const x=i*12,r=i%2;poly(q,[[x+3,73],[x+15,73],[x+12,94],[x,94]],r?CM:RD);poly(q,[[x+3,73],[x+15,73],[x+14.5,77],[x+2.5,77]],r?'#e8c890':RL);R(q,x,94,12,5,r?'#8c6343':'#741a10');R(q,x+2,99,8,2,r?'#8c6343':'#741a10');}R(q,0,72,180,1,Y1);
  // pavement and kerb
  for(let y=206;y<222;y++)for(let x=0;x<180;x++){const l=.75-Math.min(Math.abs(x-62)/90,Math.abs(x-140)/50)*.5-(y-206)/50;R(q,x,y,1,1,A.ramp([N0,N1,N3,N4,N5],A.cl(l-((x+(y-206)*.7*(x-90)/40)%22<1?.25:0)),x,y));}R(q,0,206,180,2,K0);R(q,0,221,180,2,Y1);R(q,0,223,180,4,N3);R(q,0,227,180,2,K0);
  q.drawImage(road(A),0,229);
  // tubs of box by the door
  for(const x of[2,158]){R(q,x,192,20,17,K0);R(q,x+1,193,18,15,N3);R(q,x+1,193,18,2,N5);R(q,x+1,200,18,1,N1);for(let i=0;i<40;i++){const a=A.hash(i,x)*18,b=A.hash(i,x+1)*15;A.disc(q,x+1+a,193-b*(1-Math.abs(a-9)/16),2,i%3?GN:i%2?'#56683c':'#22301e');}}});
const road=A=>A.paint(ID+'road',180,118,(x,y)=>{const Y=y+6,row=Math.log(Y/5)*7.2,r=Math.floor(row),f=row-r,w=9+r*1.9,u=(x-90)/(w)+(r&1)*.5+60,k=Math.floor(u),g=u-k,j=A.hash(k,r);if(f<.13||g<.09)return K0;let l=.3+j*.22+(f<.32?.2:0)-(f>.85||g>.9?.16:0);l+=.34*Math.exp(-Math.pow((x-62)/60,2)-Math.pow(y/46,2))+.16*Math.exp(-Math.pow((x-140)/22,2)-Math.pow(y/40,2));l-=y/330;return A.ramp([K0,N0,N1,N2,N3,N4,N5],A.cl(l),x,y);});
// ---------- the piece of road, with the table still laid ----------
const SX=90,SY=268,RX=72,RY=24;
const slab=A=>lay(A,'slab',160,96,(q,v)=>{const cx=80,cy=26;for(let x=-RX;x<=RX;x++){const e=RY*Math.sqrt(1-x*x/(RX*RX)),d=40+Math.sin(x*.21)*5+A.hash(x>>2,3)*9-Math.pow(Math.abs(x)/RX,3)*22;for(let y=0;y<d;y++){const Y=cy+e+y,c=y<6?[N3,N4,N5][A.hash(x>>3,1)*3|0]:y<9?K0:y<20?((((y-9)/5|0)*5+x)%11===0||(y-9)%5===4?N0:[RD,'#7d1c12','#8f2214'][A.hash(((x+((y-9)/5|0)*5)/11)|0,y/5|0)*3|0]):A.ramp(EA.slice(1),A.cl(.75-y/70+A.hash(x>>1,y>>1)*.3),x,y);R(q,cx+x,Y,1,1,Math.abs(x)>RX-3?N0:c);}
    // lit from below
    R(q,cx+x,cy+e+d-1,1,2,x%3?LAVA:Y2);if(A.hash(x,9)<.16)for(let i=0;i<4+A.hash(x,8)*10;i++)R(q,cx+x+Math.sin(i*.6+x)*1.5,cy+e+d+i,1,1,N3);}
  const rd=road(A).getContext('2d').getImageData(0,0,180,118).data;for(let y=-RY;y<=RY;y++)for(let x=-RX;x<=RX;x++)if(x*x/(RX*RX)+y*y/(RY*RY)<=1){const i=((SY-229+y)*180+SX+x)*4;q.fillStyle='rgb('+rd[i]+','+rd[i+1]+','+rd[i+2]+')';q.fillRect(cx+x,cy+y,1,1);}
  for(let x=-RX;x<=RX;x++){const e=RY*Math.sqrt(1-x*x/(RX*RX));R(q,cx+x,cy+e,1,1,N5);R(q,cx+x,cy-e,1,1,K0);}});
const table=A=>lay(A,'table',100,78,(q,v)=>{// a marble top, an iron foot, and the chair it goes with
  for(let j=0;j<5;j++)R(q,34-j*5,70+j,40+j*2,1,'#1c1012');ln(q,50,24,50,66,'#2a2422',5);R(q,48,24,1,42,'#6a5648');for(const s of[-1,1]){ln(q,50,62,50+s*17,71,'#2a2422',3);R(q,50+s*17-2,71,5,2,'#6a5648');}ln(q,50,66,50,73,'#2a2422',3);
  A.keep(ID+'x',()=>1);for(let y=-10;y<=10;y++){const w=Math.round(38*Math.sqrt(1-y*y/110));R(q,50-w,18+y+4,w*2,1,y>4?N3:N4);}for(let y=-10;y<=10;y++){const w=Math.round(38*Math.sqrt(1-y*y/110));for(let x=-w;x<w;x++)R(q,50+x,18+y,1,1,A.ramp(['#8c6343',CM,'#d8b480','#f0d8a4','#fff0cc'],A.cl(.62-x/110-y/60+(Math.sin(x*.21+y*.5+Math.sin(x*.1)*3)>.93?-.22:0)),x,y));}edge(q,v,K0);});
const cup=(c,A,x,y,t,rat)=>{const j=rat?Math.round(Math.sin(t*70)*rat):0,h=rat?Math.round(Math.abs(Math.sin(t*47))*rat*1.4):0;for(let i=-15;i<=15;i++){const e=5*Math.sqrt(1-i*i/240);R(c,x+i,y-e+2,1,e*2,i<-4?'#fff6dc':i<8?'#e8d4a8':CM);R(c,x+i,y+e+2,1,1,K0);}for(let i=-9;i<=9;i++)R(c,x+i,y+1,1,2,CM);
  const X=x+j,Y=y-h;for(let k=0;k<13;k++){const w=10-Math.pow(k/13,3)*5;R(c,X-w-1,Y-12+k,1,1,K0);R(c,X-w,Y-12+k,w*2,1,'#e8d4a8');R(c,X-w,Y-12+k,w*.7,1,'#fff6dc');R(c,X+w*.5,Y-12+k,w*.5,1,CM);R(c,X+w,Y-12+k,1,1,K0);}R(c,X-5,Y+1,10,1,K0);R(c,X-9,Y-7,18,2,RD);R(c,X+10,Y-10,4,2,'#e8d4a8');R(c,X+13,Y-9,2,5,CM);R(c,X+10,Y-5,4,2,CM);R(c,X+14,Y-11,1,8,K0);
  for(let i=-10;i<=10;i++){const e=3.4*Math.sqrt(1-i*i/101);R(c,X+i,Y-12-e,1,e*2,'#fff6dc');}for(let i=-8;i<=8;i++){const e=2.4*Math.sqrt(1-i*i/65);R(c,X+i,Y-12-e,1,e*2,'#2c1410');}
  if(rat){const r=(t*5)%1;R(c,X-7*r,Y-12,14*r,1,N5);if(h>1){R(c,X-4,Y-17-h,1,2,N3);R(c,X+5,Y-16-h*2,1,1,N3);}}else for(let k=0;k<12;k++)if((k+(t*8|0))%4<2)R(c,X-1+Math.sin(k*.6-t*4)*2,Y-19-k,1+(k<6?1:0),1,k<7?'#c8a888':'#7a5a4a');
  R(c,x+16,y+2,9,1,'#fff6dc');R(c,x+23,y+1,3,2,CM);};
// ---------- what is under a street ----------
const ZT=375,Z1=130,Z2=150,Z3=158,Z4=170,ZL=ZT+Z1+Z2+Z3+Z4+45;   // the layers' heights; ZL is where the lane's own y=0 lies
const strata=(A,o)=>lay(A,'strata'+o.name,180,Z1+Z2+Z3+Z4,(q,v)=>{
  const H=Z1+Z2+Z3+Z4;q.drawImage(A.paint(ID+'earth',180,H,(x,y)=>{const l=.42+(A.hash(x>>2,y>>1)-.5)*.2+Math.sin(y*.09+Math.sin(x*.05)*1.6)*.14-Math.abs(x-90)/420+y/H*.12;return A.ramp(EA,A.cl(l),x,y);}),0,0);
  for(let i=0;i<70;i++){const x=A.hash(i,1)*180,y=A.hash(i,2)*Z1,r=2+A.hash(i,3)*5;A.disc(q,x,y,r+1,K0);A.disc(q,x,y,r,'#4c3a30');R(q,x-r*.5,y-r*.7,r,1,'#8c6a50');}
  brick(q,A,0,6,180,26,[K0,'#5a1a12','#6e2014','#8f2a18'],4);R(q,0,3,180,3,K0);R(q,0,32,180,2,K0);R(q,0,6,180,1,Y1);
  // pipes: iron, copper, a joint that drips
  const pipe=(y,h,P)=>{for(let j=0;j<h;j++)R(q,0,y+j,180,1,A.mix(P[0],P[1],Math.sin(Math.PI*Math.min(1,(j+.5)/h*1.15))));R(q,0,y-1,180,1,K0);R(q,0,y+h,180,2,K0);R(q,0,y+Math.round(h*.28),180,1,P[2]);};
  pipe(48,20,['#241c1c','#6a5648','#a88c74']);for(const x of[34,124]){R(q,x-1,44,12,28,K0);R(q,x,45,10,26,'#4c3c34');R(q,x,51,10,2,'#a88c74');R(q,x+8,45,2,26,'#2a2020');for(const y of[46,66])for(const i of[1,6])R(q,x+i,y,3,3,CM);}
  pipe(82,8,['#5a2412',N5,Y3]);pipe(92,5,['#22301e','#56683c','#9aac6c']);R(q,84,78,9,24,K0);R(q,85,79,7,22,N4);R(q,85,79,2,22,Y2);poly(q,[[80,70],[97,70],[94,74],[83,74]],RD);R(q,87,72,3,8,N3);
  for(const[y,a,C]of[[106,9,K0],[110,7,RD],[113,10,'#8c6343'],[117,6,GN]])for(let x=0;x<180;x++){const Y=y+Math.sin((x%60)/60*Math.PI)*a*.8;R(q,x,Y,1,3,K0);R(q,x,Y,1,2,C);}for(const x of[0,60,120])R(q,x-2,102,6,20,N3),R(q,x-2,102,1,20,Y1);
  // the older street, still there
  const o2=Z1;R(q,0,o2,180,Z2,'#140c0e');for(let x=0;x<180;x++){const h=9+Math.sin(x*.08)*4+A.hash(x>>2,7)*5;R(q,x,o2,1,h,EA[3]);R(q,x,o2+h,1,2,K0);if(A.hash(x,4)<.1)R(q,x,o2+h,1,5+A.hash(x,5)*16,EA[4]);}
  const P=['#1c0e10','#3a1a16','#4a2219','#5a2c1e'];brick(q,A,0,o2+26,180,96,P,9);for(let x=0;x<180;x+=2)for(let y=0;y<30;y++)if(A.thr(x,y)>y/30)R(q,x,o2+18+y,1,1,'#140c0e');
  const arch=(x,w,y,h,f)=>{for(let j=0;j<h;j++){const k=j<w/2?Math.sqrt(w*w/4-(w/2-j)*(w/2-j)):w/2;R(q,x+w/2-k-3,o2+y+j-3,k*2+6,1,N4);}for(let j=0;j<h;j++){const k=j<w/2?Math.sqrt(w*w/4-(w/2-j)*(w/2-j)):w/2;R(q,x+w/2-k,o2+y+j,k*2,1,K0);if(f)f(x+w/2-k+2,o2+y+j,k*2-4,j);}};
  arch(10,40,44,72,(x,y,w,j)=>{for(let i=0;i<w;i++)R(q,x+i,y,1,1,A.ramp([N1,N3,N5,Y1],A.cl(.55-Math.hypot((x+i-30)/40,(j-46)/60)*.6),x+i,j));});R(q,29,o2+46,2,70,K0);R(q,12,o2+72,36,2,K0);for(const[a,b,c,d]of[[12,84,48,96],[12,104,48,90]]){ln(q,a,o2+b,c,o2+d,'#1c0e10',7);ln(q,a,o2+b,c,o2+d,N4,5);ln(q,a,o2+b-2,c,o2+d-2,N5,1);}
  arch(64,30,40,78,(x,y,w,j)=>{R(q,x,y,w,1,j<18?N3:GN);if(j>22&&j%18<2)R(q,x,y,w,1,'#22301e');});R(q,78,o2+60,2,58,'#22301e');R(q,86,o2+84,3,3,Y3);
  R(q,60,o2+30,108,8,K0);R(q,61,o2+31,106,6,N3);R(q,61,o2+31,106,1,Y1);
  // the last shop: shut, or not (what is in it is drawn later)
  R(q,118,o2+44,58,76,N4);R(q,121,o2+47,52,73,K0);for(let i=0;i<14;i++){R(q,122,o2+48+i*5,50,4,i%2?N1:'#46211a');R(q,122,o2+48+i*5,50,1,N3);}
  for(const x of[56,108]){R(q,x-1,o2+58,4,64,K0);R(q,x,o2+58,2,64,'#4c3c34');poly(q,[[x-5,o2+46],[x+7,o2+46],[x+4,o2+58],[x-2,o2+58]],K0);poly(q,[[x-3,o2+47],[x+5,o2+47],[x+3,o2+56],[x-1,o2+56]],x===56?Y4:'#3a2a28');R(q,x-4,o2+44,10,2,'#4c3c34');if(x===56)A.glow(q,x+1,o2+52,26,Y1,.5);}
  for(let y=0;y<Z2-120;y++)for(let x=0;x<180;x++){const r=y/7|0,g=(x+r*6)%13<1||y%7===0;R(q,x,o2+120+y,1,1,g?K0:A.ramp([N0,N1,N3,N4],A.cl(.7-Math.abs(x-56)/110-y/80+A.hash(((x+r*6)/13)|0,r)*.25),x,y));}
  // Lower Bay: cream tile, a brown band, the name in the tile
  const o3=Z1+Z2;R(q,0,o3,180,Z3,K0);R(q,0,o3,180,8,'#3a3030');R(q,0,o3+8,180,3,'#6a5648');for(let x=6;x<180;x+=24){R(q,x,o3+2,6,6,'#5a4a44');R(q,x+1,o3+3,2,2,CM);}
  for(let y=0;y<112;y++)for(let x=0;x<180;x++){const r=y/8|0,k=(x+(r&1)*8)/16|0,g=y%8===0||(x+(r&1)*8)%16===0,l=.98-Math.min(Math.hypot((x-45)/110,(y-4)/120),Math.hypot((x-135)/110,(y-4)/120))*.8+(A.hash(k,r)-.5)*.16;R(q,x,o3+14+y,1,1,g?(l>.5?'#8c6343':'#4c3428'):A.ramp(['#4c3428','#7a5638','#a87e54','#d0a874','#ecd09c','#fff0c8'],A.cl(l+(y%8===1?.06:0)),x,y));}
  for(const y of[30,92]){R(q,0,o3+y-1,180,12,K0);for(let x=0;x<180;x+=10){R(q,x,o3+y,9,10,RD);R(q,x,o3+y,9,1,'#e0502c');R(q,x+3,o3+y+3,4,4,Y3);}}
  R(q,6,o3+42,168,50,K0);R(q,8,o3+43,164,48,N2);R(q,8,o3+43,164,1,N4);for(let x=8;x<172;x+=16)R(q,x,o3+43,1,48,N1);R(q,8,o3+66,164,1,N1);
  const ws=o.name.split(' '),L=ws.length>2?[ws.slice(0,-1).join(' '),ws[ws.length-1]]:ws;L.forEach((w,i)=>A.name(q,w,90,o3+68+(i-(L.length-1)/2)*22,25,Y5,K0));
  for(const x of[34,146]){R(q,x-20,o3+11,40,3,'#2a2020');R(q,x-18,o3+14,36,3,'#fff6dc');R(q,x-18,o3+17,36,1,Y3);}
  R(q,0,o3+126,180,4,Y3);R(q,0,o3+126,180,1,Y5);for(let x=0;x<180;x+=8)R(q,x,o3+127,1,3,N4);for(let y=0;y<14;y++)for(let x=0;x<180;x++)R(q,x,o3+130+y,1,1,(x%30<1||y<1)?K0:A.ramp([N1,'#4c3428','#6a4a38'],A.cl(.8-y/20),x,y));R(q,0,o3+144,180,Z3-144,'#0a0604');
  // and the roof of the place we are going to
  const o4=Z1+Z2+Z3;q.drawImage(A.paint(ID+'rock',180,150,(x,y)=>{// great blocks of bedrock, with the heat showing in the cracks lower down
    let d1=99,d2=99,id=0;const X=x+Math.sin(y*.07)*3,gy=y/26|0;for(let b=gy-1;b<=gy+1;b++)for(let a=-1;a<7;a++){const px=a*32+(b&1)*15+A.hash(a,b+50)*20,py=b*26+A.hash(b,a+60)*18,d=Math.hypot((X-px)*.8,(y-py)*1.25);if(d<d1){d2=d1;d1=d;id=a*9+b;}else if(d<d2)d2=d;}
    const e=d2-d1,hot=y/150;if(e<1.1)return hot>.35&&A.hash(x>>3,y>>3)<hot?(hot>.7&&e<.6?Y2:hot>.5?LAVA:RL):K0;if(e<2.4&&hot>.4)return hot>.72?N3:N2;return A.ramp(EA,A.cl(.3+A.hash(id,7)*.22+(d2-d1>4?.1:0)-(y%26)/26*.12+Math.sin(X*.4+y*.2)*.05+hot*.12),x,y);}),0,o4-10);
  for(let x=0;x<180;x++){const h=138+Math.sin(x*.11)*5+A.hash(x>>2,14)*6;R(q,x,o4-10+h,1,60,'#0a0604');R(q,x,o4-10+h,1,1,LAVA);}
  R(q,0,o4+Z4-20,180,2,'#2a1e1a');R(q,0,o4+Z4-18,180,8,'#181210');R(q,0,o4+Z4-10,180,2,'#2a1e1a');for(let x=4;x<180;x+=16)R(q,x,o4+Z4-15,3,3,'#4a3a30');});
// the shop at the end of the old street, for a moment open: a lane, lit
const oldLane=A=>lay(A,'old',50,70,q=>{R(q,0,0,50,70,'#1c0e0c');for(let x=0;x<50;x+=7)R(q,x,6,1,24,N1);R(q,0,5,50,2,N3);R(q,0,18,50,12,K0);R(q,0,18,50,1,N4);R(q,0,29,50,1,N3);
  for(let y=30;y<70;y++){const u=(y-30)/40,w=15+u*17;for(let x=0;x<50;x++){const d=x-25;if(Math.abs(d)>w)R(q,x,y,1,1,Math.abs(d)<w+3+u*3?K0:A.ramp([N0,N1,N2],A.cl(.6-u*.3),x,y));else R(q,x,y,1,1,A.ramp([N2,N3,N4,N5,Y1,Y2],A.cl(.42+u*.16+(Math.floor((d+w)/w*4)&1)*.1-Math.abs(d)/w*.16),x,y));}}
  for(const[x,y]of[[15,21],[21,21],[28,21],[34,21],[18,24],[25,24],[31,24],[21,27],[28,27],[25,30]]){R(q,x-1,y,1,1,'#ecd09c');R(q,x-1,y+1,1,1,RD);R(q,x-2,y+2,3,3,'#ecd09c');}
  R(q,6,44,38,1,'#d8341e');for(const x of[9,38]){R(q,x,0,1,3,K0);R(q,x-3,3,7,2,GN);R(q,x-2,5,5,1,Y5);}});
const side=(A,k)=>lay(A,'side'+k,34,760,(q,v)=>{for(let y=0;y<760;y++){const w=10+Math.sin(y*.05+k*2)*5+Math.sin(y*.17)*2+A.hash(y>>2,k)*4-Math.pow(Math.max(0,(y-690)/70),2)*22;for(let x=0;x<w;x++)R(q,k?33-x:x,y,1,1,x>w-2?(A.hash(y>>1,k+4)<.7?N4:LAVA):A.ramp(EA.slice(0,4),A.cl(.2+x/w*.45+(A.hash(x>>1,y>>1)-.5)*.3),x,y));if(y<690&&A.hash(y,k+8)<.03)for(let i=0;i<8;i++)R(q,k?33-w-i:w+i,y+i*i/9,1,1,N3);}});
let KROAD=null;   // the sagged road, once it has stopped moving
const herm=(t,P)=>{let i=0;while(i<P.length-2&&t>=P[i+1][0])i++;const[a,p,m]=P[i],[b,r,n]=P[i+1],h=b-a,u=Math.max(0,Math.min(1,(t-a)/h));return(2*u*u*u-3*u*u+1)*p+(u*u*u-2*u*u+u)*h*m+(-2*u*u*u+3*u*u)*r+(u*u*u-u*u)*h*n;};
const NAMEY=ZT+Z1+Z2+68,SC=[[1.7,0,0],[3.12,NAMEY-112,70],[4.02,NAMEY-52,60],[5.0,ZL,0]],SLY=[[1.62,SY+17,0],[1.92,SY+30,40],[2.35,250,-90],[2.8,226,-10],[3.3,230,0],[4.0,234,20],[4.75,470,400]];
// everything slow is drawn before the first frame, not in the middle of a move
const WARM={},warm=(k,f)=>{if(!WARM[k]){WARM[k]=1;f();}};
ARR.add(ID,{len:5.15,brief:3.2,stillAt:3.5,marks:{chairUp:.44,rattle:.62,lampSwings:.75,sag:1.12,letGo:1.68,descend:1.78,pipes:2.25,oldStreet:2.5,station:3.0,onward:4.05,lane:4.6,home:5.0},cues:[],draw(c,t,o,A){
  const{sg,io,eo,ei,lerp}=A,cv=(v,x,y)=>c.drawImage(v,Math.round(x),Math.round(y));warm('warm'+o.name,()=>{street(A);strata(A,o);slab(A);table(A);side(A,0);side(A,1);if(o.hint)oldLane(A);return 1;});
  const S=Math.round(herm(Math.max(1.7,t),SC)),sag=io(sg(t,1.12,1.66)),wob=sag*Math.sin((t-1.12)*11)*Math.exp(-(t-1.12)*3)*3,free=t>=1.68,DZ=17*sag+(t>1.12&&!free?wob:0),rat=t>.62&&t<1.5?(t<1.3?1+sg(t,.62,1)*1.2:2.2*(1-sg(t,1.3,1.5))):0;
  if(ZL-S<345){c.save();c.translate(0,ZL-S);A.under(c,o);c.restore();}
  // ---------- under the street
  const zt=ZT-S;if(zt<345&&zt+Z1+Z2+Z3+Z4>-45){cv(strata(A,o),0,zt);
    const oy=zt+Z1+48;if(o.hint&&t>2.5&&t<2.93&&oy<345){const f=(t<2.55||t>2.88);if(!f)cv(oldLane(A),122,oy);}
    // a drip, steam, and the station's lamps on a slow swing of light
    const u=(t*1.6)%1;R(c,40,zt+72+u*u*44,1,3,'#9fc0c0');for(let i=0;i<14;i++){const f=(t*.9+i/14)%1;if(A.hash(i,(t*12|0))<.75)R(c,92+f*26+Math.sin(i+t*5)*3,zt+76-f*24,2+f*3,2,f<.5?'#8c7464':'#4c3a34');}
    const sy=zt+Z1+Z2;for(const x of[34,146]){const w=Math.sin(t*2.2+x)*6;for(let y=0;y<24;y+=2)for(let i=-22;i<22;i+=2)if(.45-y/60-Math.abs(i-w*y/24)/70>A.thr(i+64>>1,y>>1))R(c,x+i+w*y/24,sy+18+y,1,1,Y5);}}
  // ---------- the street
  if(S<400){const y=-S;cv(street(A),0,-45+y);
    // closing: the last chair goes up on its table, seen through the glass
    if(y>-240){const D='#4a2014',cx0=22,k=sg(t,.08,.5);R(c,16,146+y,28,2,D);R(c,29,148+y,2,14,D);R(c,24,162+y,12,1,D);R(c,50,146+y,24,2,D);R(c,61,148+y,2,14,D);R(c,56,162+y,12,1,D);chair(c,17,144+y-1,true,D);chair(c,31,144+y-1,true,D);
      const cy=lerp(162,144,io(k)),ax=lerp(66,56,io(k));chair(c,ax,cy+y-(k>0&&k<1?6*Math.sin(k*3.14):0),k>.35,D);const wx=78+(t>.6?eo(sg(t,.62,.8))*3:0),lk=t>.7;poly(c,[[wx-5,133+y],[wx+6,133+y],[wx+7,162+y],[wx-6,162+y]],D);R(c,wx-4,122+y,8,9,D);R(c,wx-2,130+y,4,4,D);R(c,wx-5,120+y,9,3,D);R(c,wx-6,146+y,12,16,'#c8905a');if(k<1){ln(c,wx-4,136+y,ax+11,cy+y-6,D,3);}else ln(c,wx-4,136+y,wx-(lk?10:7),(lk?130:148)+y,D,3);}
    // the lamp over the pavement
    const sw=t<.75?Math.sin(t*2)*.03:Math.sin((t-.75)*5.6)*.34*Math.exp(-(t-.75)*.5)*sg(t,.75,1),lx=166,ly=112+y;R(c,150,ly-4,30,3,K0);R(c,152,ly-3,28,1,'#6a5648');ln(c,164,ly-2,178,ly-14,'#2a2422',2);
    const ex=lx+Math.sin(sw)*24,ey=ly+Math.cos(sw)*24;ln(c,lx,ly,ex,ey,'#2a2422',1);const L=lay(A,'lamp',26,30,(q,v)=>{R(q,11,2,4,4,'#4c3c34');poly(q,[[7,6],[19,6],[23,11],[3,11]],'#4c3c34');R(q,8,6,10,1,CM);poly(q,[[5,11],[21,11],[18,24],[8,24]],Y4);poly(q,[[8,11],[13,11],[13,24],[10,24]],Y5);R(q,13,11,1,13,N4);R(q,7,24,12,2,'#4c3c34');R(q,11,26,4,2,'#4c3c34');edge(q,v,K0);});
    A.glow(c,ex,ey+14,24,Y2,.7);c.save();c.translate(Math.round(ex),Math.round(ey));c.rotate(-sw);c.drawImage(L,-13,-2);c.restore();
    for(let i=0;i<14;i++){const f=(t-.8-A.hash(i,51)*.5)/.9;if(f>0&&f<1)R(c,A.hash(i,52)*180,60+y+f*f*160,1,2,i%2?CM:N4);}
    // the road goes soft
    if(free&&KROAD){if(229+y>-160)c.drawImage(KROAD,0,0,180,116,0,229+y,180,116);}else if(sag>0){const src=K(A,'roadsrc',()=>new Uint32Array(road(A).getContext('2d').getImageData(0,0,180,118).data.buffer)),im=lay(A,'rd',180,150,()=>{}).getContext('2d'),I=K(A,'rdim',()=>im.createImageData(180,150)),D=new Uint32Array(I.data.buffer);D.fill(0);
      const wd=(x,Y)=>{const r=Math.hypot((x-SX)/(RX*1.34),(Y-(SY-229))/(RY*1.8));return r>=1?0:Math.pow(1-r*r,1.2)*1.25;};
      for(let x=0;x<180;x++){let last=-1;for(let Y=0;Y<118;Y++){const dz=DZ*Math.min(1,wd(x,Y)),y1=Math.min(149,Math.round(Y+dz)),sl=(Math.min(1,wd(x,Y+2))-Math.min(1,wd(x,Y-2)))*DZ,p=src[Y*180+x];let r=p&255,g=p>>8&255,b=p>>16&255;const m=Math.max(.42,Math.min(1.5,1-sl*.1-(x-SX)/90*.0));r=Math.min(255,r*m);g*=m;b*=m;const q=(255<<24|(b&255)<<16|(Math.min(255,g)&255)<<8|(r&255))>>>0;for(let k=Math.max(0,last+1);k<=y1;k++)D[k*180+x]=q;if(y1<last)D[y1*180+x]=q;last=y1;}}
      im.putImageData(I,0,0);if(free){KROAD=A.mk(180,150);KROAD.getContext('2d').drawImage(im.canvas,0,0);}c.drawImage(im.canvas,0,0,180,116,0,229+y,180,116);}
    // the near edge of the road, cut through
    R(c,0,345+y,180,30,K0);R(c,0,345+y,180,2,N5);if(345+y<345){const lp=lay(A,'lip',180,30,q=>{brick(q,A,0,3,180,12,[K0,N1,N2,N3],6);R(q,0,0,180,3,N4);R(q,0,0,180,1,Y1);for(let y2=15;y2<30;y2++)for(let x=0;x<180;x++)if(y2<24+A.hash(x>>2,3)*6)R(q,x,y2,1,1,A.ramp(EA,A.cl(.5-(y2-15)/40+A.hash(x>>1,y2>>1)*.2),x,y2));});cv(lp,0,345+y);}
  }
  // ---------- the piece that goes down, and the table on it
  const Y=free?herm(t,SLY)+(t>2.6?Math.sin(t*3)*1.2:0):SY+DZ,tilt=free?Math.sin((t-1.68)*2.6)*.025:0;
  if(Y<440){c.save();
    if(free&&S<460){// it can be seen inside the hole, and again below the road
      const hy=SY+17-S;for(let x=-RX;x<=RX;x++){const e=Math.round(RY*Math.sqrt(1-x*x/(RX*RX)));if(!e)continue;const h=e*2;R(c,SX+x,hy-e,1,h,K0);for(let k=0;k<Math.min(h,34);k++)if(k>1)R(c,SX+x,hy-e+k,1,1,k<6?N3:k<8?K0:k<20?(((k-8)%5===4||((x+((k-8)/5|0)*5)%11===0))?N0:'#7d1c12'):A.ramp([EA[2],EA[4],N3,LAVA],A.cl((k-14)/40),x+90,k));}
      c.beginPath();for(let x=0;x<180;x++){const d=x-SX,e=Math.abs(d)<=RX?RY*Math.sqrt(1-d*d/(RX*RX)):-1;if(e>=0){const b=Math.round(hy+e);c.rect(x,-45,1,Math.max(0,b+45));}c.rect(x,Math.round(ZT-S),1,500);}c.clip();}
    if(free){c.save();c.translate(SX,Math.round(Y));c.rotate(tilt);c.drawImage(slab(A),-80,-26);c.restore();}
    const ty=Math.round(Y+tilt*22)-4;cv(table(A),SX+22-50,ty-66);cup(c,A,SX+16,ty-49,t,free?(t<1.86?1:0):rat);
    c.restore();}
  if(!free&&sag>.75){for(let x=-RX;x<=RX;x+=1){const e=RY*Math.sqrt(1-x*x/(RX*RX));if(A.hash(x>>2,6)<(sag-.75)*4){R(c,SX+x,SY+DZ-e,1,1,K0);R(c,SX+x,SY+DZ+e,1,2,K0);}}}
  // the sides of the shaft, nearest us
  if(S>60&&ZL-S>40){const y=S<267?ZT+80-S*1.3:ZT-S-(S-267)*.3;for(const k of[0,1])cv(side(A,k),k?146:0,y);}
}});
}
