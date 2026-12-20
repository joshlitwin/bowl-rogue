var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Plays real runs of the game through the Pro shop counter in headless Chrome, with real touch (CDP), at 390x700 and 360x600 (review of the port,
// 8 December; docs/design/shop-final/REVIEW-port.md). Each game is thrown ball by ball through the page's own throw (straight down the middle,
// the needle stopped in the green); a game that would be lost is won by lowering its target at its last ball (logged). In each shop: a screenshot
// as it opens, a power dragged onto a pin (mid-drag and after), a piece too dear for the cash dragged and let go (it goes back), and on: a reload
// in the middle of the second shop, Undo in the third, the prize counter after a boss (the trophy then stands on the shelf), the level change
// (the window and palette follow the level), and a last shop with cash added and many pieces bought (gear shelf with +N, levelled pins).
// usage: node tools/counter-play.js [outdir]   (default /tmp/counter-play). Prints one line per step; exits 1 on a page error or a failed check.
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html');
const OUT=path.resolve(process.argv[2]||'/tmp/counter-play');fs.mkdirSync(OUT,{recursive:true});
const F=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource',ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+ff('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,400):''));if(!c)fails++;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const W=`${w}x${h}`;let shot=0;
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_|404/.test(m.text()))errs.push('console: '+m.text());});
    const snap=async name=>{const f=`${W}-${String(++shot).padStart(2,'0')}-${name}.png`;await p.screenshot({path:path.join(OUT,f)});return f;};
    const cdp=async()=>{p.cdp=await p.target().createCDPSession();};
    const T=(type,x,y)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[{x,y,id:1,radiusX:5,radiusY:5,force:1}]});
    const raf=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
    const tap=async sel=>{const a=await p.evaluate(s=>{const e=document.querySelector(s);if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},sel);if(!a)return false;await T('touchStart',a.x,a.y);await T('touchEnd');await sleep(250);return true;};
    // press a piece, drag to a rack spot (or the deck), read the readout; let go unless keep
    const drag=async(k,i,to,name,keep)=>{const a=await p.evaluate((k,i)=>{const e=document.querySelector('#shop .pc[data-k="'+k+'"][data-i="'+i+'"] img');if(!e)return null;const r=e.getBoundingClientRect();return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};},k,i);
      if(!a)return null;const f=await p.evaluate((k,to)=>{if(to==='deck'){const r=$('shopDeck').getBoundingClientRect();return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2+36)};}
        const e=document.querySelector('#shop .pc[data-k="rack"][data-i="'+to+'"] img').getBoundingClientRect();return{x:Math.round(e.left+e.width/2),y:Math.round(e.bottom-6+36-(k==='pow'?48:0))};},k,to);
      await T('touchStart',a.x,a.y);await raf();for(let s=1;s<=10;s++){await T('touchMove',Math.round(a.x+(f.x-a.x)*s/10),Math.round(a.y+(f.y-a.y)*s/10));await raf();}await sleep(80);
      const r=await p.evaluate(()=>({label:$('scHead').classList.contains('held')?($('scLabel').hidden?$('scSign').textContent:$('scLabel').textContent):null,cls:$('shopRead').className,scroll:document.documentElement.scrollHeight>innerHeight||scrollY>0}));
      if(name)r.png=await snap(name);if(!keep){await T('touchEnd');await sleep(450);}return r;};
    const state=()=>p.evaluate(()=>({game:run.game,cash:run.cash,stage,body:document.body.dataset.stage,shop:!$('shop').hidden,win:!$('win').hidden,claw:!$('claw').hidden,over:!$('over').hidden,intro:!$('intro').hidden,lenSheet:!$('lenSheet').hidden,
      troph:$('scTroph').style.display!=='none'?$('scTroph').width:0,undo:$('shopUndo').disabled,looks:run.looks&&run.looks.join(),win0:$('scWin').toDataURL().length}));
    // a whole game, ball by ball, through the page's throw; at the last ball, a game that can't be won gets its target lowered (logged)
    // each ball's line: the best of a grid of lines by the page's own sim and scoring (as tools/advancing-run-bot.js), thrown with a perfect release
    const play=async()=>{const r=await p.evaluate(()=>{let balls=0,lowered=null;
      const pick=()=>{const sr=startRange();let best=null;for(let sx=74;sx<=286;sx+=24)for(let ex=90;ex<=270;ex+=15)for(const bd of [-60,0,60]){if(sx<sr[0]||sx>sr[1])continue;
          const pins=g.pins.map(q=>Object.assign({},q,{vx:0,vy:0})),sm=newSim(pins,makePath(sx,ex,bd),1,bd/90);let k=0;while(!sm.done&&k++<3000)tick(sm);
          const sc=scoreAdv(pins.filter(q=>q.down),pins.filter(q=>!q.down),run.gear,{chain:g.chain||0,ball:g.frame+1,max:ballsLeftMax()}).score;if(!best||sc>best.sc)best={sc,L:[sx,ex,bd]};}return best?best.L:[180,180,0];};
      for(let k=0;k<40&&g&&g.mode==='aim'&&$('shop').hidden;k++){
        if(g.frame>=ballsLeftMax()-1&&total()<run.target){lowered=[run.target,total()];run.target=Math.max(1,total());}
        const L=pick();g.sx=L[0];g.ex=L[1];g.bx=(L[0]+L[1])/2+L[2]/2;fixBend();g.ready=true;g.phase=.25;throwBall();let j=0;while(g.sim&&!g.sim.done&&j++<4000)tick(g.sim);resolve();let q=0;while(g.mode==='step'&&q++<20)stepAnim(1);balls++;}
        if(g.mode==='over'||g.mode==='won')g.endWait=0;return{balls,total:total(),target:run.target,lowered,mode:g.mode};});
      for(let t=0;t<80;t++){const s=await state();if(s.win||s.over||s.shop||s.claw)break;await sleep(150);}return r;};
    await p.goto(GAME,{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>{try{localStorage.clear();}catch(e){}});await p.reload({waitUntil:'load'});await p.addStyleTag({content:CSS});await cdp();await sleep(500);
    if((await state()).lenSheet)await p.evaluate(()=>{const b=$('lenOpts').querySelector('button[data-n="4"]');if(b)b.click();});await sleep(300);
    for(let shop=1;shop<=6;shop++){
      let s=await state();if(s.intro){await p.evaluate(()=>{if($('introGo'))$('introGo').click();else $('intro').hidden=true;});await sleep(300);}
      const r=await play();s=await state();console.log(`${W} game ${s.game+1}: ${r.balls} balls, ${r.total} / ${r.target}${r.lowered?' (target lowered from '+r.lowered[0]+')':''}`);
      if(s.over){ok(`${W}: game ${s.game+1} lost: the run is over`,false);break;}
      await sleep(1200);s=await state();if(s.win){await snap(`win-game${s.game+1}`);await p.evaluate(()=>$('winNext').click());await sleep(600);s=await state();}
      if(s.claw){await snap('prize-counter');for(let t=0;t<30&&!(await p.evaluate(()=>$('claw').hidden));t++){
          await p.evaluate(()=>{const C=run.claw;if(!C.took){if(!CL||CL.mode==='idle')$('clawGo').click();return;}
            if((C.took.kind==='pin'||C.took.kind==='pow')&&!C.placed){const i=run.rack.findIndex(it=>C.took.kind==='pin'||pwOf(it).length<3);if(i>=0){clawPlace(i);return;}}$('clawGo').click();});await sleep(700);}
        await sleep(600);s=await state();}
      ok(`${W} shop ${shop}: open after game ${s.game+1}, level look ${s.body}`,s.shop,s);if(!s.shop)break;await sleep(400);
      await snap(`shop${shop}-open-${s.body}`);
      if(shop===3)ok(`${W} shop 3 (after the first boss): a trophy on the shelf`,s.troph>0,s);
      if(shop===4)ok(`${W} shop 4 (game 4, level 2): the counter in level 2's look (body stage night, the window redrawn)`,s.body==='night'&&s.stage==='night'&&s.win0!==p.__win0,s);p.__win0=s.win0;
      // a power onto a pin with room, if one is affordable
      const pw=await p.evaluate(()=>{const i=run.powOffers.findIndex(o=>!o.bought&&o.cost<=run.cash),to=run.rack.findIndex(it=>pwOf(it).length<3);return i>=0&&to>=0?{i,to,cash:run.cash,cost:run.powOffers[i].cost}:null;});
      if(pw){const r1=await drag('pow',pw.i,pw.to,`shop${shop}-drag-fit`);const c=await p.evaluate(()=>run.cash);
        ok(`${W} shop ${shop}: a power dragged onto a pin reads "Buy · $${pw.cost}" (or gold), and buys it`,/^Buy · \$\d+$/.test(r1.label)&&c===pw.cash-pw.cost&&!r1.scroll,{r1,c,pw});await snap(`shop${shop}-after-fit`);}
      // something too dear: drag it, the price struck, let go, it goes home
      const dear=await p.evaluate(()=>{const ks=[['pin',run.pinOffers],['pow',run.powOffers],['ball',run.ballOffers]];for(const [k,l] of ks){const i=l.findIndex(o=>!o.bought&&o.cost>run.cash);if(i>=0)return{k,i,cost:l[i].cost,cash:run.cash};}
        if(run.gearOffer&&!run.gearOffer.bought&&run.gearOffer.cost>run.cash)return{k:'gear',i:0,cost:run.gearOffer.cost,cash:run.cash};return null;});
      if(dear){const to=dear.k==='ball'||dear.k==='gear'?'deck':(dear.k==='pin'?2:3);const r2=await drag(dear.k,dear.i,to,`shop${shop}-cant-afford`);const c2=await p.evaluate(()=>run.cash);
        ok(`${W} shop ${shop}: a ${dear.k} at $${dear.cost} with $${dear.cash}: the price reads struck, let go and nothing is bought`,!!r2&&c2===dear.cash&&/poor|^$/.test(r2.cls)&&!r2.scroll,{r2,c2,dear});}
      if(shop===2){await p.reload({waitUntil:'load'});await p.addStyleTag({content:CSS});await cdp();await sleep(700);const s2=await state();await snap('shop2-after-reload');
        ok(`${W} shop 2: a reload in the middle of the shop opens the counter again as it was (cash, Undo off)`,s2.shop&&s2.cash===(await p.evaluate(()=>run.cash))&&s2.undo,s2);}
      if(shop===3&&pw){const pin=await p.evaluate(()=>{const i=run.pinOffers.findIndex(o=>!o.bought&&o.cost<=run.cash);return i>=0?{i,cash:run.cash}:null;});
        if(pin){await drag('pin',pin.i,7,'shop3-drag-pin');await snap('shop3-after-pin');await tap('#shopUndo');const u=await p.evaluate(()=>({cash:run.cash,undo:$('shopUndo').disabled}));await snap('shop3-after-undo');
          ok(`${W} shop 3: a pin placed, then Undo: the cash back, Undo off`,u.cash===pin.cash&&u.undo,u);}}
      if(shop===5){// many pieces: cash added, every gear bought over three rerolls, pins levelled where a copy is on offer, three-band pins
        await p.evaluate(()=>{run.cash+=150;showShop();});
        for(let rr=0;rr<4;rr++){await p.evaluate(()=>{for(let i=0;i<run.ballOffers.length;i++)shopBuyBall(i);shopBuyGear();run.pinOffers.forEach((o,i)=>{const t=run.rack.findIndex(it=>lvTarget(o,it));if(t>=0)shopPlacePin(i,t);});
          run.powOffers.forEach((o,i)=>{const t=run.rack.findIndex(it=>pwOf(it).length<3);if(t>=0)shopFitPow(i,t);});showShop();});await snap(`shop5-many-${rr}`);await p.evaluate(()=>{shopReroll();showShop();});}
        // a bought piece of gear is only replaced in the next shop, so rerolls give one: the rest of a long run's gear is added here (every third key)
        await p.evaluate(()=>{Object.keys(GEAR).filter((k,i)=>i%3===0&&gearFree(k)).forEach(k=>takeGear(run,k));applyKit();run.rack[3].lv=2;run.rack[6].lv=3;showShop();});
        const m=await p.evaluate(()=>({own:Object.keys(run.gear).filter(k=>run.gear[k]).length,shelf:document.querySelectorAll('#shop .own[data-own^="gear:"]').length,more:(document.querySelector('#shop .gmore')||{}).textContent||'',three:run.rack.filter(it=>pwOf(it).length===3).length}));
        await snap('shop5-many-final');ok(`${W} shop 5: many pieces: the gear shelf shows what fits and +N for the rest`,m.own<=m.shelf||m.more==='+'+(m.own-m.shelf),m);
        const r3=await drag('rack',6,2,'shop5-swap-L3');}
      if(shop===6)break;
      // on to the next game
      await tap('#shopNext');let s3=await state();if(s3.shop){const lbl=await p.evaluate(()=>$('shopNext').textContent);if(/Leave with nothing/.test(lbl)){await snap(`shop${shop}-leave-with-nothing`);}await tap('#shopNext');}
      await sleep(3200);}
    ok(`${W}: no page errors`,!errs.length,errs);await p.close();}
  await b.close();console.log(`${n} checks, ${fails} failed; shots in ${OUT}`);process.exit(fails?1:0);})().catch(e=>{console.error(e);process.exit(1);});
