var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// 16 December, 20:17 (Josh's screen recording): dragging the won pin from the prize machine's pedestal onto the rack made the machine jump up and down
// (the card changed height each time the target came and went), the target flickered, and the held pin stood beside the one shown in the spot.
// This drags the pin in small steps across the rack in headless Chrome at both phone sizes (mouse events, not real touch) and checks:
// the machine's panel never moves, the target changes only a few times, a held pin on its target is faded onto the spot, and letting go leaves Place on the card.
// Also: trading places on your own pins in the shop needs no confirm (drag and tap).
// usage: node tools/claw-drag-test.js   env: PUPPETEER, OUT (default /tmp/claw-drag)
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const lab='file://'+path.join(__dirname,'../labs/archive/grown-pins/index.html');const OUT=process.env.OUT||'/tmp/claw-drag';fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    await p.goto(lab+'?guide=off',{waitUntil:'load'});await sleep(600);
    await p.evaluate(()=>{run.cash=20;run.game=2;run.claw={prizes:[{kind:'pin',t:'tall',lv:1},{kind:'pin',t:'lantern',lv:1},{kind:'pin',t:'huddle',lv:1}],shook:false,took:{kind:'pin',t:'tall',lv:1},placed:false,done:false,seenFall:true};$('shop').hidden=true;showClaw();});
    await sleep(1200);
    const ped=await p.evaluate(()=>{const r=document.querySelector('#clawPed img').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};});
    const map=await p.evaluate(()=>{const el=$('clawMap'),r=el.getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height,hit:(el._hit||[]).map(q=>({i:q.i,x:q.x,y:q.y}))};});
    const top0=await p.evaluate(()=>$('claw').firstElementChild.getBoundingClientRect().top);
    await p.mouse.move(ped.x,ped.y);await p.mouse.down();
    // across the rack's middle rows, slowly, then onto one pin and a little off it
    const pts=[];for(let k=0;k<=40;k++){const u=k/40;pts.push({x:map.l+map.w*(.15+.7*u),y:map.t+map.h*(.55-.15*Math.sin(u*Math.PI))});}
    const tops=new Set(),seen=[];let shot=false;
    for(const q of pts){await p.mouse.move(q.x,q.y);await sleep(24);const s=await p.evaluate(()=>({top:Math.round($('claw').firstElementChild.getBoundingClientRect().top),sel:run.claw.sel,snapped:!!document.querySelector('img.przghost.snapped')}));tops.add(s.top);if(seen[seen.length-1]!==s.sel)seen.push(s.sel);
      if(!shot&&s.snapped){shot=true;await p.screenshot({path:path.join(OUT,`held-${w}x${h}.png`)});}}
    ok(`${w}x${h}: the machine doesn't move while the pin is dragged`,tops.size===1&&[...tops][0]===Math.round(top0),[...tops,top0]);
    ok(`${w}x${h}: the target changes at most once a pin crossed (${seen.length-1} changes)`,seen.length-1<=12,seen);
    ok(`${w}x${h}: a held pin on its target sits faded on the spot`,shot);
    await p.mouse.up();await sleep(300);
    const st=await p.evaluate(()=>({sel:run.claw.sel,placed:run.claw.placed,go:(b=>!!b&&!b.hidden)(document.getElementById('clawPlace'))}));
    ok(`${w}x${h}: letting go on a pin leaves Place by that pin`,st.sel!=null&&!st.placed&&st.go,st);
    await p.screenshot({path:path.join(OUT,`dropped-${w}x${h}.png`)});
    ok(`${w}x${h}: no page errors`,!errs.length,errs);await p.close();}
  // trading places: no confirm
  {const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:1});await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(lab+'?guide=off',{waitUntil:'load'});await sleep(500);
    await p.evaluate(()=>{run.rack[0]=newItem('runner');run.rack[9]=newItem('plain');run.cash=10;rollOffers();$('shop').hidden=true;showShop();});await sleep(400);
    const at=i=>p.evaluate(i=>{const r=document.querySelector(`#shop .pc[data-k="rack"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55};},i);
    let a=await at(0),c=await at(9);await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=14;s++){await p.mouse.move(a.x+(c.x-a.x)*s/14,a.y+(c.y-a.y)*s/14);await sleep(20);}await sleep(150);await p.mouse.up();await sleep(700);
    ok('drag one of your pins onto another: they trade places at once',await p.evaluate(()=>run.rack[0].t==='plain'&&run.rack[9].t==='runner'),await p.evaluate(()=>[run.rack[0].t,run.rack[9].t,document.getElementById('scLabel').textContent,DROPMODE]));
    a=await at(0);c=await at(9);await p.mouse.click(a.x,a.y);await sleep(300);await p.mouse.click(c.x,c.y);await sleep(700);
    ok('tap one of your pins, then another: they trade places at once',await p.evaluate(()=>run.rack[0].t==='runner'&&run.rack[9].t==='plain'),await p.evaluate(()=>[run.rack[0].t,run.rack[9].t]));
    // 16 December, 20:41: the confirm stands by the pin it would land on
    const off=await p.evaluate(()=>{const r=document.querySelector('#shop .pc[data-k="pin"][data-i="0"]').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6,t:run.pinOffers[0].t};});
    const sp=await at(5);await p.mouse.click(off.x,off.y);await sleep(300);await p.mouse.click(sp.x,sp.y);await sleep(400);
    const go=await p.evaluate(i=>{const b=document.getElementById('scGo');if(!b||b.hidden)return null;const r=b.getBoundingClientRect(),q=document.querySelector(`#shop .pc[data-k="rack"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,dx:Math.abs((r.left+r.width/2)-(q.left+q.width/2)),cardGo:!!document.querySelector('#shopInfo .tapgo')};},5);
    ok('the Place button stands by the pin it would land on, not on the card',go&&go.dx<60&&!go.cardGo,go);
    if(go){await p.mouse.click(go.x,go.y);await sleep(500);}
    ok('Place by the pin buys it onto that spot',await p.evaluate(t=>run.rack[5].t===t||rulesOf(run.rack[5]).some(r=>r.k===t),off.t),await p.evaluate(()=>run.rack[5]));
    await p.close();}
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
