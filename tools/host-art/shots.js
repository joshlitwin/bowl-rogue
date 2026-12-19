// Screens for labs/host-art/: the real first-run guide with each portrait in its FR_HOST slot, at both phone sizes.
// The guide itself is not changed; each portrait goes into a temporary copy.
// usage: PUPPETEER=<puppeteer or puppeteer-core> CHROME=<chrome binary> node tools/host-art/shots.js <outdir>
const pp=require(process.env.PUPPETEER||'puppeteer'),fs=require('fs'),path=require('path');
const S=path.resolve(process.argv[2]||'/tmp/host-art')+'/',R=path.resolve(__dirname,'../..')+'/';fs.mkdirSync(S,{recursive:true});const w=ms=>new Promise(r=>setTimeout(r,ms));
const HEAD=JSON.parse(fs.readFileSync(R+'tools/host-art/heads.json','utf8'));   // head and shoulders as [left, top, side] in sprite pixels
(async()=>{const src=fs.readFileSync(R+'labs/first-run-guide/index.html','utf8'),old="const FR_HOST={src:'',size:32,head:[6,2,20]};";if(src.split(old).length!==2)throw 'slot';
const b=await pp.launch({executablePath:process.env.CHROME,headless:true,args:['--allow-file-access-from-files','--disable-blink-features=AutomationControlled']});
for(const f in HEAD){const u='data:image/png;base64,'+fs.readFileSync(R+`assets/pixellab/host/reduced/host-${f}.png`).toString('base64');const file=S+'guide-'+f+'.html';
fs.writeFileSync(file,src.replace(old,()=>`const FR_HOST={src:'${u}',size:64,head:${JSON.stringify(HEAD[f])}};`));
for(const [W,H] of [[390,700],[360,600]]){const c=await b.createBrowserContext();const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',f,W,e.message));
await p.evaluateOnNewDocument(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));
await p.setViewport({width:W,height:H,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.goto('file://'+file+'?seed=3&mute=1',{waitUntil:'load'});await w(3000);
const click=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&x.textContent.trim().startsWith(t));if(e)e.click();return !!e},t);
const a=await click('Play');await w(2500);await p.screenshot({path:S+`real-${f}-${W}-goal.png`});
const g=await click('Let');await w(3000);await p.screenshot({path:S+`real-${f}-${W}-aim.png`});
console.log(f,W,a,g,await p.evaluate(()=>document.querySelector('#coach .ccap').innerText.replace(/\n/g,' ')+' scroll '+(document.scrollingElement.scrollHeight>innerHeight+1)));await c.close();}}
await b.close()})();
