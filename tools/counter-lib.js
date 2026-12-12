// Shared by the Pro shop counter's tests (docs/design/shop-final/PORT.md step 9): page code that drives the counter's drag with synthetic
// pointer events (jsdom, or Chrome when real touch isn't needed), and a jsdom opener. The fixture is tools/counter-fixture.js.
// In the page: cdrag(kind, i, to, end) presses the piece (kind pin|pow|ball|gear|rack|ring; i its index, for a ring its place on the pin in the
// open card), moves in six steps to the target (['spot',n] a rack pin: the finger on its body, as a drop lands on the pin under the finger since
// 9 December; ['deck'] the rack; ['xy',x,y]; or null: away over the window), reads the readout, then lets go (end 'up', the default), cancels
// ('cancel') or keeps holding ('none'). It returns {label, cls, held, hold}: the readout's text and class at the target, whether a piece was in
// hand, and the faint-ring marks (with ?sf=1).
// ctap(kind, i) presses and lets go in place (a tap: the piece's card, or on a ring in an open card, its rule and Sell).
// csell(i, j) sells the j-th power of rack pin i the way a player does: tap the pin, tap the ring in its card, tap Sell. It returns the Sell
// button's text, or null if there was none.
const DRIVE=`(()=>{
const ev=(type,x,y,t)=>(t||document.body).dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:7,pointerType:'touch',isPrimary:true,button:0}));
const piece=(k,i)=>document.querySelector(k==='ring'?'#shopInfo .pc[data-k="ring"][data-j="'+i+'"]':'#shop .pc[data-k="'+k+'"][data-i="'+i+'"]');
const centre=(k,i)=>{const a=COUNTER.at('piece',k,i);return a?{x:Math.round(a.l+a.w/2),y:Math.round(a.t+a.h/2)}:null;};
window.cdrag=function(k,i,to,end){const el=piece(k,i);if(!el)return{err:'no piece '+k+' '+i};const a=centre(k,i);let f;
  if(!to)f={x:a.x+10,y:Math.max(0,a.y-140)};
  else if(to[0]==='spot'){const s=COUNTER.at('spot',to[1]);f={x:Math.round(s.l+s.w/2),y:Math.round(typeof DROPFINGER!=='undefined'&&!DROPFINGER&&k!=='ring'&&k!=='pow'?s.t+s.h+16:s.t+s.h*.4)};}   // Grown pins (12 December): a pin lands where its foot meets a pin's foot
  else if(to[0]==='deck'){const s=COUNTER.at('deck');f={x:Math.round(s.l+s.w/2),y:Math.round(s.t+s.h/2)};}
  else f={x:to[1],y:to[2]};
  ev('pointerdown',a.x,a.y,el);for(let n=1;n<=6;n++)ev('pointermove',Math.round(a.x+(f.x-a.x)*n/6),Math.round(a.y+(f.y-a.y)*n/6));
  COUNTER.flush();const h=document.getElementById('scHead').classList.contains('held'),L=document.getElementById('scLabel');
  const r={label:!h?null:L.hidden?document.getElementById('scSign').textContent:L.textContent,cls:document.getElementById('shopRead').className,held:!!COUNTER.held(),hold:window.__sf?__sf.hold():null};
  if(end!=='none')ev(end==='cancel'?'pointercancel':'pointerup',f.x,f.y);return r;};
window.ctap=function(k,i){const el=piece(k,i);if(!el)return false;const a=centre(k,i);ev('pointerdown',a.x,a.y,el);ev('pointerup',a.x,a.y);return true;};
window.csell=function(i,j){const c=COUNTER.card();if(!c||c.k!=='rack'||c.i!==i)ctap('rack',i);if(!ctap('ring',j))return null;const b=document.querySelector('#shopInfo .rsell');if(!b)return null;const t=b.textContent;b.click();return t;};
return true;})()`;
const path=require('path'),fs=require('fs');
const GAME=path.join(__dirname,'../labs/advancing-ten-pin/index.html');
const FIXTURE=require('./counter-fixture.js');
// a jsdom page of the game: ev(code) runs page code, ev.J(code) returns its value as JSON; errs collects page errors
function openGame(qs,store){const {JSDOM,VirtualConsole}=require('jsdom');const html=fs.readFileSync(GAME,'utf8'),errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});
  const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.errs=errs;ev.dom=dom;return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
module.exports={DRIVE,FIXTURE,GAME,openGame,wait};
