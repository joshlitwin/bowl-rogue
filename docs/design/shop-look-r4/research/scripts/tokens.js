// render power tokens at other sizes with the game's own drawPowerArt, to judge sizes to request
const fs=require('fs');const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file:///home/claude/bowl-rogue/labs/advancing-ten-pin/index.html?new=1&len=4',{waitUntil:'load'});await new Promise(r=>setTimeout(r,500));
const o=await p.evaluate(()=>{const R={};for(const [w,h] of [[24,20],[30,24],[32,26]])for(const k of ['quick','shield','bomb','lantern']){const c=mk(w,h);drawPowerArt(c.getContext('2d'),w,h,k);R[k+w]=c.toDataURL();}
 R.pow=typeof POWLOOK!=='undefined'?POWLOOK:'?';return R;});
fs.writeFileSync('/tmp/r4/tokens.json',JSON.stringify(o));console.log(Object.keys(o).length,o.pow);await b.close();})();
