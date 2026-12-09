// Reviewer's harness for shop feel round 3 (docs/design/shop-feel-r3/RESEARCH.md section 3, the 20-item feel checklist).
// Plays one page in headless Chrome at 390x700 and 360x600, DPR 3, touch, drags driven with CDP Input.dispatchTouchEvent,
// and measures each item itself from the DOM (window.__sf is used to find the piece in hand and read state, never to grade it).
// usage: node tools/shop-feel-r3/review.js labs/shop-feel-<slug>/index.html [outdir]
//   env FONTS (default /home/claude/fonts/node_modules/@fontsource), SIZES (default 390x700,360x600), ONLY (comma list of sections)
// Writes <outdir>/results.json and screenshots; prints a summary. Real touch on an iPhone is not covered by this.
const fs=require('fs'),path=require('path');
// the pin sprite a page may use, as [natural w, natural h, scale]: the game's H24 at x3 (rounds 3-4) or its H40 at x2 (the game's own 2 px grid, round 4 ?grid=2, Josh 7 Dec)
const PINSPR=[[14,29,3],[18,46,2]];
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.resolve(process.argv[2]);
const SLUG=path.basename(path.dirname(PAGE)).replace(/^shop-feel-/,'');
const OUT=path.resolve(process.argv[3]||'/tmp/sf-review/'+SLUG);
const SIZES=(process.env.SIZES||'390x700,360x600').split(',').map(s=>s.split('x').map(Number));
const ONLY=process.env.ONLY?process.env.ONLY.split(','):null;
const F=process.env.FONTS||'/home/claude/fonts/node_modules/@fontsource';
const b64=f=>fs.readFileSync(f).toString('base64');
const FONTCSS=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
fs.mkdirSync(OUT,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const GAME={ink:'#1d100a',panel:'#3a2016',accent:'#d86a28',coin:'#ffd866'};
const NIGHT={base:'#0c1030',mid:'#10153a',seam:'#1c2458'},REC={base:'#dba552',mid:'#d39c4e',seam:'#b97a36'};

// ---------- per-page adapters: where each page keeps its pieces (DOM only) ----------
const ADAPTERS={
pinsetter:`({
  shopPin:i=>document.querySelector('.pc[data-k="pin"][data-i="'+i+'"] img'),
  shopPow:i=>document.querySelector('.pc[data-k="pow"][data-i="'+i+'"] img'),
  ball:i=>document.querySelector('.pc[data-k="ball"][data-i="'+i+'"] img'),
  gear:()=>document.querySelector('.pc[data-k="gear"] img'),
  rack:i=>document.querySelector('.pc[data-k="rack"][data-i="'+i+'"] img'),
  sell:()=>document.getElementById('sell'),
  label:()=>{const e=document.getElementById('label');return e&&!e.hidden&&e.offsetParent!==null?e:null},
  card:()=>{const e=document.getElementById('card');return e&&!e.hidden?e:null},
  cardRings:()=>[...document.querySelectorAll('#card .pc[data-k="ring"] img')],
  cash:()=>document.getElementById('cash'),
  shadow:()=>document.getElementById('hsh'),
})`,
'pro-wall':`({
  shopPin:i=>document.querySelector('#wall .it[data-k="pin"][data-i="'+i+'"] img'),
  shopPow:i=>document.querySelector('#wall .it[data-k="pow"][data-i="'+i+'"] img'),
  ball:i=>document.querySelector('#wall .it[data-k="ball"][data-i="'+i+'"] img'),
  gear:()=>document.querySelector('#wall .it[data-k="gear"] img'),
  rack:i=>document.querySelector('#deck img.rp[data-i="'+i+'"]'),
  sell:()=>document.getElementById('sell'),
  cardSell:()=>document.querySelector('#card .csell'),
  label:()=>{const e=document.getElementById('tag');return e&&!e.classList.contains('off')&&__rv.visible(e)?e:null},
  card:()=>{const e=document.getElementById('card');return e&&!e.hidden?e:null},
  cardRings:()=>[...document.querySelectorAll('#card .pc[data-k="ring"] img')],
  cash:()=>document.getElementById('cash'),shadow:()=>document.getElementById('hSh'),
})`,
'up-the-lane':`({
  shopPin:i=>document.querySelector('.pc[data-key="pin:'+i+'"] img'),
  shopPow:i=>document.querySelector('.pc[data-key="pow:'+i+'"] img'),
  ball:i=>document.querySelector('.pc[data-key="ball:'+i+'"] img'),
  gear:()=>document.querySelector('.pc[data-key="gear:0"] img'),
  rack:i=>document.querySelector('.pc[data-key="rack:'+i+'"] img'),
  sell:()=>null,
  sellPt:()=>{const z=__sf.Z();const W=innerWidth;const r=document.querySelector('.pc[data-key="rack:6"] img').getBoundingClientRect();return{cx:12,cy:Math.round(r.top+r.height/2),x:0,y:r.top,w:24,h:r.height,b:r.bottom};},
  label:()=>{const p=document.getElementById('plate');if(p&&!p.hidden&&__rv.visible(p))return p;let t=null;try{t=__sf.target();}catch(e){}if(t&&t.el&&__rv.visible(t.el))return t.el;return null;},
  card:()=>{const e=document.getElementById('card');return e&&!e.hidden?e:null},
  cardRings:()=>[...document.querySelectorAll('#card .pc[data-key^="ring:"] img')],
  cash:()=>document.getElementById('cash'),shadow:()=>document.getElementById('handSh'),
})`};
// ADAPTER: a file holding an adapter expression, or a node module exporting {page: that expression, qs, expect, noLog} (tools/shop-final/adapter-game.js)
let AX={};if(process.env.ADAPTER){const f=path.resolve(process.env.ADAPTER);let m=null;try{m=require(f);}catch(e){}if(m&&typeof m.page==='string'){AX=m;ADAPTERS[SLUG]=m.page;}else ADAPTERS[SLUG]=fs.readFileSync(f,'utf8');}
// SETUP: a node module exporting page code, evaluated after every load (tools/counter-fixture.js puts the game in its shop); QS (or the adapter's qs): a query every load carries
const SETUP=process.env.SETUP?require(path.resolve(process.env.SETUP)):null,BASEQ=process.env.QS||AX.qs||'';
const withQ=q=>{const a=new URLSearchParams(BASEQ.replace(/^\?/,''));for(const [k,v] of new URLSearchParams((q||'').replace(/^\?/,'')))a.set(k,v);const s=a.toString();return s?'?'+s:'';};

// ---------- in-page recorder, installed before the page's own script ----------
const INIT=`(()=>{
const R=window.__rv={inPM:false,cnt:{gbcr:0,gcs:0,gcr:0,off:0},moves:[],ups:[],px:0,py:0,track:null,rec:[],goneT:null,lastRect:null,probe:null,afterGone:null};
const oG=Element.prototype.getBoundingClientRect,oGCR=Element.prototype.getClientRects,oGCS=window.getComputedStyle;
R.rect=el=>oG.call(el);R.gcs=(el,p)=>oGCS.call(window,el,p);
Element.prototype.getBoundingClientRect=function(){if(R.inPM)R.cnt.gbcr++;return oG.call(this);};
Element.prototype.getClientRects=function(){if(R.inPM)R.cnt.gcr++;return oGCR.call(this);};
window.getComputedStyle=function(el,p){if(R.inPM)R.cnt.gcs++;return oGCS.call(window,el,p);};
for(const k of ['offsetWidth','offsetHeight','offsetLeft','offsetTop','clientWidth','clientHeight','scrollWidth','scrollHeight']){
  const proto=k.startsWith('offset')?HTMLElement.prototype:Element.prototype,d=Object.getOwnPropertyDescriptor(proto,k);if(!d)continue;
  Object.defineProperty(proto,k,{configurable:true,enumerable:d.enumerable,get(){if(R.inPM)R.cnt.off++;return d.get.call(this);}});}
let t0=0,c0=null;
addEventListener('pointermove',e=>{R.px=e.clientX;R.py=e.clientY;R.inPM=true;t0=performance.now();c0=Object.assign({},R.cnt);
  setTimeout(()=>{if(R.inPM){R.inPM=false;R.moves.push({t:t0,dt:NaN,nobubble:true});}},0);},true);
R.armPM=()=>addEventListener('pointermove',()=>{if(!R.inPM)return;R.inPM=false;const dt=performance.now()-t0,c=R.cnt;
  let held=false;try{held=!!(window.__sf&&__sf.held&&__sf.held());}catch(e){}
  R.moves.push({t:t0,dt,gbcr:c.gbcr-c0.gbcr,gcs:c.gcs-c0.gcs,gcr:c.gcr-c0.gcr,off:c.off-c0.off,held});});
for(const ty of ['pointerdown','pointerup','pointercancel'])addEventListener(ty,e=>R.ups.push({type:ty,t:performance.now(),x:e.clientX,y:e.clientY}),true);
// the piece in hand: snapshot its rect the moment it is removed or hidden
const snap=el=>{const h=R.track;if(!h||R.goneT!=null)return;if(el===h||(el.contains&&el.contains(h))){const r=oG.call(h);R.lastRect={x:r.left,y:r.top,w:r.width,h:r.height};R.goneT=performance.now();
  queueMicrotask(()=>{try{R.afterGone=R.probe?R.probe():null;}catch(e){R.afterGone={err:String(e)};}});}};
const oRm=Element.prototype.remove;Element.prototype.remove=function(){snap(this);return oRm.call(this);};
const oRC=Node.prototype.removeChild;Node.prototype.removeChild=function(c){snap(c);return oRC.call(this,c);};
const oRpl=Node.prototype.replaceChild;Node.prototype.replaceChild=function(n,c){snap(c);return oRpl.call(this,n,c);};
const hd=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');
Object.defineProperty(HTMLElement.prototype,'hidden',{configurable:true,get(){return hd.get.call(this);},set(v){if(v)snap(this);return hd.set.call(this,v);}});
const ih=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get(){return ih.get.call(this);},set(v){snap(this);return ih.set.call(this,v);}});
const snapStyle=()=>{const h=R.track;if(!h||R.goneT!=null)return;const r=oG.call(h);R.lastRect={x:r.left,y:r.top,w:r.width,h:r.height};R.goneT=performance.now();
  queueMicrotask(()=>{try{R.afterGone=R.probe?R.probe():null;}catch(e){R.afterGone={err:String(e)};}});};
// a piece hidden by style (display:none on it or its container): measure it once more in the microtask after, shown for an instant before paint
R.mo=new MutationObserver(()=>{const h=R.track;if(!h||R.goneT!=null||!h.isConnected)return;if(R.visible(h))return;
  const t=performance.now(),undo=[];for(let a=h;a&&a.nodeType===1;a=a.parentElement){if(a.style.display==='none'){undo.push([a,a.style.display]);a.style.setProperty('display','block');}}
  const r=oG.call(h);undo.forEach(([a,v])=>a.style.display=v);
  if(r.width>0){R.lastRect={x:r.left,y:r.top,w:r.width,h:r.height,mo:true};R.goneT=t;try{R.afterGone=R.probe?R.probe():null;}catch(e){R.afterGone={err:String(e)};}}});
R.visible=el=>{if(!el||!el.isConnected)return false;for(let a=el;a&&a.nodeType===1;a=a.parentElement){const c=oGCS.call(window,a);if(c.display==='none'||(a===el&&c.visibility==='hidden')||+c.opacity===0)return false;}const r=oG.call(el);return r.width>0&&r.height>0;};
R.startRec=el=>{R.trackStyles=new Set();R.mo.disconnect();for(let a=el;a&&a.nodeType===1;a=a.parentElement)R.mo.observe(a,{attributes:true,attributeFilter:['style','class','hidden']});R.track=el;R.rec=[];R.goneT=null;R.goneRaf=null;R.lastRect=null;R.afterGone=null;
  const f=()=>{if(R.track!==el)return;const vis=R.visible(el);
    if(vis){const r=oG.call(el),cs=oGCS.call(window,el);R.rec.push({t:performance.now(),x:r.left,y:r.top,w:r.width,h:r.height,tr:cs.transform,td:cs.transitionDuration,an:el.getAnimations().length,op:cs.opacity,px:R.px,py:R.py});}
    else if(R.goneRaf==null){R.goneRaf=performance.now();if(R.goneT==null){R.goneT=R.goneRaf;R.lastRect=R.rec.length?R.rec[R.rec.length-1]:null;try{R.afterGone=R.probe?R.probe():null;}catch(e){}}}
    if(R.goneRaf==null&&R.rec.length<3000)requestAnimationFrame(f);};
  requestAnimationFrame(f);};
R.stopRec=()=>{R.track=null;};
const parseM=s=>{if(!s||s==='none')return null;const v=s.match(/-?[\\d.e+-]+/g).map(Number);return s.startsWith('matrix3d')?{a:v[1],b:v[2],c:v[5],d:v[6],tx:v[13],ty:v[14]}:{a:v[0],b:v[1],c:v[2],d:v[3],tx:v[4],ty:v[5]};};
R.parseM=parseM;
const desc=a=>a.tagName.toLowerCase()+(a.id?'#'+a.id:'')+(typeof a.className==='string'&&a.className?'.'+a.className.trim().split(/\\s+/).join('.'):'');R.desc=desc;
R.xformBad=el=>{for(let a=el;a&&a!==document.documentElement;a=a.parentElement){const c=oGCS.call(window,a),m=parseM(c.transform);
    if(m&&(Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6||Math.abs(m.a-1)>1e-6||Math.abs(m.d-1)>1e-6))return{on:desc(a),tr:c.transform};
    if((c.scale&&c.scale!=='none')||(c.rotate&&c.rotate!=='none')||(c.zoom&&c.zoom!=='1'&&c.zoom!=='normal'))return{on:desc(a),scale:c.scale,rotate:c.rotate,zoom:c.zoom};}return null;};
R.filterBad=el=>{for(let a=el;a&&a!==document.documentElement;a=a.parentElement){const c=oGCS.call(window,a);if(c.filter!=='none'||(c.backdropFilter&&c.backdropFilter!=='none'))return{on:desc(a),filter:c.filter};}return null;};
R.sprites=()=>{const out=[];for(const el of document.querySelectorAll('img,canvas')){if(!R.visible(el))continue;const r=oG.call(el);
    if(r.right<=0||r.bottom<=0||r.left>=innerWidth||r.top>=innerHeight)continue;
    const nw=el.tagName==='IMG'?el.naturalWidth:el.width,nh=el.tagName==='IMG'?el.naturalHeight:el.height;
    out.push({el,d:desc(el),nw,nh,x:r.left,y:r.top,w:r.width,h:r.height,sx:r.width/nw,sy:r.height/nh,ir:oGCS.call(window,el).imageRendering,src:el.tagName==='IMG'?el.src:null});}return out;};
R.audit=()=>{const dpr=devicePixelRatio,o={n:0,scale:[],whole:[],xform:[],filter:[],render:[]};
  for(const s of R.sprites()){o.n++;const sm={d:s.d,nw:s.nw,nh:s.nh,x:s.x,y:s.y,w:s.w,h:s.h,sx:+s.sx.toFixed(4),sy:+s.sy.toFixed(4)};
    if(Math.abs(s.sx-s.sy)>0.001||![2,3].some(k=>Math.abs(s.sx-k)<0.001))o.scale.push(sm);
    if(Math.abs(s.x*dpr-Math.round(s.x*dpr))>0.01||Math.abs(s.y*dpr-Math.round(s.y*dpr))>0.01)o.whole.push(sm);
    const xb=R.xformBad(s.el);if(xb)o.xform.push(Object.assign(sm,xb));
    const fb=R.filterBad(s.el);if(fb)o.filter.push(Object.assign(sm,fb));
    if(!/pixelated|crisp-edges/.test(s.ir))o.render.push(Object.assign(sm,{ir:s.ir}));}
  return o;};
R.scroll=()=>{const d=document.documentElement,o={sw:d.scrollWidth,sh:d.scrollHeight,iw:innerWidth,ih:innerHeight,sy:scrollY,sx:scrollX,scrolled:[]};
  for(const e of document.querySelectorAll('*'))if(e.scrollTop||e.scrollLeft)o.scrolled.push(desc(e)+' '+e.scrollLeft+','+e.scrollTop);
  o.ok=o.sw<=o.iw&&o.sh<=o.ih&&!o.sy&&!o.sx&&!o.scrolled.length;return o;};
R.texts=()=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.textContent.trim();if(!t)continue;const el=n.parentElement;if(!R.visible(el))continue;
    if(el.closest('#log'))continue;
    const rg=document.createRange();rg.selectNodeContents(n);const rr=rg.getBoundingClientRect();if(!rr.width)continue;
    const cs=oGCS.call(window,el);let clipped=null;
    for(let a=el;a&&a!==document.body;a=a.parentElement){const c=oGCS.call(window,a);if(c.overflowX!=='visible'||c.overflowY!=='visible'){const ar=oG.call(a);
      if(rr.left<ar.left-0.5||rr.right>ar.right+0.5||rr.top<ar.top-0.5||rr.bottom>ar.bottom+0.5){clipped=desc(a);break;}}}
    out.push({t:t.slice(0,70),el:desc(el),fs:parseFloat(cs.fontSize),ff:cs.fontFamily,fw:cs.fontWeight,x:rr.left,y:rr.top,w:rr.width,h:rr.height,clipped,
      ell:cs.textOverflow==='ellipsis'||/…|\\.\\.\\.$/.test(t),off:rr.left<-0.5||rr.top<-0.5||rr.right>innerWidth+0.5||rr.bottom>innerHeight+0.5});}
  return out;};
})();`;

// ---------- browser helpers ----------
let BR,DEC;
async function launch(){BR=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu-vsync=false']});
  DEC=await BR.newPage();await DEC.setContent('<canvas id=c></canvas>');
  await DEC.evaluate(()=>{window.IMG={};
    window.load=(k,src)=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const q=c.getContext('2d');q.drawImage(i,0,0);IMG[k]={w:i.width,h:i.height,d:q.getImageData(0,0,i.width,i.height).data};res([i.width,i.height]);};i.onerror=rej;i.src=src;});
    const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
    window.count=(k,r,cols,tol)=>{const I=IMG[k],out={};cols.forEach(c=>out[c]=0);const C=cols.map(hex);
      for(let y=Math.max(0,r.y|0);y<Math.min(I.h,r.y+r.h);y++)for(let x=Math.max(0,r.x|0);x<Math.min(I.w,r.x+r.w);x++){const p=(y*I.w+x)*4;
        C.forEach((c,j)=>{if(Math.abs(I.d[p]-c[0])<=tol&&Math.abs(I.d[p+1]-c[1])<=tol&&Math.abs(I.d[p+2]-c[2])<=tol)out[cols[j]]++;});}return out;};
    window.diff=(a,b)=>{const A=IMG[a],B=IMG[b];if(A.w!==B.w||A.h!==B.h)return{size:true};let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
      for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const p=(y*A.w+x)*4;if(A.d[p]!==B.d[p]||A.d[p+1]!==B.d[p+1]||A.d[p+2]!==B.d[p+2]){n++;if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y;}}
      return{n,box:n?[x0,y0,x1,y1]:null};};
    window.newBox=(a,b,r,col,tol,ex)=>{const A=IMG[a],B=IMG[b],c=hex(col);let x0=1e9,y0=1e9,x1=-1,y1=-1;const m=(I,p)=>Math.abs(I.d[p]-c[0])<=tol&&Math.abs(I.d[p+1]-c[1])<=tol&&Math.abs(I.d[p+2]-c[2])<=tol;
      for(let y=Math.max(0,r.y|0);y<Math.min(B.h,r.y+r.h);y++)for(let x=Math.max(0,r.x|0);x<Math.min(B.w,r.x+r.w);x++){const p=(y*B.w+x)*4;if(ex&&x>=ex.x&&x<ex.x+ex.w&&y>=ex.y&&y<ex.y+ex.h)continue;if(m(B,p)&&!m(A,p)){if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y;}}
      return x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1};};
    // is a sprite drawn as a clean nearest-neighbour blow-up? art pixel blocks uniform and equal to the art colour
    window.crisp=(shot,spr,r,dev)=>{const S=IMG[shot],A=IMG[spr],k=Math.round(r.w*dev/A.w);let n=0,uni=0,eq=0;
      for(let ay=0;ay<A.h;ay++)for(let ax=0;ax<A.w;ax++){const ap=(ay*A.w+ax)*4;if(A.d[ap+3]<255)continue;n++;const X=Math.round(r.x*dev)+ax*k,Y=Math.round(r.y*dev)+ay*k;
        let u=true,e=true;const p0=(Y*S.w+X)*4;
        for(let yy=0;yy<k&&u;yy++)for(let xx=0;xx<k;xx++){const p=((Y+yy)*S.w+X+xx)*4;if(Math.abs(S.d[p]-S.d[p0])>2||Math.abs(S.d[p+1]-S.d[p0+1])>2||Math.abs(S.d[p+2]-S.d[p0+2])>2){u=false;break;}}
        if(Math.abs(S.d[p0]-A.d[ap])>3||Math.abs(S.d[p0+1]-A.d[ap+1])>3||Math.abs(S.d[p0+2]-A.d[ap+2])>3)e=false;
        if(u)uni++;if(u&&e)eq++;}
      return{px:n,block:k,uniform:+(uni/n*100).toFixed(1),exact:+(eq/n*100).toFixed(1)};};});}
