// The backlog pieces' lab: each rule does what its card says, the shop and the pay card show them, saves survive a reload, every sheet fits. Headless Chrome; no real touch.
// usage: node tools/backlog-pins/test.js [folder for screenshots]
const fs=require('fs'),path=require('path'),http=require('http');const pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'../..'),SHOTS=process.argv[2],w=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t);};if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));try{if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');r.setHeader('content-type',/html$/.test(f)?'text/html':'application/octet-stream');r.end(fs.readFileSync(f));}catch(e){r.writeHead(404);r.end();}}).listen(0,async()=>{
 const b=await pp.launch({headless:'new',args:['--no-sandbox','--disable-blink-features=AutomationControlled']}),errs=[],url='http://127.0.0.1:'+srv.address().port+'/labs/backlog-pins/?mute=1';
 for(const [W,H] of [[390,700],[360,600]]){const cx=await b.createBrowserContext(),p=await cx.newPage(),at=W+'x'+H+': ',shot=n=>SHOTS&&p.screenshot({path:path.join(SHOTS,n+'-'+W+'x'+H+'.png')});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/404|Failed to load/.test(m.text())&&errs.push(m.text()));
  await p.setViewport({width:W,height:H,deviceScaleFactor:2});await p.goto(url,{waitUntil:'load'});await w(1500);
  for(const k of ['leadoff','captain','overkill'])await p.click(`#labPins [data-k=${k}]`);await shot('sheet');
  const fit=await p.evaluate(()=>{const o=[];for(const k of BPALL){labRender(bpInfo(k));if($('labGo').getBoundingClientRect().bottom>innerHeight||$('labSheet').firstElementChild.scrollHeight>$('labSheet').firstElementChild.clientHeight+1)o.push(k);}return o;});ok(!fit.length,at+'the sheet fits with every piece’s text '+fit);
  await p.click('#labGo');await w(1200);await shot('lane');
  ok(await p.evaluate(()=>run.gear.overkill&&run.rack[5].t==='leadoff'&&run.rack[1].t==='captain'&&g.mode==='aim'),at+'starts with the three picked');
  if(W===390){
   const R=await p.evaluate(()=>{const o={},I=(t,lv,more)=>Object.assign(newItem(t),{lv:lv||1},more||{}),P=(c,k,v,t,lv,more)=>mkPin(c,k,v,t?I(t,lv,more):null),V=(a,q)=>{const z=a.pins.find(x=>x.item===q.item);return z&&z.v;},adv=L=>advance(L,[],null,1,Object.assign(ruleCtx(false),{}));BOSS=null;
     // Picket fence
     {const f=P(0,1,2,'picket'),a=P(-2,1,2),b=P(2,1,2),c=P(-1,2,2),d=P(-1,0,2),r=adv([f,a,b,c,d]);o.picket=[f,a,b,c,d].map(q=>V(r,q));const f2=P(0,1,2,'picket'),a2=P(-2,1,2),r2=adv([f2,a2]);o.picket1=[f2,a2].map(q=>V(r2,q));const f3=P(0,1,2,'picket',3),a3=P(-2,1,2),d3=P(-1,0,2),r3=adv([f3,a3,d3]);o.picket3=[f3,a3,d3].map(q=>V(r3,q));}
     // Captain
     {const f=P(0,1,2,'captain'),a=P(-2,1,2),b=P(2,1,2,'rookie'),r=adv([f,a,b]);o.captain=[f,a,b].map(q=>V(r,q));const f2=P(0,1,2,'captain',3),a2=P(-2,1,2),r2=adv([f2,a2]);o.captain3=V(r2,a2);}
     const S=(fell,left)=>{fell.forEach((q,i)=>{q.down=true;q.by=i?'pin':'ball';q.ord=i+1;});const r=scoreAdv(fell,left,{},{});return[r.pts,r.notes.join(', ')];};
     o.lead=S([P(0,1,4),P(2,1,8)],[P(0,0,1,'leadoff')]);o.leadCap=S([P(0,1,16)],[P(0,0,1,'leadoff')]);o.leadCap3=S([P(0,1,16)],[P(0,0,1,'leadoff',3)]);o.leadDown=S([P(0,1,4),P(0,0,1,'leadoff')],[P(2,2,1)]);
     o.baker=S([P(0,1,4,'baker'),P(2,1,2,'quick'),P(-2,1,2,'quick'),P(1,2,2,'rookie'),P(-1,2,2)],[P(0,0,1)]);o.bakerCap=S([P(0,1,32,'baker'),P(2,1,2,'quick'),P(-2,1,2,'king'),P(1,2,2,'rookie')],[P(0,0,1)]);
     o.early=[0,1,3,9].map(n=>startV(I('early',1,{eb:n})));o.early3=startV(I('early',3,{eb:2}));o.banner=[0,3,6,15].map(n=>{run.game=n;return startV(I('banner',1));});run.game=0;o.plain=startV(I('plain',1));o.head=startV(I('head',3));return o;});
   const eq=(k,v)=>ok(JSON.stringify(R[k])===JSON.stringify(v),k+' '+JSON.stringify(R[k]));
   eq('picket',[8,8,8,4,4]);eq('picket1',[4,4]);eq('picket3',[8,8,8]);eq('captain',[4,6,4]);eq('captain3',10);
   eq('lead',[20,'Leadoff +8']);eq('leadCap',[28,'Leadoff +12']);eq('leadCap3',[40,'Leadoff +24']);eq('leadDown',[5,'']);eq('baker',[20,'Baker +8']);eq('bakerCap',[102,'Baker +64']);
   eq('early',[1,3,7,16]);eq('early3',9);eq('banner',[1,4,7,16]);eq('plain',1);eq('head',8);
   // Last call: the last ball short of the target, with it standing; level 3 drops to 2, level 1 turns plain; not when the ball wins or it fell
   const lc=await p.evaluate(()=>{const go=(lv,target,fellIt,frame)=>{run.game=0;run.rack[5]=Object.assign(newItem('lastcall'),{lv});startGame();run.target=target;g.frame=frame===undefined?ballsLeftMax()-1:frame;const L=g.pins.find(q=>q.item===run.rack[5]),o=g.pins.filter(q=>q!==L);g.pins.forEach(q=>q.v=2);g.sim=newSim(g.pins,makePath(180,180,0),1,0);g.sim.done=true;for(const q of fellIt?[L]:o.slice(0,3)){q.down=true;q.by='ball';}const e0=endGame;let won=null;window.__e=0;
       const f=g.frame;resolve();const F=g.frames[f];return{pt:F.pt,nt:F.nt.join('|'),t:run.rack[5].t,lv:run.rack[5].lv,tot:total(),over:g.mode==='over'};};
     const r=[go(1,20),go(3,20),go(1,6),go(1,20,true),go(1,20,false,4),go(1,200)];g.endWait=0;return r;});
   const L=(i,c,t)=>ok(c(lc[i]),'last call '+t+' '+JSON.stringify(lc[i]));
   L(0,q=>q.pt===48&&/Last call \+42/.test(q.nt)&&q.t==='plain'&&q.tot===48,'saves a short last ball, then turns plain');L(1,q=>q.pt===48&&q.t==='lastcall'&&q.lv===2,'at level 3 drops a level');L(2,q=>q.pt===6&&q.t==='lastcall','isn’t used when the ball wins');
   L(3,q=>q.pt===56&&q.t==='plain','works knocked down too');L(4,q=>!/Last/.test(q.nt)&&!q.over,'does nothing before the last ball');L(5,q=>/Last call/.test(q.nt)&&q.t==='plain'&&q.tot===48,'is used up even when it isn’t enough');}
  // a win that pays Overkill and counts for Early bird, the win card and the shop
  await p.goto(url,{waitUntil:'load'});await w(900);await p.evaluate(()=>{for(const id of ['labSheet','over','win'])$(id).hidden=true;LABPICK={pins:['early','overkill'],from:'game1'};labRun();});await w(500);
  const pay=await p.evaluate(()=>{g.frames[0].balls.push(run.target+24);g.frame=1;g.left=6;g.mode='over';const c=run.cash;g.endWait=0;endGame();return{over:run.pay.over,earn:run.pay.earn,sum:run.pay.base+run.pay.extra+run.pay.over,cash:run.cash-c,eb:run.rack[5].eb};});await w(3500);
  ok(pay.over===2&&pay.earn===pay.sum&&pay.cash===pay.earn&&pay.eb===1,at+'24 past the target pays $2, and Early bird counts the win '+JSON.stringify(pay));await shot('win');
  ok(await p.evaluate(()=>/Overkill/.test($('winPay').textContent)&&$('winNext').getBoundingClientRect().bottom<=innerHeight+1),at+'the win card shows it and fits');
  await p.click('#winNext');await w(1500);await shot('shop');
  ok(await p.evaluate(()=>run.offers.filter(o=>NBK.includes(o.t)).length>=3),at+'three of the pins in the shop');
  await p.goto(url,{waitUntil:'load'});await w(1200);ok(await p.evaluate(()=>run.rack[5].t==='early'&&run.rack[5].eb===1&&run.gear.overkill&&$('labSheet').hidden),at+'all there after a reload');
  ok(await p.evaluate(()=>Object.keys(localStorage).filter(k=>/^advten-/.test(k)).every(k=>k.startsWith('advten-bp-'))),at+'its saves are its own');
  // a pin's own card
  const long=await p.evaluate(()=>NBK.filter(k=>{return !PINS[k].text(1)||!PINS[k].text(3)||/undefined|NaN/.test(PINS[k].text(1)+PINS[k].text(2)+PINS[k].text(3));}));ok(!long.length,at+'every card has its text at all levels '+long);await cx.close();}
 ok(!errs.length,'no page errors '+[...new Set(errs)].slice(0,3).join(' | '));await b.close();srv.close();console.log(bad?bad+' failed':'all pass');process.exit(bad?1:0);});
