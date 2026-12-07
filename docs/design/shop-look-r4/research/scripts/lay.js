const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file:///home/claude/bowl-rogue/labs/shop-feel-pinsetter/index.html',{waitUntil:'load'});await new Promise(r=>setTimeout(r,400));
console.log(w+'x'+h,await p.evaluate(()=>JSON.stringify({hood:L.hood,ro:L.ro,pinTop:L.pinTop,pinBase:L.pinBase,plateY:L.plateY,ringTop:L.ringTop,bar:L.bar,deck:L.deck,backBase:L.backBase,rowP:L.rowP,ret:L.ret,sell:L.sell,railY:L.railY,ballSlot:L.ballSlot,gearSlot:L.gearSlot,footY:L.footY,footH:L.footH,retItems:L.retItems})));await p.close();}
await b.close();})();