let shotN=0;
async function decShot(p,key,clip){const buf=await p.screenshot(clip?{clip,encoding:'base64'}:{encoding:'base64'});await DEC.evaluate((k,s)=>load(k,'data:image/png;base64,'+s),key,buf);return buf;}
async function open(w,h,q=''){const p=await BR.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/Failed to load resource/.test(m.text())&&p.errs.push(m.text()));
  await p.evaluateOnNewDocument(INIT);
  p.cdp=await p.target().createCDPSession();
  p.w=w;p.h=h;p.q=q;await goto(p);return p;}
async function goto(p){await p.goto('file://'+PAGE+withQ(p.q),{waitUntil:'load'});await p.addStyleTag({content:FONTCSS});
  await p.evaluate(()=>document.fonts.ready);await sleep(500);if(SETUP){await p.evaluate(SETUP);await sleep(300);}
  await p.evaluate(a=>{window.__ad=eval(a);__rv.armPM();},ADAPTERS[SLUG]);}
async function reload(p){await p.evaluate(()=>{try{for(const k of Object.keys(localStorage))if(!/log/i.test(k))localStorage.removeItem(k);}catch(e){}});await goto(p);}
const raf=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
async function touch(p,type,x,y){await p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[{x,y,id:1,radiusX:5,radiusY:5,force:1}]});}
async function tap(p,x,y){await touch(p,'touchStart',x,y);await sleep(60);await touch(p,'touchEnd');await sleep(80);}
async function tapBtn(p,re){const r=await p.evaluate(s=>{const re=new RegExp(s,'i');const b=[...document.querySelectorAll('button')].find(b=>__rv.visible(b)&&re.test(b.textContent.trim()));if(!b)return null;const q=b.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2,dis:b.disabled,t:b.textContent.trim()};},re.source);
  if(!r)return null;await tap(p,r.x,r.y);return r;}
