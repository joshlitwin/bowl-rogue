// Records the lane canvas (180x300) at 30 fps during real throws of a Grown pins run in headless Chrome. Run 2 for the loops: node capture-run.js /tmp/mkt-dir/cap/run2 capture-plan.json
// usage: node cap.js <outdir> <plan.json>   plan: [{aim:[dx] , ms:<timing offset>, rec:<ms>}...]
const fs=require('fs'),path=require('path');
const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const FONTS='/tmp/gamefonts/node_modules/@fontsource';
const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const css=f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const [out,planFile,query]=process.argv.slice(2);const plan=JSON.parse(fs.readFileSync(planFile,'utf8'));
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});
 const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2,hasTouch:false});
 await p.setRequestInterception(true);
 p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
 p.on('pageerror',e=>console.log('pageerror',String(e)));
 await p.goto('file:///home/claude/bowl-rogue/labs/grown-pins/index.html'+(query||'?new=1'),{waitUntil:'load'});
 await p.evaluate(()=>document.fonts.ready);await wait(1500);
 if(!query||!/kit=/.test(query)){await p.mouse.click(200,340);await wait(2500);}
 await p.screenshot({path:path.join(out,'start.png')});
 let k=0;
 for(const t of plan){k++;
   if(t.drag){const [x1,y1,x2,y2]=t.drag;await p.mouse.move(x1,y1);await p.mouse.down();for(let i=1;i<=10;i++){await p.mouse.move(x1+(x2-x1)*i/10,y1+(y2-y1)*i/10);await wait(30);}await p.mouse.up();await wait(300);}
   if(t.tap){for(let i=0;i<t.tap.length;i+=2){await p.mouse.click(t.tap[i],t.tap[i+1]);await wait(600);}}
   if(t.shot){await p.screenshot({path:path.join(out,String(k).padStart(2,'0')+'-'+t.shot+'.png')});}
   if(t.ms===undefined)continue;
   // start recording the lane canvas
   await p.evaluate(()=>{window.__fr=[];const c=document.getElementById('lane');window.__iv=setInterval(()=>__fr.push(c.toDataURL()),1000/30);});
   await wait(400);
   await p.mouse.click(165,651);await wait(250);
   for(let i=0;i<800;i++){const hit=await p.evaluate(ms=>{if(!(g.mode==='aim'&&g.ready))return false;const n=Math.max(-1,Math.min(1,ms*4*needleHz()/1000));return Math.abs(tri(g.phase)-n)<.04;},t.ms);if(hit)break;await wait(3);}
   await p.mouse.click(165,651);
   await wait(t.rec||4000);
   const frames=await p.evaluate(()=>{clearInterval(__iv);const f=__fr;window.__fr=[];return f;});
   const d=path.join(out,'throw'+String(k).padStart(2,'0'));fs.mkdirSync(d,{recursive:true});
   frames.forEach((u,i)=>fs.writeFileSync(path.join(d,String(i).padStart(4,'0')+'.png'),Buffer.from(u.split(',')[1],'base64')));
   await p.screenshot({path:path.join(out,String(k).padStart(2,'0')+'-after.png')});
   const st=await p.evaluate(()=>{try{return JSON.stringify({mode:g.mode,frame:g.frame,score:(typeof run!=='undefined'&&run.score)})}catch(e){return String(e)}});
   console.log('throw',k,frames.length,'frames',st);
 }
 await b.close();
})().catch(e=>{console.log('err',e);process.exit(1)});
