// ---------- the new pins' own moments (24 December, for Josh's animation round): one effect each, made from what the pin is. Drawing only ----------
// NPFX.earn: a gold outline on every pin that earned a bonus (a try; ?earn=on). NPFX.copy: Doubles' quieter effect in place of the dice
var NPFX={earn:/[?&]earn=on/.test(location.search),copy:true};
Object.assign(FXART,{
  pickaxe:[['...sssssss...','.sSSSSSSSSSs.','sSSs.bbb.sSSs','Ss...bBb...sS','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bbb.....'],{s:'#aab6c2',S:'#eef4fa',b:'#7a4322',B:'#c98a4e'}],
  lockopen:[['..kkkk...','.k....k..','.k....k..','.k.......','.k.......','yyyyyyyy.','yYYYYYyo.','yYYkkYyo.','yYYkkYyo.','yYYYYYyo.','oooooooo.'],{k:'#c8d2e0',y:'#f8cc4c',Y:'#ffe07a',o:'#a86c10'}],
  lockshut:[['.........','.........','..kkkk...','.k....k..','.k....k..','yyyyyyyy.','yYYYYYyo.','yYYkkYyo.','yYYkkYyo.','yYYYYYyo.','oooooooo.'],{k:'#c8d2e0',y:'#f8cc4c',Y:'#ffe07a',o:'#a86c10'}],
  dozer:[['....ooooo....','....owwwo....','....owwwo....','..OOOOOOOOO..','..ooooooooo..','tt.ooooooo.tt','Tt.ooooooo.Tt','tT.ddddddd.tT','Tt.........Tt'],{o:'#ee6c14',O:'#ffb870',w:'#a8dcf0',d:'#b84a0a',t:'#1e1c24',T:'#5a5668'}],
  cardback:[['wwwwwww','wrRrRrw','wRrRrRw','wrRrRrw','wRrRrRw','wrRrRrw','wRrRrRw','wrRrRrw','wwwwwww'],{w:'#ffffff',r:'#c8202a',R:'#f07078'}]});
for(const k of ['signal','pick','lock','snowroll','thread','deal','golf','dozer','copy','earn'])PFXMID.add(k);
FXGROW.push('golf');
const fxWas=p=>{const f=(g.fx||[]).find(f=>f.k==='pick'&&f.p===p);return f&&!still&&f.t<f.dur*.6?f.was:null;};   // Prospect keeps its old look until the pickaxe has cracked it open
function npMoments(fell,left,st,r,now){const home=q=>({...fxHome(q.p),pin:fxLook(q.p)});
  for(const q of r.paid||[]){const k=q.rk;
    if(k==='red')q.pins.forEach((p,i)=>fxAdd('signal',{...fxHome(p),from:fxHome(q.p),pin:fxLook(p),n:NP.redX[lvOf(q.p.item,'red')],t:-i*.1,dur:1}));   // Red: the lamp's beam finds the pin's spot, and its number is multiplied there
    else if(k==='regular')fxAdd('snowroll',{...fxHome(q.p),n:q.n,dur:1});   // Snowball: a snowball rolls away from where it fell, bigger each time
    else if(k==='house')q.pins.slice(0,6).forEach((p,i)=>fxAdd('deal',{...fxHome(p),from:fxHome(q.p),n:NP.house[lvOf(q.p.item,'house')],t:-i*.09,dur:1.15}));   // House minimum: it deals a card to each pin it raises, and the card turns over on the new score
    else if(k==='doubles'&&NPFX.copy){const S=fell.concat(left).find(p=>p!==q.p&&isT(p.item,q.of));if(S)fxAdd('copy',{...fxHome(q.p),from:fxHome(S),pin:fxLook(S),dur:.95});}   // Doubles: a faint copy of the pin it doubles slides over to it
    if(NPFX.earn&&q.p&&(q.k==='crowd'||q.k==='crown'||q.k==='rent')){const down=fell.includes(q.p),e={pin:fxLook(q.p),down,dur:1.1};if(down)Object.assign(e,fxHome(q.p));else e.p=now(q.p);if(!g.fx.some(f=>f.k==='earn'&&f.src===q.p))fxAdd('earn',Object.assign(e,{src:q.p}));}}
  // on one ball they take turns, half a second apart, and a crowded deal is two cards
  {const T=['signal','deal','snowroll','copy'].filter(k=>g.fx.some(f=>f.k===k&&f.t<=0));if(T.length>1){let n=0;g.fx=g.fx.filter(f=>f.k!=='deal'||f.t>0||n++<2);for(const f of g.fx)if(f.t<=0&&T.includes(f.k))f.t-=.5*T.indexOf(f.k);}}
  if(!st)return;
  if(st.pushed&&st.pushed.size){const rows=new Map();for(const p of st.pushed){const q=now(p);if(q!==p){if(!rows.has(q.k))rows.set(q.k,[]);rows.get(q.k).push(q);}}for(const P of rows.values())fxAdd('dozer',{p:P[0],pins:P,dur:1});}   // Bulldozer: one drives in behind the pins and shoves them down the lane
  for(const C of st.kept)if(C.caddied&&C.caddied.item){const B=C.caddied;fxAdd('cadrun',{p:C,pose:1,dur:.38});fxAdd('golf',{p:B,sd:C.c>B.c?-1:1,t:-.34,dur:1.15});}}   // Caddie: it trots over and plants the flag beside your best pin
