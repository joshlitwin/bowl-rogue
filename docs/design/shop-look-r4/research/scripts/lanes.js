const fs=require('fs');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const root='/home/claude/bowl-rogue',F='/home/claude/fonts/node_modules/@fontsource';
const KIT=/const KIT=`([\s\S]*?)`;/.exec(fs.readFileSync(root+'/tools/ui2-shots.js','utf8'))[1];
const b64=f=>fs.readFileSync(f).toString('base64');
const css=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+[400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
const looks=(process.argv[2]||'sunset,rain,tank,orbit').split(',');
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
for(let L=0;L<4;L++){const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});
await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});/^https?:/.test(u)?r.respond({status:404,body:''}):r.continue();});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+root+'/labs/advancing-ten-pin/index.html?len=4&looks='+looks.join(','),{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));
try{await p.evaluate(KIT+`\nrun.bosses[0]='bolted';build();winNow();run.game=${L*3+1};$('winNext').click();run.bought=true;skipAsk=true;$('shopNext').click();quiet();`);await new Promise(r=>setTimeout(r,600));await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&/^Bowl/.test(x.textContent.trim()));if(b)b.click();});}catch(e){console.log('E',String(e).slice(0,200));}
await new Promise(r=>setTimeout(r,1200));const st=await p.evaluate(()=>document.body.dataset.stage+' game '+run.game+' look '+(run.looks||[]).join(','));
const f='/tmp/r4/lane-L'+(L+1)+'-'+looks[L]+'.png';await p.screenshot({path:f});console.log(f,st);await p.close();}
await b.close();})();
