// Checks for the pro shop counter (labs/shop-final), in headless Chrome with CDP touch events: the feel checklist kept from
// labs/shop-look-game (docs/design/shop-feel-r3/RESEARCH.md section 3), then (21) the held-state marks: the level-up arrow and its match on
// the rack, the faint rings while a pin is held (gold where it would Level up), the Place ghost, the faint rings under the pins a held power can go on (none
// under a full pin, no pin's sprite changed or faded), Fit on the hovered pin only, Full and back, the lit slot while a ball is held, everything back after a return; (22) the trophy shelf and the log's head;
// (23) Josh, 7 December: the powers are rings on their own (no token disc) in the dish, in the hand and in the card, and the cash is in the top
// bar's right end, in view while a piece is held (the readout takes only the score part), with Sell a plain chute.
// The page's default rack (H40 pins at x2) is what this checks. Not an iPhone: real touch was not tested.
// usage (from the repo root): node labs/shop-final/test.js [outdir]
const fs=require('fs'),path=require('path');
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.join(__dirname,'index.html'),OUT=path.resolve(process.argv[2]||'/tmp/shop-final-3/test');
const RINGS=require('../../../tools/shop-look-r4/ring-only.json');   // the powers as rings on their own (tools/shop-look-r4/export-rings.js)
const GQ='';const PIN={w:18,h:46,s:2};   // the pin sprite: H40 at x2
const F='/home/claude/fonts/node_modules/@fontsource';const b64=f=>fs.readFileSync(f).toString('base64');
const CSS=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
fs.mkdirSync(OUT,{recursive:true});
const R={};const note=(k,ok,v)=>{(R[k]=R[k]||[]).push({ok,v});};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function open(br,w,h,q=''){const p=await br.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.errs=errs;
  const qq=[q.replace(/^\?/,''),GQ].filter(Boolean).join('&');
  await p.goto('file://'+PAGE+(qq?'?'+qq:''),{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(300);
  await p.evaluate(()=>localStorage.clear());
  // counters for layout reads inside pointermove
  await p.evaluate(()=>{window.__c={in:false,bcr:0,gcs:0,pm:0,pmMax:0,t0:0};const B=Element.prototype.getBoundingClientRect,G=window.getComputedStyle;
    Element.prototype.getBoundingClientRect=function(){if(__c.in)__c.bcr++;return B.call(this);};window.getComputedStyle=function(...a){if(__c.in)__c.gcs++;return G.apply(this,a);};
    addEventListener('pointermove',()=>{__c.in=true;__c.t0=performance.now();},{capture:true});
    addEventListener('pointermove',()=>{__c.in=false;const d=performance.now()-__c.t0;__c.pm++;if(d>__c.pmMax)__c.pmMax=d;});});
  p.cdp=await p.target().createCDPSession();return p;}
const frame=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
async function touch(p,type,x,y){await p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1,radiusX:1,radiusY:1,force:1}]});}
async function L(p){return p.evaluate(()=>{const l=__sf.L;return JSON.parse(JSON.stringify(l));});}
async function center(p,sel){return p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,t:r.top,w:r.width,h:r.height};},sel);}
// sample the held piece: hotspot error, easing, whole px, transforms, filters
async function sample(p,px,py){return p.evaluate((px,py)=>{const h=__sf.held();if(!h)return null;const r=h.getBoundingClientRect(),cs=getComputedStyle(h);
  const pin=h.naturalHeight===29||h.naturalHeight===46,hx=r.left+r.width/2,hy=pin?r.bottom:r.top+r.height/2;
  let rot=false;for(let e=h;e&&e!==document.body;e=e.parentElement){const m=new DOMMatrix(getComputedStyle(e).transform);if(Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6||Math.abs(m.a-1)>1e-6||Math.abs(m.d-1)>1e-6)rot=true;}
  const sh=document.getElementById('hsh'),shf=sh?getComputedStyle(sh).filter:'none';
  return{err:Math.hypot(hx-px,hy-(py-__sf.lift)),td:cs.transitionDuration,an:h.getAnimations().length,whole:Math.abs(r.left-Math.round(r.left))<.01&&Math.abs(r.top-Math.round(r.top))<.01,rot,filter:cs.filter,shf,
    sc:[r.width/h.naturalWidth,r.height/h.naturalHeight],nat:[h.naturalWidth,h.naturalHeight],scroll:[document.documentElement.scrollHeight<=innerHeight,document.documentElement.scrollWidth<=innerWidth,scrollY===0]};},px,py);}
// drag from a to b in n steps; returns samples
async function drag(p,a,b,n,opt={}){const S=[];await touch(p,'touchStart',a.x,a.y);await frame(p);
  for(let k=1;k<=n;k++){const x=a.x+(b.x-a.x)*k/n,y=a.y+(b.y-a.y)*k/n;await touch(p,'touchMove',x,y);await frame(p);if(opt.sample)S.push(Object.assign({k,x,y},await sample(p,x,y)));}
  if(opt.hold)await opt.hold();
  if(!opt.keep){await touch(p,'touchEnd');}return S;}
async function watch(p){await p.evaluate(()=>{window.__w={n:0,bad:0};const f=()=>{const h=__sf.held();if(!h){return;}const r=h.getBoundingClientRect();__w.n++;if(Math.abs(r.left-Math.round(r.left))>.01||Math.abs(r.top-Math.round(r.top))>.01)__w.bad++;requestAnimationFrame(f);};requestAnimationFrame(f);});}
async function waitAnim(p){for(let i=0;i<40;i++){const done=await p.evaluate(()=>__sf.t.end>0&&!__sf.held());if(done)return;await sleep(20);}}
async function sprites(p){return p.evaluate(()=>{const out=[];const dpr=devicePixelRatio;
  for(const e of document.querySelectorAll('img,canvas')){const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).visibility==='hidden'||e.closest('[hidden]'))continue;
    const nw=e.tagName==='IMG'?e.naturalWidth:e.width,nh=e.tagName==='IMG'?e.naturalHeight:e.height;const sx=r.width/nw,sy=r.height/nh;
    out.push({id:e.id||e.className||e.tagName,nw,nh,sx,sy,w:r.width,h:r.height,okScale:Math.abs(sx-sy)<.001&&[2,3].some(s=>Math.abs(sx-s)<.001),
      okPx:Math.abs(r.left*dpr-Math.round(r.left*dpr))<.01&&Math.abs(r.top*dpr-Math.round(r.top*dpr))<.01,filter:getComputedStyle(e).filter,l:r.left,t:r.top});}
  return out;});}
