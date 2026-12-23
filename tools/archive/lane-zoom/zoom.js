// Lane zoom lab, round 3 (13 December, 16:07; Josh: "I would rather the Zoom be more of a zoom in as if a camera was on the lane and moved towards
// the pins rather than a top down view, which is a bit disorienting"). Injected into labs/archive/lane-zoom/index.html by build.js.
// Look closer: one tap on the magnifier and the camera glides in on the pins: the lane itself, as it is drawn, framed on the standing pins and the
// red line and scaled up (live, so nothing moves or changes look). Drag to aim while in; tap a pin to read it; the ✕ or the throw glide it back.
// Rounds 1 (hold, pinch, peek button: a flat grid) and 2 (big pins drawn over a stretched lane) are in git history and docs/history/HANDOFF-to-2026-12-22.md.
(function(){
let LOG=[];try{LOG=JSON.parse(LSX.getItem('advten-zoomlog3')||'[]')||[];}catch(e){LOG=[];}
const saveLog=()=>{try{LSX.setItem('advten-zoomlog3',JSON.stringify(LOG.slice(-400)));}catch(e){}};
const stage=document.querySelector('.stage');
const ov=document.createElement('div');ov.id='zoomView';ov.hidden=true;ov.innerHTML='<canvas></canvas><div class="zinfo" hidden></div>';stage.appendChild(ov);
const zc=ov.querySelector('canvas');
const btn=document.createElement('button');btn.id='zoomBtn';btn.type='button';btn.setAttribute('aria-label','Look closer at the pins');btn.hidden=true;stage.appendChild(btn);
function icon(close){const k=document.createElement('canvas');k.width=13;k.height=13;const q=k.getContext('2d'),f=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h);};
  if(close){for(let i=2;i<11;i++){f(i,i,2,2,'#f3e2b8');f(12-i-1,i,2,2,'#f3e2b8');}}
  else{[[3,1,4,1],[2,2,1,1],[7,2,1,1],[1,3,1,4],[8,3,1,4],[2,7,1,1],[7,7,1,1],[3,8,4,1]].forEach(r=>f(...r,'#f3e2b8'));f(3,2,4,6,'rgba(243,226,184,.18)');f(2,3,6,4,'rgba(243,226,184,.18)');
    f(3,3,1,2,'#ffffff');f(8,8,2,2,'#c9a878');f(9,9,2,2,'#c9a878');f(10,10,2,2,'#c9a878');}
  return k.toDataURL();}
const ICON=[icon(false),icon(true)];const bimg=new Image();bimg.alt='';bimg.src=ICON[0];btn.appendChild(bimg);
let Z=null;   // {t0,taps,game,frame,dir:1 in / -1 out,a:0..1,at,tg,why}
const DUR=320,FULL={x:0,y:0,w:LW,h:LH};
const aiming=()=>typeof g!=='undefined'&&g&&g.mode==='aim'&&$('shop').hidden&&$('rackSheet').hidden&&!document.querySelector('.sheet:not([hidden])');
function place(){const r=cv.getBoundingClientRect(),st=stage.getBoundingClientRect();
  Object.assign(ov.style,{left:(r.left-st.left)+'px',top:(r.top-st.top)+'px',width:r.width+'px',height:r.height+'px'});
  Object.assign(btn.style,{left:(r.right-st.left-46)+'px',top:(r.top-st.top+6)+'px'});}
