// ---------- the seven new pieces' own moments (27 December, Josh's picks): one effect each, made from what the piece is. Drawing only ----------
Object.assign(FXART,{
  sailor:[['..www..','.wwwww.','wwwwwww','nnnnnnn'],{w:'#ffffff',n:'#2c4a9c'}],
  bat:[['........wwwwwwwwww.','.......WWWWWWWWWWWW','kkbbbbbWWWWWWWWWWWW','kkbbbbboooooooooooo','........oooooooooo.'],{k:'#2a1a10',b:'#c08a50',w:'#ffe2b0',W:'#eab878',o:'#a8703a'}],
  birdup:[['.....BB......','.....BBB.....','......BBB.bb.','BB..BBBBBBbkb','.BBBBBBBoooyy','...wwooooo...','....www......'],{B:'#8a5e3e',b:'#5a3a26',k:'#14100e',o:'#ff6a0c',y:'#ffd040',w:'#ffffff'}],
  birddown:[['.............','..........bb.','BB..BBBBBBbkb','.BBBBBBBoooyy','...BBBoooo...','...BBB.......','....BB.......'],{B:'#8a5e3e',b:'#5a3a26',k:'#14100e',o:'#ff6a0c',y:'#ffd040',w:'#ffffff'}],
  birdstand:[['.....bbb.','....bbkb.','....boooyy','...Booo..','..BBooo..','.BBBwww..','BB..ww...','....y.y..'].map(r=>r.padEnd(10,'.')),{B:'#8a5e3e',b:'#5a3a26',k:'#14100e',o:'#ff6a0c',y:'#ffd040',w:'#ffffff'}]});
for(const k of ['helm','sailor','homer','fence','sprig','worm','pennon','train'])PFXMID.add(k);
FXSHOW.push('train');FXGROW.push('fence','sprig','helm','sailor');
function nbMoments(left,st,r){g.fx=g.fx||[];const now=p=>st&&st.kept.find(q=>q.item===p.item)||p,grew=p=>{const q=now(p);return q!==p&&q.v>p.v?q:null;};
  for(const q of r.paid||[])if(q.rk==='lastcall'){const w=g.fx.filter(f=>f.t<=0&&['signal','snowroll','deal','copy','homer'].includes(f.k)).reduce((a,f)=>Math.max(a,.6-f.t),0);g.fx=g.fx.filter(f=>!(f.k==='tick'&&f.t<=0));   // Last call: after the ball's other bonuses, the night train crosses the lane and lights every pin still standing
      fxAdd('train',{x:180,y:(rowY(1)+rowY(2))/2,pins:q.pins.slice(),n:NB.last[lvOf(q.p.item,'lastcall')]||3,t:-w,dur:2});}
  if(!st)return;
  const row=new Set();for(const F of left)if(isT(F.item,'picket')){const l=lvOf(F.item,'picket'),R=left.filter(q=>q.k===F.k);if(R.length-1<NB.picket[l])continue;   // Picket fence: a fence goes up behind the whole row
    for(const k of l>2?[F.k,F.k-1]:[F.k]){const P=left.filter(q=>q.k===k).map(grew).filter(Boolean);if(!P.length||row.has(k))continue;row.add(k);fxAdd('fence',{p:now(F),pins:P,t:-.1,dur:1.5});P.forEach((p,i)=>fxAdd('sprig',{p,t:-.4-i*.05,dur:1,tint:1,col:'#a8f07a'}));}}
  {const C=left.filter(p=>isT(p.item,'captain')).sort((a,b)=>lvOf(b.item,'captain')-lvOf(a.item,'captain'))[0],P=C?left.filter(p=>nbPlain(p.item)).map(grew).filter(Boolean).sort((a,b)=>Math.hypot(a.x-C.x,a.y-C.y)-Math.hypot(b.x-C.x,b.y-C.y)):[];   // Captain: the wheel turns, and a sailor's cap lands on each plain pin
    if(P.length){fxAdd('helm',{p:now(C),dur:1.45});P.forEach((p,i)=>fxAdd('sailor',{p,t:-.18-i*.05,dur:1.1,tint:1,col:'#a8c4ff'}));}}}
