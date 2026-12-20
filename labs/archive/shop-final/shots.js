// Screenshots of the pro shop counter in headless Chrome (DPR 3, touch): rest, each look, ?rack=game, a held pin, a held power (with a
// full pin), a held ball, Place, Level up, Sell (a ring from a card over the chute; the cash stays in the top bar), the card of a pin and of a power, trophies 0 and 3; at 390x700 and 360x600. Plus labs/shop-look-game beside it.
// usage (from the repo root): node labs/shop-final/shots.js [outdir]   (fonts from /home/claude/fonts, as the harness)
const fs=require('fs'),path=require('path');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE=path.join(__dirname,'index.html'),GAMESHOP=path.join(__dirname,'../shop-look-game/index.html');
const OUT=path.resolve(process.argv[2]||'/tmp/shop-final-3/shots');fs.mkdirSync(OUT,{recursive:true});
const F=process.env.FONTS||'/home/claude/fonts/node_modules/@fontsource';const b64=f=>fs.readFileSync(f).toString('base64');
const CSS=`@font-face{font-family:"Fugaz One";src:url(data:font/woff2;base64,${b64(F+'/fugaz-one/files/fugaz-one-latin-400-normal.woff2')}) format("woff2")}`+
  [400,500,700].map(w=>`@font-face{font-family:"Jost";font-weight:${w};src:url(data:font/woff2;base64,${b64(F+`/jost/files/jost-latin-${w}-normal.woff2`)}) format("woff2")}`).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function open(br,w,h,q='',page=PAGE){const p=await br.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3,hasTouch:true,isMobile:true});
  await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());
  p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.goto('file://'+page+q,{waitUntil:'load'});await p.addStyleTag({content:CSS});await p.evaluate(()=>document.fonts.ready);await sleep(400);
  p.cdp=await p.target().createCDPSession();return p;}
