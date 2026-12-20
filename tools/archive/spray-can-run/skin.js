// ---------- Spray Can Street skin (labs/spray-can-run, 12 December 2026) ----------
// Josh, 12 December, 19:23: "Might as well try to give spray can a bit more for Longer test." The real game (labs/grown-pins) drawn in the
// Spray Can Street look of labs/archive/spray-can/, a full run. Built by tools/spray-can-run/build.js: the page is a copy of Grown pins with this
// script appended, so the rules, the throw and the shop's behaviour are the game's. Only the drawing changes.
// The lane: a smooth canvas (#skin) under the game's pixel canvas, in the same box and the same 180x300 coordinates, drawn at the screen's
// resolution. The game's camera is kept (the lab's ?cam=game), and the lane is not tilted, so every touch lands where it always has.
// What still draws in pixels, on top: the first-run tour's marks and the lane effects of pin rules (they are many; a later round if the look stays).
(function(){
'use strict';
const K0='#141018',WH='#fffdf4',MAG='#ff2d8a',LIME='#b8ff2e',CYAN='#1fd6ff',YEL='#ffe600',RED='#ff3b3b',GRY='#2e2838';
const FONT="'Bungee','Archivo Black','Arial Black',Impact,sans-serif";
window.SPRAY={K0,WH,MAG,LIME,CYAN,YEL,RED,FONT};
if(typeof window.Path2D==='undefined'||!document.getElementById('skin'))return;   // no smooth canvas here (the jsdom tests): the page plays as the game, unskinned
document.body.dataset.skin='spray';
const sk=document.getElementById('skin'),sc=sk.getContext('2d');
let SKW=0,SKH=0,SKD=0;
function syncSkin(){const w=cv.offsetWidth,h=cv.offsetHeight,d=Math.min(3,window.devicePixelRatio||1);
  sk.style.left=cv.offsetLeft+'px';sk.style.top=cv.offsetTop+'px';
  if(w!==SKW||h!==SKH||d!==SKD){SKW=w;SKH=h;SKD=d;sk.style.width=w+'px';sk.style.height=h+'px';sk.width=Math.max(1,Math.round(w*d));sk.height=Math.max(1,Math.round(h*d));HALLK='';}}
const S=()=>SKW/LW*SKD;   // skin pixels per game pixel
// the camera: the lab's flatter one by default, so the back rows stay big (labs/spray-can); ?cam=game keeps the game's own depth.
// Only the projection changes: the lane, the ball and the pins are where they were in lane units, the three touch bands are the same stretches of lane.
const CAMG=/[?&]cam=game\b/.test(location.search);
if(!CAMG){const D=1355.6,C=407040,B=70-C/(D-G.BACK),A=482;
  Object.assign(CAM.lane,{proj(x,y){const z=D-y;return{X:90+(x-180)*A/z,Y:B+C/z,k:A/z};},
    inv(px,py){const z=C/(py+.5-B);return{x:180+(px+.5-90)*z/A,y:D-z,k:A/z};},
    band(Y){const y=D-C/(Y+.5-B);return y>449.6?'ball':y>270.1?'bend':'aim';}});}

// ---------- shapes ----------
const clampV=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=t=>t<0?0:t>1?1:t*t*(3-2*t);
function rr(q,x,y,w,h,r){q.beginPath();q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);q.closePath();}
// the pin's profile (labs/spray-can): t 0 at the base, 1 at the top
const PP=[[0,.60],[.05,.78],[.16,.96],[.27,1],[.39,.9],[.51,.67],[.61,.47],[.68,.41],[.75,.44],[.83,.53],[.9,.55],[.955,.46],[.985,.28],[1,0]];
function sprof(t){let i=0;while(i<PP.length-2&&PP[i+1][0]<t)i++;const a=PP[Math.max(0,i-1)],b=PP[i],c2=PP[i+1],d=PP[Math.min(PP.length-1,i+2)],u=(t-b[0])/(c2[0]-b[0]);
  const cr=(a,b,c,d)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);return Math.max(0,cr(a[1],b[1],c2[1],d[1]));}
const pl=a=>'M'+a.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L')+'Z';
function outline(h,w){const N=40,R=[],L=[];for(let k=0;k<=N;k++){const t=k/N;R.push([sprof(t)*w,-t*h]);L.push([-sprof(t)*w,-t*h]);}return pl(R.concat(L.reverse()));}
function shadeP(h,w){const N=30,R=[],L=[];for(let k=0;k<=N;k++){const t=k/N;R.push([sprof(t)*w*1.2,-t*h]);L.push([sprof(t)*w*(.12+.3*Math.sin(t*Math.PI)),-t*h]);}return pl(R.concat(L.reverse()));}
function bandP(h,w,t0,t1){const N=8,A=[];for(let k=0;k<=N;k++){const t=t0+(t1-t0)*k/N;A.push([sprof(t)*w*1.2,-t*h]);}for(let k=N;k>=0;k--){const t=t0+(t1-t0)*k/N;A.push([-sprof(t)*w*1.2,-t*h]);}return pl(A);}
function shineP(h,w){const N=14,A=[];for(let k=0;k<=N;k++){const t=.3+.6*k/N;A.push([-sprof(t)*w*.62,-t*h]);}for(let k=N;k>=0;k--){const t=.3+.6*k/N;A.push([-sprof(t)*w*.4,-t*h]);}return pl(A);}
const PIN_O=new Path2D(outline(100,20.5)),PIN_S=new Path2D(shadeP(100,20.5)),PIN_SH=new Path2D(shineP(100,20.5)),PIN_B=new Path2D(bandP(100,20.5,.64,.73)),
  PIN_TOP=new Path2D(bandP(100,20.5,.5,1.01)),PIN_BOT=new Path2D(bandP(100,20.5,-.01,.5));
const PIN_BANDS=[[.6,.66],[.67,.73],[.74,.8]].map(([a,b])=>new Path2D(bandP(100,20.5,a,b)));

// a pin's colours: its material's tones (the game's PMAT), or its type's palette; a pair is split, the first rule on top
const LOOKC={};
function partLook(k){const m=(typeof MATK==='function'&&MATK(k))||POWN[k];
  if(m&&PMAT[m]){const M=PMAT[m],R=M.r;return{b:R.l,s:R.d,h:R.w,fl:M.fl||null};}
  const P=PAL[k];if(P)return{b:P.l,s:P.d,h:P.w,band:P.R};
  return{b:WH,s:'#c6bff0',h:null,band:RED};}
function pinLook(kind){kind=kind||'p5';if(LOOKC[kind])return LOOKC[kind];let L;
  if(kind==='p5'||kind==='plain')L={a:{b:WH,s:'#c6bff0',h:null},band:RED};
  else{const ks=kind.split('+');L={a:partLook(ks[0])};if(ks[1])L.b=partLook(ks[1]);else if(!POWN[kind]&&L.a.band)L.band=L.a.band;if(kind==='glass')L.glass=1;}
  return LOOKC[kind]=L;}
// one pin standing (or lying, o.rot) at X,Y (its foot), H tall; q is any 2D context in the game's pixel units
function spPin(q,X,Y,H,kind,o){o=o||{};const L=pinLook(kind),s=H/100;q.save();q.translate(X,Y);if(o.rot)q.rotate(o.rot);q.scale(s*(o.sx||1),s);if(o.a!==undefined)q.globalAlpha*=clampV(o.a,0,1);
  const part=(P,lk,clip)=>{q.save();if(clip)q.clip(clip);q.fillStyle=lk.b;q.fill(P);q.save();q.clip(P);q.fillStyle=lk.s;q.globalAlpha*=.62;q.fill(PIN_S);q.restore();
    if(lk.h){q.save();q.clip(P);q.fillStyle=lk.h;q.globalAlpha*=.8;q.fill(PIN_SH);q.restore();}
    if(lk.fl){q.save();q.clip(P);[[-7,-40,0],[6,-62,1],[-3,-84,2],[8,-28,1],[-9,-70,0]].forEach(([x,y,i])=>{q.fillStyle=lk.fl[i%lk.fl.length];q.beginPath();q.arc(x,y,3.4,0,7);q.fill();});q.restore();}
    q.restore();};
  if(L.glass){q.globalAlpha*=.8;}
  if(L.b){q.save();q.clip(PIN_O);part(PIN_O,L.a,PIN_TOP);part(PIN_O,L.b,PIN_BOT);q.restore();
    q.save();q.clip(PIN_O);q.strokeStyle=K0;q.lineWidth=3.2;q.beginPath();q.moveTo(-30,-50);q.lineTo(30,-50);q.stroke();q.restore();}
  else part(PIN_O,L.a,null);
  if(L.band){q.save();q.clip(PIN_O);q.fillStyle=L.band;q.fill(PIN_B);q.restore();}
  const pw=o.pw||[];if(pw.length){q.save();q.clip(PIN_O);pw.slice(0,3).forEach((k,i)=>{const P=POWERS[k];q.fillStyle=P&&P.c?P.c[0]:YEL;q.fill(PIN_BANDS[i]);});q.restore();}
  if(o.glow){q.lineWidth=(o.glow+2.6)/s;q.strokeStyle=o.glowCol||YEL;q.lineJoin='round';q.stroke(PIN_O);}
  q.lineWidth=(o.lw||1.15)/s;q.strokeStyle=K0;q.lineJoin='round';q.stroke(PIN_O);q.restore();}
