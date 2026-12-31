// ---------- the pieces that pay for pins that are out (31 December, Josh's Yes the same evening to Main event's and Short-handed's; Coach's wait for round 2): one effect each, made from what the piece is. Drawing only ----------
Object.assign(FXART,{
  whistle:[['.wyyyyyyy','wYYYYYYYo','wYkkYyooo','yYkkYo...','.yYYyo...','..ooo....'],{w:'#fff6c8',y:'#ffd040',Y:'#ffc020',o:'#a86c10',k:'#2a1a10'}]});
for(const k of ['tweet','mainev','sideline','perk'])PFXMID.add(k);
FXSHOW.push('mainev','sideline');FXBACK.push('perk');
let COACHFX=false;   // Coach's own effects, on in the lab only until he picks
const SIDE=[[139,100],[41,100],[146,116],[34,116]];   // where the pins that are out stand, beside the lane
function sacMoments(fell,left,st,r){g.fx=g.fx||[];const real=fell.filter(p=>!p.gfall),out=[...outItems(fell,g.rake1)];
  if(COACHFX)for(const p of real)if(isT(p.item,'coach'))fxAdd('tweet',{x:p.x,y:p.y,ang:p.ang,pin:fxLook(p),sd:p.x<180?-1:1,dur:2});   // Coach: it gets up right where it fell, two blasts on its whistle, then it walks off the lane, out for the game
  if(COACHFX&&st&&out.some(it=>isT(it,'coach')))st.fresh.filter(q=>q.v>1).forEach((q,i)=>fxAdd('perk',{p:q,pose:1,t:-.75-(i%5)*.07,dur:.8,tint:1,col:'#ffd040'}));   // and while it is out, each pin that comes back worth more jumps to attention
  const own=q=>{g.fx=g.fx.filter(f=>!(f.t<=0&&(f.k==='crowd'&&f.s==='+'+q.n||f.k==='earn'&&f.src===q.p||f.k==='tick'&&q.pins.length)));};
  for(const q of r.paid||[]){
    if(q.rk==='event'){own(q);{const T=g.tally&&g.tally.fl.find(o=>o.pop&&o.nt&&o.nt.startsWith('Main event'));if(T)Object.assign(T.pop,fxHome(q.p));}fxAdd('mainev',{...fxHome(q.p),pin:fxLook(q.p),n:q.n,dur:1.7});}   // Main event: the lights go down and a spotlight finds the best pin
    else if(q.rk==='shorthand'){own(q);const O=[...outItems([],g.rake1)].slice(0,4);if(O.length)fxAdd('sideline',{x:180,y:rowY(1),out:O.map(it=>({kind:it.t,item:it})),pins:q.pins.map(fxHome),n:q.n/q.pins.length,dur:1.9});}}}   // Short-handed: the pins that are out stand beside the lane and throw a coin to each pin that fell
Object.assign(PFXUND,{
  mainev(o,cm,f,u,A){const v=u<.14?ease(u/.14):u>.84?(1-u)/.16:1,sw=u<.3?1-ease(u/.3):0,X=A.X+Math.round(34*sw*(A.X<96?1:-1)),Y=A.Y;
    const calm=g.fxBusy||g.fx.some(q=>q!==f&&FXSHOW.includes(q.k));c.globalAlpha=(calm?.22:.55)*v;px(c,0,58,180,242,'#0c0614');   // the lights go down, only a little when the ball has other shows (Josh: it might be too dramatic in combination)
    c.globalAlpha=.3*v;for(let y=8;y<=Y;y++){const w=Math.round(3+11*(y-8)/Math.max(1,Y-8));px(c,X-w,y,2*w+1,1,'#fff2b0');}
    for(const [R,a,cl] of [[16,.45,'#ffd866'],[13,.75,'#fff2b0']]){c.globalAlpha=a*v;for(let i=-5;i<=5;i++){const w=Math.round(R*Math.sqrt(Math.max(0,1-(i/5.6)**2)));px(c,X-w,Y+i,2*w+1,1,cl);}}c.globalAlpha=1;},
  tweet(o,cm,f,u,A){},sideline(){}});