const touch=(p,type,x,y)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1,radiusX:1,radiusY:1,force:1}]});
const frame=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
const ctr=(p,sel)=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},sel);
async function hold(p,a,b,n=14){await touch(p,'touchStart',a.x,a.y);await frame(p);for(let k=1;k<=n;k++){await touch(p,'touchMove',a.x+(b.x-a.x)*k/n,a.y+(b.y-a.y)*k/n);await frame(p);}await sleep(120);}
async function shot(p,name){const f=path.join(OUT,name+'.png');await p.screenshot({path:f});return f;}
(async()=>{const br=await puppeteer.launch({headless:'new',executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const out=[];
  for(const [w,h] of [[390,700],[360,600]]){const tag=`${w}x${h}`;
    for(const [n,q] of [['rest',''],['night','?look=night'],['computer','?look=computer'],['arrival','?look=arrival'],['rack-game','?rack=game'],['trophies-0','?trophies=0'],['trophies-3','?trophies=3']]){
      const p=await open(br,w,h,q);out.push(await shot(p,`${n}-${tag}`));if(p.errs.length)console.log(n,tag,p.errs);await p.close();}
    let p=await open(br,w,h);const L=await p.evaluate(()=>JSON.parse(JSON.stringify(__sf.L)));const sp=i=>({x:L.spots[i].x,y:L.spots[i].y+36});
    // a held pin, between targets (lit spots), then over a plain pin (Place: the ghost), then over your Runner (Level up)
    await hold(p,await ctr(p,'.pc[data-k="pin"][data-i="1"]'),{x:L.cx+120,y:L.deck.y+40});out.push(await shot(p,`held-pin-${tag}`));
    await touch(p,'touchMove',sp(2).x,sp(2).y);await frame(p);await sleep(60);out.push(await shot(p,`place-${tag}`));await touch(p,'touchEnd');await sleep(300);await p.click('#undo');await sleep(100);
    await hold(p,await ctr(p,'.pc[data-k="pin"][data-i="0"]'),sp(4));out.push(await shot(p,`levelup-${tag}`));await touch(p,'touchEnd');await sleep(300);await p.click('#undo');await sleep(100);
    // a held power with one full pin (Runner given a third power): a faint ring under every pin that can take it, none under the full one, no pin changed
    await p.evaluate(()=>{__sf.S.rack[4].pw.push('spark');__sf.render();});
    await hold(p,await ctr(p,'.pc[data-k="pow"][data-i="0"]'),{x:L.cx+130,y:L.deck.y+30});out.push(await shot(p,`held-power-${tag}`));
    await touch(p,'touchMove',sp(3).x,sp(3).y-48);await frame(p);await sleep(60);out.push(await shot(p,`fit-${tag}`));
    await touch(p,'touchMove',L.cx+150,L.deck.y-200);await frame(p);await touch(p,'touchEnd');await sleep(300);
    // a held power over a full pin: Full, it goes back
    await hold(p,await ctr(p,'.pc[data-k="pow"][data-i="1"]'),{x:sp(4).x,y:sp(4).y-48});out.push(await shot(p,`full-${tag}`));
    await touch(p,'touchMove',L.cx+150,L.deck.y-200);await frame(p);await touch(p,'touchEnd');await sleep(300);
    // a held gear, before it reaches the rack (its slot lit)
    await hold(p,await ctr(p,'.pc[data-k="gear"]'),{x:L.cx-40,y:L.deck.y+60});out.push(await shot(p,`held-gear-${tag}`));
    await touch(p,'touchMove',L.cx+150,L.deck.y-200);await frame(p);await touch(p,'touchEnd');await sleep(300);
    await p.evaluate(()=>{__sf.S.rack[4].pw.pop();__sf.render();});
    // a held ball, before it reaches the rack (its slot lit)
    await hold(p,await ctr(p,'.pc[data-k="ball"][data-i="0"]'),{x:L.cx,y:L.deck.y-10});out.push(await shot(p,`held-ball-${tag}`));
    await touch(p,'touchMove',L.cx-150,L.deck.y-150);await frame(p);await touch(p,'touchEnd');await sleep(300);
    // the card of a power in the dish (its ring alone, in a little dish)
    {const c=await ctr(p,'.pc[data-k="pow"][data-i="1"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchEnd');await sleep(200);out.push(await shot(p,`card-power-${tag}`));await p.evaluate(()=>document.querySelector('#card .x').click());await sleep(60);}
    // the card of the pin at spot 1, then its ring over Sell
    const c=await ctr(p,'.pc[data-k="rack"][data-i="0"]');await touch(p,'touchStart',c.x,c.y);await frame(p);await touch(p,'touchEnd');await sleep(200);out.push(await shot(p,`card-${tag}`));
    const s=await ctr(p,'#sell');await hold(p,await ctr(p,'#card .pc[data-k="ring"]'),{x:s.x,y:s.y+36});out.push(await shot(p,`sell-${tag}`));await touch(p,'touchEnd');await sleep(300);
    if(p.errs.length)console.log(tag,p.errs);await p.close();}
  // side by side: the game's shop look (labs/shop-look-game) and this page, same state, 390x700
  if(fs.existsSync(GAMESHOP)){const a=await open(br,390,700,'',GAMESHOP),b=await open(br,390,700);
    const fa=path.join(OUT,'_gameshop-390x700.png'),fb=path.join(OUT,'_final-390x700.png');await a.screenshot({path:fa});await b.screenshot({path:fb});await a.close();await b.close();
    const {createCanvas,loadImage}=require(path.join(__dirname,'../../../node_modules/@napi-rs/canvas'));
    const A=await loadImage(fa),B=await loadImage(fb),cv=createCanvas(A.width+B.width+30,A.height),q=cv.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,cv.width,cv.height);q.drawImage(A,0,0);q.drawImage(B,A.width+30,0);
    const f=path.join(path.dirname(OUT),'side-by-side-390x700.png');fs.writeFileSync(f,cv.toBuffer('image/png'));out.push(f);}
  await br.close();console.log(out.join('\n'));})().catch(e=>{console.error(e);process.exit(1);});