const pinH=k=>(CAMG?56:68)*k;   // drawn height in game pixels, with depth as in the lab (the belly is the sim's 28 lane units wide)
// a worth: a sticker slapped on, a little crooked; 4 and 8 yellow, 16 and up magenta; on the red-line row the backing is red
function sticker(q,X,Y,txt,o){o=o||{};const h=o.h||8.5,v=o.v||0;q.font=`${(h*.78).toFixed(2)}px ${FONT}`;const tw=q.measureText(txt).width,w=Math.max(h*1.02,tw+h*.5);
  const face=o.face||(v>=16?MAG:v>=4?YEL:WH),ink=o.ink||(v>=16?WH:K0);
  q.save();q.translate(X,Y);q.rotate(o.rot||0);if(o.sc)q.scale(o.sc,o.sc);if(o.a!==undefined)q.globalAlpha*=clampV(o.a,0,1);
  rr(q,-w/2-.4,-h/2-.2,w+(o.back===RED?3:2.2),h+(o.back===RED?3:2.2),h*.32);q.fillStyle=o.back||K0;q.fill();
  rr(q,-w/2,-h/2,w,h,h*.26);q.fillStyle=face;q.fill();q.lineWidth=.6;q.strokeStyle=K0;q.stroke();
  q.fillStyle=ink;q.textAlign='center';q.textBaseline='middle';q.fillText(txt,0,h*.06);q.restore();}
function ballDraw(q,X,Y,r,roll,col){q.save();q.fillStyle='rgba(20,16,24,.5)';q.beginPath();q.ellipse(X+r*.35,Y,r*1.05,r*.28,0,0,7);q.fill();
  const cy=Y-r*.92;q.beginPath();q.arc(X,cy,r,0,7);q.fillStyle=col||CYAN;q.fill();q.save();q.clip();q.strokeStyle='rgba(20,30,120,.45)';q.lineWidth=r*.7;q.beginPath();q.arc(X-r*.4,cy-r*.4,r*1.3,0,7);q.stroke();q.restore();
  q.strokeStyle='#fff';q.lineWidth=Math.max(.8,r*.16);q.lineCap='round';q.beginPath();q.arc(X,cy,r*.68,3.5,4.3);q.stroke();
  q.save();q.translate(X,cy);q.rotate(.66+(roll||0));q.fillStyle=K0;for(const [hx,hy,s] of [[.13,-.78,1],[.48,-.74,1],[.32,-.42,1.15]]){q.beginPath();q.ellipse(hx*r,hy*r,.11*r*s,.135*r*s,0,0,7);q.fill();}q.restore();
  q.beginPath();q.arc(X,cy,r,0,7);q.strokeStyle=K0;q.lineWidth=1.3;q.stroke();q.restore();}
// the boss's mop bucket, cel shaded: a grey pail with a yellow band, the mop's handle out of it
function bucketDraw(q,X,Y,k,a){q.save();if(a!==undefined)q.globalAlpha*=a;const w=9*k/.33,h=13*k/.33;
  q.fillStyle='rgba(20,16,24,.45)';q.beginPath();q.ellipse(X+1,Y+.5,w*.75,w*.22,0,0,7);q.fill();
  q.lineJoin='round';q.lineCap='round';q.strokeStyle=K0;
  q.lineWidth=2.6;q.beginPath();q.moveTo(X+w*.1,Y-h*.8);q.lineTo(X-w*.5,Y-h*2);q.stroke();q.strokeStyle=YEL;q.lineWidth=1.3;q.stroke();
  q.beginPath();q.moveTo(X-w*.5,Y-h);q.lineTo(X+w*.5,Y-h);q.lineTo(X+w*.4,Y);q.lineTo(X-w*.4,Y);q.closePath();q.fillStyle='#9aa4b4';q.fill();
  q.save();q.clip();q.fillStyle='#6a7486';q.fillRect(X+w*.1,Y-h-1,w,h+2);q.fillStyle=YEL;q.fillRect(X-w,Y-h*.62,w*2,h*.2);q.restore();
  q.strokeStyle=K0;q.lineWidth=1.1;q.stroke();
  q.fillStyle='#e8e0cc';q.beginPath();q.ellipse(X,Y-h,w*.5,w*.16,0,0,7);q.fill();q.stroke();q.restore();}

// ---------- the hall: one look per level, a little later in the day each game ----------
const LEVELS=[
  {name:'afternoon',wall:'#5c6a86',wallD:'#46526c',floor:'#2b2f44',gut:'#23263a',lane:'#ffc24a',laneS:'#f5a23c',deck:'#f39a3a',deckS:'#e27a34',arrow:MAG,
   sky:[['#3a8adf','#5aa8ef','#86c4f4','#b4dcf8','#e2f2fb'],['#5a2a8a','#b8327a','#ff5a5a','#ff9a3a','#ffd84a'],['#24184e','#4a2484','#9a2e7c','#f2505a','#ff8a3a']],sun:[[YEL,.3],[YEL,.62],['#ff9a3a',.92]],city:'#2b1c44'},
  {name:'dusk',wall:'#55607e',wallD:'#414b66',floor:'#272a40',gut:'#202336',lane:'#ffba42',laneS:'#f29a38',deck:'#f08f36',deckS:'#dc7032',arrow:MAG,
   sky:[['#5a2a8a','#b8327a','#ff5a5a','#ff9a3a','#ffd84a'],['#24184e','#4a2484','#9a2e7c','#f2505a','#ff8a3a'],['#120c2e','#24184e','#4a2484','#7a2a6c','#c23a5a']],sun:[[YEL,.7],['#ff9a3a',.92],['#ff5a5a',1.1]],city:'#22163a',lit:1},
  {name:'after hours',wall:'#2a2448',wallD:'#1f1a38',floor:'#120e1c',gut:'#100c1a',lane:'#b18cff',laneS:'#9a72f2',deck:'#9468ee',deckS:'#7a52d8',arrow:LIME,night:1},
  {name:'last call',wall:'#16304a',wallD:'#0f2438',floor:'#0a1420',gut:'#08101a',lane:'#1fd6ff',laneS:'#14b4e0',deck:'#12a6d8',deckS:'#0d86b8',arrow:YEL,stars:1}];
let HALLK='',HALLC=null;
function levelOf(){const gi=run?run.game:0;return{L:Math.floor(gi/3),s:gi%3};}
function hallSkin(cm){const {L,s}=levelOf(),D=LEVELS[L%LEVELS.length],key=[SKW,SKH,SKD,cm.id,L,s].join();if(key===HALLK&&HALLC)return HALLC;HALLK=key;
  const k=document.createElement('canvas');k.width=sk.width;k.height=sk.height;const q=k.getContext('2d');q.setTransform(S(),0,0,S(),0,0);drawHall(q,cm,D,s);return HALLC=k;}