// where the camera ends up: the standing pins (heads and worths) and the red line, in the lane's own shape (180 by 300), no closer than 3.3 times
function target(){const cm=CAM[T.cam],up=g.pins.filter(p=>!p.down&&!p.gone&&!p.broke);if(!up.length)return FULL;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of up){const s=cm.proj(p.x,p.y);x0=Math.min(x0,s.X-8);x1=Math.max(x1,s.X+8);y0=Math.min(y0,s.Y-(cm.id==='lane'?27:20));y1=Math.max(y1,s.Y+4);}
  y1=Math.max(y1,cm.proj(180,LINEY()).Y+5);
  let w=Math.max(x1-x0,(y1-y0)*LW/LH,LW/3.3),h=w*LH/LW;const cx=(x0+x1)/2,cy=(y0+y1)/2;
  if(w>LW){w=LW;h=LH;}
  return {x:Math.min(LW-w,Math.max(0,cx-w/2)),y:Math.min(LH-h,Math.max(0,cy-h/2)),w,h};}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function view(){const a=ease(Z?Z.a:0),T1=Z.tg;return {x:T1.x*a,y:T1.y*a,w:LW+(T1.w-LW)*a,h:LH+(T1.h-LH)*a};}
function draw(){const W=ov.clientWidth,H=ov.clientHeight,dpr=Math.min(3,devicePixelRatio||1),pw=Math.round(W*dpr),ph=Math.round(H*dpr);
  if(zc.width!==pw||zc.height!==ph){zc.width=pw;zc.height=ph;zc.style.width=W+'px';zc.style.height=H+'px';}
  const q=zc.getContext('2d'),v=view();q.imageSmoothingEnabled=false;q.clearRect(0,0,pw,ph);q.drawImage(cv,v.x,v.y,v.w,v.h,0,0,pw,ph);}
function open(){if(Z||!aiming())return;if(typeof peekOff==='function')peekOff();place();ov.querySelector('.zinfo').hidden=true;
  Z={t0:performance.now(),taps:0,game:run.game+1,frame:g.frame+1,dir:1,a:0,at:performance.now(),tg:target()};ov.hidden=false;draw();bimg.src=ICON[1];btn.setAttribute('aria-label','Back to the lane');}
function close(why,now){if(!Z||(Z.dir<0&&!now))return;ov.querySelector('.zinfo').hidden=true;Z.why=Z.why||why;
  if(now){done();return;}Z.dir=-1;Z.at=performance.now()-(1-Z.a)*DUR;}
function done(){LOG.push({game:Z.game,frame:Z.frame,ms:Math.round(performance.now()-Z.t0),taps:Z.taps,aimed:!!Z.aimed,why:Z.why,at:new Date().toISOString()});saveLog();
  Z=null;ov.hidden=true;bimg.src=ICON[0];btn.setAttribute('aria-label','Look closer at the pins');}
btn.addEventListener('click',e=>{e.stopPropagation();if(Z&&Z.dir>0)close('button');else if(!Z)open();});
// aim while zoomed in (Josh, 14 December: "it would be nice to be able to move the aim once I'm zoomed in"): a drag on the view moves the
// ring or handle under the finger exactly as on the lane, only finer, since the view is bigger; a tap on a pin reads it, a tap elsewhere puts
// the card away. The view stays until the ✕ or the throw.
let ZD=null;const lanePt=e=>{const r=zc.getBoundingClientRect(),v=view();return{x:v.x+(e.clientX-r.left)/r.width*v.w,y:v.y+(e.clientY-r.top)/r.height*v.h};};
ov.addEventListener('pointerdown',e=>{if(!Z||Z.dir<0||e.target.closest('.zinfo'))return;if(g.mode!=='aim')return;const p=lanePt(e),cm=CAM[T.cam],which=cm.band(p.y);
  if(g.ready){g.ready=false;setBtn();}g.keep=null;tap0=null;
  ZD={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),moved:false,which,x0:p.x,v0:which==='ball'?g.sx:which==='aim'?g.ex:g.bx,k:cm.proj(180,HY[which]).k};
  try{ov.setPointerCapture(e.pointerId);}catch(_){ }e.preventDefault();});
ov.addEventListener('pointermove',e=>{if(!ZD||e.pointerId!==ZD.id||g.mode!=='aim')return;if(Math.hypot(e.clientX-ZD.x,e.clientY-ZD.y)>6)ZD.moved=true;if(!ZD.moved)return;
  const dx=(lanePt(e).x-ZD.x0)/ZD.k;if(ZD.which==='ball'){const sr=startRange();g.sx=clamp(ZD.v0+dx,sr[0],sr[1]);}else if(ZD.which==='aim')g.ex=clamp(ZD.v0+dx,G.L+8,G.R-8);else g.bx=ZD.v0+dx;fixBend();if(Z)Z.aimed=1;});