Object.assign(PFXUND,{
  earn(o,cm,f,u,A){const im=fxImg(o,f.pin),v=u<.12?u/.12:u>.7?(1-u)/.3:1,gold=fxTone(im,u<.2?'#fff6cc':'#ffd040'),x=A.X-(im.width>>1),y=A.Y-(im.height-(A.lane?1:6));c.imageSmoothingEnabled=false;c.globalAlpha=v;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1]])c.drawImage(gold,x+dx,y+dy);if(f.down){c.globalAlpha=v*.85;c.drawImage(im,x,y);}c.globalAlpha=1;},
  dozer(o,cm,f,u,A){const Q=f.pins.map(p=>cm.proj(p.x,p.y)),x0=Math.round(Math.min(...Q.map(q=>q.X)))-7,x1=Math.round(Math.max(...Q.map(q=>q.X)))+7,mx=Math.round((x0+x1)/2),t=f.t,back=ease(clamp((t-.55)/.45,0,1)),Y=Math.round(Q[0].Y)-3-Math.round((1-ease(clamp(t/.1,0,1)))*8)-Math.round(back*16),fade=t>.75?Math.max(0,(1-t)/.25):1;
    c.globalAlpha=.4*fade;for(const sd of [-6,5])for(let i=0;i<24;i+=2)px(c,mx+sd,Y-14-i,2,1,'#2a1a10');c.globalAlpha=fade;   // the tracks it leaves
    fxPut('dozer',mx,Y-10-(Math.floor(t*24)%2&&back<1?1:0));
    px(c,x0-1,Y-8,x1-x0+3,10,FXE);px(c,x0,Y-7,x1-x0+1,8,'#b4c0cc');px(c,x0,Y-7,x1-x0+1,1,'#ffffff');px(c,x0,Y-1,x1-x0+1,2,'#6a7682');px(c,x0,Y-7,1,8,'#ffffff');px(c,x1,Y-7,1,8,'#7c8894');
    if(t<.5)for(const sd of [-1,1]){const v=(t*3)%1;c.globalAlpha=.8*(1-v);fxPuff((sd<0?x0:x1)+sd*Math.round(2+7*v),Y+2-Math.round(3*v),2,['#efe0c4','#bfa884']);}c.globalAlpha=1;}});