// Early bird and Banner arrive once a game, in the opening rack, never when they come back (Josh, 27 December: "only happen on the first time it shows up like the first pin set", "like lockout should only show up at the beginning")
function nbOpen(){let n=0;for(const p of g.pins){const it=p.item;if(!it||p.v<2)continue;
  if(isT(it,'early')&&it.eb)fxAdd('worm',{p,open:1,sd:p.x<180?1:-1,t:-.5-.5*n++,dur:1.6});   // Early bird: the robin gets its worm, and is the pin
  if(isT(it,'banner')&&nbBoss())fxAdd('pennon',{p,open:1,n:Math.min(5,nbBoss()),t:-.5-.5*n++,dur:1.7});}}   // Banner: it unrolls behind the pin, a star for each boss beaten
const nbCovered=()=>!!fx||!$('intro').hidden||!$('shop').hidden||!!$('arrive'),nbWait=()=>(g.fx||[]).reduce((a,f)=>f.k==='train'?Math.max(a,f.dur-f.t+.2):a,0);
// the train: its nose is at X=-14 when it starts and it is well off the lane at the end
const TRV=165,fxTrainX=t=>-14+TRV*t,fxTrainAt=p=>Math.max(0,(p.x/2+14)/TRV);
Object.assign(PFXUND,{
  helm(o,cm,f,u,A){const X=A.X,Y=A.Y-(A.lane?9:6),R=A.lane?12:9,on=ease(clamp(u/.16,0,1)),off=u>.84?(1-u)/.16:1,a0=still?.2:f.t*2.6+(u>.4?.8*Math.sin(f.t*5):0);c.globalAlpha=off;const r=Math.round(R*on);if(r<3)return;
    for(let i=0;i<8;i++){const a=a0+i*.7854;for(const [w,cl] of [[1,FXE],[0,i%2?'#c88a4c':'#e0aa68']])for(let d=2;d<=r+4;d++){const x=Math.round(X+Math.cos(a)*d),y=Math.round(Y+Math.sin(a)*d);px(c,x-w,y-w,1+2*w,1+2*w,d>r+1?(w?FXE:'#ffd866'):cl);}}
    for(const [q,cl] of [[r+1,FXE],[r,'#e0aa68'],[r-1,'#a8703a'],[r-2,FXE]])for(let i=0;i<72;i++){const a=i*.08727;px(c,Math.round(X+Math.cos(a)*q),Math.round(Y+Math.sin(a)*q),1,1,cl);}c.globalAlpha=1;},
  fence(o,cm,f,u,A){const Q=f.pins.map(p=>cm.proj(p.x,p.y)),x0=Math.round(Math.min(...Q.map(q=>q.X)))-9,x1=Math.round(Math.max(...Q.map(q=>q.X)))+9,Y=Math.round(Q[0].Y),H=A.lane?13:9,mid=A.X,n=Math.floor((x1-x0)/7),off=u>.82?(1-u)/.18:1;c.globalAlpha=Math.min(1,off*1.5);let lo=1e9,hi=-1e9;
    const P=[];for(let i=0;i<=n;i++){const x=x0+i*7,v=clamp(((still?1:f.t)-Math.abs(x-mid)*.0045)/.16,0,1),h=Math.round(H*(v<1?1.2*ease(v):1)*Math.min(1,off*1.4));if(h<2)continue;P.push([x,h]);lo=Math.min(lo,x);hi=Math.max(hi,x);}
    if(!P.length)return;for(const ry of [Math.round(H*.66),Math.round(H*.28)])if(P[P.length>>1][1]>ry){px(c,lo-1,Y-ry-1,hi-lo+5,4,FXE);px(c,lo,Y-ry,hi-lo+3,2,'#ccd4e0');}
    for(const [x,h] of P){px(c,x-1,Y-h+1,5,h+1,FXE);px(c,x,Y-h-1,3,2,FXE);px(c,x,Y-h+1,3,h,'#ffffff');px(c,x+1,Y-h,1,1,'#ffffff');px(c,x+2,Y-h+1,1,h,'#c4ccd8');}c.globalAlpha=1;},
  train(o,cm,f,u,A){const T=still?.95:f.t;const nose=Math.round(fxTrainX(T)),Y=Math.round(cm.proj(180,f.y).Y)+2,bob=Math.floor(T*16)%2;c.globalAlpha=1;const G1='#1e4a2a',G2='#2f6a3c',G3='#4c9a58',GD='#f8c83c';
    {const a=cm.proj(G.L,f.y),b=cm.proj(G.R,f.y),z=u<.08?u/.08:u>.85?(1-u)/.15:1,x0=Math.round(a.X),x1=Math.round(b.X);c.globalAlpha=.8*z;for(let x=x0;x<x1;x+=5)px(c,x,Y,3,3,'#4a2c18');px(c,x0,Y,x1-x0,1,'#c8ccd4');px(c,x0,Y+2,x1-x0,1,'#8a8e98');c.globalAlpha=1;}   // the track
    for(let i=0;i<44;i++){c.globalAlpha=.42*(1-i/44);const h=2+Math.round(i*.32);px(c,nose+i,Y-10-(h>>1),1,h,'#fff2b0');}c.globalAlpha=1;   // its lamp ahead
    for(let i=0;i<7;i++){const v=((T*2.2+i/7)%1),x=nose-9-Math.round(v*34);c.globalAlpha=.75*(1-v);fxPuff(x,Y-21-Math.round(v*9),2+Math.round(3*v),['#f0ece4','#b8b0a8']);}c.globalAlpha=1;
    const box=(x,y,w,h,cl)=>{px(c,x-1,y-1,w+2,h+2,FXE);px(c,x,y,w,h,cl);},wheel=(x,r)=>{fxDisc(x,Y-r,r,FXE);fxDisc(x,Y-r,r-1,'#c03a2c');const a=T*14;px(c,x+Math.round(Math.cos(a)*(r-1)),Y-r+Math.round(Math.sin(a)*(r-1)),1,1,'#ffd866');};
    for(const k of [1,0]){const x=nose-66-k*33,y=Y-17+bob;box(x,y,30,13,G2);px(c,x,y,30,2,G3);px(c,x,y+10,30,1,GD);px(c,x,y+11,30,2,G1);box(x-1,y-3,32,2,'#3a2a24');for(let i=0;i<4;i++){px(c,x+2+i*7,y+3,5,5,FXE);px(c,x+2+i*7,y+3,4,5,'#ffe9a0');px(c,x+2+i*7,y+3,4,1,'#fffbe0');}for(const q of [5,12,19,26])wheel(x+q,3);px(c,x+30,Y-7,4,2,FXE);}   // two lit carriages
    const y=Y-19+bob;box(nose-32,y,11,15,G2);px(c,nose-32,y,11,2,G3);box(nose-34,y-3,15,2,'#3a2a24');px(c,nose-30,y+3,7,5,FXE);px(c,nose-30,y+3,6,5,'#ffe9a0');   // the cab
    box(nose-20,y+5,18,9,G2);px(c,nose-20,y+5,18,2,G3);px(c,nose-20,y+12,18,2,G1);px(c,nose-15,y+5,1,9,GD);px(c,nose-8,y+5,1,9,GD);   // the boiler
    box(nose-10,y-2,4,6,'#3a2a24');box(nose-11,y-4,6,2,GD);box(nose-17,y+2,3,2,GD);box(nose-2,y+6,3,7,'#3a2a24');fxDisc(nose+1,y+8,2,'#fffbe0');
    px(c,nose-32,Y-5,33,2,FXE);wheel(nose-27,4);wheel(nose-18,4);wheel(nose-9,3);wheel(nose-3,3);for(let i=0;i<4;i++)px(c,nose+1+i,Y-4+i,1,4-i,GD);}});
