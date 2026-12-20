// Headless checks for the Pro-Shop Wall lab against RESEARCH.md section 3 (CDP touch events, DPR 3, 390x700 and 360x600).
// usage: node labs/shop-feel-pro-wall/test.js [outdir]   (mid-drag screenshots go to outdir, default /tmp/sf-pro-wall)
// This is headless Chrome with synthetic touches, not an iPhone.
const fs=require('fs'),path=require('path');
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.join(__dirname,'index.html'),OUT=path.resolve(process.argv[2]||'/tmp/sf-pro-wall');fs.mkdirSync(OUT,{recursive:true});
const F='/home/claude/fonts/node_modules/@fontsource',b64=f=>fs.readFileSync(f).toString('base64');
const FONTCSS=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
const R={};const ok=(n,pass,msg)=>{(R[n]=R[n]||[]).push({pass:!!pass,msg});};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function open(br,w,h,q=''){const p=await br.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.errs=errs;
  await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
  await p.goto('file://'+PAGE+q,{waitUntil:'load'});await p.addStyleTag({content:FONTCSS});await p.evaluate(()=>document.fonts.ready);await sleep(300);
  await p.evaluate(()=>{window.__inMove=false;window.__calls=0;addEventListener('pointermove',()=>{window.__inMove=true;},{capture:true});addEventListener('pointermove',()=>{window.__inMove=false;});
    const g=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(window.__inMove)window.__calls++;return g.call(this);};
    const c=window.getComputedStyle;window.getComputedStyle=function(...a){if(window.__inMove)window.__calls++;return c.apply(this,a);};
    // rAF sampler: the held sprite's rect on every frame while it is shown
    window.__fr=[];window.__samp=false;const loop=()=>{if(window.__samp){const h=document.getElementById('hImg');if(document.getElementById('held').style.display==='block'){const r=h.getBoundingClientRect();window.__fr.push([r.left,r.top]);}}requestAnimationFrame(loop);};loop();});
  p.cdp=await p.target().createCDPSession();return p;}
const raf=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
const touch=async(p,type,x,y)=>{await p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});await raf(p);};
const SF=(p,fn,...a)=>p.evaluate(fn,...a);
const sample=p=>p.evaluate(()=>{const h=__sf.held();if(!h)return null;const r=h.getBoundingClientRect(),cs=getComputedStyle(h),lab=__sf.label(),lr=lab.getBoundingClientRect(),lcs=getComputedStyle(lab);
  return {l:r.left,t:r.top,w:r.width,h:r.height,hs:__sf.hotspot(),td:cs.transitionDuration,an:h.getAnimations().length,tgt:__sf.target(),lab:lab.textContent,labVis:lcs.display!=='none'&&lr.width>0,lr:{l:lr.left,t:lr.top,r:lr.right,b:lr.bottom},op:cs.opacity,scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight,scrollY]};});
// a drag: press at a, steps moves to b (finger points), callback after each move
async function drag(p,a,b,{steps=40,each,end=true,hold=0}={}){await touch(p,'touchStart',a.x,a.y);const out=[];
  for(let k=1;k<=steps;k++){const x=a.x+(b.x-a.x)*k/steps,y=a.y+(b.y-a.y)*k/steps;await touch(p,'touchMove',x,y);if(each){const s=await sample(p);out.push({x,y,s,ts:Date.now()});await each(s,x,y,k);}}
  if(hold)await sleep(hold);if(end)await touch(p,'touchEnd');return out;}
