// The screens the auto-player doesn't reach: a piece of gear's card. usage: node tools/dot-lessons/extra.js OUT
const path=require('path'),fs=require('fs'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');const O=process.argv[2],w=ms=>new Promise(r=>setTimeout(r,ms));fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--disable-blink-features=AutomationControlled']});
const open=async f=>{const c=await b.createBrowserContext(),p=await c.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});await p.goto('file://'+path.resolve(__dirname,'../../labs/dot-lessons-play/index.html')+'?mute=1&from='+f,{waitUntil:'load'});return p;};
{const p=await open('second');await w(4000);await p.evaluate(()=>{guideNext();});await w(900);await p.evaluate(()=>guideNext());await w(500);const r=await p.evaluate(()=>{const q=COUNTER.at('piece','gear',0);return[q.l+q.w/2,q.t+q.h/2];});await p.mouse.click(...r);await w(700);await p.screenshot({path:O+'/gearcard.png'});}
await b.close();})();