async function checkSprites(p,tag){const sp=await sprites(p);
  const bs=sp.filter(s=>!s.okScale),bp=sp.filter(s=>!s.okPx),bf=sp.filter(s=>s.filter!=='none');
  note('3 whole-number scales',!bs.length,`${tag}: ${sp.length} sprites, bad ${bs.map(s=>s.id+' '+s.sx.toFixed(3)).join(', ')||'none'}`);
  note('4 whole px at rest',!bp.length,`${tag}: bad ${bp.map(s=>s.id+' @'+s.l+','+s.t).join(', ')||'none'}`);
  note('7 no filters',!bf.length,`${tag}: ${bf.length} with filters`);
  const pins=sp.filter(s=>s.nh===29||s.nh===46),small=sp.filter(s=>[20,30,21,25,26,33].includes(s.nh));   // tokens 24x20 or 36x30, balls 2r+1 (r 10, 12, 16), gear 26x26
  note('18 same pin in hand and rack',pins.length>=10&&pins.every(s=>s.nw===PIN.w&&s.nh===PIN.h&&Math.abs(s.sx-PIN.s)<.001),`${tag}: ${pins.length} pins, all ${PIN.w}x${PIN.h} x${PIN.s}: ${pins.every(s=>s.nw===PIN.w&&s.nh===PIN.h&&Math.abs(s.sx-PIN.s)<.001)}`);
  note('17 readable sizes',pins.every(s=>s.h>=87)&&small.every(s=>Math.min(s.w,s.h)>=40),`${tag}: smallest pin ${Math.min(...pins.map(s=>s.h))} px, smallest ring/ball/gear side ${Math.min(...small.map(s=>Math.min(s.w,s.h)))} px`);
  return sp;}
