var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Play the shop as a returning player, live: a copy of tools/tut-play.js (same commands, same 390 x 700 screen, same 2x screenshots, same throw)
// that opens the real game (not the Tutorial) in the shop after game 4 of a run, for new-player shop playtests (docs/playtests/SHOP-HARNESS.md).
// One Chrome per player stays open between calls, with its own profile (so its own localStorage), state folder and ports, apart from tut-play.js.
//
// usage: node tools/shop-play.js <player> <command> [args]
//   start                 open the game in the shop before game 5 (the set-up below), wait 1.5 s, screenshot
//   look                  screenshot now
//   tap X Y [X Y ...]     tap points (CSS px), 0.5 s apart, then screenshot
//   drag X1 Y1 X2 Y2      press at the first point, slide to the second over 0.4 s, screenshot while still held, let go, then screenshot (a touch, as a finger; tap and hold are mouse, as in tut-play.js)
//   hold X Y [MS]         press and hold (default 1500 ms), screenshot WHILE held, then let go
//   throw X Y             tap THROW at X Y when the needle is where a real player's tap would leave it (timing from Josh's own throws,
//                         mean 8 ms early, spread 79 ms), so it is usually green and sometimes not. Then waits 2.5 s, screenshot
//   wait MS               let MS pass, then screenshot
//   stop                  close this player's browser
//   log                   (the Drop lab only) print the lab's Results log
// Every command prints the screenshot path. State: /tmp/shopplay/<player>/ (SHOPDIR to change).
// Another page: PAGE=labs/archive/drop-sell/index.html node tools/shop-play.js <player> start opens the Drop lab in its own shop, with its Results log
// (its settings were retired on 9 December; later commands need no PAGE or QS).
/* The set-up (start): the page is told it is not a driven browser (navigator.webdriver false), so it behaves as on a phone: first-time tips,
   the progress gate (pieces open by progress) and the end-of-game timing are the real ones. Before it loads, its storage is seeded as a
   player on their fourth run would have it: progress with the first eleven track pieces open (Lantern, Glass, Big ball, Reroll, Lane bell, Bomb,
   Huddle, Small ball, Catch net, Fare, Plastic ball) and every first-time tip already seen (the first shop's tips come in the first shop; a player at game 5 has had
   four shops), except the "new" dot on Bomb and Fare, powers this player has never picked. Then, through the page's own functions: a new 4-boss run
   (chosen on the New run sheet), level 1's boss met and beaten, game 4 started with the rack below and won with 4 balls to spare, the win
   card's Shop button pressed, and this shop's stock set: $25; pins Runner (a copy of the Runner on the rack: levels it up), Huddle, Burner;
   powers Lantern, Bomb, Slow; balls Big and Small; gear Catch net; Reroll $2. Rack: headpin plain with Spark; 2 pin Twin; 5 pin Runner with
   Quick growth and Head start; 6 pin plain with Rent; 9 pin Target; the rest plain. No ball on the hook yet.
   (Kept out of the usage text, which prints the // lines above: players run this tool.) */
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),http=require('http');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const GAMEPAGE='labs/advancing-ten-pin/index.html';
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const [who,cmd,...args]=process.argv.slice(2);
if(!who||!cmd){console.log(fs.readFileSync(__filename,'utf8').split('\n').filter(l=>l.startsWith('//')).join('\n'));process.exit(1);}
const DIR=path.join(process.env.SHOPDIR||'/tmp/shopplay',who),SHOTS=path.join(DIR,'shots');fs.mkdirSync(SHOTS,{recursive:true});
// the page: the game unless PAGE names another (the Drop lab opens in its own shop, so the set-up below is skipped); kept for this player's later commands
const PAGEFILE=path.join(DIR,'page.json'),PG=cmd==='start'?{rel:process.env.PAGE||GAMEPAGE,qs:process.env.QS||''}:(()=>{try{return JSON.parse(fs.readFileSync(PAGEFILE,'utf8'));}catch(e){return{rel:GAMEPAGE,qs:''};}})();
const PAGE='file://'+path.join(__dirname,'..',PG.rel)+PG.qs,OWNSHOP=PG.rel!==GAMEPAGE;
const port=9900+[...who].reduce((a,c)=>(a*31+c.charCodeAt(0))%500,7);   // tut-play.js uses 9400-9899
const TIMINGS=[-152,63,-8,105,52,35,26,16,46,24,-31,-16,27,-45,-16,-30,45,-110,41,16,-22,-38,41,-33,-8,-42,-7,-23,5,45,94,34,73,10,38,54,21,-44,33,-2,156,74,30,-75,5,49,-34,44,-28,-147,-67,-96,53,-45,-157,-17,-10,-84,-135,2,-258,123,9,-158,-6,-18,17,33,38,57,-20,12,-60,30,-5,8,-40,22,60,-12];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
const up=()=>new Promise(r=>{http.get(`http://127.0.0.1:${port}/json/version`,s=>{s.resume();r(true);}).on('error',()=>r(false));});
// storage a fourth-run player has, written before the page's scripts run (start only)
const SEED=()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false,configurable:true});
  try{const S=localStorage;S.clear();
    S.setItem('advten-progress',JSON.stringify({v:1,met:{short:1,quota:1,flat:1},beat:{quota:1},lv:{2:1,3:1},wins:0,runs:3,tot:{pts:4200,pins:800,strikes:9,cash:50},open:11,rec:{game:7,ball:96,run:980},all:false,ps:{}}));
    const seen={};for(const k of ['throw','advance','redline','strike','mult','growth','onlane','early','earlyend','cap','broke','shop','pick','pw:quick','pw:head','pw:spark','pw:rent','pw:slow','pw:lantern',
      'boss:short','bossgo:short','boss:quota','bossgo:quota','boss:flat','bossgo:flat'])seen[k]=1;
    S.setItem('advten-tips',JSON.stringify({seen,shops:11}));S.setItem('advten-len','4');}catch(e){}};
