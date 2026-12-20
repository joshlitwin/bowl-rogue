// Screenshot of the Results log with the Not this reasons open, at 360x600 (the tightest size).
const L=require('./lib');
(async()=>{const br=await L.launch();const p=await L.open(br,360,600);await p.evaluate(()=>{document.getElementById('logBtn').click();document.getElementById('notThis').click();});await L.sleep(100);
 const s=await p.evaluate(()=>{const b=document.querySelector('#log .box').getBoundingClientRect();return {top:b.top,bottom:b.bottom,sh:document.documentElement.scrollHeight};});console.log(s);
 await p.screenshot({path:'/tmp/sf-up-the-lane/log-360x600.png'});await br.close();})();
