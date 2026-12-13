// Lane zoom lab, round 2 (13 December, 15:52; Josh on round 1: "I didn't really know how to do the zoom", the long press "was covered up by my
// thumb", "it looked like the pins were in the wrong places", "need a different way to zoom"). Injected into labs/lane-zoom/index.html by build.js.
// Look closer: a magnifier button on the lane. One tap shows the standing pins big, in the lane's own perspective (every pin where it stands on the
// lane, rows spread a little so they don't hide each other, the red line, the gutters); tap a pin to read it; tap the button again, tap off the pins,
// or throw, and it closes. Two sizes, picked in the menu: whole lane, or the top half with the ball still in view.
// The throw is not touched: the button and the view only work while aiming.
(function(){
const MODES=[['full','Look closer: whole lane'],['half','Look closer: top half']];
const nameOf=k=>(MODES.find(m=>m[0]===k)||MODES[0])[1];
let MODE=(()=>{let v=null;try{v=new URLSearchParams(location.search).get('zoom');if(!MODES.some(m=>m[0]===v))v=LSX.getItem('advten-zoommode2');}catch(e){}return MODES.some(m=>m[0]===v)?v:'full';})();
let LOG=[];try{LOG=JSON.parse(LSX.getItem('advten-zoomlog2')||'[]')||[];}catch(e){LOG=[];}
const saveLog=()=>{try{LSX.setItem('advten-zoomlog2',JSON.stringify(LOG.slice(-400)));}catch(e){}};
const stage=document.querySelector('.stage');
const ov=document.createElement('div');ov.id='zoomView';ov.hidden=true;ov.innerHTML='<canvas></canvas><div class="zinfo" hidden></div>';stage.appendChild(ov);
const zc=ov.querySelector('canvas');
const btn=document.createElement('button');btn.id='zoomBtn';btn.type='button';btn.setAttribute('aria-label','Look closer at the pins');btn.hidden=true;stage.appendChild(btn);
function icon(close){const k=document.createElement('canvas');k.width=13;k.height=13;const q=k.getContext('2d'),f=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h);};
  if(close){for(let i=2;i<11;i++){f(i,i,2,2,'#f3e2b8');f(12-i-1,i,2,2,'#f3e2b8');}}
  else{const ring=[[3,1,4,1],[2,2,1,1],[7,2,1,1],[1,3,1,4],[8,3,1,4],[2,7,1,1],[7,7,1,1],[3,8,4,1]];ring.forEach(r=>f(...r,'#f3e2b8'));f(3,2,4,6,'rgba(243,226,184,.18)');f(2,3,6,4,'rgba(243,226,184,.18)');
    f(3,3,1,2,'#ffffff');f(8,8,2,2,'#c9a878');f(9,9,2,2,'#c9a878');f(10,10,2,2,'#c9a878');}
  return k.toDataURL();}
const ICON=[icon(false),icon(true)];const bimg=new Image();bimg.alt='';btn.appendChild(bimg);
let Z=null,HIT=[];   // the open view: {t0,taps,game,frame}; HIT: where each big pin was drawn, front last
const aiming=()=>typeof g!=='undefined'&&g&&g.mode==='aim'&&$('shop').hidden&&$('rackSheet').hidden&&!document.querySelector('.sheet:not([hidden])');
function place(){const r=cv.getBoundingClientRect(),st=stage.getBoundingClientRect(),h=MODE==='half'?r.height*.56:r.height;
  Object.assign(ov.style,{left:(r.left-st.left)+'px',top:(r.top-st.top)+'px',width:r.width+'px',height:h+'px'});
  Object.assign(btn.style,{left:(r.right-st.left-46)+'px',top:(r.top-st.top+6)+'px'});}
