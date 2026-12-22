// Checks the living cover (assets/cover/alive.js) in headless Chrome on its own virtual clock, both covers.
//   node tools/cover-alive-test.js [--friends DIR]     DIR: a built release to check too (its index.html; assets/ beside it)
// Checks: the scripts run without errors; the two covers hold the same scene; every set piece runs to its end and leaves no pixel behind (the canvas after it is the same as one
// drawn afresh); only the picture's own colours are used; no light changes more than three times a second; nothing scrolls; the car stays away where Play covers the lot; still under
// prefers-reduced-motion and on ?card; the clock stops while the tab is hidden; without the scene's sheet the old cover shows.
const fs=require('fs'),path=require('path'),http=require('http');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),fi=process.argv.indexOf('--friends'),FR=fi>0?path.resolve(process.argv[fi+1]):null;let bad=0;
const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'  ok   ':'  FAIL ')+m+(x!==undefined?' ('+x+')':''));},wait=ms=>new Promise(r=>setTimeout(r,ms));
const TYPES={'.html':'text/html','.png':'image/png','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2'};
const serve=dir=>new Promise(r=>{const s=http.createServer((q,a)=>{let f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{a.writeHead(e?404:200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});a.end(e?'':d);});}).listen(0,'127.0.0.1',()=>r({url:'http://127.0.0.1:'+s.address().port,close:()=>s.close()}));});
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--hide-scrollbars']});
  const open=async(url,w,h,o={})=>{const p=await browser.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));await p.setRequestInterception(true);p.on('request',r=>/^(http:\/\/127|data:)/.test(r.url())?r.continue():r.abort());
    if(o.reduced)await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.evaluateOnNewDocument(()=>{let s=20261221;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};});if(o.pre)await p.evaluateOnNewDocument(o.pre);
    await p.setViewport({width:w,height:h});await p.goto(url,{waitUntil:'load'});await wait(900);return p;};
  const at=(s,m)=>{const a=s.indexOf(m);return s.slice(s.indexOf('\n',a)+1,s.indexOf('//ALIVE-END'));},A=fs.readFileSync(path.join(root,'index.html'),'utf8'),B=fs.readFileSync(path.join(root,'tools/release/cover.html'),'utf8');
  ok(at(A,'//ALIVE-START')===at(B,'//ALIVE-START')&&at(A,'//ALIVE-START').length>5000,'both covers hold the same scene');
  const S=await serve(root),pages=[['your cover',S.url+'/index.html']];let F=null;
  if(FR){F=await serve(path.dirname(FR));pages.push(['friends cover',F.url+'/'+path.basename(FR)+'/index.html']);}
  // the canvas from the lake down (everything that moves but the sign, the sky and the title), as numbers
  const lower=p=>p.evaluate(()=>{const c=document.getElementById('scene'),y0=c.height<344?0:Math.floor((c.height-344)/2),y=y0+194,d=c.getContext('2d').getImageData(0,y,c.width,c.height-y).data;return Array.from(new Uint32Array(d.buffer));});
  for(const[name,url]of pages)for(const[w,h]of[[390,700],[360,600],[390,844],[430,932],[1280,800]]){
    console.log(`${name}, ${w}x${h}`);const p=await open(url,w,h);
    ok(await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth),'one screen, no scroll');
    for(const n of['walkin','walkout','leave','arrive']){
      await p.evaluate(n=>{COVERALIVE.step(0);COVERALIVE.play(n);},n);await p.evaluate(()=>COVERALIVE.step(24000));const a=await lower(p);
      await p.evaluate(()=>dispatchEvent(new Event('resize')));await wait(200);const b=await lower(p);let d=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;ok(d===0,n+' leaves nothing behind',d+' pixels');}
    ok(!p.errs.length,'no script errors',p.errs[0]);await p.close();}
  // four minutes: which pieces come, how often, colours, how quickly any pixel changes
  for(const[w,h]of[[390,700],[360,600]]){const p=await open(S.url+'/index.html',w,h);
    const r=await p.evaluate(()=>{const c=document.getElementById('scene'),g=c.getContext('2d'),W=c.width,H=c.height,x0=Math.floor((W-192)/2),y0=H<344?0:Math.floor((H-344)/2),PALETTE=new Set();
      {const k=document.createElement('canvas');k.width=192;k.height=344;const q=k.getContext('2d');q.drawImage(COVERART,0,0);new Uint32Array(q.getImageData(0,0,192,344).data.buffer).forEach(v=>PALETTE.add(v));}
      const px=()=>new Uint32Array(g.getImageData(x0<0?0:x0,y0+84,Math.min(W,192),197).data.buffer).slice();COVERALIVE.step(0);let was=px(),foreign=0,worst=0,changed=0;const n=was.length,win=new Uint8Array(n),q=[];
      for(let t=0;t<240*12;t++){COVERALIVE.step(1000/12+.001);const is=px(),ch=[];for(let i=0;i<n;i++)if(is[i]!==was[i]){ch.push(i);if(!PALETTE.has(is[i]))foreign++;}
        changed+=ch.length;q.push(ch);
        // lights only: the sign and the lake (rows 84 to 191), a one second window
        for(const i of ch)if(i<108*192&&++win[i]>worst)worst=win[i];if(q.length>12)for(const i of q.shift())if(i<108*192)win[i]--;was=is;}
      return{foreign,worst,mean:Math.round(changed/2880)};});
    ok(r.foreign===0,`${w}x${h}, four minutes: only the picture's colours`,r.foreign);ok(r.worst<=3,'no spot on the sign or lake changes more than three times in a second',r.worst);console.log('       on average '+r.mean+' pixels change at each step');await p.close();}
  // where Play covers the lot, the car never moves: its corner of the lot stays as it was
  {const p=await open(S.url+'/index.html',360,600);const moved=await p.evaluate(()=>{const g=document.getElementById('scene').getContext('2d'),f=()=>g.getImageData(4,246,44,20).data.join();COVERALIVE.step(0);const a=f();for(let i=0;i<300;i++){COVERALIVE.step(1000);if(f()!==a)return i;}return-1;});ok(moved===-1,'360x600: no car behind Play in five minutes',moved);await p.close();}
  const shot=p=>p.evaluate(()=>document.getElementById('scene').toDataURL());
  {const p=await open(S.url+'/index.html',390,700,{reduced:true});const a=await shot(p);await wait(2500);ok(a===await shot(p),'reduced motion: still');
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);await wait(1500);ok(a!==await shot(p),'and moving once it is switched off');await p.close();}
  {const p=await open(S.url+'/index.html?card',1200,632);const a=await shot(p);await wait(2000);ok(a===await shot(p),'?card: still');await p.close();}
  {const p=await open(S.url+'/index.html',390,700);const a=await shot(p);await wait(1500);ok(a!==await shot(p),'the live clock runs by itself');
    await p.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>window.HID,configurable:true});window.HID=true;document.dispatchEvent(new Event('visibilitychange'));});await wait(200);const b=await shot(p);await wait(1500);ok(b===await shot(p),'hidden tab: stopped');
    await p.evaluate(()=>{window.HID=false;document.dispatchEvent(new Event('visibilitychange'));});await wait(1500);ok(b!==await shot(p),'and on again when shown');
    const m0=await p.metrics();await wait(5000);const m1=await p.metrics();ok((m1.ScriptDuration-m0.ScriptDuration)/5<.1,'script time per second of cover',((m1.ScriptDuration-m0.ScriptDuration)/5*1000).toFixed(1)+' ms');await p.close();}
  {const p=await open(S.url+'/index.html',390,700,{pre:()=>{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');let n=0;Object.defineProperty(HTMLImageElement.prototype,'src',{set(v){d.set.call(this,++n===1&&window.NOPIC?'data:image/png;base64,AAAA':window.NOSHEET&&v.length<12000?'data:image/png;base64,AAAA':v);},get(){return d.get.call(this);}});window.NOSHEET=true;}});
    ok(!p.errs.length&&await p.evaluate(()=>COVERALIVE.play('walkin')===false&&document.getElementById('scene').width>0),'without the sheet: the old cover, no errors',p.errs[0]);await p.close();}
  S.close();if(F)F.close();await browser.close();console.log(bad?bad+' FAILED':'all pass');process.exit(bad?1:0);
})();