const btnState=(p,re)=>p.evaluate(s=>{const re=new RegExp(s,'i');const b=[...document.querySelectorAll('button')].find(b=>re.test(b.textContent.trim()));return b?{dis:b.disabled,vis:__rv.visible(b),t:b.textContent.trim()}:null;},re.source);
async function shot(p,name){const f=path.join(OUT,`${p.w}x${p.h}-${String(++shotN).padStart(2,'0')}-${name}.png`);await p.screenshot({path:f});return f;}
const st=p=>p.evaluate(()=>JSON.stringify(__sf.S));
const logLines=p=>p.evaluate(()=>{for(const k of Object.keys(localStorage))if(/log/i.test(k)){try{const v=JSON.parse(localStorage.getItem(k));if(Array.isArray(v))return v;}catch(e){}}return [];});
const cashDom=p=>p.evaluate(()=>{const e=__ad.cash();return e?e.textContent.trim():null;});

// geometry of the board, from the DOM: each rack sprite's base point, shop sprites' centres
const geo=p=>p.evaluate(()=>{const R=el=>{if(!el)return null;const r=__rv.rect(el);return{x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2,b:r.bottom,vis:__rv.visible(el),src:el.src};};
  const S=__sf.S,o={rack:[],pins:[],pows:[],balls:[],gear:null};
  for(let i=0;i<10;i++)o.rack.push(R(__ad.rack(i)));
  for(let i=0;i<3;i++){o.pins.push(R(__ad.shopPin(i)));o.pows.push(R(__ad.shopPow(i)));}
  for(let i=0;i<2;i++)o.balls.push(R(__ad.ball(i)));o.gear=R(__ad.gear());o.sell=__ad.sellPt?__ad.sellPt():(__ad.sell()?R(__ad.sell()):null);o.cardSell=null;
  const rs=o.rack.filter(Boolean);o.rackBox=rs.length?{x:Math.min(...rs.map(r=>r.x)),y:Math.min(...rs.map(r=>r.y)),r:Math.max(...rs.map(r=>r.x+r.w)),b:Math.max(...rs.map(r=>r.b))}:null;
  o.lift=__sf.lift!=null?__sf.lift:36;return o;});
// the expected sprite for a rack pin (art-lab.json keys; a third power falls back to the first two)
const consistent=p=>p.evaluate(()=>{const S=__sf.S,bad=[];
  const AP=(window.__sf&&__sf.ART||ART).pin,exp=it=>{const k=it.t+'|'+it.pw.join(',');return(AP[k]||AP[it.t+'|'+it.pw.slice(0,2).join(',')]||AP[it.t+'|'])[0];};
  S.rack.forEach((it,i)=>{const el=__ad.rack(i);if(!el){bad.push('rack '+i+' missing');return;}if(el.src!==exp(it))bad.push(`rack ${i} sprite is not ${it.t}|${it.pw}`);
    let op=1;for(let a=el;a&&a.nodeType===1;a=a.parentElement)op*=+__rv.gcs(a).opacity;if(op<0.999)bad.push(`rack ${i} opacity ${op}`);
    if(!__rv.visible(el))bad.push(`rack ${i} hidden`);});
  let h=null;try{h=__sf.held();}catch(e){}if(h&&__rv.visible(h))bad.push('piece still in hand');return bad;});

// one drag: press at a, move along pts (CSS px), each move then one rAF and an optional sample; end = 'end' | 'cancel' | 'none'
async function drag(p,a,pts,{end='end',sample,raf:useRaf=true,gap=0}={}){const out=[];
  await touch(p,'touchStart',a.x,a.y);if(useRaf)await raf(p);
  for(const q of pts){await touch(p,'touchMove',q.x,q.y);if(useRaf)await raf(p);if(gap)await sleep(gap);if(sample)out.push(await sample(q));}
  if(end==='end')await touch(p,'touchEnd');else if(end==='cancel')await touch(p,'touchCancel');
  return out;}
const line=(a,b,n)=>Array.from({length:n},(_,k)=>({x:Math.round(a.x+(b.x-a.x)*(k+1)/n),y:Math.round(a.y+(b.y-a.y)*(k+1)/n)}));
// hold the piece already lifted: begin a drag to make held() exist, return when lifted
async function arm(p){await p.evaluate(()=>{const h=__sf.held();__rv.startRec(h);});}
async function waitGone(p,ms=1500){const t=Date.now();while(Date.now()-t<ms){const g=await p.evaluate(()=>__rv.goneT);if(g!=null)return true;await sleep(10);}return false;}
const sampleHeld=(p,hot)=>p.evaluate(hot=>{const h=__sf.held();if(!h)return{held:false,t:performance.now()};const r=__rv.rect(h),cs=__rv.gcs(h);
  const kids=[h,...h.querySelectorAll('*')];const an=kids.reduce((n,e)=>n+e.getAnimations().length,0);const td=kids.map(e=>__rv.gcs(e).transitionDuration).filter(v=>!/^0s(, 0s)*$/.test(v));
  const hx=r.left+r.width/2,hy=hot==='base'?r.bottom:r.top+r.height/2;
  const sh=__ad.shadow&&__ad.shadow();const shBad=sh?__rv.filterBad(sh):null;
  return{held:true,t:performance.now(),x:r.left,y:r.top,w:r.width,h:r.height,hx,hy,px:__rv.px,py:__rv.py,an,td,op:+cs.opacity,xf:__rv.xformBad(h),fl:__rv.filterBad(h),shBad,
    nw:h.naturalWidth||h.width,nh:h.naturalHeight||h.height,scroll:__rv.scroll().ok,tgt:(()=>{try{const t=__sf.target();return t?{kind:t.kind,i:t.i,label:t.label}:null;}catch(e){return 'ERR'}})()};},hot);

