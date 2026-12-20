// First-run picks (19 December 2026): the "now" stills as a brand-new player on a real phone meets them, from the friends build (play/game/).
// A driven browser reports navigator.webdriver, and the game then turns its tips and the guide off (tipsLoad); this script reports false, as a phone
// does, so a fresh profile gets what a friend gets: the New run sheet, then the guided first game. The guide's drag steps are done with real pointer
// drags on the ring, diamond and ball; READY and THROW are tapped with the needle set into the green. Stops at the first shop.
// usage: node labs/first-run-picks/capture-now.js     writes shots/now-newrun, now-lane, now-win, now-shop
const path=require('path'),fs=require('fs');
const L=require('../../../marketing/trailer/round-1/lib.js');
const A={async pickAim(p){return p.evaluate(()=>{let best=null;
  for(let ex=40;ex<=320;ex+=4)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(g.sx,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
    const down=cp.filter(q=>q.down),r={ex,bend,v:down.reduce((a,q)=>a+q.v,0),gut:!!cs.ball.gutter};if(!r.gut&&(!best||r.v>best.v))best=r;}return best;});}};
const OUT=path.join(__dirname,'shots'),ROOT=path.resolve(__dirname,'../../..');
(async()=>{const b=await L.browser();
 const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2,hasTouch:false});
 await p.evaluateOnNewDocument(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});});
 const FD=path.join(ROOT,'marketing/picks/fonts')+'/',f64=f=>fs.readFileSync(FD+f).toString('base64');
 const css=`@font-face{font-family:'Fugaz One';src:url(data:font/woff2;base64,${f64('fugaz-one-latin-400-normal.woff2')})}@font-face{font-family:'Jost';font-weight:400;src:url(data:font/woff2;base64,${f64('jost-latin-400-normal.woff2')})}`+[500,600,700].map(w=>`@font-face{font-family:'Jost';font-weight:${w};src:url(data:font/woff2;base64,${f64('jost-latin-600-normal.woff2')})}`).join('');
 await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
 p.on('pageerror',e=>console.log('pageerror',e.message));
 await p.goto('file://'+path.join(ROOT,'play/game/index.html'));await p.evaluate(()=>document.fonts.ready);await L.wait(2500);
 await p.screenshot({path:OUT+'/now-newrun.jpg',type:'jpeg',quality:84});
 await p.evaluate(()=>{const s=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Start'&&x.offsetWidth);s.click();});await L.wait(2500);
 await p.screenshot({path:OUT+'/now-lane.jpg',type:'jpeg',quality:84});
 const scr=(x,y)=>p.evaluate((x,y)=>{const r=$('lane').getBoundingClientRect(),q=CAM.lane.proj(x,y);return[r.left+(q.X+.5)*r.width/180,r.top+(q.Y+.5)*r.height/300];},x,y);
 async function drag(from,to){await p.mouse.move(from[0],from[1]);await p.mouse.down();for(let i=1;i<=8;i++){await p.mouse.move(from[0]+(to[0]-from[0])*i/8,from[1]+(to[1]-from[1])*i/8);await L.wait(30);}await p.mouse.up();await L.wait(500);}
 let last='',shotWin=false,n=0;
 for(let i=0;i<(+process.env.MAXI||220);i++){
   const st=await p.evaluate(()=>{const c=$('coach');const cap=c&&!c.hidden?c.querySelector('.ccap'):null;const nb=cap&&cap.querySelector('.cnext');
     return{mode:g.mode,frame:g.frame,tot:total(),coach:cap?cap.querySelector('p').innerText:'',next:!!(nb&&nb.offsetWidth),win:!$('win').hidden,shop:!$('shop').hidden,over:!$('over').hidden,ready:g.ready};});
   const key=JSON.stringify(st);if(key!==last){console.log(i,key);last=key;}
   if(st.shop){await L.wait(2500);await p.screenshot({path:OUT+'/now-shop.jpg',type:'jpeg',quality:84});break;}
   if(st.over){console.log('lost');break;}
   if(st.win){if(!shotWin){await L.wait(2600);await p.screenshot({path:OUT+'/now-win.jpg',type:'jpeg',quality:84});shotWin=true;}
     if(st.next){await p.evaluate(()=>$('coach').querySelector('.cnext').click());await L.wait(900);}
     else{await p.evaluate(()=>$('winNext').click());await L.wait(2500);}continue;}
   if(st.next){await p.evaluate(()=>$('coach').querySelector('.cnext').click());await L.wait(700);continue;}
   if(st.mode!=='aim'){await L.wait(500);continue;}
   const t=st.coach;
   if(/^Drag the ring/.test(t)){const a=await A.pickAim(p);const ex=await p.evaluate(()=>g.ex);await drag(await scr(ex,230),await scr(a.ex,230));continue;}
   if(/diamond/.test(t)){const d=await p.evaluate(()=>[g.bx,(G.SY+G.EY)/2,g.bend]);const f=await scr(d[0],d[1]);await drag(f,[f[0]+30,f[1]]);continue;}
   if(/Drag the ball/.test(t)){const s=await p.evaluate(()=>g.sx);await drag(await scr(s,520),await scr(s+12,520));continue;}
   if(/READY/.test(t)&&!st.ready){await p.click('#throw');await L.wait(500);continue;}
   if(/THROW/.test(t)||st.ready){await p.evaluate(()=>{g.phase=.25;});await p.click('#throw');await L.wait(400);
     for(let k=0;k<60;k++){await L.wait(150);const m=await p.evaluate(()=>g.mode);if(m==='aim')break;}await L.wait(600);continue;}
   // no guide step waiting: aim by dragging the ring, then READY and THROW
   const a=await A.pickAim(p);const ex=await p.evaluate(()=>g.ex);if(Math.abs(a.ex-ex)>2)await drag(await scr(ex,230),await scr(a.ex,230));
   await p.click('#throw');await L.wait(300);await p.evaluate(()=>{g.phase=.25;});await p.click('#throw');
   for(let k=0;k<60;k++){await L.wait(150);const m=await p.evaluate(()=>g.mode+'|'+!$('win').hidden);if(m.startsWith('aim')||m.endsWith('true'))break;}await L.wait(700);
 }
 await b.close();})();