// the close view: the lane's own projection, scaled up around the pin deck; rows spread a little further apart than across
function draw(){const W=ov.clientWidth,H=ov.clientHeight,dpr=Math.min(3,devicePixelRatio||1);zc.width=Math.round(W*dpr);zc.height=Math.round(H*dpr);zc.style.width=W+'px';zc.style.height=H+'px';
  const q=zc.getContext('2d');q.setTransform(dpr,0,0,dpr,0,0);q.imageSmoothingEnabled=false;
  const cm=CAM.lane,LY=LINEY(),pins=g.pins.filter(p=>!p.down&&!p.gone&&!p.broke);
  let yBack=ADV.BACKY-ADV.STEP*.45;for(const p of pins)yBack=Math.min(yBack,p.y-10);
  const P=(x,y)=>cm.proj(x,y),top=P(180,yBack).Y,bot=P(180,LY+14).Y,xl=P(G.L,LY+14).X,xr=P(G.R,LY+14).X;
  // across: as big as the widest standing pin allows (the lane itself may run off the sides); down: rows spread at most 1.5 times as much as across
  let ext=(xr-xl)/2*.55;for(const p of pins)ext=Math.max(ext,Math.abs(P(p.x,p.y).X-90)+6);
  let sx=(W/2-6)/ext,pinH=Math.min(17*sx*.95,(H-20)*.42);let pad=pinH+(MODE==='full'?40:18),sy=Math.min(sx*1.5,(H-pad-14)/(bot-top));
  if(sy<sx*.8){sx=Math.max(sy/.8,(H-pad-14)/(bot-top)/.8);pinH=Math.min(17*sx*.95,(H-20)*.42);pad=pinH+(MODE==='full'?40:18);sy=(H-pad-14)/(bot-top);}
  const oy=Math.max(0,(H-pad-14-(bot-top)*sy)/2);
  const M=(x,y)=>{const p=P(x,y);return{X:W/2+(p.X-90)*sx,Y:oy+pad+(p.Y-top)*sy};};
  // the lane: wood between the gutters, darker gutters outside, the red line
  q.fillStyle='#24140c';q.fillRect(0,0,W,H);
  const quad=(x0,x1,col)=>{const a=M(x0,yBack-30),b=M(x1,yBack-30),c2=M(x1,LY+60),d=M(x0,LY+60);q.fillStyle=col;q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.lineTo(c2.X,c2.Y);q.lineTo(d.X,d.Y);q.closePath();q.fill();};
  quad(G.WL,G.WR,'#4a2c18');quad(G.L,G.R,'#b98a4e');
  for(let i=1;i<12;i++){const x=G.L+(G.R-G.L)*i/12,a=M(x,yBack-30),b=M(x,LY+60);q.strokeStyle='rgba(90,56,26,.22)';q.lineWidth=1;q.beginPath();q.moveTo(a.X,a.Y);q.lineTo(b.X,b.Y);q.stroke();}
  {const a=M(G.L,LY),b=M(G.R,LY);q.fillStyle='#d83a2a';q.fillRect(a.X,a.Y-1.5,b.X-a.X,3);}
  // the pins, back to front, each at its own spot, with its worth
  HIT=[];const artH=Math.max(16,Math.round(pinH/2/1.15));
  for(const p of pins.slice().sort((a,b)=>a.y-b.y)){const it=p.item,pw=it?pwOf(it):[],sp=bigPin(artH,it?kindOf(it):'p5',pw,{slots:pw.length>0}),s=pinH/(sp.base!=null?sp.base:sp.h),w=sp.w*s,h=sp.h*s,m=M(p.x,p.y);
    const x=Math.round(m.X-w/2),y=Math.round(m.Y-(sp.base!=null?sp.base:sp.h)*s);
    q.fillStyle='rgba(20,10,6,.35)';q.beginPath();q.ellipse(m.X,m.Y+1,w*.42,Math.max(2,w*.12),0,0,7);q.fill();
    q.drawImage(sp.cv,x,y,w,h);
    const v=String(p.v);q.font='700 13px Jost,sans-serif';const tw=q.measureText(v).width+8,cy=m.Y+4;q.fillStyle='#f3e2b8';q.fillRect(Math.round(m.X-tw/2),cy,Math.round(tw),15);q.fillStyle='#2a160e';q.textAlign='center';q.textBaseline='top';q.fillText(v,m.X,cy+1);
    HIT.push({p,x,y,w,h:h+19});}}
function info(p){const el=ov.querySelector('.zinfo');Z.taps++;el.innerHTML=itemInfo(p.item,30,`<small>worth ${p.v}</small>`);el.hidden=false;}
function open(){if(Z||!aiming())return;if(typeof peekOff==='function')peekOff();place();ov.querySelector('.zinfo').hidden=true;ov.hidden=false;ov.dataset.mode=MODE;draw();bimg.src=ICON[1];btn.setAttribute('aria-label','Back to the lane');
  Z={t0:performance.now(),taps:0,game:run.game+1,frame:g.frame+1,mode:MODE};}
