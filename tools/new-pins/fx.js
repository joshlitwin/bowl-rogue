// ---------- the new pins' own moments (24 December, for Josh's animation round): one effect each, made from what the pin is. Drawing only ----------
// NPFX.earn: a gold outline on every pin that earned a bonus. NPFX.copy: Doubles' sliding copy in place of the dice. Both picked on 24 December
var NPFX={earn:true,copy:true,shows:+(/[?&]shows=(\d+)/.exec(location.search)||[0,2])[1],gap:+(/[?&]gap=([\d.]+)/.exec(location.search)||[0,.36])[1]};   // gap: seconds between one bonus and the next, its number with it
//   // shows: how many bonuses animate on one ball, the biggest first; the rest get their outline and number (Josh, 24 December: "I'd rather a bit on the crazy / busy side than a bit on the boring / timing side")
Object.assign(FXART,{
  pickaxe:[['...sssssss...','.sSSSSSSSSSs.','sSSs.bbb.sSSs','Ss...bBb...sS','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bBb.....','.....bbb.....'],{s:'#aab6c2',S:'#eef4fa',b:'#7a4322',B:'#c98a4e'}],
  lockopen:[['..kkkk...','.k....k..','.k....k..','.k.......','.k.......','yyyyyyyy.','yYYYYYyo.','yYYkkYyo.','yYYkkYyo.','yYYYYYyo.','oooooooo.'],{k:'#c8d2e0',y:'#f8cc4c',Y:'#ffe07a',o:'#a86c10'}],
  lockshut:[['.........','.........','..kkkk...','.k....k..','.k....k..','yyyyyyyy.','yYYYYYyo.','yYYkkYyo.','yYYkkYyo.','yYYYYYyo.','oooooooo.'],{k:'#c8d2e0',y:'#f8cc4c',Y:'#ffe07a',o:'#a86c10'}],
  dozer:[['....ooooo....','....owwwo....','....owwwo....','..OOOOOOOOO..','..ooooooooo..','tt.ooooooo.tt','Tt.ooooooo.Tt','tT.ddddddd.tT','Tt.........Tt'],{o:'#ee6c14',O:'#ffb870',w:'#a8dcf0',d:'#b84a0a',t:'#1e1c24',T:'#5a5668'}],
  club:[['..kk','..kk','..kk','..ss','..ss','..ss','..ss','..ss','..ss','..ss','..ss','.Sss','SSSs','SSSs'],{k:'#3cae66',s:'#dce6ee',S:'#ffffff'}],
  cardback:[['wwwwwww','wrRrRrw','wRrRrRw','wrRrRrw','wRrRrRw','wrRrRrw','wRrRrRw','wrRrRrw','wwwwwww'],{w:'#ffffff',r:'#c8202a',R:'#f07078'}]});
