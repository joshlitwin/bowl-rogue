var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Moving pins in the shop (3 December), on the Pro shop counter (8 December): a tap only reads a pin (its card); a drag from one pin onto another swaps them
// (the readout says Swap while it is held); a shop pin dropped onto one of yours buys at once (the readout says Place or Replace first; Undo takes it back).
// Headless Chrome with mouse pointer events at 390x700 and 360x600. Real touch is not exercised; a phone's touch drag is the same pointer events, but check it in hand.
// usage: node tools/drag-pins-test.js
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const game=path.join(__dirname,'../labs/advancing-ten-pin/index.html');let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+JSON.stringify(x):''));if(!c)fails++;};
const KIT=`var play=function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}};
run.rack[0]=Object.assign(newItem('crown'),{pw:[]});run.rack[9]=Object.assign(newItem('anchor'),{pw:[]});run.bosses[0]='bolted';if(!$('intro').hidden)$('introGo').click();g.frames[0].balls.push(TARGETS[run.game]);play(1);$('winNext').click();`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+game);await sleep(400);
    await p.evaluate(KIT);await sleep(500);await p.evaluate(()=>{window.__ok9=()=>{const t=window.__sf?__sf.target():null;return !window.__sf||!!(t&&t.i===9);};});
    // a rack pin: its body's centre (to press) and where a finger drops on it (a drop lands on the pin under the finger, 9 December: its body)
    const at=i=>p.evaluate(i=>{const r=document.querySelector('#shop .pc[data-k="rack"][data-i="'+i+'"] img').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6,bx:r.left+r.width/2,by:r.top+r.height*.4};},i);
    const rack=()=>p.evaluate(()=>run.rack.map(it=>it.t));const before=await rack();
    const drag=async(a,z,steps=12)=>{await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=steps;s++)await p.mouse.move(a.x+(z.x-a.x)*s/steps,a.y+(z.y-a.y)*s/steps);};
    let a=await at(0),z=await at(9);await p.mouse.click(a.x,a.y);await sleep(150);await p.mouse.click(z.x,z.y);await sleep(150);
    ok(`${w}x${h}: tapping one pin then another only reads them (the second's card is open)`,JSON.stringify(await rack())===JSON.stringify(before)&&await p.evaluate(()=>!$('shopInfo').hidden&&COUNTER.card().k==='rack'&&COUNTER.card().i===9));
    a=await at(0);z=await at(9);await drag(a,{x:z.bx,y:z.by});
    ok(`${w}x${h}: mid-drag the pin is in hand, the readout says Trade places, and the 10 pin is the target`,await p.evaluate(()=>!!$('scHeld')&&$('scLabel').textContent==='Trade places'&&$('shopInfo').hidden&&__ok9()),await p.evaluate(()=>$('scLabel').textContent));
    await p.mouse.up();await sleep(300);const after=await rack();
    ok(`${w}x${h}: dragging the headpin onto the 10 pin swaps them`,after[0]===before[9]&&after[9]===before[0],[after[0],after[9]]);
    ok(`${w}x${h}: the piece in hand is gone and nothing else moved`,await p.evaluate(()=>!$('scHeld'))&&after.slice(1,9).join()===before.slice(1,9).join());
    a=await at(3);await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(a.x+4,a.y+3);await p.mouse.up();await sleep(150);
    ok(`${w}x${h}: a few pixels of wobble is still a tap`,JSON.stringify(await rack())===JSON.stringify(after)&&await p.evaluate(()=>!$('shopInfo').hidden&&COUNTER.card().i===3));
    a=await at(5);await drag(a,{x:a.x+30,y:a.y-260},8);await p.mouse.up();await sleep(400);
    ok(`${w}x${h}: a drag let go away from the pins moves nothing`,JSON.stringify(await rack())===JSON.stringify(after));
    // a shop pin dropped on a special pin: Replace (the readout says it first); on a plain pin: Place. Each buys at once, Undo takes it back
    await p.evaluate(()=>{run.cash=99;run.rack[4]=Object.assign(newItem('glass'),{pw:[]});run.pinOffers=['huddle','crowd','runner'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();showShop();});await sleep(200);
    const shopPin=i=>p.evaluate(i=>{const r=document.querySelector('#shop .pc[data-k="pin"][data-i="'+i+'"] img').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};},i);
    a=await shopPin(0);z=await at(4);await drag(a,{x:z.bx,y:z.by});const lab=await p.evaluate(()=>$('scLabel').textContent);
    ok(`${w}x${h}: a shop pin held over a special pin: the readout says "Replace this pin · $N" and nothing is paid yet`,/^Replace this pin · \$\d+$/.test(lab)&&await p.evaluate(()=>run.rack[4].t==='glass'&&run.cash===99),lab);
    await p.mouse.up();await sleep(300);ok(`${w}x${h}: let go: the Huddle is there, paid once`,await p.evaluate(()=>run.rack[4].t==='huddle'&&run.cash===99-PINS.huddle.cost));
    await p.evaluate(()=>$('shopUndo').click());await sleep(200);ok(`${w}x${h}: Undo puts the Glass pin back`,await p.evaluate(()=>run.rack[4].t==='glass'&&run.cash===99&&!run.pinOffers[0].bought));
    const plainI=await p.evaluate(()=>run.rack.findIndex(it=>it.t==='plain'&&!pwOf(it).length));a=await shopPin(1);z=await at(plainI);await drag(a,{x:z.bx,y:z.by});const lab2=await p.evaluate(()=>$('scLabel').textContent);await p.mouse.up();await sleep(300);
    ok(`${w}x${h}: onto a bare plain pin the readout says Buy, and it goes in`,/^Buy · \$\d+$/.test(lab2)&&await p.evaluate(i=>run.rack[i].t==='crowd',plainI),lab2);
    ok(`${w}x${h}: no page errors`,errs.length===0,errs.slice(0,2));await p.close();}
  await b.close();console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();