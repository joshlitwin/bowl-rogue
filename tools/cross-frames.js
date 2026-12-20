// 16 December: frames of pins crossing the red line (the line flashes, the pin breaks apart; one the mitt catches shows the glove at the line). usage: node tools/cross-frames.js '' [mitt]  (writes /tmp/cr0..7.png); env none, puppeteer-core path as in this file
const pp=require('/home/claude/al/node_modules/puppeteer-core');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});const p=await b.newPage();await p.setViewport({width:390,height:700,deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.stack));await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url()))return r.respond({status:404,body:''});r.continue();});
await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto('file:///home/claude/bowl-rogue/labs/archive/grown-pins/index.html?guide=off&tips=off'+(process.argv[2]||''),{waitUntil:'load'});await sleep(800);
await p.evaluate((mitt)=>{if(!$('intro').hidden)$('introGo').click();run.target=99999;if(mitt)run.gear.deepnet=true;run.rack[3]=newItem('runner');startGame();if(!$('intro').hidden)$('introGo').click();
  // put three pins on the front row
  const front=g.pins.filter(p=>!p.down).slice(0,4);front.forEach((p,i)=>{p.k=LK();p.c=[-3,-1,1,3][i];p.x=colX(p.c);p.y=pinY(p);p.v=8;});
  g.toastT=0;g.toast=null;for(const p of g.pins)p.down=false;g.sim={ball:{gutter:false},done:true};g.pins.find(p=>p.k<LK()).down=true;g.mode='settle';resolve();},process.argv[3]==='mitt');
for(let i=0;i<8;i++){await p.screenshot({path:`/tmp/cr${i}.png`,clip:{x:40,y:180,width:310,height:200}});await sleep(70);}
console.log(errs.join('\n'));await b.close();})();