for(const k of ['signal','pick','lock','snowroll','thread','deal','club','dozer','copy','earn'])PFXMID.add(k);
const fxWas=p=>{const f=(g.fx||[]).find(f=>f.k==='pick'&&f.p===p);return f&&!still&&f.t<f.dur*.6?f.was:null;};   // Prospect keeps its old look until the pickaxe has cracked it open
// a pin that fell and is back already wears its outline, and has its number, where it stands now: no ghost on its old spot
function npBack(e){const B=e.back;if(!e.down||!B)return;e.down=false;e.p=B;delete e.x;delete e.y;const T=g.tally&&g.tally.fl.find(o=>o.pop&&o.nt&&o.nt.startsWith(e.rk==='doubles'?'Doubles':'Snowball'));if(T)Object.assign(T.pop,fxHome(B));}
function npMoments(fell,left,st,r,now){g.fx=g.fx||[];const home=q=>({...fxHome(q.p),pin:fxLook(q.p)});
  for(const q of r.paid||[]){const k=q.rk;
    if(k==='red')q.pins.forEach((p,i)=>fxAdd('signal',{...fxHome(p),from:fxHome(q.p),pin:fxLook(p),n:NP.redX[lvOf(q.p.item,'red')],t:-i*.1,dur:1}));   // Beacon: its beam finds the pin's spot, and its number is multiplied there
    else if(k==='regular'){const B=st&&st.fresh.find(p=>p.item===q.p.item),to=B?fxHome(B):fxHome(q.p),sd=to.x<180?-1:1;fxAdd('snowroll',{x:to.x+sd*24,y:to.y+8,n:q.n,to,np:B||null,dur:.8});}   // Snowball: a snowball makes a short roll into the spot it comes back on, and the pin is inside (Josh, 24 December: "Don't need to start at the last spot, just a small movement")
    else if(k==='house')q.pins.slice(0,6).forEach((p,i)=>fxAdd('deal',{...fxHome(p),from:fxHome(q.p),n:NP.house[lvOf(q.p.item,'house')],t:-i*.09,dur:1.15}));   // House minimum: it deals a card to each pin it raises, and the card turns over on the new score
    else if(k==='doubles'&&NPFX.copy){const S=fell.concat(left).find(p=>p!==q.p&&isT(p.item,q.of));if(S){const up=left.includes(S);fxAdd('copy',{...fxHome(q.p),from:up?now(S):fxHome(S),up,own:fxLook(q.p),pin:fxLook(S),dur:1.05});}}   // Doubles: it stands there faintly, and a see-through copy of the pin it doubles slides over and goes into it. The copy never stands on the lane like a pin of its own (Josh, 24 December: "the red pin or beacon pin seems to double and I don't understand why")
    if(NPFX.earn&&q.p&&(q.k==='crowd'||q.k==='crown'||q.k==='rent')){const down=fell.includes(q.p),e={pin:fxLook(q.p),down,rk:k,dur:1.1};if(down)Object.assign(e,fxHome(q.p));else e.p=now(q.p);if(!g.fx.some(f=>f.k==='earn'&&f.src===q.p))fxAdd('earn',Object.assign(e,{src:q.p,n:q.n,back:down&&st?st.fresh.find(p=>p.item===q.p.item):null}));}}
  // two or more bonuses on a ball: the biggest two animate, a third of a second apart, and each outline comes up with its number, one after another, and no second small number
  {const RK={red:'signal',regular:'snowroll',house:'deal',doubles:'copy'},Q=(r.paid||[]).filter(q=>RK[q.rk]).sort((a,b)=>(b.n||0)-(a.n||0)),paid=g.fx.filter(f=>f.k==='earn'&&f.t<=0);if(Q.length&&paid.length>1){const show=Q.slice(0,NPFX.shows).map(q=>RK[q.rk]),gap=NPFX.gap,at=k=>-gap*paid.findIndex(e=>RK[e.rk]===k);
      g.fx=g.fx.filter(f=>f.t>0||!Object.values(RK).includes(f.k)||show.includes(f.k));g.fx=g.fx.filter(f=>!((f.k==='crowd'||f.k==='tick')&&f.t<=0));
      for(const f of g.fx)if(f.t<=0&&show.includes(f.k))f.t+=at(f.k);
      paid.forEach((e,i)=>{if(!show.includes(RK[e.rk])||e.rk==='regular')npBack(e);e.t=-gap*i;if(e.rk==='regular'&&show.includes('snowroll'))e.t-=.5;if(i)e.dur=.8;});
      if(gap>.36&&g.tally){let i=0;const T=g.tally;for(const o of T.fl)if(o.pop){const d=(gap-.36)*i++;o.at+=d;o.popAt+=d;}const d=(gap-.36)*Math.max(0,i-1);T.land+=d;T.bar+=d;T.end+=d;}}
    else for(const e of paid)if(e.rk==='regular'&&e.back){npBack(e);e.t=-.5;}}
  if(!st)return;
  if(st.pushed&&st.pushed.size){const rows=new Map();for(const p of st.pushed){const q=now(p);if(q!==p){if(!rows.has(q.k))rows.set(q.k,[]);rows.get(q.k).push(q);}}for(const P of rows.values())fxAdd('dozer',{p:P[0],pins:P,dur:1});}   // Bulldozer: one drives in behind the pins and shoves them down the lane
  for(const C of st.kept)if(C.caddied&&C.caddied.item){fxAdd('cadrun',{p:C,pose:1,dur:.38});fxAdd('club',{p:C.caddied,from:C,sd:C.c>C.caddied.c?1:-1,dur:1.5});}}   // Caddie: it trots over with a golf club and hands it to your best pin, which keeps it a moment (Josh, 24 December: "Can it maybe hand them a club instead?", then "No club swing")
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
  snowroll(o,cm,f,u,A){const v=ease(Math.min(1,u/.7)),R=4+Math.round(Math.min(20,f.n)*.25),to=f.to||{x:f.x+(f.x<180?26:-26),y:f.y+74},sd=to.x<f.x?-1:1,bow=0,at=w=>cm.proj(f.x+(to.x-f.x)*w+bow*Math.sin(w*3.14),f.y+(to.y-f.y)*w),q=at(v),r=Math.round(2+(R-2)*v),X=Math.round(q.X),Y=Math.round(q.Y);
    c.globalAlpha=u>.7?Math.max(0,(1-u)/.3)*.75:.75;for(let i=0;i<=40*v;i++){const e=at(i/40),w=Math.max(1,Math.round((2+(R-2)*i/40)*.6));px(c,Math.round(e.X)-w,Math.round(e.Y),2*w+1,1,i%3?'#f4faff':'#cfe0f2');}
    if(u<.72){c.globalAlpha=1;px(c,X-r,Y,2*r+1,2,'rgba(30,16,8,.45)');fxDisc(X,Y-r,r+1,'#4a5c80');fxDisc(X,Y-r,r,'#c4d8ee');fxDisc(X-(r>3?1:0),Y-r-(r>2?1:0),Math.max(1,r-1),'#ffffff');const a=f.t*13*sd;for(let i=0;i<3;i++){const b=a+i*2.1;px(c,Math.round(X+Math.cos(b)*r*.55),Math.round(Y-r+Math.sin(b)*r*.55),r>4?2:1,1,'#8aa8d0');}}
    else{const w=(u-.72)/.28,n=8+Math.min(6,f.n);for(let i=0;i<n;i++){const an=-3.1+i/(n-1)*3.1,d=(6+R*1.8)*w;c.globalAlpha=1-w;fxPuff(Math.round(X+Math.cos(an)*d),Math.round(Y-4+Math.sin(an)*d*.8+7*w*w),i%2?2:1,['#ffffff','#b4cce8']);}}c.globalAlpha=1;},
  thread(o,cm,f,u,A){const t=f.t,a=cm.proj(f.from.x,f.from.y),ax=a.X,ay=a.Y-3,q=cm.proj(f.p.x,f.p.y),bx=q.X,by=q.Y-(f.p.down?4:A.lane?11:7),on=ease(clamp(t/.16,0,1)),off=ease(clamp((t-.62)/.2,0,1));if(off>=1)return;
    const ex=ax+(bx-ax)*on*(1-off),ey=ay+(by-ay)*on*(1-off),n=Math.max(2,Math.ceil(Math.hypot(ex-ax,ey-ay))),sag=t<.18?7*(1-on)+3*on:t<.24?1:0;for(let pass=0;pass<2;pass++)for(let i=0;i<=n;i++){const w=i/n,x=Math.round(ax+(ex-ax)*w),y=Math.round(ay+(ey-ay)*w+Math.sin(w*3.14)*sag);if(pass)px(c,x,y,1,1,(i>>1)%2?'#e6c4ff':'#b05cf8');else px(c,x-1,y-1,3,3,FXE);}
    if(t>.14&&t<.62){px(c,Math.round(bx)-3,Math.round(by)-1,7,3,FXE);px(c,Math.round(bx)-2,Math.round(by),5,1,'#dcb0ff');}   // the loop round its neck
    if(t>.17&&t<.34)for(let i=0;i<6;i++){const an=i*1.047,d=6+(t-.17)*50;px(c,Math.round(bx+Math.cos(an)*d),Math.round(by+Math.sin(an)*d*.7),2,1,'#f0dcff');}},
  deal(o,cm,f,u,A){const a=cm.proj(f.from.x,f.from.y),v=ease(Math.min(1,u/.34)),X=Math.round(a.X+(A.X-a.X)*v),Y=Math.round(a.Y-12+(A.Y-5-a.Y+12)*v-Math.sin(Math.PI*v)*12);c.globalAlpha=u>.82?(1-u)/.18:1;
    if(u<.34){fxPut('cardback',X,Y,v*6.283);}else{const w=clamp((u-.34)/.16,0,1),sx=Math.abs(1-2*w);if(w<.5)fxPut('cardback',X,Y,0,[Math.max(.15,sx),1]);else{const W=Math.max(1,Math.round(4*sx));px(c,X-W-1,Y-6,2*W+3,13,FXE);px(c,X-W,Y-5,2*W+1,11,'#ffffff');px(c,X-W,Y+5,2*W+1,1,'#d8d4cc');if(W>3)txt(c,String(f.n),X-1,Y-2,'#d0202a');}}c.globalAlpha=1;},
  club(o,cm,f,u,A){const t=still?1:f.t,a=cm.proj(f.from.x,f.from.y),cx=a.X+f.sd*-8,cy=a.Y-9,hx=A.X+f.sd*8,hy=A.Y-7;c.globalAlpha=t>1.25?Math.max(0,(f.dur-t)/(f.dur-1.25)):1;
    if(t<.42)fxPut('club',cx,cy-Math.round(Math.abs(Math.sin(t*22))*3),0,[-f.sd,1]);   // carried at its side
    else if(t<.72){const v=ease((t-.42)/.3);fxPut('club',cx+(hx-cx)*v,cy+(hy-cy)*v-Math.sin(Math.PI*v)*14,f.sd*-6.283*v,[-f.sd,1]);}   // handed over
    else fxPut('club',hx,hy,0,[-f.sd,1]);c.globalAlpha=1;},
  lock(o,cm,f,u,A){const t=f.t,drop=ease(clamp(t/.22,0,1)),shut=t>.36&&t<1.5,X=A.X+1,Y=A.Y-(A.lane?6:2)-Math.round((1-drop)*16)+(t>1.62?Math.round(60*(t-1.62)**2*6):0);c.globalAlpha=t<.1?t/.1:t>1.72?Math.max(0,(f.dur-t)/(f.dur-1.72)):1;fxPut(shut?'lockshut':'lockopen',X,Y+(shut&&t<.42?1:0));
    if(t>.36&&t<.62){const w=(t-.36)/.26;c.globalAlpha=1-w;for(let i=0;i<8;i++){const an=i*.785,d=8+8*w;px(c,Math.round(X+Math.cos(an)*d),Math.round(Y+1+Math.sin(an)*d*.9),2,2,'#ffe07a');}}c.globalAlpha=1;},
  pick(o,cm,f,u,A){const hit=[.24,.42,.6],X=A.X,Y=A.Y;if(u<.66){let n=0,near=9;for(const h of hit){if(u>=h)n++;near=Math.min(near,Math.abs(u-h-.015));}const down=near<.035;c.globalAlpha=Math.min(1,u/.06);if(down)fxPut('pickaxe',X+11,Y-10,-1.5708);else fxPut('pickaxe',X+12,Y-(A.lane?22:16)-(near>.07?2:0),0);c.globalAlpha=1;
      if(n&&n<3){px(c,X-1,Y-11,1,3,'#ffd84c');px(c,X,Y-9,1,3,'#fff2b0');if(n>1){px(c,X-2,Y-7,1,3,'#ffd84c');px(c,X+1,Y-6,2,1,'#ffd84c');}}}   // gold shows through the cracks
    hit.forEach((h,j)=>{const w=(u-h)/(j>1?.34:.16);if(w<=0||w>=1)return;const n=j>1?14:5;for(let i=0;i<n;i++){const a=fxHash(i+j*9),b=fxHash(i+j*9,78.2),x=X+(a-.5)*(j>1?52:26)*w+(a-.5)*6,y=Y-8-(8+16*b)*w*1.6+36*w*w;if(y>Y+3)continue;pxe(Math.round(x),Math.round(y),j>1&&i%2?2:1+(i%3>0),i%3>1?1:2,j>1&&i%3===0?'#ffd84c':['#566476','#8492a2'][i%2]);}});
    if(u>.6){const w=(u-.6)/.4;c.globalAlpha=1-w;if(w<.18)fxGhost(o,fxLook(f.p),X,Y,'#ffffff',0,A.lane);for(let i=0;i<10;i++){const an=i*.628+.3,d0=11+4*w,d1=d0+9*(1-w);for(let d=d0;d<d1;d++)px(c,Math.round(X+Math.cos(an)*d),Math.round(Y-8+Math.sin(an)*d),1,1,i%2?'#ffd040':'#fff2b0');}c.globalAlpha=1;}},
  copy(o,cm,f,u,A){const a=cm.proj(f.from.x,f.from.y),v=ease(clamp((u-.15)/.4,0,1)),fade=u>.8?(1-u)/.2:1,X=Math.round(a.X+(A.X-a.X)*v),Y=Math.round(a.Y+(A.Y-a.Y)*v),im=fxImg(o,f.pin);
    c.globalAlpha=.85*fade*Math.min(1,u/.1);fxGhost(o,f.own,A.X,A.Y,u>.55&&u<.63?'#ffffff':null,0,A.lane);   // Doubles itself, on its spot
    if(u>.1&&u<.58){const gl=fxTone(im,'#ffd040'),x0=X-(im.width>>1),y0=Y-(im.height-(A.lane?1:6));c.imageSmoothingEnabled=false;c.globalAlpha=.55;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,x0+dx,y0+dy);c.globalAlpha=.6;c.drawImage(im,x0,y0);}
    if(u>.55){const w=(u-.55)/.45;c.globalAlpha=fade;tipTxt('x2',A.X,A.ty-7-Math.round(4*ease(Math.min(1,w*2))),'#ffe07a','#6a3a08',2);}c.globalAlpha=1;}});
