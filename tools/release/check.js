// Checks the frozen release (play/, built by tools/release/build.js) in headless Chrome, as a new player on a phone would meet it.
// usage: node tools/release/check.js [--shots DIR] [--cover-shots DIR] [--skip-play]
// What it does (each part prints PASS/FAIL/NOTE lines; screenshots go to DIR, default marketing/release-check/<version>/; the cover's to marketing/release-check/cover/):
//   0. the cover (play/, the release's front page): fresh at 390x700, 360x600 and 1440x900 (no scroll, no Labs, its links, nothing from another site);
//      with a run saved (one ball thrown in the game) it says Continue; the game's menu To the cover comes back to play/; Play opens play/game/
//   1. first screen of the game: play/game/ in a fresh profile at 390x700 and 360x600 (does the guide's first box sit over the New run sheet?)
//   2. a run at 390x700 with an iPhone Safari user agent: the live game is opened first so it has keys of its own; then the release is played:
//      game 1 with steady throws (to reach the shop if it is won), then poor throws until the run is over. Share is tapped (clipboard fallback:
//      headless Chrome has no share sheet) and the text is printed. The home screen note must stay away: this is a new player's first run.
//      Every storage write the release makes is recorded; the live game's keys are compared before and after.
//   3. a run at 360x600 (Android Chrome user agent): poor throws until Run over; no home screen note; Run over fits the screen.
// For the Send notes link to show, the checks play a throwaway copy built with a placeholder FEEDBACK_URL (play/ itself is not changed).
// Headless Chrome is driven with a mouse on a touch-sized screen and navigator.webdriver reported false (so the game behaves as for a person:
// tips, the guide and the New run sheet on). Not covered: real touch, iOS Safari, the real share sheet, home-screen behaviour, sound.
const fs=require('fs'),path=require('path'),http=require('http'),{execFileSync}=require('child_process');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..');
const argv=process.argv.slice(2),flag=k=>{const i=argv.indexOf(k);if(i<0)return null;const v=argv[i+1];argv.splice(i,2);return v;};
const rel=JSON.parse(fs.readFileSync(path.join(root,'play/release.json'),'utf8')),VERSION=rel.version;
const SHOTS=path.resolve(flag('--shots')||path.join(root,'marketing/release-check',VERSION)),SKIPPLAY=argv.includes('--skip-play');
const COVERSHOTS=path.resolve(flag('--cover-shots')||path.join(root,'marketing/release-check/cover'));
fs.mkdirSync(SHOTS,{recursive:true});fs.mkdirSync(COVERSHOTS,{recursive:true});
const TEST='/tmp/tl-release-check/play-test';
execFileSync('node',[path.join(__dirname,'build.js'),VERSION,'--out',TEST,'--feedback','https://example.com/notes-form'],{stdio:'ignore'});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const UA_IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const UA_DESKTOP='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const UA_ANDROID='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';
const results=[];const say=(kind,msg)=>{results.push(kind+' '+msg);console.log(kind+' '+msg);};

// ---- a static server: /bowl-rogue/ is the repo, /bowl-rogue/play-test/ the throwaway copy (same origin, as on GitHub Pages)
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.txt':'text/plain'};
const server=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(!u.startsWith('/bowl-rogue/')){r.writeHead(404);return r.end();}u=u.slice(11);
  let f=u.startsWith('/play-test/')?path.join(TEST,u.slice(10)):path.join(root,u);if(f.endsWith('/'))f+='index.html';
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d);});});

async function browser(name,{w,h,ua}){const dir='/tmp/tl-release-check/profile-'+name;fs.rmSync(dir,{recursive:true,force:true});
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:'new',userDataDir:dir,args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--autoplay-policy=no-user-gesture-required']});
  const p=(await b.pages())[0];await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});await p.setUserAgent(ua);
  await p.evaluateOnNewDocument(()=>{try{sessionStorage.setItem('tl-lights','1');sessionStorage.setItem('tl-play-lights','1');}catch(e){}Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});
    // every write to storage, with the page that made it, so the check can list what the release touches
    const W=window.__writes=[];for(const fn of ['setItem','removeItem']){const o=Storage.prototype[fn];Storage.prototype[fn]=function(k){W.push(fn+' '+k);return o.apply(this,arguments);};}});
  const log={errors:[],console:[],requests:[]};p.on('pageerror',e=>log.errors.push(String(e)));
  p.on('console',m=>{if(m.type()==='error')log.console.push(m.text());});p.on('request',r=>log.requests.push(r.url()));
  await b.defaultBrowserContext().overridePermissions(`http://127.0.0.1:${PORT}`,['clipboard-read','clipboard-write','clipboard-sanitized-write']);
  return {b,p,log};}
