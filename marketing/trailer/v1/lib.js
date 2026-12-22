// Trailer v1 (18 December): the director harness. Frame-exact capture of the game in headless Chrome, driven from outside the game file
// (labs/grown-pins/index.html is not edited; everything goes in through puppeteer).
// - The game is loaded from a frozen snapshot of the repo (SNAP, made with `git archive HEAD`), so the footage doesn't change while the
//   game file is being worked on elsewhere.
// - A virtual clock is installed before the game's own script runs: performance.now, Date.now, requestAnimationFrame, setTimeout and
//   setInterval all run on it, and Web Animations / CSS transitions are paused and set to it each frame. step() advances it by one frame
//   (1/60 s) and runs whatever was due, so every captured frame is exactly 1/60 s of game time apart, however slow the machine.
// - The game's SND object is wrapped: every sound event is logged with its virtual time (and a roll's or claw motor's stop time), so the
//   game's own effects can be rendered offline and laid at those times. SND.now() reads the virtual clock, so queued {at} times are virtual too.
// - The page is told it is not automated (navigator.webdriver false): the game otherwise skips its end-of-game tally (BOTPAGE).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const SNAP=process.env.SNAP||'/tmp/tl-snap';
const RAW=process.env.RAW||'/tmp/trailer-v1';
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const FPS=60,FR=1000/FPS;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
async function browser(){return puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--disable-background-timer-throttling','--disable-renderer-backgrounding']});}

// installed before any page script: the virtual clock
function clockScript(){
  Object.defineProperty(navigator,'webdriver',{get:()=>false});
  let now=0;const D0=Date.UTC(2026,11,18,12,0,0);
  performance.now=()=>now;Date.now=()=>D0+Math.floor(now);
  let tid=1;const timers=new Map();
  const add=(fn,ms,a,iv)=>{const i=tid++;timers.set(i,{fn,at:now+Math.max(iv?1:0,+ms||0),a,iv:iv?Math.max(1,+ms||0):0,seq:i});return i;};
  window.setTimeout=(fn,ms,...a)=>add(fn,ms,a,false);window.setInterval=(fn,ms,...a)=>add(fn,ms,a,true);
  window.clearTimeout=window.clearInterval=i=>{timers.delete(i);};
  let rafs=[],rid=1;window.requestAnimationFrame=fn=>{const i=rid++;rafs.push({i,fn});return i;};window.cancelAnimationFrame=i=>{rafs=rafs.filter(r=>r.i!==i);};
  const run=f=>{try{typeof f.fn==='function'?f.fn(...(f.a||[])):(0,eval)(String(f.fn));}catch(e){console.error('vt',e&&e.stack||e);}};
  window.__vt={get now(){return now;},
    step(ms){const target=now+ms;
      for(let guard=0;guard<10000;guard++){let nx=null;for(const t of timers.values())if(t.at<=target&&(!nx||t.at<nx.at||t.at===nx.at&&t.seq<nx.seq))nx=t;if(!nx)break;
        now=Math.max(now,nx.at);for(const [i,t] of timers)if(t===nx){if(t.iv)t.at+=t.iv;else timers.delete(i);break;}run(nx);}
      now=target;const q=rafs;rafs=[];for(const r of q){try{r.fn(now);}catch(e){console.error('raf',e&&e.stack||e);}}
      try{for(const a of document.getAnimations()){if(a.__v==null){a.__v=now-(a.currentTime||0);a.pause();}a.currentTime=Math.max(0,now-a.__v);}}catch(e){}}};
}
// after the game has loaded: the sound log
function soundHook(){window.__snd=[];const S=SND,vt=()=>performance.now()/1000;S.now=()=>vt()+.012;
  const clone=x=>{try{return JSON.parse(JSON.stringify(x));}catch(e){return null;}};
  for(const k of Object.keys(S.variants).concat(['newBall'])){const f=S[k];if(typeof f!=='function')continue;
    S[k]=function(){const rec={k,args:clone([...arguments]),t:vt()};__snd.push(rec);const r=f.apply(this,arguments);
      if(r&&typeof r.stop==='function')return {dur:r.dur,stop(at){rec.stop=at!=null?at:vt()+.012;r.stop(at);}};return r;};}}

const VP={width:360,height:640,deviceScaleFactor:3,isMobile:true,hasTouch:true};
const GAME='labs/grown-pins/index.html',Q='guide=off&tips=off&diff=1&len=6&progress=off&new=1';
async function openPage(b,page,qs,vp){const p=await b.newPage();await p.setViewport(vp||VP);await p.evaluateOnNewDocument(clockScript);
  const css=fontCss();await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
  p.errors=[];p.on('pageerror',e=>{p.errors.push(e.message);console.log('pageerror',e.message);});
  p.on('console',m=>{if(m.type()==='error'&&/^(vt|raf)/.test(m.text()))console.log('page:',m.text().slice(0,300));});
  await p.goto('file://'+path.join(SNAP,page)+(qs?'?'+qs:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
  await steps(p,40);return p;}
// the game, as round 2 opened it: when a shot jumps straight to a later game, that game's level becomes the alley the lane opened with,
// so the name the game gives it (boss card, alleyOf) belongs to the backdrop on screen
async function open(b,qs,vp){const p=await openPage(b,GAME,Q+(qs?'&'+qs:''),vp);
  await p.evaluate(soundHook);
  await p.evaluate(()=>{const q=new URLSearchParams(location.search),st=(q.get('stage')||'').split(',')[0],lk=(q.get('looks')||'').split(',')[0];if(!st)return;const sg=startGame;
    startGame=function(){const L=Math.min(LVS.length-1,Math.floor(run.game/3));lookOf(THEME[st]);LVS[L]=STAGES.indexOf(st);if(lk&&LOOKS[st]&&LOOKS[st].includes(lk))run.looks[L]=lk;return sg.apply(this,arguments);};});
  return p;}
const steps=(p,n)=>p.evaluate(n=>{for(let i=0;i<n;i++)__vt.step(1000/60);},n);
const vnow=p=>p.evaluate(()=>__vt.now);

// the score state of the game in play: frames before this one, as balls' net scores (what the game itself adds up)
async function frames(p,balls,marks){await p.evaluate(([balls,marks])=>{balls.forEach((v,i)=>{g.frames[i].balls=[v];g.frames[i].marks=[(marks&&marks[i])||String(Math.min(9,Math.max(1,Math.round(v/12))))];});
  g.frame=balls.length;goalBar(total());board();},[balls,marks||null]);await steps(p,2);}
async function bossGame(p,L,k){await p.evaluate(([L,k])=>{run.bosses[L]=k;run.game=L*3+2;startGame();$('intro').hidden=true;g.toast=null;g.toastT=0;goalBar(total());board();},[L,k]);await steps(p,18);}
async function board(p,pins){await p.evaluate(pins=>{g.pins=pins.map(([c,k,v,t])=>mkPin(c,k,v,t?newItem(t):null,false));g.mode='aim';g.last=null;g.trail=[];g.toast=null;g.toastT=0;},pins);await steps(p,9);}
async function pickAim(p,sx,keep,score){return p.evaluate((sx,keep,score)=>{const f=new Function('r','return '+keep),sc=new Function('r','return '+(score||'r.v*100+r.n'));let best=null;
  for(let ex=40;ex<=320;ex+=3)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),up=cp.filter(q=>!q.down),r={ex,bend,n:down.length,v:down.reduce((a,q)=>a+q.v,0),left:up.length,gut:!!cs.ball.gutter,downK:down.map(q=>q.k),downV:down.map(q=>q.v),
      downT:down.map(q=>q.item?q.item.t:'plain'),leftT:up.map(q=>q.item?q.item.t:'plain'),downTag:down.some(q=>q.tag||q.item&&q.item.tag),leftK:up.map(q=>q.k),leftV:up.map(q=>q.v)};
    if(f(r)&&(!best||sc(r)>sc(best)))best=r;}return best;},sx,keep||'true',score||null);}

// one captured frame: the lane canvas exactly as drawn (180x300 PNG) and the game's score readout (#goal, an element screenshot; taken again
// only when its markup or its animations changed, else the last one is reused)
async function grab(p,file,o){o=o||{};const r=await p.evaluate(hide=>{
    if(hide){g.toast=null;g.toastT=0;const t=document.getElementById('toast');if(t)t.style.opacity=0;}
    const el=document.getElementById('goal');const sig=el.outerHTML+'|'+el.getAnimations({subtree:true}).map(a=>Math.round(a.currentTime)).join(',')+'|'+getComputedStyle(el).cssText;
    return{d:document.getElementById('lane').toDataURL('image/png'),sig,m:g.mode,tot:(document.getElementById('tot')||{}).textContent,live:g.live||0,t:__vt.now};},o.hide!==false);
  fs.writeFileSync(file+'.png',Buffer.from(r.d.split(',')[1],'base64'));
  if(!o.noGoal){if(p._gsig!==r.sig||!p._gfile){const el=await p.$('#goal');await el.screenshot({path:file+'-goal.png'});p._gsig=r.sig;p._gfile=file+'-goal.png';}
    else fs.linkSync(p._gfile,file+'-goal.png');}
  return{m:r.m,tot:r.tot,live:r.live,t:r.t};}
// throw with the needle dead centre, then capture every frame (1/60 s) until the board has been back at aim for `tail` frames
async function throwShot(p,dir,tag,sx,ex,bend,o){o=o||{};const d=path.join(dir,tag);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
  const pre=o.pre||30;const out=[];
  for(let i=0;i<pre;i++){const st=await grab(p,path.join(d,'f'+String(out.length).padStart(4,'0')),o);out.push(st);await steps(p,1);}
  const snd0=await p.evaluate(()=>__snd.length);
  await p.evaluate(([sx,ex,bend])=>{g.sx=sx;g.ex=ex;g.bend=bend||0;g.bx=(sx+ex)/2+g.bend/2;fixBend();if(!g.ready)throwBall();g.phase=.25;throwBall();},[sx,ex,bend]);
  const t0=await vnow(p);let settled=0;
  for(let i=0;i<(o.n||600);i++){await steps(p,1);const st=await grab(p,path.join(d,'f'+String(out.length).padStart(4,'0')),o);out.push(st);
    if(o.stop&&await p.evaluate(o.stop))break;
    if(i>30&&st.m==='aim'&&!o.keepGoing){if(++settled>(o.tail==null?45:o.tail))break;}else settled=0;}
  const snd=await p.evaluate(n=>__snd.slice(n),snd0);
  const meta={tag,throwAt:t0,frames:out,snd,fps:FPS};fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify(meta));
  console.log(tag,out.length,'frames, modes',out.filter((x,i)=>!i||x.m!==out[i-1].m).map(x=>out.indexOf(x)+':'+x.m+':'+x.tot).join(' '),'| sounds',snd.length);
  return meta;}
// capture a run of frames with no throw (a screen moving on its own), each a full-page clip screenshot
async function clipFrames(p,dir,tag,n,clip,o){o=o||{};const d=path.join(dir,tag);fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});const out=[];const s0=await p.evaluate(()=>__snd.length);
  for(let i=0;i<n;i++){if(o.before)await p.evaluate(o.before,i);const f=path.join(d,'f'+String(i).padStart(4,'0')+'.png');await p.screenshot({path:f,clip,type:'png'});out.push({t:await vnow(p),m:o.mode?await p.evaluate(o.mode):''});await steps(p,1);}
  const snd=await p.evaluate(n=>__snd.slice(n),s0);fs.writeFileSync(path.join(d,'meta.json'),JSON.stringify({tag,frames:out,snd,fps:FPS}));return out;}
module.exports={soundHook,browser,openPage,open,steps,vnow,frames,bossGame,board,pickAim,grab,throwShot,clipFrames,wait,SNAP,RAW,FPS,VP,fontCss,FONTS};