const lift=36;
async function spots(p){return SF(p,()=>__sf.spots());}
const pinPress=(h)=>({x:h.l+h.w/2,y:h.t+h.h/2});
const over=(pt)=>({x:pt.x,y:pt.y+lift});   // finger point that puts the hotspot on pt
async function waitIdle(p){for(let i=0;i<40;i++){const b=await p.evaluate(()=>document.getElementById('held').style.display!=='block');if(b)return;await sleep(20);}}
const rectsOverlap=(a,b)=>!(a.r<=b.l||a.l>=b.r||a.b<=b.t||a.t>=b.b);
async function restChecks(p,tag){return p.evaluate(()=>{const dpr=devicePixelRatio,bad3=[],bad4=[],bad6=[],bad7=[],sizes=[];let minPin=1e9;
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width===0)return false;let n=e;while(n&&n!==document.body){const cs=getComputedStyle(n);if(cs.display==='none'||cs.visibility==='hidden')return false;n=n.parentElement;}return true;};
  for(const e of document.querySelectorAll('img,canvas')){if(!vis(e))continue;const r=e.getBoundingClientRect(),nw=e.tagName==='IMG'?e.naturalWidth:e.width,nh=e.tagName==='IMG'?e.naturalHeight:e.height;
    const sx=r.width/nw,sy=r.height/nh;if(Math.abs(sx-sy)>.001||![2,3].some(s=>Math.abs(sx-s)<.001))bad3.push(`${e.id||e.className||e.tagName} ${sx.toFixed(3)}x${sy.toFixed(3)}`);
    const fl=v=>Math.abs(v*dpr-Math.round(v*dpr))>.01;if(fl(r.left)||fl(r.top))bad4.push(`${e.id||e.className||e.tagName} ${r.left},${r.top}`);
    for(let n=e;n&&n!==document.body;n=n.parentElement){const t=getComputedStyle(n).transform;if(t&&t!=='none'){const m=new DOMMatrix(t);if(m.b||m.c||m.a!==1||m.d!==1)bad6.push((n.id||n.className)+' '+t);}}
    if(getComputedStyle(e).filter!=='none')bad7.push(e.id||e.className);
    if(e.tagName==='IMG'&&nh===29)minPin=Math.min(minPin,r.height);else if(e.tagName==='IMG'&&/^data:image\/png/.test(e.src)&&nh!==11)sizes.push(Math.min(r.width,r.height));}
  const txt=[...document.querySelectorAll('.tg,#tag')].filter(e=>getComputedStyle(e).display!=='none').map(e=>parseFloat(getComputedStyle(e).fontSize));
  return {bad3,bad4,bad6,bad7,minPin,minOther:Math.min(...sizes),minTxt:Math.min(...txt),scroll:[document.documentElement.scrollWidth<=innerWidth,document.documentElement.scrollHeight<=innerHeight,scrollY===0]};});}
async function recordRest(p,tag){const r=await restChecks(p);ok(3,!r.bad3.length,`${tag}: scales ${r.bad3.length?r.bad3.join('; '):'all x2/x3'}`);ok(4,!r.bad4.length,`${tag}: rest px ${r.bad4.length?r.bad4.slice(0,4).join('; '):'all whole device px'}`);
  ok(6,!r.bad6.length,`${tag}: ${r.bad6.length?r.bad6.slice(0,3).join('; '):'no rotate/skew/scale'}`);ok(7,!r.bad7.length,`${tag}: filters ${r.bad7.length?r.bad7.join(','):'none'}`);
  ok(17,r.minPin>=87&&r.minOther>=40&&r.minTxt>=13,`${tag}: smallest pin ${r.minPin}px, other sprite ${r.minOther}px, tag text ${r.minTxt}px`);ok(16,r.scroll.every(Boolean),`${tag}: no scroll ${r.scroll}`);}
