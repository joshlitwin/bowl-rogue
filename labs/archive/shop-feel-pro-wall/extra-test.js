// Extra paths not in the section 3 list: card ring into the wall's Sell, a third power (art fallback), Full, Reroll, Next game, the log text.
// usage: node labs/shop-feel-pro-wall/extra-test.js
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer'),path=require('path');
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
await p.setViewport({width:390,height:700,deviceScaleFactor:3,hasTouch:true,isMobile:true});await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));await new Promise(r=>setTimeout(r,300));
const cdp=await p.target().createCDPSession();const raf=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));const sl=ms=>new Promise(r=>setTimeout(r,ms));
const T=async(type,x,y)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});await raf();};
const drag=async(a,bb,n=16)=>{await T('touchStart',a.x,a.y);for(let k=1;k<=n;k++)await T('touchMove',a.x+(bb.x-a.x)*k/n,a.y+(bb.y-a.y)*k/n);};
const lab=()=>p.evaluate(()=>__sf.target()&&__sf.target().label);
let sp=await p.evaluate(()=>__sf.spots());const out=[];
// 1. open the Runner's card (spot 6), drag Head start into the wall's Sell
await T('touchStart',sp.pins[5].x,sp.pins[5].y-40);await T('touchEnd');
const ring=await p.evaluate(()=>{const e=document.querySelector('#card .pc[data-ring="head"]').getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height/2};});
await drag(ring,{x:sp.sell.l+sp.sell.w/2,y:sp.sell.t+sp.sell.h/2+36});out.push(['ring → wall Sell',await lab(),await p.evaluate(()=>__sf.target().where)]);
await p.screenshot({path:'/tmp/sf-pro-wall/mid-sell-wall-390x700.png'});
await T('touchEnd');await sl(250);out.push(['cash after sell',await p.evaluate(()=>__sf.S.cash)]);
// 2. Fit Lantern onto the Runner (now 1 power) then Bomb onto it (third: gold ring, art falls back), then Slow → Full
sp=await p.evaluate(()=>__sf.spots());const pw=i=>({x:sp.home['pow'+i].l+sp.home['pow'+i].w/2,y:sp.home['pow'+i].t+sp.home['pow'+i].h/2});const band={x:sp.pins[5].x,y:sp.pins[5].band+36};
await drag(pw(0),band);out.push(['Lantern onto Runner',await lab()]);await T('touchEnd');await sl(150);
await drag(pw(1),band);out.push(['Bomb onto Runner (third)',await lab()]);await p.screenshot({path:'/tmp/sf-pro-wall/mid-fit-third-390x700.png'});await T('touchEnd');await sl(150);
await drag(pw(2),band);out.push(['Slow onto a full Runner',await lab(),await p.evaluate(()=>__sf.target().bad)]);await T('touchEnd');await sl(250);
out.push(['Runner powers',await p.evaluate(()=>__sf.S.rack[5].pw.join(','))]);
// 3. Reroll, Undo, Next game
const c0=await p.evaluate(()=>__sf.S.cash);await p.click('#roll');await sl(50);out.push(['reroll cash',c0,'→',await p.evaluate(()=>__sf.S.cash),'undo enabled',await p.evaluate(()=>!document.getElementById('undo').disabled)]);
await p.click('#next');await sl(50);out.push(['next game cash',await p.evaluate(()=>__sf.S.cash),'undo enabled',await p.evaluate(()=>!document.getElementById('undo').disabled)]);
// 4. the log
await p.click('#logBtn');await sl(50);const txt=await p.evaluate(()=>document.getElementById('logText').value);
await p.click('#notThis');await sl(30);await p.screenshot({path:'/tmp/sf-pro-wall/log-390x700.png'});
console.log(out.map(o=>o.join(' | ')).join('\n'));console.log('--- log ---\n'+txt);console.log(errs.length?'ERRORS '+errs.join(' | '):'no page errors');await b.close();})();
