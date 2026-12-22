// Trailer round 6 (21 December): a real run, filmed. Josh on round 5: "The trailer includes a whole bunch of things that would never show up in the real game and feel very false to me."
// So nothing here sets a score, a board, a pin's worth or a rack, and nothing is drawn over the picture. The game is started new, an autopilot aims by dragging, stops
// the real needle, buys with real taps in the real shop, and every picture is the whole phone screen exactly as a player sees it.
// The run is repeatable (seeded random, virtual clock), so a first pass without pictures finds the moments and a second pass films them.
// usage: SNAP=/tmp/snap4 node play.js SEED [maxGames]            prints each ball
//        SNAP=/tmp/snap4 FILM=g3f2-g3f6,shop3,win3 OUT=/tmp/r6 node play.js SEED [maxGames]     films those (30 pictures a second)
process.env.SNAP=process.env.SNAP||'/tmp/snap4';
const fs=require('fs'),path=require('path'),L=require('../v1/lib.js');
const seed=+process.argv[2]||1,MAXG=+process.argv[3]||18,OUT=process.env.OUT||'/tmp/r6',FILM=(process.env.FILM||'').split(',').filter(Boolean);
const VP={width:360,height:640,deviceScaleFactor:+process.env.DSF||2,isMobile:true,hasTouch:true};
const LIKE=(process.env.LIKE||'bomb,quick,crown,king,tall,glass,echo,mirror,lantern,sleeper,huddle,target,duckpin,twin,pennant,veteran').split(',');
(async()=>{const b=await L.browser();const p0=L.openPage;
  const p=await b.newPage();await p.close();
  const page=await (async()=>{const np=b.newPage.bind(b);b.newPage=async()=>{const q=await np();await q.evaluateOnNewDocument(s=>{let a=0x2f6b1d+s*7919;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};},seed);return q;};
    return p0(b,'labs/first-run-guide/index.html','mute=1&fr=off&guide=off&tips=off&progress=off&new=1',VP);})();
  const P=require('../../../tools/grown-planner.js')(10);await page.evaluate(s=>{(0,eval)(s);},P);await page.evaluate(s=>{R0=1000+s;},seed);
  await page.evaluate(()=>{window.__fxl=[];const f=fxAdd;fxAdd=function(k,o){__fxl.push(k);return f.apply(this,arguments);};});   // which effects each ball sets off (read only)
  await page.evaluate(L.soundHook);let film=null,n=0,meta=[];const want=k=>{const on=FILM.some(r=>{if(r===k)return true;const m=/^g(\d+)f(\d+)-g(\d+)f(\d+)$/.exec(r),q=/^g(\d+)f(\d+)$/.exec(k);if(!m||!q)return false;const v=+q[1]*100+ +q[2];return v>=+m[1]*100+ +m[2]&&v<=+m[3]*100+ +m[4];});
    film=on?k:null;if(on){fs.rmSync(path.join(OUT,k),{recursive:true,force:true});fs.mkdirSync(path.join(OUT,k),{recursive:true});n=0;meta=[];}};
  let half=0;const st=async k=>{for(let i=0;i<k;i++){await L.steps(page,1);if(film&&(half^=1)){await page.screenshot({path:path.join(OUT,film,'f'+String(n).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93});meta.push(await page.evaluate(()=>[g.mode,total(),performance.now()/1000]));n++;}}if(film){fs.writeFileSync(path.join(OUT,film,'meta.json'),JSON.stringify(meta));fs.writeFileSync(path.join(OUT,film,'snd.json'),JSON.stringify(await page.evaluate(t=>__snd.filter(e=>e.t>=t),meta.length?meta[0][2]-.05:0)));}};
  const fast=async k=>film?st(k):L.steps(page,k);
  const vis=()=>page.evaluate(()=>{const v=['lenSheet','newSheet','win','claw','shop','over','champ','intro'].filter(i=>{const e=document.getElementById(i);return e&&!e.hidden&&e.offsetParent!==null||e&&!e.hidden&&getComputedStyle(e).position==='fixed'&&getComputedStyle(e).display!=='none';});return v;});
  const at=(s)=>page.evaluate(s=>{const e=typeof s==='string'?document.querySelector(s):null;if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height*.55]:null;},s);
  const tap=async s=>{const q=Array.isArray(s)?s:await at(s);if(!q)return false;await page.touchscreen.tap(...q);return true;};
  const T0=Date.now();let idle=0,last='';
  for(let guard=0;guard<900;guard++){const v=await vis(),s=await page.evaluate(()=>({m:g&&g.mode,gm:run?run.game:-1,f:g?g.frame:0,t:g?total():0,tg:run?run.target:0,c:run?run.cash:0,sim:!!(g&&g.sim)}));
    const sig=v+JSON.stringify(s);idle=sig===last?idle+1:0;last=sig;if(idle>40){console.log('stuck',sig);await page.screenshot({path:OUT+'-stuck.png'});break;}
    if(s.gm>=MAXG)break;
    if(v.includes('lenSheet')){await page.evaluate(()=>document.getElementById('lenGo').click());await fast(30);continue;}
    if(v.includes('champ')||v.includes('over')){want(v.includes('champ')?'champ':'over');await fast(200);console.log(v.join(),JSON.stringify(s));break;}
    if(v.includes('win')){want('win'+(s.gm+1));await fast(110);film=null;console.log('  won game',s.gm+1,s.t,'/',s.tg);await tap('#winNext')||await page.evaluate(()=>document.getElementById('winNext').click());await fast(40);continue;}
    if(v.includes('claw')){await page.evaluate(()=>clawDone());await fast(40);continue;}
    if(v.includes('shop')){want('shop'+s.gm);await fast(30);const got=[];
      for(let k=0;k<6;k++){const pick=await page.evaluate(LIKE=>{const o=(run.pinOffers||[]).map((o,i)=>({i,t:o.t,c:o.cost,b:o.bought,r:LIKE.indexOf(o.t)})).filter(o=>!o.b&&o.c<=run.cash&&o.r>=0).sort((a,b)=>a.r-b.r);
          for(const x of o){let j=run.rack.findIndex(it=>it.t===x.t&&LVL(it)<3);if(j<0){const free=[4,1,2,7,8,0,3,5,6,9].filter(i=>run.rack[i].t==='plain');j=free.length?free[0]:-1;}if(j>=0)return{...x,j};}return null;},LIKE);
        if(!pick)break;const cash=await page.evaluate(()=>run.cash);
        if(!await tap(`#shop .pc[data-k="pin"][data-i="${pick.i}"]`)){break;}await fast(36);await tap(`#shop .pc[data-k="rack"][data-i="${pick.j}"]`);await fast(14);
        const go=await page.evaluate(()=>{const e=[...document.querySelectorAll('#shop button,#shop [role=button],#shop div,#shop span')].filter(e=>/^(Place|Level up|Buy)/.test(e.textContent.trim())&&e.offsetParent&&e.children.length<3).pop();if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];});
        if(go&&(await page.evaluate(()=>run.cash))===cash){await tap(go);}await fast(44);if((await page.evaluate(()=>run.cash))===cash){got.push(pick.t+'?');break;}got.push(pick.t+'@'+pick.j);}
      console.log('  shop before game',s.gm+1,'$'+s.c,got.join(' '));await fast(16);film=null;await page.evaluate(()=>{run.bought=true;skipAsk=true;document.getElementById('shopNext').click();});await fast(50);continue;}
    if(v.includes('intro')){want('intro'+(s.gm+1));await fast(80);film=null;await page.evaluate(()=>{const e=document.getElementById('intro');const b=e.querySelector('button');b?b.click():e.click();});await fast(30);if((await vis()).includes('intro'))await page.evaluate(()=>{document.getElementById('intro').hidden=true;});continue;}
    if(s.m==='aim'){const key='g'+(s.gm+1)+'f'+(s.f+1);want(key);await page.evaluate(()=>{__fxl.length=0;});const pre=await page.evaluate(()=>g.pins.filter(q=>!q.down).map(q=>(q.item&&q.item.t!=='plain'?q.item.t+':':'')+q.v).join(' '));
      const l=await page.evaluate(()=>{const c=pickLine();return c.L;});
      const a=await page.evaluate(()=>[g.sx,g.ex,g.bend||0]);for(let i=1;i<=22;i++){await page.evaluate((a,l,k)=>{const e=k*k*(3-2*k);g.sx=a[0]+(l[0]-a[0])*e;g.ex=a[1]+(l[1]-a[1])*e;g.bend=a[2]+(l[2]-a[2])*e;g.bx=(g.sx+g.ex)/2+g.bend/2;fixBend();},a,l,i/22);await fast(1);}
      await fast(8);await page.evaluate(()=>{if(!g.ready)throwBall();});await fast(20);
      for(let i=0;i<200;i++){const ph=await page.evaluate(()=>g.phase);if(Math.abs(((ph%1)+1)%1-.25)<.03||Math.abs(((ph%1)+1)%1-.75)<.03)break;await fast(1);}
      await page.evaluate(()=>throwBall());let k=0;for(;k<70;k++){await fast(8);const m=await page.evaluate(()=>[g.mode,!!g.sim]);const w=await vis();if(w.includes('win')||w.includes('over')||w.includes('champ')||m[0]==='aim'&&k>8)break;}
      const e=await page.evaluate(()=>[total(),run.game]);console.log(key,s.t,'->',e[0],'/',s.tg,(e[0]-s.t>=50?'  ***':''),' ['+pre+']',' {'+(await page.evaluate(()=>{const c={};for(const k of __fxl)if(!['tick','blink','crowd','lineflash','shatter','dust'].includes(k))c[k]=(c[k]||0)+1;return Object.entries(c).map(([k,n])=>k+(n>1?n:'')).join(' ');}))+'}');await fast(film?20:2);film=null;continue;}
    await fast(10);}
  console.log('seed',seed,'errors',page.errors&&page.errors.length,Math.round((Date.now()-T0)/1000)+' s');await b.close();})();