async function shot(p,name){await p.screenshot({path:path.join(OUT,name)});}
async function runSize(br,w,h){const tag=`${w}x${h}`;let p=await open(br,w,h);const l=await L(p);
  const spot=i=>l.spots[i],band=i=>({x:l.spots[i].x,y:l.spots[i].y-48});
  const fin=pt=>({x:pt.x,y:pt.y+__LIFT});const __LIFT=36;
  await checkSprites(p,tag+' at rest');
  // fonts and scroll at rest
  const sc0=await p.evaluate(()=>[document.documentElement.scrollHeight,innerHeight,document.documentElement.scrollWidth,innerWidth]);
  note('16 no scrolling',sc0[0]<=sc0[1]&&sc0[2]<=sc0[3],`${tag} at rest ${sc0.join('/')}`);
  // ---- 1, 2, 5, 6, 7, 19: a 40-step diagonal drag from a shop pin (Huddle, cradle 2) to the plain pin at spot 3
  let c=await center(p,'.pc[data-k="pin"][data-i="1"]');let to=fin(spot(2));
  await p.evaluate(()=>{__c.bcr=0;__c.gcs=0;__c.pm=0;__c.pmMax=0;});
  const S=[];await touch(p,'touchStart',c.x,c.y);await frame(p);
  for(let k=1;k<=40;k++){const x=c.x+(to.x-c.x)*k/40,y=c.y+(to.y-c.y)*k/40;await touch(p,'touchMove',x,y);await frame(p);
    if(k===4)await p.evaluate(()=>{__c.bcr=0;__c.gcs=0;__c.pm=0;__c.pmMax=0;});   // counters start after the lift, as the checklist says
    S.push(Object.assign({k,x,y},await sample(p,x,y)));}
  const after=S.filter(s=>s&&s.k>=4);   // 3 frames of lift, then 1:1
  note('1 follow',after.every(s=>s.err<=1),`${tag}: max error ${Math.max(...after.map(s=>s.err)).toFixed(2)} px over ${after.length} samples (from 48 ms after lift)`);
  note('2 no easing',S.every(s=>!s||s.td==='0s'&&s.an===0),`${tag}: transition ${[...new Set(S.filter(Boolean).map(s=>s.td))]}, animations ${Math.max(...S.filter(Boolean).map(s=>s.an))}`);
  note('5 whole px in motion (follow)',S.every(s=>!s||s.whole),`${tag}: ${S.filter(s=>s&&!s.whole).length} fractional samples`);
  note('6 no rotation/skew/scale',S.every(s=>!s||!s.rot),`${tag}: held + ancestors`);
  note('7 no filters',S.every(s=>!s||s.filter==='none'&&s.shf==='none'),`${tag}: held and shadow`);
  note('16 no scrolling',S.every(s=>!s||s.scroll.every(Boolean)),`${tag} during drag`);
  const cnt=await p.evaluate(()=>({...__c}));
  note('19 frame budget',cnt.bcr+cnt.gcs===0&&cnt.pmMax<=2,`${tag}: ${cnt.bcr} getBoundingClientRect + ${cnt.gcs} getComputedStyle inside ${cnt.pm} pointermoves, slowest handler ${cnt.pmMax.toFixed(2)} ms (counted after the lift)`);
  let tg=await p.evaluate(()=>{const t=__sf.target();return t&&{label:t.label,vis:!t.el.hidden,text:t.el.textContent};});
  note('9 labels',tg&&tg.label==='Place · $4'&&tg.text==='Place · $4',`${tag}: pin onto plain pin → "${tg&&tg.text}"`);
  // 10: label rect against the finger box and the ring box
  const lb=await p.evaluate(()=>{const r=__sf.label.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom};});
  const fb={l:to.x-22,t:to.y-18,r:to.x+22,b:to.y+18},rb={l:spot(2).x-33,t:spot(2).y-15,r:spot(2).x+33,b:spot(2).y+18};
  const ov=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
  note('10 label placement',!ov(lb,fb)&&!ov(lb,rb),`${tag}: label at y ${lb.t.toFixed(0)}–${lb.b.toFixed(0)}, finger at y ${to.y.toFixed(0)}, ring at y ${spot(2).y}`);
  await shot(p,`mid-place-${tag}.png`);
  await touch(p,'touchEnd');await waitAnim(p);
  let t=await p.evaluate(()=>({...__sf.t}));
  note('12 settle time',t.end-t.start<=120,`${tag}: pin Place ${(t.end-t.start).toFixed(0)} ms`);
  await frame(p);await shot(p,`landed-place-${tag}.png`);
  // 18: same sprite in hand and rack
  const r18=await p.evaluate(()=>{const im=document.querySelector('.pc[data-k="rack"][data-i="2"] img');const r=im.getBoundingClientRect();return{nw:im.naturalWidth,nh:im.naturalHeight,s:r.width/im.naturalWidth};});
  note('18 same pin in hand and rack',r18.nw===PIN.w&&r18.nh===PIN.h&&r18.s===PIN.s&&S[S.length-1].nat[0]===PIN.w&&S[S.length-1].nat[1]===PIN.h&&S[S.length-1].sc[0]===PIN.s,`${tag}: held ${S[S.length-1].nat.join('x')} x${S[S.length-1].sc[0]}, rack ${r18.nw}x${r18.nh} x${r18.s}`);
  await checkSprites(p,tag+' after Place');
  // 15: undo after Place, and still enabled 10 s later (only at 390x700, it takes 10 s)
  if(w===390){await sleep(10000);}
  let un=await p.evaluate(()=>!document.getElementById('undo').disabled);
  note('15 undo',un,`${tag}: Undo enabled ${w===390?'10 s':'right'} after the drop: ${un}`);
  // ---- Replace (Burner onto Twin at spot 2) mid-drag shot, then back off to no target, return
  const s0=await p.evaluate(()=>JSON.stringify(__sf.S));
  c=await center(p,'.pc[data-k="pin"][data-i="2"]');to=fin(spot(1));
  await drag(p,{x:c.x,y:c.y},to,16,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Replace · $4',`${tag}: pin onto another kind → "${tg}"`);
  await shot(p,`mid-replace-${tag}.png`);
  // 11 hysteresis: hotspot at the midpoint between back-row spots 7 and 8, ±4 px
  const mid={x:(spot(6).x+spot(7).x)/2,y:spot(6).y+__LIFT};
  await touch(p,'touchMove',mid.x-10,mid.y);await frame(p);
  let tl=[];for(let k=0;k<12;k++){await touch(p,'touchMove',mid.x+(k%2?4:-4),mid.y);await frame(p);tl.push(await p.evaluate(()=>{const t=__sf.target();return t?t.i:null;}));}
  let ch=0;for(let k=1;k<tl.length;k++)if(tl[k]!==tl[k-1])ch++;
  note('11 hysteresis',ch<=1,`${tag}: ${ch} changes over 12 ±4 px moves (targets ${[...new Set(tl)].join(',')})`);
  // 13 return: move to empty floor (deck's left edge, no spot within 54 px) and release
  const rest0=await center(p,'.pc[data-k="pin"][data-i="2"]');
  await touch(p,'touchMove',l.deck.x+4,l.deck.y+l.deck.h-4);await frame(p);
  tg=await p.evaluate(()=>__sf.target());
  await watch(p);await touch(p,'touchEnd');await waitAnim(p);{const w=await p.evaluate(()=>__w);note('5 whole px in motion (return)',w.bad===0,`${tag}: ${w.n} return frames, ${w.bad} fractional`);}
  t=await p.evaluate(()=>__sf.t);
  const rest1=await center(p,'.pc[data-k="pin"][data-i="2"]');const s1=await p.evaluate(()=>JSON.stringify(__sf.S));
  note('13 return',!tg&&t.kind==='return'&&t.end-t.start<=220&&t.x===Math.round(rest0.l)&&t.y===Math.round(rest0.t)&&s0===s1,`${tag}: no target → back in ${(t.end-t.start).toFixed(0)} ms, end ${t.x},${t.y} vs rest ${rest0.l},${rest0.t}; state unchanged ${s0===s1}`);
  // ---- Level up (Runner onto Runner at spot 5) mid-drag shot, drop, undo
  c=await center(p,'.pc[data-k="pin"][data-i="0"]');to=fin(spot(4));
  await drag(p,{x:c.x,y:c.y},to,16,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Level up · $6',`${tag}: pin onto a copy → "${tg}"`);
  await shot(p,`mid-levelup-${tag}.png`);
  let before=await p.evaluate(()=>JSON.stringify(__sf.S));
  await watch(p);await touch(p,'touchEnd');await waitAnim(p);{const w=await p.evaluate(()=>__w);note('5 whole px in motion (settle)',w.bad===0,`${tag}: ${w.n} settle frames, ${w.bad} fractional`);}
  t=await p.evaluate(()=>__sf.t);note('12 settle time',t.end-t.start<=120,`${tag}: Level up ${(t.end-t.start).toFixed(0)} ms`);
  await frame(p);await shot(p,`landed-levelup-${tag}.png`);
  await p.click('#undo');let afterU=await p.evaluate(()=>JSON.stringify(__sf.S));note('15 undo',before===afterU,`${tag}: Undo after Level up restores state: ${before===afterU}`);
  // ---- Fit (Lantern onto the plain pin at spot 4)
  c=await center(p,'.pc[data-k="pow"][data-i="0"]');to=fin(band(3));
  await drag(p,{x:c.x,y:c.y},to,16,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();const im=document.querySelector('.pc[data-k="rack"][data-i="3"] img');return t&&{txt:t.el.textContent,prev:im.src===__sf.pinArtSrc('plain',['lantern'])};});
  note('9 labels',tg&&tg.txt==='Fit · $5',`${tag}: power onto a pin → "${tg&&tg.txt}", preview sprite swapped: ${tg&&tg.prev}`);
  note('8 preview within one frame',tg&&tg.prev,`${tag}: Fit preview on the frame the target changed`);
  await shot(p,`mid-fit-${tag}.png`);
  before=await p.evaluate(()=>JSON.stringify(__sf.S));
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);note('12 settle time',t.end-t.start<=120,`${tag}: Fit ${(t.end-t.start).toFixed(0)} ms`);
  await checkSprites(p,tag+' after Fit');
  await p.click('#undo');afterU=await p.evaluate(()=>JSON.stringify(__sf.S));note('15 undo',before===afterU,`${tag}: Undo after Fit: ${before===afterU}`);
  // ---- Swap (rack pin at spot 9 'target' onto spot 8)
  c=await center(p,'.pc[data-k="rack"][data-i="8"]');to=fin(spot(7));
  await drag(p,{x:c.x,y:c.y},to,16,{keep:true});await sleep(120);await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Swap',`${tag}: rack pin onto rack pin → "${tg}"`);
  await shot(p,`mid-swap-${tag}.png`);
  before=await p.evaluate(()=>JSON.stringify(__sf.S));
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);note('12 settle time',t.end-t.start<=120,`${tag}: Swap ${(t.end-t.start).toFixed(0)} ms`);
  await checkSprites(p,tag+' after Swap');
  await p.click('#undo');afterU=await p.evaluate(()=>JSON.stringify(__sf.S));note('15 undo',before===afterU,`${tag}: Undo after Swap: ${before===afterU}`);
  // ---- Move and Sell: tap the pin at spot 1 (plain + Spark), drag its ring from the card
  c=await center(p,'.pc[data-k="rack"][data-i="0"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchMove',c.x+3,c.y+2);await frame(p);await touch(p,'touchEnd');await sleep(60);
  const card=await p.evaluate(()=>!document.getElementById('card').hidden&&!!document.querySelector('#card .pc[data-k="ring"]'));
  const s14=await p.evaluate(()=>JSON.stringify(__sf.S));
  note('14 tap vs drag',card&&s14===afterU,`${tag}: 3 px move then release opens the card (${card}), nothing bought`);
  await shot(p,`card-${tag}.png`);
  await checkSprites(p,tag+' card open');
  c=await center(p,'#card .pc[data-k="ring"]');to=fin(band(2));
  await drag(p,{x:c.x,y:c.y},to,20,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Move · $1',`${tag}: ring from a card onto another pin → "${tg}"`);
  // on to Sell
  const sell=await center(p,'#sell');await touch(p,'touchMove',sell.x,sell.y+__LIFT);await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Sell · +$3',`${tag}: ring onto Sell → "${tg}"`);
  await shot(p,`mid-sell-${tag}.png`);
  before=await p.evaluate(()=>JSON.stringify(__sf.S));
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);
  const cash=await p.evaluate(()=>__sf.S.cash);
  await p.click('#undo');afterU=await p.evaluate(()=>JSON.stringify(__sf.S));note('15 undo',before===afterU,`${tag}: Undo after Sell (cash was ${cash}): ${before===afterU}`);
  // ---- Ball: Place into the empty slot, then the other ball → Replace
  c=await center(p,'.pc[data-k="ball"][data-i="0"]');to={x:l.ballSlot.x,y:l.ballSlot.y+__LIFT};
  await drag(p,{x:c.x,y:c.y},to,20,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Buy · $6',`${tag}: ball onto empty slot → "${tg}"`);
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);note('12 settle time',t.end-t.start<=140,`${tag}: ball ${(t.end-t.start).toFixed(0)} ms`);
  await checkSprites(p,tag+' after ball');
  c=await center(p,'.pc[data-k="ball"][data-i="1"]');to={x:l.ballSlot.x+20,y:l.ballSlot.y-30+__LIFT};
  await drag(p,{x:c.x,y:c.y},to,20,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});note('9 labels',tg==='Replace · $5',`${tag}: ball over an owned ball → "${tg}"`);
  await touch(p,'touchEnd');await waitAnim(p);
  // gear
  c=await center(p,'.pc[data-k="gear"][data-i="0"]');to={x:l.gearSlot.x,y:l.gearSlot.y+__LIFT};
  await drag(p,{x:c.x,y:c.y},to,20,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&t.el.textContent;});
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);note('12 settle time',t.end-t.start<=140,`${tag}: gear "${tg}" ${(t.end-t.start).toFixed(0)} ms`);
  await shot(p,`after-buys-${tag}.png`);
  // ---- too little money: return, cash unchanged
  await p.evaluate(()=>{__sf.S.cash=2;__sf.render();});const sPoor=await p.evaluate(()=>JSON.stringify(__sf.S));
  c=await center(p,'.pc[data-k="pin"][data-i="2"]');const rp=c;to=fin(spot(5));
  await drag(p,{x:c.x,y:c.y},to,16,{keep:true});await frame(p);
  tg=await p.evaluate(()=>{const t=__sf.target();return t&&{txt:t.el.textContent,bad:t.bad,strike:!!t.el.querySelector('.poor')};});
  await shot(p,`mid-poor-${tag}.png`);
  await touch(p,'touchEnd');await waitAnim(p);t=await p.evaluate(()=>__sf.t);const sPoor2=await p.evaluate(()=>JSON.stringify(__sf.S));
  note('13 return',t.kind==='return'&&t.end-t.start<=220&&sPoor===sPoor2&&t.x===Math.round(rp.l)&&t.y===Math.round(rp.t),`${tag}: too little money ("${tg&&tg.txt}", struck ${tg&&tg.strike}) → back in ${(t.end-t.start).toFixed(0)} ms, state unchanged ${sPoor===sPoor2}`);
  // ---- 14: 7 px starts a drag
  c=await center(p,'.pc[data-k="pow"][data-i="1"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchMove',c.x+7,c.y);await frame(p);
  const hd=await p.evaluate(()=>!!__sf.held());await touch(p,'touchEnd');await waitAnim(p);
  note('14 tap vs drag',hd,`${tag}: 7 px move starts a drag: ${hd}`);
  // reroll: new pieces step into the cradles (steps(4), 240 ms); afterwards every sprite is back on whole px
  await p.evaluate(()=>{__sf.S.cash=20;__sf.render();});await p.click('#roll');await sleep(120);await shot(p,`mid-reroll-${tag}.png`);await sleep(250);
  await checkSprites(p,tag+' after reroll');
  // 20: the game's look
  const look=await p.evaluate(()=>{const cs=getComputedStyle(document.body),r=getComputedStyle(document.documentElement);
    return{label:getComputedStyle(__sf.label).fontFamily,head:getComputedStyle(document.querySelector('#card h3')||document.querySelector('#log h2')).fontFamily,
      v:['--accent','--coin','--panel','--ink'].map(k=>cs.getPropertyValue(k).trim()),pick:!!document.getElementById('pick'),not:!!document.getElementById('notThis'),why:document.querySelectorAll('#why button').length,copy:!!document.getElementById('copy')};});
  note('20 game look',look.label.startsWith('Jost')&&/^"?Fugaz One/.test(look.head)&&look.v.join()==='#d86a28,#ffd866,#3a2016,#1d100a'&&look.pick&&look.not&&look.why>0&&look.copy,`${tag}: label ${look.label.split(',')[0]}, heading ${look.head.split(',')[0]}, vars ${look.v.join(' ')}, Pick/Not this(${look.why} reasons)/Copy present`);
  const sc1=await p.evaluate(()=>[document.documentElement.scrollHeight,innerHeight,scrollY]);note('16 no scrolling',sc1[0]<=sc1[1]&&sc1[2]===0,`${tag} after drags ${sc1.join('/')}`);

  // ---- 21: the held-state marks
  await p.close();p=await open(br,w,h);
  const litCount=(cols,box)=>p.evaluate((cols,box)=>{const cv=document.getElementById('lit'),q=cv.getContext('2d'),l=__sf.L,o={};cols.forEach(c=>o[c]=0);
    const x0=box?Math.max(0,Math.floor((box.x-l.fx)/2)):0,y0=box?Math.max(0,Math.floor((box.y-l.fy)/2)):0,x1=box?Math.min(cv.width,Math.ceil((box.x+box.w-l.fx)/2)):cv.width,y1=box?Math.min(cv.height,Math.ceil((box.y+box.h-l.fy)/2)):cv.height;
    const d=q.getImageData(0,0,cv.width,cv.height).data;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*cv.width+x)*4;if(!d[i+3])continue;const hx='#'+[d[i],d[i+1],d[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');if(hx in o)o[hx]++;}return o;},cols,box);
  const F=await p.evaluate(()=>__sf.FAINT);
  const mk=await p.evaluate(()=>({arw:[...document.querySelectorAll('.arw')].map(e=>+e.dataset.arw),mk:[...document.querySelectorAll('.lvmk')].map(e=>+e.dataset.mk)}));
  note('21 held-state marks',mk.arw.join()==='0'&&mk.mk.join()==='4',`${tag} before any drag: level-up arrow on shop pin(s) ${mk.arw.join(',')}, matching mark on rack spot(s) ${mk.mk.map(i=>i+1).join(',')} (Runner on the counter, your Runner at spot 5)`);
  // a shop pin held (Runner): every spot lit faintly, its Runner in gold
  c=await center(p,'.pc[data-k="pin"][data-i="0"]');await drag(p,{x:c.x,y:c.y},{x:l.cx+150,y:l.deck.y-60},10,{keep:true});await frame(p);
  let hs=await p.evaluate(()=>__sf.hold());let perSpot=[];for(const s of l.spots){const n=await litCount([F.ring,F.gold],{x:s.x-30,y:s.y-24,w:60,h:30});perSpot.push(n[F.ring]+'/'+n[F.gold]);}
  const lit=perSpot.filter((v,i)=>i!==4&&+v.split('/')[0]>10).length,gold=+perSpot[4].split('/')[1];
  note('21 held-state marks',hs&&hs.k==='pin'&&hs.lv.join()==='4'&&lit===9&&gold>10,`${tag} shop pin held: ${lit}/9 spots ringed faintly, spot 5 gold (${gold} px), no rack pin changed`);
  await shot(p,`held-pin-${tag}.png`);
  // over the plain pin at spot 3: Place, the new pin ghosted in the spot, the old one stepped aside
  await touch(p,'touchMove',fin(spot(2)).x,fin(spot(2)).y);await frame(p);
  let gh=await p.evaluate(()=>({g:__sf.ghost(),want:__sf.pinArtSrc('runner',[]),op:document.querySelector('.pc[data-k="rack"][data-i="2"]').style.opacity,lbl:__sf.target()&&__sf.target().label}));
  note('21 held-state marks',gh.g&&gh.g.src===gh.want&&gh.op==='0'&&gh.lbl==='Place · $6',`${tag} Place preview: ghost ${gh.g?'shown':'missing'} (${gh.g&&gh.g.src===gh.want?'the Runner':'wrong sprite'}), old pin opacity ${gh.op}, label "${gh.lbl}"`);
  await touch(p,'touchMove',l.deck.x+4,l.deck.y-200);await frame(p);await touch(p,'touchEnd');await waitAnim(p);await sleep(30);
  let clean=await p.evaluate(()=>({h:__sf.hold(),g:__sf.ghost(),bad:__sf.S.rack.map((it,i)=>{const e=document.querySelector('.pc[data-k="rack"][data-i="'+i+'"]');return e.style.opacity||e.querySelector('img').src!==__sf.pinArtSrc(it.t,it.pw)?i:-1;}).filter(i=>i>=0)}));
  let litAfter=await litCount([F.ring,F.gold]);
  note('21 held-state marks',!clean.h&&!clean.g&&!clean.bad.length&&!litAfter[F.ring]&&!litAfter[F.gold],`${tag} after a return: marks ${clean.h?'LEFT':'gone'}, ghost ${clean.g?'LEFT':'gone'}, rack sprites changed ${clean.bad.length}, lit px ${litAfter[F.ring]+litAfter[F.gold]}`);
  // a power held, spot 5 full (Runner given a third power): the same quiet cue as a held pin, a faint ring under each pin that can take it,
  // none under the full one; no rack pin changes its sprite or fades, and nothing is drawn over the pins
  await p.evaluate(()=>{__sf.S.rack[4].pw.push('spark');__sf.render();});
  const rackSame=()=>p.evaluate(()=>__sf.S.rack.map((it,i)=>{const e=document.querySelector('.pc[data-k="rack"][data-i="'+i+'"]');return e.style.opacity||getComputedStyle(e).opacity!=='1'||e.querySelector('img').src!==__sf.pinArtSrc(it.t,it.pw)?i:-1;}).filter(i=>i>=0));
  const ovOnPin=i=>p.evaluate(i=>{const cv=document.getElementById('ov'),q=cv.getContext('2d'),s=__sf.L.spots[i],x=Math.round((s.x-18)/2),y=Math.round((s.y-92)/2),d=q.getImageData(x,y,18,40).data;let n=0;for(let k=3;k<d.length;k+=4)if(d[k])n++;return n;},i);
  c=await center(p,'.pc[data-k="pow"][data-i="0"]');await drag(p,{x:c.x,y:c.y},{x:l.cx+150,y:l.deck.y-60},10,{keep:true});await frame(p);
  hs=await p.evaluate(()=>__sf.hold());perSpot=[];for(const s of l.spots){const n=await litCount([F.ring,F.gold],{x:s.x-30,y:s.y-24,w:60,h:30});perSpot.push(n[F.ring]);}
  const litP=perSpot.filter((v,i)=>i!==4&&v>10).length,litFull=perSpot[4];let changed=await rackSame(),ovPx=0;for(let i=0;i<10;i++)ovPx+=await ovOnPin(i);
  note('21 held-state marks',hs&&hs.k==='pow'&&hs.ok.length===9&&!hs.ok.includes(4)&&litP===9&&litFull===0,`${tag} power held: ${litP}/9 pins with a free band ringed faintly, the full pin (spot 5) ${litFull} ring px`);
  note('21 held-state marks',!changed.length&&ovPx===0,`${tag} power held: rack sprites changed or faded on ${changed.length} pins, ${ovPx} overlay px over the pins (no sockets)`);
  await shot(p,`held-power-${tag}.png`);
  // hover the plain pin at spot 3: Fit, the band appears on that pin only
  await touch(p,'touchMove',fin(band(2)).x,fin(band(2)).y);await frame(p);
  let fp=await p.evaluate(()=>{const t=__sf.target(),im=document.querySelector('.pc[data-k="rack"][data-i="2"] img'),pv=document.getElementById('pvtop');
    return{lbl:t&&t.label,fit:im.src===__sf.pinArtSrc('plain',['lantern']),top:pv.style.display==='block'&&pv.src===__sf.pinArtSrc('plain',['lantern']),others:__sf.S.rack.map((it,i)=>i!==2&&document.querySelector('.pc[data-k="rack"][data-i="'+i+'"] img').src!==__sf.pinArtSrc(it.t,it.pw)?i:-1).filter(i=>i>=0).length};});
  note('21 held-state marks',fp.lbl==='Fit · $5'&&fp.fit&&fp.top&&!fp.others,`${tag} power over spot 3: "${fp.lbl}", band on the hovered pin ${fp.fit}, preview above the hand ${fp.top}, other pins changed ${fp.others}`);
  // over the full pin: Full, nothing changes; dropped there it goes back, unbought
  await touch(p,'touchMove',fin(band(4)).x,fin(band(4)).y);await frame(p);
  let ff=await p.evaluate(()=>{const t=__sf.target();return{lbl:t&&t.label,bad:t&&t.bad};});changed=await rackSame();
  note('21 held-state marks',ff.lbl==='Full'&&ff.bad==='full'&&!changed.length,`${tag} power over the full pin: "${ff.lbl}" (${ff.bad}), rack sprites changed ${changed.length}`);
  const cash0=await p.evaluate(()=>__sf.S.cash);await touch(p,'touchEnd');await waitAnim(p);await sleep(30);
  clean=await p.evaluate(()=>({h:__sf.hold(),cash:__sf.S.cash,sold:!!__sf.S.pows[0].sold,home:!document.querySelector('.pc[data-k="pow"][data-i="0"]').classList.contains('gone'),pw:__sf.S.rack[4].pw.length}));changed=await rackSame();
  litAfter=await litCount([F.ring,F.gold]);
  note('21 held-state marks',!clean.h&&!changed.length&&clean.cash===cash0&&!clean.sold&&clean.home&&clean.pw===3&&!litAfter[F.ring],`${tag} dropped on the full pin: back in the dish ${clean.home}, cash ${cash0} → ${clean.cash}, marks ${clean.h?'LEFT':'gone'}, rack sprites or opacity off on ${changed.length} pins, lit px ${litAfter[F.ring]}`);
  await p.evaluate(()=>{__sf.S.rack[4].pw.pop();__sf.render();});
  // a ball held, short of the rack: its slot ringed faintly
  c=await center(p,'.pc[data-k="ball"][data-i="0"]');await drag(p,{x:c.x,y:c.y},{x:c.x-40,y:c.y+20},8,{keep:true});await frame(p);
  const bs=l.ballSlot,bl=await litCount([F.ring],{x:bs.x-40,y:bs.y,w:80,h:40}),tb=await p.evaluate(()=>__sf.target());
  note('21 held-state marks',bl[F.ring]>10&&!tb,`${tag} ball held, no target yet: its slot ringed faintly (${bl[F.ring]} px)`);
  await touch(p,'touchEnd');await waitAnim(p);
  // the gear: the 26x26 drawing at x2 (2 CSS px per art px, as the pins), standing on its plinth in the light case, a paper name tag on the
  // counter's edge like the pins' (not over the third pin's tag), its price pill on the case
  const gr=await p.evaluate(()=>{const im=document.querySelector('.pc[data-k="gear"] img'),r=im.getBoundingClientRect(),cs=document.querySelector('.case'),cr=cs.getBoundingClientRect(),
    tg=document.querySelector('.gtag .ntag'),tr=tg.getBoundingClientRect(),pt=[...document.querySelectorAll('.ntag')].filter(e=>!e.closest('.gtag')).map(e=>e.getBoundingClientRect()),
    pl=document.querySelector('.plate[data-src="gear0"]').getBoundingClientRect(),bg=getComputedStyle(cs).backgroundImage,k=__sf.S.gearO.t;
    return{fine:im.src===__sf.GEARF[k],nat:[im.naturalWidth,im.naturalHeight],w:r.width,inCase:r.left>=cr.left&&r.right<=cr.right&&r.bottom<=cr.bottom,
      tag:tg.textContent,name:document.querySelector('.gtag').dataset.cx&&tg.textContent,clear:pt.every(q=>q.right<=tr.left||q.left>=tr.right),dx:Math.abs((tr.left+tr.right)/2-(r.left+r.right)/2),
      pill:pl.bottom>cr.top&&pl.top<cr.top,light:/gradient/.test(bg)};});
  note('21 held-state marks',gr.fine&&gr.nat.join()==='26,26'&&gr.w===52&&gr.inCase&&gr.clear&&gr.pill&&gr.light&&gr.dx<=40,`${tag} gear: fine 26x26 art ${gr.fine}, ${gr.w} px wide (x${gr.w/26}), in its case ${gr.inCase}, tag "${gr.tag}" ${gr.dx.toFixed(0)} px off the gear's centre and clear of the pins' tags ${gr.clear}, pill on the case ${gr.pill}`);
  // ---- 23: the powers as rings alone; the cash in the top bar
  const rz=w===390&&h>=660?'28':'24';
  const ringArt=()=>p.evaluate(()=>{const out=[];for(const im of document.querySelectorAll('.pc[data-k="pow"] img,.pc[data-k="ring"] img,#card .well img,#held')){
      const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const q=c.getContext('2d');q.drawImage(im,0,0);const a=(x,y)=>q.getImageData(x,y,1,1).data[3];
      const r=im.getBoundingClientRect();out.push({src:im.src,where:im.id||im.closest('.pc,.well').dataset.k||'well',nat:im.naturalWidth+'x'+im.naturalHeight,w:r.width,h:r.height,
        corners:a(0,0)+a(c.width-1,0)+a(0,c.height-1)+a(c.width-1,c.height-1),hole:a(Math.round(c.width/2),Math.round(c.height/2))});}return out;});
  const isRing=(o,z)=>Object.values(RINGS[z]).includes(o.src)&&o.corners===0&&o.hole===0;
  let ra=await ringArt();const dishR=ra.filter(o=>o.where==='pow');
  note('23 rings alone, cash on top',dishR.length===3&&dishR.every(o=>isRing(o,rz)&&o.nat===(rz==='28'?'28x27':'24x20')&&Math.min(o.w,o.h)>=40),`${tag} dish: ${dishR.length} powers, ring-only ${rz==='28'?'28x27':'24x20'} art ${dishR.every(o=>isRing(o,rz))} (corners and the hole see through), sides ${dishR.map(o=>o.w+'x'+o.h).join(', ')} px`);
  const cashAt=()=>p.evaluate(()=>{const c=document.getElementById('cash'),hd=document.getElementById('head'),ro=document.getElementById('readout'),sl=document.getElementById('sell'),cr=c.getBoundingClientRect(),hr=hd.getBoundingClientRect(),rr=ro.getBoundingClientRect(),sr=sl.getBoundingClientRect();
    const top=document.elementFromPoint(cr.left+cr.width/2,cr.top+cr.height/2);
    return{inHead:c.parentElement===hd&&cr.top>=hr.top-1&&cr.bottom<=hr.bottom+4,right:Math.round(hr.right-cr.right),vis:getComputedStyle(c).visibility==='visible'&&c.offsetParent!==null&&(top===c||c.contains(top)||!top||top.id==='ov'||top.id==='held'),
      ro:getComputedStyle(ro).display!=='none'?{r:rr.right,l:cr.left}:null,clearRO:rr.right<=cr.left||getComputedStyle(ro).display==='none',text:c.textContent,sell:sl.textContent,farFromSell:cr.bottom<sr.top-40,fs:parseFloat(getComputedStyle(c).fontSize)};});
  let ca=await cashAt();const cash23=await p.evaluate(()=>'$'+__sf.S.cash);
  note('23 rings alone, cash on top',ca.inHead&&ca.right<=1&&ca.vis&&ca.text===cash23&&ca.sell==='Sell'&&ca.farFromSell&&ca.fs>=13,`${tag} at rest: cash "${ca.text}" in the top bar ${ca.inHead}, ${ca.right} px from its right end, ${ca.fs} px, Sell reads "${ca.sell}", well clear of Sell ${ca.farFromSell}`);
  // a power held over a pin (Fit): the readout in the strip, the cash still in view beside it; the ring in the hand is the dish's art
  c=await center(p,'.pc[data-k="pow"][data-i="0"]');await drag(p,{x:c.x,y:c.y},fin(band(2)),12,{keep:true});await frame(p);
  ca=await cashAt();ra=await ringArt();let hl=ra.find(o=>o.where==='held');tg=await p.evaluate(()=>__sf.target()&&__sf.target().label);
  note('23 rings alone, cash on top',tg==='Fit · $5'&&ca.ro&&ca.clearRO&&ca.vis&&hl&&isRing(hl,rz),`${tag} power held over a pin ("${tg}"): readout ends at x ${ca.ro&&ca.ro.r.toFixed(0)}, cash from x ${ca.ro&&ca.ro.l.toFixed(0)}, cash in view ${ca.vis}; ring in the hand ring-only ${!!hl&&isRing(hl,rz)}`);
  await shot(p,`held-fit-cash-${tag}.png`);
  await touch(p,'touchMove',l.deck.x+4,l.deck.y+l.deck.h-4);await frame(p);await touch(p,'touchEnd');await waitAnim(p);
  // the card of a power, then a rack pin's card: its rings ring-only (24x20) in a little dish; one held over Sell, the cash still on top
  c=await center(p,'.pc[data-k="pow"][data-i="1"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchEnd');await sleep(80);
  ra=await ringArt();const well=ra.filter(o=>o.where==='well');
  note('23 rings alone, cash on top',well.length===1&&isRing(well[0],'24'),`${tag} a power's card: its art ring-only 24x20 ${well.length===1&&isRing(well[0],'24')}`);
  await shot(p,`card-power-${tag}.png`);
  await p.evaluate(()=>document.querySelector('#card .x').click());await sleep(30);
  c=await center(p,'.pc[data-k="rack"][data-i="4"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchEnd');await sleep(80);
  ra=await ringArt();const cr23=ra.filter(o=>o.where==='ring');
  note('23 rings alone, cash on top',cr23.length===2&&cr23.every(o=>isRing(o,'24')),`${tag} a pin's card: ${cr23.length} rings, ring-only 24x20 ${cr23.every(o=>isRing(o,'24'))}`);
  c=await center(p,'#card .pc[data-k="ring"]');const sl23=await center(p,'#sell');await drag(p,{x:c.x,y:c.y},{x:sl23.x,y:sl23.y+__LIFT},14,{keep:true});await frame(p);
  ca=await cashAt();ra=await ringArt();hl=ra.find(o=>o.where==='held');tg=await p.evaluate(()=>__sf.target()&&__sf.target().label);
  note('23 rings alone, cash on top',tg&&/^Sell · \+\$\d$/.test(tg)&&/^\+\$\d$/.test(ca.sell)&&ca.vis&&ca.clearRO&&ca.text===cash23&&hl&&isRing(hl,'24'),`${tag} ring over Sell ("${tg}"): Sell reads "${ca.sell}", cash "${ca.text}" in view on top ${ca.vis}, ring in the hand ring-only ${!!hl&&isRing(hl,'24')}`);
  await shot(p,`sell-cash-${tag}.png`);
  await touch(p,'touchMove',l.deck.x+4,l.deck.y+l.deck.h-4);await frame(p);await touch(p,'touchEnd');await waitAnim(p);await sleep(250);
  await p.evaluate(()=>{const x=document.querySelector('#card .x');if(x)x.click();});
  // ---- 22: the trophy shelf and the log head
  const tr=await p.evaluate(()=>{const c=document.getElementById('troph');return{n:__sf.trophies,w:c.width,vis:getComputedStyle(c).display!=='none'};});
  await p.click('#logBtn');await sleep(50);const lh=await p.evaluate(()=>document.getElementById('logText').value.split('\n')[0]);await p.click('#done');
  note('22 trophies and log',tr.n===2&&tr.vis&&tr.w===26&&/Pro shop counter/.test(lh)&&/trophies 2/.test(lh)&&lh.includes(`${w}x${h}`)&&/rack pins big/.test(lh)&&/stage rec/.test(lh),`${tag} default: ${tr.n} trophies (canvas ${tr.w} art px); log head "${lh}"`);
  for(const n of [0,3]){const pt=await open(br,w,h,'?trophies='+n);const t=await pt.evaluate(()=>{const c=document.getElementById('troph');return{n:__sf.trophies,w:c.width,vis:getComputedStyle(c).display!=='none'};});
    note('22 trophies and log',t.n===n&&(n?t.vis&&t.w===n*11+(n-1)*4:!t.vis),`${tag} ?trophies=${n}: ${t.n}, shelf canvas ${t.vis?t.w+' art px':'hidden'}`);await shot(pt,`trophies-${n}-${tag}.png`);await pt.close();}
  if(p.errs.length)note('page errors',false,p.errs.join(' | '));
  await p.close();
  // ?look=night: floor colours from FLOORS.night
  p=await open(br,w,h,'?look=night&lift=48');const nl=await p.evaluate(()=>{const l=__sf.L,cv=document.getElementById('bg'),q=cv.getContext('2d');const cols=new Set();
    for(let y=4;y<cv.height-2;y+=5)for(let x=4;x<cv.width-4;x+=3){const d=q.getImageData(x,y,1,1).data;cols.add('#'+[...d].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''));}
    return{cols:[...cols],lift:__sf.lift,stage:document.body.dataset.stage};});
  const nightF=['#2a3470','#0c1030','#10153a','#1c2458','#05071a'];
  note('20 game look',nl.stage==='night'&&nl.cols.every(c=>nightF.includes(c))&&nl.lift===48,`${tag} ?look=night: deck colours ${nl.cols.join(' ')}; ?lift=48 → ${nl.lift}`);
  await shot(p,`night-${tag}.png`);await p.close();}
console.log(`pins ${PIN.w}x${PIN.h} x${PIN.s}`);
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for(const [w,h] of [[390,700],[360,600]])try{await runSize(br,w,h);}catch(e){note('test error',false,`${w}x${h}: ${e.message.split('\n')[0]}`);}
  await br.close();
  const keys=Object.keys(R).sort((a,b)=>parseInt(a)-parseInt(b));
  for(const k of keys){const all=R[k].every(r=>r.ok);console.log(`${all?'PASS':'FAIL'}  ${k}`);for(const r of R[k])console.log(`      ${r.ok?'ok  ':'FAIL'} ${r.v}`);}
})().catch(e=>{console.error(e);process.exit(1);});