function close(why){if(!Z)return;ov.hidden=true;bimg.src=ICON[0];btn.setAttribute('aria-label','Look closer at the pins');
  LOG.push({mode:Z.mode,game:Z.game,frame:Z.frame,ms:Math.round(performance.now()-Z.t0),taps:Z.taps,why,at:new Date().toISOString()});saveLog();Z=null;}
bimg.src=ICON[0];
btn.addEventListener('click',e=>{e.stopPropagation();if(Z)close('button');else open();});
ov.addEventListener('click',e=>{if(!Z)return;if(e.target.closest('.zinfo')){ov.querySelector('.zinfo').hidden=true;return;}
  const r=zc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let hit=null;for(const o of HIT)if(x>=o.x-4&&x<=o.x+o.w+4&&y>=o.y&&y<=o.y+o.h)hit=o;   // the front-most pin under the finger
  if(hit)info(hit.p);else close('tapped off');});
// the view never outlives aiming, and follows the pins if they change under it; the button shows only while aiming
let sig='';(function tick(){try{const a=aiming();btn.hidden=!a;if(a)place();if(Z&&!a)close(g&&g.mode!=='aim'?'threw':'other screen');
  if(Z){const s=g.pins.map(p=>p.down||p.gone?'':p.x+','+p.y+','+p.v).join('|');if(s!==sig){sig=s;draw();}}}catch(e){}requestAnimationFrame(tick);})();
addEventListener('resize',()=>{if(Z){place();draw();}});
// the menu: which size, and the log
const menuBox=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='zmodes';
row.innerHTML=MODES.map(([k,n])=>`<button type="button" data-z="${k}" aria-pressed="${k===MODE}">${n.replace('Look closer: ','')}</button>`).join('')+'<button type="button" id="zoomLogBtn">Look closer log</button>';
menuBox.insertBefore(row,menuBox.querySelector('.row'));
row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z){MODE=b.dataset.z;try{LSX.setItem('advten-zoommode2',MODE);}catch(x){}
  row.querySelectorAll('[data-z]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.z===MODE)));LOG.push({mode:MODE,chose:1,at:new Date().toISOString()});saveLog();}
  else{$('menuSheet').hidden=true;$('zoomLogTx').textContent=logText();$('zoomLog').hidden=false;}});
const sh=document.createElement('div');sh.className='sheet';sh.id='zoomLog';sh.hidden=true;
sh.innerHTML='<div class="box"><div class="shead"><h2>Look closer log</h2></div><pre id="zoomLogTx"></pre><div class="row"><button type="button" id="zoomCopy">Copy</button><button class="main" type="button" id="zoomClose">Done</button></div></div>';document.body.appendChild(sh);
$('zoomClose').addEventListener('click',()=>{sh.hidden=true;});
$('zoomCopy').addEventListener('click',()=>{const t=logText(),b=$('zoomCopy'),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400);};
  const fb=()=>{const r=document.createRange();r.selectNodeContents($('zoomLogTx'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok();}catch(x){}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();});
function logText(){const L=['Lane zoom lab, round 2 ('+new Date().toISOString().slice(0,10)+'), size now: '+nameOf(MODE)];
  for(const [k,n] of MODES){const z=LOG.filter(o=>o.mode===k&&!o.chose);if(!z.length){L.push(`${n}: not used`);continue;}
    const ms=z.map(o=>o.ms).sort((a,b)=>a-b),taps=z.reduce((a,o)=>a+(o.taps||0),0),games=new Set(z.map(o=>o.game)).size;
    L.push(`${n}: opened ${z.length} times over ${games} game${games>1?'s':''}, median ${(ms[Math.floor(ms.length/2)]/1000).toFixed(1)} s open, pins read ${taps}`);}
  L.push('','Each look (game, frame, how long, pins read, how it ended):');
  for(const o of LOG.slice(-60)){if(o.chose){L.push('chose '+nameOf(o.mode));continue;}L.push(`g${o.game} f${o.frame} ${nameOf(o.mode).replace('Look closer: ','')}: ${(o.ms/1000).toFixed(1)} s, read ${o.taps}, ${o.why}`);}
  return L.join('\n');}
window.ZOOM={open,close,get mode(){return MODE;},set mode(v){MODE=v;if(Z){place();draw();}},logText,get on(){return !!Z;},LOG,HIT:()=>HIT};
})();
