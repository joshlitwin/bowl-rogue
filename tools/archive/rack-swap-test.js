var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// 18 December, 14:25 (Josh, on his phone): "Also you can't swap non paired pins - need a button choice next to pair to allow swap".
// In the shop, one of your pins dropped on another of yours that it would Pair or Level up now shows Swap beside that verb: Swap trades the two
// pins' places, keeping both exactly as they are, free, and Undo puts it back. A shop pin dropped on your pin (a purchase) gets no Swap, nor does
// a prize from the prize machine. Drops that already trade places (onto a plain pin, a pair dragged anywhere, onto a pair it can't level) still do so at once.
// Headless Chrome with mouse events at 390x700 and 360x600 (not real touch). Screenshots of the confirm go to marketing/release-check/swap/.
// usage: node tools/rack-swap-test.js   env: PUPPETEER
const fs=require('fs'),path=require('path');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),lab='file://'+path.join(root,'labs/archive/grown-pins/index.html'),OUT=path.join(root,'marketing/release-check/swap');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
  for(const [w,h] of [[390,700],[360,600]]){const tag=`${w}x${h}:`;
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(lab+'?guide=off',{waitUntil:'load'});await sleep(500);
    // rack: 0 runner L2 that has grown 3, 9 tall L1, 5 a pair runner+huddle, 2 a pair tall+lantern, the rest plain
    const setup=()=>p.evaluate(()=>{COUNTER.tapClear&&COUNTER.tapClear();for(let i=0;i<run.rack.length;i++)run.rack[i]=newItem('plain');
      run.rack[0]=Object.assign(newItem('runner'),{lv:2,gain:3});run.rack[9]=newItem('tall');
      run.rack[5]=Object.assign(newItem('runner'),{t2:'huddle',lv2:1});run.rack[2]=Object.assign(newItem('tall'),{t2:'lantern',lv2:1});
      run.cash=30;rollOffers();$('shop').hidden=true;showShop();});
    const snap=()=>p.evaluate(()=>JSON.stringify({rack:run.rack,cash:run.cash}));
    const at=i=>p.evaluate(i=>{const r=document.querySelector(`#shop .pc[data-k="rack"][data-i="${i}"]`).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55};},i);
    const drag=async(a,c)=>{await p.mouse.move(a.x,a.y);await p.mouse.down();for(let s=1;s<=14;s++){await p.mouse.move(a.x+(c.x-a.x)*s/14,a.y+(c.y-a.y)*s/14);await sleep(20);}await sleep(150);await p.mouse.up();await sleep(600);};
    const btns=()=>p.evaluate(()=>{const g=b=>{if(!b||b.hidden)return null;const r=b.getBoundingClientRect();return{t:b.textContent,x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,r:r.right,top:r.top,b:r.bottom,h:r.height};};
      return{go:g(document.getElementById('scGo')),sw:g(document.getElementById('scSwap')),cardSw:!!document.querySelector('#shopInfo .tapswap'),scroll:document.scrollingElement.scrollHeight>innerHeight||document.scrollingElement.scrollWidth>innerWidth};});
    const click=q=>p.mouse.click(q.x,q.y);
    const undo=async()=>{await p.evaluate(()=>{const u=$('shopUndo');u.disabled||u.click();});await sleep(400);};

    // 1. a one-rule pin on a one-rule pin of another kind: Pair and Swap
    await setup();await sleep(400);let s0=await snap();
    await drag(await at(0),await at(9));let B=await btns();
    ok(`${tag} your Runner dropped on your Tall pin offers Pair and Swap`,B.go&&B.go.t==='Pair'&&B.sw&&B.sw.t==='Swap',B);
    ok(`${tag} Swap is the same size as Pair, beside it, not overlapping, on screen`,B.go&&B.sw&&Math.abs(B.go.h-B.sw.h)<1&&Math.abs(B.go.y-B.sw.y)<1&&B.sw.l>=B.go.r&&B.sw.l-B.go.r<20&&B.go.l>=0&&B.sw.r<=w&&B.sw.b<=h,B);
    ok(`${tag} no scrolling with the confirm up`,!B.scroll,B);
    await p.screenshot({path:path.join(OUT,`pair-or-swap-${w}x${h}.png`)});
    ok(`${tag} nothing has changed before a choice`,await snap()===s0);
    await click(B.sw);await sleep(600);
    const A=JSON.parse(s0),S=JSON.parse(await snap());
    ok(`${tag} Swap trades their places, both pins exactly as they were, free`,JSON.stringify(S.rack[0])===JSON.stringify(A.rack[9])&&JSON.stringify(S.rack[9])===JSON.stringify(A.rack[0])&&S.cash===A.cash&&S.rack.every((it,i)=>i===0||i===9||JSON.stringify(it)===JSON.stringify(A.rack[i])),{was:[A.rack[0],A.rack[9]],now:[S.rack[0],S.rack[9]],cash:[A.cash,S.cash]});
    B=await btns();ok(`${tag} both buttons are gone after Swap`,!B.go&&!B.sw,B);
    ok(`${tag} the Results log says it moved`,await p.evaluate(()=>/moved Runner pin from .* to /.test(run.seen[run.seen.length-1])),await p.evaluate(()=>run.seen.slice(-1)));
    await undo();ok(`${tag} Undo puts it back`,await snap()===s0);
    // Pair still pairs
    await drag(await at(0),await at(9));B=await btns();if(B.go)await click(B.go);await sleep(600);
    ok(`${tag} Pair still pairs`,await p.evaluate(()=>run.rack[9].t2==='runner'&&run.rack[0].t==='plain'),await p.evaluate(()=>[run.rack[0],run.rack[9]]));
    await undo();ok(`${tag} Undo puts the pair back`,await snap()===s0);

    // 2. onto a pair that holds its rule: Level up and Swap
    await drag(await at(0),await at(5));B=await btns();
    ok(`${tag} your Runner dropped on your Runner + Huddle pair offers Level up and Swap`,B.go&&/^Level up/.test(B.go.t)&&B.sw&&B.sw.t==='Swap',B);
    await p.screenshot({path:path.join(OUT,`level-up-or-swap-${w}x${h}.png`)});
    await click(B.sw);await sleep(600);let S2=JSON.parse(await snap());
    ok(`${tag} Swap onto the pair trades places, the pair unchanged`,JSON.stringify(S2.rack[0])===JSON.stringify(A.rack[5])&&JSON.stringify(S2.rack[5])===JSON.stringify(A.rack[0]),[S2.rack[0],S2.rack[5]]);
    await undo();ok(`${tag} Undo puts that back`,await snap()===s0);

    // 3. onto a pair it can't level (Runner on Tall + Lantern): it trades places at once, as before (16 December: no confirm)
    await drag(await at(0),await at(2));B=await btns();let S3=JSON.parse(await snap());
    ok(`${tag} your Runner on a pair without its rule trades places at once, no confirm`,!B.go&&!B.sw&&JSON.stringify(S3.rack[2])===JSON.stringify(A.rack[0])&&JSON.stringify(S3.rack[0])===JSON.stringify(A.rack[2]),{B,r:[S3.rack[0],S3.rack[2]]});
    await undo();
    // a pair dragged onto a one-rule pin: trades places at once
    await drag(await at(5),await at(9));B=await btns();S3=JSON.parse(await snap());
    ok(`${tag} a pair dragged onto your Tall pin trades places at once`,!B.go&&!B.sw&&JSON.stringify(S3.rack[9])===JSON.stringify(A.rack[5]),{B,r:S3.rack[9]});
    await undo();ok(`${tag} back to the start`,await snap()===s0);

    // 4. tap, then tap: the same choice
    await click(await at(0));await sleep(300);await click(await at(9));await sleep(500);B=await btns();
    ok(`${tag} tap your Runner, then your Tall pin: Pair and Swap`,B.go&&B.go.t==='Pair'&&B.sw&&B.sw.t==='Swap',B);
    if(B.sw){await click(B.sw);await sleep(600);}S3=JSON.parse(await snap());
    ok(`${tag} Swap after taps trades places`,JSON.stringify(S3.rack[0])===JSON.stringify(A.rack[9])&&JSON.stringify(S3.rack[9])===JSON.stringify(A.rack[0]));
    await undo();

    // 5. a shop pin on your pin is a purchase: no Swap
    const off=await p.evaluate(()=>{const o=run.pinOffers[0];o.t='lantern';o.name=PINS.lantern.name;o.cost=4;o.bought=false;COUNTER.tapClear&&COUNTER.tapClear();showShop();return true;});await sleep(400);
    const op=await p.evaluate(()=>{const r=document.querySelector('#shop .pc[data-k="pin"][data-i="0"]').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};});
    await drag(op,await at(9));B=await btns();
    ok(`${tag} a shop Lantern pin dropped on your Tall pin offers Pair and no Swap`,B.go&&/Pair/.test(B.go.t)&&!B.sw&&!B.cardSw,B);
    await p.screenshot({path:path.join(OUT,`shop-pin-no-swap-${w}x${h}.png`)});
    ok(`${tag} no page errors`,!errs.length,errs);await p.close();}

  // 6. the prize machine: a prize on your pin gets Place, never Swap
  {const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:1});await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
    await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(lab+'?guide=off',{waitUntil:'load'});await sleep(500);
    await p.evaluate(()=>{run.rack[3]=newItem('runner');run.cash=20;run.game=2;run.claw={prizes:[{kind:'pin',t:'tall',lv:1}],shook:false,took:{kind:'pin',t:'tall',lv:1},placed:false,done:false,seenFall:true};$('shop').hidden=true;showClaw();});await sleep(1000);
    const ped=await p.evaluate(()=>{const r=document.querySelector('#clawPed img').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.6};});
    const tgt=await p.evaluate(()=>{const el=$('clawMap'),r=el.getBoundingClientRect(),q=(el._hit||[]).find(q=>q.i===3);return q?{x:r.left+q.x*(r.width/el.querySelector('canvas').width),y:r.top+q.y*(r.height/el.querySelector('canvas').height)}:{x:r.left+r.width/2,y:r.top+r.height/2};});
    await p.mouse.move(ped.x,ped.y);await p.mouse.down();for(let s=1;s<=16;s++){await p.mouse.move(ped.x+(tgt.x-ped.x)*s/16,ped.y+(tgt.y-ped.y)*s/16);await sleep(24);}await p.mouse.up();await sleep(500);
    const st=await p.evaluate(()=>({place:(b=>!!b&&!b.hidden)(document.getElementById('clawPlace')),sw:(b=>!!b&&!b.hidden)(document.getElementById('scSwap')),sel:run.claw.sel}));
    ok('the prize machine: a prize dropped on your pin shows Place and no Swap',st.place&&!st.sw,st);
    await p.close();}
  await b.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