// this run so far, through the page's own functions: games 1 to 3 won (level 1's boss beaten), game 4 won with 4 balls left, then the shop's stock
const SETUP=`(()=>{const L=$('lenOpts').querySelector('button[data-n="4"]');if(!$('lenSheet').hidden&&L)L.click();
  const b1=run.bosses[0],b2=run.bosses[1];progMark('met',b1);progMark('beat',b1);progMark('lv',2);
  for(const k of ['boss:'+b1,'bossgo:'+b1,'boss:'+b2])TIPS.seen[k]=1;tipsSave();
  const P=(t,pw)=>Object.assign(newItem(t),{pw:pw||[]});
  run.rack=[P('plain',['spark']),P('twin'),P('plain'),P('plain'),P('runner',['quick','head']),P('plain',['rent']),P('plain'),P('plain'),P('target'),P('plain')];
  run.hook=null;run.ball='house';run.gear={};run.cash=16;run.tot={pts:310,pins:96,strikes:2,cash:21,best:41,balls:24};
  run.game=3;stage=stageOf(run.game);fx=null;setChrome(stage);startGame();swapBtn();
  g.frames.forEach(f=>{f.balls=[];f.marks=[];});[14,9,22,31,18,26].forEach((v,i)=>g.frames[i].balls=[v]);g.frame=5;g.left=4;g.mode='over';g.endWait=0;
  endGame();$('winNext').click();
  const pin=t=>({kind:'pin',t,name:PINS[t].name,text:PINS[t].text(1),cost:PINS[t].cost,bought:false}),pow=t=>({kind:'pow',t,name:POWERS[t].name,text:POWERS[t].text(1),cost:POWERS[t].cost,bought:false});
  run.pinOffers=['runner','huddle','burner'].map(pin);run.powOffers=['lantern','bomb','slow'].map(pow);
  run.ballStock=['big','small'];run.ballOffers=run.ballStock.map(k=>({kind:'ball',t:k,name:BALLOFFERS[k].name,text:BALLOFFERS[k].text,cost:BALLOFFERS[k].cost,bought:false}));
  run.gearOffer={kind:'gear',t:'net',name:GEAR.net.name,text:GEAR.net.text,cost:GEAR.net.cost,bought:false};
  run.cash=25;run.rerolls=0;run.moves=0;run.bought=false;pending=null;pick=null;sel=null;gsel=null;composeOffers();topBar();showShop();
  return {game:run.game,cash:run.cash,offers:run.offers.map(o=>o.kind+':'+o.t),reroll:!$('shopReroll').hidden,tipsOff:TIPS.off,progOff:PROGOFF,bot:BOTPAGE};})()`;
