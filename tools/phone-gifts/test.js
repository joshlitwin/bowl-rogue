// labs/phone-gifts at both phone sizes: nothing scrolls, every picture loads, the save button hands all twelve files to the phone's share sheet (stubbed here)
const pp=require(process.env.PP||'puppeteer'),U=process.argv[2]||'http://localhost:8765/labs/phone-gifts/',O=process.argv[3];
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox']});let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',m);};
for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();p.on('pageerror',e=>ok(0,e.message));p.on('requestfailed',r=>ok(0,'load '+r.url()));p.on('response',r=>{if(r.status()>399&&!/favicon/.test(r.url()))ok(0,r.status()+' '+r.url());});
 await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await p.evaluateOnNewDocument(()=>{navigator.canShare=()=>true;navigator.share=async d=>{window.shared=d.files.map(f=>f.name+':'+f.type+':'+f.size);};});
 await p.goto(U,{waitUntil:'networkidle0'});const fit=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight&&document.querySelector('main').scrollHeight<=innerHeight+1);
 ok(await fit(),w+' stickers fit');if(O)await p.screenshot({path:O+'/s-'+w+'.png'});
 await p.tap('#aW');ok(await fit(),w+' WhatsApp steps fit');if(O)await p.screenshot({path:O+'/a-'+w+'.png'});
 await p.tap('#all');await new Promise(r=>setTimeout(r,200));const s=await p.evaluate(()=>window.shared);ok(s&&s.length===12&&s.every(x=>/png:image\/png:\d{4}/.test(x)),w+' twelve files shared');
 await p.tap('#tW');await new Promise(r=>setTimeout(r,900));ok(await fit(),w+' wallpapers fit');ok(await p.evaluate(()=>[...document.querySelectorAll('#gw img')].filter(i=>i.naturalWidth).length===18),w+' eighteen wallpapers');if(O)await p.screenshot({path:O+'/w-'+w+'.png'});
 const n=await p.$$('#gw button');for(const i of [6]){await n[i].tap();await new Promise(r=>setTimeout(r,700));await p.tap('#vs');await new Promise(r=>setTimeout(r,200));ok((await p.evaluate(()=>window.shared)).length===1,w+' one wallpaper shared');if(O)await p.screenshot({path:O+'/v-'+w+'.png'});await p.tap('#vb');}
 await p.close();}
await b.close();process.exit(bad?1:0);})();
