var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The walkthrough (?tutorial=1, and a first-time player's first run): on in tutorial mode and for a first-timer, starts at its first step, survives a reload at the step it was on, Skip ends it for good,
// &new=1 starts it over, a screen that goes by unseen moves it on to the next screen's steps, and the first shop keeps the bosses in view.
// The Mult build (5 December): the strike line follows the player's own strike (×2, or ×4 on ball 1), the card step waits for a ball after it, game 2's first ball
// teaches the first-ball strike from its box, the rack moves to ball 3, the Growth line waits out Warm start, and later shops teach one of each (the Mult 6 stop went in round 5).
// After the 5 December playtest (docs/design/tutorial/mult-fixes.md): game 1's first line teaches ball 1's X×4 box; the board's loop is one box; a red number is
// taught when one is on the lane; with no strike by ball 4 the card says what a strike adds; the bosses come in the second shop; game 2's first-ball step is gone
// (the box is tappable); no two read-and-Next boxes in a row; read boxes let the tap through; the score card waits for a touch; boxes and the score bar answer a tap.
// The tour language, timing and placement pass (5 December, docs/design/tutorial/tour-language-pass.md, built in tour-pass-built.md): the new lines; a read step
// ends only on Next (or READY), not on a tap elsewhere; a card the player opened holds the tour; the card step keeps the score card up; the twist card stays
// until a touch; League game pulses in place of the "Next game" step; and, in headless Chrome at 390x700 and 360x600, the box never covers its target or an open card.
// Under jsdom with @napi-rs/canvas: this checks the step logic, not the overlay's look or real touch (tools/coach-walk.js drives it in Chrome). The Chrome checks use mouse events, not touch.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');const {DRIVE}=require('../counter-lib.js');   // the counter's drag, driven with synthetic pointer events
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.detail&&e.detail.stack||e.cause&&e.cause.stack||e.stack||e).slice(0,400)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),
    beforeParse(w){if(store)for(const k in store)w.localStorage.setItem(k,store[k]);}});DOMS.push(dom);const ev=s=>dom.window.eval(s);ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));ev.ls=()=>{const o={};for(let i=0;i<dom.window.localStorage.length;i++){const k=dom.window.localStorage.key(i);o[k]=dom.window.localStorage.getItem(k);}return o;};return ev;}
