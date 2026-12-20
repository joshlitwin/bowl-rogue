var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Play the quiet first-run lab (labs/archive/first-run-quiet/) live, as a phone with no save sees it: Chrome is started with navigator.webdriver false
// (--disable-blink-features=AutomationControlled), so the game's tips and first-run behaviour are on, as they are on a real phone.
// One Chrome stays open between calls (the needle runs in real time). Screen 390 x 700 CSS px (or W H after start), screenshots at 2x.
//
// usage: node tools/first-run-quiet-play.js <command> [args]
//   start [query] [W H]   fresh profile, open the lab (query e.g. "?seed=3"), screenshot
//   look                  screenshot now
//   tap X Y [X Y ...]     tap points (CSS px), 0.5 s apart, then screenshot
//   drag X1 Y1 X2 Y2      a finger from the first point to the second over 0.4 s, then screenshot
//   hold X Y [MS]         press and hold, screenshot while held
//   throw X Y [N]         tap THROW at X Y when the needle is near the green's middle; N: that many shots 0.4 s apart while it plays out; screenshot
//   aim [modest]          set the aim (start, ring, bend) to the best throw that isn't a gutter, as the picks page's bot did (modest: 2-3 pins)
//   wait MS               let MS pass, screenshot
//   burst N [JS]          run JS in the page (if given), then N shots 0.3 s apart
//   eval JS               run JS in the page, print the result (JSON), screenshot
//   shot NAME             screenshot into marketing/release-check/first-run/first-run-quiet/NAME.png
//   stop                  close the browser
// State: /tmp/quietplay/ (outside the repo).
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),http=require('http');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const PAGE='file://'+path.join(__dirname,'..','labs/archive/first-run-quiet/index.html');
const OUT=path.join(__dirname,'..','marketing/release-check/first-run/first-run-quiet');
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
const [cmd,...args]=process.argv.slice(2);
if(!cmd){console.log(fs.readFileSync(__filename,'utf8').split('\n').filter(l=>l.startsWith('//')).join('\n'));process.exit(1);}
const DIR='/tmp/quietplay',SHOTS=path.join(DIR,'shots');fs.mkdirSync(SHOTS,{recursive:true});
const port=9731,wait=ms=>new Promise(r=>setTimeout(r,ms));
const fontCss=()=>{try{const f=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')})}`;
  return f('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>f('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join('')+f('silkscreen','silkscreen-latin-400-normal.woff2','Silkscreen',400);}catch(e){return '';}};
const up=()=>new Promise(r=>{http.get(`http://127.0.0.1:${port}/json/version`,s=>{s.resume();r(true);}).on('error',()=>r(false));});
const size=()=>{try{return JSON.parse(fs.readFileSync(path.join(DIR,'size.json'),'utf8'));}catch(e){return{w:390,h:700};}};
(async()=>{
  if(cmd==='stop'){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}console.log('stopped');return;}
  if(cmd==='start'){if(await up()){try{const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`});await b.close();}catch(e){}await wait(500);}
    fs.rmSync(path.join(DIR,'chrome'),{recursive:true,force:true});
    const W=+args[1]||390,H=+args[2]||700;fs.writeFileSync(path.join(DIR,'size.json'),JSON.stringify({w:W,h:H}));
    const ch=spawn(process.env.CHROME||'/usr/bin/google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',
      '--disable-blink-features=AutomationControlled',`--remote-debugging-port=${port}`,`--user-data-dir=${path.join(DIR,'chrome')}`,`--window-size=${W},${H}`,'--force-device-scale-factor=2','about:blank'],{detached:true,stdio:'ignore'});ch.unref();
    for(let i=0;i<40&&!(await up());i++)await wait(200);}
  if(!(await up())){console.log('no browser: run start first');process.exit(1);}
  const b=await puppeteer.connect({browserURL:`http://127.0.0.1:${port}`,defaultViewport:null});
  const p=(await b.pages()).find(x=>x.url().includes('first-run-quiet'))||(await b.pages())[0];
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  const S=size();if(await p.evaluate((w,h)=>innerWidth!==w||innerHeight!==h,S.w,S.h)){await p.setViewport({width:S.w,height:S.h,deviceScaleFactor:2});await wait(350);}
  if(cmd==='start'){const css=fontCss();await p.setRequestInterception(true);
    p.on('request',r=>{try{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();}catch(e){}});
    await p.goto(PAGE+(args[0]&&args[0].startsWith('?')?args[0]:''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);
    console.log('navigator.webdriver = '+await p.evaluate(()=>navigator.webdriver));}
  else if(cmd==='tap'){for(let i=0;i+1<args.length;i+=2){await p.mouse.click(+args[i],+args[i+1]);await wait(500);}}
  else if(cmd==='drag'){const [x1,y1,x2,y2]=args.map(Number);await p.touchscreen.touchStart(x1,y1);for(let i=1;i<=10;i++){await p.touchscreen.touchMove(x1+(x2-x1)*i/10,y1+(y2-y1)*i/10);await wait(40);}await wait(150);await p.touchscreen.touchEnd();await wait(600);}
  else if(cmd==='hold'){await p.mouse.move(+args[0],+args[1]);await p.mouse.down();await wait(+args[2]||1500);}
  else if(cmd==='throw'){const ok=await p.evaluate(()=>g.mode==='aim'&&g.ready);
    if(!ok)console.log('(the needle is not running: tap READY first)');
    else{for(let i=0;i<600;i++){if(await p.evaluate(()=>Math.abs(tri(g.phase))<.04))break;await wait(4);}await p.mouse.click(+args[0],+args[1]);const N=+args[2]||0;if(N){for(let i=0;i<N;i++){await wait(400);const n=fs.readdirSync(SHOTS).length+1;await p.screenshot({path:path.join(SHOTS,String(n).padStart(3,'0')+'-burst.png')});}}else await wait(2500);}}
  else if(cmd==='aim'){const a=await p.evaluate(modest=>{let best=null,bs=-1e9;
    for(let ex=40;ex<=320;ex+=4)for(const bend of[0,-12,12]){const cp=g.pins.map(q=>Object.assign({},q)),cs=newSim(cp,makePath(180,ex,bend),1,bend/90);let k=0;while(!cs.done&&k++<4000)tick(cs);
      const down=cp.filter(q=>q.down);if(cs.ball.gutter)continue;const v=down.reduce((a,q)=>a+q.v,0);const sc=modest?(down.length>=2&&down.length<=3?100-down.length:-1):v;if(sc>bs){bs=sc;best={ex,bend,v};}}
    if(best){g.sx=180;g.ex=best.ex;g.bend=best.bend;g.bx=(180+best.ex)/2+best.bend/2;fixBend();}return best;},args[0]==='modest');console.log('aim',JSON.stringify(a));}
  else if(cmd==='wait'){await wait(+args[0]||1000);}
  else if(cmd==='burst'){if(args[1])await p.evaluate(src=>{(0,eval)(src);},args.slice(1).join(' '));for(let i=0;i<(+args[0]||5);i++){await wait(300);const n=fs.readdirSync(SHOTS).length+1;await p.screenshot({path:path.join(SHOTS,String(n).padStart(3,'0')+'-burst.png')});}}
  else if(cmd==='eval'){const r=await p.evaluate(src=>{try{const v=(0,eval)(src);return JSON.stringify(v===undefined?null:v);}catch(e){return 'ERR '+e.message;}},args.join(' '));console.log(r);}
  else if(cmd==='shot'){fs.mkdirSync(OUT,{recursive:true});const f=path.join(OUT,args[0]+'.png');await p.screenshot({path:f});
    const sc=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,iw:innerWidth,ih:innerHeight}));
    console.log(f+'  scroll '+sc.sw+'x'+sc.sh+' in '+sc.iw+'x'+sc.ih+(sc.sh>sc.ih||sc.sw>sc.iw?'  SCROLLS':'')+(errs.length?'  page error: '+errs.join(' | '):''));b.disconnect();process.exit(0);}
  else if(cmd!=='look'&&cmd!=='start'){console.log('unknown command '+cmd);}
  const n=fs.readdirSync(SHOTS).length+1,file=path.join(SHOTS,String(n).padStart(3,'0')+'-'+cmd+'.png');await p.screenshot({path:file});
  if(cmd==='hold')await p.mouse.up();
  console.log(file+(errs.length?'  page error: '+errs.join(' | '):''));
  b.disconnect();process.exit(0);})().catch(e=>{console.log('error: '+e.message);process.exit(1);});
