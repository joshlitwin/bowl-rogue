// The walkthrough (?tutorial=1, and a first-time player's first run): on in tutorial mode and for a first-timer, starts at its first step, survives a reload at the step it was on, Skip ends it for good,
// &new=1 starts it over, a screen that goes by unseen moves it on to the next screen's steps, and the first shop keeps the bosses in view.
// Under jsdom with @napi-rs/canvas: this checks the step logic, not the overlay's look or real touch (tools/coach-walk.js drives it in Chrome).
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.ls=()=>{const o={};for(let i=0;i<dom.window.localStorage.length;i++){const k=dom.window.localStorage.key(i);o[k]=dom.window.localStorage.getItem(k);}return o;};return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
(async()=>{
  {const e=open('?tips=on');await wait(300);ok('a normal run has no walkthrough',e.J('coachOn()')===false&&e.J("$('coach').hidden"));}
  {const f=open('?coach=on&tips=on');await wait(400);ok('a first-time player gets it on their real run (forced here with ?coach=on): same fixed run, own key, progress counts',f.J('coachOn()')&&f.J('run.bosses[0]')==='quota'&&f.J('COACH_KEY')==='advten-coach'&&f.J('TUT')===false);
    f("$('coach').querySelector('.cskip').click()");const fs2=f.ls();const f2=open('?tips=on',fs2);await wait(400);ok('   once skipped it never comes back on that phone',f2.J('coachOn()')===false);
    const k=open('?coach=on&tips=on&kit=strike');await wait(400);ok('   a build attempt never gets it',k.J('coachOn()')===false);}
  const e=open('?tutorial=1&new=1');await wait(400);
  ok('tutorial mode starts the walkthrough at its first step, on a fixed run (Pin quota first)',e.J('coachOn()')&&e.J('CO.i')===0&&e.J('run.bosses[0]')==='quota');
  for(let i=0;i<5;i++)e('coachStep()');
  ok('   the first step is up: the target, with Next',e.J('CO.shown')==='goal'&&!e.J("$('coach').hidden")&&!e.J("$('coach').querySelector('.cnext').hidden")&&/Reach 70/.test(e.J("$('coach').querySelector('.ccap p').textContent")));
  e("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");
  ok('   Next moves on to the aim step, which waits on a drag (taps pass through)',e.J('CO.shown')==='aim'&&e.J("$('coach').classList.contains('pass')")&&e.J("$('coach').querySelector('.cnext').hidden"));
  e("g.ex+=20;coachStep();coachStep()");ok('   moving the aim ring moves it on to READY',e.J('CO.shown')==='ready',e.J('CO.shown'));
  const store=e.ls();
  {const r=open('?tutorial=1',store);await wait(400);for(let i=0;i<3;i++)r('coachStep()');ok('a reload resumes at the step it was on',r.J('CO.shown')==='ready'&&r.J('CO.log').join()==='goal,aim',r.J('CO.log'));
    r("$('coach').querySelector('.cskip').click()");ok('Skip ends it',r.J('coachOn()')===false&&r.J("$('coach').hidden")&&!r.J("document.body.classList.contains('coaching')"));
    const st2=r.ls();const r2=open('?tutorial=1',st2);await wait(400);ok('   and it stays ended after a reload',r2.J('coachOn()')===false);
    const r3=open('?tutorial=1&new=1',st2);await wait(400);ok('the Tutorial button (&new=1) starts it over',r3.J('coachOn()')&&r3.J('CO.i')===0);}
  // a win card tapped through before its steps: the shop's steps come next
  {const s=open('?tutorial=1&new=1');await wait(400);s("CO.i=COACHO.findIndex(x=>x.id==='track');CO.shown=null;run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();for(let i=0;i<4;i++)coachStep()");
    ok('a win card left before its steps showed: on to the shop\'s steps',s.J('CO.shown')==='pows'&&s.J("CO.log.includes('track:missed')&&CO.log.includes('winnext:missed')"),s.J('[CO.shown,CO.log]'));
    ok('   the first shop keeps the run\'s bosses in view (no first-shop tip line over them)',!s.J("$('shopResult').hidden")&&!!s.J("$('shopResult').querySelector('.bosses')")&&s.J("$('shopMsg').textContent.indexOf('Fit a power')<0"));
    s("run.cash=20;$('shopPows').querySelector('.offer').click();for(let i=0;i<3;i++)coachStep()");ok('   picking a power moves on to fitting it',s.J('CO.shown')==='fit',s.J('[CO.shown,pending&&pending.kind]'));
    s("shopTap(run.rack.findIndex(it=>pwOf(it).length<3));for(let i=0;i<3;i++)coachStep()");ok('   fitting it buys it and moves on to pins',s.J('run.bought')&&s.J('CO.shown')==='pins',s.J('[CO.shown,run.bought]'));
    ok('   pins is a read-it step: taps reach the shop, and Next is there too',s.J("$('coach').classList.contains('pass')")&&!s.J("$('coach').querySelector('.cnext').hidden"));
    s("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   then the bosses',s.J('CO.shown')==='bosses');
    s("const r=$('shopResult').querySelector('.bosses button').getBoundingClientRect();CO.hit=true;$('shopResult').querySelector('.bosses button').click();for(let i=0;i<3;i++)coachStep()");
    ok('   tapping a boss there opens its rule and moves the tour on (the tap is not swallowed)',s.J("CO.log.includes('bosses')")&&/Hard on/.test(s.J("$('shopMsg').textContent")),s.J("[CO.log.slice(-2),$('shopMsg').textContent]"));
    s("CO.quiet=0;for(let i=0;i<3;i++)coachStep()");ok('   then on to the next game',s.J('CO.shown')==='shopnext');}
  {const o=open('?tutorial=1&new=1');await wait(400);o("run.target=999;g.frames.forEach(f=>f.balls=[0]);g.frame=9;endGame();for(let i=0;i<40;i++)coachStep()");
    ok('losing shows a closing line on Run over, and the tour ends after it',o.J("!$('over').hidden")&&o.J('CO.shown')==='over',o.J("[CO.shown,$('over').hidden]"));
    o("$('coach').querySelector('.cnext').click()");ok('   (ended)',o.J('coachOn()')===false);}
  ok('every step has a line, a moment and a way on',e.J("COACH.every(s=>s.id&&s.say&&typeof s.at==='function'&&(s.done==='next'||typeof s.done==='function'))"));
  ok('no line runs past two short sentences (about 20 words)',e.J("COACH.every(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length<=20;})"),e.J("COACH.map(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length;})"));
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