// ---------- the review of one size ----------
async function review(w,h){const p=await open(w,h),RS={size:`${w}x${h}`,items:{},notes:[],shots:[],person:{}};const I=RS.items;
  const g0=await geo(p);RS.geo=g0;const lift=g0.lift;
  const fp=hot=>({x:Math.round(hot.x),y:Math.round(hot.y+lift)});   // finger point for a hotspot
  const base=i=>({x:g0.rack[i].cx,y:g0.rack[i].b});
  const S0=JSON.parse(await st(p));
  const meta=await p.evaluate(()=>{const A=window.__sf&&__sf.ART||ART;return window.__sf&&__sf.ART?__sf.ART.metaAll():A.meta;});
  const cost=k=>meta[k].cost;
  // pick scenario pieces from the state
  const rack=S0.rack;const levelable=t=>rack.findIndex(it=>it.t===t&&it.lv<3);
  const pinLv=S0.pins.findIndex(o=>levelable(o.t)>=0),pinNew=S0.pins.findIndex(o=>levelable(o.t)<0&&!rack.some(it=>it.t===o.t));
  const spotPlain=rack.findIndex(it=>it.t==='plain'&&!it.pw.length&&it.lv===1);
  const spotOther=rack.findIndex(it=>it.t!=='plain'&&it.t!==S0.pins[pinNew].t&&!(S0.pins.some(o=>o.t===it.t)));
  const spot2pw=rack.findIndex(it=>it.pw.length===2),spot1pw=rack.findIndex(it=>it.pw.length===1);
  RS.scen={pinLv,pinNew,spotPlain,spotOther,spot2pw,spot1pw,levelSpot:pinLv>=0?levelable(S0.pins[pinLv].t):-1};
  const restShot=await shot(p,'rest');RS.shots.push(restShot);

  // ----- rest audit: 3, 4, 6, 7, 16, 17, 20 -----
  const audit=async tag=>{const a=await p.evaluate(()=>__rv.audit());return{tag,n:a.n,scale:a.scale,whole:a.whole,xform:a.xform,filter:a.filter,render:a.render};};
  const A0=await audit('rest');RS.rest=A0;
  const texts=await p.evaluate(()=>__rv.texts());RS.texts=texts;
  RS.scroll0=await p.evaluate(()=>__rv.scroll());
  const spr=await p.evaluate(()=>__rv.sprites().map(s=>({d:s.d,nw:s.nw,nh:s.nh,w:s.w,h:s.h,x:s.x,y:s.y})));RS.sprites=spr;
  // crispness of every pin and piece sprite at rest, against the art
  await decShot(p,'rest');
  const crisp=[];for(const s of await p.evaluate(()=>__rv.sprites().filter(s=>s.src&&s.nw<40).map(s=>({src:s.src,x:s.x,y:s.y,w:s.w,h:s.h,nw:s.nw,nh:s.nh,d:s.d})))){
    const k='spr'+crisp.length;await DEC.evaluate((k,s)=>load(k,s),k,s.src);const c=await DEC.evaluate((a,b,r)=>crisp(a,b,r,3),'rest',k,s);crisp.push(Object.assign({d:s.d,nw:s.nw,nh:s.nh,x:s.x,y:s.y},c));}
  RS.crisp=crisp;
  // overlap of text with text and with piece sprites
  const ov=[];const pcs=spr.filter(s=>s.nw<40);
  const hit=(a,b)=>Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>1&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>1;
  texts.forEach((a,i)=>{texts.slice(i+1).forEach(b=>{if(a.el!==b.el&&hit(a,b))ov.push(`text "${a.t}" × text "${b.t}"`);});pcs.forEach(s=>{if(hit(a,s))ov.push(`text "${a.t}" × sprite ${s.d} ${s.nw}x${s.nh} at ${s.x},${s.y}`);});});
  RS.overlaps=ov;
  const vars=await p.evaluate(()=>{const c=getComputedStyle(document.documentElement);const b=getComputedStyle(document.body);const g=v=>(b.getPropertyValue(v)||c.getPropertyValue(v)).trim().toLowerCase();return{accent:g('--accent'),coin:g('--coin'),panel:g('--panel'),ink:g('--ink')};});
  const heads=texts.filter(t=>/Next|Reroll|Undo|Sell/.test(t.t)).map(t=>t.t+': '+t.ff);
  RS.look={vars,heads};

  // ----- 1, 2, 5, 6, 7, 16, 18, 19, 12 (Place), 15 (Place): a 40-step diagonal drag from a shop pin onto a plain spot -----
  {const from={x:Math.round(g0.pins[pinNew].cx),y:Math.round(g0.pins[pinNew].cy)},to=fp(base(spotPlain));
    await p.evaluate(()=>{__rv.moves=[];});
    const before=await st(p),log0=(await logLines(p)).length;
    let liftT=null;const smp=await drag(p,from,line(from,to,40),{end:'none',sample:async q=>{const s=await sampleHeld(p,'base');s.q=q;if(s.held&&liftT==null)liftT=s.t;return s;}});
    const after=smp.filter(s=>s.held&&s.t-liftT>=48);
    const errB=after.map(s=>Math.hypot(s.hx-s.q.x,s.hy-(s.q.y-lift))),errF=after.map(s=>Math.hypot(s.hx-s.q.x,s.hy-3-(s.q.y-lift)));
    const mB=Math.max(...errB),mF=Math.max(...errF),err=mB<=mF?errB:errF,conv=mB<=mF?'sprite bottom':'visible foot (sprite bottom − 1 art px)';
    I[1]={pass:after.length>=30&&Math.max(...err)<=1,v:`max hotspot error ${Math.max(...err).toFixed(2)} px over ${after.length} samples, hotspot = ${conv} (lift ${lift}); before 48 ms: ${smp.filter(s=>s.held&&s.t-liftT<48).length} samples`};
    RS.hotConv=conv;
    const all=smp.filter(s=>s.held);
    I[2]={pass:all.every(s=>!s.an&&!s.td.length),v:`${all.filter(s=>s.an).length} samples with animations, ${all.filter(s=>s.td.length).length} with a transition (of ${all.length})`};
    const frac=all.filter(s=>Math.abs(s.x-Math.round(s.x))>0.001||Math.abs(s.y-Math.round(s.y))>0.001);
    RS.m5follow=`${frac.length} of ${all.length} follow samples off whole px`;
    RS.m6held=all.filter(s=>s.xf).map(s=>s.xf);RS.m7held=all.filter(s=>s.fl||s.shBad).map(s=>s.fl||s.shBad);
    RS.m16drag=all.filter(s=>!s.scroll).length;
    RS.heldOpacity=[...new Set(all.map(s=>s.op))];
    const mv=await p.evaluate(()=>__rv.moves);const liftIdx=mv.findIndex(m=>m.held);const post=mv.slice(liftIdx+1).filter(m=>m.held);
    const calls=post.reduce((n,m)=>n+(m.gbcr||0)+(m.gcs||0),0),other=post.reduce((n,m)=>n+(m.gcr||0)+(m.off||0),0),dts=post.map(m=>m.dt).filter(x=>!isNaN(x)).sort((a,b)=>a-b);
    I[19]={pass:calls===0&&dts.length&&dts[dts.length-1]<=2,v:`${calls} getBoundingClientRect/getComputedStyle calls in ${post.length} moves after lift (+${other} getClientRects/offset*/client* reads); handler max ${dts.length?dts[dts.length-1].toFixed(2):'?'} ms, p95 ${dts.length?dts[Math.floor(dts.length*.95)].toFixed(2):'?'} ms; lift move: ${liftIdx>=0?(mv[liftIdx].gbcr+mv[liftIdx].gcs)+' calls, '+mv[liftIdx].dt.toFixed(2)+' ms':'n/a'}${mv.some(m=>m.nobubble)?'; some moves did not bubble to window':''}`};
    const mid=await shot(p,'mid-place');RS.shots.push(mid);
    const heldNat=all.length?[all[all.length-1].nw,all[all.length-1].nh,all[all.length-1].w/all[all.length-1].nw]:null;
    // release: settle
    await arm(p);await p.evaluate(i=>{__rv.probe=()=>{const e=__ad.rack(i),r=__rv.rect(e);return{src:e.src,vis:__rv.visible(e),x:r.left,y:r.top,w:r.width,h:r.height,nw:e.naturalWidth,nh:e.naturalHeight};};},spotPlain);
    await touch(p,'touchEnd');await waitGone(p);await sleep(30);
    const land=await shot(p,'just-landed-place');RS.shots.push(land);
    const sres=await p.evaluate(()=>{const u=__rv.ups.filter(e=>e.type!=='pointerdown').pop();return{tUp:u&&u.t,gone:__rv.goneT,last:__rv.lastRect,after:__rv.afterGone,rec:__rv.rec.map(r=>({x:r.x,y:r.y,t:r.t,td:r.td,an:r.an,tr:r.tr}))};});
    RS.settlePlace=sres;
    const settleMs=sres.gone-sres.tUp;RS.settle={place:settleMs};
    RS.m5settle=sres.rec.filter(r=>Math.abs(r.x-Math.round(r.x))>0.001||Math.abs(r.y-Math.round(r.y))>0.001).length+' of '+sres.rec.length+' settle frames off whole px';
    RS.m2settle=sres.rec.filter(r=>r.an||!/^0s/.test(r.td)).length;
    const af=sres.after;
    RS.landJump=af&&sres.last?{dx:af.x-sres.last.x,dy:af.y-sres.last.y}:null;
    I[18]={pass:!!(heldNat&&af&&(PINSPR.some(([w,h,k])=>heldNat[0]===w&&heldNat[1]===h&&Math.abs(heldNat[2]-k)<.001))&&af.nw===heldNat[0]&&af.nh===heldNat[1]&&Math.abs(af.w/af.nw-heldNat[2])<.001),v:`held ${heldNat&&heldNat.join('x')} (natural w x h x scale), rack after landing ${af?af.nw+'x'+af.nh+' x'+(af.w/af.nw):'?'}; landing jump ${RS.landJump?RS.landJump.dx+','+RS.landJump.dy:'?'} px`};
    await sleep(400);
    RS.afterPlace=await audit('after Place');RS.consPlace=await consistent(p);
    RS.logPlace=(await logLines(p)).slice(log0);
    // undo
    const u=await tapBtn(p,/^undo/);await sleep(250);const back=await st(p);
    RS.undo={place:back===before};RS.consUndoPlace=await consistent(p);}

  // ----- 8, 9, 10, 12, 15, 4 for every drop kind -----
  const kinds=[];
  const pieceAt=async(kind,i)=>{const g=await geo(p);const r=kind==='pin'?g.pins[i]:kind==='pow'?g.pows[i]:kind==='ball'?g.balls[i]:kind==='gear'?g.gear:kind==='rack'?g.rack[i]:null;return r?{x:Math.round(r.cx),y:Math.round(r.cy)}:null;};
  // a drop scenario: start at piece, approach so the last move brings the hotspot onto the target point; check label, ring; commit or not
  async function scenario(name,{from,hot,tgt,expect:expect0,ringCol,spotBase,commit=true,setup,shotName,settleLimit=120,undo=true,probeSpot,pre}){
    const expect=AX.expect?AX.expect(name,expect0):expect0;
    await reload(p);const Sx={};if(setup)await setup();
    const g=await geo(p);let a=typeof from==='function'?await from(g):from;if(!a){RS.notes.push(name+': piece not found');return null;}
    const T=typeof tgt==='function'?await tgt(g):tgt;
    const preShotKey='pre'+name;await decShot(p,preShotKey);
    const before=await st(p),log0=(await logLines(p)).length,cash0=await cashDom(p);
    const fin=fp(T),far={x:fin.x,y:fin.y+(hot==='base'?120:90)};
    // path: lift near the piece, wander toward a point 60+ px below the target, then one move onto it
    const mid={x:Math.round((a.x+fin.x)/2),y:Math.round((a.y+far.y)/2)};
    const pts=[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},mid,6),...line(mid,far,6)];
    if(pre)pts.push(...pre(fin));
    await drag(p,a,pts,{end:'none'});await sleep(60);
    const t0=await sampleHeld(p,hot);
    await touch(p,'touchMove',fin.x,fin.y);
    const s1=await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>{const L=__ad.label();let lr=null,lt=null;
      if(L){const q=__rv.rect(L);lr={x:q.left,y:q.top,w:q.width,h:q.height};lt=L.innerText.replace(/\s+/g,' ').trim();}
      const lf=L?{root:__rv.gcs(L).fontFamily,fs:parseFloat(__rv.gcs(L).fontSize),kids:[...L.querySelectorAll('*')].map(e=>__rv.gcs(e).fontFamily)}:null;
      const hs=__sf.held();const hsc=hs?(__rv.rect(hs).width/(hs.naturalWidth||hs.width)):null;
      const t=__sf.target();const h=__sf.held();const hr=h?__rv.rect(h):null;r({lf,hsc,tgt:t?{kind:t.kind,i:t.i,label:t.label,slot:t.slot}:null,lt,lr,lvis:L?__rv.visible(L):false,px:__rv.px,py:__rv.py,held:hr?{x:hr.left,y:hr.top,w:hr.width,h:hr.height}:null,
        sell:(()=>{const s=__ad.sell();return s?{t:s.textContent.trim(),c:__rv.gcs(s).borderTopColor}:null;})()});})));
    const sname=await shot(p,'mid-'+(shotName||name));RS.shots.push(sname);
    // the ring: pixels of the ring colour that were not there before, around the spot base
    let ring=null;if(spotBase&&ringCol){const sb=typeof spotBase==='function'?await spotBase(g):spotBase;const clip={x:sb.x-40,y:sb.y-20,width:80,height:40};
      await decShot(p,'now'+name);const cnt=k=>DEC.evaluate((k,c,cols)=>count(k,{x:c.x*3,y:c.y*3,w:c.width*3,h:c.height*3},cols,10),k,clip,[ringCol]);
      const b=await cnt(preShotKey),n=await cnt('now'+name);ring={before:b[ringCol],now:n[ringCol]};
      const ex=s1.lr?{x:Math.floor(s1.lr.x*3)-3,y:Math.floor(s1.lr.y*3)-3,w:Math.ceil(s1.lr.w*3)+6,h:Math.ceil(s1.lr.h*3)+6}:null;
      const nb=await DEC.evaluate((a,b,c,col,ex)=>newBox(a,b,{x:c.x*3,y:c.y*3,w:c.width*3,h:c.height*3},col,10,ex),preShotKey,'now'+name,{x:sb.x-60,y:sb.y-30,width:120,height:60},ringCol,ex);
      if(nb)ring.box={x:+(nb.x/3).toFixed(1),y:+(nb.y/3).toFixed(1),w:+(nb.w/3).toFixed(1),h:+(nb.h/3).toFixed(1)};}
    const finger={x:s1.px-22,y:s1.py-18,w:44,h:36};
    const sb2=spotBase?(typeof spotBase==='function'?await spotBase(g):spotBase):null;const ringBox=ring&&ring.box?ring.box:sb2?{x:sb2.x-36,y:sb2.y-18,w:72,h:36}:null;
    const ovl=(A,B)=>A&&B&&Math.min(A.x+A.w,B.x+B.w)-Math.max(A.x,B.x)>0&&Math.min(A.y+A.h,B.y+B.h)-Math.max(A.y,B.y)>0;
    const K={name,wantI:probeSpot,expect,labelFont:s1.lf&&s1.lf.root,labelFs:s1.lf&&s1.lf.fs,verbFont:s1.lf&&s1.lf.kids[0],heldScale:s1.hsc,prevTgt:t0.tgt,tgt:s1.tgt,domLabel:s1.lt,labelVisible:s1.lvis,labelRect:s1.lr,ring,overFinger:ovl(s1.lr,finger),overRing:ovl(s1.lr,ringBox),ringBox,sell:s1.sell,heldRect:s1.held,shot:sname};
    K.textOk=expect instanceof RegExp?expect.test(s1.lt||''):s1.lt===expect;K.sfLabelOk=expect instanceof RegExp?expect.test(s1.tgt&&s1.tgt.label||''):(s1.tgt&&s1.tgt.label)===expect;
    if(commit){await arm(p);if(probeSpot!=null)await p.evaluate(i=>{__rv.probe=()=>{const e=__ad.rack(i);if(!e)return null;const r=__rv.rect(e);return{src:e.src,vis:__rv.visible(e),x:r.left,y:r.top,w:r.width,h:r.height,nw:e.naturalWidth,nh:e.naturalHeight};};},probeSpot);else await p.evaluate(()=>{__rv.probe=null;});
      await touch(p,'touchEnd');await waitGone(p);await sleep(20);
      const land=await shot(p,'landed-'+(shotName||name));RS.shots.push(land);
      const r=await p.evaluate(()=>{const u=__rv.ups.filter(e=>e.type!=='pointerdown').pop();return{tUp:u&&u.t,gone:__rv.goneT,last:__rv.lastRect,after:__rv.afterGone,frames:__rv.rec.length,
        offpx:__rv.rec.filter(r=>Math.abs(r.x-Math.round(r.x))>0.001||Math.abs(r.y-Math.round(r.y))>0.001).length,eased:__rv.rec.filter(r=>r.an).length};});
      K.settle=r.gone!=null?+(r.gone-r.tUp).toFixed(1):null;K.settleLimit=settleLimit;K.settleOff=r.offpx;K.landJump=r.after&&r.last?{dx:+(r.after.x-r.last.x).toFixed(2),dy:+(r.after.y-r.last.y).toFixed(2)}:null;K.after=r.after;
      await sleep(450);
      K.afterAudit=await audit('after '+name);K.cons=await consistent(p);K.cash=[cash0,await cashDom(p)];K.state=(await st(p))!==before;
      K.log=(await logLines(p)).slice(log0);
      if(undo){const st1=await st(p);await tapBtn(p,/^undo/);await sleep(250);K.undo=(await st(p))===before;K.consUndo=await consistent(p);K.undoCash=await cashDom(p);}
    }else{await touch(p,'touchEnd');await sleep(400);K.cons=await consistent(p);K.unchanged=(await st(p))===before;}
    kinds.push(K);return K;}

  const S=S0,pv=S.pows[0].t,pinT=S.pins[pinNew].t,lvT=pinLv>=0?S.pins[pinLv].t:null;
  const ringPt=i=>g=>({x:g.rack[i].cx,y:g.rack[i].b-48});
  const sb=i=>g=>({x:g.rack[i].cx,y:g.rack[i].b});
  if(!ONLY||ONLY.includes('kinds')){
  await scenario('Place',{from:g=>({x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)}),hot:'base',tgt:g=>({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b}),expect:`Place · $${cost('pin:'+pinT)}`,ringCol:'#d83a2a',spotBase:sb(spotPlain),probeSpot:spotPlain});
  await scenario('Replace',{from:g=>({x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)}),hot:'base',tgt:g=>({x:g.rack[spotOther].cx,y:g.rack[spotOther].b}),expect:`Replace · $${cost('pin:'+pinT)}`,ringCol:'#d83a2a',spotBase:sb(spotOther),probeSpot:spotOther});
  if(pinLv>=0)await scenario('Level up',{from:g=>({x:Math.round(g.pins[pinLv].cx),y:Math.round(g.pins[pinLv].cy)}),hot:'base',tgt:g=>({x:g.rack[RS.scen.levelSpot].cx,y:g.rack[RS.scen.levelSpot].b}),expect:`Level up · $${cost('pin:'+lvT)}`,ringCol:'#ffd866',spotBase:sb(RS.scen.levelSpot),probeSpot:RS.scen.levelSpot});
  await scenario('Fit',{from:g=>({x:Math.round(g.pows[0].cx),y:Math.round(g.pows[0].cy)}),hot:'centre',tgt:ringPt(spotPlain),expect:`Fit · $${cost('pw:'+pv)}`,ringCol:'#d83a2a',spotBase:sb(spotPlain),probeSpot:spotPlain});
  if(spot2pw>=0)await scenario('Fit third',{from:g=>({x:Math.round(g.pows[0].cx),y:Math.round(g.pows[0].cy)}),hot:'centre',tgt:ringPt(spot2pw),expect:`Fit · $${cost('pw:'+pv)}`,ringCol:'#ffd866',spotBase:sb(spot2pw),probeSpot:spot2pw});
  // Full: fit a third power first, then try a fourth
  if(spot2pw>=0)await scenario('Full',{setup:async()=>{const g=await geo(p);const a={x:Math.round(g.pows[0].cx),y:Math.round(g.pows[0].cy)},f=fp({x:g.rack[spot2pw].cx,y:g.rack[spot2pw].b-48});
      await drag(p,a,[{x:a.x+5,y:a.y+6},{x:a.x+9,y:a.y+10},...line({x:a.x+9,y:a.y+10},f,12)]);await sleep(500);},
    from:g=>({x:Math.round(g.pows[1].cx),y:Math.round(g.pows[1].cy)}),hot:'centre',tgt:ringPt(spot2pw),expect:/^Full/,commit:false});
  await scenario('Swap',{from:g=>({x:Math.round(g.rack[spotOther].cx),y:Math.round(g.rack[spotOther].cy)}),hot:'base',tgt:g=>({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b}),expect:'Swap',ringCol:'#d83a2a',spotBase:sb(spotPlain),probeSpot:spotPlain});
  // Move and Sell: open the card of a pin with powers by tapping it, then drag a ring from the card
  const openCard=async()=>{const g=await geo(p);const r=g.rack[spot1pw];await tap(p,Math.round(r.cx),Math.round(r.cy));await sleep(200);};
  const cardRing=async()=>{await openCard();return p.evaluate(()=>{const e=__ad.cardRings()[0];if(!e)return null;const r=__rv.rect(e);return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};});};
  const ringK=S.rack[spot1pw].pw[0];
  await scenario('Move',{from:cardRing,hot:'centre',tgt:ringPt(spotPlain),expect:`Move · $${1+S.moves}`,ringCol:'#d83a2a',spotBase:sb(spotPlain),probeSpot:spotPlain,shotName:'Move-from-card'});
  // a page that sells by tapping (the game since 9 December: tap a ring, then Sell +$N on the card) has no drop target: the adapter says noSellDrag
  if(!AX.noSellDrag)await scenario('Sell',{from:cardRing,hot:'centre',tgt:g=>({x:g.sell.cx,y:g.sell.cy}),expect:/^Sell · \+\$\d+$/,settleLimit:120});
  if(await p.evaluate(()=>!!(__ad.cardSell&&__ad.cardSell())))await scenario('Sell in card',{from:cardRing,hot:'centre',tgt:async g=>p.evaluate(()=>{const e=__ad.cardSell();if(!e)return null;const r=__rv.rect(e);return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};}),expect:/^Sell · \+\$\d+$/});
  await scenario('Buy ball',{from:g=>({x:Math.round(g.balls[0].cx),y:Math.round(g.balls[0].cy)}),hot:'centre',tgt:g=>({x:Math.round((g.rackBox.x+g.rackBox.r)/2),y:Math.round((g.rackBox.y+g.rackBox.b)/2)}),expect:`Buy · $${cost('ball:'+S.balls[0].t)}`,settleLimit:140});
  await scenario('Replace ball',{setup:async()=>{const g=await geo(p);const a={x:Math.round(g.balls[0].cx),y:Math.round(g.balls[0].cy)},f=fp({x:Math.round((g.rackBox.x+g.rackBox.r)/2),y:Math.round((g.rackBox.y+g.rackBox.b)/2)});
      await drag(p,a,[{x:a.x+5,y:a.y+6},{x:a.x+9,y:a.y+10},...line({x:a.x+9,y:a.y+10},f,12)]);await sleep(500);},
    from:g=>({x:Math.round(g.balls[1].cx),y:Math.round(g.balls[1].cy)}),hot:'centre',tgt:g=>({x:Math.round((g.rackBox.x+g.rackBox.r)/2),y:Math.round((g.rackBox.y+g.rackBox.b)/2)}),expect:`Replace · $${cost('ball:'+S.balls[1].t)}`,settleLimit:140});
  await scenario('Buy gear',{from:g=>({x:Math.round(g.gear.cx),y:Math.round(g.gear.cy)}),hot:'centre',tgt:g=>({x:Math.round((g.rackBox.x+g.rackBox.r)/2),y:Math.round((g.rackBox.y+g.rackBox.b)/2)}),expect:`Buy · $${cost('gear:net')}`,settleLimit:140});
  }
  RS.kinds=kinds.map(k=>{const o=Object.assign({},k);if(o.afterAudit)o.afterAudit={whole:o.afterAudit.whole.length,scale:o.afterAudit.scale.length,xform:o.afterAudit.xform.length,filter:o.afterAudit.filter.length,wholeList:o.afterAudit.whole.slice(0,4),scaleList:o.afterAudit.scale.slice(0,4)};return o;});

  // ----- 13: returns (no target, can't afford, pointercancel, off screen) -----
  const returns=[];
  async function ret(name,{setup,from,path:mk,end='end'}){await reload(p);if(setup)await setup();
    const g=await geo(p);const a=await from(g);if(!a){RS.notes.push(name+': piece not found');return;}
    await sleep(1800);
    const restRect=await p.evaluate(a=>{const e=document.elementFromPoint(a.x,a.y);const img=e&&(e.tagName==='IMG'||e.tagName==='CANVAS'?e:e.querySelector('img,canvas'));if(!img)return null;const r=__rv.rect(img);return{x:r.left,y:r.top,w:r.width,h:r.height,d:__rv.desc(img)};},a);
    await sleep(300);const b0=await decShot(p,'r0');const before=await st(p),cash0=await cashDom(p),log0=(await logLines(p)).length;
    const pts=mk(a,g);await drag(p,a,pts,{end:'none'});await sleep(40);
    const tg=await p.evaluate(()=>{const t=__sf.target();return t?t.label+(t.bad?' ['+t.bad+']':''):null;});
    await arm(p);await p.evaluate(()=>{__rv.probe=null;});
    let cashFlash=null;
    if(end==='end')await touch(p,'touchEnd');else await touch(p,'touchCancel');
    if(name==="Can't afford"){await sleep(30);cashFlash=await p.evaluate(()=>{const e=__ad.cash();return e?{bg:__rv.gcs(e).backgroundColor,cls:e.className}:null;});}
    await waitGone(p);
    const r=await p.evaluate(()=>{const u=__rv.ups.filter(e=>e.type!=='pointerdown').pop();return{tUp:u&&u.t,type:u&&u.type,gone:__rv.goneT,last:__rv.lastRect,n:__rv.rec.length,off:__rv.rec.filter(r=>Math.abs(r.x-Math.round(r.x))>0.001||Math.abs(r.y-Math.round(r.y))>0.001).length};});
    await sleep(700);const b1=await decShot(p,'r1');const df=await DEC.evaluate(()=>diff('r0','r1'));
    if(df.n){const nm=name.replace(/\W+/g,'-');fs.writeFileSync(path.join(OUT,`${p.w}x${p.h}-diff-${nm}-before.png`),Buffer.from(b0,'base64'));fs.writeFileSync(path.join(OUT,`${p.w}x${p.h}-diff-${nm}-after.png`),Buffer.from(b1,'base64'));}
    const o={name,target:tg,ms:r.gone!=null?+(r.gone-r.tUp).toFixed(1):null,ev:r.type,restRect,last:r.last,err:r.last&&restRect?{dx:+(r.last.x-restRect.x).toFixed(2),dy:+(r.last.y-restRect.y).toFixed(2),dw:+(r.last.w-restRect.w).toFixed(2),dh:+(r.last.h-restRect.h).toFixed(2)}:null,
      offFrames:r.off,frames:r.n,same:(await st(p))===before,cash:[cash0,await cashDom(p)],newLog:(await logLines(p)).slice(log0),cons:await consistent(p),pixelDiff:df,cashFlash};
    returns.push(o);return o;}
  if(!ONLY||ONLY.includes('returns')){
  const pinFrom=g=>({x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)});
  await ret('No target',{from:pinFrom,path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},{x:a.x+40,y:a.y+25},8)]});
  await ret('Pointercancel over a target',{from:pinFrom,path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},fp({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b}),12)],end:'cancel'});
  await ret('Released off screen',{from:pinFrom,path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},{x:p.w+30,y:a.y+200},12)]});
  await ret('Released off the top',{from:pinFrom,path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},{x:a.x,y:-30},10)]});
  await ret("Can't afford",{setup:async()=>{for(let k=0;k<6;k++){const c=parseInt((await cashDom(p)).replace(/\D/g,''));const rc=await p.evaluate(()=>__sf.S.rerolls);if(c-(2+rc)<1)break;await tapBtn(p,/^reroll/);await sleep(300);}},
    from:async g=>{const S=JSON.parse(await st(p));const i=S.pins.findIndex(o=>!o.sold&&cost('pin:'+o.t)>S.cash);if(i>=0)return{x:Math.round(g.pins[i].cx),y:Math.round(g.pins[i].cy),k:'pin'};
      const b=S.balls.findIndex(o=>cost('ball:'+o.t)>S.cash);if(b>=0)return{x:Math.round(g.balls[b].cx),y:Math.round(g.balls[b].cy),k:'ball'};return null;},
    path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},a.k==='pin'?fp({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b}):fp({x:Math.round((g.rackBox.x+g.rackBox.r)/2),y:Math.round((g.rackBox.y+g.rackBox.b)/2)}),12)]});
  await ret('Ring from card, no target',{from:async g=>{const r=g.rack[spot1pw];await tap(p,Math.round(r.cx),Math.round(r.cy));await sleep(200);return p.evaluate(()=>{const e=__ad.cardRings()[0];if(!e)return null;const r=__rv.rect(e);return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};});},
    path:(a,g)=>[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},{x:a.x+30,y:a.y+20},6)]});
  }
  RS.returns=returns;

  // ----- 14: tap vs drag -----
  if(!ONLY||ONLY.includes('tap')){await reload(p);const g=await geo(p);const a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};const before=await st(p);
    await drag(p,a,[{x:a.x+2,y:a.y+2},{x:a.x+3,y:a.y+4},{x:a.x+3,y:a.y+4}]);await sleep(250);
    const c5=await p.evaluate(()=>{const c=__ad.card();return c?{vis:__rv.visible(c),t:c.innerText.slice(0,80)}:null;});
    const cardShot=await shot(p,'card-open-shop-pin');RS.shots.push(cardShot);
    const cardTexts=await p.evaluate(()=>__rv.texts().filter(t=>t.el.includes('card')||true));
    const same5=(await st(p))===before;
    // card of a rack pin with powers, too
    const r=g.rack[spot1pw];await tap(p,0+5,0+5);await sleep(100);await tap(p,Math.round(r.cx),Math.round(r.cy));await sleep(250);
    const rc=await shot(p,'card-open-rack-pin');RS.shots.push(rc);RS.cardAudit=await audit('card open');RS.cardTexts=(await p.evaluate(()=>__rv.texts())).filter(t=>t.clipped||t.off||t.ell);RS.cardScroll=await p.evaluate(()=>__rv.scroll());
    await reload(p);const b2=await st(p);
    await touch(p,'touchStart',a.x,a.y);await raf(p);await touch(p,'touchMove',a.x+7,a.y);await raf(p);const h7=await p.evaluate(()=>!!__sf.held()&&__rv.visible(__sf.held()));
    await touch(p,'touchEnd');await sleep(400);
    await touch(p,'touchStart',a.x,a.y);await raf(p);await touch(p,'touchMove',a.x+5,a.y);await raf(p);const h5=await p.evaluate(()=>!!__sf.held()&&__rv.visible(__sf.held()));await touch(p,'touchEnd');await sleep(300);
    const c5b=await p.evaluate(()=>{const c=__ad.card();return c?__rv.visible(c):false;});
    I[14]={pass:!!(c5&&c5.vis&&same5&&h7&&!h5&&c5b),v:`5 px then release: card ${c5&&c5.vis?'opens':'does not open'} ("${c5?c5.t.replace(/\s+/g,' ').slice(0,40):''}"), state ${same5?'unchanged':'CHANGED'}; straight 5 px: held ${h5}, card ${c5b}; 7 px: held ${h7}`};}

  // ----- 11: hysteresis between two neighbouring back-row spots -----
  if(!ONLY||ONLY.includes('hyst')){await reload(p);const g=await geo(p);
    const back=g.rack.map((r,i)=>({i,r})).filter(o=>o.r).sort((a,b)=>a.r.b-b.r.b||a.r.cx-b.r.cx);const y0=back[0].r.b;const row=back.filter(o=>Math.abs(o.r.b-y0)<2).sort((a,b)=>a.r.cx-b.r.cx);
    const A=row[1],B=row[2];const mid={x:(A.r.cx+B.r.cx)/2,y:y0};const a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};
    await drag(p,a,[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},fp({x:mid.x-4,y:mid.y}),14)],{end:'none'});await sleep(60);
    const seq=[];for(let k=0;k<12;k++){const dx=k%2?-4:4;await touch(p,'touchMove',Math.round(mid.x+dx),Math.round(mid.y+lift));await raf(p);seq.push(await p.evaluate(()=>{const t=__sf.target();return t?t.i:null;}));}
    const first=await p.evaluate(()=>{const t=__sf.target();return t?t.i:null;});
    let ch=0;for(let k=1;k<seq.length;k++)if(seq[k]!==seq[k-1])ch++;
    await touch(p,'touchMove',a.x,a.y-200);await raf(p);await touch(p,'touchEnd');await sleep(400);const lg=(await logLines(p)).slice(-1)[0];
    // also the ±4 px rows case: between a back-row spot and the one in front
    I[11]={pass:ch<=1,v:`±4 px across the midpoint of spots ${A.i+1} and ${B.i+1} (x ${mid.x}): targets ${seq.map(s=>s==null?'-':s+1).join(' ')}; ${ch} changes. Page log: "${(lg||'').replace(/^.*?·.*?· /,'').slice(0,140)}"`};}

  // ----- 15: undo stays live 10 s, and only one step -----
  if(!ONLY||ONLY.includes('undo')){await reload(p);const g=await geo(p);const before=await st(p);
    const a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};await drag(p,a,[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},fp({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b}),12)]);await sleep(600);
    const mid=await st(p);await sleep(10000);const u10=await btnState(p,/^undo/);
    const b=g.pows[0];const a2={x:Math.round(b.cx),y:Math.round(b.cy)};await drag(p,a2,[{x:a2.x+4,y:a2.y+5},{x:a2.x+8,y:a2.y+9},...line({x:a2.x+8,y:a2.y+9},fp({x:g.rack[spotOther].cx,y:g.rack[spotOther].b-48}),12)]);await sleep(600);
    const u2=await btnState(p,/^undo/);await tapBtn(p,/^undo/);await sleep(300);const backTo=await st(p);const u3=await btnState(p,/^undo/);
    RS.undoTiming={after10s:u10,afterSecond:u2,restoredSecond:backTo===mid,afterUndo:u3};}

  // ----- play like a person -----
  if(!ONLY||ONLY.includes('person')){const P=RS.person;
    // fast flick onto a plain spot: three moves, no frame waits
    await reload(p);let g=await geo(p);let a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};let f=fp({x:g.rack[spotPlain].cx,y:g.rack[spotPlain].b});
    let b4=await st(p);await drag(p,a,[{x:a.x+10,y:a.y+12},{x:Math.round((a.x+f.x)/2),y:Math.round((a.y+f.y)/2)},f],{raf:false});await sleep(600);
    P.flick={landed:(await st(p))!==b4,cons:await consistent(p),log:(await logLines(p)).slice(-1)[0],err:p.errs.slice()};
    // slow drag: 150 moves, 16 ms apart, onto the target pin
    await reload(p);g=await geo(p);a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};f=fp({x:g.rack[spotOther].cx,y:g.rack[spotOther].b});b4=await st(p);
    await drag(p,a,[{x:a.x+2,y:a.y+2},{x:a.x+4,y:a.y+4},{x:a.x+6,y:a.y+5},...line({x:a.x+6,y:a.y+5},f,150)],{gap:16});await sleep(600);
    P.slow={landed:(await st(p))!==b4,cons:await consistent(p),log:(await logLines(p)).slice(-1)[0]};
    // wander: a zigzag over every rack spot, then let go over nothing
    await reload(p);g=await geo(p);a={x:Math.round(g.pins[pinNew].cx),y:Math.round(g.pins[pinNew].cy)};await decShot(p,'w0');b4=await st(p);
    const order=[...g.rack.keys()].sort((x,y)=>g.rack[x].b-g.rack[y].b||g.rack[x].cx-g.rack[y].cx);let pts=[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9}],cur=pts[1];
    for(const i of order){const nx=fp({x:g.rack[i].cx,y:g.rack[i].b});pts.push(...line(cur,nx,6));cur=nx;}
    pts.push(...line(cur,{x:cur.x,y:5},10));
    const tseq=[];await drag(p,a,pts,{end:'none',sample:async()=>p.evaluate(()=>{const t=__sf.target();return t?(t.kind+(t.i!=null?t.i:'')):null;})}).then(r=>tseq.push(...r));
    await shot(p,'wander-end');await touch(p,'touchEnd');await sleep(700);await decShot(p,'w1');
    P.wander={changes:tseq.filter((t,k)=>k&&t!==tseq[k-1]).length,seq:tseq.filter((t,k)=>!k||t!==tseq[k-1]).join(' '),same:(await st(p))===b4,cons:await consistent(p),pixelDiff:await DEC.evaluate(()=>diff('w0','w1')),log:(await logLines(p)).slice(-1)[0]};
    // drag a power across the rack to the Sell? (a shop power is not sellable): wander the power over the rack and back home
    // reroll, next game
    await reload(p);const c0=await cashDom(p),s0=JSON.parse(await st(p));await tapBtn(p,/^reroll/);await sleep(100);const midR=await shot(p,'reroll-mid');await sleep(400);
    const s1=JSON.parse(await st(p));P.reroll={cash:[c0,await cashDom(p)],restocked:JSON.stringify(s1.pins)!==JSON.stringify(s0.pins)||JSON.stringify(s1.pows)!==JSON.stringify(s0.pows),audit:await audit('after reroll'),cons:await consistent(p),undo:await btnState(p,/^undo/)};
    // an animation check during the reroll motion
    await tapBtn(p,/^reroll/);const rr=[];for(let k=0;k<8;k++){rr.push(await p.evaluate(()=>{const a=__rv.audit();return{whole:a.whole.length,xf:a.xform.length,anim:document.getAnimations().map(x=>x.animationName||x.constructor.name).join(',')};}));await sleep(30);}
    P.rerollMotion=rr;
    const n0=await cashDom(p);await tapBtn(p,/^(next|league)/);await sleep(500);P.next={cash:[n0,await cashDom(p)],cons:await consistent(p),undo:await btnState(p,/^undo/),log:(await logLines(p)).slice(-1)[0]};
    // Log, Pick, Not this with a reason, Copy log (a page with no Log in its shop: the adapter says noLog)
    if(AX.noLog)P.logUI={none:true,logScroll:{ok:true}};else{
    await tapBtn(p,/^log$/);await sleep(200);const logShot=await shot(p,'log-open');RS.shots.push(logShot);
    const lv=await p.evaluate(()=>{const t=document.querySelector('textarea');return t?t.value:null;});
    await tapBtn(p,/^copy/);await sleep(100);const cp=await btnState(p,/^cop/);
    const pk=await tapBtn(p,/^pick/);await sleep(200);const afterPick=(await logLines(p)).slice(-1)[0];
    const nt=await tapBtn(p,/^not this/);await sleep(200);
    const reasons=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>__rv.visible(b)).map(b=>b.textContent.trim()));
    const whyShot=await shot(p,'not-this-reasons');RS.shots.push(whyShot);
    const r1=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(b=>__rv.visible(b)&&/feel|read|lag|land|busy|far/i.test(b.textContent));if(!b.length)return null;const r=b[0].getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,t:b[0].textContent};});
    if(r1)await tap(p,r1.x,r1.y);await sleep(200);const afterWhy=(await logLines(p)).slice(-1)[0];
    P.logUI={text:lv&&lv.split('\n').slice(0,4),pick:!!pk,afterPick,notThis:!!nt,reasons,reasonTapped:r1&&r1.t,afterWhy,copyBtn:cp,logScroll:await p.evaluate(()=>__rv.scroll())};
    const dl=(lv||'').split('\n').filter(l=>/drag/.test(l));P.logDragLines=dl.slice(0,6);}}

  // ----- 16 summary, 17 sizes -----
  const pinSpr=spr.filter(s=>(s.nw===14&&s.nh===29)||(s.nw===18&&s.nh===46)),other=spr.filter(s=>(s.nw===24&&s.nh===20)||(s.nw===36&&s.nh===30)||(s.nw===21&&s.nh===21)||(s.nw===26&&s.nh===26));
  const prices=texts.filter(t=>/\$\d/.test(t.t)),minPrice=prices.length?Math.min(...prices.map(t=>t.fs)):null,minText=texts.length?Math.min(...texts.map(t=>t.fs)):null;
  const kindsWithLabel=kinds.filter(k=>k.labelRect);const lblFs=await p.evaluate(()=>{const L=__ad.label;return null;});
  RS.sizes={minPin:pinSpr.length?Math.min(...pinSpr.map(s=>s.h)):null,minOther:other.length?Math.min(...other.map(s=>Math.min(s.w,s.h))):null,minPrice,minText,smallText:texts.filter(t=>t.fs<13).map(t=>`"${t.t}" ${t.fs}px`)};
  // ?look=night: the floor colours
  {const pn=await open(w,h,'?look=night');await sleep(200);const gn=await geo(pn);const box=gn.rackBox;const f=await shot(pn,'look-night');RS.shots.push(f);
    await decShot(pn,'night');const clip={x:box.x*3,y:box.y*3,w:(box.r-box.x)*3,h:(box.b-box.y)*3};
    const c=await DEC.evaluate((k,c,cols)=>count(k,c,cols,2),'night',clip,[NIGHT.base,NIGHT.mid,NIGHT.seam,REC.base,REC.mid,REC.seam]);RS.night=c;RS.nightErr=pn.errs;await pn.close();}
  // ?lift=60: the offset follows the URL
  {const pl=await open(w,h,'?lift=60');const gl=await geo(pl);const a={x:Math.round(gl.pins[pinNew].cx),y:Math.round(gl.pins[pinNew].cy)};
    const s=await drag(pl,a,[{x:a.x+4,y:a.y+5},{x:a.x+8,y:a.y+9},...line({x:a.x+8,y:a.y+9},{x:a.x+30,y:a.y+160},10)],{end:'none'});await sleep(80);await touch(pl,'touchMove',a.x+31,a.y+161);await raf(pl);
    const q=await sampleHeld(pl,'base');RS.lift60={dy:q.held?+(q.py-q.hy).toFixed(2):null,dx:q.held?+(q.hx-q.px).toFixed(2):null};await touch(pl,'touchEnd');await pl.close();}
  RS.errors=p.errs;await p.close();return RS;}