Object.assign(PFXUND,{pennon(){}});
Object.assign(PFXDRAW,{helm(){},fence(){},
  pennon(o,cm,f,u,A){const top=A.Y-(A.lane?38:27),W=11,H=A.lane?36:25,in0=ease(clamp(u/.12,0,1)),v=ease(clamp((u-.1)/.24,0,1))*(u>.86?Math.max(0,(1-u)/.14):1),h=Math.round(H*v),X=A.X;c.globalAlpha=u>.92?(1-u)/.08:1;
    const w=Math.round((W+2)*in0);
    if(h>1){px(c,X-W-1,top+2,2*W+3,h+1,FXE);for(let y=0;y<h;y++){const sw=u<.8?Math.round(Math.sin(f.t*7-y*.22)*(y/H)*1.2):0,cut=v>.98&&y>H-7?y-(H-7):0;   // the swallowtail
        for(const sd of [-1,1]){const a=sd<0?X-W:X+cut,b=sd<0?X-cut:X+W;px(c,a+sw,top+2+y,b-a+1,1,'#c81c28');}px(c,X-W+sw,top+2+y,1,1,'#ffc83a');px(c,X+W+sw,top+2+y,1,1,'#ffc83a');px(c,X-W+1+sw,top+2+y,2,1,'#ee4438');px(c,X+W-3+sw,top+2+y,3,1,'#93101e');}
      px(c,X-W,top+1+h,2*W+1,1,'#ffc83a');}
    px(c,X-w-1,top-1,2*w+3,4,FXE);px(c,X-w,top,2*w+1,2,'#ffc83a');px(c,X-w,top,2*w+1,1,'#fff0a8');
    if(u>.3&&u<.86){const n=f.n;for(let i=0;i<n;i++){const w=clamp((u-.32-i*.06)/.08,0,1);if(w<=0)continue;const g0=n>3?4:6,x=A.X-Math.round((n-1)*g0/2)+i*g0,y=top+6+(n>3&&i%2?3:0),C=w<1?'#ffffff':'#ffd84c';px(c,x,y-2,1,1,C);px(c,x-2,y-1,5,1,C);px(c,x-1,y,3,1,C);px(c,x-1,y+1,1,1,C);px(c,x+1,y+1,1,1,C);}}
    c.globalAlpha=1;fxGhost(o,fxLook(f.p),A.X,A.Y,null,0,A.lane);tipTxt(String(f.p.v),A.X,A.ty,'#ffe07a','#4a2a08');},train(o,cm,f,u,A){const T=still?.95:f.t;for(const p of f.pins){const v=(T-fxTrainAt(p))/.5;if(v<0||v>=1)continue;const q=cm.proj(p.x,p.y),X=Math.round(q.X),Y=Math.round(q.Y);c.globalAlpha=.8*(v<.2?v/.2:(1-v)/.8);fxGhost(o,fxLook(p),X,Y,v<.18?'#ffffff':'#ffd040',0,A.lane);c.globalAlpha=v>.75?(1-v)/.25:1;tipTxt('x'+f.n,X,Y-(A.lane?28:21)-Math.round(5*ease(Math.min(1,v*2))),'#ffe07a','#4a2a08');}c.globalAlpha=1;},
  sprig(o,cm,f,u,A){const h=Math.round(7*ease(Math.min(1,u/.3))),X=A.X,Y=A.Y+1;c.globalAlpha=u>.75?(1-u)/.25:1;for(const sd of [-1,1]){const x=X+sd*6;px(c,x-1,Y-h,3,h+1,FXE);px(c,x,Y-h+1,1,h,'#3c9a3a');if(h>3){const l=h>5?3:2;px(c,sd<0?x-l-1:x,Y-h-1,l+2,4,FXE);px(c,sd<0?x-l:x+1,Y-h,l,2,'#8ae05a');px(c,x,Y-h-1,1,1,'#c8ff9a');}}c.globalAlpha=1;},
  sailor(o,cm,f,u,A){const top=A.Y-(A.lane?17:12),v=clamp(u/.26,0,1),y=top+2-Math.round(18*(1-v*v))+(u>.26&&u<.34?1:0);c.globalAlpha=u<.06?u/.06:u>.85?(1-u)/.15:1;fxPut('sailor',A.X,y,(1-v)*.5*(A.X%2?1:-1));if(u>.26&&u<.5){const w=(u-.26)/.24;c.globalAlpha=1-w;for(const sd of [-1,1]){px(c,A.X+sd*Math.round(7+5*w),y,2,1,'#ffffff');px(c,A.X+sd*Math.round(6+4*w),y-Math.round(3+2*w),1,1,'#ffffff');}}c.globalAlpha=1;},
  homer(o,cm,f,u,A){const sd=A.X>96?-1:1,hit=.34,L=A.lane?1:.75,hx=A.X+sd*4,hy=A.Y-8*L,a=u<.18?-2.2-.35*ease(u/.18):u<hit+.08?-2.55+3.2*ease((u-.18)/(hit-.1)):.65,bx=hx+sd*Math.cos(a)*10,by=hy+Math.sin(a)*10,cx=A.X+sd*18,cy=A.Y-8*L;
    if(u<hit){const v=u/hit,y=Math.round(cy-26*4*v*(1-v)*.5-2);if(u>.05){fxDisc(cx,y,3,FXE);fxDisc(cx,y,2,'#ffffff');px(c,cx-1,y-1,1,1,'#e02a2a');px(c,cx+1,y+1,1,1,'#e02a2a');}}   // the ball it tosses up
    c.globalAlpha=(u<.06?u/.06:1)*(u>.66?Math.max(0,(.8-u)/.14):1);
    if(u>.2&&u<hit+.06)for(let i=1;i<5;i++){const b=a-i*.24;px(c,Math.round(hx+sd*Math.cos(b)*18),Math.round(hy+Math.sin(b)*18),2,2,i<3?'#fff0d0':'#d8b488');}
    c.save();c.translate(Math.round(bx),Math.round(by));c.scale(sd,1);c.rotate(a);c.translate(-Math.round(bx),-Math.round(by));fxPut('bat',bx,by);c.restore();c.globalAlpha=1;
    if(u>hit){const w=(u-hit)/(1-hit);if(w<.28){const z=w/.28;c.globalAlpha=1-z;for(let i=0;i<8;i++){const an=i*.7854+.3;plotLine(c,Math.round(cx+Math.cos(an)*(3+6*z)),Math.round(cy+Math.sin(an)*(3+6*z)),Math.round(cx+Math.cos(an)*(6+10*z)),Math.round(cy+Math.sin(an)*(6+10*z)),i%2?'#ffffff':'#ffd040');}c.globalAlpha=1;}
      for(let j=5;j>=0;j--){const q=Math.max(0,w*1.15-j*.035),x=Math.round(cx+sd*78*q),y=Math.round(cy-104*q+34*q*q);if(j){c.globalAlpha=.6-j*.1;px(c,x-1,y-1,2,2,'#ffffff');}else{c.globalAlpha=1;fxDisc(x,y,3,FXE);fxDisc(x,y,2,'#ffffff');const r=Math.floor(f.t*20)%2;px(c,x-(r?1:0),y-1,1,1,'#e02a2a');px(c,x+(r?1:0),y+1,1,1,'#e02a2a');}}}c.globalAlpha=1;},
  worm(o,cm,f,u,A){const sd=f.sd,gx=A.X+sd*11,gy=A.Y-4,F=[-sd,1];
    if(u<.28){const v=ease(u/.28),x=gx+sd*46*(1-v),y=gy-3-44*(1-v)*(1-v)-Math.sin(v*3.14)*6;c.globalAlpha=Math.min(1,u/.05);fxPut(Math.floor(f.t*14)%2?'birdup':'birddown',x,y,0,F);c.globalAlpha=1;}   // in it comes
    else if(u<.6){const v=(u-.28)/.32,tug=Math.abs(Math.sin(v*9.42))*3*v,len=Math.round(3+7*v+tug),bx=gx+sd*Math.round(tug*.6),wy=gy-1;px(c,A.X-3,A.Y+1,7,2,'#3a2010');px(c,A.X-2,A.Y,5,1,'#6a4024');   // a tug at the worm, and another
      for(let i=0;i<=len;i++){const w=i/len,x=Math.round(A.X+(bx-sd*5-A.X)*w),y=Math.round(A.Y+(wy-A.Y)*w-Math.sin(w*3.14)*(3-tug*.7));px(c,x-1,y-1,3,3,FXE);}for(let i=0;i<=len;i++){const w=i/len,x=Math.round(A.X+(bx-sd*5-A.X)*w),y=Math.round(A.Y+(wy-A.Y)*w-Math.sin(w*3.14)*(3-tug*.7));px(c,x,y,1,1,i%3?'#ff9aa8':'#e06a80');}
      fxPut('birdstand',bx,gy+(tug>1.5?0:1),sd*.09*tug,F);}
    else if(u<.76){const v=(u-.6)/.16,x=gx+(A.X-gx)*v,y=gy-Math.sin(3.14*v)*15-3*v;fxPut(Math.floor(f.t*18)%2?'birdup':'birddown',x,y,0,F);const wx=Math.round(x-sd*7),wy=Math.round(y+2+Math.sin(f.t*30));px(c,wx-1,wy-1,3,7,FXE);for(let i=0;i<5;i++)px(c,wx+(Math.floor(f.t*20+i)%2?0:sd),wy+i,1,1,'#ff9aa8');}   // got it: a hop onto the spot
    else{const w=(u-.76)/.24;if(w<.3){c.globalAlpha=1-w/.3;fxGhost(o,fxLook(f.p),A.X,A.Y,'#ffffff',0,A.lane);}c.globalAlpha=1-w;for(let i=0;i<7;i++){const an=-3.14+i*.5236,d=6+11*ease(w);px(c,Math.round(A.X+Math.cos(an)*d),Math.round(A.Y-8+Math.sin(an)*d+5*w*w),2,i%2?2:1,i%3?'#ff8a34':'#8a5e3e');}c.globalAlpha=1;}}});
