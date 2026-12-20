// Play the game the cover's Play opens (labs/first-run-guide/ since 20 December; before that Grown pins, now labs/archive/grown-pins/) live, from its Tutorial: a copy of tools/tut-play.js for the
// 11 December playtest (docs/playtests/2026-12-11-grown/). One Chrome per player stays open between calls, so the needle runs in real time.
// The screen is 390 x 700 CSS px; screenshots are saved at 2x (780 x 1400).
//
// usage: node tools/grown-play.js <player> <command> [args]
//   start                 open the Tutorial (?tutorial=1&new=1&fr=on: the guided first run, inside a real run; fr=on because the game turns the first run off in a driven browser), fresh, wait 1.5 s, screenshot
//   start phone           open the page the way a phone does on a first visit: a fresh device, plain URL (no ?tutorial), and the page told it is
//                         not a driven browser (navigator.webdriver false), so Play, the guide, the tips and the New run sheet behave as for a real
//                         player. Without it the game turns its tips and guide off in any automated browser (19 December: Walt's "untaught" game 1)
// Every report should say which it played: start prints it, and log prints it first (also in <PLAYDIR>/<player>/mode.txt).
// GAME_PAGE=labs/<lab>/index.html (or an absolute path) plays another page; /tmp/tutplay/page.txt, a frozen copy, still wins when it is set.
//   newrun [all] [1-5]    a new real run in the same browser (?new=1, the starter shop that opens up over runs; 'all': the whole shop open;
//                         1-5: the difficulty, House Club Open Masters Legend, as ?diff=), screenshot
//   log                   print the game's Results log (what the Copy button copies)
//   look                  screenshot now
//   tap X Y [X Y ...]     tap points (CSS px), 0.5 s apart, then screenshot
//   drag X1 Y1 X2 Y2      press at the first point, slide to the second over 0.4 s, screenshot while still held, let go, then screenshot
//   hold X Y [MS]         press and hold (default 1500 ms), screenshot WHILE held, then let go
//   throw X Y             tap THROW at X Y when the needle is where a real player's tap would leave it: the timing is drawn
//                         from Josh's own 191 throws (mean 8 ms early, spread 79 ms), so it is usually green and sometimes not.
//                         (A person watches the needle; an agent can't, so this stands in for watching.) Then waits 2.5 s, screenshot
//   wait MS               let MS pass (the ball rolls, the advance plays), then screenshot
//   stop                  close this player's browser
// Every command prints the screenshot path. State: /tmp/tutplay/<player>/.
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),http=require('http');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE='file://'+(()=>{try{const p=fs.readFileSync('/tmp/tutplay/page.txt','utf8').trim();if(p&&fs.existsSync(p))return p;}catch(e){}const gp=process.env.GAME_PAGE;if(gp)return path.isAbsolute(gp)?gp:path.join(__dirname,'..',gp);return path.join(__dirname,'..','labs/first-run-guide/index.html');})();   // /tmp/tutplay/page.txt: a frozen copy for a round, so work on the page doesn't change it under the players
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const [who,cmd,...args]=process.argv.slice(2);
if(!who||!cmd){console.log(fs.readFileSync(__filename,'utf8').split('\n').filter(l=>l.startsWith('//')).join('\n'));process.exit(1);}
const DIR=path.join(process.env.PLAYDIR||'/tmp/grownplay',who),SHOTS=path.join(DIR,'shots');fs.mkdirSync(SHOTS,{recursive:true});
const MODEF=path.join(DIR,'mode.txt'),PHONE=cmd==='start'?args[0]==='phone':(()=>{try{return fs.readFileSync(MODEF,'utf8').startsWith('phone');}catch(e){return false;}})();
const MODE=PHONE?'phone: Play on a fresh device, guide and tips on (navigator.webdriver false)':'test browser: the Tutorial (?tutorial=1), tips and guide forced on, no New run sheet';
const port=9000+[...who].reduce((a,c)=>(a*31+c.charCodeAt(0))%500,7);
const TIMINGS=[-152,63,-8,105,52,35,26,16,46,24,-31,-16,27,-45,-16,-30,45,-110,41,16,-22,-38,41,-33,-8,-42,-7,-23,5,45,94,34,73,10,38,54,21,-44,33,-2,156,74,30,-75,5,49,-34,44,-28,-147,-67,-96,53,-45,-157,-17,-10,-84,-135,2,-258,123,9,-158,-6,-18,17,33,38,57,-20,12,-60,30,-5,8,-40,22,60,-12];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
const up=()=>new Promise(r=>{http.get(`http://127.0.0.1:${port}/json/version`,s=>{s.resume();r(true);}).on('error',()=>r(false));});
(async()=>{
  if(cmd==='stop'){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}console.log('stopped');return;}
  if(cmd==='start'){if(await up()){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}await wait(500);}
    fs.rmSync(path.join(DIR,'chrome'),{recursive:true,force:true});if(fs.existsSync(SHOTS)&&fs.readdirSync(SHOTS).length){let k=1;while(fs.existsSync(SHOTS+'-'+k))k++;fs.renameSync(SHOTS,SHOTS+'-'+k);}fs.mkdirSync(SHOTS,{recursive:true});   // a second start keeps the earlier shots as shots-1, shots-2… (8 December: a two-part playtest lost part 1's)
    const ch=spawn(process.env.CHROME||'/usr/bin/google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',`--remote-debugging-port=${port}`,
      `--user-data-dir=${path.join(DIR,'chrome')}`,'--window-size=390,700',...(PHONE?['--disable-blink-features=AutomationControlled']:[]),'--force-device-scale-factor=2','about:blank'],{detached:true,stdio:'ignore'});ch.unref();
    for(let i=0;i<40&&!(await up());i++)await wait(200);}
  if(!(await up())){console.log('no browser for '+who+': run start first');process.exit(1);}
  const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`,defaultViewport:null});
  const p=(await b.pages()).find(x=>x.url().includes(path.basename(path.dirname(PAGE))))||(await b.pages())[0];
  if(PHONE)await p.evaluateOnNewDocument(()=>{try{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false,configurable:true});}catch(e){}});   // a phone: the page is not told it is driven (also on a reload)
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  // the phone screen. The size set here lasts only while this call is connected (between calls headless Chrome lays the page out at its own window size,
  // 500 wide), so after setting it, let the game re-lay itself out and the walkthrough re-place its highlight before acting or taking the screenshot (5 December)
  if(await p.evaluate(()=>innerWidth!==390||innerHeight!==700)){await p.setViewport({width:390,height:700,deviceScaleFactor:2});await wait(350);}
  const shoot=async tag=>{const n=fs.readdirSync(SHOTS).length+1,f=path.join(SHOTS,String(n).padStart(3,'0')+'-'+tag+'.png');await p.screenshot({path:f});return f;};
  if(cmd==='start'){const css=fontCss();await p.setRequestInterception(true);
    p.on('request',r=>{try{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();}catch(e){}});
    fs.writeFileSync(MODEF,PHONE?'phone\n':'tutorial\n');console.log('playing as '+MODE);
    await p.goto(PAGE+(PHONE?'':'?tutorial=1&new=1&fr=on'),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);}
  else if(cmd==='newrun'){const dn=args.find(x=>/^[1-5]$/.test(x));await p.goto(PAGE+'?new=1&progress='+(args.includes('all')?'off':'on')+(dn?'&diff='+dn:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);}
  else if(cmd==='log'){console.log('played as '+MODE);console.log(await p.evaluate(()=>logText()));b.disconnect();process.exit(0);}
  else if(cmd==='tap'){for(let i=0;i+1<args.length;i+=2){await p.mouse.click(+args[i],+args[i+1]);await wait(500);}}
  else if(cmd==='drag'){const [x1,y1,x2,y2]=args.map(Number);   // a finger (8 December: was a mouse); a screenshot while still held, as a player watches the piece before letting go, then let go
    await p.touchscreen.touchStart(x1,y1);for(let i=1;i<=10;i++){await p.touchscreen.touchMove(x1+(x2-x1)*i/10,y1+(y2-y1)*i/10);await wait(40);}await wait(150);console.log((await shoot('drag-held'))+'  (still held)');await p.touchscreen.touchEnd();await wait(400);}
  else if(cmd==='hold'){await p.mouse.move(+args[0],+args[1]);await p.mouse.down();await wait(+args[2]||1500);}
  else if(cmd==='throw'){const ms=TIMINGS[Math.floor(Math.random()*TIMINGS.length)];
    const ok=await p.evaluate(()=>g.mode==='aim'&&g.ready);
    if(!ok)console.log('(the needle is not running: tap READY first)');
    else{for(let i=0;i<600;i++){const hit=await p.evaluate(ms=>{const n=Math.max(-1,Math.min(1,ms*4*needleHz()/1000));return Math.abs(tri(g.phase)-n)<.05;},ms);if(hit)break;await wait(4);}
      await p.mouse.click(+args[0],+args[1]);await wait(2500);}}
  else if(cmd==='wait'){await wait(+args[0]||1000);}
  else if(cmd!=='look'&&cmd!=='start'){console.log('unknown command '+cmd);}
  const n=fs.readdirSync(SHOTS).length+1,file=path.join(SHOTS,String(n).padStart(3,'0')+'-'+cmd+'.png');await p.screenshot({path:file});
  if(cmd==='hold')await p.mouse.up();
  console.log(file+(errs.length?'  page error: '+errs.join(' | '):''));
  b.disconnect();process.exit(0);})().catch(e=>{console.log('error: '+e.message);process.exit(1);});
