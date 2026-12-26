// What's new on the friends build's cover (19 December, Josh: "start adding a changelog notification when we push updates to the friends page").
// Builds a throwaway release (the newest version in tools/release/changelog.json) and checks, in headless Chrome at 390x700 and 360x600:
//   a first visit shows nothing (and notes the version); a player who has played an earlier version sees this version's lines once; one tap closes it;
//   it never covers Play or the links and the page doesn't scroll; a player several versions behind sees the newest lines first, six at most;
//   a player from before the note existed (records, no version noted) sees this version's lines. Also: the build refuses a version with no changelog entry.
// Screenshots: marketing/release-check/changelog/. Headless Chrome with a mouse, not real touch.
// usage: node tools/release/changelog-test.js
const fs=require('fs'),path=require('path'),http=require('http'),{execFileSync,spawnSync}=require('child_process');
const puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');
const root=path.join(__dirname,'..','..'),TEST='/tmp/tl-changelog-test/play',SHOTS=path.join(root,'marketing/release-check/changelog');
const LOG=JSON.parse(fs.readFileSync(path.join(__dirname,'changelog.json'),'utf8')),V=LOG[LOG.length-1].version,LOUD=LOG.filter(e=>!e.quiet),LAST=LOUD[LOUD.length-1],PREV=LOUD[LOUD.length-2].version,QUIET=!!LOG[LOG.length-1].quiet;   // a quiet version (a small fix) shows no note of its own
let fails=0;const ok=(m,c,x)=>{console.log((c?'PASS ':'FAIL ')+m+(c||x===undefined?'':' '+JSON.stringify(x)));if(!c)fails++;};
fs.rmSync(TEST,{recursive:true,force:true});execFileSync('node',[path.join(__dirname,'build.js'),V,'--out',TEST],{stdio:'ignore'});fs.mkdirSync(SHOTS,{recursive:true});
{const r=spawnSync('node',[path.join(__dirname,'build.js'),'v99','--out','/tmp/tl-changelog-test/v99'],{encoding:'utf8'});
  ok('the build refuses a version with no changelog entry',r.status!==0&&/no changelog entry for v99/.test(r.stderr),r.stderr.slice(0,200));}