const ovCount=(p,hex)=>p.evaluate(h=>{const c=document.querySelector('#deck canvas:last-of-type'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));let n=0;for(let i=0;i<d.length;i+=4)if(d[i]===v[0]&&d[i+1]===v[1]&&d[i+2]===v[2])n++;return n;},hex);
// ---------------------------------------------------------------------
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  for(const [W,H] of [[390,700],[360,600]]){const tag=`${W}x${H}`;const p=await open(br,W,H);let sp=await spots(p);
    await recordRest(p,tag+' at rest');
    // 1, 2, 5, 8, 16, 18, 19: a 40-step diagonal drag of the shop Twin onto your Twin (Level up), with mid-drag screenshot
    await p.evaluate(()=>{window.__calls=0;window.__fr=[];window.__samp=true;});
    let tLift=null,maxErr=0,bad2=0,lvShot=false,firstSeen=null;const tgtPt=sp.pins[1];
    const s1=await drag(p,pinPress(sp.home.pin0),over(tgtPt),{end:false,each:async(s,x,y,k)=>{if(!s)return;if(tLift===null)tLift=Date.now();
      if(Date.now()-tLift>64){const e=Math.max(Math.abs(s.hs.x-x),Math.abs(s.hs.y-(y-lift)));maxErr=Math.max(maxErr,e);}
      if(s.td!=='0s'||s.an)bad2++;if(s.tgt&&firstSeen===null)firstSeen={k,s};}});
    const s=await sample(p);
    if(!lvShot){await p.screenshot({path:path.join(OUT,`mid-levelup-${tag}.png`)});lvShot=true;}
    ok(1,maxErr<=1,`${tag}: max follow error ${maxErr.toFixed(2)} px over ${s1.length} moves`);ok(2,!bad2,`${tag}: transition 0s and no animations at every sample (${bad2} bad)`);
    {const g=await ovCount(p,'#3b261c');ok(8,g>20,`${tag}: Level up gold ring edge drawn (${g} px of #3b261c in the ring layer)`);}
    ok(9,s.lab==='Level up · $4',`${tag}: pin on a copy at L1 → "${s.lab}"`);
    // 8: the first move with a target shows it on that frame
    if(firstSeen){const fs_=firstSeen.s;ok(8,fs_.labVis&&/·/.test(fs_.lab),`${tag}: first target frame (move ${firstSeen.k}): target ${JSON.stringify(fs_.tgt)}, label "${fs_.lab}" visible ${fs_.labVis}`);}
    // 10: label vs touch box and ring box
    {const tp={x:tgtPt.x,y:tgtPt.y+lift},fb={l:tp.x-22,r:tp.x+22,t:tp.y-18,b:tp.y+18},rb={l:tgtPt.x-27,r:tgtPt.x+27,t:tgtPt.y-9,b:tgtPt.y+15};
      ok(10,!rectsOverlap(s.lr,fb)&&!rectsOverlap(s.lr,rb),`${tag} Level up: label ${JSON.stringify(s.lr)} clear of touch box and ring box`);}
    ok(16,s.scroll[0]<=W&&s.scroll[1]<=H&&s.scroll[2]===0,`${tag}: during drag scroll ${s.scroll}`);
    const calls=await p.evaluate(()=>window.__calls),mt=await p.evaluate(()=>__sf.mt.max);ok(19,calls===0&&mt<=2,`${tag}: ${calls} layout reads inside pointermove; slowest pointermove ${mt.toFixed(3)} ms (${await p.evaluate(()=>__sf.mt.at)}, slowest retarget ${(await p.evaluate(()=>__sf.mt.rmax)).toFixed(2)} ms), mean ${(await p.evaluate(()=>__sf.mt.sum/__sf.mt.n)).toFixed(3)} ms`);
    await recordRest(p,tag+' mid-drag');
    const before=await p.evaluate(()=>JSON.stringify(__sf.S));
    await touch(p,'touchEnd');await waitIdle(p);await p.evaluate(()=>window.__samp=false);
    let t=await p.evaluate(()=>__sf.t);ok(12,t.kind==='settle'&&t.end-t.start<=120,`${tag}: pin Level up settle ${(t.end-t.start).toFixed(1)} ms`);
    let fr=await p.evaluate(()=>window.__fr);ok(5,fr.every(([l,tp])=>l===Math.round(l)&&tp===Math.round(tp)),`${tag}: ${fr.length} rAF samples (lift, follow, settle) all whole CSS px`);
    let lv=await p.evaluate(()=>__sf.S.rack[1].lv);ok(9,lv===2,`${tag}: Twin is now L${lv}`);
    await p.screenshot({path:path.join(OUT,`after-levelup-${tag}.png`)});
    // 18: same sprite in hand and rack
    const same=await p.evaluate(()=>{const im=document.querySelector('.rp[data-i="1"]');const r=im.getBoundingClientRect();return [im.naturalWidth,im.naturalHeight,r.width/im.naturalWidth];});ok(18,same[0]===14&&same[1]===29&&same[2]===3,`${tag}: rack sprite after landing ${same[0]}x${same[1]} at x${same[2]} (held was ${s.w/14}x)`);
    // 15: undo restores exactly; still on after 10 s (once, at the first size)
    if(W===390){await sleep(10000);}
    const en=await p.evaluate(()=>!document.getElementById('undo').disabled);await p.evaluate(()=>__sf.undo());const after=await p.evaluate(()=>JSON.stringify(__sf.S));
    ok(15,en&&after===before,`${tag}: Level up undo exact ${after===before}, Undo enabled ${W===390?'10 s after':'after'} the drop ${en}`);
    await recordRest(p,tag+' after Level up + undo');
    sp=await spots(p);
    // 9 + mid-drag screenshot over Replace: Huddle onto the Anchor (spot 4)
    await drag(p,pinPress(sp.home.pin1),over(sp.pins[3]),{steps:20,end:false});let s2=await sample(p);ok(9,s2.lab==='Replace · $4',`${tag}: pin onto another kind → "${s2.lab}"`);
    {const tg=sp.pins[3],tp={x:tg.x,y:tg.y+lift},fb={l:tp.x-22,r:tp.x+22,t:tp.y-18,b:tp.y+18},rb={l:tg.x-27,r:tg.x+27,t:tg.y-9,b:tg.y+15};ok(10,!rectsOverlap(s2.lr,fb)&&!rectsOverlap(s2.lr,rb),`${tag} Replace at the back-row edge: label clear`);
      const op=await p.evaluate(()=>getComputedStyle(document.querySelector('.rp[data-i="3"]')).opacity);ok(8,op==='0.5',`${tag}: replaced pin at opacity ${op}`);}
    {const r=await ovCount(p,'#d83a2a');ok(8,r>20,`${tag}: Replace red ring drawn (${r} px)`);}
    await p.screenshot({path:path.join(OUT,`mid-replace-${tag}.png`)});
    // 11: hysteresis between spots 1 and 2 (same row): ±4 px around the midpoint
    {const a=sp.pins[0],b=sp.pins[1],mx=(a.x+b.x)/2,my=a.y;await touch(p,'touchMove',mx,my+lift);let last=JSON.stringify((await sample(p)).tgt),ch=0;
      for(let k=0;k<10;k++){await touch(p,'touchMove',mx+(k%2?-4:4),my+lift);const tg=JSON.stringify((await sample(p)).tgt);if(tg!==last){ch++;last=tg;}}
      ok(11,ch<=1,`${tag}: ±4 px across the midpoint of spots 1 and 2 changed the target ${ch} time(s)`);}
    // 9: Place onto a plain pin, then drop it and undo
    await touch(p,'touchMove',sp.pins[0].x,sp.pins[0].y+lift);await touch(p,'touchMove',sp.pins[0].x+1,sp.pins[0].y+lift);s2=await sample(p);ok(9,s2.lab==='Place · $4',`${tag}: pin onto a plain pin → "${s2.lab}"`);
    let b0=await p.evaluate(()=>JSON.stringify(__sf.S));await p.evaluate(()=>window.__samp=true);await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);ok(12,t.end-t.start<=120,`${tag}: pin Place settle ${(t.end-t.start).toFixed(1)} ms`);
    await recordRest(p,tag+' after Place');await p.evaluate(()=>__sf.undo());ok(15,await p.evaluate(()=>JSON.stringify(__sf.S))===b0,`${tag}: Place undo exact`);
    // 9: power Fit onto a plain pin's band; 12; 15
    sp=await spots(p);await drag(p,pinPress(sp.home.pow0),over({x:sp.pins[0].x,y:sp.pins[0].band}),{steps:24,end:false});s2=await sample(p);ok(9,s2.lab==='Fit · $5',`${tag}: power onto a pin → "${s2.lab}"`);
    {const tg=sp.pins[0],tp={x:tg.x,y:tg.band+lift},fb={l:tp.x-22,r:tp.x+22,t:tp.y-18,b:tp.y+18},rb={l:tg.x-27,r:tg.x+27,t:tg.y-9,b:tg.y+15};ok(10,!rectsOverlap(s2.lr,fb)&&!rectsOverlap(s2.lr,rb),`${tag} Fit: label clear`);
      const src=await p.evaluate(()=>document.querySelector('.rp[data-i="0"]').src===ART.pin['plain|lantern'][0]);ok(8,src,`${tag}: Fit preview shows the pin with the new band ${src}`);}
    b0=await p.evaluate(()=>JSON.stringify(__sf.S));await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);ok(12,t.end-t.start<=120,`${tag}: Fit settle ${(t.end-t.start).toFixed(1)} ms`);
    await recordRest(p,tag+' after Fit');await p.evaluate(()=>__sf.undo());ok(15,await p.evaluate(()=>JSON.stringify(__sf.S))===b0,`${tag}: Fit undo exact`);
    // 9: Swap rack pin 1 → rack pin 2, then commit; 12; 15
    sp=await spots(p);await drag(p,{x:sp.pins[0].x,y:sp.pins[0].y-40},over(sp.pins[1]),{steps:16,end:false});s2=await sample(p);ok(9,s2.lab==='Swap',`${tag}: rack pin onto rack pin → "${s2.lab}"`);await sleep(130);
    await p.screenshot({path:path.join(OUT,`mid-swap-${tag}.png`)});
    b0=await p.evaluate(()=>JSON.stringify(__sf.S));await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);ok(12,t.end-t.start<=120,`${tag}: Swap settle ${(t.end-t.start).toFixed(1)} ms`);
    await recordRest(p,tag+' after Swap');await p.evaluate(()=>__sf.undo());ok(15,await p.evaluate(()=>JSON.stringify(__sf.S))===b0,`${tag}: Swap undo exact`);
    // 14: tap (5 px) opens the card and buys nothing; 7 px lifts
    sp=await spots(p);{const a=pinPress(sp.home.pin2);const s0=await p.evaluate(()=>JSON.stringify(__sf.S));await touch(p,'touchStart',a.x,a.y);await touch(p,'touchMove',a.x+3,a.y+4);await touch(p,'touchEnd');
      const c=await p.evaluate(()=>!document.getElementById('card').hidden);ok(14,c&&s0===await p.evaluate(()=>JSON.stringify(__sf.S)),`${tag}: 5 px move then release opens the card ${c}, buys nothing`);
      await p.screenshot({path:path.join(OUT,`card-${tag}.png`)});await touch(p,'touchStart',20,20);await touch(p,'touchEnd');
      await touch(p,'touchStart',a.x,a.y);await touch(p,'touchMove',a.x+7,a.y);const h=await p.evaluate(()=>!!__sf.held());ok(14,h,`${tag}: 7 px move lifts (held ${h})`);
      // 13: drop on no target: exact return, state unchanged
      await touch(p,'touchMove',a.x+7,a.y+5);await p.evaluate(()=>window.__fr=[]);await p.evaluate(()=>window.__samp=true);await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);
      const back=await p.evaluate(()=>{const r=__sf.t.rect;return r});const home=sp.home.pin2;
      ok(13,t.kind==='return'&&t.end-t.start<=220&&back&&back.left===home.l&&back.top===home.t&&s0===await p.evaluate(()=>JSON.stringify(__sf.S)),`${tag}: no-target return ${(t.end-t.start).toFixed(1)} ms to ${back&&back.left},${back&&back.top} (home ${home.l},${home.t}), state unchanged`);
      fr=await p.evaluate(()=>window.__fr);ok(5,fr.every(([l,tp])=>l===Math.round(l)&&tp===Math.round(tp)),`${tag}: ${fr.length} return frames whole px`);}
    // 9/13: too little money: spend down to $3 then try the $6 Glass
    await p.evaluate(()=>{__sf.S.cash=3;});{sp=await spots(p);const s0=await p.evaluate(()=>JSON.stringify(__sf.S));
      await drag(p,pinPress(sp.home.pin2),over(sp.pins[9]),{steps:20,end:false});s2=await sample(p);ok(9,/Replace|Place/.test(s2.lab)&&s2.tgt.bad==='cash',`${tag}: can't afford → "${s2.lab}" (price struck), target bad=${s2.tgt.bad}`);
      await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);const back=t.rect,home=sp.home.pin2;
      ok(13,t.kind==='return'&&back.left===home.l&&back.top===home.t&&t.end-t.start<=220&&s0===await p.evaluate(()=>JSON.stringify(__sf.S)),`${tag}: too little money: back in ${(t.end-t.start).toFixed(1)} ms, 0 px off, state unchanged`);}
    await p.evaluate(()=>{__sf.S.cash=25;});
    // 9: ring from a card: Move onto another pin, Sell into the card's Sell
    {sp=await spots(p);const r=sp.pins[5];await touch(p,'touchStart',r.x,r.y-40);await touch(p,'touchEnd');
      const ring=await p.evaluate(()=>{const e=document.querySelector('#card .pc[data-ring="quick"]').getBoundingClientRect(),c=document.getElementById('sell').getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height/2,sx:c.left+c.width/2,sy:c.top+c.height/2};});
      await drag(p,{x:ring.x,y:ring.y},over({x:sp.pins[0].x,y:sp.pins[0].band}),{steps:24,end:false});s2=await sample(p);ok(9,s2.lab==='Move · $1',`${tag}: ring from a card onto another pin → "${s2.lab}"`);
      ok(3,Math.abs(s2.w/24-2)<.001,`${tag}: ring in hand from the card at x${s2.w/24}`);
      await touch(p,'touchMove',ring.sx,ring.sy+lift);s2=await sample(p);ok(9,s2.lab==='Sell · +$2',`${tag}: ring onto Sell → "${s2.lab}"`);
      {const fb={l:ring.sx-22,r:ring.sx+22,t:ring.sy+lift-18,b:ring.sy+lift+18},zone=await p.evaluate(()=>{const r=document.getElementById('sell').getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom};});ok(10,!rectsOverlap(s2.lr,fb)&&!rectsOverlap(s2.lr,zone),`${tag} Sell: label clear of the touch box and the Sell zone`);}
      const b1=await p.evaluate(()=>JSON.stringify(__sf.S));await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);ok(12,t.end-t.start<=120,`${tag}: Sell settle ${(t.end-t.start).toFixed(1)} ms`);
      const cash=await p.evaluate(()=>__sf.S.cash);ok(9,cash===27,`${tag}: cash after selling Quick growth $${cash}`);await recordRest(p,tag+' after Sell');
      await p.evaluate(()=>__sf.undo());ok(15,await p.evaluate(()=>JSON.stringify(__sf.S))===b1,`${tag}: Sell undo exact`);
      // Move commit
      await touch(p,'touchStart',r.x,r.y-40);await touch(p,'touchEnd');const ring2=await p.evaluate(()=>{const e=document.querySelector('#card .pc[data-ring="head"]').getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height/2};});
      await drag(p,ring2,over({x:sp.pins[4].x,y:sp.pins[4].band}),{steps:20,end:false});const b2=await p.evaluate(()=>JSON.stringify(__sf.S));s2=await sample(p);await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);
      ok(12,t.end-t.start<=120,`${tag}: Move ("${s2.lab}") settle ${(t.end-t.start).toFixed(1)} ms`);await recordRest(p,tag+' after Move');await p.evaluate(()=>__sf.undo());ok(15,await p.evaluate(()=>JSON.stringify(__sf.S))===b2,`${tag}: Move undo exact`);}
    // 9: balls: Buy into the empty slot, then Replace with the other ball
    {sp=await spots(p);const dk=sp.deck,mid={x:dk.x+dk.w*0.85,y:dk.y+dk.h*0.75};await drag(p,pinPress(sp.home.ball0),over(mid),{steps:24,end:false});s2=await sample(p);ok(9,s2.lab==='Buy · $6',`${tag}: ball onto the empty slot → "${s2.lab}"`);
      {const tp={x:mid.x,y:mid.y+lift},fb={l:tp.x-22,r:tp.x+22,t:tp.y-18,b:tp.y+18},bs=sp.ballSlot,rb={l:bs.l,r:bs.l+bs.w,t:bs.t+bs.h-15,b:bs.t+bs.h+9};ok(10,!rectsOverlap(s2.lr,fb)&&!rectsOverlap(s2.lr,rb),`${tag} Buy ball: label clear`);}
      const b3=await p.evaluate(()=>JSON.stringify(__sf.S));await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);ok(12,t.end-t.start<=140,`${tag}: ball settle ${(t.end-t.start).toFixed(1)} ms`);
      await recordRest(p,tag+' after ball Buy');
      sp=await spots(p);await drag(p,pinPress(sp.home.ball1),over(mid),{steps:24,end:false});s2=await sample(p);ok(9,s2.lab==='Replace · $5',`${tag}: ball over an owned ball → "${s2.lab}"`);await touch(p,'touchEnd');await waitIdle(p);
      await p.evaluate(()=>__sf.undo());sp=await spots(p);
      await drag(p,pinPress(sp.home.gear0),over({x:dk.x+40,y:dk.y+dk.h-40}),{steps:24,end:false});s2=await sample(p);ok(9,s2.lab==='Buy · $5',`${tag}: gear onto the empty slot → "${s2.lab}"`);await touch(p,'touchEnd');await waitIdle(p);t=await p.evaluate(()=>__sf.t);
      ok(12,t.end-t.start<=140,`${tag}: gear settle ${(t.end-t.start).toFixed(1)} ms`);await recordRest(p,tag+' after gear Buy');await p.evaluate(()=>{__sf.undo();});
      await p.evaluate(()=>__sf.undo());}
    // 20: fonts, palette, controls
    {const g=await p.evaluate(()=>{const cs=getComputedStyle(document.documentElement);return {lab:getComputedStyle(__sf.label()).fontFamily,h:getComputedStyle(document.querySelector('#next')).fontFamily,v:['--accent','--coin','--panel','--ink'].map(k=>cs.getPropertyValue(k).trim()),
      pick:!!document.getElementById('pick'),not:!!document.getElementById('notThis'),why:document.querySelectorAll('#why button').length,copy:document.getElementById('copy').textContent};});
      ok(20,/^"?Jost/.test(g.lab)&&/^"?Fugaz One/.test(g.h)&&g.v.join()==='#d86a28,#ffd866,#3a2016,#1d100a'&&g.pick&&g.not&&g.why>0&&g.copy==='Copy log',`${tag}: label font ${g.lab}; buttons ${g.h}; vars ${g.v}; Pick, Not this (${g.why} reasons), ${g.copy}`);}
    if(p.errs.length)ok(0,false,`${tag}: page errors ${p.errs.join(' | ')}`);
    await p.close();}
  // 20: ?look=night swaps in FLOORS.night; ?lift=60 moves the hotspot
  {const p=await open(br,390,700,'?look=night&lift=60');await p.screenshot({path:path.join(OUT,'night-390x700.png')});
    const px=await p.evaluate(()=>{const c=document.querySelector('#deck canvas');const q=c.getContext('2d'),d=q.getImageData(0,0,c.width,c.height).data,set=new Set();for(let i=0;i<d.length;i+=4)set.add('#'+[d[i],d[i+1],d[i+2]].map(v=>v.toString(16).padStart(2,'0')).join(''));return [...set];});
    const night=['#2a3470','#0c1030','#10153a','#1c2458','#05071a'];ok(20,px.every(c=>night.includes(c)),`?look=night: deck floor colours ${px.join(' ')} all from FLOORS.night`);
    const sp=await spots(p);await drag(p,pinPress(sp.home.pin1),{x:200,y:400},{steps:10,end:false});const s=await sample(p);ok(1,Math.abs(s.hs.y-(400-60))<=1,`?lift=60: hotspot y ${s.hs.y} for finger y 400`);await touch(p,'touchEnd');await p.close();}
  await br.close();
  let fail=0;for(const n of Object.keys(R).sort((a,b)=>a-b)){for(const r of R[n]){if(!r.pass)fail++;console.log(`${r.pass?'PASS':'FAIL'} ${String(n).padStart(2)} ${r.msg}`);}}
  console.log(fail?`${fail} failing`:'all passing');})().catch(e=>{for(const n in R)for(const r of R[n])console.log(r.pass?"PASS":"FAIL",n,r.msg);console.error(e);process.exit(1);});