function quad(q,cm,x0,x1,y0,y1){const a=cm.proj(x0,y0),b=cm.proj(x1,y0),d=cm.proj(x1,y1),e=cm.proj(x0,y1);q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.lineTo(d.X,d.Y);q.lineTo(e.X,e.Y);q.closePath();}
function drawHall(q,cm,D,s){const lane=cm.id==='lane',py=cm.proj(0,G.BACK).Y;
  q.fillStyle=K0;q.fillRect(0,0,LW,LH);
  if(lane){q.fillStyle=D.wall;q.fillRect(0,0,LW,py-9);
    q.strokeStyle=D.wallD;q.lineWidth=.9;for(let y=6;y<py-12;y+=7){q.beginPath();q.moveTo(0,y);q.lineTo(LW,y);q.stroke();}
    const wx0=34,wx1=146,wt=6,wb=Math.min(44,py-16);
    q.save();q.beginPath();q.rect(wx0,wt,wx1-wx0,wb-wt);q.clip();q.translate(wx0,wt);q.scale((wx1-wx0)/194,(wb-wt)/48);
    if(D.night)neon(q);else if(D.stars)stars(q,s);else{const sky=D.sky[s]||D.sky[0];sky.forEach((col,i)=>{q.fillStyle=col;q.fillRect(0,48*i/5,194,48/5+1);});
      const sn=D.sun[s]||D.sun[0];q.fillStyle=sn[0];q.strokeStyle=K0;q.lineWidth=2.5;q.beginPath();q.arc(124,48*sn[1],15,0,7);q.fill();q.stroke();skyline(q,D,s);}
    q.restore();
    q.strokeStyle=K0;q.lineWidth=2;q.strokeRect(wx0,wt,wx1-wx0,wb-wt);q.beginPath();q.moveTo((wx0+wx1)/2,wt);q.lineTo((wx0+wx1)/2,wb);q.stroke();
    piece(q,4,34,.24,D);piece(q,152,36,.22,D);
    q.fillStyle=K0;q.fillRect(0,py-9,LW,9);}
  q.fillStyle=D.floor;q.fillRect(0,py,LW,LH-py);
  q.strokeStyle=K0;q.lineWidth=1.4;q.beginPath();q.moveTo(0,py);q.lineTo(LW,py);q.stroke();
  const ly=LINEY(),end=G.FOUL+40;
  quad(q,cm,G.WL,G.WR,G.BACK,end);q.fillStyle=D.gut;q.fill();q.strokeStyle=K0;q.lineWidth=1.3;q.stroke();
  quad(q,cm,G.L,G.R,G.BACK,end);q.fillStyle=D.lane;q.fill();
  quad(q,cm,232,G.R,G.BACK,end);q.fillStyle=D.laneS;q.fill();
  quad(q,cm,G.L,G.R,G.BACK,ly-10);q.fillStyle=D.deck;q.fill();
  quad(q,cm,232,G.R,G.BACK,ly-10);q.fillStyle=D.deckS;q.fill();
  quad(q,cm,92,104,ly+20,end);q.fillStyle='rgba(255,255,255,.3)';q.fill();
  quad(q,cm,G.L,G.R,G.BACK,end);q.strokeStyle=K0;q.lineWidth=1.6;q.lineJoin='round';q.stroke();
  for(const x of [96,138,180,222,264]){const a=cm.proj(x,436),b=cm.proj(x-7,458),d=cm.proj(x+7,458);q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.lineTo(d.X,d.Y);q.closePath();q.fillStyle=D.arrow;q.fill();q.strokeStyle=K0;q.lineWidth=.9;q.stroke();}
  // the foul line
  quad(q,cm,G.L,G.R,G.FOUL-2,G.FOUL+2);q.fillStyle=K0;q.fill();}
function skyline(q,D,s){const B=[[0,22,14],[20,16,24],[34,26,18],[58,14,30],[70,30,12],[98,22,22],[118,24,16],[140,12,32],[150,28,20],[176,22,11]],yb=48;
  q.fillStyle=D.city;q.strokeStyle=K0;q.lineWidth=2;q.lineJoin='round';
  q.beginPath();q.moveTo(0,yb+2);for(const [x,w,h] of B){q.lineTo(x,yb-h);q.lineTo(x+w,yb-h);}q.lineTo(198,yb+2);q.closePath();q.fill();q.stroke();
  const tx=40,ty=yb-18;q.beginPath();q.moveTo(tx+2,ty);q.lineTo(tx+3,ty-6);q.moveTo(tx+12,ty);q.lineTo(tx+11,ty-6);q.stroke();
  q.beginPath();q.rect(tx,ty-14,14,8);q.fill();q.stroke();q.beginPath();q.moveTo(tx-1,ty-14);q.lineTo(tx+7,ty-19);q.lineTo(tx+15,ty-14);q.closePath();q.fill();q.stroke();
  const ax=146,ay=yb-32;q.beginPath();q.moveTo(ax,ay);q.lineTo(ax,ay-14);q.moveTo(ax-4,ay-10);q.lineTo(ax+4,ay-10);q.stroke();
  if(D.lit||s>=1){q.fillStyle=YEL;for(const [x,y] of [[24,-16],[24,-10],[62,-24],[62,-14],[104,-12],[122,-10],[154,-8],[182,-6]].slice(0,D.lit?8:4+s*2))q.fillRect(x,yb+y,3,3);}}
function neon(q){q.fillStyle='#1d1640';q.fillRect(0,0,194,48);const yt=0,yb=48,x1=194;
  q.fillStyle='#2c2058';q.strokeStyle=K0;q.lineWidth=2;q.beginPath();q.moveTo(0,yb);q.lineTo(0,yt+16);q.lineTo(34,yt+16);q.lineTo(34,yt+6);q.lineTo(108,yt+6);q.lineTo(108,yt+20);q.lineTo(150,yt+20);q.lineTo(150,yt+4);q.lineTo(x1,yt+4);q.lineTo(x1,yb);q.closePath();q.fill();q.stroke();
  const glow=(d,col)=>{q.lineCap='round';q.lineJoin='round';q.strokeStyle=K0;q.lineWidth=6;d();q.stroke();q.strokeStyle=col;q.lineWidth=3;d();q.stroke();};
  glow(()=>{q.beginPath();const ox=20,oy=yb-7,h=32,w=6.5;for(let i=0;i<=24;i++){const t=i/24;q.lineTo(ox+sprof(t)*w,oy-t*h);}for(let i=24;i>=0;i--){const t=i/24;q.lineTo(ox-sprof(t)*w,oy-t*h);}q.closePath();},MAG);
  glow(()=>{q.beginPath();q.rect(52,yt+14,40,24);},CYAN);
  q.strokeStyle=YEL;q.lineWidth=3;q.beginPath();q.moveTo(59,yt+22);q.lineTo(85,yt+22);q.moveTo(59,yt+30);q.lineTo(78,yt+30);q.stroke();
  glow(()=>{q.beginPath();q.moveTo(122,yb-10);q.lineTo(132,yb-28);q.lineTo(142,yb-10);q.lineTo(152,yb-28);q.lineTo(162,yb-10);q.lineTo(172,yb-28);},LIME);
  q.fillStyle='#0e0a1c';q.fillRect(0,yb-6,x1,6);}
function stars(q,s){q.fillStyle='#0a0f2a';q.fillRect(0,0,194,48);let h=7;const rnd=()=>(h=(h*9301+49297)%233280)/233280;
  for(let i=0;i<40;i++){q.fillStyle=i%5?WH:i%2?CYAN:YEL;const x=rnd()*194,y=rnd()*40,r=i%7?1:2;q.fillRect(x,y,r,r);}
  q.fillStyle='#e8ecff';q.strokeStyle=K0;q.lineWidth=2.5;q.beginPath();q.arc(150-s*30,14+s*6,11,0,7);q.fill();q.stroke();q.fillStyle='#0a0f2a';q.beginPath();q.arc(156-s*30,11+s*6,9,0,7);q.fill();
  q.fillStyle='#14203c';q.strokeStyle=K0;q.lineWidth=2;q.beginPath();q.moveTo(0,48);q.lineTo(0,38);q.lineTo(40,30);q.lineTo(70,40);q.lineTo(110,28);q.lineTo(150,38);q.lineTo(194,32);q.lineTo(194,48);q.closePath();q.fill();q.stroke();}
function piece(q,x,y,s,D){const c1=D.night||D.stars?LIME:MAG,c2=D.night||D.stars?CYAN:YEL,c3=D.night||D.stars?MAG:CYAN;q.save();q.translate(x,y);q.scale(s,s);q.strokeStyle=K0;q.lineWidth=3.2;q.lineJoin='round';
  const P=(d,f)=>{const p=new Path2D(d);q.fillStyle=f;q.fill(p);q.stroke(p);};
  P('M4 50L40 30L34 14L96 40L36 74L40 58L8 70Z',c1);P('M14 22L18 0L30 12L40 -6L50 12L62 0L64 22Z',c2);
  for(const [cx,cy] of [[18,0],[40,-6],[62,0]]){q.beginPath();q.arc(cx,cy,3.5,0,7);q.fillStyle=c3;q.fill();q.stroke();}
  q.restore();}

// ---------- the lane, every frame ----------
function lying(cm,p){const a=p.ang||0,b=cm.proj(p.x,p.y),h=cm.proj(p.x+Math.cos(a)*30,p.y+Math.sin(a)*30);return Math.atan2(h.Y-b.Y,h.X-b.X)+Math.PI/2;}
function pinAt(q,cm,p,o){o=o||{};const s=cm.proj(p.x,p.down?p.y:(typeof pinY==='function'?pinY(p):p.y)),H=pinH(s.k);let X=s.X;
  if(p.shk!==undefined&&!still&&lastT-p.shk<160&&!p.down)X+=Math.floor((lastT-p.shk)/40)%2?.6:-.6;
  const a=(p.alpha!==undefined&&p.alpha<1?Math.max(0,p.alpha):1)*(o.a===undefined?1:o.a);
  if(p.down){spPin(q,X,s.Y-1.5,H*.85,p.kind,{rot:lying(cm,p),a,pw:pwOf(p.item)});return{X,Y:s.Y,H};}
  if(p.bolt){q.save();q.globalAlpha*=a;q.fillStyle='#8e98aa';q.strokeStyle=K0;q.lineWidth=.7;rr(q,X-7,s.Y-1.2,14,3.6,1.2);q.fill();q.stroke();q.fillStyle=WH;q.fillRect(X-5.5,s.Y,1.6,1.6);q.fillRect(X+4,s.Y,1.6,1.6);q.restore();}
  if(!o.noShadow){q.save();q.globalAlpha*=a*.9;q.fillStyle='rgba(20,16,24,.4)';q.beginPath();q.ellipse(X+H*.09,s.Y,H*.22,H*.06,0,0,7);q.fill();q.restore();}
  spPin(q,X,s.Y,H,p.kind,{a,pw:pwOf(p.item),glow:o.glow,glowCol:o.glowCol});
  if(p.bolt){q.fillStyle='#5e687a';q.strokeStyle=K0;q.lineWidth=.5;q.fillRect(X-3.6,s.Y-3,7.2,1.6);q.strokeRect(X-3.6,s.Y-3,7.2,1.6);}
  const arcs=p.shield>0&&!p.broke?Math.min(3,p.shield):0;
  for(let i=0;i<arcs;i++){q.save();q.globalAlpha*=a;q.lineCap='round';q.strokeStyle=K0;q.lineWidth=1.8;q.beginPath();q.ellipse(X,s.Y-H*.9,5+2*i,3+2*i,0,Math.PI*1.08,Math.PI*1.92);q.stroke();q.strokeStyle='#e8eef8';q.lineWidth=.8;q.stroke();q.restore();}
  return{X,Y:s.Y,H};}
