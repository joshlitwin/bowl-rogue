var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Every name the Pro shop counter can show, at 390x700 and 360x600 in headless Chrome: nothing cut off (Josh: no ellipses, nothing clipped).
// Puts every pin kind, power, ball and piece of gear on the counter in turn (each pin in all three places), and checks each name tag, each name
// under a ring or ball, the readout while each piece is held (its name and price), the Next game button for every boss, and a four-figure tally.
// The fixture is tools/counter-fixture.js. usage: node tools/counter-names.js   (review of the port, 8 December)
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAME='file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html'),FIX=require('./counter-fixture.js');
const F=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource',ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
let n=0,fails=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x).slice(0,600):''));if(!c)fails++;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const W=`${w}x${h}`;const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(GAME+'?sf=1&look=rec',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await sleep(300);await p.evaluate(FIX);await sleep(300);
    const r=await p.evaluate(()=>{const cut=e=>e&&e.scrollWidth>e.clientWidth+.5;const bad=[];
      // the held readout: press a piece and move it up and away (no target), read the sign
      const ev=(type,x,y,t)=>(t||document.body).dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:9,pointerType:'touch',isPrimary:true,button:0}));
      const sign=(k,i)=>{const el=document.querySelector('#shop .pc[data-k="'+k+'"][data-i="'+i+'"]');if(!el)return;const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;
        ev('pointerdown',x,y,el);ev('pointermove',x+3,y-20);ev('pointermove',x+6,y-60);const s=$('scSign');if(cut(s))bad.push('held '+k+': '+s.textContent);ev('pointercancel',x+6,y-60);COUNTER.render();};
      const pin=t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}),pow=t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false});
      const finish=()=>{for(const a of document.querySelectorAll('#scHeld,#scHsh'))a.remove();};
      const kinds=Object.keys(PINS).filter(k=>k!=='plain');
      for(let s=0;s<3;s++)for(let j=0;j<kinds.length;j+=3){run.pinOffers=[0,1,2].map(k=>pin(kinds[(j+k+s)%kinds.length]));composeOffers();showShop();
        document.querySelectorAll('#shop .ntag').forEach(e=>{if(cut(e))bad.push('pin tag: '+e.textContent);});if(s===0){for(let i=0;i<3;i++)sign('pin',i);finish();}}
      const pws=Object.keys(POWERS);for(let j=0;j<pws.length;j+=3){run.powOffers=[0,1,2].map(k=>pow(pws[(j+k)%pws.length]));composeOffers();showShop();
        document.querySelectorAll('#shop .nm').forEach(e=>{if(cut(e))bad.push('power name: '+e.textContent);});for(let i=0;i<3;i++)sign('pow',i);finish();}
      const bs=Object.keys(BALLOFFERS);for(let j=0;j<bs.length;j+=2){run.ballOffers=[0,1].map(k=>{const t=bs[(j+k)%bs.length];return{kind:'ball',t,name:BALLOFFERS[t].name,text:BALLOFFERS[t].text,cost:BALLOFFERS[t].cost,bought:false};});composeOffers();showShop();
        document.querySelectorAll('#shop .nm').forEach(e=>{if(cut(e))bad.push('ball name: '+e.textContent);});for(let i=0;i<2;i++)sign('ball',i);finish();}
      // gear, beside the balls (9 December): its name under it, not cut, inside the counter, clear of the second ball's name
      for(const k of Object.keys(GEAR)){run.gearOffer={kind:'gear',t:k,name:GEAR[k].name,text:GEAR[k].text,cost:GEAR[k].cost,bought:false};composeOffers();showShop();
        const nms=[...document.querySelectorAll('#shop .nm')],g=nms[nms.length-1],sc=$('scScene').getBoundingClientRect(),gr=g&&g.getBoundingClientRect(),bn=nms[nms.length-2].getBoundingClientRect();
        const ink=e=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()];},gl=ink(g),bl=ink(nms[nms.length-2]);
        if(!g||g.textContent.replace(/\s/g,'')!==GEAR[k].name.replace(/\s/g,'')||cut(g)||gl.some(r=>r.right>sc.right-2||r.bottom>sc.bottom)||gl.some(a=>bl.some(c=>a.left<c.right&&c.left<a.right&&a.top<c.bottom&&c.top<a.bottom)))bad.push('gear name: '+GEAR[k].name);sign('gear',0);finish();}
      // the Next button for every boss and kind of game, and a four-figure tally with Won
      const nb=[];for(let gi=1;gi<TARGETS.length;gi++){run.game=gi-1;showShop();const x=$('shopNext').querySelector('.nx');if(cut(x)||cut($('shopNext')))nb.push([x.textContent,x.scrollWidth,x.clientWidth,getComputedStyle(x).fontSize]);}
      // the widest top bar: an 8-boss run (four bosses on show), every game's twist, a four-figure score over a four-figure target
      setRunLen(8);run.len=8;run.bosses=pickBosses();const tl=[];for(let gi=0;gi<TARGETS.length-1;gi++){run.game=gi;run.pay={t:1888,target:Math.max(1300,TARGETS[gi]),earn:13,extra:4,base:9};showShop();const R=$('shopResult');if(cut(R))tl.push([gi,R.textContent,R.scrollWidth,R.clientWidth]);}
      const tally=tl.length?tl:null;
      // the second-tap asks: Next with nothing bought ("Leave with nothing?") and New run ("Drop run?") fit their buttons
      run.game=3;run.bought=false;skipAsk=false;showShop();$('shopNext').click();$('shopNew').click();const cutB=e=>e.scrollWidth>e.clientWidth+.5||e.scrollHeight>e.clientHeight+.5||[...e.querySelectorAll('span')].some(cut);
      const asks=[$('shopNext'),$('shopNew')].filter(cutB).map(e=>e.textContent);shopNewAsk=false;$('shopNew').textContent='New run';$('shopNew').style.fontSize='';$('shopNew').classList.remove('ask');skipAsk=false;
      // the walkthrough's powers step frames COUNTER.at('dish'): the rings, their prices and their names (review: the frame ran through the names)
      showShop();const dr=COUNTER.at('dish'),pn=[...document.querySelectorAll('#shop .nm')].map(e=>e.getBoundingClientRect()).filter(q=>q.left>=dr.l-6&&q.right<=dr.l+dr.w+6),inDish=pn.length===3&&pn.every(q=>q.bottom<=dr.t+dr.h+.5&&q.top>=dr.t);
      return{asks,inDish,bad,nb,tally,ellipsis:[...document.querySelectorAll('#shop *')].filter(e=>getComputedStyle(e).textOverflow==='ellipsis'&&cut(e)).map(e=>e.id||e.className)};});
    ok(`${W}: every pin, power, ball and gear name shows whole on the counter, and whole in the readout while held`,!r.bad.length,r.bad);
    ok(`${W}: the Next game button shows every game's name whole`,!r.nb.length,r.nb);
    ok(`${W}: a four-figure tally and Won fit the top bar`,!r.tally,r.tally);
    ok(`${W}: nothing on the counter cut off by an ellipsis`,!r.ellipsis.length,r.ellipsis);
    ok(`${W}: the walkthrough's frame round the dish takes in the powers' names`,r.inDish);
    ok(`${W}: "Leave with nothing?" and "Drop run?" fit their buttons`,!r.asks.length,r.asks);
    ok(`${W}: no page errors`,!errs.length,errs);await p.close();}
  await b.close();console.log(`${n} checks, ${fails} failed`);process.exit(fails?1:0);})().catch(e=>{console.error(e);process.exit(1);});
