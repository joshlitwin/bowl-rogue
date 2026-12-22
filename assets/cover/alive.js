// The living cover (Josh, 21 December 2026: "Could you animate the cover more? The water in the background, the lights on the sign, the people inside, cars pulling
// up or driving away, [people] entering and the door opening, etc."). One scene for both covers: this file is inlined into index.html and tools/release/cover.html
// by tools/cover-sync.js, which also puts in the sheet of pictures (assets/cover/alive.png, made by tools/cover-alive-art.py). Edit it here, then run the sync.
// Everything is in the picture's own pixels (192x344, colours from the picture); the page says where the picture sits (x0,y0). No camera, nothing quick.
//   always: glints on the lake, a slow run of light along the sign's arrows, the starburst, its two discs, four stars, the LANES stutter, the people in the windows
//   now and then, one at a time, 10 to 20 seconds apart: someone walks in or out, or a car pulls in (that is also how it opens) or backs away with its driver going in or coming out
// Twelve steps a second at most, and only the small boxes that changed are drawn again. Still under prefers-reduced-motion; stopped while the tab is hidden.
// Tests: COVERALIVE.step(ms) stops the live clock and moves a virtual one; COVERALIVE.play(name) starts 'arrive', 'leave', 'walkin' or 'walkout'.
const ALIVE=(()=>{
  const SHEET='__SHEET__',AT=__AT__;
  const HEX={n:'171b36',D:'1f1009',a:'4c3731',V:'332a56',R:'c34435',P:'6c3051',o:'f49362',p:'f9b67e',c:'edd7a6',K:'0c0201',w:'755a70',L:'a76a4d',h:'2e273d',X:'050000',t:'976d5d',T:'fbab49',b:'6b443a',i:'391105',M:'ac392e',y:'732118',O:'d96328',Y:'fcc65b',r:'975732',G:'3f2852',v:'fee068',F:'5f3256',g:'873a1d',e:'ba8d74',m:'f8efdd',l:'fef98e',j:'130906'};
  const NUM={},KEYS={J:0xff0000,S:0x00ff00,H:0x0000ff,F:0xffff00,Q:0xff00ff,B:0x00ffff};for(const k in HEX)NUM[k]=parseInt(HEX[k],16);
  const css=n=>'#'+n.toString(16).padStart(6,'0'),TICK=1000/12,sec=s=>Math.round(s*12),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g];};
  const sheet=new Image();let L=null,pic=null,lit=null,spill=null,spillHot=null,lit2=null,dark=null,now=0,still=false,manual=false,timer=0,left=0;

  // ---- recolouring: a copy of a canvas with some colours changed for others (made once each, then kept)
  const recolour=(srcC,map)=>{const w=srcC.width,h=srcC.height,[c,g]=mk(w,h);g.drawImage(srcC,0,0);const im=g.getImageData(0,0,w,h),d=im.data;
    for(let i=0;i<d.length;i+=4)if(d[i+3]){const to=map[(d[i]<<16)|(d[i+1]<<8)|d[i+2]];if(to!==undefined){d[i]=to>>16;d[i+1]=(to>>8)&255;d[i+2]=to&255;}}
    g.putImageData(im,0,0);return c;};
  const swap=s=>{const m={};s.split(' ').forEach(p=>{m[NUM[p[0]]]=NUM[p[1]];});return m;},kept={};
  const HUES=['','LF bG et tw rG gG oe','LM by ry'],TAIL=['','RO','RT'];   // the car: as in the picture, plum, red; its tail lamps off, on, braking
  const carSheet=(hue,tail)=>kept['c'+hue+tail]||(kept['c'+hue+tail]=recolour(sheet,swap([HUES[hue],TAIL[tail]].filter(Boolean).join(' ')||'aa')));
  const FITS=[{p:'m',J:'G',S:'V',H:'D',F:'L',Q:'D',B:'K'},{p:'c',J:'P',S:'G',H:'i',F:'L',Q:'D',B:'K'},{p:'m',J:'w',S:'G',H:'D',F:'L',Q:'h',B:'K'},{p:'c',J:'h',S:'n',H:'i',F:'L',Q:'b',B:'K'},{p:'m',J:'c',S:'e',H:'g',F:'L',Q:'h',B:'K'}];
  const fitSheet=i=>{if(kept['f'+i])return kept['f'+i];const m={};for(const k in KEYS)m[KEYS[k]]=NUM[FITS[i][k]];return kept['f'+i]=recolour(sheet,m);};
  // a walker's outline (all one near-black shape, drawn a pixel behind them on the side away from the door), and the door's light on the edge that faces it (0 right, 1 left)
  const shape=()=>{if(kept.shape)return kept.shape;const m={};for(const k in KEYS)m[KEYS[k]]=NUM.D;return kept.shape=recolour(sheet,m);};
  const rim=v=>{if(kept['r'+v])return kept['r'+v];const[c,q]=mk(sheet.width,sheet.height);q.drawImage(sheet,0,0);const d=q.getImageData(0,0,c.width,c.height).data;q.clearRect(0,0,c.width,c.height);q.fillStyle='#'+HEX.T;
    for(const n in AT)if(/^[mc][sbf]\d$/.test(n)){const[X,Y,w]=AT[n];for(let j=0;j<11;j++)for(let i=0;i<w;i++){const a=(x)=>x>=0&&x<w&&d[((Y+j)*c.width+X+x)*4+3]>0;if(a(i)&&!a(i+(v?-1:1))&&(v?!Array.from({length:i},(_,e)=>a(e)).some(Boolean):!Array.from({length:w-1-i},(_,e)=>a(i+1+e)).some(Boolean)))q.fillRect(X+i,Y+j,1,1);}}
    return kept['r'+v]=c;};

  // ---- the screen: what is where, in picture pixels
  let g=null,dirty=[];const mark=(x,y,w,h)=>dirty.push([Math.floor(x),Math.floor(y),Math.ceil(w)+1,Math.ceil(h)+1]);
  const put=(n,x,y,from)=>{const a=AT[n];g.drawImage(from||sheet,a[0],a[1],a[2],a[3],x===undefined?a[4]:x,y===undefined?a[5]:y,a[2],a[3]);};
  const dot=(c,x,y,w,h)=>{g.fillStyle='#'+HEX[c];g.fillRect(x,y,w||1,h||1);};
  const clip=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore();};
  // a pool of light (or shade): the ground's own pixels from the lighter copy, in an oval lying along the parking lines
  const oval=(from,cx,cy,rx,ry,slope,y0,y1,beam)=>{for(let dx=-Math.round(rx);dx<=rx;dx++){const q=1-(dx*dx)/(rx*rx+.01);if(q<=0)continue;const h=ry*Math.sqrt(q)*(beam?.45+.55*(dx+rx)/(2*rx):1),x=Math.round(cx+dx);
      let a=Math.max(y0,Math.round(cy+dx*slope-h)),b=Math.min(y1,Math.round(cy+dx*slope+h));if(x<0||x>191||b<=a)continue;g.drawImage(from,x,a,1,b-a,x,a,1,b-a);}};

  // ---- 1. the lake: every glint of the picture, each on its own slow clock, one pixel at a time; and a few faint ones that come and go
  const G0='173:74+2 173:79+4 173:86+8 173:95+6 173:101+7 173:114+4 174:94+4 174:98+3 175:84+3 175:98+8 175:109+3 175:119+4o 177:91+5 177:101+5 179:86+2 179:97+4o'.split(' ').map(s=>{const m=s.match(/(\d+):(\d+)\+(\d+)(o?)/);return{y:+m[1],x:+m[2],w:+m[3],c:m[4]||'p',dx:0,dw:0,dim:0,at:rnd(4,30)};});
  const FAINT=Array.from({length:9},(_,i)=>({at:i*7,on:0}));let lake={};
  function water(){for(const s of G0)if(now>=s.at){const r=Math.random();s.at=now+rnd(7,20);
        if(r<.45)s.dx=Math.max(-2,Math.min(2,s.dx+(Math.random()<.5?-1:1)));else if(r<.8)s.dw=Math.max(1-s.w,Math.min(1,s.dw>0?-1:s.dw<0?0:pick([-1,1,-2])));else{s.dim=1;s.at=now+rnd(5,10);continue;}s.dim=0;}
    for(const f of FAINT)if(now>=f.at){f.on=!f.on;f.at=now+(f.on?rnd(14,34):rnd(16,60));if(f.on){f.y=Math.round(rnd(172,184));f.w=Math.round(rnd(2,5));const a=f.y>180?80:66;f.x=Math.round(rnd(a,128-(f.y>178?4:0)));}}
    const n={};for(const f of FAINT)if(f.on)for(let i=0;i<f.w;i++)n[f.y*192+f.x+i]='t';
    for(const s of G0)for(let i=0;i<s.w+s.dw;i++){const x=s.x+s.dx+i;n[s.y*192+x]=s.dim?'e':(i===0||i===s.w+s.dw-1)&&s.w>5?'o':s.c;}
    paint(lake,n,'w');lake=n;}
  // draw the difference between two maps of single pixels; back = the colour under them (or the picture)
  function paint(was,is,back){for(const k in was)if(is[k]===undefined){if(back)dot(back,k%192,Math.floor(k/192));else{g.fillStyle=css(pic[k]);g.fillRect(k%192,Math.floor(k/192),1,1);}}
    for(const k in is)if(was[k]!==is[k])dot(is[k],k%192,Math.floor(k/192));}

  // ---- 2. the sign: light runs slowly up the mast, round behind the pin and down to the arrowhead, then along the lower arrow; the starburst; the discs take turns
  const RUN=[[[31,191],[24,160],[21,142],[17,121],[20,114],[34,108],[51,117],[57,122],[56,131],[48,139],[38,147],[33,150]],[[32,157],[33,168],[38,175],[50,176],[61,175]]];
  const UP={O:'T',T:'v',Y:'v',v:'l',l:'m',L:'T'},UPL={Y:'l',L:'T'};let cast=[],tube=[],star=[],discs=[[],[]],glow={},tw={at:30,n:0,i:0};
  const lineLen=p=>{let s=0;const o=[];for(let i=0;i<p.length-1;i++){const d=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);o.push([p[i],p[i+1],s,d]);s+=d;}return o;};
  function readSign(){const name={};for(const k in NUM)name[NUM[k]]=k;const at=(x,y)=>name[pic[y*192+x]],inStar=(x,y)=>(x>=29&&x<=32&&y>=108&&y<=146)||(y>=128&&y<=131&&x>=16&&x<=45)||(x>=22&&x<=40&&y>=120&&y<=139&&Math.abs(Math.abs(x-30.5)-Math.abs(y-129.5))<2.2);
    tube=[];star=[];discs=[[],[]];const seg=RUN.map(lineLen);
    for(let y=104;y<192;y++)for(let x=10;x<63;x++){const c=at(x,y);if(!c)continue;
      if(inStar(x,y)){if('TOY'.includes(c)&&y<146)star.push({k:y*192+x,c:c==='O'?'T':'v',arm:(x>=29&&x<=32)||(y>=128&&y<=131)?0:1,r:Math.hypot(x-30.5,y-129.5)});continue;}
      if(x>=35&&x<=46&&y>=157&&y<=168&&'MO'.includes(c)){discs[0].push({k:y*192+x,c:c==='M'?'R':'T'});continue;}
      if(x>=47&&x<=57&&y>=153&&y<=163&&'LY'.includes(c)&&!(x<49&&c==='L')){discs[1].push({k:y*192+x,c:c==='L'?'T':'v'});continue;}
      let best=null;seg.forEach((ss,q)=>{for(const[a,b,s,d]of ss){const u=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/(d*d))),e=Math.hypot(x-a[0]-u*(b[0]-a[0]),y-a[1]-u*(b[1]-a[1]));if(e<5.2&&(!best||e<best.e))best={e,q,t:s+u*d};}});
      const m=best&&best.q?UPL:UP;if(best&&m[c]&&(best.q?'YL':'OTYvl').includes(c))tube.push({k:y*192+x,c:m[c],q:best.q,t:best.t});}
    // what the light falls on: the mast's legs while it is at the foot of the sign, the end of the roof while it is at the lower arrow's head
    cast=[];for(let y=193;y<216;y++)for(const x of[34,35,47,48]){const c=at(x,y);if(c==='b'||c==='L'||c==='e')cast.push({k:y*192+x,c:c==='b'?'L':c==='L'?'e':'p',q:0,t:-1-(y-193)*.3});}
    for(let x=56;x<66;x++)for(const y of[188,189,190]){const c=at(x,y);if(c==='M'||c==='T')cast.push({k:y*192+x,c:c==='M'?'O':'Y',q:1,t:43+(x-56)*.3});}}
  function sign(){const n={},ph=(now-now%2)*.75,P=46;   // a band 9 long every 46 pixels: any one spot brightens about once in five seconds
    for(const p of tube){const d=((ph-p.t-(p.q?20:0))%P+P)%P;if(d<9)n[p.k]=p.q&&d>=7?'o':p.c;}
    for(const p of cast){const d=((ph-p.t-(p.q?20:0))%P+P)%P;if(d<12)n[p.k]=p.c;}
    const d=Math.floor(now/22)%4;if(d===0)discs[0].forEach(p=>n[p.k]=p.c);if(d===2)discs[1].forEach(p=>n[p.k]=p.c);
    if(now>=tw.at){tw.i=1;tw.n=now;tw.at=now+sec(rnd(9,14));}
    if(tw.i){const u=now-tw.n;if(u>26)tw.i=0;else star.forEach(p=>{const v=u-(p.arm?9:0);if(v>=0&&v<15&&p.r<=4+v*2.2&&p.r>=(v-9)*3)n[p.k]=p.c;});}
    paint(glow,n);glow=n;}
  // four stars
  const STARS=[[29,75,'o'],[138,78,'t'],[178,75,'t'],[59,90,'c']].map(([x,y,c])=>({k:y*192+x,c,on:0,at:rnd(10,60)}));let sky={};
  function stars(){const n={};for(const s of STARS){if(now>=s.at){s.on=!s.on;s.at=now+(s.on?rnd(5,14):rnd(20,70));}if(s.on)n[s.k]=s.c;}paint(sky,n);sky=n;}

  // ---- 3. the people in the windows
  const W={s1:0,s1At:40,s2:0,s2At:70,b:0,bAt:8,ball:null,board:0,walk:null,walkAt:90};
  function windows(){
    if(now>=W.s1At){W.s1=W.s1?0:1;W.s1At=now+sec(W.s1?rnd(1.2,3):rnd(3,8));mark(74,213,8,10);}
    if(now>=W.s2At){W.s2=W.s2?0:Math.random()<.5?1:2;W.s2At=now+sec(W.s2?rnd(1,2.4):rnd(3,9));mark(82,213,11,12);}
    // the bowler: takes the ball back, steps, lets it go, holds the arm up, watches; the ball rolls off up the lane; the little score panel over it lights
    if(W.b||now>=W.bAt){if(!W.b){W.b=1;W.bn=now;}const u=now-W.bn,p=u<12?5:u<17?1:u<20?2:u<22?3:u<39?4:0,q=W.p;W.p=p;if(p!==q)mark(99,211,20,15);
      if(W.ball)mark(W.ball[0],W.ball[1],2,2);W.ball=u>=22&&u<31?[113+(u-22)*.8,221-(u-22)*.45]:null;if(W.ball)mark(W.ball[0],W.ball[1],2,2);
      const bd=u>=36&&u<54?1:0;if(bd!==W.board){W.board=bd;mark(110,205,6,6);if(bd)tw.at=now;}   // the pins go down: the panel lights, and the big star on the sign answers
      if(u>=54){W.b=0;W.bAt=now+sec(rnd(6,13));}}
    // someone at the back of the room crosses to the counter, stands a while, goes back
    const k=W.walk;if(!k){if(now>=W.walkAt)W.walk={x:62,to:Math.round(rnd(94,95)),d:1,wait:0};}
    else{const ox=k.x;if(k.wait){if(--k.wait===0)k.d=-1;}else if(now%2===0){k.x+=k.d;if(k.x>=k.to){k.wait=sec(rnd(3,7));}if(k.x<62){W.walk=null;W.walkAt=now+sec(rnd(9,20));}}if(k.x!==ox||!W.walk)mark(ox-1,209,7,14);}
  }
  function drawWindows(){const k=W.walk;if(k){const n=k.wait?'back0':(k.x>>2)&1?'back1':'back0';clip(67,204,14,18,()=>put(n,k.x,210));clip(83,204,16,20,()=>put(n,k.x,210));}
    put('seat1_'+W.s1);put('seat2_'+W.s2);clip(101,205,19,21,()=>{const n='bowl'+(W.b?W.p||0:0),a=AT[n];if(W.ball)dot('i',Math.round(W.ball[0]),Math.round(W.ball[1]),W.ball[0]<115?2:1,W.ball[0]<115?2:1);put(n,a[4]+(W.b?[0,0,1,2,2,-2][W.p||0]:0));});
    if(W.board){dot('l',111,207,3,1);dot('v',111,208,3,1);dot('m',112,207);}}

  // ---- 4. the door: left leaf (0) or right leaf (1), shut 0, half open 1, open 2; the light falls out over the step and the asphalt
  const door=[0,0];function setDoor(i,v){if(door[i]!==v){door[i]=v;mark(133,214,17,23);mark(102,235,50,21);}}
  function drawDoor(){const o=Math.max(door[0],door[1]);if(o){for(let y=236;y<(o>1?255:244);y++){const x=y<244?117:Math.max(103,Math.round(116-(y-244)*2.5));g.drawImage(y>=244&&y<248?spillHot:spill,x,y,150-x,1,x,y,150-x,1);}}
    if(door[0])put('doorL'+door[0]);if(door[1])put('doorR'+door[1]);
    if(o){dot('X',149,236,1,5);}}

  // ---- 5. the lot: one car, one person
  const VX=360,VY=175;let car={k:1,hue:0},who=null,hueN=0;
  const cx=(x,k)=>VX+k*(x-VX),cy=(y,k)=>VY+k*(y-VY);   // a point on the parked car, with the car k times nearer
  function markCar(){if(car){const k=car.k;mark(cx(46,k)-4,cy(224,k)-3,k*78+10,k*36+10);if(car.beam)mark(cx(108,k)-4,cy(222,k)-14,56*k,40*k);}}
  function drawCar(){const k=car.k,tail=car.brake?2:car.on?1:0,i=Math.max(0,Math.min(12,Math.round((k-1)/.04))),S=carSheet(car.hue,tail);
    clip(-80,190,360,91,()=>{   // the lot ends at row 281
      if(car.beam){const q=car.beam,sl=car.sl===undefined?-.27:car.sl;oval(lit,cx(110,k)+17*k,cy(243,k)+17*k*sl,17*k*q,5*k*q,sl,236,281,1);oval(lit2,cx(110,k)+10*k,cy(243,k)+10*k*sl,10*k*q,2.5*k*q,sl,236,281,1);if(k<1.16)oval(lit,115,231,8*q*(1.16-k)*6.25,4.2*q,-.05,228,235);}
      if(car.rev)oval(lit,cx(66,k)-2*k,cy(254,k)+1,11*k,2.6*k,.03,240,281);
      if(tail===2)for(const[x,y]of[[58,253],[74,255]]){g.fillStyle='#'+HEX.y;g.fillRect(Math.round(cx(x,k)-3*k),Math.round(cy(y,k)),Math.round(6*k),k>1.2?2:1);}   // the brakes' red on the asphalt
      if(k===1)put('car0',undefined,undefined,S);else if(k<1.03)put(k<1.01?'car0m':'car0h',Math.round(cx(56,k)),Math.round(cy(227,k)),S);else put('car'+Math.max(1,i),Math.floor(cx(56,k)),Math.floor(cy(227,k)),S);
      if(car.rev)for(const[x,y]of[[61,245],[73,246]])dot('m',Math.round(cx(x,k)),Math.round(cy(y,k)),k>1.2?2:1,k>1.2?2:1);
      if(k!==1){const a=Math.floor((1-1/k)*150)&3,r=k>1.24?2:1,o=[[0,-r],[r,0],[0,r],[-r,0]];   // the wheels turn: a glint going round each hub
        for(const[x,y]of[[87.5,249],[106,244]]){const X=Math.round(cx(x,k)),Y=Math.round(cy(y,k));dot('b',X-1,Y-1,2,2);dot('e',X+o[a][0],Y+o[a][1]);dot('D',X-o[a][0],Y-o[a][1]);}}
    });}
  function markWho(){if(who)mark(who.x-6,who.y-19,12,22);}
  function drawWho(){const w=who,F=FITS[w.fit],n=F.p+w.face+(w.moving?w.face==='s'?Math.floor(w.step/3)%4:Math.floor(w.step/3)%2:w.face==='s'?1:w.reach?3:2),a=AT[n],S=fitSheet(w.fit),x=Math.round(w.x)-(a[2]>>1),y=Math.round(w.y)+1-a[3];
    const side=w.x<131?-1:w.x>151?1:0,lamp=(door[0]===2||door[1]===2)&&w.x>=112&&w.x<=162&&side;
    const one=(x,S)=>{if(w.left){g.save();g.translate(x*2+a[2],0);g.scale(-1,1);put(n,x,y,S);g.restore();}else put(n,x,y,S);},body=()=>{if(side&&w.inDoor===undefined)one(x+side,shape());one(x,S);if(lamp&&w.inDoor===undefined)one(x,rim((side>0)!==!!w.left?1:0));};
    if(w.inDoor!==undefined){const i=w.inDoor,o=door[i];if(o)clip(i?142:o>1?135:138,215,o>1?6:3,i?21:20,body);}
    else{if(!w.hid)oval(dark,Math.round(w.x)+(w.left?0:0),Math.round(w.y)+1,4,1.1,0,230,281);body();}}
  function drawLot(){if(who&&who.behind)drawWho();if(car)drawCar();if(who&&!who.behind)drawWho();}

  // ---- the set pieces, written as they happen: each yield is one step of the clock
  function*wait(s){for(let i=sec(s);i>0;i--)yield;}
  function*go(x,y,v=1){const w=who;for(;;){const dx=x-w.x,dy=y-w.y,d=Math.hypot(dx,dy);if(d<.6)break;const s=Math.min(v,d);w.x+=dx/d*s;w.y+=dy/d*s;w.step+=v;w.moving=true;w.face=Math.abs(dx)>=Math.abs(dy)*.9?'s':dy<0?'b':'f';w.left=dx<0;yield;}w.x=x;w.y=y;}
  const DX=[137.5,145.5],outX=[137.5,145.5];
  // in: a hand on the door, it opens, up over the step, and aside behind the other leaf. Out: the door is opened by whoever is behind it
  function*enter(i){const w=who;w.moving=false;w.face='b';w.left=!!i;yield*wait(.17);w.reach=true;yield*wait(.17);setDoor(i,1);yield*wait(.25);setDoor(i,2);yield*wait(.25);w.reach=false;yield*go(DX[i],236+i,.6);w.inDoor=i;yield*go(DX[i],235+i,.5);
    w.face='s';w.moving=true;const s=i?-1:1;for(let n=0;n<8;n++){w.x+=s*.9;w.left=s<0;w.step++;yield;}who=null;setDoor(i,1);yield*wait(.3);setDoor(i,0);}
  function*exit(i,fit){who={x:outX[i],y:234+i,step:0,fit,face:'f',left:false,moving:false,inDoor:i};setDoor(i,1);yield*wait(.25);setDoor(i,2);yield*wait(.17);
    yield*go(outX[i],236+i,.5);delete who.inDoor;yield*go(outX[i],240+i,.7);who.face='s';}
  const shut=function*(i){setDoor(i,1);yield*wait(.25);setDoor(i,0);};
  // two things at once: go on with a until it ends, b alongside
  function*both(a,b){let p=false,q=false;while(!p||!q){if(!p)p=a.next().done;if(!q)q=b.next().done;if(!p||!q)yield;}}
  const RISE=[251,250,248,247,247,247,247,245,243.4,242.2,241.4,241];   // getting out: the head over the roof, a moment, then up
  const right=()=>Math.min(192,L.W-L.x0)+5,kFar=()=>(VX+L.x0+3)/(VX-112);
  const PIECE={
    *walkin(){who={x:right(),y:245,step:0,fit:pick([1,3,4]),face:'s',left:true,moving:true};yield*go(162,243);yield*go(152,240);yield*go(145.5,238);yield*enter(1);},
    *walkout(){yield*exit(1,pick([1,3,4]));yield*both(go(162,243),shut(1));yield*go(right(),245);who=null;},
    *arrive(){hueN=(hueN+1)%HUES.length;const z0=1/kFar();car={k:kFar(),hue:hueN,on:1,beam:1};const n=sec(4.8);
      // it slows all the way in, and stops on the step that would land it on its own spot
      for(let i=1;i<=n;i++){const u=i/n,e=1-Math.pow(1-u,1.6);car.k=1/(z0+(1-z0)*e);car.brake=u>.62;if(car.k<1.0017)break;yield;}car.k=1;yield;
      yield*wait(.5);car.brake=0;yield*wait(.35);car.on=0;car.beam=.6;yield;car.beam=0;yield*wait(.7);
      who={x:75.5,y:252,step:0,fit:pick([0,1,2,3]),face:'s',left:false,moving:false,behind:true,hid:true};
      for(const y of RISE){who.y=y;yield;}yield*wait(.35);yield*go(86,237);yield*go(114,238);who.hid=false;who.behind=false;yield*go(128,240.4);yield*go(137.5,238);yield*enter(0);},
    *leave(){yield*exit(0,pick([0,1,2,3]));yield*both(go(126,240.4),shut(0));yield*go(114,238);who.behind=true;who.hid=true;yield*go(86,237);yield*go(75.5,241);who.moving=false;yield*wait(.35);
      for(const y of RISE.slice().reverse()){who.y=y;yield;}who=null;yield*wait(.6);car.on=1;car.beam=.6;yield;car.beam=1;yield*wait(.6);car.brake=1;yield*wait(.35);car.rev=1;yield*wait(.5);car.brake=0;
      // backs away at a walking pace that builds for two seconds and then holds; out of sight, it turns: its lights swing round and go
      for(let i=1,far=kFar();car.k<far;i++){car.k+=.0072*Math.min(1,i/24);yield;}
      for(let i=1;i<=5;i++){car.sl=-.27+.094*i;yield;}for(const q of[.8,.5,.25]){car.beam=q;yield;}car=null;}
  };
  // a piece is left out where the page's own buttons or the edge of the screen hide its stage
  function seen(x,y,w,h){let n=0,ok=0;for(let j=0;j<6;j++)for(let i=0;i<8;i++){const X=L.x0+x+(i+.5)*w/8,Y=L.y0+y+(j+.5)*h/6;n++;if(X>=0&&X<L.W&&Y>=0&&Y<L.H&&!L.over.some(r=>X>=r[0]&&X<r[2]&&Y>=r[1]&&Y<r[3]))ok++;}return ok/n;}
  function fits(n){L.over=L.cover();const d=seen(131,214,20,27)>.8;if(n==='walkin'||n==='walkout')return d&&seen(152,224,32,22)>.75;
    return(n==='arrive')===!car&&d&&seen(74,222,56,19)>.85&&seen(57,228,54,24)>.85&&seen(10,238,46,34)>.8;}
  let opens=null,met=false,piece=null,nextAt=sec(5),last='';
  function choose(){const all=['walkin','walkout','leave','leave','arrive','arrive','arrive'].filter(n=>n!==last&&fits(n));if(!all.length){last='';return;}last=pick(all);piece=PIECE[last]();}
  function lot(){if(opens!==null){if(now<12)return;const n=opens;opens=null;if(n&&fits(n)){last=n;piece=PIECE[n]();}}if(!piece){if(now<nextAt)return;nextAt=now+sec(rnd(10,20));choose();if(!piece)return;}
    markCar();markWho();if(piece.next().done){piece=null;nextAt=now+sec(rnd(10,20));}markCar();markWho();}

  // ---- the LANES tube stutters now and then, as it always has
  let lanesAt=sec(6),lanesI=0;const STUT=[1,0,0,0,1];
  function lanes(){if(now<lanesAt)return;if(!lanesI&&piece){lanesAt=now+sec(2);return;}const r=L.title,o=lanesI<STUT.length?STUT[lanesI]:0;if(r)L.ctx.putImageData(o?L.off:L.on,0,0,r[0],r[1],r[2],r[3]);if(lanesI++>=STUT.length){lanesI=0;lanesAt=now+sec(rnd(8,17));}}

  function flush(){for(const[x,y,w,h]of dirty){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(L.base,-L.x0,-L.y0);drawWindows();drawDoor();drawLot();g.restore();}dirty=[];}
  function tick(){now++;g=L.ctx;g.save();g.translate(L.x0,L.y0);if(now%3===0)water();if(now%2===0){sign();stars();}windows();lot();flush();g.restore();lanes();}
  function whole(){g=L.ctx;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.save();g.translate(L.x0,L.y0);lake={};glow={};sky={};dirty=[[-L.x0,-L.y0,L.W,L.H]];flush();water();sign();stars();g.restore();}

  function run(){clearTimeout(timer);if(!L||still||manual||document.hidden)return;timer=setTimeout(()=>{tick();run();},TICK);}
  document.addEventListener('visibilitychange',run);
  const api={
    // where the picture sits now: ctx, the two still frames (LANES lit, LANES dark) as ImageData, the picture, W, H, x0, y0, and cover(): the buttons' boxes in canvas pixels
    lay(o){if(!sheet.naturalWidth)return false;L=o;const[pc,pg]=mk(192,344);pg.drawImage(o.picture,0,0);
      for(const n of['plateW','plateL']){const a=AT[n];pg.drawImage(sheet,a[0],a[1],a[2],a[3],a[4],a[5],a[2],a[3]);}
      if(!pic){const d=pg.getImageData(0,0,192,344).data;pic=new Uint32Array(192*344);for(let i=0;i<pic.length;i++)pic[i]=(d[i*4]<<16)|(d[i*4+1]<<8)|d[i*4+2];readSign();
        lit=recolour(pc,swap('ab rL bt te ec pc yM MR Ro TY Yv iy Lp ga'));spill=recolour(pc,swap('Yv pc'));spillHot=recolour(pc,swap('Yv pc rO ar'));lit2=recolour(pc,swap('ar rO bt te ec pc Lp'));dark=recolour(pc,swap('aD tb YL rg ba et pt TL vY Lb'));}
      const[bc,bg]=mk(o.W,o.H);bg.putImageData(o.on,0,0);
      for(const n of['plateW','plateL']){const a=AT[n];bg.drawImage(sheet,a[0],a[1],a[2],a[3],a[4]+o.x0,a[5]+o.y0,a[2],a[3]);}
      bg.fillStyle='#'+HEX.w;bg.fillRect(o.x0+72,o.y0+172,54,8);L.base=bc;
      // the box the two frames differ in: the LANES tube
      const A=o.on.data,B=o.off.data;let a=1e9,b=1e9,c=-1,e=-1;for(let y=0;y<o.H;y++)for(let x=0;x<o.W;x++){const i=(y*o.W+x)*4;if(A[i]!==B[i]||A[i+1]!==B[i+1]||A[i+2]!==B[i+2]){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y;}}
      L.title=c<0?null:[a,b,c-a+1,e-b+1];lanesI=0;lanesAt=Math.max(lanesAt,now+12);
      // the first thing anyone sees: a car pulls in (its space is empty when the page opens), or where there is no room for one, someone walks in
      if(!met&&!still){met=true;const c=car;car=null;if(fits('arrive'))opens='arrive';else{car=c;opens='walkin';}}met=true;
      if(!still)whole();run();return true;},
    still(v){still=v;if(!v&&L)whole();run();},
    step(ms){manual=true;clearTimeout(timer);left+=ms;while(left>=TICK-.01){left-=TICK;tick();}return now;},
    play(n){if(!PIECE[n]||!L)return false;opens=null;markCar();markWho();door[0]=door[1]=0;mark(102,213,50,43);who=null;car=n==='arrive'?null:{k:1,hue:car&&car.k===1?car.hue:0};last=n;piece=PIECE[n]();markCar();g=L.ctx;g.save();g.translate(L.x0,L.y0);flush();g.restore();return true;},
    ready:new Promise(r=>{sheet.onload=()=>r(true);sheet.onerror=()=>r(false);sheet.src=SHEET;})
  };
  window.COVERALIVE={step:api.step,play:api.play,at:()=>L&&{x0:L.x0,y0:L.y0}};
  return api;
})();