const DOMS=[];   // every jsdom page opened, closed before the Chrome checks (their game loops kept running and starved puppeteer: round 4)
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
(async()=>{if(process.env.CHROMEONLY){await chromeChecks();console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);}   // (CHROMEONLY=1: the headless Chrome checks alone)
  {const e=open('?tips=on');await wait(300);ok('a normal run has no walkthrough',e.J('coachOn()')===false&&e.J("$('coach').hidden"));}
  {const f=open('?coach=on&tips=on');await wait(400);ok('a first-time player gets it on their real run (forced here with ?coach=on): same fixed run, own key, progress counts',f.J('coachOn()')&&f.J('run.bosses[0]')==='quota'&&f.J('COACH_KEY')==='advten-coach'&&f.J('TUT')===false);
    f("$('coach').querySelector('.cskip').click()");const fs2=f.ls();const f2=open('?tips=on',fs2);await wait(400);ok('   once skipped it never comes back on that phone',f2.J('coachOn()')===false);
    const k=open('?coach=on&tips=on&kit=strike');await wait(400);ok('   a build attempt never gets it',k.J('coachOn()')===false);}
  const e=open('?tutorial=1&new=1');await wait(400);
  ok('tutorial mode starts the walkthrough at its first step, on a fixed run (Pin quota first)',e.J('coachOn()')&&e.J('CO.i')===0&&e.J('run.bosses[0]')==='quota');
  for(let i=0;i<5;i++)e('coachStep()');
  ok('   the first step is up: the target, with Next',e.J('CO.shown')==='goal'&&!e.J("$('coach').hidden")&&!e.J("$('coach').querySelector('.cnext').hidden")&&/Score 70/.test(e.J("$('coach').querySelector('.ccap p').textContent")));
  ok('   it says what ball 1\'s X×4 box means, before Mult is taught (9 December: "scores 4 times the points"; round 4 had "makes Mult 4"), and lights the box with the score bar',e.J("$('coach').querySelector('.ccap p').textContent").replace(/\u00a0/g,' ')==='Score 70 in 10 frames to win.\nA strike (every pin down) on frame 1 scores 4 times the points.'&&e.J("(()=>{const h=$('coach').querySelector('.chole').getBoundingClientRect(),b=$('board').children[0].getBoundingClientRect(),q=$('goal').getBoundingClientRect();return h.top<=b.top&&h.bottom>=q.bottom;})()"),e.J("$('coach').querySelector('.ccap p').textContent"));
  ok('   every step lets taps through to the game, read boxes too',e.J("$('coach').classList.contains('pass')"));
  // tour pass: a read step ends only on Next (or READY); a tap elsewhere goes on to the game and the box stays
  e("CO.t0=performance.now()-2000;const c=cv.getBoundingClientRect();for(const n of ['pointerdown','pointerup'])document.body.dispatchEvent(new window.PointerEvent(n,{bubbles:true,clientX:5,clientY:300}));$('coach').click();cv.dispatchEvent(new window.MouseEvent('click',{bubbles:true}));for(let i=0;i<5;i++)coachStep();CO.touch=0;");
  ok('   a read step does not end on a tap elsewhere (it used to, after half a second): it stays until Next',e.J('CO.shown')==='goal'&&!e.J("$('coach').hidden")&&e.J('CO.log.length')===0,e.J('[CO.shown,CO.log]'));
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
    ok('   the first shop keeps the run\'s bosses in view (no first-shop tip line over them)',!s.J("$('shopResult').hidden")&&!!s.J("$('shopResult').querySelector('.bosses')"));
    s(DRIVE);
    ok('   the first shop is one drag step (the counter, 8 December): "Drag a power onto one of your pins.", the dish lit, a hand from the dish to a pin',s.J("$('coach').querySelector('.ccap p').textContent")==='Drag a power onto one of your pins.'&&!s.J("$('coach').querySelector('.chand').hidden")&&s.J("COACHO.find(x=>x.id==='pows').el()")!==null,s.J("[$('coach').querySelector('.ccap p').textContent,$('coach').querySelector('.chand').hidden]"));
    s("run.cash=20;ctap('pin',0);CO.touch=0;for(let i=0;i<40;i++)coachStep()");
    ok('   a pin card the player opens in the shop holds the tour until it is closed (no 2.6 s gap, no 12 s cap)',s.J("!$('shopInfo').hidden&&!!COUNTER.card()")&&s.J('CO.shown')==='pows'&&s.J("$('coach').hidden")&&!s.J("CO.log.some(x=>/^pows/.test(x))"),s.J("[CO.shown,COUNTER.card(),CO.log.slice(-2)]"));
    s("$('shopInfo').querySelector('.x').click();CO.touch=0;for(let i=0;i<3;i++)coachStep()");ok('   and the step is back once it is closed',s.J('CO.shown')==='pows'&&!s.J("$('coach').hidden"));
    s("cdrag('pow',0,null,'none');for(let i=0;i<3;i++)coachStep()");ok('   while a power is held the box steps aside',s.J('CO.shown')==='pows'&&s.J("$('coach').hidden"),s.J("[CO.shown,$('coach').hidden]"));
    s("document.body.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:7}))");await wait(300);
    s("cdrag('pow',0,['spot',run.rack.findIndex(it=>pwOf(it).length<3)])");await wait(300);s("CO.touch=0;for(let i=0;i<3;i++)coachStep()");
    ok('   dropping it on a pin buys it and moves on to pins (the old second step, Tap the pin, is passed by)',s.J('run.bought')&&s.J('CO.shown')==='pins'&&s.J("CO.log.includes('fit:late')"),s.J('[CO.shown,run.bought,CO.log.slice(-3)]'));
    ok('   the line is one plain idea, whatever the power (no Mult sum before a +Mult has fired), and no card holds the tour after the drop',s.J("COACHV.pows")==='Drag a power onto one of your pins.'&&!s.J("'fitM' in COACHV")&&s.J("$('shopInfo').hidden&&!COUNTER.card()"));
    ok('   pins is a read-it step: taps reach the shop, and Next is there too',s.J("$('coach').classList.contains('pass')")&&!s.J("$('coach').querySelector('.cnext').hidden"));
    s("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   then no more boxes in the first shop: the "Next game" step is gone, and League game pulses instead',s.J('CO.shown')===null&&s.J("$('coach').hidden")&&(s('coachMarks()'),s.J("$('shopNext').classList.contains('cpulse')"))&&!s.J("COACH.some(x=>x.id==='shopnext'||x.id==='intro')"),s.J('[CO.shown,CO.log.slice(-2)]'));
    s("CO.i=COACHO.findIndex(x=>x.id==='rack');CO.shown=null;run.game=1;startGame();run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();for(let i=0;i<4;i++)coachStep()");
    ok('the second shop, before the first boss: the run\'s bosses',s.J('CO.shown')==='bosses'&&s.J('run.game')===1,s.J('[CO.shown,run.game,CO.log.slice(-2)]'));
    s("CO.hit=true;$('shopResult').querySelector('.bosses button').click();for(let i=0;i<3;i++)coachStep()");
    ok('   tapping a boss there opens its rule card (the tap is not swallowed), and the step stays: it ends on Next like the other read steps (round 4: it closed on a tap for Bev)',!s.J("CO.log.includes('bosses')")&&s.J('CO.shown')==='bosses'&&!s.J("$('coach').hidden")&&/Hard on/.test(s.J("$('shopInfo').textContent")),s.J("[CO.shown,CO.log.slice(-2),$('shopInfo').textContent]"));
    s("$('coach').querySelector('.cnext').click();coachStep()");ok('   Next ends it',s.J("CO.log.includes('bosses')"));}
  {const o=open('?tutorial=1&new=1');await wait(400);o("run.target=999;g.frames.forEach(f=>f.balls=[0]);g.frame=9;endGame();for(let i=0;i<40;i++)coachStep()");
    ok('losing before the first shop shows a line on Run over that says the tour picks up where it left off (8 December re-test: 4 of 5 lost game 1)',o.J("!$('over').hidden")&&o.J('CO.shown')==='over'&&/picks up where it left off/.test(o.J("$('coach').textContent")),o.J("[CO.shown,$('over').hidden,$('coach').textContent]"));
    o("$('coach').querySelector('.cnext').click()");ok('   and the tour goes on into the New run',o.J('coachOn()')===true&&(o("$('again').click()"),o.J('coachOn()')===true&&o.J('run.game')===0));}
  {const o=open('?tutorial=1&new=1');await wait(400);o("CO.log.push('pows');CO.i=COACHO.findIndex(x=>x.id==='cond');run.target=999;g.frames.forEach(f=>f.balls=[0]);g.frame=9;endGame();for(let i=0;i<40;i++)coachStep()");
    ok('losing after the first shop: the old closing line, and the tour ends after it',o.J('CO.shown')==='over'&&o.J("$('coach').textContent").includes('Start a new run from here.')&&!/carries on/.test(o.J("$('coach').textContent")),o.J("[CO.shown,$('coach').textContent]"));
    o("$('coach').querySelector('.cnext').click()");ok('   (ended)',o.J('coachOn()')===false);}
  {const o=open('?tutorial=1&new=1');await wait(400);   // how a game is won (8 December): grown pins, then the pace when behind
    o("CO.shown=null;CO.fl=null;$('coach').hidden=true;CO.i=COACHO.findIndex(x=>x.id==='strike');CO.log.push('goal','aim','ready','needle','advance','bend','peek','peekclose','start');g.frame=4;g.frames.slice(0,4).forEach(f=>f.balls=[3]);const p=g.pins.find(q=>!q.down);p.v=8;g.mode='aim';g.ready=false;for(let i=0;i<20;i++)coachStep()");
    ok('game 1 of the tour, a grown pin standing: the harvest line, lit on the biggest pins',o.J('CO.shown')==='harvest'&&/Pins left standing grow/.test(o.J("$('coach').textContent")),o.J("[CO.shown,CO.i,$('coach').textContent]"));
    o("$('coach').querySelector('.cnext').click();CO.rk=null;g.frame=5;for(let i=0;i<30;i++)coachStep()");
    ok('   behind the even pace: what each frame left must make (70 - 12 over 5 frames: 12)',o.J('CO.shown')==='pace'&&/about 12 a frame/.test(o.J("$('coach').textContent")),o.J("[CO.shown,CO.log.slice(-3),$('coach').textContent,paceNeed()]"));}
  // the Mult build (5 December, docs/design/tutorial/mult-update.md): each rule at the moment it happens
  const AIM="g.mode='aim';g.ready=false;PEEK=null;g.toastT=0;g.toast=null;";
  const at=(ev,id)=>ev(`CO.i=COACHO.findIndex(x=>x.id==='${id}');CO.shown=null;CO.fl=null;CO.quiet=0;`);
  const say=ev=>ev.J("$('coach').querySelector('.ccap p').textContent");
  {const a=open('?tutorial=1&new=1');await wait(400);at(a,'advance');a(AIM+"g.frames[0].balls=[9];g.frames[0].marks=['9'];g.frame=1;for(let i=0;i<3;i++)coachStep()");
    ok('ball 2, at aim: "Pins left standing advance a row and double in value", lit on the pins (one idea; the red line comes with the first red number)',a.J('CO.shown')==='advance'&&say(a)==='Pins left standing advance a row and double in value.'&&a.J("(()=>{const h=$('coach').querySelector('.chole').style,c=pinsR(),l=lineR();return Math.abs(parseFloat(h.top)-(c.t-6))<2&&Math.abs(parseFloat(h.height)-(c.h+12))<2;})()"),say(a));
    {const a2=open('?tutorial=1&new=1');await wait(400);at(a2,'advance');a2(AIM+"g.frames[0].balls=[9];g.frames[0].marks=['9'];g.frame=1;g.mode='step';TIP={k:'advance',t:0};for(let i=0;i<3;i++)coachStep()");
      ok('   not while the advance is still playing (the pins and the light were moving)',a2.J('CO.shown')!=='advance',a2.J('CO.shown'));a2("g.mode='aim';TIP=null");}
    a("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   then the bend (an action, not a second read box)',a.J('CO.shown')==='bend',a.J('CO.shown'));
    a("g.bend+=20;coachStep();coachStep();g.pins.filter(p=>!p.down)[0].k=LK();g.pins.filter(p=>!p.down)[0].v=4;CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('a red number on the lane: it crosses next ball and costs its value, lit on that pin and the red line',a.J('CO.shown')==='rednum'&&say(a)==='This pin crosses the red line next frame. Knock it down, or lose points equal to its value.'&&a.J("(()=>{const h=$('coach').querySelector('.chole').getBoundingClientRect(),c=lineR(),p=pinSpot(redPin());return h.top<=p.t&&h.bottom>=c.t+c.h-1;})()"),[a.J('CO.shown'),say(a)]);
    a("PEEK=g.pins.find(p=>!p.down);for(let i=0;i<40;i++)coachStep()");
    ok('   a pin card the player opens holds it (it used to drop the step for good)',a.J('CO.shown')==='rednum'&&a.J("$('coach').hidden")&&!a.J("CO.log.some(x=>/rednum/.test(x))"),a.J('[CO.shown,CO.log.slice(-2)]'));
    a("PEEK=null;for(let i=0;i<3;i++)coachStep()");ok('   and it comes back when the card is closed',a.J('CO.shown')==='rednum'&&!a.J("$('coach').hidden"));
    a("g.ready=true;coachStep();g.ready=false;");ok('   READY moves a read box on (the one exception: throwing is a deliberate move on)',a.J("CO.log.includes('rednum')"),a.J('CO.log.slice(-2)'));
    a("CO.log=CO.log.filter(x=>x!=='rednum');CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    a("$('coach').querySelector('.cnext').click();CO.shown=null;for(let i=0;i<3;i++)coachStep()");ok('   once',a.J('CO.shown')!=='rednum');}
  {const b=open('?tutorial=1&new=1');await wait(400);at(b,'strike');b(AIM+"g.frames[0].balls=[3];g.frames[0].marks=['3'];g.frames[0].m=1;g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frames[2].balls=[5];g.frames[2].marks=['5'];g.frames[2].m=1;g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('struck on ball 2: "That X is a strike. Every pin went down, so it scored double (added 1 to your Mult).", lit on that box',say(b).replace(/\u00a0/g,' ')==='That X is a strike. Every pin went down, so it scored double (added 1 to your Mult).'&&Math.abs(b.J("parseFloat($('coach').querySelector('.chole').style.left)")-b.J("$('board').children[1].getBoundingClientRect().left+6"))<13,say(b));
    ok('   and the card step waits for a card thrown after it (not ball 3\'s card, still up)',(b("g.toast='x';g.toastT=1;$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()"),b.J('CO.shown')!=='card'));
    b("g.frames[3].balls=[24];g.frames[3].marks=['X'];g.frames[3].m=2;g.frames[3].nt=['Strike +1 Mult'];g.toast='x';g.toastT=1;CO.shown=null;CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('   ball 4\'s card brings it, and a card with notes says what they are',b.J('CO.shown')==='card'&&say(b)==='Each ball scores points times Mult. Anything that adds Mult flashes on the lane.',[b.J('CO.shown'),say(b)]);
    ok('   with a ghost tap on the card (it opens How a ball scores; the line no longer says "Tap for")',b.J("typeof COACH.find(x=>x.id==='card').hand==='function'&&typeof COACH.find(x=>x.id==='card2').hand==='function'")&&!/Tap/.test(say(b)));
    b("g.toastHold=true;for(const n of ['pointerdown','pointerup'])document.body.dispatchEvent(new window.PointerEvent(n,{bubbles:true,clientX:5,clientY:5}));for(let i=0;i<60;i++){loop(performance.now()+i*30);coachStep();}");
    ok('   the card step keeps the score card up: a touch elsewhere (aiming) no longer puts it away and kills the step',b.J('cardUp()')&&b.J('CO.shown')==='card',b.J('[cardUp(),CO.shown]'));
    ok('   6 December re-test: the card step has Next (4 of 5 were stuck without it); tapping the card still opens How a ball scores',!b.J("$('coach').querySelector('.cnext').hidden")&&b.J("COACH.find(x=>x.id==='card').nxt&&COACH.find(x=>x.id==='card2').nxt"));
    const c=open('?tutorial=1&new=1');await wait(400);at(c,'strike');c(AIM+"g.frames[0].balls=[40];g.frames[0].marks=['X'];g.frames[0].m=4;g.frames[1].balls=[3];g.frames[1].marks=['3'];g.frames[2].balls=[3];g.frames[2].marks=['3'];g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('   struck on ball 1 (×4): the first-ball line',say(c).replace(/\u00a0/g,' ')==='That X is a strike on your first frame. It scored 4 times the points (added 3 to your Mult).',say(c));
    const a=open('?tutorial=1&new=1');await wait(400);at(a,'strike');a(AIM+"for(let i=0;i<3;i++){g.frames[i].balls=[4];g.frames[i].marks=['4'];g.frames[i].m=1;}g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('never struck by ball 4: no strike line after a ball that was no strike (5 December playtest)',a.J('CO.shown')!=='strike'&&a.J("CO.log.includes('strike:late')"),[a.J('CO.shown'),a.J('CO.log.slice(-2)')]);
    a("g.frames[3].balls=[6];g.frames[3].marks=['6'];g.frames[3].m=1;g.frames[3].nt=[];g.frame=4;g.toast='x';g.toastT=1;for(let i=0;i<3;i++)coachStep()");
    ok('   the card step says it instead, on a card that shows Mult, with the first ball in the same words (round 4)',a.J('CO.shown')==='card'&&say(a).replace(/\u00a0/g,' ')==='Each ball scores points times Mult. Mult starts at 1. Strikes add 1, or 3 on frame 1.',[a.J('CO.shown'),say(a)]);}
  {const w=open('?tutorial=1&new=1');await wait(400);at(w,'strike');w(AIM+"g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frame=3;for(let i=0;i<3;i++)coachStep();$('coach').querySelector('.cnext').click();coachStep();run.target=1;g.frames[3].balls=[99];g.frames[3].marks=['9'];endGame();for(let i=0;i<4;i++)coachStep()");
    await wait(2900);w("for(let i=0;i<4;i++)coachStep()");
    ok('game 1 won on the ball after the strike step: the card step is dropped and the win card\'s track step still shows',w.J('CO.shown')==='track'&&w.J("CO.log.includes('card:late')"),w.J('[CO.shown,CO.log.slice(-3)]'));
    w("$('coach').querySelector('.cnext').click();coachStep();$('winNext').click();CO.i=COACHO.findIndex(x=>x.id==='nextball');CO.shown=null;skipAsk=true;$('shopNext').click();"+AIM+"g.frames[0].balls=[5];g.frames[0].marks=['5'];g.frame=1;NHOLD=true;for(let i=0;i<3;i++)coachStep();NHOLD=false;coachStep();g.toast='x';g.toastT=1;g.frames[1].balls=[6];g.frames[1].marks=['6'];for(let i=0;i<3;i++)coachStep()");
    ok('   and the card comes on game 2 instead (card2)',w.J('CO.shown')==='card2'&&say(w)===w.J('COACHV.cardS'),w.J('[CO.shown,CO.log.slice(-3)]'));}
  {const d=open('?tutorial=1&new=1');await wait(400);d("CO.i=COACHO.findIndex(x=>x.id==='cond');CO.log.push('card');CO.shown=null;run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();skipAsk=true;$('shopNext').click();"+AIM+"for(let i=0;i<4;i++)coachStep()");
    ok('game 2, ball 1: the twist first ("There’s a twist this game")',d.J('CO.shown')==='cond'&&d.J('run.game')===1&&say(d)==='There’s a twist this game. Tap to see it again.',d.J('[CO.shown,run.game]'));
    d("CO.hit=true;$('condBtn').click();for(let i=0;i<3;i++)coachStep();for(let i=0;i<200;i++)loop(performance.now()+i*30);for(let i=0;i<3;i++)coachStep()");
    ok('   tapping it opens the twist card, which stays until a touch during the tour (it faded in 3.4 s), and holds the tour',d.J("g.toast==='rule'&&g.toastT>0&&g.toastHold")&&d.J("$('coach').hidden")&&d.J('CO.shown')===null,d.J('[g.toast,g.toastT,CO.shown]'));
    d("for(const n of ['pointerdown','pointerup'])document.body.dispatchEvent(new window.PointerEvent(n,{bubbles:true,clientX:5,clientY:300}));");
    ok('   a touch puts it away',d.J("!g.toastHold&&g.toastT<=.3"),d.J('[g.toast,g.toastT]'));d("g.toastT=0;CO.quiet=0;CO.touch=0;for(let i=0;i<3;i++)coachStep()");
    d("for(let i=0;i<3;i++)coachStep()");ok('   and nothing more on ball 1 (the first-ball step is gone: game 1 teaches the box, and the box answers a tap)',d.J('CO.shown')===null||d.J("$('coach').hidden"),d.J('CO.shown'));
    d("g.frames[0].balls=[5];g.frames[0].marks=['5'];g.frame=1;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   ball 2: the preview',d.J('CO.shown')==='nextball');
    d("NHOLD=true;coachStep();NHOLD=false;g.frames[1].balls=[5];g.frames[1].marks=['5'];g.frame=2;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   ball 3: the rack (moved from ball 1)',d.J('CO.shown')==='rack',d.J('CO.shown'));
    d("$('coach').querySelector('.cnext').click();coachStep();run.rack[4].pw=['quick'];g.pins.forEach(p=>{if(p.item===run.rack[4]){p.P=Object.assign({},p.P,{quick:1});p.b=1;}});CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('   a Quick growth pin in Warm start\'s first three balls: no Growth line (every pin grows faster then)',d.J('CO.shown')!=='growth',d.J('CO.shown'));
    d("g.frames[2].balls=[5];g.frames[2].marks=['5'];g.frame=3;g.pins.forEach(p=>{if(p.item===run.rack[4])p.b=0;});"+AIM+"for(let i=0;i<3;i++)coachStep()");
    ok('   from ball 4, not on a pin that has just come back (it reads worth 1 until it stands a ball)',d.J('CO.shown')!=='growth',d.J('CO.shown'));
    d("g.pins.forEach(p=>{if(p.item===run.rack[4])p.b=1;});for(let i=0;i<3;i++)coachStep()");
    ok('   once it has stood a ball: "This pin triples each frame it’s left standing (Growth 3)", lit on it; tapping it reads it',d.J('CO.shown')==='growth'&&say(d).replace(/\u00a0/g,' ')==='This pin triples each frame it’s left standing (Growth 3).'&&d.J("$('coach').classList.contains('pass')")&&d.J('TIPS.seen.growth')===1,[d.J('CO.shown'),say(d)]);
    ok('   (under the walkthrough the Growth lane tip waits for the step; the Mult tip comes in the tour too, now that the shop no longer says the sum)',d.J("tipsAim.toString().includes('!coachOn()&&growPlain()')")&&!d.J("tipsResolve.toString().includes('!coachOn()&&r.notes.filter')")&&!d.J("!!COACH.find(x=>x.id==='fit').on"));}
  {const q=open('?tutorial=1&new=1');await wait(400);q(AIM+"CO.i=COACHO.findIndex(x=>x.id==='rack');CO.shown=null;run.game=1;startGame();"+AIM+"g.frame=2;for(let i=0;i<3;i++)coachStep()");
    const first=q.J('CO.shown');q("run.rack[4].pw=['quick'];g.pins.forEach(p=>{if(p.item===run.rack[4]){p.P=Object.assign({},p.P,{quick:1});p.b=1;}});run.cond=null;$('coach').querySelector('.cnext').click();for(let i=0;i<5;i++)coachStep()");
    ok('no two read-and-Next boxes back to back: a read box due at the same moment as one just closed waits for the next ball',first==='rack'&&q.J('CO.shown')!=='growth',[first,q.J('CO.shown')]);
    q("g.frame=3;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   and shows then',q.J('CO.shown')==='growth',q.J('CO.shown'));}
  {const e2=open('?tutorial=1&new=1');await wait(400);e2("CO.i=COACHO.findIndex(x=>x.id==='end');CO.shown=null;run.game=1;startGame();run.rack[2].pw=['spark'];run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden)$('clawGo').click();run.cash=30;showShop();for(let i=0;i<3;i++)coachStep()");
    e2(DRIVE);e2("run.powOffers[0]={kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1),bought:false};composeOffers();showShop();cdrag('pow',0,['spot',5])");await wait(300);e2("for(let i=0;i<3;i++)coachStep()");
    ok('a later shop: right after a second Spark is dropped on a pin (Undo in reach), the line says the two won’t both count, and both on one pin makes it stronger',e2.J('CO.shown')==='dupe'&&say(e2)==='Spark on two pins won’t both count. Put both on one pin to make it stronger.'&&e2.J("!$('shopUndo').disabled"),[e2.J('CO.shown'),say(e2)]);
    e2("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   Next moves on',e2.J("CO.log.includes('dupe')")&&e2.J('CO.shown')!=='dupe',e2.J('[CO.shown,CO.log.slice(-2)]'));
    e2("pending={kind:'pin',t:'huddle',name:'Huddle pin',cost:1};for(let i=0;i<3;i++)coachStep()");
    ok('   round 5: no Mult stop, so a +Mult piece while you own another brings no stop line (the mult6 step is gone)',e2.J('CO.shown')!=='mult6'&&!e2.J("COACH.some(s=>s.id==='mult6')")&&e2.J("COACHV.mult6===undefined"),[e2.J('CO.shown'),say(e2)]);}
  {const f=open('?tutorial=1&new=1');await wait(400);f("$('coach').querySelector('.cskip').click();");f(AIM+"const r=scoreAdv([],[],{},{});r.notes=['Strike +1 Mult','Spark +1 Mult','Pennant +4 Mult','Huddle +2 Mult'];r.strike=true;tipEnd();TIP=null;tipKey='';tipsResolve([],[],{kept:[],broke:[],swept:[]},r)");
    ok('round 5: no lane tip about a Mult stop (Mult 9 here adds up whole); How a ball scores has no stop line either',f.J("!(TIP&&TIP.k==='cap')")&&!f.J("howItems(true).some(t=>/Mult 6|up to 6|stop/.test(t))"),f.J("[TIP&&TIP.k,howItems(true)]"));}
  {const h=open('?tutorial=1&new=1');await wait(400);const L=h.J("[[0,0,null],[0,0,'strike'],[1,0,'strike'],[0,1,null],[0,1,'strike'],[1,1,'strike']].map(([hv,bl,c])=>{run.gear.harvest=!!hv;run.gear.bell=!!bl;run.cond=c;board();return [document.querySelector('#board .cell.fresh').dataset.x,freshLine()];})");
    ok('ball 1\'s box card adds up to what the box shows in Mult words (round 4), with Strike night, Harvest bell or Lane bell on, within 20 words',L.every(([x,l])=>l.includes('Mult\u00a0'+x.slice(2))&&!/×/.test(l)&&l.split(/\s+/).length<=20)&&/^A strike on this frame makes Mult.4\.$/.test(L[0][1])&&/^A strike on this frame makes Mult.5\.$/.test(L[1][1])&&/^A strike on this frame makes Mult.4\.$/.test(L[2][1]),L);   // 9 December: the box says the sum only (no PARTS)
    h("run.gear={};run.cond=null;board();$('board').children[0].click()");ok('   tapping the box shows that card, any time (it did nothing)',h.J("g.toast==='rule'&&g.toastT>0")&&/X×4/.test(h.J("$('toast').textContent"))&&/A strike on this frame makes Mult.4/.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("g.toastT=0;g.frames[0].balls=[14];g.frames[0].marks=['5'];g.frames[0].m=2;g.frames[0].pt=7;g.frames[0].sc=14;g.frames[0].cs=0;g.frames[0].nt=['Spark +1 Mult'];g.frame=1;board();$('board').children[0].click()");
    ok('   a thrown ball\'s box shows its score card, named with its frame and pins (the box counts pins, the card points)',h.J("g.toast==='x'&&cardUp()")&&/\+14/.test(h.J("$('toast').textContent"))&&/Frame 1 · 5 pins/.test(h.J("$('toast').textContent"))&&/Spark \+1 Mult/.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("for(let i=0;i<120;i++)loop(performance.now()+i*30)");ok('   the card waits for a touch (it faded in 1.5 s)',h.J("cardUp()&&g.toastHold"));
    h("document.body.dispatchEvent(new window.PointerEvent('pointerdown',{bubbles:true,clientX:2,clientY:2}))");ok('   a touch elsewhere puts it away',!h.J("g.toastHold"));
    h("g.toastT=0;$('goal').click()");ok('   the score bar says where the game stands',/14 \/ 70/.test(h.J("$('toast').textContent"))&&/Reach 70 to win\. 9 frames left\./.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("g.toastT=0;$('board').children[5].click()");ok('   a box not thrown yet says what the boxes count',/Each box shows how many pins fell that frame\. X is a strike\./.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));}
  // tour pass: piece cards, How a ball scores, lane tips
  {const p=open('?tutorial=1&new=1');await wait(400);
    ok('Spark leads with its effect; its card says the rest, one of each included (round 4)',p.J("POWERS.spark.text(1)")==='Knock this pin down the first frame it’s up for +1 Mult. Works again each time it’s set back up.'&&p.J("POWERS.spark.more")==='Two Sparks on one pin means it counts for its first 2 frames.');
    p("run.rack[0].pw=['spark','shield','slow']");const pc=p.J("itemInfo(run.rack[0])").replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
    ok('   a pin\'s card shows each power\'s first line only',/Spark: Knock this pin down the first frame it’s up for \+1 Mult\. Shield/.test(pc.replace(/\u00a0/g,' '))&&!/comes back|Works again|set back up|Refills|Still grows/.test(pc),pc);
    ok('Anchor says Growth in words, as the Plain card does',p.J("PINS.anchor.text(1)")==='Never advances. Doubles each frame it’s left standing (Growth 2), up to 32.'&&/Triples each frame it’s left standing \(Growth 3\)/.test(p.J("PINS.anchor.text(2)")));
    const how=p.J("howItems(true)").map(s=>s.replace(/<[^>]+>/g,'').replace(/\u00a0/g,' '));
    ok('How a ball scores: the formula first, one idea an item, each within 20 words',how[0]==='A ball scores its points × its Mult.'&&how[1]==='Points are what you knock down, plus extras from your pins and powers.'&&how[2]==='Mult starts at 1. A strike (every pin down) adds 1.'&&how[3]==='A strike on a game’s first frame adds 3, so Mult 4.'&&how[4]==='Every +Mult adds up. A strike and +1 Mult make Mult 3.'&&how.every(s=>s.split(/\s+/).length<=20),how);
    ok('the strike lane tip: in the same Mult words as the tour (round 4)',p.J("strikeTip()").replace(/\u00a0/g,' ')==='A strike (every pin down) adds 1 to Mult. On a game’s first frame it adds 3, for Mult 4.');
    p("$('coach').querySelector('.cskip').click();TIPS.seen.advance=1;tipEnd();TIP=null;tipKey='';"+AIM+"g.frame=2;g.pins.forEach(p=>{if(p.k===LK())p.k=LK()-1;});tipsAim()");
    ok('lane tips stay until the throw: no timer, and a touch doesn\'t end them',p.J("TIP&&TIP.k")==='strike'&&p.J("TIP.dur")===0&&(p("for(const n of ['pointerdown','pointerup'])document.body.dispatchEvent(new window.PointerEvent(n,{bubbles:true,clientX:5,clientY:300}));for(let i=0;i<300;i++)tipTick(.05)"),p.J("TIP&&TIP.k"))==='strike'&&!p.J("tipsAim.toString().concat(tipsResolve.toString(),tipsOnLane.toString()).match(/dur:3/)"),p.J("[TIP&&TIP.k,TIP&&TIP.dur]"));
    p("throwBall&&(g.mode='aim',g.ready=true);tipEnd()");}
  // tour round 4 (docs/design/tutorial/tour-round4.md)
  {const q=open('?tutorial=1&new=1');await wait(400);
    ok('round 4: the card step\'s ghost tap sits on the score card\'s top-right corner, off the × and "points" it teaches',q.J("(()=>{toastEl.style.opacity=1;g.toast='x';g.toastT=1;const s=COACH.find(x=>x.id==='card'),h=s.hand(),r=elR('toast');return !r||(Math.abs(h[0][0]-(r.l+r.w))<4&&Math.abs(h[0][1]-r.t)<4);})()"));
    q("$('coach').querySelector('.cskip').click();run.game=2;startGame();g.mode='aim';const r=scoreAdv(g.pins.slice(0,1),g.pins.slice(1),run.gear,{ball:2,max:10});window.__q=r;");
    ok('   a ball under Pin quota scores +0 with the note "Under 3 pins" (it said "Under quota", and showed no card)',q.J("__q.score")===0&&q.J("__q.notes").includes('Under 3 pins'));
    ok('   and the card shows for it (score 0, no cost: it used to show nothing)',q.J("resolve.toString().includes(' pins$/.test(n))?')"));}
  {const h=open('?tutorial=1&new=1');await wait(400);h("$('coach').querySelector('.cskip').click();scoreHelp();scoreHelpOff()");
    ok('round 4: How a ball scores, opened for the first time: nothing marked New',h.J("howNew().length")===0&&!/class="new"/.test(h.J("(scoreHelp(),$('laneInfo').innerHTML)")));
    h("scoreHelpOff();run.rack[0].pw=['spark'];run.rack[1].pw=['spark'];");
    ok('   once it gains rules (two of a kind on the rack), the score card carries a dot',h.J("howNew().length")===3&&(h("g.toast='x';g.toastT=1;for(let i=0;i<2;i++)loop(performance.now()+i*30)"),h.J("toastEl.classList.contains('hnew')")));
    h("scoreHelp()");ok('   and the new lines read New, once',(h.J("$('laneInfo').innerHTML").match(/class="new"/g)||[]).length===3&&/New<\/i>Two of the same pin/.test(h.J("$('laneInfo').innerHTML"))&&(h("scoreHelpOff();scoreHelp()"),!/class="new"/.test(h.J("$('laneInfo').innerHTML")))&&h.J("howNew().length")===0);}
  {const d=open('?tutorial=1&new=1');await wait(400);
    d("CO.i=COACHO.findIndex(x=>x.id==='end');CO.shown=null;run.rack[2].pw=['spark'];$('shop').hidden=true;run.claw={prizes:[{kind:'pow',t:'spark'},{kind:'pin',t:'crown'},{kind:'gear',t:'seed'}],took:{kind:'pow',t:'spark'},placed:false,done:false,shook:true,seenFall:true};showClaw();for(let i=0;i<3;i++)coachStep()");
    ok('round 4: a second Spark won at the prize counter brings the one-of-each step there too',d.J('CO.shown')==='dupe'&&say(d)==='Spark on two pins won’t both count. Put both on one pin to make it stronger.',[d.J('CO.shown'),say(d)]);
    d("clawPlace(run.rack.findIndex(it=>pwOf(it).length<3&&!pwOf(it).includes('spark')));for(let i=0;i<3;i++)coachStep()");ok('   placing it moves on',d.J("CO.log.includes('dupe')")&&d.J('CO.shown')!=='dupe',d.J('[CO.shown,CO.log.slice(-2)]'));
    const n=open('?tutorial=1&new=1');await wait(400);n("$('coach').querySelector('.cskip').click();run.rack[2].pw=['shield','spark'];run.rack[3].t='crown';$('shop').hidden=true;run.claw={prizes:[{kind:'pow',t:'spark'},{kind:'pin',t:'crown'},{kind:'gear',t:'seed'}],took:{kind:'pow',t:'spark'},placed:false,done:false,shook:true,seenFall:true};showClaw()");
    ok('   with the tour skipped, the prize card says it instead (Jun skipped, and won a second Spark with no word)',/Spark on two pins won’t both count/.test(n.J("$('clawMsg').textContent")),n.J("$('clawMsg').textContent"));
    n(DRIVE);n("$('claw').hidden=true;CL=null;run.claw=null;run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();run.cash=50;run.powOffers[0]={kind:'pow',t:'shield',name:'Shield',cost:5,text:POWERS.shield.text(1),bought:false};composeOffers();showShop();ctap('pow',0)");
    ok('   and so does a second copy\'s card in the shop',/Shield on two pins won’t both count/.test(n.J("$('shopInfo').textContent")),n.J("$('shopInfo').textContent"));
    n("run.pinOffers[0]={kind:'pin',t:'crown',name:'Crown pin',cost:5,text:PINS.crown.text(1),bought:false};composeOffers();showShop();ctap('pin',0)");ok('   (a pin too)',/Only your best Crown pin counts each frame/.test(n.J("$('shopInfo').textContent")),n.J("$('shopInfo').textContent"));
    n("run.rack[2].pw=['spark'];run.powOffers[0]={kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1),bought:false};composeOffers();showShop();ctap('pow',0)");ok('   (Spark\'s shop card says it once, in its own words)',(n.J("$('shopInfo').textContent").match(/won’t both count/g)||[]).length===1,n.J("$('shopInfo').textContent"));}
  {const r=open('?tutorial=1&new=1');await wait(400);r("g.mode='aim';g.ready=false;PEEK=null;g.toastT=0;g.toast=null;g.frame=1;CO.i=COACHO.findIndex(x=>x.id==='peek');CO.shown=null;const q=g.pins.filter(p=>!p.down);q.forEach(p=>{if(p.k===LK())p.k=LK()-1;});q[0].k=LK();q[0].v=4;q[1].k=LK();q[1].v=16;for(let i=0;i<3;i++)coachStep()");
    ok('round 4: two pins about to cross: "These pins", lit on those two only (most valuable first), not the red line',r.J('CO.shown')==='rednum'&&say(r)===r.J('COACHV.rednum2')&&r.J("(()=>{const e=COACH.find(x=>x.id==='rednum').el();return Array.isArray(e)&&e.length===2&&redPin().v===16;})()"),[r.J('CO.shown'),say(r)]);}
  ok('every line built from what happened stays within 20 words, with every piece name in it',e.J("Object.entries(COACHV).every(([k,t])=>(k==='dupePow'?ONEOF.pow.map(x=>plN(POWERS[x].name,'pow')):/^dupePin/.test(k)?ONEOF.pin.map(x=>pin1(PINS[x].name)):['10']).every(n=>t.replace('NAMES',n).replace('NAME',n).replace(/N/g,n).replace(/[TB]/g,'100').split(/\\s+/).length<=20))"));
  ok('every step has a line, a moment and a way on',e.J("COACH.every(s=>s.id&&s.say&&typeof s.at==='function'&&(s.done==='next'||typeof s.done==='function'))"));
  ok('no line runs past two short sentences (about 20 words)',e.J("COACH.every(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length<=20;})"),e.J("COACH.map(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length;})"));
  for(const d of DOMS)try{d.window.close();}catch(e){}
  await chromeChecks();
  ok("no page errors",errs.length===0,errs.slice(0,2).map(s=>s.slice(0,1500)));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
// In headless Chrome (mouse, not touch), at 390x700, 360x600 and 390x844: each step set up as it comes in the tour, the box never covers its target or an open card
// (a pin card, the score card, the game-start card, the shop's card), the win card's Paid row or Run over's rows, sits on screen, and nothing scrolls.
async function chromeChecks(){const SHOTS=process.env.SHOTS||'';if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});let puppeteer=null;try{puppeteer=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer');}catch(e){}
  const path=require('path'),CH=process.env.CHROME||'/usr/bin/google-chrome';if(!puppeteer||!fs.existsSync(CH)){console.log('skip Chrome checks (no puppeteer or Chrome)');return;}
  const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource',font=(pkg,file,fam,w)=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(FONTS,pkg,'files',file)).toString('base64')}) format('woff2');}`;
  const css=fs.existsSync(FONTS)?font('fugaz-one','fugaz-one-latin-400-normal.woff2','Fugaz One',400)+[400,500,700].map(w=>font('jost','jost-latin-'+w+'-normal.woff2','Jost',w)).join(''):'';
  const b=await puppeteer.launch({executablePath:CH,headless:true,args:['--no-sandbox','--allow-file-access-from-files','--hide-scrollbars']});
  const GO=`window.__go=id=>{CO.i=COACHO.findIndex(x=>x.id===id);CO.shown=null;CO.fl=null;CO.quiet=0;CO.rk=null;CO.touch=0;CO.down=false;};
    window.__aim=()=>{g.mode='aim';g.ready=false;PEEK=null;$('laneInfo').hidden=true;HELP=false;BCARD=false;g.toastT=0;g.toast=null;};
    window.__m=extra=>{const ov=$('coach');if(ov.hidden||!CO.shown)return{hidden:true,shown:CO.shown};const s=coachCur(),c=ov.querySelector('.ccap').getBoundingClientRect(),bx={l:c.left,t:c.top,w:c.width,h:c.height},r=s.el&&s.el(),
      same=a=>r&&Math.abs(a.t-r.t)<1&&Math.abs(a.l-r.l)<1,cards=coachOpenR().filter(a=>!same(a)).concat((extra||[]).map(id=>elR(id)).filter(Boolean));
      return{shown:CO.shown,overT:!!(r&&!s.cap&&rHit(bx,r)),overC:cards.filter(a=>rHit(bx,a)).length,cards:cards.length,overK:__keep().filter(k=>rHit(bx,k.r)).map(k=>k.n),on:bx.t>=0&&bx.t+bx.h<=innerHeight,scroll:document.documentElement.scrollHeight>innerHeight+1,h:Math.round(bx.h),t:Math.round(bx.t)};};
    // round 4: what a box must leave in view, measured here from the page itself (not from the game's own coachKeep): on the lane, the back wall's two displays
    // (ball number; score / target) and the score row; in the shop, its rows and the bottom buttons (New run, League game)
    window.__keep=()=>{const sh=['win','intro','claw','over','shop'].find(id=>!$(id).hidden),R=e=>{if(!e)return null;const b=e.getBoundingClientRect();return b.width&&b.height?{l:b.left,t:b.top,w:b.width,h:b.height}:null;};
      if(sh==='shop')return[{n:'bottom buttons',r:R($('scFoot'))}].filter(k=>k.r);   // the counter (8 December): its buttons
      if(sh||T.cam!=='lane')return[];const o=buildTheme(THEME[stage]),D=lookOf(o)||o,c=cv.getBoundingClientRect(),k=c.width/LW,Q=a=>({l:c.left+a[0]*k,t:c.top+a[1]*k,w:a[2]*k,h:a[3]*k});
      return[{n:'ball number',r:Q(D.dispL)},{n:'score / target',r:Q(D.dispR)},{n:'score row',r:R($('goal'))}];};`;
  const AIMJ="__aim();";
  const SC=[   // [name, setup, extra rects to keep clear, wait ms]
    ['goal, over the game-start card',"g.toast='boss';g.toastT=3;__go('goal')",[],300],
    ['aim, over the game-start card',"g.toast='boss';g.toastT=3;CO.log=['goal'];__go('aim')",[],300],
    ['advance',AIMJ+"g.frames[0].balls=[9];g.frames[0].marks=['9'];g.frame=1;__go('advance')",[],300],
    ['bend',AIMJ+"g.frame=1;__go('bend')",[],300],
    ['rednum (float)',AIMJ+"g.frame=1;const q=g.pins.filter(p=>!p.down)[0];q.k=LK();q.v=4;__go('peek')",[],300],
    ['rednum, two pins (float)',AIMJ+"g.frame=1;CO.log=CO.log.filter(x=>x!=='rednum');{const q=g.pins.filter(p=>!p.down);q.forEach(p=>{if(p.k===LK())p.k=LK()-1;});q[0].k=LK();q[0].v=4;q[q.length-1].k=LK();q[q.length-1].v=8;}__go('peek')",[],300],
    ['peek, over the score card',AIMJ+"g.frame=2;g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frames[1].sc=40;g.frames[1].pt=20;g.frames[1].nt=['Strike +1 Mult'];board();$('board').children[1].click();__go('peek')",[],300],
    ['peekclose, on the pin card',AIMJ+"g.frame=2;__go('peekclose');CO.prev='peek';peek(g.pins.find(p=>!p.down))",[],300],
    ['start',AIMJ+"g.frame=2;PEEK=null;__go('start')",[],300],
    ['strike',AIMJ+"g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frame=3;board();__go('strike')",[],300],
    ['card, on the score card',AIMJ+"CO.sk=3;g.frame=4;g.frames[3].balls=[20];g.frames[3].marks=['X'];g.frames[3].m=2;g.frames[3].sc=40;g.frames[3].pt=20;g.frames[3].nt=['Strike +1 Mult'];board();$('board').children[3].click();__go('card')",[],300],
    ['track, on the win card',AIMJ+"__go('track');run.target=1;g.frames[0].balls=[99];endGame()",['winPay','winPanel','winNote'],3400],
    ['pows',"$('winNext').click();__go('pows')",[],300],
    ['pins, after the drop',"run.cash=20;cdrag('pow',0,['spot',run.rack.findIndex(it=>pwOf(it).length<3)])",[],700],
    ['cond',"__go('cond');CO.log.push('card');skipAsk=true;$('shopNext').click();"+AIMJ,[],300],
    ['nextball',AIMJ+"g.frame=1;g.frames[0].balls=[5];g.frames[0].marks=['5'];board();__go('nextball')",[],300],
    ['rack',AIMJ+"g.frame=2;__go('rack')",[],300],
    ['bosses, second shop',"__go('bosses');run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden){$('claw').hidden=true;showShop();}",[],600],
    ['bosses, a boss tapped (6 Dec: the box jumped over the bosses and the rule)',"$('shopResult').querySelector('.bosses button').click()",[],400],
    ['dupe, shop (urgent, after the drop)',"$('shopInfo').querySelector('.x')&&$('shopInfo').querySelector('.x').click();CO.log=CO.log.filter(x=>x!=='dupe');{const k=run.rack.map(it=>pwOf(it)).flat().find(x=>ONEOF.pow.includes(x))||'spark';if(!run.rack.some(it=>pwOf(it).includes(k)))run.rack[0].pw=[k];run.cash=30;run.powOffers[0]={kind:'pow',t:k,name:POWERS[k].name,cost:1,text:POWERS[k].text(1),bought:false};composeOffers();showShop();cdrag('pow',0,['spot',run.rack.findIndex(it=>pwOf(it).length<3&&!pwOf(it).includes(k))]);}",[],700],
    ['dupe, prize counter',"pending=null;showShop();CO.log=CO.log.filter(x=>!/^dupe/.test(x));CO.fl=null;CO.shown=null;{const k=run.rack.map(it=>pwOf(it)).flat().find(x=>ONEOF.pow.includes(x));$('shop').hidden=true;run.claw={prizes:[{kind:'pow',t:k},{kind:'pin',t:'crown'},{kind:'gear',t:'seed'}],took:{kind:'pow',t:k},placed:false,done:false,shook:true,seenFall:true};}showClaw()",[],600],
    ['over, on Run over',"if(CL){$('claw').hidden=true;CL=null;}"+"$('shop').hidden=true;run.game=2;startGame();"+AIMJ+"run.target=999;g.frames.forEach(f=>f.balls=[0]);g.frame=9;endGame()",['overBar','overStop','overMsg'],3000]];
  const T0=Date.now(),tl=m=>process.env.DBG&&console.error(((Date.now()-T0)/1000).toFixed(1),m);
  for(const [W,H] of [[390,700],[360,600],[390,844]]){tl('page '+W);const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:1});await p.setRequestInterception(true);
    p.on('request',r=>{const u=r.url();if(u.startsWith('https://fonts.googleapis.com'))return r.respond({status:200,contentType:'text/css',body:css});if(/^https?:/.test(u))return r.respond({status:404,body:''});r.continue();});
    const perr=[];p.on('pageerror',e=>perr.push(String(e)));await p.evaluateOnNewDocument(()=>{try{localStorage.clear();}catch(e){}});
    tl('goto');await p.goto('file://'+path.join(__dirname,'../labs/advancing-ten-pin/index.html')+'?tutorial=1&new=1',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.evaluate(GO);await p.evaluate(DRIVE);tl('loaded');
    const bad=[];let seen=0,multi=null;
    for(const [name,js,extra,ms] of SC){if(process.env.DBG)console.error(new Date().toISOString().slice(14,19),W,H,name);try{await p.evaluate(js);}catch(e){bad.push(name+': setup '+String(e).slice(0,80));continue;}await new Promise(r=>setTimeout(r,ms));const m=await p.evaluate(x=>__m(x),extra);
      if(SHOTS)await p.screenshot({path:`${SHOTS}/${W}x${H}-${String(seen+1).padStart(2,'0')}-${name.replace(/[^a-z0-9]+/gi,'-').replace(/-+$/,'')}.png`});
      if(/two pins/.test(name))multi=await p.evaluate(()=>{const ov=$('coach'),rs=[...ov.querySelectorAll('.cring')].map(e=>e.getBoundingClientRect()),ps=redPins().map(pinSpot);
        return{say:ov.querySelector('.ccap p').textContent,rings:rs.length,dim:!ov.querySelector('.cdim').hidden&&ov.querySelector('.chole').classList.contains('multi'),ringsOnPins:rs.length===ps.length&&ps.every(q=>rs.some(r=>r.left<=q.l&&r.right>=q.l+q.w&&r.top<=q.t&&r.bottom>=q.t+q.h))&&rs.every(r=>r.width<80)};});
      if(m.hidden){bad.push(name+': no box ('+m.shown+')');continue;}seen++;if(m.overT||m.overC||m.overK.length||!m.on||m.scroll)bad.push(name+': '+JSON.stringify(m));}
    ok(`Chrome ${W}x${H}: every box (${seen} of ${SC.length} set up) stays clear of its target, open cards, the win card's and Run over's rows, the lane's displays and score row (round 4) and the shop's rows and bottom buttons (round 4), on screen, no scrolling`,!bad.length&&!perr.length&&seen===SC.length,bad.concat(perr).slice(0,4));
    ok(`   ${W}x${H}: two crossing pins: "These pins", each pin ringed, the dimming open only round them (not the red line or the row)`,multi&&multi.say==='These pins cross the red line next frame. Knock them down, or lose points equal to their value.'&&multi.rings===2&&multi.dim&&multi.ringsOnPins,multi);
    // round 4: WON and BEATEN keep the last ball's score card readable (it stays on top, their words sit clear of it)
    {const p2=p,t0=Date.now(),dbg=m=>process.env.DBG&&console.error('stamps',W,H,m,Date.now()-t0);await p2.evaluate(()=>{for(const id of ['over','win','shop','claw','intro','rackSheet'])$(id).hidden=true;if(CL)CL=null;run.game=0;startGame();});dbg('reset');
      const CARD="$('coach').querySelector('.cskip').click();g.mode='over';g.frames[0].balls=[120];g.frames[0].marks=['X'];g.frames[0].m=4;g.frames[0].pt=30;g.frames[0].sc=120;g.frames[0].nt=['Strike +1 Mult','First frame +2 Mult'];g.toast='x';toastEl.className='toast';$('toast').innerHTML=cardHtml({strike:true,score:120,pts:30,m:4,notes:['Strike +1 Mult','First frame +2 Mult']});g.toastT=1.5;g.toastHold=true;";
      const ST=sel=>`(()=>{const t=$('toast'),c=t.getBoundingClientRect(),cs=getComputedStyle(t),parts=[...document.querySelectorAll('${sel}')].map(e=>e.getBoundingClientRect()),hit=parts.some(a=>a.top<c.bottom&&a.bottom>c.top&&a.left<c.right&&a.right>c.left);
        const zt=+cs.zIndex||0,zs=+getComputedStyle(document.querySelector('${sel}').parentNode).zIndex||0;return{vis:cs.visibility!=='hidden',op:+cs.opacity,clear:!hit,above:zt>zs,won:t.classList.contains('won'),up:getComputedStyle(document.querySelector('${sel}').parentNode).display!=='none'};})()`;
      await p2.evaluate(CARD+"gameWon()");await new Promise(r=>setTimeout(r,700));const w=await p2.evaluate(ST('#gameWon .nm,#gameWon .st,#gameWon .sc'));
      dbg('won');if(SHOTS)await p2.screenshot({path:`${SHOTS}/${W}x${H}-stamp-won.png`});
      ok(`   ${W}x${H}: WON's words sit clear of the last ball's score card, which stays readable on top`,w.up&&w.vis&&w.op>.9&&w.clear&&w.above,w);
      dbg('shot');await p2.evaluate("$('gameWon').classList.remove('on');"+CARD+"run.game=2;bossDown(()=>{})");dbg('boss');await new Promise(r=>setTimeout(r,1500));const d=await p2.evaluate(ST('#bossDown .nm,#bossDown .ep,#bossDown .st'));
      if(SHOTS)await p2.screenshot({path:`${SHOTS}/${W}x${H}-stamp-beaten.png`});
      tl("stamps done");ok(`   ${W}x${H}: so do BEATEN's name and stamp`,d.up&&d.vis&&d.op>.9&&d.clear&&d.above,d);}
    await p.close();}
  await b.close();}