function worth(q,cm,p,X,Y,H){const pv=p.show!==undefined?p.show:p.v;if(p.down||p.broke||pv<=1||g.mode==='roll'||g.mode==='settle')return;
  const red=p.k===LK()||p.stand,tn=typeof fxTint==='function'?fxTint(p):null;
  sticker(q,X,Y-H*.58,String(pv),{v:pv,h:clampV(6+H*.12,7.6,10.4),rot:p.id%2?.07:-.07,back:red?RED:K0,face:tn||undefined});   // on the belly, as in the lab: it never covers the row behind
  if(red&&g.mode==='aim'){const bl=Math.floor(lastT/260)%2;q.fillStyle=bl?RED:'#a8231a';q.fillRect(X-4.5,Y+1.6,9,1.2);}}
function drawAim(q,cm,act){const al=k=>act&&act!==k?.35:1,lane=cm.id==='lane';
  if(g.last&&g.last.length>1){q.save();q.globalAlpha=.45;q.strokeStyle=WH;q.lineWidth=.8;q.setLineDash([1.5,2.5]);q.beginPath();g.last.forEach((p,i)=>{const s=cm.proj(p.x,p.y);i?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y);});q.stroke();q.restore();}
  const p=makePath(g.sx,g.ex,g.bend);
  // the path in front of the ring: dashes, black under white
  q.save();q.beginPath();let n=0;for(const pt of p.pts){if(pt.y<G.EY)break;const s=cm.proj(pt.x,pt.y);n++?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y);}
  q.lineCap='round';q.strokeStyle=K0;q.lineWidth=2.2;q.setLineDash([3,3.5]);q.stroke();q.strokeStyle=WH;q.lineWidth=1.05;q.stroke();q.restore();
  // past the ring: the ball's width to the first thing it touches, then (Josh, 16:35) its dotted path on to where it ends
  const A=aimReach(p),P=A.pts;AIMHIT=A.at||null;AIMPIN=A.hit&&A.hit.item?A.hit:null;
  if(P.length>1){const edge=sg=>P.map((pt,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y)||1;return cm.proj(pt.x-(b.y-a.y)/l*RB*sg,pt.y+(b.x-a.x)/l*RB*sg);});
    const L=edge(-1),R=edge(1);q.beginPath();L.forEach((s,i)=>i?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y));R.reverse().forEach(s=>q.lineTo(s.X,s.Y));q.closePath();q.fillStyle='rgba(255,253,244,.3)';q.fill();
    if(PATHFULL){q.save();q.beginPath();P.forEach((pt,i)=>{const s=cm.proj(pt.x,pt.y);i?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y);});q.strokeStyle=WH;q.globalAlpha=.8;q.lineWidth=.9;q.setLineDash([1,2.4]);q.lineCap='round';q.stroke();q.restore();
      if(!A.hit){const e=P[P.length-1],s=cm.proj(e.x,Math.max(G.BACK,e.y));q.strokeStyle=K0;q.lineWidth=2;q.beginPath();q.moveTo(s.X-2.4,s.Y-2.4);q.lineTo(s.X+2.4,s.Y+2.4);q.moveTo(s.X+2.4,s.Y-2.4);q.lineTo(s.X-2.4,s.Y+2.4);q.stroke();q.strokeStyle=WH;q.lineWidth=.9;q.stroke();}}}
  // the aim ring
  const a=cm.proj(g.ex,G.EY+(lane?24:34)),rx=lane?9:6,ry=lane?3.4:6;q.save();q.globalAlpha=al('aim');
  if(act==='aim'){q.strokeStyle=WH;q.lineWidth=1;q.beginPath();q.ellipse(a.X,a.Y,rx+3,ry+2,0,0,7);q.stroke();}
  q.beginPath();q.ellipse(a.X,a.Y,rx,ry,0,0,7);q.strokeStyle=K0;q.lineWidth=3.4;q.stroke();q.strokeStyle=LIME;q.lineWidth=1.7;q.stroke();q.restore();
  const aimPos={X:Math.round(a.X),Y:Math.round(a.Y),rx};
  return aimPos;}
function drawBend(q,cm,act){const al=k=>act&&act!==k?.35:1,s=cm.proj(g.bx,HY.bend),X=s.X,Y=s.Y,r=5.4;q.save();q.globalAlpha=al('bend');
  if(act==='bend'){q.strokeStyle=WH;q.lineWidth=1;q.beginPath();q.arc(X,Y,9,0,7);q.stroke();}
  q.beginPath();q.moveTo(X,Y-r);q.lineTo(X+r,Y);q.lineTo(X,Y+r);q.lineTo(X-r,Y);q.closePath();q.fillStyle=LIME;q.fill();q.strokeStyle=K0;q.lineWidth=1.3;q.lineJoin='round';q.stroke();q.restore();
  return{X:Math.round(X),Y:Math.round(Y)};}
function tagLabel(q,s,x,y){sticker(q,x+s.length*2.8,y+2,s,{h:7.4,face:WH,rot:-.04});}
function redLine(q,cm){const ly=LINEY();quad(q,cm,G.L-1,G.R+1,ly-3,ly+3);q.fillStyle=RED;q.fill();q.strokeStyle=K0;q.lineWidth=.9;q.stroke();
  if(BOSS&&BOSS.lastk){const gy=ADV.BACKY+ADV.LASTK*ADV.STEP+30;q.save();q.setLineDash([3,3]);const a=cm.proj(G.L,gy),b=cm.proj(G.R,gy);q.strokeStyle='rgba(20,16,24,.6)';q.lineWidth=1.4;q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.stroke();q.restore();
    if(g.mode==='aim'&&g.frame<2&&Math.floor(lastT/400)%2===0)for(const x of [110,180,250]){const s=cm.proj(x,(gy+ly)/2);q.fillStyle=RED;q.strokeStyle=K0;q.lineWidth=.6;q.beginPath();q.moveTo(s.X,s.Y-2.6);q.lineTo(s.X+2.6,s.Y+1);q.lineTo(s.X-2.6,s.Y+1);q.closePath();q.fill();q.stroke();}}}
function closedSide(q,cm){if(!BOSS||!BOSS.side)return;const sr=startRange(),x0=BOSS.side<0?sr[1]+RB:G.L,x1=BOSS.side<0?G.R:sr[0]-RB;
  q.save();quad(q,cm,x0,x1,G.SY-30,G.FOUL);q.clip();q.fillStyle='rgba(20,16,24,.35)';q.fillRect(0,0,LW,LH);q.strokeStyle='rgba(20,16,24,.7)';q.lineWidth=2;for(let x=-300;x<300;x+=7){q.beginPath();q.moveTo(x,LH);q.lineTo(x+300,LH-300);q.stroke();}q.restore();
  const xe=BOSS.side<0?sr[1]+RB:sr[0]-RB,a=cm.proj(xe,G.SY-30),b=cm.proj(xe,G.FOUL);q.strokeStyle=K0;q.lineWidth=2.4;q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.stroke();q.strokeStyle=YEL;q.lineWidth=1;q.stroke();}
