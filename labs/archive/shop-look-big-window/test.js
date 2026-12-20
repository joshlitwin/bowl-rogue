// Feel checklist (docs/design/shop-feel-r3/RESEARCH.md section 3) for the Big Window page (shop look round 4), in headless Chrome with CDP touch events,
// plus the look checks: all 12 ?bd= backdrops, the window at x2, pins composed exactly as the game's pinCanvas() draws them.
// Not an iPhone: real touch was not tested.
// usage (from the repo root): node labs/shop-look-big-window/test.js [outdir]
//   default: the page's grid 2 (H40 pins at x2, a 2 px room). GRID=3 runs it on ?grid=3 (round 4 as it was: H24 pins at x3, a 3 px room)
const fs=require('fs'),path=require('path');
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.join(__dirname,'index.html'),OUT=path.resolve(process.argv[2]||'/tmp/big-window/test');
const GRID=process.env.GRID==='3'?3:2,PIN=GRID===3?{h:24,nw:14,nh:29,s:3}:{h:40,nw:18,nh:46,s:2};   // the pin sprite the page should draw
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
  if(GRID===3)q+=(q?'&':'?')+'grid=3';
  await p.goto('file://'+PAGE+q,{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(300);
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
  const pins=sp.filter(s=>s.nh===PIN.nh),small=sp.filter(s=>[20,21,25,26,30,33].includes(s.nh));
  note('17 readable sizes',pins.length>0&&pins.every(s=>s.h>=87&&Math.abs(s.sx-PIN.s)<.001)&&small.every(s=>Math.min(s.w,s.h)>=40),`${tag}: smallest pin ${Math.min(...pins.map(s=>s.h))} px, smallest ring/ball/gear side ${Math.min(...small.map(s=>Math.min(s.w,s.h)))} px`);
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
  note('18 same pin in hand and rack',r18.nw===PIN.nw&&r18.nh===PIN.nh&&r18.s===PIN.s&&S[S.length-1].nat[0]===PIN.nw&&S[S.length-1].nat[1]===PIN.nh&&S[S.length-1].sc[0]===PIN.s,`${tag}: held ${S[S.length-1].nat.join('x')} x${S[S.length-1].sc[0]}, rack ${r18.nw}x${r18.nh} x${r18.s}`);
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
  if(p.errs.length)note('page errors',false,p.errs.join(' | '));
  await p.close();
  // ?look=night: floor colours from FLOORS.night
  p=await open(br,w,h,'?look=night&lift=48');const nl=await p.evaluate(()=>{const l=__sf.L,U=__sf.grid,A=v=>Math.round((v-l.ox)/U),cv=document.getElementById('bg'),q=cv.getContext('2d');const cols=new Set();
    for(let y=A(l.deck.y)+4;y<A(l.deck.y+l.deck.h)-2;y+=5)for(let x=A(l.deck.x+l.gut);x<A(l.deck.x+l.deck.w-l.gut);x+=3){const d=q.getImageData(x,y,1,1).data;cols.add('#'+[...d].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''));}
    return{cols:[...cols],lift:__sf.lift,stage:document.body.dataset.stage};});
  const nightF=['#2a3470','#0c1030','#10153a','#1c2458','#05071a'];
  note('20 game look',nl.stage==='night'&&nl.cols.every(c=>nightF.includes(c))&&nl.lift===48,`${tag} ?look=night: deck colours ${nl.cols.join(' ')}; ?lift=48 → ${nl.lift}`);
  await shot(p,`night-${tag}.png`);await p.close();
  // every backdrop: it loads, sets its stage, the window is the backdrop at x2 on whole px, no scroll, readout shows the look's name, display colours from the look
  for(const bd of ['lounge','sunset','league','lot','rain','machine','crt','tank','field','town','eclipse','orbit']){p=await open(br,w,h,'?bd='+bd);
    const r=await p.evaluate(()=>{const wn=document.getElementById('win'),r=wn.getBoundingClientRect(),cs=getComputedStyle(document.body),lk=ART.look[__sf.BD];
      return{bd:__sf.BD,stage:document.body.dataset.stage||'rec',theme:lk[3],sx:r.width/wn.width,sy:r.height/wn.height,x:r.left,y:r.top,cols:wn.width,sign:document.getElementById('sign').textContent,name:lk[2],
        bg:cs.getPropertyValue('--disp-bg').trim(),want:lk[4][4],scroll:document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth};});
    const al=await p.evaluate(()=>{const l=__sf.L,U=__sf.grid;return [l.win.x,l.win.y,l.win.x+l.win.w].every(v=>((v-l.ox)%U+U)%U===0)||U===3;});
    note('23 window on the scene grid',al,`${tag} ?bd=${bd}: window ${al?'on':'OFF'} the ${GRID} px grid`);
    note('21 backdrops',r.bd===bd&&r.stage===r.theme&&r.sx===2&&r.sy===2&&Number.isInteger(r.x)&&Number.isInteger(r.y)&&r.sign===r.name&&r.bg===r.want&&r.scroll&&!p.errs.length,
      `${tag} ?bd=${bd}: stage ${r.stage}, window ${r.cols} cols x${r.sx} at ${r.x},${r.y}, sign "${r.sign}", disp ${r.bg}${p.errs.length?' ERR '+p.errs.join('|'):''}`);
    await checkSprites(p,tag+' ?bd='+bd);await p.close();}
  // pins: the sync composer gives the same pixels as the helpers' pinCanvas(), bare and with 1 to 3 powers
  p=await open(br,w,h);const pc=await p.evaluate(async()=>{const cases=[['plain',[]],['runner',['quick','head','spark']],['glass',['bomb']],['crown',['slow','shield']],['furnace',['toll','tap','pull']],['twin',['rent','lantern','spark']]];let bad=[];
    for(const [t,pw] of cases){const a=await pinCanvas(__sf.pin.h,t,pw),im=new Image();im.src=__sf.pinArtSrc(t,pw);await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);
      const A=a.getContext('2d').getImageData(0,0,a.width,a.height).data,B=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<A.length;i++)if(A[i]!==B[i])n++;if(n||a.width!==__sf.pin.nat[0]||a.height!==__sf.pin.nat[1])bad.push(t+'|'+pw+' '+n);}
    return{n:cases.length,bad};});
  note('22 pin art',!pc.bad.length,`${tag}: ${pc.n} pins (0 to 3 powers) identical to pinCanvas(${PIN.h},…): ${pc.bad.join(', ')||'all'}`);await p.close();}
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for(const [w,h] of [[390,700],[360,600]])try{await runSize(br,w,h);}catch(e){note('test error',false,`${w}x${h}: ${e.message.split('\n')[0]}`);}
  await br.close();
  console.log(`grid ${GRID}: pins H${PIN.h} at x${PIN.s}`);
  const keys=Object.keys(R).sort((a,b)=>parseInt(a)-parseInt(b));
  for(const k of keys){const all=R[k].every(r=>r.ok);console.log(`${all?'PASS':'FAIL'}  ${k}`);for(const r of R[k])console.log(`      ${r.ok?'ok  ':'FAIL'} ${r.v}`);}
})().catch(e=>{console.error(e);process.exit(1);});
