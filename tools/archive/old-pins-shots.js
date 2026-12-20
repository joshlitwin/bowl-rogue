var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Screenshots for "Also old pins showing up again" (Josh, 18 December, 17:22) into marketing/release-check/old-pins/, at 390x700 and 360x600:
//   before-<size>.png      the game as released in v5 (877631e), its page cut at the gear icons as on Josh's phone: the shop counter of his screenshot
//                          (Spare change, Fading, Slow, Lucky, Bench; Wedges or Tip jar), every pin, gear icon, crest and backdrop in the old drawings
//   after-<size>.png       the game now, whole: the same counter in the picked art
//   after-cut-<size>.png   the game now, cut at the same place on every load: after one reload it waits with Reload; nothing old is shown
// Served over local HTTP; the cut is a clean early end of the page. usage: node tools/old-pins-shots.js   env: PUPPETEER
const fs=require('fs'),path=require('path'),http=require('http'),{execSync}=require('child_process');const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..'),OUT=path.join(root,'marketing/release-check/old-pins');fs.mkdirSync(OUT,{recursive:true});
const NOW=fs.readFileSync(path.join(root,'labs/archive/grown-pins/index.html')),V5=execSync('git show 877631e:labs/archive/grown-pins/index.html',{cwd:root,maxBuffer:1<<26});
const gearCut=B=>{const S=B.toString('utf8'),i=S.indexOf('// Preview (14 December): the PixelLab gear icons');return Buffer.byteLength(S.slice(0,S.lastIndexOf('<script>',i)),'utf8');};
let page=NOW,cut=null;
const srv=http.createServer((req,res)=>{const u=decodeURIComponent(req.url.split('?')[0]);
  if(u==='/labs/archive/grown-pins/index.html'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(cut!=null?page.subarray(0,cut):page);return;}
  const f=path.join(root,u);if(f.startsWith(root)&&fs.existsSync(f)&&fs.statSync(f).isFile()){res.writeHead(200);res.end(fs.readFileSync(f));return;}res.writeHead(404);res.end();});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/labs/archive/grown-pins/index.html?guide=off`;
  const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
  for(const [w,h] of [[390,700],[360,600]]){
    for(const [name,pg,c] of [['before',V5,gearCut(V5)],['after',NOW,null],['after-cut',NOW,gearCut(NOW)]]){page=pg;cut=c;
      const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:2});
      await p.setRequestInterception(true);p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1'))return r.respond({status:404,body:''});r.continue();});
      await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});await p.goto(url,{waitUntil:'load'});await sleep(1500);
      if(name!=='after-cut')await p.evaluate(()=>{run.cash=9;rollOffers();
        run.gearOffer={kind:'gear',t:'wedges',name:GEAR.wedges.name,text:GEAR.wedges.text,cost:GEAR.wedges.cost,bought:false};run.gearOffer2={kind:'gear',t:'jar',name:GEAR.jar.name,text:GEAR.jar.text,cost:GEAR.jar.cost,bought:false};
        run.pinOffers=['spare','fading','slow','channel','bench'].map(t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}));$('shop').hidden=true;showShop();});
      await sleep(1200);const f=path.join(OUT,`${name}-${w}x${h}.png`);await p.screenshot({path:f});console.log('wrote',path.relative(root,f));await p.close();}}
  await b.close();srv.close();})().catch(e=>{console.error(e);process.exit(1);});