function sweepBar(q,cm,y){const sweeping=g.step&&g.step.sweep,warn=sweepWarn()||!!(TIP&&TIP.barY!==undefined);q.save();if(warn&&Math.floor(lastT/350)%2)q.globalAlpha=.6;
  const L=cm.proj(G.L+2,y),R=cm.proj(G.R-2,y),h=warn||sweeping?4.5:3;
  if(cm.id==='lane'&&!sweeping){const top=Math.max(52,L.Y-(warn?14:6));q.strokeStyle=K0;q.lineWidth=1;q.beginPath();q.moveTo(L.X+2,top);q.lineTo(L.X+2,L.Y);q.moveTo(R.X-2,top);q.lineTo(R.X-2,L.Y);q.stroke();}
  q.beginPath();q.rect(L.X,L.Y-h,R.X-L.X,h);q.save();q.clip();for(let x=L.X-h;x<R.X;x+=5){q.fillStyle=((x-L.X)/5|0)%2?(warn||sweeping?YEL:'#9a8050'):(warn||sweeping?RED:'#6a5430');q.beginPath();q.moveTo(x,L.Y);q.lineTo(x+5,L.Y);q.lineTo(x+5+h,L.Y-h);q.lineTo(x+h,L.Y-h);q.closePath();q.fill();}q.restore();
  q.strokeStyle=K0;q.lineWidth=.9;q.strokeRect(L.X,L.Y-h,R.X-L.X,h);q.restore();}
function postDraw(q,cm,p0,rise){const p=p0,s=cm.proj(p.x,p.y);
  if(BOSS&&BOSS.tent){const u=rise===undefined?1:rise;bucketDraw(q,s.X,s.Y-(1-u)*6,s.k,Math.min(1,u*1.6));return;}
  const r=Math.max(3,p.r*s.k),h=r*1.6;q.save();q.fillStyle='rgba(20,16,24,.45)';q.beginPath();q.ellipse(s.X+1,s.Y+.5,r*1.1,r*.35,0,0,7);q.fill();
  rr(q,s.X-r,s.Y-h,2*r,h+1,1.4);q.fillStyle=RED;q.fill();q.save();q.clip();q.fillStyle=WH;q.fillRect(s.X-r,s.Y-h+h*.3,2*r,h*.22);q.fillStyle='rgba(20,16,24,.25)';q.fillRect(s.X+r*.2,s.Y-h,r,h+1);q.restore();q.strokeStyle=K0;q.lineWidth=.9;q.stroke();q.restore();}
function scoreBoard(q,cm){const el=endLeft(),fl=el===1&&Math.floor(performance.now()/450)%2===0,fr=String(Math.min(ballsLeftMax(),g.frame+1)),s=liveTot()+'/'+run.target;
  sticker(q,15,16,fr,{h:11,face:fl?RED:el===1?'#ff7a5a':el===2?'#ff9a3a':el===3?YEL:LIME,ink:fl?WH:K0,rot:-.06});
  sticker(q,163,16,s.length>6?s.replace('/',' /'):s,{h:9,face:WH,rot:.05});}
const popLifeOf=v=>typeof popLife==='function'?popLife(v):.9;
function popDraw(q,cm,p){if(p.t<0)return;const a=cm.proj(p.x,p.y);
  if(p.tag){const life=.7,t=p.t;if(t>life)return;const e=1-Math.pow(1-Math.min(1,t/.3),3);sticker(q,clampV(a.X+(p.dx||0),18,162),Math.max(40,a.Y-30-6*e),p.ms,{h:9,face:K0,ink:p.col||MAG,back:p.col||MAG,a:t>life-.2?(life-t)/.2:Math.min(1,t/.06),rot:-.04});return;}
  const v=p.v,big=v>=16&&!p.neg&&!p.ms,mid=v>=4||p.neg||!!p.ms,life=popLifeOf(v),t=p.t;if(t>life)return;
  const rise=(mid?16:11)*Math.min(1,t/life*1.6),u=Math.min(1,t/.1),txt=p.ms||((p.neg?'−':'+')+v),h=big?11:mid?9.5:8.2;
  if(big&&t<.5){const r=6+t*40;q.save();q.globalAlpha=1-t*2;q.strokeStyle=YEL;q.lineWidth=1.4;q.beginPath();q.ellipse(a.X,a.Y-10,r,r*.6,0,0,7);q.stroke();q.restore();}
  sticker(q,a.X,a.Y-22-rise,txt,{h,face:p.neg?RED:big?(Math.floor(t*14)%2?WH:MAG):p.col||(mid?YEL:LIME),ink:p.neg||big&&!(Math.floor(t*14)%2)?WH:K0,back:K0,a:t>life-.25?(life-t)/.25:1,rot:-.06,sc:u<1?1.3-.3*u:1});}
const FFX=[];
function fellFx(q,cm){if(FELLV!=='drop')return;const now=performance.now();
  if(g.mode==='roll'||g.mode==='settle')for(const p of g.pins)if(p.down&&!p.gfall&&!p.spFell&&fellBig(p)){p.spFell=1;FFX.push({x:colX(p.c),y:rowY(p.k),v:p.v,t0:now});}
  for(let i=FFX.length-1;i>=0;i--){const f=FFX[i],u=(now-f.t0)/1100;if(u>=1){FFX.splice(i,1);continue;}const s=cm.proj(f.x,f.y);
    sticker(q,s.X,s.Y-24+sm(u)*12,String(f.v),{v:f.v,h:9,a:u<.25?1:1-(u-.25)/.75,rot:-.05});}}
function needle(q){const x0=20,w=140,y=285,h=7,mid=x0+w/2,half=w/2;
  q.fillStyle=K0;q.fillRect(0,y-8,LW,LH-(y-8));
  q.beginPath();q.moveTo(x0-3,y-2.5);q.lineTo(x0+w+5,y-2.5);q.lineTo(x0+w+3,y+h+2.5);q.lineTo(x0-5,y+h+2.5);q.closePath();q.fillStyle=K0;q.fill();q.strokeStyle='#5a5268';q.lineWidth=.6;q.stroke();
  q.fillStyle=GRY;q.fillRect(x0,y,w,h);
  const z=g.mode==='aim'?zone():g.zoneAt,zw=Math.max(.6,half*z);q.fillStyle=LIME;q.fillRect(mid-zw,y,zw*2,h);
  q.strokeStyle=K0;q.lineWidth=.7;q.beginPath();q.moveTo(mid,y+1);q.lineTo(mid,y+h-1);q.stroke();
  if(!(g.mode==='aim'&&T.two&&!g.ready)){const n=g.mode==='aim'?tri(g.phase):g.stopped,nx=mid+n*(half-1);q.fillStyle=K0;q.fillRect(nx-2.2,y-3.2,4.4,h+6.4);q.fillStyle=WH;q.fillRect(nx-1,y-2.1,2,h+4.2);}}

