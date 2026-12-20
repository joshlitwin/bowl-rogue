var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The balls change (docs/design/balls-audit/): a ball only changes the hit; Rush, Brake, Toll, Sweep and Seed are gear (Rush, Brake, Deep net, Back row pass, Seed).
// Through the page's own code under jsdom with @napi-rs/canvas. Touch input is not covered, and nothing here judges how a ball looks.
// usage: node tools/ballsgame-test.js [shops=3000]
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const SHOPS=+(process.argv[2]||3000);
const OLD=['rush','brake','toll','sweep','seed'],NEW={rush:'rush',brake:'brake',toll:'deepnet',sweep:'backrow',seed:'seed'};
// a gutter ball, played to the end of the advance
const THROW="g.sx=0;g.ex=0;g.bx=0;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();{let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}";
const KIT=`var P=(c,k,v,t,pw)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]});
var offers=function(balls,gear){run.pinOffers=[];run.powOffers=[];run.ballStock=balls.slice();run.ballOffers=balls.map(t=>({kind:'ball',t,name:BALLOFFERS[t].name,text:BALLOFFERS[t].text,cost:BALLOFFERS[t].cost,bought:false}));
  run.gearOffer=gear?{kind:'gear',t:gear,name:GEAR[gear].name,text:GEAR[gear].text,cost:GEAR[gear].cost,bought:false}:null;composeOffers();};
var adv=function(left,fell,gear,strike){run.gear=gear;g.netUsed=false;g.tollUsed=0;g.seedUsed=0;g.brake=false;g.brakeUsed=false;run.cond=null;return advance(left,fell||[],()=>.5,1,ruleCtx(!!strike));};
var vk=st=>st.kept.map(p=>[p.item.t,p.k,p.v]);`;
(async()=>{
  const e=open('');await wait(200);e(KIT);const J=e.J;
  // ---------- what is a ball, what is gear ----------
  ok('six balls: the house ball and five on the shelf',JSON.stringify(J('Object.keys(BALLS)').sort())===JSON.stringify(['big','drop','house','plastic','reactive','small'])&&JSON.stringify(J('Object.keys(BALLOFFERS)').sort())===JSON.stringify(['big','drop','plastic','reactive','small']),J('Object.keys(BALLOFFERS)').join(' '));
  ok('the unused heavy and light entries are gone',J("!BALLS.heavy&&!BALLS.light&&!/\\bheavy:\\{rb|\\blight:\\{rb/.test(document.documentElement.innerHTML)"));
  ok('no ball changes anything but the hit: only size and weight in the table, Reactive and Drop in the collision',J("Object.values(BALLS).every(b=>Object.keys(b).sort().join()==='mb,rb')"));
  for(const o of OLD){const k=NEW[o],G=J(`GEAR['${k}']||null`);
    ok(`${o} ball is gear "${G&&G.name}": name, one-line rule, price, icon, a place on the track`,!!G&&!!G.name&&G.text.length>10&&G.cost>0&&J(`!BALLOFFERS['${o}']&&!BALLS['${o}']`)&&J(`/^data:image\\/png/.test(gicon('${k}'))&&GLYPH['${k}'].length===11`)&&J(`TRACK.filter(([a,b])=>b==='${k}').length===1&&TRACK.find(([a,b])=>b==='${k}')[0]==='gear'`)&&J(`!TRACK.some(([a,b])=>a==='ball'&&b==='${o}')`),G&&`$${G.cost}  ${G.text}`);
    ok(`   its rule is in the game's voice: no "with it", one or two short sentences`,!!G&&!/with it/i.test(G.text)&&G.text.length<=80,G&&G.text.length+' characters');}
  ok('every ball and gear is in STARTER or TRACK exactly once (retired pieces, Open roof since round 5 and the cuts of 10 December, on neither)',J("[...Object.keys(BALLOFFERS).filter(k=>!BALLOFFERS[k].gone).map(k=>['ball',k]),...Object.keys(GEAR).filter(k=>!GEAR[k].gone).map(k=>['gear',k])].every(([a,b])=>TRACK.filter(t=>t[0]===a&&t[1]===b).length+((STARTER[a]||[]).includes(b)?1:0)===1)"));
  ok('the house ball has a name and a line',J("HOUSEBALL.name==='House ball'&&HOUSEBALL.text.length>8&&ballOf('house')===HOUSEBALL"),J('HOUSEBALL.text'));
  ok("Reactive's text names its cost",/fewer strikes/.test(J('BALLOFFERS.reactive.text')),J('BALLOFFERS.reactive.text'));
  ok("the Results log's header lists the five as gear and what each was",J("(()=>{LOG.push({run:1,game:1,frame:1});const t=logText();LOG.pop();return ['was Rush ball','was Brake ball','was Toll ball','was Sweep ball','was Seed ball','Deep net','Short strike','replaces it and pays back half'].every(s=>t.includes(s))&&!/the house ball with an effect/.test(t)})()"));
  // ---------- Rush ----------
  {const a=J("vk(adv([P(0,0,1),P(2,0,1,'anchor'),P(-2,1,3)],[],{rush:true}))"),b=J("vk(adv([P(0,0,1),P(2,0,1,'anchor'),P(-2,1,3)],[],{}))");
    ok('Rush: a pin that advances goes two rows and grows twice (1 -> 4, 3 -> 12)',a.some(p=>p[0]==='plain'&&p[1]===2&&p[2]===4)&&a.some(p=>p[1]===3&&p[2]===12),a);
    ok('Rush: an Anchor does not advance and grows once, as without Rush (1 -> 2)',a.some(p=>p[0]==='anchor'&&p[1]===0&&p[2]===2)&&b.some(p=>p[0]==='anchor'&&p[1]===0&&p[2]===2),a.find(p=>p[0]==='anchor'));
    ok('without Rush the same pins advance one row and double',b.some(p=>p[0]==='plain'&&p[1]===1&&p[2]===2),b);
    const h=J("(()=>{const q=P(0,0,1);q.hold=true;return vk(adv([q,P(2,0,1)],[],{rush:true}));})()");
    ok('Rush: a pin held by a Wedge stays and grows once; the pin beside it advances two and grows twice',h.some(p=>p[1]===0&&p[2]===2)&&h.some(p=>p[1]===2&&p[2]===4),h);
    const s=J("vk(adv([P(0,0,1,'plain',['slow'])],[],{rush:true}))");ok('Rush: a Slow pin on its waiting ball stays and grows once',s[0][1]===0&&s[0][2]===2,s);
    const bl=J("vk(adv([P(0,4,2,'anchor'),P(0,2,1)],[],{rush:true}))");ok('Rush: a pin that can advance only one row (the spot two ahead is taken) has advanced, so it grows twice',bl.some(p=>p[0]==='plain'&&p[1]===3&&p[2]===4),bl);
    const br=J("(()=>{const st=adv([P(0,3,2),P(2,4,2)],[],{rush:true});return{broke:st.broke.length,cost:st.cost};})()");ok('Rush: pins on the front two rows cross the red line and cost their value',br.broke===2&&br.cost===4,br);
    const hh=J("vk(adv([P(0,2,1)],[],{rush:true,hothouse:true}))");ok('Rush with Hothouse: grows twice by its own factor on the front rows (1 -> 9)',hh[0][2]===9,hh);}
  // ---------- Deep net ----------
  {const a=J("(()=>{const st=adv([P(0,4,8),P(2,4,4)],[],{deepnet:true});return{broke:st.broke.length,cost:st.cost,costs:st.costs};})()"),b=J("(()=>{const st=adv([P(0,4,8),P(2,4,4)],[],{});return{broke:st.broke.length,cost:st.cost};})()"),c=J("(()=>{const st=adv([P(0,4,8),P(2,4,4)],[],{net:true});return{cost:st.cost,net:st.netUsed};})()");
    ok('Deep net: pins that cross the red line cost nothing (two cross, cost 0)',a.broke===2&&a.cost===0,a);ok('without it they cost their value (12); Catch net frees only the dearest (4 left)',b.cost===12&&c.cost===4&&c.net===true,[b,c]);
    ok('Deep net with Overtime: still nothing',J("adv([P(0,4,8)],[],{deepnet:true,overtime:true}).cost")===0);
    {const q=J("(()=>{run.gear={deepnet:true};g.netUsed=false;g.tollUsed=0;run.cond=null;const st=advance([P(-3,4,1),P(-1,4,8),P(1,4,2),P(3,4,4)],[],()=>.5,1,ruleCtx(false));return{cost:st.cost,used:st.tollUsed,costs:st.costs};})()");
     ok('Deep net works three times a game: four pins cross, the dearest three (8, 4, 2) are free, the fourth costs 1',q.cost===1&&q.used===3,q);
     const r=J("(()=>{run.gear={deepnet:true};g.tollUsed=2;const a=advance([P(-1,4,8),P(1,4,2)],[],()=>.5,1,ruleCtx(false));g.tollUsed=3;const b=advance([P(-1,4,8)],[],()=>.5,1,ruleCtx(false));g.tollUsed=0;run.gear={};return{a:a.cost,au:a.tollUsed,b:b.cost};})()");
     ok('with one left it frees only the dearest (2 paid); with none left, a crossing pin costs its value (8)',r.a===2&&r.au===1&&r.b===8,r);
     ok("Deep net's rule says three a game",/^Three a game/.test(J('GEAR.deepnet.text')),J('GEAR.deepnet.text'));}
    ok('Deep net replaces Catch net, and Catch net is no longer offered',J("(()=>{run.gear={net:true};takeGear(run,'deepnet');const r=!run.gear.net&&run.gear.deepnet&&!gearFree('net')&&!gearFree('deepnet');let seen=0;for(let i=0;i<200;i++){rollOffers();if(run.gearOffer&&run.gearOffer.t==='net')seen++;}run.gear={};return r&&seen===0;})()"));}
  // ---------- Short strike ----------
  {const sc=(fell,left,gear)=>J(`scoreAdv(${fell},${left},${gear},{chain:0,ball:2,max:10})`);
    const a=sc('[P(0,3,1),P(-1,2,1)]','[P(-3,0,1),P(3,0,1)]','{backrow:true}'),b=sc('[P(0,3,1),P(-1,2,1)]','[P(-3,0,1),P(3,0,1)]','{}'),c=sc('[P(0,3,1)]','[P(-3,0,1),P(-1,2,1)]','{backrow:true}'),d=sc('[]','[P(-3,0,1)]','{backrow:true}'),f=sc('[P(0,3,1)]','[]','{}');
    ok('Short strike: every pin in front of the back row down counts as a strike (×2)',a.strike===true&&a.m===2&&a.score===4,{strike:a.strike,m:a.m,score:a.score});
    ok('without it the same ball is no strike; a pin left in front of the back row is no strike; a miss is no strike',!b.strike&&!c.strike&&!d.strike);
    ok('a true strike is unchanged',f.strike===true&&f.m===2);
    ok('it counts as a strike for the advance too (Home rack returns the triangle)',J("(()=>{run.gear={backrow:true,home:true};g.netUsed=false;g.homeUsed=false;const fell=[P(0,3,1),P(-1,2,1),P(1,2,1)],left=[P(-3,0,1)],r=scoreAdv(fell,left,run.gear,{chain:0,ball:1,max:10});const st=advance(left,fell,()=>.5,1,ruleCtx(r.strike));run.gear={};return r.strike&&st.fresh.some(p=>p.c===0&&p.k===3);})()"));}
  // ---------- Home rack: once a game ----------
  {const q=J("(()=>{run.gear={home:true};run.cond=null;g.homeUsed=false;const fell=[P(-2,1,1),P(2,1,1)],a=advance([],fell,()=>.5,1,ruleCtx(true));g.homeUsed=true;const b=advance([],fell,()=>.5,2,ruleCtx(true));run.gear={};g.homeUsed=false;const tri=st=>st.fresh.every(p=>START.some(([c,k])=>p.c===c&&p.k===k));return{a:a.homeUsed,aT:tri(a),b:b.homeUsed};})()");
    ok('Home rack: the first strike of a game resets the triangle and uses it up',q.a===true&&q.aT===true,q);
    ok('Home rack: a second strike in the same game refills as usual',q.b===false,q);
    ok('Home rack shows one use a game',J("(()=>{g.homeUsed=false;const a=gearPer('home'),b=gearUsed('home');g.homeUsed=true;const c=gearUsed('home');g.homeUsed=false;return a===1&&b===0&&c===1;})()"));}
  // ---------- Seed ----------
  {const fresh=(fell,gear,strike)=>J(`adv([],${fell},${gear},${strike}).fresh.map(p=>p.v)`);
    const a=fresh('[P(0,3,1),P(-1,2,1),P(1,2,1)]','{seed:true}','true'),b=fresh('[P(0,3,1),P(-1,2,1),P(1,2,1)]','{seed:true}','false'),c=fresh('[P(0,3,1),P(-1,2,1),P(1,2,1)]','{}','true');
    ok('Seed: after a strike every pin comes back worth 2',a.length===3&&a.every(v=>v===2),a);ok('no strike, or no Seed: they come back worth 1',b.every(v=>v===1)&&c.every(v=>v===1),[b,c]);
    const h=fresh("[P(0,3,1,'plain',['head','head']),P(1,2,1)]",'{seed:true}','true');ok('Seed with Head start: a Head start pin keeps its own higher value (8 for two, since 4 December), the plain pin gets 2',h.slice().sort().join()==='2,8',h);
    const r=fresh('[P(0,3,16),P(-1,2,2),P(1,2,1)]','{seed:true,rebound:true}','true'),r0=fresh('[P(0,3,16),P(-1,2,2),P(1,2,1)]','{rebound:true}','true');
    ok('Seed with Rebound: Rebound no longer sets a returning pin back to 1 (8, 2, 2; without Seed 8, 1, 1)',r.slice().sort((x,y)=>y-x).join()==='8,2,2'&&r0.slice().sort((x,y)=>y-x).join()==='8,1,1',[r,r0]);
    const f=J("(()=>{run.gear={seed:true};g.netUsed=false;run.cond='fresh';const v=advance([],[P(0,3,1),P(1,2,1)],()=>.5,1,ruleCtx(true)).fresh.map(p=>p.v);run.cond=null;return v;})()");
    ok('Seed in a Fresh wood game: pins come back worth 2 either way, which "at least 2" says',f.every(v=>v===2)&&/at least 2/.test(J('GEAR.seed.text')),f);}
  {const q=J("(()=>{run.gear={seed:true};run.cond=null;const out=[];for(const n of [0,1,2]){g.seedUsed=n;out.push(advance([],[P(0,3,1),P(1,2,1)],()=>.5,1,ruleCtx(true)).fresh.map(p=>p.v).join());}g.seedUsed=0;run.gear={};return out;})()");
   ok('Seed works on a game\'s first two strikes only: worth 2 after strikes one and two, 1 after the third',q[0]==='2,2'&&q[1]==='2,2'&&q[2]==='1,1',q);
   ok("Seed's rule says twice a game",/^Twice a game/.test(J('GEAR.seed.text')),J('GEAR.seed.text'));}
  // ---------- Brake: a button, once a game ----------
  {const b=open('');await wait(200);b(KIT);const B=b.J;b("run.gear.brake=true;run.target=9999;setBtn();");
    ok('Brake: the button shows when the gear is owned, ready and not pressed',B("!$('brake').hidden&&!$('brake').disabled&&$('brake').getAttribute('aria-pressed')==='false'"));
    ok('without the gear there is no button',e.J("$('brake').hidden"));
    const PINS_="run.rack.map(it=>{const p=g.pins.find(q=>q.item===it&&!q.broke);return p?[p.k,p.v]:null;})";const k0=B(PINS_);b(THROW);const k1=B(PINS_);
    ok('a throw without pressing it does not spend it (the ball version spent itself on the first throw)',B('!g.brakeUsed')&&k1.every((p,i)=>p[0]===k0[i][0]+1&&p[1]===k0[i][1]*2),'pins advanced one row and doubled');
    b("$('brake').click()");ok('pressed: on for this ball, and the Next preview shows no pin advancing',B("g.brake===true&&$('brake').getAttribute('aria-pressed')==='true'")&&B("(()=>{const pv=preview();return pv.kept.length===g.pins.length&&pv.kept.every(q=>g.pins.some(p=>p.item===q.item&&p.k===q.k&&q.v===p.v*2))&&!pv.broke.length;})()"));
    b("$('brake').click()");ok('pressed again before the throw: off, unspent',B("g.brake===false&&!g.brakeUsed&&$('brake').getAttribute('aria-pressed')==='false'"));
    b("$('brake').click()");b(THROW);const k2=B(PINS_);
    ok('the throw with Brake on: pins grow but do not advance',k2.every((p,i)=>p[0]===k1[i][0]&&p[1]===k1[i][1]*2),k2.slice(0,3));
    ok('it is spent: used, the button greyed and dead, the log shows Brake on that ball',B("g.brakeUsed===true&&g.brake===false&&$('brake').disabled&&$('brake').classList.contains('spent')&&/Brake/.test(LOG[LOG.length-1].notes)"),B('LOG[LOG.length-1].notes'));
    b("$('brake').click()");b(THROW);const k3=B(PINS_);
    ok('the next ball: pressing does nothing, pins advance again',B('!g.brake')&&B("LOG[LOG.length-1].notes.indexOf('Brake')<0")&&k3.filter((p,i)=>p[0]===k2[i][0]+1&&p[1]===k2[i][1]*2).length>=6,k3.slice(0,4));
    b("saveRun('aim')");const st=b.store();const c=open('',st);await wait(250);
    ok('a reload keeps it spent for the game',c.J("run.gear.brake===true&&g.brakeUsed===true&&$('brake').disabled"));
    c("run.game++;startGame();setBtn();");ok('a new game: ready again',c.J("!g.brakeUsed&&!$('brake').disabled&&!$('brake').classList.contains('spent')"));
    c("$('brake').click();saveRun('aim')");const d=open('',c.store());await wait(250);ok('pressed and then closed: it comes back pressed, unspent',d.J("g.brake===true&&!g.brakeUsed&&$('brake').getAttribute('aria-pressed')==='true'"));}
  // ---------- the shelf ----------
  {const s=open('');await wait(200);s(KIT);
    const R=s.J(`(()=>{const cnt={},slot=[{},{}];let moved=0,n=0;for(let i=0;i<${SHOPS};i++){run.hook=null;run.ballStock=[];rollOffers();n++;run.ballStock.forEach((k,j)=>{cnt[k]=(cnt[k]||0)+1;slot[j][k]=(slot[j][k]||0)+1;if(MOVED[k])moved++;});if(run.ballOffers.length!==BALLSLOTS)moved+=1000;}return{cnt,slot,moved,n};})()`);
    const share=k=>R.cnt[k]/R.n,line=Object.keys(R.cnt).sort().map(k=>`${k} ${(share(k)*100).toFixed(1)}%`).join(', ');
    ok(`the shelf never holds one of the five moved pieces or a cut ball (${R.n} shops, lab pieces on, whole shop open)`,R.moved===0&&Object.keys(R.cnt).sort().join()==='big,small');   // 10 December: Plastic, Reactive and Drop are cut
    ok('one slot (10 December) draws evenly from the two balls left: each on the shelf in about 1 shop in 2 (45% to 55%)',Object.keys(R.cnt).every(k=>share(k)>.45&&share(k)<.55),line);
    ok('   no second slot',Object.keys(R.slot[1]||{}).length===0);
    const H=s.J(`(()=>{const cnt={};for(let i=0;i<${SHOPS};i++){run.hook='plastic';run.ballStock=[];rollOffers();run.ballStock.forEach(k=>cnt[k]=(cnt[k]||0)+1);}run.hook=null;return cnt;})()`);
    ok('with a ball on the hook the other one fills the shelf, and the hooked ball is not offered',!H.plastic&&Object.keys(H).every(k=>!['plastic','reactive','drop'].includes(k)),Object.keys(H).sort().map(k=>`${k} ${(H[k]/SHOPS*100).toFixed(1)}%`).join(', '));
    const Z=s.J("(()=>{let bad=0,balls={},gear={};for(let i=0;i<1500;i++){for(const p of rollPrizes()){if(p.kind==='ball'){if(!BALLOFFERS[p.t])bad++;balls[p.t]=1;}if(p.kind==='gear')gear[p.t]=1;}}return{bad,balls:Object.keys(balls).sort(),gear:Object.keys(MOVED).map(k=>MOVED[k]).filter(k=>gear[k])};})()");
    ok('the prize counter: only the two balls left as balls; the five moved ones turn up as gear',Z.bad===0&&Z.balls.length===2&&Z.gear.length===5,Z);
    const g5=s.J("(()=>{const seen={};for(let i=0;i<4000;i++){run.gear={};run.gearOffer=null;rollOffers();if(run.gearOffer)seen[run.gearOffer.t]=1;}return Object.keys(MOVED).map(k=>MOVED[k]).filter(k=>seen[k]);})()");
    ok('each of the five can be the shop\'s gear offer',g5.length===5,g5);}
  // ---------- replacing a ball: the counter's readout warns first (8 December: the confirm went; the drop buys, Undo takes it back) ----------
  {const s=open('');await wait(200);s(KIT);s(require('../counter-lib.js').DRIVE);const S=s.J;
    s("g.mode='over';run.cash=20;offers(['big','drop'],'bell');showShop();");
    ok('no ball on the hook: the readout says Buy, and the card names nothing replaced',S("cdrag('ball',0,['deck'],'cancel').label==='Buy · $6'&&(ctap('ball',0),!/Replaces/.test($('shopInfo').textContent))"));
    await wait(300);s("run.hook='small';run.ball='small';applyKit();showShop();ctap('ball',0)");
    ok('a ball on the hook: the card names it and what it pays back; the readout says "Replace · $6 +$3"; nothing has changed before the drop',S("/Replaces\\s*Small ball\\s*\\+\\$3/.test($('shopInfo').textContent.replace(/\\s+/g,' '))&&cdrag('ball',0,['deck'],'cancel').label==='Replace · $6 +$3'&&run.hook==='small'&&run.cash===20"),S("$('shopInfo').textContent.replace(/\\s+/g,' ').trim()"));
    await wait(300);s("ctap('ball',0);$('shopInfo').querySelector('.x').click();");ok('closing the card keeps the old ball and the cash',S("run.hook==='small'&&run.ball==='small'&&run.cash===20&&$('shopInfo').hidden"));
    s("cdrag('ball',0,['deck'])");
    ok('Replace: the new ball is on the hook and in hand, the old one paid back half its price ($20 - $6 + $3)',S("run.hook==='big'&&run.ball==='big'&&RB===20&&run.cash===17&&run.seen.some(x=>x==='replaced Small ball +$3')"),S('run.cash'));
    ok('the replaced ball can be offered again, the new one cannot',S("(()=>{const c={};for(let i=0;i<300;i++){run.ballStock=[];rollOffers();run.ballStock.forEach(k=>c[k]=1);}return !!c.small&&!c.big;})()"));
    ok('the prize counter shows the same line before the grab, and none for gear or with an empty hook',S("/Replaces/.test(prizeInfo(prizeOf('ball','drop')))&&/Big ball/.test(prizeInfo(prizeOf('ball','drop')))&&!/Replaces/.test(prizeInfo(prizeOf('gear','seed')))&&(()=>{const h=run.hook;run.hook=null;const r=!/Replaces/.test(prizeInfo(prizeOf('ball','drop')));run.hook=h;return r;})()"));
    ok('a prize ball replaces the same way (pays back $3 for the Big ball)',S("(()=>{const c=run.cash;hookBall('drop');return run.hook==='drop'&&run.ball==='drop'&&run.cash===c+3;})()"));}
  // ---------- an owned ball can be read ----------
  {const s=open('');await wait(200);s(KIT);const S=s.J;
    ok('no bought ball: no hand or hook buttons on the lane',S("$('hand').hidden&&$('swap').hidden"));
    s("run.hook='plastic';run.ball='plastic';applyKit();setBtn();");
    ok('on the lane: the ball in hand is named, the other sits in the hook',S("!$('hand').hidden&&$('hand').textContent.trim()==='Plastic'&&!$('swap').hidden&&/In hand: Plastic ball\\. Swap to the House ball/.test($('swap').getAttribute('aria-label'))"),S("$('swap').getAttribute('aria-label')"));
    s("$('hand').click()");ok('tap the ball in hand: both cards, in hand and on the hook, each with its rule',S("!$('laneInfo').hidden&&/Plastic ball\\s*In hand/.test($('laneInfo').textContent)&&/House ball\\s*On the hook/.test($('laneInfo').textContent)&&$('laneInfo').textContent.includes(BALLOFFERS.plastic.text)&&$('laneInfo').textContent.includes(HOUSEBALL.text)"));
    s("$('swap').click()");ok('tap the hook: the balls trade places, and the open card follows',S("run.ball==='house'&&RB===16&&$('hand').textContent.trim()==='House'&&/House ball\\s*In hand/.test($('laneInfo').textContent)&&/Plastic ball\\s*On the hook/.test($('laneInfo').textContent)"));
    s("$('hand').click()");ok('tap it again: the card closes',S("$('laneInfo').hidden"));
    s("openBuild();");ok('Your rack: the house ball and the hooked ball are both buttons',S("[...document.querySelectorAll('#rackGear .ballb')].map(b=>b.getAttribute('aria-label')).join()==='House ball,Plastic ball'"));
    s("document.querySelectorAll('#rackGear .ballb')[1].click()");ok('   tap one: its card',S("/Plastic ball/.test($('rackMsg').textContent)&&$('rackMsg').textContent.includes(BALLOFFERS.plastic.text)&&/on the hook/.test($('rackMsg').textContent)"),S("$('rackMsg').textContent.replace(/\\s+/g,' ')"));
    s("$('rackSheet').hidden=true;g.mode='over';run.cash=5;offers(['big','drop'],'bell');showShop();");
    ok('in the shop your ball stands in the rack\'s near corner (the counter, 8 December)',S("!!document.querySelector('#shop .own[data-own=\"ball\"] img')&&document.querySelector('#shop .own[data-own=\"ball\"] img').src===counterBall('plastic')"));}
  // ---------- old saves ----------
  {const s=open('');await wait(200);s(KIT);s("run.cash=9;saveRun('aim')");const base=JSON.parse(s.store()['advten-save']);
    for(const o of OLD){const d=JSON.parse(JSON.stringify(base));d.run.hook=o;d.run.ball=o;d.run.ballStock=['toll','big','seed'];if(o==='toll')d.run.gear.net=true;
      const t=open('',{'advten-save':JSON.stringify(d)});await wait(250);
      ok(`a run saved with the ${o} ball in hand: it is gear (${NEW[o]}), the house ball is in hand, the hook is empty, the shelf keeps only real balls`,t.J(`run.gear['${NEW[o]}']===true&&run.hook===null&&run.ball==='house'&&RB===16&&MB===2.2&&run.ballStock.join()==='big'&&$('swap').hidden&&g.mode==='aim'&&run.cash===9`)&&(o!=='toll'||t.J('!run.gear.net')),t.J('Object.keys(run.gear)'));}
    {const d=JSON.parse(JSON.stringify(base));d.run.hook='brake';d.run.ball='house';d.g.brakeUsed=true;const t=open('',{'advten-save':JSON.stringify(d)});await wait(250);
      ok('saved with the Brake ball on the hook, the house ball in hand, Brake already used: gear, still used this game',t.J("run.gear.brake===true&&run.hook===null&&run.ball==='house'&&g.brakeUsed===true&&$('brake').disabled"));}
    {const d=JSON.parse(JSON.stringify(base));d.run.hook='plastic';d.run.ball='plastic';const t=open('',{'advten-save':JSON.stringify(d)});await wait(250);
      ok('a real ball on the hook is left alone',t.J("run.hook==='plastic'&&run.ball==='plastic'&&MB===1&&Object.keys(run.gear).length===0"));}
    {s("g.mode='over';run.cash=30;run.hook='plastic';run.ball='plastic';offers(['big','drop'],'bell');showShop();");const d=JSON.parse(s.store()['advten-save']);d.run.hook='sweep';d.run.ball='house';d.run.ballStock=['rush','big'];
      d.run.ballOffers=[{kind:'ball',t:'rush',name:'Rush ball',text:'x',cost:12,bought:false},{kind:'ball',t:'big',name:'Big ball',text:'x',cost:6,bought:false}];d.run.gearOffer={kind:'gear',t:'backrow',name:'x',text:'x',cost:7,bought:false};
      const t=open('',{'advten-save':JSON.stringify(d)});await wait(250);
      ok('saved in the shop with a moved ball on the shelf: the shop opens, the shelf shows only the real ball, the purchase is gear, and that gear is not offered again',t.J("!$('shop').hidden&&run.gear.backrow===true&&run.hook===null&&run.offers.filter(o=>o.kind==='ball').map(o=>o.t).join()==='big'&&!run.offers.some(o=>o.kind==='gear'&&o.t==='backrow')&&run.cash===30"),t.J('run.offers.map(o=>o.kind+":"+o.t)'));}
    {const d=JSON.parse(JSON.stringify(base));d.screen='claw';d.run.hook='seed';d.run.ball='seed';d.run.claw={prizes:[{kind:'ball',t:'rush'},{kind:'pin',t:'crown'},{kind:'pin',t:'glass'},{kind:'pow',t:'quick'},{kind:'pow',t:'spark'}],shook:false,took:null,placed:false,done:false,seenFall:true};
      const t=open('',{'advten-save':JSON.stringify(d)});await wait(300);
      ok('saved at the prize counter with a moved ball in the case: the case opens with it as gear',t.J("!$('claw').hidden&&run.claw.prizes.some(p=>p.kind==='gear'&&p.t==='rush')&&run.gear.seed===true&&CL.items.length===3"),t.J('JSON.stringify(run.claw.prizes)'));
      t("CL.mode='idle';clawPick(run.claw.prizes.findIndex(p=>p.t==='rush'));");ok('   its card reads as gear',t.J("/Rush/.test($('clawMsg').textContent)&&$('clawMsg').textContent.includes(GEAR.rush.text)"));
      const d2=JSON.parse(JSON.stringify(d));d2.run.hook='toll';d2.run.ball='toll';d2.run.claw.took={kind:'ball',t:'toll'};d2.run.claw.placed=true;const u=open('',{'advten-save':JSON.stringify(d2)});await wait(300);
      ok('saved after taking a moved ball from the case: the prize is kept as gear',u.J("run.gear.deepnet===true&&run.hook===null&&run.claw.took.kind==='gear'&&run.claw.took.t==='deepnet'&&/Deep net/.test($('clawMsg').textContent)"));}
    {const k=open('?kit=hold');await wait(200);ok('build attempts keep their balls (Hold and bank: Drop)',k.J("run.hook==='drop'&&run.ball==='drop'&&['hold','lone','strike'].every(x=>BALLOFFERS[KITS[x].ball])"));}}
  // ---------- per-piece counts ----------
  {const ps={'ball:seed':{o:10,b:0,g:0,w:0,z:2},'ball:toll':{o:5,b:2,g:6,w:4},'gear:deepnet':{o:1,b:0,g:1,w:1},'ball:rush':{o:0,b:0,g:0,w:0},'ball:sweep':{o:3,b:1,g:2,w:1,p:1},'ball:brake':{o:4,b:1,g:3,w:2},'ball:plastic':{o:3,b:1,g:2,w:2},'gear:bell':{o:7,b:2,g:5,w:3}};
    const P0={v:1,met:{},beat:{},lv:{},wins:0,runs:3,tot:{pts:100,pins:50,strikes:2,cash:10},open:4,rec:{game:3,ball:20,run:90},all:false,ps};
    const t=open('?progress=on',{'advten-progress':JSON.stringify(P0)});await wait(200);const q=t.J('PROG.ps'),st=JSON.parse(t.store()['advten-progress']).ps;
    ok('the counts of the five move to the gear ids: Seed 10 offers, Deep net 5+1 offers and 2 bought and 6+1 games, Short strike with its prize, Brake, Rush',q['gear:seed'].o===10&&q['gear:seed'].z===2&&q['gear:deepnet'].o===6&&q['gear:deepnet'].b===2&&q['gear:deepnet'].g===7&&q['gear:deepnet'].w===5&&q['gear:backrow'].o===3&&q['gear:backrow'].p===1&&q['gear:brake'].g===3&&!!q['gear:rush'],q['gear:deepnet']);
    ok('the old ball keys are gone, real balls and other gear untouched, and the store was rewritten',!OLD.some(o=>q['ball:'+o]||st['ball:'+o])&&q['ball:plastic'].b===1&&q['gear:bell'].o===7&&st['gear:seed'].o===10);
    ok('the rest of his progress is as it was',t.J("PROG.open===4&&PROG.runs===3&&PROG.rec.run===90&&PROG.tot.pts===100"));
    ok('the pieces table in the log reads on under the new names',t.J("(()=>{LOG.push({run:1,game:1,frame:1});const x=logText();LOG.pop();return x.includes('Seed,gear,10,0')&&x.includes('Deep net,gear,6,2,7,5')&&x.includes('Short strike,gear,3,1,2,1,0,0,1');})()"));
    const u=open('?progress=on',t.store());await wait(200);ok('loading again does not count them twice',u.J("PROG.ps['gear:seed'].o===10&&PROG.ps['gear:deepnet'].o===6"));}
  // ---------- drawing ----------
  {const s=open('');await wait(200);s(KIT);const S=s.J;
    const R=S("(()=>{const o=buildTheme(THEME.rec),k=CAM.lane.proj(180,G.SY).k,out={k};for(const b of ['house','big','small']){run.ball=b;applyKit();g.sim=null;const d=drawBall(o,CAM.lane,{x:180,y:G.SY});out[b]={r:d.r,want:Math.round(BALLS[b].rb*k),rb:RB};}run.ball='house';applyKit();return out;})()");
    ok("Big's drawn radius on the lane is its physics radius through the camera (13 game pixels at the line; house 10, Small 8)",R.big.r===R.big.want&&R.house.r===R.house.want&&R.small.r===R.small.want&&R.big.r===13&&R.house.r===10&&R.small.r===8,R);
    ok('   drawn 20 : 16 : 13 as the physics is (within a pixel of rounding)',Math.abs(R.big.r/R.house.r-20/16)<.06&&Math.abs(R.small.r/R.house.r-13/16)<.06,`${R.big.r} : ${R.house.r} : ${R.small.r}`);
    const far=S("(()=>{const o=buildTheme(THEME.rec),out=[];for(const y of [520,420,310,232,120]){const k=CAM.lane.proj(180,y).k;run.ball='big';applyKit();g.sim=null;out.push([y,drawBall(o,CAM.lane,{x:180,y}).r,Math.max(2,Math.round(20*k))]);}run.ball='house';applyKit();return out;})()");
    ok('   and at every depth down the lane, never clamped',far.every(a=>a[1]===a[2]),far);
    const W=S("(()=>{const w=id=>{const r=ICONR(id),s=BALLART.get(id,r),d=s.getContext('2d').getImageData(0,r,s.width,1).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n;};return{big:w('big'),house:w('house'),small:w('small'),box:(()=>{const im=bicon('big');return im.slice(0,14);})()};})()");
    ok('icons keep the sizes apart: Big 21 pixels wide, house 17, Small 13',W.big===21&&W.house===17&&W.small===13,W);
    const A=S("(()=>{const seen={},bad=[];for(const id of Object.keys(BALLS))for(let r=2;r<=13;r++)for(const f of [undefined,5,17]){const s=BALLART.get(id,r,f);if(s.width!==2*r+1){bad.push(id+r);continue;}const d=s.getContext('2d').getImageData(0,0,s.width,s.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;if(n<Math.PI*r*r*.8)bad.push(id+'/'+r+'/'+n);if(r===10&&f===undefined)seen[id]=s.toDataURL();}return{bad,distinct:new Set(Object.values(seen)).size,ids:Object.keys(seen).length};})()");
    ok('the sphere painter works under jsdom: every ball at every size, still and rolling, and the six differ',A.bad.length===0&&A.distinct===6&&A.ids===6,A);
    ok('the roll turns the pattern (a rolling frame differs from the still pose) and still frames are kept, not repainted',S("BALLART.get('reactive',10,6).toDataURL()!==BALLART.get('reactive',10).toDataURL()&&BALLART.get('reactive',10,6)===BALLART.get('reactive',10,6)"));
    ok('none of the five moved pieces has a ball sprite: a moved id falls back to the house ball',S("bicon('seed')===bicon('house')&&gicon('seed')!==bicon('seed')"));
    s(THROW);ok('a thrown ball draws without error',errs.length===0);}
  ok('no page errors',errs.length===0,errs[0]);
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);
})();
