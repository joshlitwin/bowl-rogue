// Moving pins in the shop (3 December): a tap only reads a pin (two taps used to swap them); a drag from one pin onto another swaps them;
// a bought pin tapped onto a special pin asks Replace first; since 5 December (round 3) a plain pin asks too (Place).
// Headless Chrome with mouse pointer events at 390x700 and 360x600. Real touch is not exercised; a phone's touch drag is the same pointer events, but check it in hand.
// usage: node tools/drag-pins-test.js
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const game=path.join(__dirname,'../labs/advancing-ten-pin/index.html');let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+JSON.stringify(x):''));if(!c)fails++;};
const KIT=`var play=function(n){for(let i=0;i<n&&g.mode==='aim';i++){g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);g.mode='settle';resolve();let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}};
run.rack[0]=Object.assign(newItem('crown'),{pw:[]});run.rack[9]=Object.assign(newItem('anchor'),{pw:[]});run.bosses[0]='bolted';if(!$('intro').hidden)$('introGo').click();g.frames[0].balls.push(TARGETS[run.game]);play(1);$('winNext').click();`;
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file://'+game);await new Promise(r=>setTimeout(r,400));
    await p.evaluate(KIT);await new Promise(r=>setTimeout(r,500));
    const at=i=>p.evaluate(i=>{const el=$('shopMap'),r=el.getBoundingClientRect(),hh=el._hit.find(x=>x.i===i);return{x:r.left+hh.x,y:r.top+hh.y};},i);
    const rack=()=>p.evaluate(()=>run.rack.map(it=>it.t));const before=await rack();
    let a=await at(0),z=await at(9);await p.mouse.click(a.x,a.y);await new Promise(r=>setTimeout(r,150));z=await at(9);await p.mouse.click(z.x,z.y);await new Promise(r=>setTimeout(r,150));
    ok(`${w}x${h}: tapping one pin then another only reads them`,JSON.stringify(await rack())===JSON.stringify(before)&&await p.evaluate(()=>sel===9));
    a=await at(0);z=await at(9);await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=12;s++)await p.mouse.move(a.x+(z.x-a.x)*s/12,a.y+(z.y-a.y)*s/12);
    ok(`${w}x${h}: mid-drag a ghost pin follows and the target is marked`,await p.evaluate(()=>!!document.querySelector('#shopMap canvas.dragpin')&&!!document.querySelector('#shopMap .spot.drop[data-i="9"]')));
    await p.mouse.up();await new Promise(r=>setTimeout(r,200));const after=await rack();
    ok(`${w}x${h}: dragging the headpin onto the 10 pin swaps them`,after[0]===before[9]&&after[9]===before[0],[after[0],after[9]]);
    ok(`${w}x${h}: the ghost is gone and nothing else moved`,await p.evaluate(()=>!document.querySelector('#shopMap canvas.dragpin'))&&after.slice(1,9).join()===before.slice(1,9).join());
    a=await at(3);await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(a.x+4,a.y+3);await p.mouse.up();await new Promise(r=>setTimeout(r,150));
    ok(`${w}x${h}: a few pixels of wobble is still a tap`,JSON.stringify(await rack())===JSON.stringify(after)&&await p.evaluate(()=>sel===3));
    a=await at(5);await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=8;s++)await p.mouse.move(a.x+s*4,a.y-s*30);await p.mouse.up();await new Promise(r=>setTimeout(r,150));
    ok(`${w}x${h}: a drag let go away from the pins moves nothing`,JSON.stringify(await rack())===JSON.stringify(after));
    await p.evaluate(()=>{pending={kind:'pow',t:'quick',name:'Quick growth',text:'',cost:0};showShop();});a=await at(1);z=await at(2);
    await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=10;s++)await p.mouse.move(a.x+(z.x-a.x)*s/10,a.y+(z.y-a.y)*s/10);await p.mouse.up();await new Promise(r=>setTimeout(r,150));
    const r2=await rack();ok(`${w}x${h}: while placing a power, a drag doesn't move pins`,r2[1]===after[1]&&r2[2]===after[2]);
    // buying a pin over a special pin asks first (3 December)
    await p.evaluate(()=>{pending=null;sel=null;REPL=null;run.cash=99;run.rack[4]=Object.assign(newItem('glass'),{pw:[]});run.pinOffers=['huddle','crowd','runner'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));composeOffers();showShop();});
    const buy=async t=>{await p.evaluate(t=>{const i=run.offers.findIndex(o=>o.kind==='pin'&&o.t===t);document.querySelector('#shop .offer[data-oi="'+i+'"]').click();},t);await new Promise(r=>setTimeout(r,150));};
    await buy('huddle');a=await at(4);await p.mouse.click(a.x,a.y);await new Promise(r=>setTimeout(r,150));
    ok(`${w}x${h}: a bought pin tapped onto a special pin doesn't replace it yet; Replace shows with that pin's card`,await p.evaluate(()=>run.rack[4].t==='glass'&&!!$('shopRepl')&&/Glass/.test($('shopInfo').textContent)&&pending&&pending.t==='huddle'));
    await p.evaluate(()=>$('shopRepl').click());await new Promise(r=>setTimeout(r,150));
    ok(`${w}x${h}: Replace puts it there`,await p.evaluate(()=>run.rack[4].t==='huddle'&&!pending));
    await buy('crowd');const plainI=await p.evaluate(()=>run.rack.findIndex(it=>it.t==='plain'));a=await at(plainI);await p.mouse.click(a.x,a.y);await new Promise(r=>setTimeout(r,150));
    // 5 December shop re-test (round 3): a plain pin asks too, Place $N (it used to go straight in)
    ok(`${w}x${h}: onto a plain pin it asks first (Place), then goes in`,await p.evaluate(i=>run.rack[i].t==='plain'&&REPL===i&&/^Place/.test($('shopRepl').textContent),plainI)&&await p.evaluate(i=>{$('shopRepl').click();return run.rack[i].t==='crowd'&&!pending;},plainI));
    ok(`${w}x${h}: no page errors`,errs.length===0,errs.slice(0,2));await p.close();}
  await b.close();console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
