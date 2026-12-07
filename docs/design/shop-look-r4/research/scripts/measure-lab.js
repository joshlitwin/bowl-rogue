const puppeteer=require('/opt/npm-tools/node_modules/puppeteer');
const page=process.argv[2];
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
for(const [w,h] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
await p.goto('file://'+page,{waitUntil:'load'});await new Promise(r=>setTimeout(r,800));
const o=await p.evaluate(()=>{const R=[];document.querySelectorAll('img,canvas').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;
 const nw=e.naturalWidth||e.width,nh=e.naturalHeight||e.height;const cs=getComputedStyle(e);
 R.push([e.tagName,(e.id||'')+'.'+(typeof e.className==='string'?e.className:''),e.parentElement&&(e.parentElement.id||e.parentElement.className),nw+'x'+nh,r.width.toFixed(2)+'x'+r.height.toFixed(2),'sx='+(r.width/nw).toFixed(3),'sy='+(r.height/nh).toFixed(3),'at '+r.left.toFixed(2)+','+r.top.toFixed(2),cs.imageRendering,cs.transform!=='none'?cs.transform:''].join(' '));});return R;});
console.log('== '+w+'x'+h);o.forEach(x=>console.log(x));await p.close();}
await b.close();})();