const MIME={'.html':'text/html; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(!u.startsWith('/bowl-rogue/')){r.writeHead(404);return r.end();}u=u.slice(11);
  let f=u.startsWith('/play/')?path.join(TEST,u.slice(5)):path.join(root,u);if(f.endsWith('/'))f+='index.html';
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d);});});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// a player who has played: records under the release's own key (as the game writes them), and optionally the version they last saw here
const PROG=JSON.stringify({rec:{game:5,ball:212,run:1840}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}/bowl-rogue/play/`;
  const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});
  const p=await b.newPage();await p.evaluateOnNewDocument(()=>{try{sessionStorage.setItem('tl-lights','1');sessionStorage.setItem('tl-play-lights','1');}catch(e){}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  const open=async(set)=>{await p.goto(url,{waitUntil:'load'});await p.evaluate(s=>{localStorage.clear();for(const k in s)localStorage.setItem(k,s[k]);},set||{});await p.reload({waitUntil:'load'});await wait(500);};
  const look=()=>p.evaluate(()=>{const n=document.getElementById('news'),r=n.getBoundingClientRect(),pl=document.getElementById('play').getBoundingClientRect(),
      ln=document.getElementById('line').getBoundingClientRect(),lk=document.querySelector('.links').getBoundingClientRect(),cx=pl.left+pl.width/2,cy=pl.top+pl.height/2;
    return{shown:!n.hidden&&r.height>0,thanks:document.getElementById('newsT').hidden?'':document.getElementById('newsT').textContent,lines:[...n.querySelectorAll('li')].map(l=>l.textContent),seen:localStorage.getItem('tl-play-release-news-seen'),
      top:Math.round(r.top),bottom:Math.round(r.bottom),playTop:Math.round(pl.top),lineBottom:Math.round(ln.bottom),linksBottom:Math.round(lk.bottom),
      playFree:document.elementFromPoint(cx,cy)===document.getElementById('play'),scrolls:document.documentElement.scrollHeight>innerHeight+1,h:innerHeight};});
  for(const [w,h] of [[390,700],[360,600]]){await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});const at=` (${w}x${h})`;
    await open();let s=await look();ok('first visit: no note, the version is noted'+at,!s.shown&&s.seen===V,s);
    await p.reload({waitUntil:'load'});await wait(300);s=await look();ok('first visit again: still no note'+at,!s.shown,s);
    await open({'tl-play-advten-grown-progress':PROG,'tl-play-release-news-seen':PREV});s=await look();const want=LAST.lines.slice(0,8);
    ok(`played ${PREV}, opens ${V}: the note shows ${LAST.version}'s lines`+at,s.shown&&s.thanks===(LAST.thanks||'')&&JSON.stringify(s.lines)===JSON.stringify(want)&&s.seen===V,s);
    ok('it sits clear of Play, the links and the pitch line; nothing scrolls'+at,s.bottom<=s.playTop&&s.top>=s.lineBottom&&s.playFree&&!s.scrolls&&s.linksBottom<=s.h,s);
    await p.screenshot({path:path.join(SHOTS,`whats-new-${w}x${h}.png`)});
    await p.click('#news li');await wait(200);s=await look();ok('one tap on it closes it'+at,!s.shown,s);
    await p.reload({waitUntil:'load'});await wait(300);s=await look();ok('shown once: not again on the next visit'+at,!s.shown,s);
    await open({'tl-play-advten-grown-progress':PROG,'tl-play-release-news-seen':PREV});await p.click('#newsX');await wait(200);s=await look();ok('the × closes it too'+at,!s.shown,s);
    await open({'tl-play-advten-grown-progress':PROG});s=await look();ok('a player from before the note (records, no version noted) sees this version\'s lines, or nothing for a quiet one'+at,QUIET?!s.shown:s.shown&&s.lines[0]===want[0]&&s.lines.length===want.length,s);
    if(QUIET){await open({'tl-play-advten-grown-progress':PROG,'tl-play-release-news-seen':LAST.version});s=await look();ok('a quiet version: no note for someone who saw the last one'+at,!s.shown&&s.seen===V,s);}
    await open({'tl-play-advten-grown-progress':PROG,'tl-play-release-news-seen':'v2'});s=await look();
    ok('several versions behind: newest first, whole versions, seven lines at most'+at,s.shown&&s.lines.length<=7&&s.lines[0]===want[0]&&s.bottom<=s.playTop&&s.top>=s.lineBottom&&!s.scrolls,s);
    await open({'tl-play-release-news-seen':PREV});s=await look();ok('a version noted but never played: no note'+at,!s.shown&&s.seen===V,s);
    // a run saved and no records yet counts as played
    await open({'tl-play-advten-grown-len6-save':JSON.stringify({run:{game:0,len:6}}),'tl-play-release-news-seen':PREV});s=await look();ok('a run saved counts as played'+at,s.shown,s);
    await p.click('#play');await wait(2500);ok('Play opens the game with the note up'+at,/\/play\/game\/$/.test(p.url()),p.url());}
  // the changelog in Settings: every version once, newest first, no page scrolls
  for(const [w,h] of [[390,700],[360,600]]){await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:true,hasTouch:true});await p.goto(url+'game/?settings=1',{waitUntil:'load'});await wait(1500);
    await p.tap('#tlLogOpen');await wait(300);const seen=[];let fit=true,n=0;for(;;){const s=await p.evaluate(()=>{const q=document.getElementById('tlLogPage'),b=document.querySelector('#tlLog .box').getBoundingClientRect(),d=document.getElementById('tlLogDone').getBoundingClientRect();return{v:[...q.querySelectorAll('h3')].map(x=>x.firstChild.data),fit:q.scrollHeight<=q.clientHeight+1&&b.top>=0&&b.bottom<=innerHeight&&d.bottom<=innerHeight&&document.documentElement.scrollHeight<=innerHeight+1,last:document.getElementById('tlLogOld').disabled};});
      seen.push(...s.v);fit=fit&&s.fit;if(!n)await p.screenshot({path:path.join(SHOTS,`changelog-${w}x${h}.png`)});n++;if(s.last||n>40)break;await p.tap('#tlLogOld');await wait(60);}
    ok(`Settings, Changelog: all ${LOG.length} versions, newest first, on ${n} pages that fit (${w}x${h})`,fit&&JSON.stringify(seen)===JSON.stringify(LOG.map(e=>e.version).reverse()),{fit,seen});
    await p.tap('#tlLogNew');await p.tap('#tlLogDone');await wait(200);ok(`  Done goes back to Settings (${w}x${h})`,await p.evaluate(()=>document.getElementById('tlLog').hidden&&!document.getElementById('menuSheet').hidden));await p.screenshot({path:path.join(SHOTS,`settings-${w}x${h}.png`)});}
  ok('no page errors',!errs.length,errs);
  await b.close();server.close();console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
