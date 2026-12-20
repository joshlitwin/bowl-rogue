// Runs the RESEARCH.md section 3 feel checklist (as far as headless Chrome allows) against the Up the Lane lab.
// usage: node labs/shop-feel-up-the-lane/test/check.js   (writes nothing; prints one line per check and size)
const L=require('./lib');
const R=[];const rep=(n,ok,msg)=>{R.push({n,ok,msg});console.log(`${ok?'PASS':'FAIL'} #${n} ${msg}`);};
const PG=()=>`(()=>{window.__H=()=>{const h=__sf.held();if(!h)return null;const r=h.getBoundingClientRect(),o=__sf.hot(),cs=getComputedStyle(h);
  return {l:r.left,t:r.top,w:r.width,h:r.height,hx:r.left+o.hotX,hy:r.top+o.hotY,td:cs.transitionDuration,an:h.getAnimations().length,tf:cs.transform,op:cs.opacity,nw:h.naturalWidth,nh:h.naturalHeight};};
  window.__T=()=>{const t=__sf.target();if(!t)return null;const el=t.el,r=el.getBoundingClientRect();return {kind:t.kind,i:t.i,label:t.label,text:el.textContent,vis:!el.hidden&&getComputedStyle(el).display!=='none',lr:{l:r.left,t:r.top,r:r.right,b:r.bottom},ring:t.ring,bad:t.bad,font:getComputedStyle(el).fontFamily};};
  window.__rec=[];window.__recOn=false;window.__startRec=()=>{__rec=[];__recOn=true;const f=()=>{const h=__sf.held();if(h){const r=h.getBoundingClientRect();__rec.push([performance.now(),r.left,r.top]);}if(__recOn)requestAnimationFrame(f);};requestAnimationFrame(f);};
  window.__sprites=()=>[...document.querySelectorAll('#stage img, #stage canvas')].filter(e=>{const cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&!e.hidden&&e.getBoundingClientRect().width>0&&!e.closest('[hidden]');}).map(e=>{const r=e.getBoundingClientRect();
    const nw=e.tagName==='IMG'?e.naturalWidth:e.width,nh=e.tagName==='IMG'?e.naturalHeight:e.height;let a=e,bad=null;while(a&&a!==document.body){const t=getComputedStyle(a).transform;if(t&&t!=='none'){const m=t.match(/matrix\\(([^)]+)\\)/);if(m){const v=m[1].split(',').map(Number);if(Math.abs(v[0]-1)>1e-6||Math.abs(v[3]-1)>1e-6||Math.abs(v[1])>1e-6||Math.abs(v[2])>1e-6)bad=t;}else bad=t;}a=a.parentElement;}
    return {id:e.id||e.className||e.tagName,l:r.left,t:r.top,w:r.width,h:r.height,sx:r.width/nw,sy:r.height/nh,nw,nh,filter:getComputedStyle(e).filter,bad};});})()`;