// ---------- the 20 items, graded from the measurements ----------
function grade(R){const I=R.items,K=R.kinds||[],RT=R.returns||[];const f=(a,n=1)=>a==null?'?':(+a).toFixed(n);
  const afters=K.filter(k=>k.afterAudit);R.heldScales=[...new Set(K.filter(k=>k.heldScale).map(k=>k.name.split(' ')[0]+' x'+(+k.heldScale).toFixed(3)))];
  const sc=R.rest.scale.length+afters.reduce((n,k)=>n+k.afterAudit.scale,0)+(R.cardAudit?R.cardAudit.scale.length:0);
  I[3]={pass:sc===0,v:`${R.rest.n} sprites at rest, ${R.rest.scale.length} off {2,3}; after ${afters.length} drops: ${afters.reduce((n,k)=>n+k.afterAudit.scale,0)}; card open: ${R.cardAudit?R.cardAudit.scale.length:'?'}; held sprites ${(R.heldScales||[]).join(', ')}`};
  if(R.rest.scale.length)I[3].v+=' — e.g. '+R.rest.scale.slice(0,3).map(s=>`${s.d} ${s.nw}x${s.nh} at x${s.sx}/${s.sy}`).join(', ');
  const wh=R.rest.whole.length+afters.reduce((n,k)=>n+k.afterAudit.whole,0)+(R.cardAudit?R.cardAudit.whole.length:0)+(R.person&&R.person.reroll?R.person.reroll.audit.whole.length:0);
  I[4]={pass:wh===0,v:`off-grid sprites: rest ${R.rest.whole.length}, after drops ${afters.map(k=>k.name+' '+k.afterAudit.whole).join(', ')}, card ${R.cardAudit?R.cardAudit.whole.length:'?'}, after reroll ${R.person&&R.person.reroll?R.person.reroll.audit.whole.length:'?'}`};
  if(wh)I[4].v+=' — e.g. '+[...R.rest.whole,...afters.flatMap(k=>k.afterAudit.wholeList)].slice(0,3).map(s=>`${s.d} ${s.nw}x${s.nh} at ${s.x},${s.y}`).join('; ');
  const offS=K.reduce((n,k)=>n+(k.settleOff||0),0),offR=RT.reduce((n,o)=>n+(o.offFrames||0),0),frS=K.length,frR=RT.reduce((n,o)=>n+(o.frames||0),0);
  I[5]={pass:/^0 of/.test(R.m5follow)&&offS===0&&offR===0,v:`follow: ${R.m5follow}; settles: ${offS} frames off whole px (${K.filter(k=>k.settle!=null).length} drops); returns: ${offR} of ${frR} frames off`};
  const xr=R.rest.xform.length,xh=(R.m6held||[]).length,xa=afters.reduce((n,k)=>n+k.afterAudit.xform,0);const mot=R.person&&R.person.rerollMotion?R.person.rerollMotion.reduce((n,m)=>n+m.xf,0):0;
  I[6]={pass:xr+xh+xa+mot===0,v:`rotate/skew/scale on sprites or ancestors: rest ${xr}, held during drag ${xh}, after drops ${xa}, during reroll motion ${mot}`+(xr?' — '+R.rest.xform.slice(0,2).map(x=>x.d+' on '+x.on+' '+(x.tr||x.scale||x.rotate)).join('; '):'')};
  const fr=R.rest.filter.length,fh=(R.m7held||[]).length,fa=afters.reduce((n,k)=>n+k.afterAudit.filter,0);
  I[7]={pass:fr+fh+fa===0,v:`filters: rest ${fr}, held/shadow ${fh}, after drops ${fa}`+(fr?' — '+R.rest.filter.slice(0,2).map(x=>x.d+' '+x.filter).join('; '):'')};
  const pv=K.filter(k=>k.expect);const p8=pv.filter(k=>!(k.tgt&&(k.wantI==null||k.tgt.i===k.wantI)&&k.labelVisible&&(k.ring?k.ring.now>k.ring.before+50:true)));
  I[8]={pass:p8.length===0&&pv.length>0,v:`${pv.length-p8.length}/${pv.length} drops show target, label and ring one frame after the move`+(p8.length?' — fails: '+p8.map(k=>k.name+(k.ring?` (ring px ${k.ring.before}→${k.ring.now})`:'')+(k.labelVisible?'':' (no visible label)')).join(', '):'')+'; ring px gained: '+pv.filter(k=>k.ring).map(k=>k.name+' '+(k.ring.now-k.ring.before)).join(', ')};
  const p9=pv.filter(k=>!(k.textOk&&k.sfLabelOk));
  I[9]={pass:p9.length===0&&pv.length>=10,v:pv.map(k=>`${k.name}: "${k.domLabel}"`).join('; ')+(p9.length?' — WRONG: '+p9.map(k=>`${k.name} want "${k.expect}" DOM "${k.domLabel}" __sf "${k.tgt&&k.tgt.label}"`).join('; '):'')};
  const p10=pv.filter(k=>k.overFinger||k.overRing);
  I[10]={pass:p10.length===0&&pv.some(k=>k.labelRect),v:`label over the finger box in ${pv.filter(k=>k.overFinger).length}, over the ring box in ${pv.filter(k=>k.overRing).length} of ${pv.length}`+(p10.length?': '+p10.map(k=>k.name).join(', '):'')+(pv.some(k=>k.labelRect)?'':' (no DOM label rect found)')};
  const st=K.filter(k=>k.settle!=null),p12=st.filter(k=>k.settle>k.settleLimit);
  I[12]={pass:p12.length===0&&st.length>0,v:st.map(k=>`${k.name} ${f(k.settle)}`).join(', ')+' ms'+(p12.length?' — over: '+p12.map(k=>k.name+' '+f(k.settle)+'/'+k.settleLimit).join(', '):'')};
  const p13=RT.filter(o=>!(o.ms!=null&&o.ms<=220&&o.err&&!o.err.dx&&!o.err.dy&&!o.err.dw&&!o.err.dh&&o.same&&o.cash[0]===o.cash[1]&&!o.cons.length));
  I[13]={pass:p13.length===0&&RT.length>0,v:RT.map(o=>`${o.name}: ${f(o.ms)} ms, rest error ${o.err?`${o.err.dx},${o.err.dy} size ${o.err.dw},${o.err.dh}`:'?'}, state ${o.same?'same':'CHANGED'}, cash ${o.cash.join('→')}, screen diff ${o.pixelDiff&&o.pixelDiff.n} px`).join('; ')};
  const un=K.filter(k=>k.undo!=null),p15=un.filter(k=>!k.undo||(k.consUndo&&k.consUndo.length));const ut=R.undoTiming;
  I[15]={pass:p15.length===0&&un.length>0&&ut&&!ut.after10s.dis&&!ut.afterSecond.dis&&ut.restoredSecond,v:`exact restore after ${un.length-p15.length}/${un.length} drop kinds (${un.map(k=>k.name).join(', ')}); Undo after 10 s: ${ut&&!ut.after10s.dis?'enabled':'DISABLED'}; after a 2nd drop: ${ut&&!ut.afterSecond.dis?'enabled':'disabled'}, undoes the 2nd exactly: ${ut&&ut.restoredSecond}; then ${ut&&ut.afterUndo.dis?'disabled':'still enabled'}`+(p15.length?' — fails: '+p15.map(k=>k.name).join(', '):'')};
  const sOK=R.scroll0.ok&&!R.m16drag&&(R.cardScroll?R.cardScroll.ok:true)&&(R.person&&R.person.logUI?R.person.logUI.logScroll.ok:true);
  I[16]={pass:sOK,v:`rest ${R.scroll0.sw}x${R.scroll0.sh} in ${R.scroll0.iw}x${R.scroll0.ih}, scrollY ${R.scroll0.sy}; ${R.m16drag} drag samples scrolled; card open ${R.cardScroll?R.cardScroll.ok?'ok':'SCROLLS':'?'}; log open ${R.person&&R.person.logUI?R.person.logUI.logScroll.ok?'ok':'SCROLLS':'?'}`};
  const z=R.sizes;I[17]={pass:z.minPin>=87&&z.minOther>=40&&z.minPrice>=13&&!z.smallText.length,v:`smallest pin ${z.minPin} px tall, smallest ring/ball/gear side ${z.minOther} px, smallest price ${z.minPrice} px, smallest text ${z.minText} px`+(z.smallText.length?' — under 13: '+z.smallText.slice(0,5).join(', '):'')};
  const v=R.look.vars,vOK=v.accent===GAME.accent&&v.coin===GAME.coin&&v.panel===GAME.panel&&v.ink===GAME.ink;
  R.labelFonts=[...new Set(K.filter(k=>k.labelFont).map(k=>k.labelFont))];const nOK=R.night&&R.night[NIGHT.base]>1000&&R.night[REC.base]===0;
  const lu=R.person&&R.person.logUI;const luOK=lu&&lu.none||lu&&lu.pick&&lu.notThis&&lu.reasons.length>6&&/NOT THIS/i.test(lu.afterWhy||'')&&/PICK/i.test(lu.afterPick||'')&&lu.copyBtn;
  const headOK=R.look.heads.every(h=>/^[^:]+: "?Fugaz One/.test(h));const labOK=(R.labelFonts||[]).every(x=>/^"?Jost/.test(x));
  I[20]={pass:vOK&&nOK&&luOK&&headOK&&labOK,v:`--accent ${v.accent}, --coin ${v.coin}, --panel ${v.panel}, --ink ${v.ink} ${vOK?'(game values)':'(DIFFERENT)'}; label fonts ${(R.labelFonts||[]).join(' / ')||'?'}; buttons ${headOK?'Fugaz One':'NOT Fugaz: '+R.look.heads.join(', ')}; ?look=night rack px night base ${R.night&&R.night[NIGHT.base]}, rec base ${R.night&&R.night[REC.base]}; `+(lu&&lu.none?'no Log in this shop (adapter noLog)':`Pick ${lu&&lu.pick?'yes':'no'}, Not this ${lu&&lu.notThis?'yes':'no'} (${lu?lu.reasons.length:0} buttons visible), Copy ${lu&&lu.copyBtn?'"'+lu.copyBtn.t+'"':'no'}`)};
  return R;}
(async()=>{await launch();const all={page:PAGE,slug:SLUG,when:new Date().toISOString(),sizes:[]};
  for(const [w,h] of SIZES){shotN=0;const r=grade(await review(w,h));all.sizes.push(r);
    console.log(`\n== ${SLUG} ${w}x${h}`);for(let n=1;n<=20;n++){const it=r.items[n];console.log(`${String(n).padStart(2)} ${it?it.pass?'PASS':'FAIL':' -- '} ${it?it.v:''}`);}}
  fs.writeFileSync(path.join(OUT,'results.json'),JSON.stringify(all,null,1));
  await BR.close();console.log('wrote',path.join(OUT,'results.json'));})().catch(async e=>{console.error(e);if(BR)await BR.close();process.exit(1);});