(async()=>{
  if(cmd==='stop'){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}console.log('stopped');return;}
  if(cmd==='start'){if(await up()){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}await wait(500);}
    fs.rmSync(path.join(DIR,'chrome'),{recursive:true,force:true});if(fs.existsSync(SHOTS)&&fs.readdirSync(SHOTS).length){let k=1;while(fs.existsSync(SHOTS+'-'+k))k++;fs.renameSync(SHOTS,SHOTS+'-'+k);}fs.mkdirSync(SHOTS,{recursive:true});   // a second start keeps the earlier shots as shots-1, shots-2… (8 December: a two-part playtest lost part 1's)
    const ch=spawn(process.env.CHROME||'/usr/bin/google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',`--remote-debugging-port=${port}`,
      `--user-data-dir=${path.join(DIR,'chrome')}`,'--window-size=390,700','--force-device-scale-factor=2','about:blank'],{detached:true,stdio:'ignore'});ch.unref();
    for(let i=0;i<40&&!(await up());i++)await wait(200);}
  if(!(await up())){console.log('no browser for '+who+': run start first');process.exit(1);}
  const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`,defaultViewport:null});
  const p=(await b.pages()).find(x=>x.url().includes(path.basename(path.dirname(PG.rel))))||(await b.pages())[0];
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  // the phone screen; as in tut-play.js, the size lasts only while this call is connected, so let the page re-lay itself out first
  if(await p.evaluate(()=>innerWidth!==390||innerHeight!==700)){await p.setViewport({width:390,height:700,deviceScaleFactor:2});await wait(350);}
  const shoot=async tag=>{const n=fs.readdirSync(SHOTS).length+1,f=path.join(SHOTS,String(n).padStart(3,'0')+'-'+tag+'.png');await p.screenshot({path:f});return f;};
  if(cmd==='start'){const css=fontCss();await p.setRequestInterception(true);
    p.on('request',r=>{try{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();}catch(e){}});
    const sd=await p.evaluateOnNewDocument(SEED);
    await p.goto(PAGE,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(600);
    let st;if(OWNSHOP){for(let i=0;i<60&&!(await p.evaluate(()=>!!(window.DSLAB&&DSLAB.ready)));i++)await wait(100);st=await p.evaluate(()=>({page:location.pathname.split('/').slice(-2).join('/'),settings:window.DS||null,game:run.game,cash:run.cash}));}
    else st=await p.evaluate(SETUP);await p.removeScriptToEvaluateOnNewDocument(sd.identifier);fs.writeFileSync(PAGEFILE,JSON.stringify(PG));
    fs.writeFileSync(path.join(DIR,'setup.json'),JSON.stringify(st));await wait(1500);}
  else if(cmd==='tap'){for(let i=0;i+1<args.length;i+=2){await p.mouse.click(+args[i],+args[i+1]);await wait(500);}}
  else if(cmd==='drag'){const [x1,y1,x2,y2]=args.map(Number);   // a finger, not a mouse: a moved touch sends no click when it lifts. 8 December: a screenshot while still held, as a player watches the piece before letting go
    await p.touchscreen.touchStart(x1,y1);for(let i=1;i<=10;i++){await p.touchscreen.touchMove(x1+(x2-x1)*i/10,y1+(y2-y1)*i/10);await wait(40);}await wait(150);console.log((await shoot('drag-held'))+'  (still held)');await p.touchscreen.touchEnd();await wait(400);}
  else if(cmd==='hold'){await p.mouse.move(+args[0],+args[1]);await p.mouse.down();await wait(+args[2]||1500);}
  else if(cmd==='throw'){const ms=TIMINGS[Math.floor(Math.random()*TIMINGS.length)];
    const ok=await p.evaluate(()=>g.mode==='aim'&&g.ready);
    if(!ok)console.log('(the needle is not running: tap READY first)');
    else{for(let i=0;i<600;i++){const hit=await p.evaluate(ms=>{const n=Math.max(-1,Math.min(1,ms*4*needleHz()/1000));return Math.abs(tri(g.phase)-n)<.05;},ms);if(hit)break;await wait(4);}
      await p.mouse.click(+args[0],+args[1]);await wait(2500);}}
  else if(cmd==='wait'){await wait(+args[0]||1000);}
  else if(cmd==='log'){const L=await p.evaluate(()=>window.DSLOG?DSLOG.lines():null);console.log(L?L.join('\n'):'(no Results log on this page)');b.disconnect();process.exit(0);}
  else if(cmd!=='look'&&cmd!=='start'){console.log('unknown command '+cmd);}
  const n=fs.readdirSync(SHOTS).length+1,file=path.join(SHOTS,String(n).padStart(3,'0')+'-'+cmd+'.png');await p.screenshot({path:file});
  if(cmd==='hold')await p.mouse.up();
  console.log(file+(errs.length?'  page error: '+errs.join(' | '):''));
  b.disconnect();process.exit(0);})().catch(e=>{console.log('error: '+e.message);process.exit(1);});