async function setup(br,w,h,q){const p=await L.open(br,w,h,q);await p.evaluate(PG());return p;}
const near=(a,b,e)=>Math.abs(a-b)<=e;
const pinTouch=e=>[e.rx,e.ry-40],ctrTouch=e=>[e.rx,e.ry];
async function main(){const br=await L.launch();
 for(const [W,H] of [[390,700],[360,600]]){const tag=`${W}x${H}`;console.log('--- '+tag);
  let p=await setup(br,W,H);let I=await L.info(p);const lift=I.lift;
  // 3, 4, 6, 7, 17 at rest
  const atRest=async(when)=>{const sp=await p.evaluate(()=>__sprites());const dpr=3;
    const sc=sp.filter(s=>!(near(s.sx,s.sy,.001)&&(near(s.sx,2,.001)||near(s.sx,3,.001))));
    const px=sp.filter(s=>!near(s.l*dpr,Math.round(s.l*dpr),.01)||!near(s.t*dpr,Math.round(s.t*dpr),.01));
    const tf=sp.filter(s=>s.bad&&!/^matrix\(1, 0, 0, 1,/.test(s.bad));const fl=sp.filter(s=>s.filter!=='none');
    return {n:sp.length,sc,px,tf,fl,sp};};
  let r0=await atRest('start');
  rep(3,!r0.sc.length,`${tag} scales at rest: ${r0.n} sprites, ${r0.sc.length} off {2,3}${r0.sc.length?' '+JSON.stringify(r0.sc.slice(0,3)):''}`);
  rep(4,!r0.px.length,`${tag} whole px at rest (start): ${r0.px.length} off-grid${r0.px.length?' '+JSON.stringify(r0.px.slice(0,3).map(s=>[s.id,s.l,s.t])):''}`);
  rep(6,!r0.tf.length,`${tag} rotation/skew/scale on sprites+ancestors at rest: ${r0.tf.length}`);
  rep(7,!r0.fl.length,`${tag} filters on sprites: ${r0.fl.length}`);
  {const pins=r0.sp.filter(s=>s.nw===14&&s.nh===29),minPin=Math.min(...pins.map(s=>s.h)),others=r0.sp.filter(s=>[24,21,26].includes(s.nw)),minO=Math.min(...others.map(s=>Math.min(s.w,s.h)));
   const txt=await p.evaluate(()=>Math.min(...[...document.querySelectorAll('.tag,.plate,#roll small')].map(e=>parseFloat(getComputedStyle(e).fontSize))));
   const small=r0.sp.filter(s=>Math.min(s.w,s.h)<40&&s.id!=='handSh');
   rep(17,minPin>=87&&minO>=40&&txt>=13,`${tag} smallest pin ${minPin}px, smallest ring/ball/gear ${minO}px, smallest price/label ${txt}px, sprites under 40px: ${small.length}${small.length?' '+JSON.stringify(small.map(s=>[s.id,s.w,s.h])):''}`);}
  {const s=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,iw:innerWidth,ih:innerHeight,y:scrollY}));
   rep(16,s.sw<=s.iw&&s.sh<=s.ih&&s.y===0,`${tag} scroll before: ${s.sw}x${s.sh} in ${s.iw}x${s.ih}`);}

  // 1, 2, 5, 19, 8, 12, 18: shop Runner -> spot 2 (a Runner L2): Level up, 40-step diagonal
  {const e=I.ent['pin:0'],s=I.Z.spots[1];const [x0,y0]=pinTouch(e),x1=s.x,y1=s.y+lift;
   await p.evaluate(()=>{__m.ms=[];__m.lifted=[];__m.calls=0;});
   let tLift=null,maxErr=0,easing=[],mot=[],eight=null,scroll=[];
   await L.touch(p,'touchStart',x0,y0);
   for(let i=1;i<=40;i++){const x=x0+(x1-x0)*i/40,y=y0+(y1-y0)*i/40;await L.touch(p,'touchMove',x,y);
     const o=await p.evaluate(()=>({h:__H(),t:__T(),now:performance.now(),sc:[document.documentElement.scrollHeight,innerHeight,scrollY]}));
     if(o.sc[0]>o.sc[1]||o.sc[2])scroll.push(o.sc);
     if(!o.h)continue;if(tLift==null)tLift=o.now;
     if(o.h.td!=='0s'||o.h.an)easing.push([o.h.td,o.h.an]);
     if(!Number.isInteger(o.h.l)||!Number.isInteger(o.h.t))mot.push([o.h.l,o.h.t]);
     if(o.now-tLift>=48){const err=Math.max(Math.abs(o.h.hx-Math.round(x)),Math.abs(o.h.hy-Math.round(y-lift)));maxErr=Math.max(maxErr,err);}
     // 8: first move whose hotspot is within 54 of the target spot
     const hx=Math.round(x),hy=Math.round(y-lift),d=Math.hypot(hx-s.x,(hy-s.y)*1.5);
     const near=I.Z.spots.some(q=>Math.hypot(hx-q.x,(hy-q.y)*1.5)<=54);
     if(eight==null&&near&&o.now-tLift>=48){const ring=await p.evaluate(()=>{const c=document.getElementById('over'),q=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<q.length;i+=4){if((q[i]===0xd8&&q[i+1]===0x3a&&q[i+2]===0x2a)||(q[i]===0xff&&q[i+1]===0xd8&&q[i+2]===0x66))n++;}return n;});
       const it=await p.evaluate(i=>__sf.S.rack[i],o.t?o.t.i:0);const want=it.t==='runner'?'Level up · $6':it.t==='plain'&&!it.pw.length?'Place · $6':'Replace · $6';
       const nearest=I.Z.spots.map((q,j)=>[Math.hypot(hx-q.x,(hy-q.y)*1.5),j]).sort((a,b)=>a[0]-b[0])[0][1];
       eight={t:o.t,ring,want,nearest};}}
   const H1=await p.evaluate(()=>__H());const mm=await p.evaluate(()=>({ms:__m.ms,lifted:__m.lifted,calls:__m.calls}));
   rep(1,maxErr<=1,`${tag} follow: max hotspot error ${maxErr}px over 40 steps (from 48 ms after lift)`);
   rep(2,!easing.length,`${tag} no easing on held: ${easing.length} bad samples`);
   rep(5,!mot.length,`${tag} whole px during follow: ${mot.length} fractional samples`);
   rep(16,!scroll.length,`${tag} scroll during drag: ${scroll.length} bad samples`);
   const after=mm.ms.filter((v,i)=>mm.lifted[i]);
   console.log('   top handler ms',after.map(v=>+v.toFixed(2)).sort((a,b)=>b-a).slice(0,6).join(' '));rep(19,mm.calls===0&&Math.max(...after)<=2,`${tag} layout reads in pointermove: ${mm.calls}; max handler ${Math.max(...after).toFixed(2)}ms (after lift, ${after.length} moves), lift move ${Math.max(...mm.ms.filter((v,i)=>!mm.lifted[i])).toFixed(2)}ms`);
   rep(8,!!(eight&&eight.t&&eight.t.i===eight.nearest&&eight.t.vis&&eight.t.text===eight.want&&eight.ring>40),`${tag} preview in one frame: ${eight?JSON.stringify({want:eight.want,nearest:eight.nearest,kind:eight.t&&eight.t.kind,i:eight.t&&eight.t.i,text:eight.t&&eight.t.text,vis:eight.t&&eight.t.vis,goldPx:eight.ring}):'never'}`);
   await p.evaluate(()=>__startRec());const tEnd=await p.evaluate(()=>performance.now());await L.touch(p,'touchEnd');await L.sleep(300);
   const rec=await p.evaluate(()=>{__recOn=false;return {rec:__rec,T:__sf.t,S:__sf.S,img:(()=>{const im=document.querySelector('.pc[data-key="rack:1"] img');const r=im.getBoundingClientRect();return {nw:im.naturalWidth,nh:im.naturalHeight,w:r.width,h:r.height}})()};});
   const bad=rec.rec.filter(a=>!Number.isInteger(a[1])||!Number.isInteger(a[2]));
   rep(5,!bad.length,`${tag} whole px during settle: ${rec.rec.length} frames, ${bad.length} fractional`);
   rep(12,rec.T.kind==='settle'&&rec.T.end-rec.T.start<=120,`${tag} pin settle (Level up) ${Math.round(rec.T.end-rec.T.start)}ms (dur ${Math.round(rec.T.dur)})`);
   rep(18,H1&&H1.nw===14&&H1.nh===29&&H1.w/H1.nw===3&&rec.img.nw===14&&rec.img.nh===29&&rec.img.w/rec.img.nw===3,`${tag} held ${H1&&[H1.nw,H1.nh,H1.w/H1.nw]} rack after ${[rec.img.nw,rec.img.nh,rec.img.w/rec.img.nw]}`);
   rep(9,rec.S.rack[1].lv===3&&rec.S.cash===19,`${tag} level up committed: Runner L${rec.S.rack[1].lv}, cash ${rec.S.cash}`);
   const ra=await atRest('after level up');rep(4,!ra.px.length&&!ra.sc.length,`${tag} whole px + scales after Level up drop: ${ra.px.length} off-grid, ${ra.sc.length} off-scale`);
   // 15: undo
   const und=await p.evaluate(async()=>{await new Promise(r=>setTimeout(r,10000));const en=!document.getElementById('undo').disabled;document.getElementById('undo').click();return {en,S:JSON.stringify(__sf.S)};});
   const fresh0=await (async()=>{const q=await setup(br,W,H);const s=await q.evaluate(()=>JSON.stringify(__sf.S));await q.close();return s;})();
   rep(15,und.en&&und.S===fresh0,`${tag} Undo still on after 10 s: ${und.en}; restores state exactly: ${und.S===fresh0}`);}

  // 9 + 10 + 12 + 4 for each drop kind, each on a fresh page
  const scen=[
   {name:'pin onto a plain pin',from:'pin:1',to:(Z)=>Z.spots[0],want:'Place · $4',k:'pin'},
   {name:'pin onto another kind',from:'pin:1',to:(Z)=>Z.spots[3],want:'Replace · $4',k:'pin'},
   {name:'pin onto a copy',from:'pin:0',to:(Z)=>Z.spots[1],want:'Level up · $6',k:'pin'},
   {name:'power onto a pin',from:'pow:0',to:(Z)=>({x:Z.spots[5].x,y:Z.spots[5].y-48}),want:'Fit · $5',k:'pow',ctr:1},
   {name:'rack pin onto rack pin',from:'rack:0',to:(Z)=>Z.spots[1],want:'Swap',k:'rack'},
   {name:'ball onto empty slot',from:'ball:0',to:(Z)=>({x:Z.cx,y:Z.spots[5].y}),want:'Buy · $6',k:'ball',ctr:1},
   {name:'gear onto empty slot',from:'gear:0',to:(Z)=>({x:Z.cx-40,y:Z.spots[7].y}),want:'Buy · $5',k:'gear',ctr:1},
   {name:'ring from a card onto another pin',card:'rack:3',ring:'ring:3:0',to:(Z)=>({x:Z.spots[6].x,y:Z.spots[6].y-48}),want:'Move · $1',k:'ring',ctr:1},
   {name:'ring onto the Sell gutter',card:'rack:3',ring:'ring:3:0',to:(Z)=>({x:Z.W-14,y:Z.spots[6].y}),want:'Sell · +$3',k:'ring',ctr:1},
   {name:'ring onto the left Sell gutter, high up',card:'rack:3',ring:'ring:3:0',to:(Z)=>({x:14,y:Z.deckTop+40}),want:'Sell · +$3',k:'ring',ctr:1},
  ];
  for(const sc of scen){await p.close();p=await setup(br,W,H);I=await L.info(p);let e,x0,y0;
   if(sc.pre){await p.evaluate(sc.pre);await p.evaluate(()=>document.getElementById('roll').click());await p.evaluate(()=>document.getElementById('undo').click());}
   if(sc.card){const c=I.ent[sc.card];await L.touch(p,'touchStart',c.rx,c.ry-40);await L.touch(p,'touchEnd');await L.sleep(50);
     const r=await p.evaluate(k=>{const im=document.querySelector(`#card .pc[data-key="${k}"] img`).getBoundingClientRect();return [im.left+im.width/2,im.top+im.height/2];},sc.ring);[x0,y0]=r;}
   else{e=I.ent[sc.from];[x0,y0]=sc.ctr?ctrTouch(e):pinTouch(e);}
   const t=sc.to(I.Z),x1=t.x,y1=t.y+lift;let T=null,hold=[];
   await L.drag(p,x0,y0,x1,y1,24,null,true);await L.sleep(30);await L.raf(p);
   T=await p.evaluate(()=>__T());const tp=await p.evaluate(()=>__sf.target()&&__sf.target().kind);
   rep(9,T&&T.text===sc.want&&T.vis,`${tag} ${sc.name}: "${T&&T.text}" want "${sc.want}"`);
   if(T){const FB={l:x1-22,t:y1-18,r:x1+22,b:y1+18},ov=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;const of=ov(T.lr,FB),orr=T.kind!=='sell'&&ov(T.lr,T.ring);
     rep(10,!of&&!orr,`${tag} ${sc.name}: label ${JSON.stringify(T.lr)} overlaps finger ${of}, ring ${orr}`);}
   if(['pin onto another kind','ring onto the Sell gutter'].includes(sc.name)&&W===390)await p.screenshot({path:`/tmp/sf-up-the-lane/mid-${sc.k}-${sc.want.split(' ')[0].toLowerCase()}-${tag}.png`});
   const S0=await p.evaluate(()=>JSON.stringify(__sf.S));
   await p.evaluate(()=>__startRec());await L.touch(p,'touchEnd');await L.sleep(320);
   const o=await p.evaluate(()=>{__recOn=false;return {T:__sf.t,rec:__rec,S:JSON.stringify(__sf.S),undo:!document.getElementById('undo').disabled};});
   const lim=sc.k==='ball'||sc.k==='gear'?140:120;const fr=o.rec.filter(a=>!Number.isInteger(a[1])||!Number.isInteger(a[2]));
   rep(12,o.T.kind==='settle'&&o.T.end-o.T.start<=lim&&!fr.length,`${tag} ${sc.name}: settle ${Math.round(o.T.end-o.T.start)}ms (limit ${lim}), ${fr.length} fractional frames`);
   const ra=await atRest();rep(4,!ra.px.length&&!ra.sc.length&&!ra.tf.length,`${tag} after ${sc.name}: ${ra.px.length} off-grid, ${ra.sc.length} off-scale, ${ra.tf.length} transformed`);
   if(sc.name==='ring onto the Sell gutter'&&W===390)await p.screenshot({path:`/tmp/sf-up-the-lane/after-sell-${tag}.png`});
   await p.evaluate(()=>document.getElementById('undo').click());const back=await p.evaluate(()=>JSON.stringify(__sf.S));
   rep(15,o.S!==S0&&back===S0,`${tag} ${sc.name}: Undo restores state: ${back===S0}`);}

  // 11: hysteresis between back-row spots 7 and 8 (indices 6,7)
  {await p.close();p=await setup(br,W,H);I=await L.info(p);const e=I.ent['pin:1'],a=I.Z.spots[6],b=I.Z.spots[7],mx=(a.x+b.x)/2,y=a.y+lift;
   const [x0,y0]=pinTouch(e);await L.drag(p,x0,y0,mx-4,y,16,null,true);let seq=[];
   for(let k=0;k<12;k++){const x=mx+(k%2?-4:4);await L.touch(p,'touchMove',x,y);seq.push(await p.evaluate(()=>__sf.target()&&__sf.target().i));}
   let ch=0;for(let k=1;k<seq.length;k++)if(seq[k]!==seq[k-1])ch++;
   rep(11,ch<=1,`${tag} hysteresis: target sequence ${seq.join(',')} (${ch} changes)`);await L.touch(p,'touchEnd');await L.sleep(250);}
  // 13: return on no target, and with too little money
  for(const how of ['no target','too little money']){await p.close();p=await setup(br,W,H);I=await L.info(p);
   if(how==='too little money')await p.evaluate(()=>{__sf.S.cash=3;});
   const e=I.ent['pin:2'],[x0,y0]=pinTouch(e),rest=await p.evaluate(()=>{const im=document.querySelector('.pc[data-key="pin:2"] img').getBoundingClientRect();return [im.left,im.top];});
   const S0=await p.evaluate(()=>JSON.stringify(__sf.S)),log0=await p.evaluate(()=>__sf.log().filter(l=>/→ (spot|ball|gear|left|right)/.test(l)).length);
   const to=how==='no target'?[I.Z.cx,I.Z.appTop+100+lift]:[I.Z.spots[0].x,I.Z.spots[0].y+lift];
   await L.drag(p,x0,y0,to[0],to[1],20,null,true);const lab=await p.evaluate(()=>__T());
   await p.evaluate(()=>__startRec());await L.touch(p,'touchEnd');await L.sleep(320);
   const o=await p.evaluate(()=>{__recOn=false;return {T:__sf.t,last:__rec[__rec.length-1],S:JSON.stringify(__sf.S),cash:__sf.S.cash,log:__sf.log().filter(l=>/→ (spot|ball|gear|left|right)/.test(l)).length};});
   const err=o.last?Math.max(Math.abs(o.last[1]-rest[0]),Math.abs(o.last[2]-rest[1])):-1;
   rep(13,o.T.kind==='return'&&o.T.end-o.T.start<=220&&err===0&&o.S===S0&&o.log===log0,`${tag} return (${how}${lab?', label "'+lab.text+'"':''}): ${Math.round(o.T.end-o.T.start)}ms, end error ${err}px, state same ${o.S===S0}, purchases ${log0}→${o.log}`);}
  // 14: tap vs drag
  {await p.close();p=await setup(br,W,H);I=await L.info(p);const e=I.ent['pin:1'],[x0,y0]=pinTouch(e);
   await L.drag(p,x0,y0,x0+3,y0+4,3);await L.sleep(50);const a=await p.evaluate(()=>({card:!document.getElementById('card').hidden,cash:__sf.S.cash,held:!!__sf.held()}));
   await p.evaluate(()=>document.querySelector('#card .x').click());
   await L.touch(p,'touchStart',x0,y0);await L.touch(p,'touchMove',x0+7,y0);const b=await p.evaluate(()=>!!__sf.held());await L.touch(p,'touchEnd');await L.sleep(300);
   rep(14,a.card&&a.cash===25&&!a.held&&b,`${tag} 5 px move then release opens card ${a.card} (cash ${a.cash}); 7 px starts drag ${b}`);}
  // 20: the game's look
  {const g=await p.evaluate(()=>{const cs=getComputedStyle(document.documentElement);return {acc:cs.getPropertyValue('--accent').trim(),coin:cs.getPropertyValue('--coin').trim(),panel:cs.getPropertyValue('--panel').trim(),ink:cs.getPropertyValue('--ink').trim(),
     h:getComputedStyle(document.querySelector('#log h2')).fontFamily,plate:getComputedStyle(document.getElementById('plate')).fontFamily,pick:!!document.getElementById('pick'),not:!!document.getElementById('notThis'),why:document.querySelectorAll('#why button').length,copy:document.getElementById('copy').textContent};});
   const n=await setup(br,W,H,'?look=night');const fl=await n.evaluate(()=>({floor:__sf.floor,stage:document.body.dataset.stage,px:(()=>{const c=document.getElementById('lane'),d=c.getContext('2d').getImageData(Math.floor(c.width/2),40,1,1).data;return '#'+[...d].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('');})()}));await n.screenshot({path:`/tmp/sf-up-the-lane/look-night-${tag}.png`});await n.close();
   const ok=g.acc==='#d86a28'&&g.coin==='#ffd866'&&g.panel==='#3a2016'&&g.ink==='#1d100a'&&/^"?Jost/.test(g.plate)&&/^"?Fugaz One/.test(g.h)&&g.pick&&g.not&&g.why>0&&g.copy==='Copy log'&&fl.floor.base==='#0c1030'&&fl.stage==='night';
   rep(20,ok,`${tag} look: ${JSON.stringify(g)} night floor base ${fl.floor.base}, lane pixel ${fl.px}`);}
  {const s=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,iw:innerWidth,ih:innerHeight,y:scrollY}));
   rep(16,s.sw<=s.iw&&s.sh<=s.ih&&s.y===0,`${tag} scroll after drags: ${s.sw}x${s.sh}`);}
  if(p.errs.length)console.log('PAGE ERRORS',p.errs);await p.close();}
 await br.close();const f=R.filter(r=>!r.ok);console.log(`\n${R.length-f.length}/${R.length} passed`);if(f.length)console.log('FAILED:\n'+f.map(r=>`#${r.n} ${r.msg}`).join('\n'));}
main().catch(e=>{console.error(e);process.exit(1);});