window.draw=function(){
  syncSkin();
  const cm=CAM[T.cam],lane=cm.id==='lane';
  const o=buildTheme(THEME[fx?(fx.flip?fx.to:fx.from):stage]);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;c.clearRect(0,0,LW,LH);
  const q=sc;q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.drawImage(hallSkin(cm),0,0);q.setTransform(S(),0,0,S(),0,0);
  if(lane)scoreBoard(q,cm);
  closedSide(q,cm);redLine(q,cm);
  if(BOSS&&BOSS.tent&&g.mode==='aim'){const T2=BOSS.tent;for(let k=T2.k+1;k<=LK();k++){const s=cm.proj(colX(T2.c),rowY(k));q.fillStyle='#9aa4b4';q.strokeStyle=K0;q.lineWidth=.5;q.beginPath();q.arc(s.X,s.Y,1.3,0,7);q.fill();q.stroke();}}
  const act=drag?drag.which:null,al=k=>act&&act!==k?.35:1;
  let aimPos=null;
  if(g.mode==='aim')aimPos=drawAim(q,cm,act);
  else if(g.intended){q.save();q.globalAlpha=.5;q.strokeStyle=WH;q.lineWidth=.8;q.setLineDash([1.5,2.5]);q.beginPath();g.intended.pts.forEach((p,i)=>{if(p.y<G.BACK)return;const s=cm.proj(p.x,p.y);i?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y);});q.stroke();q.restore();
    if(g.trail&&g.trail.length>1){q.save();q.beginPath();g.trail.forEach((p,i)=>{const s=cm.proj(p.x,p.y);i?q.lineTo(s.X,s.Y):q.moveTo(s.X,s.Y);});q.strokeStyle=K0;q.lineWidth=2.4;q.lineCap='round';q.stroke();q.strokeStyle=CYAN;q.lineWidth=1.1;q.stroke();q.restore();}}
  // pins, posts and the ball, far ones first; the worths after them all, so no body covers a number
  const ents=[],nx=nextOn()&&drawNext(o,cm,ents);if(!nx)for(const p of g.pins)if(!p.gone)ents.push({y:p.y,p});if(BOSS&&BOSS.posts)for(const q0 of BOSS.posts){const pq=postNow(q0);if(pq)ents.push({y:pq.y,q:pq});}
  if(BOSS&&BOSS.sweep)ents.push({y:sweepWarn()||TIP&&TIP.barY!==undefined?1e9:sweepY(),by:sweepY(),bar:1});
  const b=g.sim?g.sim.ball:{x:g.sx,y:G.SY};if(!g.sim||!b.out||b.stuck)ents.push({y:b.y+.5,b});
  ents.sort((m,n)=>m.y-n.y);let ballPos=null;const tags=[];
  if(typeof fxUnder==='function')fxUnder(o,cm);
  for(const e of ents){
    if(e.ghost){pinAt(q,cm,e.ghost,{a:.22,noShadow:1});}
    else if(e.cross){const r=pinAt(q,cm,e.cross,{a:.5,noShadow:1});if(e.cross.cost>0)tags.push(()=>sticker(q,r.X,r.Y-r.H*.58,'−'+e.cross.cost,{h:8.6,face:RED,ink:WH,rot:.05}));}
    else if(e.p){const p=e.p,r=pinAt(q,cm,p);tags.push(()=>worth(q,cm,p,r.X,r.Y,r.H));}
    else if(e.q){postDraw(q,cm,e.q,TIP&&TIP.rise!==undefined&&TIP.rise<1?TIP.rise:undefined);}
    else if(e.bar)sweepBar(q,cm,e.by);
    else{const s=cm.proj(e.b.x,e.b.y),r=ballR(s.k);q.save();if(g.mode==='aim')q.globalAlpha=al('ball');
      const id=run&&BALLS[run.ball]?run.ball:'house';if(!g.sim||ROLL.sim!==g.sim)ROLL={a:0,x:e.b.x,y:e.b.y,sim:g.sim};else{ROLL.a+=Math.hypot(e.b.x-ROLL.x,e.b.y-ROLL.y)/RB;ROLL.x=e.b.x;ROLL.y=e.b.y;}
      ballDraw(q,s.X,s.Y,r,ROLL.a,id==='house'?CYAN:id==='big'?MAG:id==='small'?YEL:CYAN);
      ballPos={X:Math.round(s.X),Y:Math.round(s.Y-r),r};
      if(g.mode==='aim'&&act==='ball'){q.strokeStyle=WH;q.lineWidth=1;q.beginPath();q.arc(s.X,s.Y-r,r+3,0,7);q.stroke();}q.restore();
      if(e.b.stuck&&g.sim){const u=Math.min(1,(g.sim.t-(g.sim.stuckT=g.sim.stuckT||g.sim.t))/.4);if(u<1){q.strokeStyle=WH;q.lineWidth=1;q.beginPath();q.ellipse(s.X,s.Y-r-2,r+2+u*8,(r+2+u*8)*.7,0,0,7);q.stroke();}}}}
  // the first pin the ball will touch: outlined in gold (Josh, 12 December, 13:23)
  if(g.mode==='aim'&&!nx&&AIMPIN&&!drag&&AIMV!=='ring'&&!AIMOLD){pinAt(q,cm,AIMPIN,{glow:1.6,glowCol:YEL,noShadow:1});}
  for(const f of tags)f();
  fellFx(q,cm);
  if(g.mode==='aim'){const bend=drawBend(q,cm,act);HPOS={aim:aimPos,bend,ball:ballPos};
    if(!tipSeen('throw')){tagLabel(q,'AIM',aimPos.X+aimPos.rx+4,aimPos.Y-2);tagLabel(q,'BEND',bend.X+8,bend.Y-2);if(ballPos)tagLabel(q,'START',ballPos.X+ballPos.r+3,ballPos.Y-2);}}
  if(g.mode==='aim')for(const p of g.pins)if((p.hold||g.brake)&&!p.down){const s=cm.proj(p.x,p.y);q.fillStyle=YEL;q.strokeStyle=K0;q.lineWidth=.6;q.beginPath();q.moveTo(s.X-4,s.Y+2.5);q.lineTo(s.X+4,s.Y+2.5);q.lineTo(s.X,s.Y+6.5);q.closePath();q.fill();q.stroke();}
  if(BCARD&&g.mode!=='aim')ballCardOff();
  if(HELP&&(g.mode==='over'||sheetUp()))scoreHelpOff();
  if(PEEK){if(g.mode!=='aim'||PEEK.down)peekOff();else{const s=cm.proj(PEEK.x,PEEK.y);q.strokeStyle=K0;q.lineWidth=2.6;q.beginPath();q.ellipse(s.X,s.Y+1,8,3.2,0,0,7);q.stroke();q.strokeStyle=WH;q.lineWidth=1.2;q.stroke();}}
  for(const p of g.pops)popDraw(q,cm,p);
  needle(q);
  // pixel layer, on top: the tour's marks and the pin rules' lane effects
  if(TIP&&TIP.draw&&!sheetUp())TIP.draw(o,cm,TIP.t);
  if(typeof fxOver==='function')fxOver(o,cm);
};

// ---------- pins away from the lane (shop counter, rack, cards): the same cel-shaded pin, drawn large ----------
// bigPin keeps its pixel sprite for every place that still draws in pixels; picOf (the shop's pictures) gets a smooth one instead
const bigPin0=window.bigPin,picOf0=window.picOf,HIR=4;
window.bigPin=function(H,key,pw,opt){const sp=bigPin0(H,key,pw,opt);if(sp.hi)return sp;
  const k=document.createElement('canvas');k.width=Math.ceil(sp.w*HIR);k.height=Math.ceil(sp.h*HIR);const q=k.getContext('2d');q.scale(HIR,HIR);
  spPin(q,sp.w/2,sp.base,sp.base-2,key,{pw:(pw||[]).filter(Boolean),lw:Math.max(.9,sp.h/40)});sp.hi=k;return sp;};
window.picOf=function(sp,id){if(sp&&sp.hi){const key='hi:'+id;return PICU[key]||(PICU[key]=sp.hi.toDataURL()+'#spray');}return picOf0(sp,id);};

// ---------- floors off the lane (the shop's deck, the rack maps, the prize counter's map): the level's lane in flat boards ----------
for(const k in FLOORS)Object.assign(FLOORS[k],{sh:'rgba(20,16,24,.3)',seam:'rgba(20,16,24,.3)',ring:MAG,sel:WH,hi:'#fff2c0'});
window.drawFloor=function(q,W,H,vy,board,wd){const D=LEVELS[levelOf().L%LEVELS.length];q.save();q.fillStyle=D.lane;q.fillRect(0,0,W,H);
  const xAt=(i,y)=>W/2+i*board*(y-vy)/(H-vy),n=Math.ceil(W/board)+2;
  for(let i=-n;i<n;i++){if(i&1){q.beginPath();q.moveTo(xAt(i,0),0);q.lineTo(xAt(i+1,0),0);q.lineTo(xAt(i+1,H),H);q.lineTo(xAt(i,H),H);q.closePath();q.fillStyle=D.laneS;q.fill();}}
  q.strokeStyle='rgba(20,16,24,.22)';q.lineWidth=.6;for(let i=-n;i<n;i+=4){q.beginPath();q.moveTo(xAt(i,0),0);q.lineTo(xAt(i,H),H);q.stroke();}
  q.restore();};
// the rack maps (claw placing, run over): the same map, drawn at the screen's resolution with the smooth pins
const paintMap0=window.paintMap;
window.paintMap=function(el){const [,selI,o,lay]=el._map,cv=el.querySelector('canvas'),[W,H]=fitArt(cv,el.clientWidth,el.clientHeight,false);el._sz=el.clientWidth+'x'+el.clientHeight;
  const R=ART*Math.min(3,window.devicePixelRatio||1);cv.width=Math.round(W*R);cv.height=Math.round(H*R);const q=cv.getContext('2d');q.setTransform(R,0,0,R,0,0);q.imageSmoothingEnabled=false;
  const wd=floorPal(),order=layoutRack(W,H,LAYOUTS[lay||run.layout]||LAYOUTS.standard),spr=g=>bigPin(g.ph,kindOf(run.rack[g.i],g.i),pwOf(run.rack[g.i]));
  drawFloor(q,W,H,-H*1.15,11,wd);
  for(const g of order){const sp=spr(g),x=g.x;q.fillStyle='rgba(20,16,24,.4)';q.beginPath();q.ellipse(x+sp.baseHW*.6,g.y,sp.baseHW*2,sp.baseHW*.8,0,0,7);q.fill();
    const ring=(col,dash,w)=>{const rx=sp.baseHW*2.6+3,ry=Math.max(3,rx*.42);q.save();q.strokeStyle=K0;q.lineWidth=w+1.4;if(dash)q.setLineDash([2.4,2.4]);q.lineDashOffset=mapPhase?2.4:0;q.beginPath();q.ellipse(x,g.y+1,rx,ry,0,0,7);q.stroke();q.strokeStyle=col;q.lineWidth=w;q.stroke();q.restore();};
    if(o&&o.kind==='pin'&&lvTarget(o,run.rack[g.i]))ring(YEL,false,1.6);
    else if(o&&!((o.kind==='pow'||o.kind==='move')&&pwOf(run.rack[g.i]).length>=3)&&!(o.kind==='move'&&o.from===g.i))ring(MAG,true,1.2);else if(selI===g.i)ring(WH,false,1.4);}
  for(const g of order){const it=run.rack[g.i];spPin(q,g.x,g.y,g.ph,kindOf(it,g.i),{pw:pwOf(it),lw:.8});}
  el._arw=[];for(const g of order){const it=run.rack[g.i],l=LVL(it),x=g.x;
    if(l>1)for(let n=0;n<l;n++){const px0=x-l*2+n*4;q.fillStyle=K0;q.fillRect(px0-1,g.y+1.5,4,4);q.fillStyle=YEL;q.fillRect(px0,g.y+2.5,2,2);}
    if(o&&o.kind==='pin'&&lvTarget(o,it)){const sp=spr(g),y=Math.max(3,g.y-Math.round(sp.base*.62)-5)-(mapPhase?1:0);el._arw.push({i:g.i,x,y:y+5});
      q.beginPath();q.moveTo(x,y);q.lineTo(x+5,y+5);q.lineTo(x+2,y+5);q.lineTo(x+2,y+9);q.lineTo(x-2,y+9);q.lineTo(x-2,y+5);q.lineTo(x-5,y+5);q.closePath();q.fillStyle=YEL;q.fill();q.strokeStyle=K0;q.lineWidth=1;q.lineJoin='round';q.stroke();}}
  return order;};
