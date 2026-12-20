var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The Drop lab (labs/archive/drop-sell/) in headless Chrome at 390x700 and 360x600, DPR 2, touch on, fonts from /tmp/gamefonts (as tools/counter-shots.js).
// The lab's settings were retired on 9 December (Josh's picks are the game's behaviour); this shoots the lab as it is now:
//  - shop: at rest (no scrolling, every part inside the screen); held: a real touch (puppeteer touchscreen) holding the Runner with the finger on
//    the 5 pin's body, then let go (it levels up there), and a power dropped on the 3 pin's body;
//  - sellcard / gearballs / sheet: a tapped power's card with Sell, gear dragged from beside the balls, the lab's log sheet.
// usage: node tools/drop-sell-shots.js [outdir]   (default /tmp/drop-sell-shots)
const fs=require('fs'),path=require('path'),puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const LAB='file://'+path.join(__dirname,'../labs/archive/drop-sell/index.html');
const OUT=path.resolve(process.argv[2]||'/tmp/drop-sell-shots');fs.mkdirSync(OUT,{recursive:true});
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const ff=(pkg,file,fam,w)=>{try{return `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;}catch(e){return '';}};
const CSS=ff('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>ff('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
(async()=>{const b=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
  const errs=[];
  async function open(w,h,qs){const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2,hasTouch:true,isMobile:true});
    await p.setRequestInterception(true);p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:CSS});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    p.on('pageerror',e=>errs.push(qs+' '+w+': '+e.message));
    await p.goto(LAB+qs,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
    for(let i=0;i<40&&!(await p.evaluate(()=>window.DSLAB&&DSLAB.ready));i++)await sleep(50);await sleep(400);return p;}
  const centre=(p,k,i)=>p.evaluate((k,i)=>{const a=COUNTER.at('piece',k,i);return a&&{x:Math.round(a.l+a.w/2),y:Math.round(a.t+a.h/2)};},k,i);
  const touchDrag=async(p,a,f,shot)=>{await p.touchscreen.touchStart(a.x,a.y);for(let n=1;n<=10;n++){await p.touchscreen.touchMove(Math.round(a.x+(f.x-a.x)*n/10),Math.round(a.y+(f.y-a.y)*n/10));await sleep(30);}
    await sleep(150);const label=await p.evaluate(()=>{const L=$('scLabel');return L.hidden?$('scSign').textContent:L.textContent;});if(shot)await p.screenshot({path:shot});await p.touchscreen.touchEnd();await sleep(450);return label;};
  // nothing may scroll or spill off the screen
  const layoutCheck=p=>p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;
    const bad=[];const others=[...document.querySelectorAll('#shop .plate,#shop .nm,#shop .ntag,#shop .pc img,#shop .gshelf,#scTroph')].filter(e=>R(e).width&&getComputedStyle(e).display!=='none');
    for(const l of document.querySelectorAll('#shop .dslab')){const a=R(l);for(const o of others)if(hit(a,R(o)))bad.push(l.textContent+' over '+(o.className||o.id)+' '+(o.textContent||'').trim().slice(0,12));
      if(a.left<0||a.right>innerWidth||a.top<0||a.bottom>innerHeight)bad.push(l.textContent+' off screen');}
    const se=document.scrollingElement;const out=[...document.querySelectorAll('#shop .pc,#shop .plate,#shop .nm,#scFoot button')].filter(e=>{const r=R(e);return r.width&&(r.right>innerWidth+.5||r.bottom>innerHeight+.5||r.left<-.5||r.top<-.5);}).map(e=>e.className+(e.textContent||'').slice(0,10));
    return {bad,scroll:se.scrollHeight>innerHeight||se.scrollWidth>innerWidth,out};});
  for(const [w,h] of [[390,700],[360,600]]){
    // the shop at rest, nothing scrolls or spills off the screen
    {const p=await open(w,h,'');await p.screenshot({path:path.join(OUT,`${w}x${h}-shop.png`)});const c=await layoutCheck(p);
      ok(!c.scroll&&!c.out.length,`${w}x${h} shop: no scroll, nothing off screen ${JSON.stringify(c)}`);
      // a held drag: the finger on the 5 pin's body, holding the Runner (Level up there)
      const s=await p.evaluate(()=>COUNTER.at('spot',4)),f={x:Math.round(s.l+s.w/2),y:Math.round(s.t+s.h*.45)};
      const label=await touchDrag(p,await centre(p,'pin',0),f,path.join(OUT,`${w}x${h}-held.png`));const lv=await p.evaluate(()=>run.rack[4].lv||1);
      ok(label==='Level up · $6'&&lv===2,`${w}: finger on the 5 pin's body read "${label}", 5 pin level ${lv}`);
      // a power onto the 3 pin (finger on its body) lands there
      const s3=await p.evaluate(()=>COUNTER.at('spot',2)),n3=await p.evaluate(()=>run.rack[2].pw.length);
      const l2=await touchDrag(p,await centre(p,'pow',0),{x:Math.round(s3.l+s3.w/2),y:Math.round(s3.t+s3.h*.5)});
      ok((await p.evaluate(()=>run.rack[2].pw.length))===n3+1,`${w}: Lantern dropped with the finger on the 3 pin's body fits there ("${l2}")`);
      const log=await p.evaluate(()=>DSLOG.lines().filter(l=>l.includes('| drag |')));fs.writeFileSync(path.join(OUT,`${w}x${h}-log.txt`),log.join('\n')+'\n');await p.close();}
    // a tapped power in a pin's card: name, rule, Sell
    {const p=await open(w,h,'');const a=await centre(p,'rack',4);await p.touchscreen.tap(a.x,a.y);await sleep(300);
      const r=await centre(p,'ring',1);await p.touchscreen.tap(r.x,r.y);await sleep(300);await p.screenshot({path:path.join(OUT,`${w}x${h}-sellcard.png`)});
      const bt=await p.evaluate(()=>{const e=document.querySelector('#shopInfo .rsell');if(!e)return null;const q=e.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2,b:q.bottom};});
      ok(bt&&bt.b<=h,`${w} Sell on the card: Sell after the tap, inside the screen`);const n=await p.evaluate(()=>run.rack[4].pw.length);await p.touchscreen.tap(bt.x,bt.y);await sleep(300);
      ok((await p.evaluate(()=>run.rack[4].pw.length))===n-1,`${w} Sell on the card: tapping Sell sells`);
      // gear from beside the balls onto the rack, held
      await p.evaluate(()=>DSLAB.newShop());await sleep(300);const dk=await p.evaluate(()=>COUNTER.at('deck'));
      const gl=await touchDrag(p,await centre(p,'gear',0),{x:Math.round(dk.l+dk.w*.7),y:Math.round(dk.t+dk.h*.6)},path.join(OUT,`${w}x${h}-gearballs.png`));
      ok(gl==='Buy · $5'&&(await p.evaluate(()=>!!run.gear.net)),`${w} gear beside the balls: "${gl}", bought`);await p.close();}
    // the lab's log sheet
    {const p=await open(w,h,'');for(let i=0;i<14;i++)await p.evaluate(()=>DSLOG.add('drag','held: pin Runner $6 | let go: on 5 pin (its body) (180,420) | landed: 5 pin [Level up · $6] | Level up · $6 done'));
      await p.tap('#shopNew');await sleep(300);await p.screenshot({path:path.join(OUT,`${w}x${h}-sheet.png`)});
      const c=await p.evaluate(()=>{const bx=document.querySelector('#dsLab .dsBox'),r=bx.getBoundingClientRect(),last=[...bx.querySelectorAll('button')].map(e=>e.getBoundingClientRect().bottom);return{fits:bx.scrollHeight<=bx.clientHeight+1&&r.bottom<=innerHeight,btn:Math.max(...last),log:document.getElementById('dsTail').getBoundingClientRect().height};});
      ok(c.fits&&c.btn<=h&&c.log>=40,`${w} log sheet fits without scrolling (${JSON.stringify(c)})`);await p.close();}}
  await b.close();console.log(errs.length?'page errors: '+errs.join(' | '):'no page errors');console.log('shots in',OUT,fails?fails+' FAILED':'all checks ok');process.exit(fails||errs.length?1:0);})();
