// ================= the god's attacks (24 December): the red line climbing, the standing stones, the stare, the breath =================
// GODATK.under(c,cm,A) draws on the boards before the pins, GODATK.over(c,cm,A) after them (never above Y 62, never row 278 down).
// A={kind,phase:'warn'|'hit',u,t,still,line:{y,next},at:[{x,y}],pin:{x,y,spr?},stones:[{x,y,age,sink}]}. Everything comes from A; only drawings are kept between calls.
// GODATK.LEN: seconds each hit lasts. While `line` hits, this draws the line itself: give GODSC no S.line for that long.
// GODATK.ink(c,cm,A): the stared-at pin going black. over() calls it; to keep nearer pins and numbers on top, set A.inked=true and call it straight after drawing that pin, before its number.
// GODATK.stone(c,cm,q,i,A): one standing stone, for a page that sorts it among pins and ball; set A.sorted=true and under() leaves the standing ones out.
const GODATK=(()=>{
  const W=180,END=278,TOP=62,LEN={line:.9,stones:1,stare:1,pull:.85},TAU=Math.PI*2;
  const C=s=>s.split(' ').map(q=>'#'+q),RED=C('4a0c0c 8a1812 d02c1e ff5a3a ffb088'),DUST=C('4d5250 7d8480 a9b0a4 d9d6c0'),WOOD=C('10161c 2a2a30 6c5a50 a4b0a6'),VOID='#0a060c';
  const cl=(v,a,b)=>v<a?a:v>b?b:v,c01=v=>cl(v,0,1),mix=(a,b,u)=>a+(b-a)*u,seg=(v,a,b)=>c01((v-a)/(b-a)),ease=u=>u*u*(3-2*u),out=u=>1-Math.pow(1-u,3),fr=v=>v-Math.floor(v),R=Math.round;
  const hs=(a,b=0)=>{let h=(Math.imul(a+17,374761393)^Math.imul(b+71,668265263))|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
  const B8=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(x,y)=>(B8[(y&3)*4+(x&3)]+.5)/16;
  const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k;};
  const px=(c,x,y,w,h,q)=>{if(y<TOP){h-=TOP-y;y=TOP;}if(y+h>END)h=END-y;if(h<=0||w<=0)return;c.fillStyle=q;c.fillRect(x,y,w,h);};
  const KEEP=new Map(),keep=(k,f)=>{let v=KEEP.get(k);if(!v){if(KEEP.size>160)KEEP.clear();KEEP.set(k,v=f());}return v;};
  // the lane, as the arena has it
  const HL=(typeof G!=='undefined'&&G&&G.L?180-G.L:156),GW=22,kY=Y=>212.5*(Y+47.5)/96140,yOf=Y=>851-96140/(Y+47.5);
  // the boards as they are painted this frame, so they can be bent whatever act it is
  let SCR=null;function grab(c){if(!c.canvas)return null;if(!SCR)SCR=mk(W,300);const q=SCR.getContext('2d');q.drawImage(c.canvas,0,0);return SCR;}
  function bend(c,f){const k=grab(c);if(!k)return;for(let Y=70;Y<END-1;Y++){const s=R(f(Y));if(!s)continue;const w=(HL+GW-2)*kY(Y),a=Math.max(0,Math.ceil(90-w)),b=Math.min(W,Math.floor(90+w));c.drawImage(k,a,cl(Y+s,69,END-1),b-a,1,a,Y,b-a,1);}}
  // boards torn loose from x,y (lane), a seconds ago: up, over and down
  function chips(c,cm,x,y,a,n,sd,o){if(a<=0)return;for(let i=0;i<n;i++){const l=.35+hs(i,sd)*.4,u=a/l;if(u>=1)continue;const w=(hs(i,sd+1)-.5)*2,p=cm.proj(x+(o&&o.wide?w*o.wide:w*9)+w*70*u,y+(hs(i,sd+2)-.3)*22*u),h=(o&&o.up||1)*(26+hs(i,sd+3)*46)*p.k*4*u*(1-u);
      const s=p.k>.42?2:1,q=hs(i,sd+4),X=R(p.X),Y=R(p.Y-h),flat=(Math.floor(u*6)+i)&1;px(c,X,Y,flat?s+2:s,flat?s:s+2,q<.08?RED[2]:q<.55?WOOD[2]:q<.8?WOOD[3]:WOOD[1]);if(s>1)px(c,X,Y+(flat?s:s+2),flat?s+2:s,1,WOOD[0]);}}
  // dust rolling out low along the boards
  function puffs(c,cm,x,y,a,n,sd,rx){const u=a/.6;if(u<=0||u>=1)return;for(let i=0;i<n;i++){const w=(i+.5)/n*TAU+hs(i,sd)*.5,d=(.5+out(u)*(.7+hs(i,sd+1)*.6))*rx,p=cm.proj(x+Math.cos(w)*d,y+Math.sin(w)*d*.8),r=Math.max(1,R((5+hs(i,sd+2)*5)*p.k*(1-u*.55))),X=R(p.X),Y=R(p.Y-u*8*p.k),v=1-u;
      for(let j=-r;j<=r;j++){const h=R(Math.sqrt(r*r-j*j)*.75);for(let e=-h;e<=0;e++)if(by(X+j,Y+e)<v*1.15)px(c,X+j,Y+e,1,1,DUST[e<-h*.5&&j<=0?2:e>-h*.35?0:1]);}}}

  // ---------- 1. the line climbs ----------
  // the arena's red line, bent by up(x 0..1) px; a 0..1 how solid it is
  function red(c,cm,y,a,up,hot){const A0=cm.proj(180-HL,y),B0=cm.proj(180+HL,y),x0=R(A0.X),x1=R(B0.X),Y0=R(A0.Y);let last=null;
    for(let x=x0;x<=x1;x++){const v=(x-x0)/(x1-x0),Y=Y0-(up?R(up(v)):0),b=a>=1?0:a>=.45&&((x-x0)%8+8)%8<5?0:a>=.45?.99:by(x,Y0);if(last!==null&&Math.abs(Y-last)>1)px(c,x,Math.min(Y,last),1,Math.abs(Y-last),RED[2]);last=Y;
      if(by(x,Y-2)<.45*a+hot)px(c,x,Y-2,1,1,'#5a2a2c');if(by(x,Y+2)<.7*a+hot)px(c,x,Y+2,1,1,'#5a2a2c');if(b>=a){if(a>=.45)px(c,x,Y,1,1,RED[0]);continue;}px(c,x,Y-1,1,1,RED[0]);px(c,x,Y+1,1,1,RED[1]);px(c,x,Y,1,1,a>=1?RED[hot>.3?4:3]:RED[2]);}}
  // it pulls: the old line drawn up into points, like something stuck to the boards
  const NS=7,NX=i=>180+((i+.5)/NS*2-1)*(HL-12)+(hs(i,3)-.5)*26;function barbs(c,cm,y0,y1,h,t,st){const Ya=R(cm.proj(180,y0).Y),n=Ya-R(cm.proj(180,y1).Y);for(let i=0;i<NS;i++){const x=NX(i),l=c01(h*(.75+.4*hs(i,4))*(st?1:1+.1*Math.sin(t*2.6+i*2.4))),fat=11+hs(i,6)*9,bead=st?-1:R(fr(t*.8+hs(i,5))*n);
      for(let j=n;j>=1;j--){const u=j/n,Y=Ya-j,k=kY(Y),X=R(90+(x+Math.sin(u*3+i)*5*u-180)*k),w=R(Math.pow(1-u,3.2)*fat*k),up=u>l;if(up){if((j&1)===0&&u<l+.45)px(c,X,Y,1,1,RED[1]);continue;}
        px(c,X-w-1,Y,w*2+3,1,RED[0]);px(c,X-w,Y,w*2+1,1,RED[u>.45?2:w>1?1:2]);if(w>0)px(c,X-w,Y,1,1,RED[3]);if(Math.abs(j-bead)<1)px(c,X-1,Y,2,2,RED[4]);}}}
  function lineWarn(c,cm,A){const L=A.line,st=A.still,t=A.t||0,v=st?0:fr(t/2.1),e=ease(seg(v,.12,.8)),hit=st?0:1-seg(Math.abs(v-.84),0,.14);
    red(c,cm,L.next,.5+hit*.3+(st?.1:0),null,hit*.25);barbs(c,cm,L.y,L.next,st?.8:.45+.4*ease(seg(v,0,.8))*(1-seg(v,.86,1)),t,st);
    if(!st&&v>.12&&v<.8)red(c,cm,mix(L.y,L.next,e),.38,null,0);}
  function lineHit(c,cm,A){const L=A.line,st=A.still,u=c01(A.u);if(st){red(c,cm,mix(L.y,L.next,ease(u)),1,null,0);return;}
    const s=u*LEN.line,land=.5,over=L.next-20,y=u<.3?L.y:u<land-.08?mix(L.y,over,Math.pow(seg(u,.3,land-.08),1.6)):mix(over,L.next,Math.pow(seg(u,land-.08,land),2)),Yn=cm.proj(180,L.next).Y,Yo=cm.proj(180,L.y).Y;
    if(u>=.3){const e=seg(u,land,1),a=u<land?Math.pow(seg(u,.3,land),.5)*1.5:3.4*Math.pow(1-e,1.6),y0=u<land?cm.proj(180,y).Y:Yn,f=u<land?0:e*90;bend(c,Y=>{const d=Math.abs(Y-y0)-f;return Math.sin(d*.45)*a*Math.exp(-d*d/320)*(.55+(Y-60)/170);});}
    // where it was: a groove torn in the boards
    if(u>.3){const g=1-seg(u,.7,1),p=cm.proj(180-HL,L.y),q=cm.proj(180+HL,L.y),Y=R(p.Y);for(let x=R(p.X);x<=R(q.X);x++){const d=hs(x>>1,9)<.5?1:0;if(by(x,Y)<g*1.1){px(c,x,Y-d,1,2+d,WOOD[0]);if(hs(x,8)<.25)px(c,x,Y-2-d,1,2,WOOD[2]);}}}
    if(u<.3){red(c,cm,L.next,.6,null,0);const f=ease(u/.3),j=(Math.floor(s*30)&1?1:-1)*(u>.1?1:0);barbs(c,cm,L.y,L.next,.6+.4*f,0,true);red(c,cm,L.y,1,v=>f*4*Math.sin(v*Math.PI)*(.6+.4*Math.cos(v*NS*TAU))+j*(Math.sin(v*40)>.3?1:0),.2);}
    else{const mv=u<land;if(mv){const Y1=R(cm.proj(180,y).Y),n=R(Yo)-Y1;for(let j=2;j<n;j++){const Y=Y1+j,w=(HL-2)*kY(Y),d=.75*(1-j/n);for(let x=Math.ceil(90-w);x<90+w;x++)if(hs(x,3)<.55&&by(x,Y)<d)px(c,x,Y,1,1,RED[j<n*.35?2:1]);}}}
    for(let i=0;i<7;i++){const x=180+(i/6*2-1)*(HL-16);chips(c,cm,x,L.y,s-.3*LEN.line,4,20+i*7);chips(c,cm,x,L.next,s-land*LEN.line,7,90+i*7);puffs(c,cm,x,L.next+4,s-land*LEN.line,4,60+i*5,13);}
    if(u>=.3){const mv=u<land,e=seg(u,land,.95),am=mv?3:3*(1-e);red(c,cm,y,1,v=>am*(mv?Math.sin(v*Math.PI):Math.sin(v*Math.PI*5)*Math.cos(e*22)),mv?.5:.5*(1-e));}}

  // ---------- 2. the standing stones ----------
  // ruined menhirs: 0 the taller, pierced by a pin; 1 broader, the same shape only worn into it. w,h px
  const ST=C('0d0b12 25222b 3d3840 5a5254 7a6e68 9c8d7c c6b698'),PINW=[[3,3,3,1,1,3,5,5,5,5,3],[3,3,3,1,1,3,5,5,5,5,3]],dims=(k,i)=>[Math.max(7,R((i?35:30)*k)),Math.max(10,R((i?47:58)*k))];
  function stoneCv(w,h,i){return keep('s'+w+'_'+h+'_'+i,()=>{const k=mk(w+2,h+1),q=k.getContext('2d'),I=new Int8Array((w+2)*(h+1)).fill(-1),at=(x,y)=>x<0||y<0||x>w+1||y>h?-1:I[y*(w+2)+x];
    for(let y=0;y<=h;y++){const v=y/h,b=Math.floor(v*7),l=(i?.03:.1*(1-v))+hs(b,i+30)*.09+(v<.16?(.16-v)*(i?3:1):0),r=(i?.05+.05*(1-v):.13*(1-v))+hs(b,i+40)*.1+(v<.2?(.2-v)*(i?.8:2.6):0),x0=1+w*l,x1=1+w*(1-r);
      for(let x=0;x<w+2;x++){if(x+.5<x0||x+.5>x1)continue;const u=(x+.5-x0)/(x1-x0),cell=hs(Math.floor(x/2.4+y*.13),Math.floor(y/3)+i*50);let s=u<.2?5:u<.62?4:u<.82?3:2;if(cell<.13)s--;if(v>.8)s--;if(v>.93)s--;
        const cr=Math.floor(h*(i?.72:.79)+Math.sin(x*1.1+i)*1.2);if(y===cr&&u>.25)s=1;if(y===cr+1&&u>.25&&u<.7)s=5;I[y*(w+2)+x]=cl(s,1,5);}}
    const J=I.slice();for(let y=0;y<=h;y++)for(let x=0;x<w+2;x++){const j=y*(w+2)+x;if(I[j]<0)continue;if(at(x,y-1)<0)J[j]=6;else if(at(x+1,y)<0)J[j]=0;else if(at(x-1,y)<0)J[j]=at(x,y-2)<0?6:3;}
    // the pin
    const T=PINW[i],ph=R(T.length*h/(i?23:28)),py=R(h*(i?.2:.22)),mx=Math.floor((w+2)/2)-(i?0:1);
    for(let y=0;y<ph;y++){const hw=R((T[Math.min(T.length-1,Math.floor(y/ph*T.length))]-1)/2*w/15);for(let d=-hw-1;d<=hw+1;d++){const j=(y+py)*(w+2)+mx+d;if(I[j]<0)continue;J[j]=Math.abs(d)<=hw?(i?(d===-hw||y===0?0:1):0):d>0?(y===0?J[j]:6):J[j];}}
    for(let j=0;j<J.length;j++)if(J[j]>=0){q.fillStyle=ST[J[j]];q.fillRect(j%(w+2),j/(w+2)|0,1,1);}return k;});}
  // the boards it breaks, snapped across and forced up: far ends, near ends (the real boards, lifted), five planks wide
  const NP=5,PH=[.4,.85,1,.7,.3];
  function planks(c,k0,p,i,lift,near){const X=R(p.X),Y=R(p.Y),pw=Math.max(3,R(11.5*p.k)),x0=X-R(NP*pw/2),d=Math.max(2,R(9*p.k));for(let n=0;n<NP;n++){const e=PH[i?NP-1-n:n],h=e?R(lift*e*p.k)+(lift>0?1:0):0,x=x0+n*pw,ed=Math.abs(n-2);if(h<1)continue;
      if(!near){const H1=R(h*.6);for(let j=0;j<=H1;j++)px(c,x,Y-d-j,pw-1,1,j===H1?DUST[1]:WOOD[1]);continue;}
      const yb=Y+d-ed*(d>3?1:0),top=yb-d+1-h;for(let a=0;a<pw;a++){const jag=R(hs(n*7+a,i+22)*Math.min(3,h*.5)),y=top+jag;if(k0)c.drawImage(k0,cl(x+a,0,W-1),yb-d+1,1,d,x+a,y,1,yb-y+1);else px(c,x+a,y,1,yb-y+1,DUST[0]);for(let Y1=y+1;Y1<=yb;Y1++)if(by(x+a,Y1)<.5*(1-(Y1-y)*1.6/(yb-y+1))+(a===pw-2?.25:0))px(c,x+a,Y1,1,1,WOOD[1]);px(c,x+a,y,1,1,DUST[(a+n)%3?2:3]);}
      px(c,x+pw-1,top+2,1,Math.max(1,R((yb-top)*.4)),WOOD[0]);}}
  // up 0..1: how much of it is out of the ground
  function stoneAt(c,cm,q,i,up,o){const p=cm.proj(q.x,q.y),[w,h]=dims(p.k,i&1),X=R(p.X)+(o.dx||0),Y=R(p.Y),n=cl(R(h*up),0,h+3),r=w/2,wide=o.hole===undefined?1:o.hole,k0=o.k0;
    if(wide>0){const b=Math.max(2,R(9*p.k*wide)),a=R(26*p.k*wide);      for(let j=-b;j<=1;j++){const m=R(a*(.8+.2*hs(j,i+17)-(j<0?-j/b*.25:.1)));px(c,X-m,Y+j,m*2+1,1,VOID);}
      const sh=R(h*.6*c01(up)),y0=2;for(let j=0;j<sh;j++){const e=j/sh,m=R(r*(1.05+e*.15)-(e>.75?(e-.75)*r*1.6:0)),sx=R((X-90)*(j+y0)/(Y+47));for(let x=-m;x<=m;x++)if(by(X+x+sx,Y+j)<.95-e*.6)px(c,X+x+sx,Y+y0+j,1,1,WOOD[0]);}}
    if(o.back)o.back(p);
    if(n>0){const k=stoneCv(w,h,i&1),y0=Y+1-n,l=Math.max(0,n-h);c.drawImage(k,0,0,w+2,Math.min(n,h+1),X-R((w+2)/2),y0,w+2,Math.min(n,h+1));if(l)px(c,X-R(r)+1,Y+1-l,w-2,l,ST[1]);}
    // broken board and chipped stone heaped at its foot
    if(wide>0)for(let j=0;j<RB.length;j++){const [dx,dy,bw,bh,q0]=RB[j],s0=i&1?-1:1,w1=Math.max(2,R(bw*p.k*2)),h1=Math.max(1,R(bh*p.k*2)),x=X+R(s0*dx*p.k*wide)-(w1>>1),y=Y+R(dy*p.k);px(c,x,y-h1+1,w1,h1+1,WOOD[0]);px(c,x,y-h1,w1,h1,q0?ST[3]:DUST[0]);px(c,x,y-h1,w1,1,q0?ST[5]:DUST[2]);}}
  const RB=[[-24,-5,4,1,0],[25,-3,3,2,1],[-19,5,3,3,1],[-7,9,3,1,0],[18,5,4,2,0],[6,6,2,1,1],[27,12,2,1,0]];

  function stone(c,cm,q,i,A){const s=c01(q.sink||0),st=A.still,j=!st&&s>0&&s<1?(Math.floor((A.t||0)*24)&1?1:0):0;if(s>=1)return;stoneAt(c,cm,q,i,1-(st?s:s*s*(.4+.6*s)),{dx:j,hole:1-seg(s,.8,1),k0:A.k0});
    if(!st&&s>0)for(let n=0;n<8;n++){const v=fr(s*5+hs(n,i+5)),p=cm.proj(q.x+(hs(n,i+6)-.5)*44,q.y+6);if(by(n,n>>2)<1-v)px(c,R(p.X),R(p.Y-v*13*p.k),2,1,DUST[v<.5?2:1]);}}
  const ghostCv=(w,h,i,g)=>keep('g'+w+'_'+h+'_'+i+g,()=>{const s=stoneCv(w,h,i),a=alpha(s),W1=s.width,k=mk(W1,s.height),q=k.getContext('2d'),on=(x,y)=>x>=0&&x<W1&&y>=0&&a[y*W1+x]===1;for(let y=0;y<s.height;y++)for(let x=0;x<W1;x++){if(!on(x,y))continue;const e=!on(x-1,y)||!on(x+1,y)||!on(x,y-1),v=y/h;if(e?(y+x)%4===3&&!g:by(x,y)>.3+v*.3)continue;q.fillStyle=e?RED[v>.45?3:2]:RED[v>.6?1:0];q.fillRect(x,y,1,1);}return k;});
  // before it comes: the planks strain up over it, red light in the break, the top of the stone just showing
  function mound(c,cm,q,i,lift,t,st,k0,ghost){const p=cm.proj(q.x,q.y),X=R(p.X),Y=R(p.Y),g=st?.8:.5+.5*Math.sin(t*2.4+i*1.3),a=R(26*p.k),b=Math.max(2,R(8*p.k)),h=lift*p.k,[w,H1]=dims(p.k,i&1);
    // split along the grain, before and behind
    for(const [o,l] of [[-13,-26],[9,-30],[-6,30]])for(let j=1;j<=R(Math.abs(l)*p.k);j++){const Y1=Y+(l>0?b+j:-b-j),X1=R(90+(q.x+o+(hs(j>>2,i+15)-.5)*4-180)*kY(Y1));px(c,X1,Y1,j<3?2:1,1,WOOD[0]);}
    planks(c,k0,p,i&1,lift*1.1,false);
    for(let j=-b-R(h*.4);j<=0;j++){const m=R(a*(1-Math.abs(j)/(b*2+h)));px(c,X-m,Y+j,m*2+1,1,j<0?RED[0]:VOID);}
    // red light standing in the break
    for(let x=-a;x<=a;x++){const e=1-Math.abs(x)/(a+1);if(e<.12)continue;const y=Y-R(h*(.5+.5*e))-1,L=R((4+7*g)*e*p.k*2.2);px(c,X+x,y,1,Math.min(b,3)+1,RED[e>.45?3:2]);if(e>.3)px(c,X+x,y+1,1,1,RED[g>.4?4:3]);for(let j=1;j<=L;j++)if(by(X+x,y-j)<(1-j/(L+1))*(.5+.4*g))px(c,X+x,y-j,1,1,RED[j<L*.4?2:1]);}
    // what will stand there, as a shape in the light
    if(ghost){const G0=ghostCv(w,H1,i&1,g>.5?1:0);c.drawImage(G0,X-R((w+2)/2),Y-H1);}
    const n=R(h*1.1+4*p.k),k=stoneCv(w,H1,i&1);c.drawImage(k,0,0,w+2,Math.min(n,H1),X-R((w+2)/2),Y+1-n,w+2,Math.min(n,H1));
    planks(c,k0,p,i&1,lift,true);}
  function stonesWarn(c,cm,A){const k=grab(c);(A.at||[]).forEach((q,i)=>{const v=A.still?0:fr((A.t||0)/1.7+i*.5),kick=v<.1?v/.1:v<.5?1-seg(v,.1,.5)*.55:.45-.45*seg(v,.5,1)*.4,l=A.still?21:14+kick*11;mound(c,cm,q,i,l,A.t||0,A.still,k,true);
      if(!A.still&&v<.45)for(let n=0;n<5;n++){const u=v/.45,p=cm.proj(q.x+(hs(n,i+90)-.5)*(26+u*34),q.y);px(c,R(p.X),R(p.Y-(l+16*4*u*(1-u)*hs(n,i+91))*p.k+u*u*4),1,1,n&1?DUST[3]:WOOD[2]);}});}
  function stonesHit(c,cm,A){const u=c01(A.u),st=A.still,at=(A.at||[]).map((q,i)=>({q,i})).sort((a,b)=>a.q.y-b.q.y);if(st){for(const {q,i} of at)stoneAt(c,cm,q,i,ease(u),{hole:ease(seg(u,0,.4)),k0:grab(c)});return;}
    const hitY=at.map(o=>[cm.proj(180,o.q.y).Y,u-.16-o.i*.13]);if(hitY.length)bend(c,Y=>{let s=0;for(const [y0,a] of hitY)if(a>0&&a<.45){const d=Math.abs(Y-y0)-a*150;s+=Math.sin(d*.4)*3*(1-a/.45)*Math.exp(-d*d/260)*(.5+(Y-60)/170);}return s;});
    const k=grab(c),k1=k;for(const {q,i} of at){const a=u-.16-i*.13,s=a*LEN.stones;if(a<0){mound(c,cm,q,i,16+ease(1+a/(.16+i*.13))*12+(Math.floor(u*40)&1)*2,A.t||0,false,k,a<-.06);continue;}
      const e=a<.16?out(a/.16)*1.1:mix(1.1,1,out(seg(a,.16,.24)));stoneAt(c,cm,q,i,e,{hole:1,k0:k1,dx:a<.3?(Math.floor(a*50)&1?1:0):0,back:p=>{const v=1-seg(a,.05,.3);if(v>0)for(let x=-R(24*p.k);x<=24*p.k;x++){const h=(12+hs(x>>1,i+4)*34)*p.k*v*(1.2-Math.abs(x)/(26*p.k));for(let j=0;j<h;j++)if(by(R(p.X)+x,j)<1.1-j/h)px(c,R(p.X)+x,R(p.Y)-3-j,1,1,RED[j<h*.3?4:j<h*.6?3:2]);}}});
      puffs(c,cm,q.x,q.y+7,s-.02,10,i*9+140,34);chips(c,cm,q.x,q.y+4,s,16,i*11+200,{up:1.1,wide:20});}}

  // ---------- 3. the stare ----------
  // its look: a narrow wedge of red light along the lane's own lines, onto the pin and a little past it, the pin's long shadow in the middle
  function gaze(c,cm,P,a,nar,cut){const p=cm.proj(P.x,P.y),Yf=R(p.Y),X0=p.X,Y1=Math.min(END,Yf+R(40*p.k)+5),bot=mix(Y1,TOP,cut);for(let Y=TOP;Y<bot;Y++){const s=(Y+47.5)/(Yf+47.5),m=90+(X0-90)*s,v=(Y-TOP)/Math.max(1,Yf-TOP),past=Y>Yf?(Y-Yf)/(Y1-Yf):0,w=mix(Y<=Yf?mix(3.5,30*p.k,c01(v)):30*p.k*(1+past*.25),12*p.k,nar),x0=R(m-w),x1=R(m+w),d=a*(1-past*.85);
      for(let x=x0;x<=x1;x++){const e=x===x0||x===x1;if(e){if(by(x,Y)<d*1.25)px(c,x,Y,1,1,RED[past>.35?1:nar>.5?3:2]);}else if(by(x,Y)<d*(Y<=Yf?1.12:.86))px(c,x,Y,1,1,Math.abs(x-m)<w*.45?'#a83426':'#7c2620');}
      if(Y>Yf&&past<.92){const f=past,hw=(f<.36?.95:f<.62?.42:.62)*9*p.k*1.5;for(let x=R(m-hw);x<=R(m+hw);x++)if(by(x,Y)<1.4-past*.8)px(c,x,Y,1,1,'#12080c');}}}
  // thin lids round its foot, the pin where the pupil would be
  function lids(c,cm,P,o,q){const p=cm.proj(P.x,P.y),X=R(p.X),Y=R(p.Y)-1,w=R(34*p.k)+2,h=o*13*p.k+.4;for(let x=-w;x<=w;x++){const e=Math.pow(1-(x/w)*(x/w),.8),d=R(h*e);if(d>0)for(let j=-d+1;j<d;j++)if(by(X+x,Y+j)<.75)px(c,X+x,Y+j,1,1,'#1a070a');const f=Math.abs(x)>w*.72?RED[2]:q;px(c,X+x,Y-d,1,1,f);px(c,X+x,Y+d,1,1,f);if(d>0)px(c,X+x,Y+d+1,1,1,RED[0]);}px(c,X-w-2,Y,2,1,RED[1]);px(c,X+w+1,Y,2,1,RED[1]);}
  function stareWarn(c,cm,A){if(!A.pin)return;const st=A.still,t=A.t||0,v=st?.35:fr(t/2.6),o=v<.78?mix(1,.18,ease(v/.78)):mix(.18,1,out(seg(v,.8,1)));gaze(c,cm,A.pin,st?.8:.72+.12*Math.sin(t*2.4),0,0);lids(c,cm,A.pin,o,RED[o<.35?4:3]);}
  function stareHit(c,cm,A){if(!A.pin)return;const u=c01(A.u),st=A.still,n=ease(seg(u,0,.18)),cut=ease(seg(u,.8,1));gaze(c,cm,A.pin,st?.8:.95,n,cut);if(u<.86)lids(c,cm,A.pin,mix(.5,0,n),RED[4]);
    if(!st&&u>.15){const p=cm.proj(A.pin.x,A.pin.y);for(let i=0;i<9;i++){const v=fr(u*2.4+hs(i,7)),x=(hs(i,8)-.5)*22*p.k,Y=R(p.Y-v*(p.Y-TOP));if(u<.88)px(c,R(p.X+x*(1-v*.6)),Y,1,2,i%3?RED[3]:VOID);}}}
  // the pin in black, in its own shape when we are handed it (A.pin.spr, the pin as drawn on the lane), else in a plain one's
  const DK=[[8,4,14],[22,14,32],[40,28,56],[66,50,86],[112,92,140]];let WM=null;
  function dark(sp){if(!WM)WM=new WeakMap();let k=WM.get(sp);if(k)return k;k=mk(sp.width,sp.height);const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(sp,0,0);const w=k.width,im=q.getImageData(0,0,w,k.height),D=im.data,al=(x,y)=>x>=0&&x<w&&y>=0&&y<k.height&&D[(y*w+x)*4+3]>0;for(let y=0;y<k.height;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!D[i+3])continue;const l=(D[i]*3+D[i+1]*5+D[i+2]*2)/2550,r=!al(x-1,y)||!al(x+1,y)||!al(x,y-1)?[122,98,160]:DK[Math.min(4,Math.floor(l*5.2))];D[i]=r[0];D[i+1]=r[1];D[i+2]=r[2];}q.putImageData(im,0,0);WM.set(sp,k);return k;}
  const PIN=[3,5,5,5,3,3,3,5,7,7,9,9,9,9,9,7,7,5];
  const plain=()=>keep('plain',()=>{const k=mk(11,20),q=k.getContext('2d');PIN.forEach((w,y)=>{const x=(11-w)/2;q.fillStyle='#7a62a0';q.fillRect(x,y,w,1);if(y){q.fillStyle='#160e20';q.fillRect(x+1,y,w-2,1);if(w>5){q.fillStyle='#281c38';q.fillRect(x+2,y,2,1);}}});return k;});
  function ink(c,cm,A){if(!A||A.kind!=='stare'||A.phase!=='hit'||!A.pin)return;const u=c01(A.u),p=cm.proj(A.pin.x,A.pin.y),X=R(p.X),Y=R(p.Y),k=A.pin.spr?dark(A.pin.spr):plain(),w=k.width,h=k.height,y0=Y-h+2,n=R(ease(seg(u,.16,.78))*h);if(n<=0)return;const x0=R(X-w/2),lim=A.inked?TOP-40:Y-17;
    for(let x=0;x<w;x++){const m=cl(n+(n<h?R((hs(x,31)-.5)*4):0),0,h),y=Math.max(h-m,lim-y0);if(y>=h)continue;c.drawImage(k,x,y,1,h-y,x0+x,y0+y,1,h-y);
      if(n<h){const d=alpha(k);for(let j=0;j<2;j++)if(y+j<h&&d[(y+j)*w+x]){c.fillStyle=RED[j?2:4];c.fillRect(x0+x,y0+y+j,1,1);}}}}
  let AM=null;function alpha(k){if(!AM)AM=new WeakMap();let a=AM.get(k);if(a)return a;const D=k.getContext('2d').getImageData(0,0,k.width,k.height).data;a=new Uint8Array(k.width*k.height);for(let i=0;i<a.length;i++)a[i]=D[i*4+3]?1:0;AM.set(k,a);return a;}

  // ---------- 4. the breath ----------
  const Y0=6,SPAN=640;
  // one streak: its head at lane y, a tail len behind it (up the lane), bright at the head so it points at the bowler
  function streak(c,x,y,len,a,b){const Yh=Math.min(END-1,R(-47+96140/(851-Math.min(690,y)))),Yt=Math.max(68,R(-47+96140/(851-Math.max(Y0,y-len))));for(let Y=Yt;Y<=Yh;Y++){const k=kY(Y),X=R(90+(x-180)*k),v=(Y-Yt)/Math.max(1,Yh-Yt);if(by(X,Y)>a*(.25+v*1.1))continue;px(c,X,Y,k>.5&&v>.55?2:1,1,DUST[cl(Math.floor(v*3.2+b),0,3)]);}}
  // a fold of dust the width of the lane, bowed toward the bowler
  function fold(c,cm,y,a,th){if(y<Y0||y>670)return;const p=cm.proj(180,y),w=(HL-4)*p.k;for(let x=Math.max(0,Math.ceil(90-w));x<Math.min(W,90+w);x++){const v=(x-90)/w,Y=R(p.Y+(1-v*v)*15*p.k-6*p.k+(hs(x>>1,5)-.5)*2);for(let j=0;j<th;j++)if(by(x,Y-j)<a*(1-j/th)*(1-v*v*.45))px(c,x,Y-j,1,1,DUST[j<th*.25?3:j<th*.6?2:1]);}}
  function pullWarn(c,cm,A){const st=A.still,t=A.t||0,T=2.4,ph=t/T*TAU,go=st?0:t*64-64*T/TAU*.85*Math.sin(ph),sp=st?.7:.5-.5*Math.cos(ph);   // it draws, rests, draws
    for(let i=0;i<46;i++){const x=180+(((i*.618)%1)*2-1)*(HL-6),y=Y0+fr(hs(i,50)+go/SPAN)*SPAN;streak(c,x,y,26+sp*(46+hs(i,51)*40),.5+sp*.5,hs(i,52)<.35?1:.35);}
    for(let j=0;j<3;j++)fold(c,cm,Y0+fr(j/3+go/SPAN)*SPAN,.3+.4*sp,3+R(sp*2));}
  function pullHit(c,cm,A){const u=c01(A.u),st=A.still;if(st){pullWarn(c,cm,A);return;}const e=Math.pow(Math.sin(Math.PI*c01(u*.96+.04)),.55),go=u*1500;
    bend(c,Y=>{const d=Y-mix(56,330,u),f=Y-mix(56,330,u-.3);return(Math.exp(-d*d/200)*-4+Math.exp(-f*f/160)*-3)*(.4+(Y-60)/200);});
    for(let i=0;i<84;i++){const x=180+(((i*.618)%1)*2-1)*(HL+(i%7===0?16:-4)),y=Y0+fr(hs(i,55)+go/SPAN*(.8+hs(i,56)*.5))*(SPAN+150);streak(c,x,y,(120+hs(i,57)*150)*e,.35+e*.75,hs(i,58)<.4?1:.3);}
    for(let j=0;j<3;j++)fold(c,cm,mix(-60,720,u*1.25-j*.2),.95*e,8-j*2);}
  // torn loose and flying at the bowler, below the pins
  function pullOver(c,cm,A){if(A.still)return;const u=c01(A.u);for(let i=0;i<26;i++){const v=u*1.7-hs(i,61)*.7;if(v<=0||v>=1)continue;const y=mix(330,700,v*v*.6+v*.4),p=cm.proj(180+(hs(i,62)*2-1)*(HL-10),y),h=(8+hs(i,63)*34)*Math.sin(v*Math.PI)*p.k,X=R(p.X),Y=R(p.Y-h);if(Y<142)continue;const s=p.k>.8?3:2,w=(Math.floor(v*9)+i)&1;px(c,X,Y,w?1:s,w?s+2:1+(s>2?1:0),i%3?WOOD[2]:DUST[3]);px(c,X+(w?1:0),Y+(w?1:s>2?2:1),w?1:s,w?s:1,WOOD[0]);}}

  function under(c,cm,A){if(!A)return;c.imageSmoothingEnabled=false;const hit=A.phase==='hit',near=q=>hit&&A.kind==='stones'&&(A.at||[]).some(a=>Math.abs(a.x-q.x)<6&&Math.abs(a.y-q.y)<6);
    if(A.kind==='line'&&A.line)(hit?lineHit:lineWarn)(c,cm,A);else if(A.kind==='pull')(hit?pullHit:pullWarn)(c,cm,A);else if(A.kind==='stare')(hit?stareHit:stareWarn)(c,cm,A);
    if(!A.sorted&&A.stones&&A.stones.length)A=Object.assign({},A,{k0:grab(c)}),A.stones.map((q,i)=>({q,i})).sort((a,b)=>a.q.y-b.q.y).forEach(({q,i})=>{if(!near(q))stone(c,cm,q,i,A);});
    if(A.kind==='stones')(hit?stonesHit:stonesWarn)(c,cm,A);}
  function over(c,cm,A){if(!A||A.phase!=='hit')return;c.imageSmoothingEnabled=false;if(A.kind==='pull')pullOver(c,cm,A);else if(A.kind==='stare'&&!A.inked)ink(c,cm,A);}
  return{LEN,under,over,ink,stone};})();