// the shop's window (drawn inside the counter's closure in pixels): painted over in the street's look whenever the counter paints it
const scWin=document.getElementById('scWin');let WINK='';
function sprayWindow(){if(!scWin)return;const W=parseFloat(scWin.style.width)||0,H=parseFloat(scWin.style.height)||0;if(!W||!H)return;const {L:lv,s}=levelOf(),d=Math.min(3,window.devicePixelRatio||1),key=[W,H,lv,s,d].join();
  if(key===WINK&&scWin.width===Math.round(W*d))return;WINK=key;const D=LEVELS[lv%LEVELS.length];
  scWin.width=Math.round(W*d);scWin.height=Math.round(H*d);const q=scWin.getContext('2d');q.setTransform(d,0,0,d,0,0);
  const k=W/194,oy=Math.max(0,H-48*k-10);{const top=D.night?'#1d1640':D.stars?'#0a0f2a':(D.sky[s]||D.sky[0])[0];q.fillStyle=top;q.fillRect(0,0,W,oy+2);}
  q.save();q.translate(0,oy);q.scale(k,k);if(D.night)neon(q);else if(D.stars)stars(q,s);else{const sky=D.sky[s]||D.sky[0];sky.forEach((col,i)=>{q.fillStyle=col;q.fillRect(0,48*i/5,194,48/5+1);});const sn=D.sun[s]||D.sun[0];q.fillStyle=sn[0];q.strokeStyle=K0;q.lineWidth=2.5;q.beginPath();q.arc(124,48*sn[1],15,0,7);q.fill();q.stroke();skyline(q,D,s);}
  q.restore();}
if(scWin&&window.MutationObserver)new MutationObserver(()=>{if(scWin.width!==Math.round((parseFloat(scWin.style.width)||0)*Math.min(3,window.devicePixelRatio||1)))WINK='';sprayWindow();}).observe(scWin,{attributes:true,attributeFilter:['width','height','style']});
const showShop0=window.showShop;window.showShop=function(){const r=showShop0.apply(this,arguments);WINK='';sprayWindow();return r;};
// the champion's cup: gold, black keyline, a magenta foot
window.drawCup=function(){const cv=$('champCup'),d=Math.min(3,window.devicePixelRatio||1);cv.width=110*d;cv.height=120*d;const q=cv.getContext('2d');q.setTransform(d,0,0,d,0,0);q.clearRect(0,0,110,120);
  q.lineJoin='round';q.lineWidth=4;q.strokeStyle=K0;
  const cup=new Path2D('M22 10H88V34C88 58 72 70 55 72C38 70 22 58 22 34Z');q.fillStyle=YEL;q.fill(cup);q.save();q.clip(cup);q.fillStyle='#e8a020';q.fillRect(60,0,40,80);q.fillStyle='#fff6b0';q.fillRect(30,12,7,50);q.restore();q.stroke(cup);
  for(const sx of [-1,1]){q.beginPath();q.arc(55+sx*36,30,12,sx<0?Math.PI*.5:-Math.PI*.5,sx<0?Math.PI*1.5:Math.PI*.5,sx>0);q.lineWidth=8;q.strokeStyle=K0;q.stroke();q.lineWidth=4;q.strokeStyle=YEL;q.stroke();}
  q.lineWidth=4;q.strokeStyle=K0;q.fillStyle='#e8a020';q.beginPath();q.rect(49,72,12,16);q.fill();q.stroke();
  q.fillStyle=MAG;q.beginPath();q.moveTo(30,104);q.lineTo(80,104);q.lineTo(76,88);q.lineTo(34,88);q.closePath();q.fill();q.stroke();q.fillStyle=K0;q.fillRect(26,104,58,8);
  q.fillStyle=WH;q.font=`14px ${FONT}`;q.textAlign='center';q.textBaseline='middle';q.fillText('#1',55,40);};
