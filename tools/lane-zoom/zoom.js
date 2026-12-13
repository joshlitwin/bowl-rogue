// Lane zoom lab (13 December; Josh: "Maybe players should be able to 'zoom in' on the lane? That could help them plan."):
// the rack seen big, at shop size, in three ways to call it up. Injected at the end of labs/lane-zoom/index.html by tools/lane-zoom/build.js.
// hold: press and hold still on the pins (0.38 s) and the rack shows big until you let go.
// pinch: spread two fingers on the lane; it stays until you pinch in, tap off the pins, or throw. Tap a big pin to read it.
// peek: hold the small rack button by the lane.
// The throw is not touched: the zoom only opens while aiming, cancels the drag that the touch started (putting the aim back), and closes when the ball goes.
(function(){
const MODES=[['hold','Hold the pin deck'],['pinch','Pinch the lane'],['peek','Rack peek button']];
let MODE=(()=>{let v=null;try{v=new URLSearchParams(location.search).get('zoom');if(!MODES.some(m=>m[0]===v))v=LSX.getItem('advten-zoommode');}catch(e){}return MODES.some(m=>m[0]===v)?v:'hold';})();
let LOG=[];try{LOG=JSON.parse(LSX.getItem('advten-zoomlog')||'[]')||[];}catch(e){LOG=[];}
const saveLog=()=>{try{LSX.setItem('advten-zoomlog',JSON.stringify(LOG.slice(-400)));}catch(e){}};
const stage=document.querySelector('.stage');
const ov=document.createElement('div');ov.id='zoomView';ov.hidden=true;ov.innerHTML='<div class="zrack"></div><div class="zinfo" hidden></div>';stage.appendChild(ov);
const pk=document.createElement('button');pk.id='zoomPeek';pk.type='button';pk.setAttribute('aria-label','Hold to see the rack big');pk.hidden=true;stage.appendChild(pk);
{const k=document.createElement('canvas');k.width=13;k.height=13;const q=k.getContext('2d');   // the button's picture: a little rack of pins under a lens rim
 [[6,2],[4,5],[8,5],[2,8],[6,8],[10,8]].forEach(([x,y])=>{q.fillStyle='#2a160e';q.fillRect(x-1,y-1,3,4);q.fillStyle='#f3e2b8';q.fillRect(x,y,1,2);q.fillStyle='#d83a2a';q.fillRect(x,y,1,1);});
 const im=new Image();im.src=k.toDataURL();im.alt='';pk.appendChild(im);}
let Z=null;   // the open zoom: {how,t0,taps,frame,game}
const aiming=()=>typeof g!=='undefined'&&g&&g.mode==='aim'&&$('shop').hidden&&$('rackSheet').hidden&&!document.querySelector('.sheet:not([hidden])');
function place(){const r=cv.getBoundingClientRect(),st=stage.getBoundingClientRect();Object.assign(ov.style,{left:(r.left-st.left)+'px',top:(r.top-st.top)+'px',width:r.width+'px',height:r.height+'px'});
  Object.assign(pk.style,{left:(r.right-st.left-44)+'px',top:(r.top-st.top+6)+'px'});}
function draw(){const box=ov.querySelector('.zrack');box.innerHTML='';const W=ov.clientWidth,H=ov.clientHeight,lk=LK();
  const pins=g.pins.filter(q=>!q.down&&!q.gone),col=q=>(q.x-180)/34.5,row=q=>(q.y-ADV.BACKY)/ADV.STEP;
  let top=-.55,bot=lk+.75;for(const q of pins){top=Math.min(top,row(q)-.55);bot=Math.max(bot,row(q)+.6);}
  const cs=W/7.3,rs=(H-6)/(bot-top),X=c=>W/2+c*cs,Y=r=>3+(r-top)*rs;
  const line=document.createElement('i');line.className='zline';line.style.top=Math.round(Y(lk+.62))+'px';box.appendChild(line);
  const tall=Math.min(rs*.95-16,cs*2.2,150),scale=tall>=64?2:1,artH=Math.max(14,Math.round(tall/scale/1.17));
  for(const q of pins){const sp=bigPin(artH,kindOf(q.item),pwOf(q.item),{slots:pwOf(q.item).length>0}),d=document.createElement('button');d.type='button';d.className='zpin';
    const w=sp.w*scale,h=sp.h*scale,foot=Y(row(q))+tall*.42;
    d.style.left=Math.round(X(col(q))-w/2)+'px';d.style.top=Math.round(foot-(sp.base!=null?sp.base:sp.h)*scale)+'px';d.style.width=w+'px';
    const im=new Image();im.src=sp.cv.toDataURL();im.alt='';im.style.width=w+'px';im.style.height=h+'px';d.appendChild(im);
    const v=document.createElement('b');v.textContent=q.v;d.appendChild(v);d.addEventListener('click',e=>{e.stopPropagation();info(q);});box.appendChild(d);}}
function info(q){const el=ov.querySelector('.zinfo');if(!Z)return;Z.taps++;el.innerHTML=itemInfo(q.item,30,`<small>worth ${q.v}</small>`);el.hidden=false;}
function open(how){if(Z||!aiming())return;if(typeof peekOff==='function')peekOff();place();ov.querySelector('.zinfo').hidden=true;ov.hidden=false;ov.dataset.how=how;draw();
  Z={how,t0:performance.now(),taps:0,game:run.game+1,frame:g.frame+1};}
function close(why){if(!Z)return;ov.hidden=true;const ms=Math.round(performance.now()-Z.t0);
  LOG.push({mode:MODE,how:Z.how,game:Z.game,frame:Z.frame,ms,taps:Z.taps,why,at:new Date().toISOString()});saveLog();Z=null;}
function undoDrag(){if(typeof drag==='undefined'||!drag)return;const d=drag;drag=null;if(d.which==='ball')g.sx=d.v0;else if(d.which==='aim')g.ex=d.v0;else g.bx=d.v0;if(typeof fixBend==='function')fixBend();}
// hold: a still press on the pins
let H0=null,HT=0;
function onPins(e){const r=cv.getBoundingClientRect(),p={x:(e.clientX-r.left)/r.width*LW,y:(e.clientY-r.top)/r.height*LH},cm=CAM[T.cam];
  return p.y<=cm.proj(180,ADV.BACKY+(LK()+.7)*ADV.STEP).Y&&p.y>=cm.proj(180,ADV.BACKY-.8*ADV.STEP).Y-24;}
cv.addEventListener('pointerdown',e=>{if(MODE!=='hold'||!aiming()||!e.isPrimary||!onPins(e))return;H0={x:e.clientX,y:e.clientY,id:e.pointerId};clearTimeout(HT);
  HT=setTimeout(()=>{if(!H0)return;undoDrag();tap0=null;open('hold');},380);});
addEventListener('pointermove',e=>{if(H0&&e.pointerId===H0.id&&!Z&&Math.hypot(e.clientX-H0.x,e.clientY-H0.y)>7){H0=null;clearTimeout(HT);}},true);
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(H0&&e.pointerId===H0.id){H0=null;clearTimeout(HT);if(Z&&Z.how==='hold'){tap0=null;close('let go');}}},true));
// pinch: two touches on the lane spreading apart opens; pinching in closes
const TOUCH=new Map();let P0=null;
const dist=()=>{const [a,b]=[...TOUCH.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
stage.addEventListener('pointerdown',e=>{if(MODE!=='pinch'||e.pointerType==='mouse')return;TOUCH.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(TOUCH.size===2){undoDrag();tap0=null;P0={d:dist(),open:!!Z};}},true);
stage.addEventListener('pointermove',e=>{if(!TOUCH.has(e.pointerId))return;TOUCH.set(e.pointerId,{x:e.clientX,y:e.clientY});if(TOUCH.size!==2||!P0)return;
  if(typeof drag!=='undefined'&&drag)undoDrag();const k=dist()/Math.max(1,P0.d);
  if(!P0.open&&k>1.25){open('pinch');P0.open=true;P0.d=dist();}else if(P0.open&&Z&&k<.8){close('pinched in');P0.open=false;P0.d=dist();}},true);
['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{TOUCH.delete(e.pointerId);if(TOUCH.size<2)P0=null;},true));
ov.addEventListener('click',e=>{if(Z&&Z.how==='pinch'&&!e.target.closest('.zpin')&&!e.target.closest('.zinfo'))close('tapped off');});
// peek: hold the button
pk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();open('peek');try{pk.setPointerCapture(e.pointerId);}catch(x){}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>pk.addEventListener(n,()=>close('let go')));
pk.addEventListener('contextmenu',e=>e.preventDefault());
// the zoom never outlives aiming; the peek button shows only in its mode while aiming
(function tick(){try{if(Z&&!aiming())close(g&&g.mode!=='aim'?'threw':'other screen');pk.hidden=!(MODE==='peek'&&aiming());if(!pk.hidden)place();}catch(e){}requestAnimationFrame(tick);})();
addEventListener('resize',()=>{if(Z){place();draw();}});
// the menu: which zoom, and the log
const menuBox=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='zmodes';
row.innerHTML=MODES.map(([k,n])=>`<button type="button" data-z="${k}" aria-pressed="${k===MODE}">${n}</button>`).join('')+'<button type="button" id="zoomLogBtn">Zoom log</button>';
menuBox.insertBefore(row,menuBox.querySelector('.row'));
row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z){MODE=b.dataset.z;try{LSX.setItem('advten-zoommode',MODE);}catch(x){}
  row.querySelectorAll('[data-z]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.z===MODE)));LOG.push({mode:MODE,how:'chose',at:new Date().toISOString()});saveLog();}
  else{$('menuSheet').hidden=true;$('zoomLogTx').textContent=logText();$('zoomLog').hidden=false;}});
const sh=document.createElement('div');sh.className='sheet';sh.id='zoomLog';sh.hidden=true;
sh.innerHTML='<div class="box"><div class="shead"><h2>Zoom log</h2></div><pre id="zoomLogTx"></pre><div class="row"><button type="button" id="zoomCopy">Copy</button><button class="main" type="button" id="zoomClose">Done</button></div></div>';document.body.appendChild(sh);
$('zoomClose').addEventListener('click',()=>{sh.hidden=true;});
$('zoomCopy').addEventListener('click',()=>{const t=logText(),b=$('zoomCopy'),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400);};
  const fb=()=>{const r=document.createRange();r.selectNodeContents($('zoomLogTx'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok();}catch(x){}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();});
function logText(){const L=['Lane zoom lab ('+new Date().toISOString().slice(0,10)+'), zoom now: '+MODES.find(m=>m[0]===MODE)[1]];
  for(const [k,n] of MODES){const z=LOG.filter(o=>o.how===k);if(!z.length){L.push(`${n}: not used`);continue;}
    const ms=z.map(o=>o.ms).sort((a,b)=>a-b),med=ms[Math.floor(ms.length/2)],taps=z.reduce((a,o)=>a+(o.taps||0),0);
    L.push(`${n}: used ${z.length} times, median ${(med/1000).toFixed(1)} s, longest ${(ms[ms.length-1]/1000).toFixed(1)} s${k==='pinch'?`, pins read in it ${taps}`:''}`);}
  L.push('','Each look (game, frame, how long, how it ended):');
  for(const o of LOG.slice(-60)){if(o.how==='chose'){L.push(`chose ${MODES.find(m=>m[0]===o.mode)[1]}`);continue;}
    L.push(`g${o.game} f${o.frame} ${MODES.find(m=>m[0]===o.how)[1]}: ${(o.ms/1000).toFixed(1)} s, ${o.why}${o.taps?`, read ${o.taps}`:''}`);}
  return L.join('\n');}
window.ZOOM={open,close,get mode(){return MODE;},set mode(v){MODE=v;},logText,get on(){return !!Z;},LOG};
})();
