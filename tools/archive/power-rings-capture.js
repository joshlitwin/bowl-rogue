var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Power rings study (labs/archive/power-rings/, 8 December): captures the game's Pro shop counter (tools/counter-fixture.js) with Josh's dish of
// 8 December (Pull back, Spark, Lantern) and rack pins wearing one, two and three powers, at 390x700 and 360x600 (DPR 2), as two crops: the dish
// row and the rack's powered pins. Each crop is shot twice: as the game draws it, and with those rings and pins hidden (the backdrop the study
// draws its takes on). Also exports the game's own art: ringArt for every power at 28 and 24, the bare and banded counter pins, the band rows,
// and the power colours and patterns. Read-only use of labs/advancing-ten-pin/.
// usage (repo root): node tools/power-rings-capture.js [out.json]   (default /tmp/power-rings-capture.json); with --page it also replaces the
// study page's captured data (its line `const CAP=...;`), so the page shows the counter as the game now draws it
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const ff=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const SETUP=require('./counter-fixture.js'),OUT=process.argv.slice(2).find(a=>!a.startsWith('--'))||'/tmp/power-rings-capture.json';
const RACK=[[0,'plain',['spark']],[4,'runner',['quick','head']],[5,'plain',['lantern','bomb','slow']]];   // rack spot, pin, powers: one, two and three
const TWEAK=`(()=>{const pow=t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false});
  run.powOffers=['pull','spark','lantern'].map(pow);const P=(t,pw)=>Object.assign(newItem(t),{pw});for(const [i,t,pw] of ${JSON.stringify(RACK)})run.rack[i]=P(t,pw);composeOffers();showShop();return run.powOffers.map(o=>o.t);})()`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({headless:'new',args:['--no-sandbox']});const res={rack:RACK,sizes:{}};try{
  for(const [W,H] of [[390,700],[360,600]]){const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.goto('file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html?sf=1'),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(SETUP);await sleep(300);const dish=await p.evaluate(TWEAK);await sleep(500);
    const g=await p.evaluate(RACK=>{const R=e=>{const r=e.getBoundingClientRect();return {x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
      const pows=[...document.querySelectorAll('#shop .pc[data-k="pow"]')].map(e=>({k:run.powOffers[+e.dataset.i].t,img:R(e.querySelector('img')),nat:[e.querySelector('img').naturalWidth,e.querySelector('img').naturalHeight]}));
      const pins=RACK.map(([i,t,pw])=>{const e=document.querySelector('#shop .pc[data-k="rack"][data-i="'+i+'"] img');return {i,t,pw,img:R(e),nat:[e.naturalWidth,e.naturalHeight]};});
      return {pows,pins,dish:R(document.querySelector('#shop .dish')),small:!!(typeof L!=='undefined'&&L.small)};},RACK);
    // the two crops, in CSS px: the dish row (price tags to names) and the powered rack pins
    const top1=Math.floor(Math.min(...g.pows.map(q=>q.img.y))-22),bot1=Math.ceil(g.dish.y+g.dish.h+30);
    const top2=Math.floor(Math.min(...g.pins.map(q=>q.img.y))-10),bot2=Math.ceil(Math.max(...g.pins.map(q=>q.img.y+q.img.h))+10);
    const crops=[{x:0,y:top1,w:W,h:bot1-top1},{x:0,y:top2,w:W,h:bot2-top2}];
    const shot=async()=>Promise.all(crops.map(c=>p.screenshot({clip:{x:c.x,y:c.y,width:c.w,height:c.h},encoding:'base64'}))).then(a=>a.map(s=>'data:image/png;base64,'+s));
    const today=await shot();
    await p.addStyleTag({content:'#shop .pc[data-k="pow"] img{visibility:hidden!important}'+RACK.map(([i])=>`#shop .pc[data-k="rack"][data-i="${i}"] img{visibility:hidden!important}`).join('')});await sleep(150);
    const bare=await shot();
    res.sizes[W]={W,H,dish,g,crops,today,bare,errs};if(errs.length)console.log(W,'page errors',errs);await p.close();}
  // the game's art, from one page
  const p=await b.newPage();await p.goto('file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html?sf=1'),{waitUntil:'load'});
  res.art=await p.evaluate(RACK=>{const ring={};for(const k of Object.keys(POWERS))ring[k]={28:ringArt(k,28),24:ringArt(k,24)};
    const pin={};for(const [i,t,pw] of RACK){pin[t+'|']=counterPin(t,[]);pin[t+'|'+pw.join()]=counterPin(t,pw);}
    // which rows of the 18x46 pin the bands take: rows where the banded pin differs from the bare one
    const px=src=>new Promise(r=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const q=c.getContext('2d');q.drawImage(im,0,0);r({w:im.width,h:im.height,d:[...q.getImageData(0,0,im.width,im.height).data]});};im.src=src;});
    return Promise.all(RACK.map(async([i,t,pw])=>{const a=await px(pin[t+'|']),b=await px(pin[t+'|'+pw.join()]);const rows=[];for(let y=0;y<a.h;y++){let n=0;for(let x=0;x<a.w;x++){const j=(y*a.w+x)*4;if(a.d[j]!==b.d[j]||a.d[j+1]!==b.d[j+1]||a.d[j+2]!==b.d[j+2]||a.d[j+3]!==b.d[j+3])n++;}if(n)rows.push(y);}
        // the pin's width on each row (opaque pixels), for wrapping a band round it
        const wide=[];for(let y=0;y<a.h;y++){let l=-1,r=-1;for(let x=0;x<a.w;x++)if(a.d[(y*a.w+x)*4+3]>0){if(l<0)l=x;r=x;}wide.push([l,r]);}
        return {t,pw,rows,size:[a.w,a.h],wide};}))
      .then(bands=>({ring,pin,bands,POWERS:Object.fromEntries(Object.entries(POWERS).map(([k,v])=>[k,{name:v.name,c:v.c}])),BANDPAT,BANDTHIN,RINGSPEC}));},RACK);
  await p.close();
  for(const w in res.sizes)delete res.sizes[w].errs;fs.writeFileSync(OUT,JSON.stringify(res));
  if(process.argv.includes('--page')){const pg=path.join(__dirname,'../labs/archive/power-rings/index.html'),h=fs.readFileSync(pg,'utf8'),re=/^const CAP=.*;$/m;if(!re.test(h))throw new Error('no CAP line in '+pg);fs.writeFileSync(pg,h.replace(re,()=>'const CAP='+JSON.stringify(res)+';'));console.log('page updated');}console.log(OUT,Object.keys(res.sizes).map(w=>w+': dish '+res.sizes[w].dish.join(',')+' small '+res.sizes[w].g.small).join(' | '),JSON.stringify(res.art.bands.map(b=>[b.t,b.pw.join('+'),b.rows.join(' ')])));
}finally{await b.close();}})();