// the prize counter: the same cabinet, its rules and its claw, in the street's colours: a magenta case, a black marquee, smooth pins on cyan stands
window.clawDraw=function(){const cv=$('clawCase');if(!CL||cv.hidden)return;
  const br=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1,BW=Math.max(CW*2,Math.round((br.width||0)*dpr)),BH=Math.round(BW*CH2/CW);
  if(cv.width!==BW||cv.height!==BH){cv.width=BW;cv.height=BH;}const q=cv.getContext('2d');if(!q)return;const K=BW/CW;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,BW,BH);
  const jx=CL.shake>0?Math.sin(CL.t*70)*3:0;q.setTransform(K,0,0,K,jx*K,0);q.lineJoin='round';q.lineCap='round';
  const poly=(col,pts,st)=>{q.beginPath();pts.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fillStyle=col;q.fill();if(st){q.strokeStyle=K0;q.lineWidth=st;q.stroke();}};
  const R=(col,x,y,w,h,st)=>{q.fillStyle=col;q.fillRect(x,y,w,h);if(st){q.strokeStyle=K0;q.lineWidth=st;q.strokeRect(x,y,w,h);}};
  const T=(s,x,y,size,col,max,rot)=>{q.save();q.translate(x,y);if(rot)q.rotate(rot);q.font=`${size}px ${FONT}`;q.textAlign='center';q.textBaseline='middle';if(max){const w=q.measureText(s).width;if(w>max)q.font=`${size*max/w}px ${FONT}`;}q.fillStyle=col;q.fillText(s,0,0);q.restore();};
  const C=run.claw,took=!!C.took,L0=14,Rt=222,SD=28,SK=10,BOT=CH2-8;
  poly('#b8236f',[[Rt,6],[Rt+SD,6-SK],[Rt+SD,BOT-SK],[Rt,BOT]],2);poly(YEL,[[L0,6],[Rt,6],[Rt+SD,6-SK],[L0+SD,6-SK]],2);
  R(MAG,L0,6,Rt-L0,BOT-6,2.4);
  // the marquee: a black sign, lime words, chasing yellow bulbs
  R(K0,L0+6,10,Rt-L0-12,30);
  const nb=17;for(let i=0;i<nb;i++){const on=took?i%2===0:(Math.floor(CL.t*4)+i)%3===0,x=L0+12+i*((Rt-L0-24)/(nb-1));for(const y of [14,36]){q.beginPath();q.arc(x,y,1.6,0,7);q.fillStyle=on?YEL:'#3a3446';q.fill();}}
  T(took?'PRIZE WON':'1 FREE PRIZE',(L0+Rt)/2,25.5,13,took?YEL:LIME,(Rt-L0)-30,-.02);
  // inside: a dark violet case, a lane-coloured floor
  const btop=zy(1)-CASEH*zs(1),bl=zx(L0+6,1),br2=zx(Rt-6,1),D=LEVELS[levelOf().L%LEVELS.length];
  R('#1d1640',L0+5,CTOP,Rt-L0-10,FYF-CTOP);R('#2a2448',bl,btop,br2-bl,FYB-btop);
  poly(D.lane,[[L0+5,FYF],[Rt-5,FYF],[br2,FYB],[bl,FYB]]);for(let i=0;i<9;i+=2){const x0=L0+16+i*22;poly(D.laneS,[[x0,FYF],[x0+22,FYF],[zx(x0+22,1),FYB],[zx(x0,1),FYB]]);}
  poly('#141030',[[L0+5,CTOP],[bl,btop],[bl,FYB],[L0+5,FYF]]);poly('#1a1438',[[Rt-5,CTOP],[br2,btop],[br2,FYB],[Rt-5,FYF]]);
  const k=CL.claw,kz=k.z,kx=zx(k.x,kz),ks=zs(kz),ry=zy(kz)-CASEH*ks;
  R(K0,L0+5,CTOP,Rt-L0-10,4);R('#5a5268',zx(L0+6,kz),ry-2,zx(Rt-6,kz)-zx(L0+6,kz),3);
  q.save();q.beginPath();q.rect(L0+5,CTOP,Rt-L0-10,FYF-CTOP);q.clip();
  const idle=CL.mode==='idle'&&!took,seli=idle?CL.sel:null;
  CL.items.forEach((it,i)=>{const cx=zx(it.x,it.z),fy=zy(it.z),on=i===seli;
    if(on){q.save();q.globalAlpha=.18+.05*Math.sin(CL.t*5);poly(LIME,[[cx-9,ry+2],[cx+9,ry+2],[cx+26,fy],[cx-26,fy]]);q.restore();}
    q.fillStyle='rgba(20,16,24,.45)';q.beginPath();q.ellipse(cx+2,fy+2,24,7,0,0,7);q.fill();
    q.beginPath();q.moveTo(cx-22,fy-CPH);q.lineTo(cx-22,fy);q.ellipse(cx,fy,22,6.5,0,Math.PI,0,true);q.lineTo(cx+22,fy-CPH);q.closePath();q.fillStyle=K0;q.fill();
    q.beginPath();q.ellipse(cx,fy-CPH,22,6.5,0,0,7);q.fillStyle=on?LIME:CYAN;q.fill();q.strokeStyle=K0;q.lineWidth=1.6;q.stroke();});
  const art=(it,x,yb)=>{if(it.p.kind==='pin'){spPin(q,x,yb-3,66,it.p.t,{lw:1.4});return;}q.imageSmoothingEnabled=false;q.drawImage(it.art,x-it.w/2,yb-it.h,it.w,it.h);};
  const draw=it=>{const x=zx(it.x,it.z),yb=zy(it.z)-it.y*zs(it.z);if(CL.mode==='shake'){const top=zy(it.z)-CPH*zs(it.z);q.save();q.beginPath();q.rect(L0+5,CTOP,Rt-L0-10,top-CTOP);q.clip();art(it,x,yb);q.restore();}else art(it,x,yb);};
  const claw=()=>{const cy=zy(kz)-(CASEH-k.drop)*ks,cx=kx,o=k.open*6*ks,hw=Math.max(4,8*ks),pl=15*ks;
    q.strokeStyle=K0;q.lineWidth=2;q.beginPath();q.moveTo(cx,ry);q.lineTo(cx,cy);q.stroke();q.strokeStyle='#d8d0e8';q.lineWidth=.9;q.stroke();
    R(YEL,cx-7,ry-4,14,5,1.2);
    if(CL.carry)draw(CL.carry);
    const prong=sx=>{q.beginPath();q.moveTo(cx+sx*(hw-1),cy+5);q.quadraticCurveTo(cx+sx*(hw+o+4),cy+5+pl*.5,cx+sx*(hw+o-1),cy+5+pl);q.strokeStyle=K0;q.lineWidth=3.6;q.stroke();q.strokeStyle='#d8d0e8';q.lineWidth=1.8;q.stroke();};
    R('#d8d0e8',cx-hw,cy,2*hw,5,1.2);prong(-1);prong(1);};
  const list=CL.items.filter(it=>it!==CL.carry).concat(CL.mode==='shake'?[]:CL.next||[]).sort((a,b)=>b.z-a.z);let clawIn=false;
  for(const it of list){if(!clawIn&&it.z<kz){claw();clawIn=true;}draw(it);
    const i=CL.items.indexOf(it);if(i===seli){const b=Math.sin(CL.t*6)*1.5,x=zx(it.x,it.z),y=zy(it.z)-it.y*zs(it.z)-it.h-12+b;poly(LIME,[[x-6,y],[x+6,y],[x,y+8]],1.4);}}
  if(!clawIn)claw();
  CL.items.forEach((it,i)=>{if(it.out||it.y>CPH+2)return;const cx=zx(it.x,it.z),on=i===seli,nm=short(prizeOf(it.p.kind,it.p.t).name),ty=it.z>.4?zy(it.z)+3:FYF-13,tw=it.z>.4?40:50;
    q.save();q.translate(cx,ty+6);q.rotate(i%2?.04:-.04);q.fillStyle=K0;q.fillRect(-tw/2+1,-5,tw,12);q.fillStyle=on?LIME:WH;q.fillRect(-tw/2,-6,tw,11);q.strokeStyle=K0;q.lineWidth=.8;q.strokeRect(-tw/2,-6,tw,11);q.restore();
    T(nm,cx,ty+5.4,7,K0,tw-5,i%2?.04:-.04);
    if(it.p.lv>1)for(let j=0;j<it.p.lv;j++){const x=cx-(it.p.lv-1)*4+j*8;R(YEL,x-2.5,ty-6,5,4,1);}});
  q.restore();
  // the chute, the glass and the frame
  R('rgba(200,230,255,.10)',CHUTE[0],FYF-36,CHUTE[1]-CHUTE[0],36);q.strokeStyle='rgba(220,240,255,.5)';q.lineWidth=1;q.strokeRect(CHUTE[0],FYF-36,CHUTE[1]-CHUTE[0],36);
  q.save();q.globalAlpha=.08;q.fillStyle=WH;poly(WH,[[L0+40,FYF],[L0+56,FYF],[L0+120,CTOP],[L0+104,CTOP]]);q.restore();
  q.strokeStyle=K0;q.lineWidth=5;q.strokeRect(L0+3,CTOP-2,Rt-L0-6,FYF-CTOP+3);
  // the ledge, the joystick, the shake button and its light, the coin
  const LY=FYF+3;poly('#d8c400',[[Rt,LY],[Rt+SD,LY-SK],[Rt+SD,LY+20-SK],[Rt,LY+20]],1.6);R(YEL,L0-4,LY,Rt-L0+4,12,1.6);R(K0,L0-4,LY+12,Rt-L0+4,8);
  const jx2=74+(k.vx||0)*4,jy=LY+2-(k.vz||0)*2;q.strokeStyle=K0;q.lineWidth=3;q.beginPath();q.moveTo(74,LY+8);q.lineTo(jx2,jy+2);q.stroke();q.beginPath();q.arc(jx2,jy,4.5,0,7);q.fillStyle=RED;q.fill();q.lineWidth=1.4;q.stroke();
  const spent=C.shook||took;R(K0,112,LY+2,24,9);T(spent?'0':'1',124,LY+6.8,8,spent?'#5a5268':LIME);T('NEW',124,LY+16,6.5,spent?'#5a5268':K0);
  q.beginPath();q.ellipse(170,LY+6,7,2.8,0,0,7);q.fillStyle=CYAN;q.fill();q.strokeStyle=K0;q.lineWidth=1.2;q.stroke();
  // the tray, where your prize lands; a sticker on the cabinet; the coin door
  const [dx,dy,dw,dh]=TRAY,lit=CL.landT!=null?Math.max(0,1-(CL.t-CL.landT)/.7):0;R(K0,dx-3,dy-3,dw+6,dh+6);R(lit>0?LIME:'#3a3446',dx-2,dy-2,dw+4,dh+4);R('#0a0610',dx,dy,dw,dh);
  if(CL.door){const it=CL.door,y=CL.doorY??(dh-3-it.h),u=Math.min(1,Math.max(0,-y/30)),x=dx+dw/2+(CHOME-(dx+dw/2))*u;q.save();q.beginPath();q.rect(dx,dy,dw,dh);q.clip();
    if(C.took&&C.took.kind==='pin'){const H=it.w-8;spPin(q,x-H/2,dy+y+it.h/2,H,C.took.t,{rot:Math.PI/2,lw:1.2});}else if(it.art){q.imageSmoothingEnabled=false;q.drawImage(it.art,x-it.w/2,dy+y,it.w,it.h);}q.restore();
    if(lit>.2)for(let i=0;i<7;i++){const a=i*.9+CL.t*3,r=16+(1-lit)*12;R(LIME,dx+dw/2+Math.cos(a)*r,dy+dh-10+Math.sin(a)*r*.45,2,2);}}
  R('rgba(200,230,255,.14)',dx,dy,dw,14);
  {const x0=116,y0=dy+6;q.save();q.translate(x0+28,y0+20);q.rotate(-.06);q.fillStyle=K0;q.fillRect(-26,-18,56,40);q.fillStyle=WH;q.fillRect(-28,-20,56,40);q.strokeStyle=K0;q.lineWidth=1.2;q.strokeRect(-28,-20,56,40);q.restore();
    T('EVERY',x0+28,y0+9,8,K0,null,-.06);T('GRAB',x0+28,y0+19,8,MAG,null,-.06);T('WINS',x0+28,y0+29,8,K0,null,-.06);}
  R(K0,184,dy+3,28,36);R(YEL,195,dy+12,4,15);
  R(K0,L0+4,BOT,12,6);R(K0,Rt-16,BOT,12,6);};
window.spPin=spPin;window.spSticker=sticker;
if(document.fonts&&document.fonts.load)document.fonts.load('20px Bungee').then(()=>{HALLK='';}).catch(()=>{});
})();
