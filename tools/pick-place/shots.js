// Shots of the pick-and-place lab (labs/pick-place/): a shop pin picked (words on your pins), a pair shown before the second tap, the prize
// counter with a won pin. Fails on page errors or scrolling. usage: OUT=/tmp/pp node tools/pick-place/shots.js
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),lab=path.join(root,'labs/pick-place/index.html'),OUT=path.resolve(process.env.OUT||'/tmp/pp');fs.mkdirSync(OUT,{recursive:true});
const SETUP=`const e0=$('intro');if(e0)e0.hidden=true;$('lenSheet').hidden=true;run.cash=40;run.game=1;run.rack[3]=newItem('bomb');run.rack[5]=Object.assign(newItem('slow'),{t2:'tall',lv2:1});run.rack[7]=newItem('lantern');rollOffers();composeOffers();`;
const tapJS=`window.__tap=async el=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const rc=el.getBoundingClientRect(),x=rc.left+rc.width/2,y=rc.top+rc.height*.6;el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:7,clientX:x,clientY:y,isPrimary:true}));await w(40);el.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:7,clientX:x,clientY:y,isPrimary:true}));await w(350);};`;
const STEPS={
  picked:`run.pinOffers[0]=Object.assign({},run.pinOffers[0],{t:'bomb',cost:4,bought:false});run.pinOffers[1]=Object.assign({},run.pinOffers[1],{t:'shield',cost:5,bought:false});showShop();await new Promise(r=>setTimeout(r,500));await __tap(document.querySelector('#shop .pc[data-k="pin"][data-i="1"]'));`,
  shown:`run.pinOffers[1]=Object.assign({},run.pinOffers[1],{t:'shield',cost:5,bought:false});showShop();await new Promise(r=>setTimeout(r,500));await __tap(document.querySelector('#shop .pc[data-k="pin"][data-i="1"]'));await __tap(document.querySelector('#shop .pc[data-k="rack"][data-i="7"]'));`,
  swap:`showShop();await new Promise(r=>setTimeout(r,500));await __tap(document.querySelector('#shop .pc[data-k="rack"][data-i="3"]'));await __tap(document.querySelector('#shop .pc[data-k="rack"][data-i="0"]'));`,
  lantern:`run.pinOffers[0]=Object.assign({},run.pinOffers[0],{t:'lantern',cost:5,bought:false});showShop();await new Promise(r=>setTimeout(r,500));await __tap(document.querySelector('#shop .pc[data-k="pin"][data-i="0"]'));await __tap(document.querySelector('#shop .pc[data-k="rack"][data-i="7"]'));`,
  prize:`run.claw={prizes:[{kind:'pin',t:'tall',lv:1},{kind:'pin',t:'bomb',lv:1},{kind:'pin',t:'glass',lv:1}],shook:false,took:{kind:'pin',t:'tall',lv:1},placed:false,done:false};showClaw();`,
};
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});let bad=0;
  for(const [w,h] of [[390,700],[360,600]])for(const [name,code] of Object.entries(STEPS)){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
    await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
    const err=[];p.on('pageerror',e=>err.push(e.message));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto('file://'+lab+'?new=1');await new Promise(r=>setTimeout(r,1200));
    const x=await p.evaluate(`(async()=>{try{${tapJS}${SETUP}${code}}catch(e){return String(e)}return ''})()`);await new Promise(r=>setTimeout(r,700));
    const o=await p.evaluate(n=>{const o=[];if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls');const ch=[...document.querySelectorAll('.hchip')].map(e=>e.textContent);
      if(n==='picked'&&!ch.some(t=>/Pair|Level up|Replace/.test(t)))o.push('no word chips: '+ch.join('|'));if(n==='lantern'){const vis=[...document.querySelectorAll('.hchip')].filter(e=>e.style.visibility!=='hidden');if(vis.length!==1)o.push(vis.length+' words showing, want 1');if(!/Level up/.test($('shopNext').textContent))o.push('main button is not the move: '+$('shopNext').textContent);const c=$('shopInfo').getBoundingClientRect(),p=document.querySelector('#shop .pc[data-k="pin"][data-i="0"]').getBoundingClientRect();if(!$('shopInfo').hidden&&c.top<p.bottom-2)o.push('card covers the picked pin');}if(n==='prize'&&!ch.length)o.push('no chips on the prize counter');return o;},name);
    if(x)o.push(x);if(o.length||err.length){bad++;console.log(`FAIL ${w}x${h} ${name}: ${o.concat(err).join('; ')}`);}
    await p.screenshot({path:`${OUT}/${w}-${name}.png`});await p.close();}
  await b.close();console.log(bad?bad+' failing':'all clear; screenshots in '+OUT);process.exit(bad?1:0);})();
