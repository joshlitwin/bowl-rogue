// Shared test helpers for the Up the Lane lab: headless Chrome at DPR 3 with touch, local fonts, CDP touch drags.
const fs=require('fs'),path=require('path');
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.resolve(__dirname,'../index.html');
const F=process.env.FONTS||'/home/claude/fonts/node_modules/@fontsource';
const b64=f=>fs.readFileSync(f).toString('base64');
const FONTCSS=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
// counters: layout reads and handler time inside pointermove
const INSTR=`(()=>{const m=window.__m={inMove:false,calls:0,ms:[],lifted:[]};
  const g=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(m.inMove)m.calls++;return g.apply(this,arguments)};
  const gc=window.getComputedStyle;window.getComputedStyle=function(){if(m.inMove)m.calls++;return gc.apply(this,arguments)};
  const ae=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(type,fn,opt){
    if(type==='pointermove'&&typeof fn==='function'){const f=fn;fn=function(e){const was=!!(window.__sf&&window.__sf.held());m.inMove=true;const t0=performance.now();
      try{return f.call(this,e)}finally{m.inMove=false;m.ms.push(performance.now()-t0);m.lifted.push(was);}}}
    return ae.call(this,type,fn,opt)};})();`;
async function launch(){return puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});}
async function open(br,w,h,q){const p=await br.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/Failed to load resource/.test(m.text())&&p.errs.push(m.text()));
  await p.evaluateOnNewDocument(INSTR);
  await p.goto('file://'+PAGE+(q||''),{waitUntil:'load'});await p.addStyleTag({content:FONTCSS});await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>{localStorage.clear();});await sleep(150);
  p.cdp=await p.target().createCDPSession();return p;}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const raf=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
async function touch(p,type,x,y){await p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});await raf(p);}
// a straight drag in n steps; cb(i,x,y) after each move (after the move resolves plus one rAF)
async function drag(p,x0,y0,x1,y1,n,cb,noEnd){await touch(p,'touchStart',x0,y0);const out=[];
  for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;await touch(p,'touchMove',x,y);if(cb)out.push(await cb(i,x,y));}
  if(!noEnd)await touch(p,'touchEnd');return out;}
const info=p=>p.evaluate(()=>({Z:__sf.Z(),ent:__sf.ent(),lift:__sf.lift}));
module.exports={launch,open,sleep,raf,touch,drag,info,PAGE};