Object.assign(PFXDRAW,{
  mainev(o,cm,f,u,A){if(u<.2)return;const w=clamp((u-.2)/.12,0,1),off=u>.84?(1-u)/.16:1,X=A.X,Y=A.Y;c.globalAlpha=off;
    const up=u<.44?Math.round(5*Math.sin(Math.PI*clamp((u-.24)/.2,0,1))):0;fxGhost(o,f.pin,X,Y-up,w<1?'#ffffff':null,0,A.lane);   // it stands there again and takes a bow
    if(u>.34&&u<.62){const z=(u-.34)/.28;c.globalAlpha=1-z;for(let i=0;i<8;i++){const an=i*.7854+.39,d=13+12*ease(z);px(c,Math.round(X+Math.cos(an)*d),Math.round(Y-9+Math.sin(an)*d*.8),2,2,i%2?'#ffd040':'#fff6d0');}}c.globalAlpha=1;},
  tweet(o,cm,f,u0,A){const sd=f.sd,Y=A.Y,lie=Math.cos(f.ang||0)<0?-1:1,UP=.2;if(u0<UP){const z=ease(clamp((u0-.04)/(UP-.04),0,1));fxGhost(o,f.pin,A.X,Y+Math.round(-3*Math.sin(Math.PI*z)),null,lie*1.571*(1-z),A.lane);return;}   // lying where it fell, it tips back up on its foot
    const u=(u0-UP)/(1-UP),go=clamp((u-.56)/.44,0,1),X=A.X+Math.round(sd*52*go),b=[[.1,.26],[.32,.5]].find(q=>u>=q[0]&&u<q[1]),bob=go?-Math.round(Math.abs(Math.sin(go*15.7))*3):0;
    c.globalAlpha=go>.75?(1-go)/.25:1;if(!go)px(c,X-4,Y,9,2,'rgba(30,16,8,.45)');
    fxGhost(o,f.pin,X,Y+bob,null,b?-sd*.1:go?.1*Math.sin(go*31.4):0,A.lane);
    if(u<.56){const wx=X+sd*8,wy=Y-(A.lane?14:10)-(b?1:0);fxPut('whistle',wx,wy,0,[-sd,1]);
      if(b){const z=(u-b[0])/(b[1]-b[0]);const P=[];for(let i=0;i<3;i++){const R=Math.round(6+i*5+4*z);if(z<i*.18)continue;c.globalAlpha=1-z*.6;for(let a=-.8;a<=.8;a+=.12){const x=Math.round(wx+sd*(3+Math.cos(a)*R)),y=Math.round(wy+Math.sin(a)*R);P.push([x,y,i]);}}{const E=new Set();for(const [x,y] of P)for(let a=-1;a<3;a++)for(let d=-1;d<2;d++)E.add((x+a)*999+y+d);for(const e of E)px(c,Math.floor(e/999),e%999,1,1,FXE);}for(const [x,y,i] of P)px(c,x,y,2,1,i?'#ffe07a':'#ffffff');}}
    c.globalAlpha=1;},
  perk(o,cm,f,u,A){const v=clamp(u/.3,0,1),y=A.Y-(A.lane?31:23)-Math.round(3*ease(v));c.globalAlpha=u>.75?(1-u)/.25:1;px(c,A.X-3,y-1,7,3,FXE);px(c,A.X-1,y-3,3,7,FXE);px(c,A.X-2,y,5,1,'#ffd040');px(c,A.X,y-2,1,5,'#ffd040');c.globalAlpha=1;},
  sideline(o,cm,f,u,A){const N=f.out.length,on=clamp(u/.12,0,1),off=u>.84?(1-u)/.16:1,m=f.pins.length;
    f.out.forEach((p,i)=>{const [X,Y]=SIDE[i],hop=u>.14&&u<.7?-Math.round(Math.abs(Math.sin((u-.14)*19+i))*4):0;c.globalAlpha=.9*Math.min(on,off);px(c,X-5,Y,11,3,'rgba(20,10,6,.6)');for(const [dx,dy] of [[-1,0],[1,0],[0,-1]])fxGhost(o,p,X+dx,Y+hop+dy,'#ffd040',0,true);fxGhost(o,p,X,Y+hop,on<1?'#ffffff':null,0,true);});
    f.pins.forEach((q,i)=>{const a=cm.proj(q.x,q.y),X=Math.round(a.X),Y=Math.round(a.Y),t0=.14+.3*i/Math.max(1,m),v=clamp((u-t0)/.2,0,1),[sx,sy]=SIDE[i%N];if(v<=0)return;
      if(v<1){const x=Math.round(sx+(X-sx)*v),y=Math.round(sy-16+(Y-8-sy+16)*v-Math.sin(Math.PI*v)*22),w=[7,5,3,1,3,5,7][Math.floor(f.t*24+i)%7];c.globalAlpha=1;c.imageSmoothingEnabled=false;px(c,x-(w>>1)-1,y-1,w+2,9,FXE);c.drawImage(fxCoin(),x-(w>>1),y,w,7);}
      else{const z=clamp((u-t0-.2)/.1,0,1);c.globalAlpha=off;tipTxt('+'+f.n,X,Y-12-Math.round(4*ease(z)),z<1?'#ffffff':'#ffe07a','#5a2a06',1);}});c.globalAlpha=1;}});
{const P0=pinPose;pinPose=function(p){if(!still&&g.fx)for(const f of g.fx)if(f.k==='perk'&&f.p===p&&f.t>=0){const u=clamp(f.t/f.dur,0,1);return{dy:-Math.round(Math.sin(Math.PI*clamp(u/.45,0,1))*7)};}return P0(p);};}
