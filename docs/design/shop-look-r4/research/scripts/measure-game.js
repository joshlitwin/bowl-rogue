// measure sprite scales in the game's shop (kit from ui2-shots, like gamefonts-shots 'shop')
const fs=require('fs'),path=require('path');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const root='/home/claude/bowl-rogue',game=root+'/labs/advancing-ten-pin/index.html';
const KIT=/const KIT=`([\s\S]*?)`;/.exec(fs.readFileSync(root+'/tools/ui2-shots.js','utf8'))[1];
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+game,{waitUntil:'load'});await new Promise(r=>setTimeout(r,300));
await p.evaluate(KIT+'\nbuild();toShop();');await new Promise(r=>setTimeout(r,500));
const o=await p.evaluate(()=>{const R=[];document.querySelectorAll('#shop img,#shop canvas').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;
 const nw=e.naturalWidth||e.width,nh=e.naturalHeight||e.height;
 R.push([e.tagName,(e.id||'')+'.'+(typeof e.className==='string'?e.className:''),e.parentElement&&(e.parentElement.id||e.parentElement.className),nw+'x'+nh,r.width.toFixed(2)+'x'+r.height.toFixed(2),'sx='+(r.width/nw).toFixed(3),'sy='+(r.height/nh).toFixed(3)].join(' '));});
 return R;});
console.log('== '+w+'x'+h);o.forEach(x=>console.log(x));
if(w===390)await p.screenshot({path:'/tmp/r4/game-shop-raw.png'});await p.close();}
await b.close();})();
