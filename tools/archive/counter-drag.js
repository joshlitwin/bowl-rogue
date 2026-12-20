var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Pro shop counter in headless Chrome with real touch input (CDP Input.dispatchTouchEvent), at 390x700 and 360x600, DPR 3 (docs/design/shop-final/PORT.md
// section 6): the faint landing rings while a piece is held (gold under the pin a copy would level up, none under a full pin), the Place ghost, Fit
// previewed on the hovered pin only, Full and back home, the ball and gear slots, Swap, Undo, the readout and the cash in view the whole time,
// nothing scrolling; Josh's drop-lab picks (9 December): a drop lands on the pin under the finger (its body or its foot), the top bar says where a
// piece can go when it is over nothing, Sell on a power's card (tap a ring, then Sell), the gear beside the balls; the counter in all four level looks; a 6- and an 8-boss top bar that fits. The fixture is tools/counter-fixture.js.
// Real touch on an iPhone (iOS Safari, the home-screen app's safe areas) is not covered. usage: node tools/counter-drag.js   env SHOTS=<dir> saves stills
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html'),FIX=require('./counter-fixture.js'),SHOTS=process.env.SHOTS||'';if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
const F=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource',ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,300):''));if(!c)fails++;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  async function open(w,h,q){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(GAME+'?sf=1'+(q||''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(300);await p.evaluate(FIX);await sleep(400);
    p.cdp=await p.target().createCDPSession();p.w=w;p.h=h;return p;}
  const T=(p,type,x,y)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'||type==='touchCancel'?[]:[{x,y,id:1,radiusX:5,radiusY:5,force:1}]});
  const raf=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
  const piece=(p,k,i)=>p.evaluate((k,i)=>{const e=document.querySelector(k==='ring'?'#shopInfo .pc[data-k="ring"][data-j="'+i+'"] img':'#shop .pc[data-k="'+k+'"][data-i="'+i+'"] img');if(!e)return null;const r=e.getBoundingClientRect();return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2),bx:Math.round(r.left+r.width/2),by:Math.round(r.bottom),fy:Math.round(r.top+r.height*.4)};},k,i);
  // where the finger goes: on a rack pin's body (a drop lands on the pin under the finger), the middle of the rack, or a point
  const finger=async(p,kind,to)=>{if(to[0]==='spot'){const s=await piece(p,'rack',to[1]);return{x:s.bx,y:s.fy};}if(to[0]==='xy')return{x:to[1],y:to[2]};
    return p.evaluate(()=>{const r=$('shopDeck').getBoundingClientRect();return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};});};
  const tapAt=async(p,sel)=>{const u=await p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;const r=e.getBoundingClientRect();return{x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2)};},sel);if(!u)return false;
    await T(p,'touchStart',u.x,u.y);await T(p,'touchEnd');await sleep(300);return true;};
  async function hold(p,k,i,to){const a=await piece(p,k,i);await T(p,'touchStart',a.x,a.y);await raf(p);await T(p,'touchMove',a.x+4,a.y+6);await raf(p);await T(p,'touchMove',a.x+8,a.y+10);await raf(p);
    const f=to?await finger(p,k,to):{x:a.x+10,y:Math.max(4,a.y-140)};for(let s=1;s<=8;s++){await T(p,'touchMove',Math.round(a.x+8+(f.x-a.x-8)*s/8),Math.round(a.y+10+(f.y-a.y-10)*s/8));await raf(p);}await sleep(60);
    return p.evaluate(()=>{const v=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.top>=0&&r.bottom<=innerHeight&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none';};
      return{label:$('scHead').classList.contains('held')?($('scLabel').hidden?$('scSign').textContent:$('scLabel').textContent):null,cls:$('shopRead').className,hold:__sf.hold(),ghost:__sf.ghost(),tgt:__sf.target()&&{kind:__sf.target().kind,i:__sf.target().i},
        readoutIn:v($('shopRead')),cashIn:v($('shopCash')),scroll:document.documentElement.scrollHeight>innerHeight||scrollY>0,
        pvtop:$('scPvtop').style.display==='block'?$('scPvtop').style.transform:null,fitOn:(()=>{const rk=[...document.querySelectorAll('#shop .pc[data-k="rack"] img')];return rk.map((e,i)=>e.src===counterPin(run.rack[+e.parentNode.dataset.i].t,pwOf(run.rack[+e.parentNode.dataset.i]))?-1:+e.parentNode.dataset.i).filter(i=>i>=0);})()};});}
  const let_go=async(p,how='touchEnd')=>{await T(p,how);await sleep(450);};
  // a crop of the lit canvas round a rack spot: does it hold faint-ring pixels? (the lit layer only holds the faint rings)
  const litAt=(p,i)=>p.evaluate(i=>{const cv=$('scLit'),q=cv.getContext('2d'),L=__sf.L,s=L.spots[i],x=Math.round((s.x-L.fx)/2),y=Math.round((s.y-L.fy)/2)-2,d=q.getImageData(x-14,y-6,28,12).data;let c=0;for(let k=3;k<d.length;k+=4)if(d[k])c++;
    const f=FLOORS[stage],hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const A=hx(a),B=hx(b);return A.map((v,i)=>Math.round(v*k+B[i]*(1-k)));},G=mix('#ffd866',f.base,.5);   // the faint gold, as the counter mixes it
    let gold=0;for(let k=0;k<d.length;k+=4)if(d[k+3]&&d[k]===G[0]&&d[k+1]===G[1]&&d[k+2]===G[2])gold++;return{px:c,gold};},i);
  for(const [w,h] of [[390,700],[360,600]]){const W=`${w}x${h}`;
    {const p=await open(w,h,'&look=rec');
      let r=await hold(p,'pin',0,null);const lv=await litAt(p,4),pl=await litAt(p,2);
      ok(`${W}: a held Runner copy over the window: faint rings under the pins, gold under the Runner it would level up, the top bar says "Drop it on a pin", the cash in view`,lv.gold>4&&pl.px>4&&pl.gold===0&&r.label==='Drop it on a pin'&&r.readoutIn&&r.cashIn&&!r.scroll,{lv,pl,r});
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-held.png`});await let_go(p,'touchCancel');
      {const s5=await piece(p,'rack',4);
        r=await hold(p,'pin',0,['xy',s5.bx,s5.fy]);ok(`${W}: the Runner copy with the finger on the 5 pin's body: "Level up · $6" there`,r.label==='Level up · $6'&&r.tgt.i===4,r);
        if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-levelup-body.png`});await let_go(p,'touchCancel');
        const s7=await piece(p,'rack',6);r=await hold(p,'pin',0,['xy',s7.bx,s7.by-4]);ok(`${W}:   the finger on the 7 pin's foot (nothing in front of it): "Buy · $6" there`,r.label==='Buy · $6'&&r.tgt.i===6,r);await let_go(p,'touchCancel');
        r=await hold(p,'pin',0,['xy',s5.bx,s5.by+36]);ok(`${W}:   the finger 36 px under its foot ("aiming low", the old way): the headpin under the finger is the target`,r.tgt&&r.tgt.i===0,r);await let_go(p,'touchCancel');}
      r=await hold(p,'pin',1,['spot',2]);ok(`${W}: over a bare plain pin: "Buy · $4", the Huddle ghosted in the spot`,r.label==='Buy · $4'&&!!r.ghost&&r.tgt.i===2,r);
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-place.png`});
      await let_go(p);ok(`${W}: let go: bought, Undo lit`,await p.evaluate(()=>run.rack[2].t==='huddle'&&run.cash===21&&!$('shopUndo').disabled));
      const u=await p.evaluate(()=>{const r=$('shopUndo').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};});await T(p,'touchStart',u.x,u.y);await T(p,'touchEnd');await sleep(300);
      ok(`${W}: a tap on Undo puts it back`,await p.evaluate(()=>run.rack[2].t==='plain'&&run.cash===25&&$('shopUndo').disabled));
      r=await hold(p,'pow',0,['spot',2]);ok(`${W}: a power over a pin: "Buy · $5", the pin shown with the band on it (only that pin), faint rings under every pin with room`,r.label==='Buy · $5'&&!!r.pvtop&&r.fitOn.join()==='2'&&r.hold.ok.length===10,r);
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-fit.png`});
      const f2=await finger(p,'pow',['spot',4]);await T(p,'touchMove',f2.x,f2.y);await raf(p);r=await p.evaluate(()=>({fitOn:[...document.querySelectorAll('#shop .pc[data-k="rack"] img')].filter(e=>e.src!==counterPin(run.rack[+e.parentNode.dataset.i].t,pwOf(run.rack[+e.parentNode.dataset.i]))).map(e=>+e.parentNode.dataset.i),cls:$('shopRead').className}));
      ok(`${W}:   moved over the Runner (two bands): only the Runner shows the band now, the readout gold (a third band)`,r.fitOn.join()==='4'&&/gold/.test(r.cls),r);
      await let_go(p,'touchCancel');
      await p.evaluate(()=>{run.rack[4].pw.push('spark');showShop();});r=await hold(p,'pow',0,['spot',4]);const full=await litAt(p,4);
      ok(`${W}: over a full pin: "No room", no faint ring under it`,r.label==='No room'&&full.px===0,{r,full});await let_go(p);
      ok(`${W}:   let go: back home, nothing bought`,await p.evaluate(()=>run.cash===25&&!run.powOffers[0].bought&&pwOf(run.rack[4]).length===3));
      await p.evaluate(()=>{run.rack[4].pw.pop();showShop();});
      r=await hold(p,'ball',0,['deck']);ok(`${W}: a ball over the rack: "Buy · $6", its slot in the near corner the target`,r.label==='Buy · $6'&&r.tgt.kind==='slot',r);await let_go(p);
      await p.evaluate(()=>{run.ballStock=['small'];run.ballOffers=[{kind:'ball',t:'small',name:BALLOFFERS.small.name,text:BALLOFFERS.small.text,cost:BALLOFFERS.small.cost,bought:false}];composeOffers();showShop();});   // one ball slot since 10 December: the second ball is on the next shelf
      r=await hold(p,'ball',0,['deck']);ok(`${W}: the second ball: "Replace · $5 +$3" (the first pays back half)`,r.label==='Replace · $5 +$3',r);await let_go(p,'touchCancel');
      ok(`${W}: the gear stands beside the balls on their rail`,await p.evaluate(()=>{const g=document.querySelector('#shop .pc[data-k="gear"]').getBoundingClientRect(),b=document.querySelector('#shop .pc[data-k="ball"][data-i="0"]').getBoundingClientRect();return g.left>=b.right-4&&Math.abs(g.top-b.top)<40&&!document.querySelector('#shop .case');}));
      r=await hold(p,'gear',0,['deck']);ok(`${W}: gear over the rack: "Buy · $5", its place on the gear shelf the target`,r.label==='Buy · $5'&&r.tgt.kind==='slot',r);await let_go(p);
      ok(`${W}:   bought: on the shelf by the rack`,await p.evaluate(()=>run.gear.net&&!!document.querySelector('#shop .own[data-own="gear:net"] img')));
      const c=await piece(p,'rack',4);await T(p,'touchStart',c.x,c.y);await T(p,'touchEnd');await sleep(300);
      ok(`${W}: a tap on a rack pin opens its card with its powers as rings`,await p.evaluate(()=>!$('shopInfo').hidden&&$('shopInfo').querySelectorAll('.pc[data-k="ring"]').length===2));
      ok(`${W}:   no Sell until a ring is tapped`,await p.evaluate(()=>!$('shopInfo').querySelector('.rsell')));
      await tapAt(p,'#shopInfo .pc[data-k="ring"][data-j="1"]');
      ok(`${W}:   a tapped ring: "Head start", its rule, and "Sell +$3" beside them, all inside the card and the screen`,await p.evaluate(()=>{const b=$('shopInfo').querySelector('.rsell'),c=$('shopInfo').getBoundingClientRect(),r=b&&b.getBoundingClientRect();
        return !!b&&b.textContent==='Sell +$3'&&/^Head start /.test($('shopInfo').querySelector('.rinfo').textContent)&&r.left>=c.left&&r.right<=c.right&&r.bottom<=c.bottom&&c.bottom<=innerHeight&&document.documentElement.scrollHeight<=innerHeight;}));
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-sell.png`});await tapAt(p,'#shopInfo .rsell');
      ok(`${W}:   a tap on Sell: Head start off the Runner, +$3, the card still open on it`,await p.evaluate(()=>pwOf(run.rack[4]).join()==='quick'&&run.cash===17&&!$('shopInfo').hidden&&$('shopInfo').querySelectorAll('.pc[data-k="ring"]').length===1),await p.evaluate(()=>[pwOf(run.rack[4]),run.cash,$('shopInfo').hidden,$('shopInfo').textContent]));
      await tapAt(p,'#shopInfo .x');
      r=await hold(p,'rack',8,['spot',2]);ok(`${W}: a rack pin over another: "Trade places"`,r.label==='Trade places'&&r.tgt.i===2,r);await let_go(p);
      ok(`${W}:   swapped`,await p.evaluate(()=>run.rack[2].t==='target'));
      ok(`${W}: no page errors`,!p.errs.length,p.errs);await p.close();}
    // the four level looks: the window from the level's backdrop, the rack's floor in its colours
    for(const st of ['rec','night','computer','arrival']){const p=await open(w,h,'&look='+st);
      const r=await p.evaluate(()=>{const f=FLOORS[stage],cv=$('scBg'),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const B=hex(f.base);let k=0;
        for(let i=0;i<d.length;i+=4)if(d[i]===B[0]&&d[i+1]===B[1]&&d[i+2]===B[2])k++;const w=$('scWin');return{stage,body:document.body.dataset.stage,base:k,win:w.width>0&&w.height>0,scroll:document.documentElement.scrollHeight>innerHeight};});
      ok(`${W} ${st}: the counter in the level's look (its window, its floor)`,r.stage===st&&r.body===st&&r.base>500&&r.win&&!r.scroll,r);
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}-${st}.png`});await p.close();}
    // a 6- and an 8-boss run: the top bar's bosses (a window of four), the twist and the tally fit beside the cash
    for(const len of [6,8]){const p=await open(w,h,'');
      const r=await p.evaluate(len=>{setRunLen(len);run.len=len;run.bosses=pickBosses();showShop();const R=$('shopResult');return{n:R.querySelectorAll('.bosses button').length,fit:R.scrollWidth<=R.clientWidth,bosses:run.bosses.length};},len);
      ok(`${W}: a ${len}-boss run: four bosses on show and the top bar fits`,r.n===4&&r.fit&&r.bosses===len,r);await p.close();}}
  // the box off the page's origin (review, 8 December): wider than 480 the counter is centred, and a home-screen app on an iPhone pads it by the
  // safe areas (here 47 px at the top, as on a notched phone). A drag must still land where the finger is.
  for(const [w,h,pad] of [[820,1180,0],[1280,800,0],[390,844,47]]){const p=await open(w,h,'&look=rec');
    if(pad){await p.addStyleTag({content:`#shop.sheet{padding-top:${pad}px!important}`});await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));});await sleep(300);}
    const r=await hold(p,'pow',0,['spot',2]);const x0=await p.evaluate(()=>Math.round($('shop').firstElementChild.getBoundingClientRect().left)),y0=await p.evaluate(()=>Math.round($('shop').firstElementChild.getBoundingClientRect().top));
    ok(`${w}x${h}${pad?' with a '+pad+' px safe area':''} (the box at ${x0},${y0}): a power held over pin 3 reads "Buy · $5" and fits there`,r.label==='Buy · $5'&&r.tgt&&r.tgt.i===2,r);
    await let_go(p);ok(`   let go: bought on pin 3`,await p.evaluate(()=>run.rack[2].pw.join()==='lantern'&&run.cash===20));
    ok(`   no page errors`,!p.errs.length,p.errs);await p.close();}
  await b.close();console.log(`${n} checks, ${fails} failed`);process.exit(fails?1:0);})().catch(e=>{console.error(e);process.exit(1);});