let PORT=0;const base=()=>`http://127.0.0.1:${PORT}/bowl-rogue/`;
const state=p=>p.evaluate(()=>{const on=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none';
  return {sheets:[...document.querySelectorAll('.sheet')].filter(on).map(e=>e.id),coach:on(document.getElementById('coach'))&&on(document.querySelector('#coach .ccap')),
    mode:typeof g!=='undefined'&&g?g.mode:null,ready:!!(typeof g!=='undefined'&&g&&g.ready),game:typeof run!=='undefined'&&run?run.game:null,a2hs:!!document.getElementById('homeNote')};});
const visible=async(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden';},sel);
const tap=async(p,sel)=>{const e=await p.$(sel);if(!e)return false;try{await e.click();return true;}catch(x){return false;}};
const fits=p=>p.evaluate(()=>{const o=[];if(document.documentElement.scrollHeight>innerHeight+1)o.push('page scrolls '+document.documentElement.scrollHeight+'>'+innerHeight);
  for(const s of document.querySelectorAll('.sheet')){if(s.hidden||getComputedStyle(s).display==='none')continue;const b=s.firstElementChild,r=b.getBoundingClientRect();
    if(b.scrollHeight>b.clientHeight+1)o.push('#'+s.id+' box scrolls '+b.scrollHeight+'>'+b.clientHeight);if(r.bottom>innerHeight+1||r.top<-1)o.push('#'+s.id+' box off screen '+Math.round(r.top)+'..'+Math.round(r.bottom));
    for(const x of b.querySelectorAll('button,a')){const q=x.getBoundingClientRect();if(q.width&&(q.bottom>innerHeight||q.right>innerWidth+1||q.left<-1))o.push('#'+s.id+' '+(x.id||x.textContent.trim())+' outside the screen');}}
  return o;});
const labWords=p=>p.evaluate(()=>{const o=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.nodeValue;if(!/\b(labs?|results log|copy log)\b/i.test(t))continue;const e=n.parentElement;if(!e||e.closest('script,style,textarea'))continue;const r=e.getBoundingClientRect();
    if(r.width&&r.height&&e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden')o.push(t.trim().slice(0,60));}return o;});
async function shot(p,name){const lw=await labWords(p);if(lw.length)say('FAIL','lab words on screen at '+name+': '+lw.join(' | '));const f=path.join(SHOTS,name+'.png');await p.screenshot({path:f});return f;}

// one ball: READY, then THROW when the needle is near `at` (0: centre, 1: the end)
async function throwBall(p,at){if(!(await p.evaluate(()=>g.mode==='aim'&&!g.ready)))return;await tap(p,'#throw');await wait(250);
  if(!(await p.evaluate(()=>g.mode==='aim'&&g.ready)))return;
  for(let i=0;i<900;i++){if(await p.evaluate(t=>Math.abs(Math.abs(tri(g.phase))-t)<.04,at))break;await wait(3);}await tap(p,'#throw');await wait(400);}
// play until a sheet in `until` shows (or time runs out); throws at `at`; handles the guide, New run, boss intros
async function playUntil(p,until,at,ms=240000,onStep,stopIf){const t0=Date.now();let last='';
  while(Date.now()-t0<ms){const s=await state(p);if(onStep)await onStep(s);if(stopIf&&await stopIf(s))return 'stop';
    const hit=s.sheets.find(x=>until.includes(x));if(hit){await wait(1800);return hit;}
    if(s.sheets.includes('lenSheet')){if(s.coach)await tap(p,'#coach .cskip');await tap(p,'#lenGo');await wait(800);continue;}   /* 18 December, 16:34: every run is six bosses; the sheet has no length, Start starts */
    // v8, the first-run guide: its intro and boss-win sheets, and her lines (Next on a read line; a line that asks for something just waits for the play)
    if(s.sheets.includes('frGoal')){await tap(p,'#frGoalGo');await wait(700);continue;}
    if(s.sheets.includes('frCheer')){await tap(p,'#frCheerGo');await wait(700);continue;}
    if(s.coach){if(await visible(p,'#coach .cnext:not([hidden])')){await tap(p,'#coach .cnext');await wait(450);continue;}
      if(await visible(p,'#coach .cskip:not([hidden])')){await tap(p,'#coach .cskip');await wait(400);continue;}}
    if(s.sheets.includes('intro')){await wait(800);await tap(p,'#introGo');await wait(800);continue;}
    if(s.sheets.includes('win')){await wait(2500);await tap(p,'#winNext');await wait(1200);continue;}
    if(s.sheets.length){const k=s.sheets.join(',');if(k!==last){last=k;console.log('  (waiting with '+k+' open)');}await wait(500);continue;}
    if(s.mode==='aim'){await throwBall(p,at);continue;}
    await wait(300);}
  return null;}
async function leaveShop(p){   // the shop's Game N button (#shopNext); a second tap if the first only asked
  for(let i=0;i<3;i++){if(!(await state(p)).sheets.includes('shop'))return true;const t=await p.evaluate(()=>{const b=document.getElementById('shopNext');return b?b.textContent.trim():null;});
    console.log('  shop: tapping "'+t+'"');await tap(p,'#shopNext');await wait(1800);}
  return !(await state(p)).sheets.includes('shop');}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',()=>{PORT=server.address().port;r();}));
  console.log('release '+VERSION+' (commit '+rel.commit.slice(0,7)+'); screenshots in '+SHOTS);

  // ---- 0. static: every key the game names, and how the release stores it
  {const s=fs.readFileSync(path.join(root,'play/game/index.html'),'utf8');
    const keys=[...new Set([...s.matchAll(/['"`](advten-[\w-]+|pinrun-[\w-]+)['"`]/g)].map(m=>m[1]))].sort();
    say('NOTE',`the game names ${keys.length} storage keys (advten-…, pinrun-…); in the release each is stored as tl-play-<key after the game's own advten-grown- mapping>`);
    say(/S=window\.TL_STORE;/.test(s)&&!/fonts\.(googleapis|gstatic)/.test(s)&&/<title>Temperance Lanes<\/title>/.test(s)?'PASS':'FAIL','play/game/index.html: storage through TL_STORE, no Google Fonts, title Temperance Lanes');
    const og=[...s.matchAll(/<meta (?:property|name)="(og:[\w:]+|twitter:[\w:]+)" content="([^"]*)">/g)].map(m=>m[1]+'='+m[2]);say('NOTE','link-preview tags: '+og.join(' | '));}

  // ---- 0. the cover, the release's front page
  {const s=fs.readFileSync(path.join(root,'play/index.html'),'utf8');
    const og=[...s.matchAll(/<meta (?:property|name)="(og:[\w:]+|twitter:[\w:]+)" content="([^"]*)">/g)].map(m=>m[1]+'='+m[2]);say('NOTE','cover link-preview tags: '+og.join(' | '));
    const man=JSON.parse(fs.readFileSync(path.join(root,'play/manifest.webmanifest'),'utf8'));
    say(man.start_url==='./'&&/rel="manifest" href="manifest\.webmanifest"/.test(s)?'PASS':'FAIL',`manifest start_url "${man.start_url}" from play/: the cover`);}
  const cover=p=>p.evaluate(()=>{const r=e=>{const q=e.getBoundingClientRect();return q.width&&q.height&&q.bottom<=innerHeight+1&&q.top>=-1&&q.left>=-1&&q.right<=innerWidth+1;};
    const line=document.getElementById('line').getBoundingClientRect(),ui=document.querySelector('.ui').getBoundingClientRect();
    return{scroll:document.documentElement.scrollHeight>innerHeight+1||document.documentElement.scrollWidth>innerWidth+1,links:[...document.querySelectorAll('a:not([hidden])')].map(a=>a.textContent.trim()+' -> '+a.getAttribute('href')),
      onScreen:[...document.querySelectorAll('a:not([hidden]),#line p')].every(r),gap:Math.round(ui.top-line.bottom),text:document.body.innerText.replace(/\s+/g,' ').trim()};});
  for(const [w,h] of [[390,700],[360,600],[1440,900]]){const {b,p,log}=await browser('cover-'+w,{w,h,ua:w<900?UA_IPHONE:UA_DESKTOP});
    if(w>=900)await p.setViewport({width:w,height:h,deviceScaleFactor:1,isMobile:false,hasTouch:false});
    await p.goto(base()+'play/',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);
    const c=await cover(p),f=path.join(COVERSHOTS,`cover-${w}x${h}.png`);await p.screenshot({path:f});
    const want=['Play -> game/','LeagueBeat a boss -> null','Tutorial -> game/?tutorial=1&new=1','New run -> game/?new=1','Unlocks -> game/?unlocks=1','Settings -> game/?settings=1'];
    say(!c.scroll&&c.onScreen&&JSON.stringify(c.links)===JSON.stringify(want)&&!/labs?/i.test(c.text)?'PASS':'FAIL',`cover ${w}x${h}: ${c.scroll?'SCROLLS':'no scroll'}, everything ${c.onScreen?'on screen':'NOT on screen'}, ${c.gap}px between the pitch and the buttons; links [${c.links.join(' | ')}]; text "${c.text}". ${f}`);
    const ext=log.requests.filter(u=>!u.startsWith(`http://127.0.0.1:${PORT}/`)&&!u.startsWith('data:')&&!u.startsWith('blob:'));
    say(ext.length||log.errors.length||log.console.length?'FAIL':'PASS',`cover ${w}x${h}: requests outside the site ${ext.length?ext.join(', '):'none'} (fonts: ${log.requests.filter(u=>u.endsWith('.woff2')).map(u=>u.split('/').pop()).join(', ')}); errors ${[...log.errors,...log.console].join(' | ')||'none'}`);
    if(w===390){await tap(p,'#play');await wait(2000);say(p.url().endsWith('/bowl-rogue/play/game/')?'PASS':'FAIL','Play on the cover opens '+p.url());}
    await b.close();}
  // a run saved: one ball thrown in the release (the throwaway copy), then the cover; the menu's To the cover; New run asks first
  {const {b,p,log}=await browser('cover-saved',{w:390,h:700,ua:UA_IPHONE});
    await p.goto(base()+'play-test/game/',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1200);
    await playUntil(p,['__none'],0,60000,null,async s=>s.mode==='aim'&&!s.sheets.length&&!s.coach);
    await throwBall(p,0);await wait(4000);
    const key=await p.evaluate(()=>Object.keys(localStorage).filter(k=>/save/.test(k)).join(', '));
    await p.evaluate(()=>{document.getElementById('menuSheet').hidden=false;});await wait(400);
    await tap(p,'#menuCover');await wait(2500);
    const back=p.url();const c=await cover(p),btn=await p.evaluate(()=>document.getElementById('play').textContent.trim());
    const f=path.join(COVERSHOTS,'cover-390x700-continue.png');await p.screenshot({path:f});
    say(back.endsWith('/play-test/')?'PASS':'FAIL','the game menu\'s To the cover goes to the release\'s cover: '+back);
    say(/^Continue( ?\d+ boss(es)? beaten)?$/.test(btn)&&!c.scroll?'PASS':'FAIL',`cover with a run saved (save keys: ${key}): Play says "${btn}", ${c.scroll?'SCROLLS':'no scroll'}. ${f}`);
    await tap(p,'#fresh');await wait(500);const ask=await p.evaluate(()=>[document.getElementById('fresh').textContent,location.pathname]);
    say(ask[0]==='Drop this run?'&&ask[1].endsWith('/play-test/')?'PASS':'FAIL',`New run with a run saved first asks: "${ask[0]}" (still on ${ask[1]})`);
    // 29 December: a bare link never drops a saved run, it opens it and asks; only the cover's button, tapped again after it asks, starts the Tutorial
    await p.goto(base()+'play-test/game/?tutorial=1&new=1&diff=5&debug=1',{waitUntil:'load'});await wait(1500);const kept=await p.evaluate(()=>Object.keys(localStorage).some(k=>/len6-save$/.test(k)));
    say(/\/play-test\/game\/$/.test(p.url())&&kept?'PASS':'FAIL','a bare Tutorial link with a run saved keeps the run, and drops every other parameter: '+p.url());
    await p.goto(base()+'play-test/',{waitUntil:'load'});await wait(1500);await tap(p,'#tutorial');await wait(900);const askT=await p.evaluate(()=>document.getElementById('tutorial').textContent);await tap(p,'#tutorial');await wait(3000);
    const tut=await p.evaluate(()=>typeof FR!=='undefined'&&FR.on&&frRun1());say(askT==='Drop run?'&&/\/play-test\/game\/\?tutorial=1$/.test(p.url())&&tut?'PASS':'FAIL',`the cover's Tutorial asks first ("${askT}"), then plays the first run: ${p.url()}`);
    say(log.errors.length||log.console.length?'FAIL':'PASS',`cover with a run saved: page errors ${log.errors.length}, console errors ${log.console.length} ${[...log.errors,...log.console].join(' | ')}`);
    await b.close();}

  // ---- 1. the game's first screen in a fresh browser
  for(const [w,h] of [[390,700],[360,600]]){const {b,p,log}=await browser('first-'+w,{w,h,ua:UA_IPHONE});
    await p.goto(base()+'play/game/',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1500);
    const s=await state(p);const f=await shot(p,`first-screen-${w}x${h}`);
    const cover=await p.evaluate(()=>{const b=document.querySelector('#lenGo');if(!b)return null;const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e?(e.closest('#coach')?'the guide ('+e.className+')':e.closest('#lenSheet')?'the New run sheet':e.tagName):null;});
    say(s.coach&&s.sheets.includes('lenSheet')?'NOTE':'PASS',`first screen ${w}x${h}: sheets [${s.sheets}], guide box ${s.coach?'up':'not up'}; a tap on Start lands on ${cover}. ${f}`);
    if(s.coach){await tap(p,'#coach .cnext');await wait(700);const s2=await state(p);const f2=await shot(p,`first-screen-${w}x${h}-after-next`);
      say('NOTE',`  after the guide's Next: sheets [${s2.sheets}], guide box ${s2.coach?'still up':'gone'}. ${f2}`);}
    say(log.errors.length||log.console.length?'FAIL':'PASS',`first screen ${w}x${h}: page errors ${log.errors.length}, console errors ${log.console.length} ${[...log.errors,...log.console].join(' | ')}`);
    await b.close();}
  if(SKIPPLAY){server.close();return;}

  // ---- 2. a run at 390x700, iPhone Safari user agent
  {const {b,p,log}=await browser('run-390',{w:390,h:700,ua:UA_IPHONE});
    await p.goto(base()+'labs/first-run-guide/',{waitUntil:'load'});await wait(2500);   // the live game, so it has keys of its own
    await p.evaluate(()=>localStorage.setItem('advten-grown-sentinel','live game data'));
    const before=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])));
    await p.goto(base()+'play-test/game/?droplab=1&diff=5&debug=1',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1200);
    say(p.url().endsWith('/play-test/game/')?'PASS':'FAIL','query parameters dropped on load: '+p.url());
    await p.evaluate(()=>window.__writes.length=0);log.requests.length=0;   // from here on, only what the release asks for
    let a2hsAt=null,a2hsShot=null;
    // staged: a headless driver can't aim (straight throws push pins over the red line and score 0), so game 1's target is set to 1 once the run
    // has started; the win card, the Shop button and the shop are then the game's own
    await playUntil(p,['__none'],0,60000,null,async s=>s.mode==='aim'&&!s.sheets.length&&!s.coach);
    await p.evaluate(()=>{run.target=1;try{board();}catch(e){}const t=document.getElementById('tgt');if(t)t.textContent='1';});say('NOTE','staged: game 1 target set to 1 by the check, to reach the shop');
    const watch=async s=>{if(s.a2hs&&!a2hsAt){a2hsAt=s.sheets.join(',')||'lane';a2hsShot=await shot(p,'a2hs-hint-390x700');}};
    const end1=await playUntil(p,['shop','over','champ'],0,300000,watch);
    if(end1==='shop'){const f=await shot(p,'shop-390x700');say('PASS','game 1 won, the shop reached. '+f);
      say((await p.$$('#homeNote')).length?'FAIL':'PASS','the Add to Home Screen line went with the win card (not over the shop)');
      await wait(1500);const left=await leaveShop(p);await wait(1500);say(left?'PASS':'FAIL','left the shop for game 2');}
    else say('NOTE','game 1 ended on '+end1+' (no shop this time)');
    say(a2hsAt?'FAIL':'PASS','no home screen note in a new player\'s first run (tools/home-note-test.js has the rest)');
    if(await visible(p,'#homeNote'))await tap(p,'#homeNote .x');
    const end=end1==='shop'?await playUntil(p,['over','champ'],.97,400000):end1;
    if(end==='champ'){await shot(p,'champ-390x700');await tap(p,'#champRack');await wait(2500);}
    if(!(await state(p)).sheets.includes('over')){say('FAIL','no Run over screen reached');}
    else{await wait(2500);const f=await shot(p,'run-over-390x700');const bad=await fits(p);
      say(bad.length?'FAIL':'PASS',`Run over at 390x700 with Share and Send notes${bad.length?': '+bad.join('; '):', fits without scrolling'}. ${f}`);
      say((await (await p.$$('#homeNote')).length)?'FAIL':'PASS','no home screen note over Run over');
      const notes=await p.evaluate(()=>{const a=document.querySelector('#over .tlnotes');return a&&!a.hidden?a.href:null;});
      say(notes&&/[?&]v=/.test(notes)?'PASS':'FAIL','Send notes link at Run over: '+notes);
      await tap(p,'#tlShareOver');await wait(600);
      let clip=null;try{await p.bringToFront();clip=await p.evaluate(()=>navigator.clipboard.readText());}catch(e){clip='(could not read the clipboard: '+e.message+')';}
      const btn=await p.evaluate(()=>document.getElementById('tlShareOver').textContent);
      say(clip&&/Temperance Lanes/.test(clip)?'PASS':'FAIL',`Share at Run over (no share sheet in headless Chrome, so the clipboard fallback; the button says "${btn}"). Text:\n----\n${clip}\n----`);
      await shot(p,'run-over-390x700-after-share');
      // the menu: Send notes and the version mark
      await p.evaluate(()=>{document.getElementById('over').hidden=true;document.getElementById('menuSheet').hidden=false;});await wait(400);
      const mf=await shot(p,'menu-390x700');const mt=await p.evaluate(()=>[...document.querySelectorAll('#menuSheet button,#menuSheet a,#menuSheet .tlver')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()));
      const MENU_OK=['Sound','Music','Faster scoring','Last ten runs','On','Off','New run','Main menu','Unlocks','Reset progress','Done','Send notes','Share game log',VERSION]   /* Unlocks and Reset progress since v10 (Josh, 20 December) */,odd=mt.filter(t=>!MENU_OK.some(k=>t===k||t.replace(/(On|Off)$/,'')===k));
      say(mt.includes(VERSION)&&mt.includes('Send notes')&&!odd.length?'PASS':'FAIL',`menu shows [${mt.join(' | ')}]${odd.length?'; not expected in the release: '+odd.join(', '):''} (Run over hidden by the check to open it). ${mf}`);
      await p.evaluate(()=>{document.getElementById('menuSheet').hidden=true;document.getElementById('over').hidden=false;});}
    // the rack sheet: no Log or Pair look
    await p.evaluate(()=>{document.getElementById('over').hidden=true;});await tap(p,'#rackBtn');await wait(800);
    const rk=await p.evaluate(()=>[...document.querySelectorAll('#rackSheet button')].filter(e=>e.offsetParent).map(e=>e.id+':'+e.textContent.trim().slice(0,16)));
    await shot(p,'rack-390x700');say(rk.some(x=>/^(rackLog|rackAll)/.test(x))?'FAIL':'PASS','rack sheet buttons: '+rk.join(' | '));
    const writes=await p.evaluate(()=>window.__writes);const after=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])));
    const wk=[...new Set(writes.map(x=>x.split(' ')[1]))].sort();
    say(wk.every(k=>k.startsWith('tl-play-'))?'PASS':'FAIL',`every storage write by the release (${writes.length} writes) went to tl-play- keys: ${wk.join(', ')}`);
    const changed=Object.keys(before).filter(k=>before[k]!==after[k]);const added=Object.keys(after).filter(k=>!(k in before)&&!k.startsWith('tl-play-'));
    say(!changed.length&&!added.length?'PASS':'FAIL',`the live game's ${Object.keys(before).length} keys (${Object.keys(before).join(', ')}) are unchanged after playing the release${changed.length?'; changed: '+changed:''}${added.length?'; added: '+added:''}`);
    say('NOTE','keys in storage after playing the release: '+Object.keys(after).filter(k=>k.startsWith('tl-play-')).sort().join(', '));
    const ext=log.requests.filter(u=>!u.startsWith(`http://127.0.0.1:${PORT}/`)&&!u.startsWith('data:')&&!u.startsWith('blob:'));
    say(ext.length?'FAIL':'PASS',`requests outside the site during the release run: ${ext.length?ext.join(', '):'none'} (fonts: ${log.requests.filter(u=>u.endsWith('.woff2')).map(u=>u.split('/').pop()).join(', ')})`);
    say(log.errors.length||log.console.length?'FAIL':'PASS',`390x700 run: page errors ${log.errors.length}, console errors ${log.console.length} ${[...log.errors,...log.console].join(' | ')}`);
    await b.close();}

  // ---- 3. a run at 360x600, Android Chrome user agent: poor throws to Run over
  {const {b,p,log}=await browser('run-360',{w:360,h:600,ua:UA_ANDROID});
    await p.goto(base()+'play-test/game/',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await wait(1200);
    let a2=false;const end=await playUntil(p,['over','champ','shop'],.97,300000,async s=>{if(s.a2hs)a2=true;});
    if(end==='shop'){say('NOTE','360x600: game 1 was won even with poor throws; shop shot taken, run not finished');await shot(p,'shop-360x600');}
    else if(end==='over'){await wait(2500);const f=await shot(p,'run-over-360x600');const bad=await fits(p);
      say(bad.length?'FAIL':'PASS',`Run over at 360x600${bad.length?': '+bad.join('; '):', fits without scrolling'}. ${f}`);}
    else say('FAIL','360x600: no end screen reached ('+end+')');
    say(a2?'FAIL':'PASS','no home screen note in a new player\'s first run, on Android');
    // the won-run screen at this size: the League champions sheet with its Share row (opened by the check with the run as it stands; not a real win)
    await p.evaluate(()=>{for(const s of document.querySelectorAll('.sheet'))s.hidden=true;run.end=Object.assign({},run.end||{},{won:true});showChamp();});await wait(3500);
    const cf=await shot(p,'champ-360x600-staged');const cb=await fits(p);
    say(cb.length?'FAIL':'PASS',`League champions sheet (staged by the check: showChamp() on a lost run, so its figures are not a real win) at 360x600 with Share${cb.length?': '+cb.join('; '):', fits'}. ${cf}`);
    say(log.errors.length||log.console.length?'FAIL':'PASS',`360x600 run: page errors ${log.errors.length}, console errors ${log.console.length} ${[...log.errors,...log.console].join(' | ')}`);
    await b.close();}
  server.close();
  const fails=results.filter(r=>r.startsWith('FAIL')).length;console.log(`\n${fails?fails+' FAIL':'all PASS'} (${results.length} lines)`);process.exit(fails?1:0);
})().catch(e=>{console.log('error: '+(e.stack||e));server.close();process.exit(1);});