['pointerup','pointercancel'].forEach(n=>ov.addEventListener(n,e=>{if(!ZD||e.pointerId!==ZD.id)return;const d=ZD;ZD=null;if(n!=='pointerup'||d.moved||performance.now()-d.t>600||!Z)return;
  const inf=ov.querySelector('.zinfo'),pin=pinAt(lanePt(e));if(pin){Z.taps++;inf.innerHTML=itemInfo(pin.item,30,`<small>worth ${pin.v}</small>`);inf.hidden=false;}else inf.hidden=true;}));
ov.addEventListener('click',e=>{if(e.target.closest('.zinfo'))ov.querySelector('.zinfo').hidden=true;});
// every frame: the glide, the live picture, and the camera following the pins if they change; the button shows only while aiming
(function tick(){try{const a=aiming();btn.hidden=!a&&!Z;if(a||Z)place();
  if(Z&&!a&&Z.dir>0)close(g&&g.mode!=='aim'?'threw':'other screen',true);
  if(Z){const t=Math.min(1,(performance.now()-Z.at)/DUR);Z.a=Z.dir>0?t:1-t;if(Z.dir>0)Z.tg=target();draw();if(Z.dir<0&&t>=1)done();}}catch(e){}requestAnimationFrame(tick);})();
addEventListener('resize',()=>{if(Z){place();draw();}});
// the menu: the log
const menuBox=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='zmodes';
row.innerHTML='<button type="button" id="zoomLogBtn">Look closer log</button>';menuBox.insertBefore(row,menuBox.querySelector('.row'));
$('zoomLogBtn').addEventListener('click',()=>{$('menuSheet').hidden=true;$('zoomLogTx').textContent=logText();$('zoomLog').hidden=false;});
const sh=document.createElement('div');sh.className='sheet';sh.id='zoomLog';sh.hidden=true;
sh.innerHTML='<div class="box"><div class="shead"><h2>Look closer log</h2></div><pre id="zoomLogTx"></pre><div class="row"><button type="button" id="zoomCopy">Copy</button><button class="main" type="button" id="zoomClose">Done</button></div></div>';document.body.appendChild(sh);
$('zoomClose').addEventListener('click',()=>{sh.hidden=true;});
$('zoomCopy').addEventListener('click',()=>{const t=logText(),b=$('zoomCopy'),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400);};
  const fb=()=>{const r=document.createRange();r.selectNodeContents($('zoomLogTx'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok();}catch(x){}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();});
function logText(){const L=['Lane zoom lab, round 3: the camera glides in ('+new Date().toISOString().slice(0,10)+')'];
  if(!LOG.length)L.push('Not used yet.');else{const ms=LOG.map(o=>o.ms).sort((a,b)=>a-b),games=new Set(LOG.map(o=>o.game)).size;
    L.push(`Opened ${LOG.length} times over ${games} game${games>1?'s':''}, median ${(ms[Math.floor(ms.length/2)]/1000).toFixed(1)} s, pins read ${LOG.reduce((a,o)=>a+o.taps,0)}`);}
  L.push('','Each look (game, frame, how long, pins read, how it ended):');for(const o of LOG.slice(-60))L.push(`g${o.game} f${o.frame}: ${(o.ms/1000).toFixed(1)} s, read ${o.taps}${o.aimed?', aimed while zoomed':''}, ${o.why}`);
  return L.join('\n');}
window.ZOOM={open,close,logText,get on(){return !!Z;},get settled(){return !!Z&&Z.dir>0&&Z.a>=1;},view:()=>Z?view():null,target:()=>Z?Z.tg:null,LOG};
})();