Object.assign(PFXDRAW,{cadrun(){},earn(){},dozer(){},
  signal(o,cm,f,u,A){const a=cm.proj(f.from.x,f.from.y),ax=Math.round(a.X),ay=Math.round(a.Y)-(A.lane?7:3),v=ease(Math.min(1,u/.26)),fade=u>.8?(1-u)/.2:1,ty=A.Y-7;
    c.globalAlpha=.9*fade;fxDisc(ax,ay,u<.12?4:3,'#ff5a3a');fxDisc(ax,ay,1,'#fff0c8');
    if(u<.6){const n=Math.max(4,Math.round(Math.hypot(A.X-ax,ty-ay)/2));c.globalAlpha=u>.4?(.6-u)/.2:.9;for(let i=2;i<=n*v;i++){const w=i/n,x=Math.round(ax+(A.X-ax)*w),y=Math.round(ay+(ty-ay)*w),h=1+Math.round(w*2);px(c,x-(h>>1),y-(h>>1),h,h,(i+Math.floor(f.t*30))%4<2?'#ff8a6a':'#ff3a2c');}}
    if(u>.22){const w=(u-.22)/.78;c.globalAlpha=.75*fade;fxGhost(o,f.pin,A.X,A.Y,w<.12?'#ffffff':'#ff3a2c',0,A.lane);
      for(let i=0;i<2;i++){const z=clamp(w*1.7-i*.25,0,1);if(z>0&&z<1){c.globalAlpha=1-z;ring2(A.X,A.Y-7,5+Math.round(13*ease(z)),4+Math.round(10*ease(z)),'#ff5a44');}}
      c.globalAlpha=fade;tipTxt('x'+f.n,A.X,A.ty-7-Math.round(4*ease(Math.min(1,w*2))),'#ffb0a0','#7c1016',2);}c.globalAlpha=1;},
  snowroll(o,cm,f,u,A){const v=ease(Math.min(1,u/.72)),R=2+Math.round(Math.min(20,f.n)*.3+1.5),sd=f.x<180?1:-1,at=w=>cm.proj(f.x+sd*26*w,f.y+74*w),q=at(v),r=Math.max(2,Math.round(2+(R-2)*Math.min(1,v*1.3))),X=Math.round(q.X),Y=Math.round(q.Y);
    c.globalAlpha=u>.7?Math.max(0,(1-u)/.3)*.75:.75;for(let i=0;i<=20*v;i++){const e=at(i/20),w=Math.max(1,Math.round((2+(R-2)*i/20)*.8));px(c,Math.round(e.X)-w,Math.round(e.Y),2*w+1,1,i%3?'#f4faff':'#cfe0f2');}
    if(u<.74){c.globalAlpha=1;px(c,X-r,Y,2*r+1,2,'rgba(30,16,8,.45)');fxDisc(X,Y-r,r+1,'#4a5c80');fxDisc(X,Y-r,r,'#c4d8ee');fxDisc(X-(r>3?1:0),Y-r-(r>2?1:0),Math.max(1,r-1),'#ffffff');const a=f.t*13*sd;for(let i=0;i<3;i++){const b=a+i*2.1;px(c,Math.round(X+Math.cos(b)*r*.55),Math.round(Y-r+Math.sin(b)*r*.55),r>4?2:1,1,'#8aa8d0');}}
    else{const w=(u-.74)/.26,n=6+Math.min(6,f.n);for(let i=0;i<n;i++){const an=-2.9+i/(n-1)*2.7,d=(6+R*2.2)*w;c.globalAlpha=1-w;fxPuff(Math.round(X+Math.cos(an)*d),Math.round(Y-2+Math.sin(an)*d*.8+7*w*w),i%2?2:1,['#ffffff','#b4cce8']);}}c.globalAlpha=1;},
  thread(o,cm,f,u,A){const t=f.t,a=cm.proj(f.from.x,f.from.y),ax=a.X,ay=a.Y-3,q=cm.proj(f.p.x,f.p.y),bx=q.X,by=q.Y-(f.p.down?4:A.lane?11:7),on=ease(clamp(t/.16,0,1)),off=ease(clamp((t-.62)/.2,0,1));if(off>=1)return;
    const ex=ax+(bx-ax)*on*(1-off),ey=ay+(by-ay)*on*(1-off),n=Math.max(2,Math.ceil(Math.hypot(ex-ax,ey-ay))),sag=t<.18?7*(1-on)+3*on:t<.24?1:0;for(let pass=0;pass<2;pass++)for(let i=0;i<=n;i++){const w=i/n,x=Math.round(ax+(ex-ax)*w),y=Math.round(ay+(ey-ay)*w+Math.sin(w*3.14)*sag);if(pass)px(c,x,y,1,1,(i>>1)%2?'#e6c4ff':'#b05cf8');else px(c,x-1,y-1,3,3,FXE);}
    if(t>.14&&t<.62){px(c,Math.round(bx)-3,Math.round(by)-1,7,3,FXE);px(c,Math.round(bx)-2,Math.round(by),5,1,'#dcb0ff');}   // the loop round its neck
    if(t>.17&&t<.34)for(let i=0;i<6;i++){const an=i*1.047,d=6+(t-.17)*50;px(c,Math.round(bx+Math.cos(an)*d),Math.round(by+Math.sin(an)*d*.7),2,1,'#f0dcff');}},
  deal(o,cm,f,u,A){const a=cm.proj(f.from.x,f.from.y),v=ease(Math.min(1,u/.34)),X=Math.round(a.X+(A.X-a.X)*v),Y=Math.round(a.Y-12+(A.Y-5-a.Y+12)*v-Math.sin(Math.PI*v)*12);c.globalAlpha=u>.82?(1-u)/.18:1;
    if(u<.34){fxPut('cardback',X,Y,v*6.283);}else{const w=clamp((u-.34)/.16,0,1),sx=Math.abs(1-2*w);if(w<.5)fxPut('cardback',X,Y,0,[Math.max(.15,sx),1]);else{const W=Math.max(1,Math.round(4*sx));px(c,X-W-1,Y-6,2*W+3,13,FXE);px(c,X-W,Y-5,2*W+1,11,'#ffffff');px(c,X-W,Y+5,2*W+1,1,'#d8d4cc');if(W>3)txt(c,String(f.n),X-1,Y-2,'#d0202a');}}c.globalAlpha=1;},
  golf(o,cm,f,u,A){const up=ease(Math.min(1,u/.14)),X=A.X+f.sd*8,H=Math.round((A.lane?25:19)*up),Y=A.Y+1;c.globalAlpha=u>.82?(1-u)/.18:1;px(c,X-1,Y-H-1,3,H+2,FXE);px(c,X,Y-H,1,H+1,'#fff6e0');
    if(H>9){const w0=Math.floor(f.t*9);for(let i=0;i<9;i++){const h=Math.max(1,6-Math.floor(i*.6)),dy=(i+w0)%6<3?0:1,x=X+f.sd*(i+1);px(c,x,Y-H-1+dy,1,h+2,FXE);px(c,x,Y-H+dy,1,h,i<2?'#ff8a6a':'#e8342a');}}
    if(u>.1&&u<.3)for(const sd of [-1,1]){const w=(u-.1)/.2;px(c,X+sd*Math.round(2+5*w),Y-Math.round(4*Math.sin(w*3.14)),2,1,'#7ad06a');}c.globalAlpha=1;},
  lock(o,cm,f,u,A){const t=f.t,drop=ease(clamp(t/.22,0,1)),shut=t>.36&&t<1.5,X=A.X+1,Y=A.Y-(A.lane?6:2)-Math.round((1-drop)*16)+(t>1.62?Math.round(60*(t-1.62)**2*6):0);c.globalAlpha=t<.1?t/.1:t>1.72?Math.max(0,(f.dur-t)/(f.dur-1.72)):1;fxPut(shut?'lockshut':'lockopen',X,Y+(shut&&t<.42?1:0));
    if(t>.36&&t<.62){const w=(t-.36)/.26;c.globalAlpha=1-w;for(let i=0;i<8;i++){const an=i*.785,d=8+8*w;px(c,Math.round(X+Math.cos(an)*d),Math.round(Y+1+Math.sin(an)*d*.9),2,2,'#ffe07a');}}c.globalAlpha=1;},
  pick(o,cm,f,u,A){const hit=[.24,.42,.6],X=A.X,Y=A.Y;if(u<.66){let n=0,near=9;for(const h of hit){if(u>=h)n++;near=Math.min(near,Math.abs(u-h-.015));}const down=near<.035;c.globalAlpha=Math.min(1,u/.06);if(down)fxPut('pickaxe',X+11,Y-10,-1.5708);else fxPut('pickaxe',X+12,Y-(A.lane?22:16)-(near>.07?2:0),0);c.globalAlpha=1;
      if(n&&n<3){px(c,X-1,Y-11,1,3,'#ffd84c');px(c,X,Y-9,1,3,'#fff2b0');if(n>1){px(c,X-2,Y-7,1,3,'#ffd84c');px(c,X+1,Y-6,2,1,'#ffd84c');}}}   // gold shows through the cracks
    hit.forEach((h,j)=>{const w=(u-h)/(j>1?.34:.16);if(w<=0||w>=1)return;const n=j>1?14:5;for(let i=0;i<n;i++){const a=fxHash(i+j*9),b=fxHash(i+j*9,78.2),x=X+(a-.5)*(j>1?52:26)*w+(a-.5)*6,y=Y-8-(8+16*b)*w*1.6+36*w*w;if(y>Y+3)continue;pxe(Math.round(x),Math.round(y),j>1&&i%2?2:1+(i%3>0),i%3>1?1:2,j>1&&i%3===0?'#ffd84c':['#566476','#8492a2'][i%2]);}});
    if(u>.6){const w=(u-.6)/.4;c.globalAlpha=1-w;if(w<.18)fxGhost(o,fxLook(f.p),X,Y,'#ffffff',0,A.lane);for(let i=0;i<10;i++){const an=i*.628+.3,d0=11+4*w,d1=d0+9*(1-w);for(let d=d0;d<d1;d++)px(c,Math.round(X+Math.cos(an)*d),Math.round(Y-8+Math.sin(an)*d),1,1,i%2?'#ffd040':'#fff2b0');}c.globalAlpha=1;}},
  copy(o,cm,f,u,A){const a=cm.proj(f.from.x,f.from.y),ax=Math.round(a.X),ay=Math.round(a.Y),v=ease(clamp((u-.12)/.4,0,1)),fade=u>.75?(1-u)/.25:1,X=Math.round(ax+(A.X-ax)*v),Y=Math.round(ay+(A.Y-ay)*v);c.globalAlpha=.4*fade;fxGhost(o,f.pin,ax,ay,null,0,A.lane);
    if(u>.12&&u<.52)for(let j=2;j>0;j--){const w=Math.max(0,v-j*.1);c.globalAlpha=.16*fade;fxGhost(o,f.pin,Math.round(ax+(A.X-ax)*w),Math.round(ay+(A.Y-ay)*w),null,0,A.lane);}
    if(u>.12){c.globalAlpha=.85*fade;fxGhost(o,f.pin,X,Y,u>.52&&u<.58?'#ffffff':null,0,A.lane);}c.globalAlpha=1;}});
