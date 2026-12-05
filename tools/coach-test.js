// The walkthrough (?tutorial=1, and a first-time player's first run): on in tutorial mode and for a first-timer, starts at its first step, survives a reload at the step it was on, Skip ends it for good,
// &new=1 starts it over, a screen that goes by unseen moves it on to the next screen's steps, and the first shop keeps the bosses in view.
// The Mult build (5 December): the strike line follows the player's own strike (×2, or ×4 on ball 1), the card step waits for a ball after it, game 2's first ball
// teaches the first-ball strike from its box, the rack moves to ball 3, the Growth line waits out Warm start, and later shops teach one of each and the Mult 6 stop.
// After the 5 December playtest (docs/design/tutorial/mult-fixes.md): game 1's first line teaches ball 1's X×4 box; the board's loop is one box; a red number is
// taught when one is on the lane; with no strike by ball 4 the card says what a strike adds; the bosses come in the second shop; game 2's first-ball step is gone
// (the box is tappable); no two read-and-Next boxes in a row; read boxes let the tap through; the score card waits for a touch; boxes and the score bar answer a tap.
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
  ok('   it says what ball 1\'s X×4 box means, and lights the box with the score bar',e.J("$('coach').querySelector('.ccap p').textContent").replace(/\u00a0/g,' ')==='Reach 70 in up to 10 balls to win. A strike (every pin down) on ball 1 scores ×4.'&&e.J("(()=>{const h=$('coach').querySelector('.chole').getBoundingClientRect(),b=$('board').children[0].getBoundingClientRect(),q=$('goal').getBoundingClientRect();return h.top<=b.top&&h.bottom>=q.bottom;})()"),e.J("$('coach').querySelector('.ccap p').textContent"));
  ok('   every step lets taps through, read boxes too (a tap elsewhere moves the tour on and reaches the game)',e.J("$('coach').classList.contains('pass')"));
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
    s("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   then on to the next game (the bosses wait for the second shop: no two read boxes in a row)',s.J('CO.shown')==='shopnext',s.J('CO.shown'));
    s("CO.i=COACHO.findIndex(x=>x.id==='rack');CO.shown=null;run.game=1;startGame();run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();for(let i=0;i<4;i++)coachStep()");
    ok('the second shop, before the first boss: the run\'s bosses',s.J('CO.shown')==='bosses'&&s.J('run.game')===1,s.J('[CO.shown,run.game,CO.log.slice(-2)]'));
    s("CO.hit=true;$('shopResult').querySelector('.bosses button').click();for(let i=0;i<3;i++)coachStep()");
    ok('   tapping a boss there opens its rule and moves the tour on (the tap is not swallowed)',s.J("CO.log.includes('bosses')")&&/Hard on/.test(s.J("$('shopMsg').textContent")),s.J("[CO.log.slice(-2),$('shopMsg').textContent]"));}
  {const o=open('?tutorial=1&new=1');await wait(400);o("run.target=999;g.frames.forEach(f=>f.balls=[0]);g.frame=9;endGame();for(let i=0;i<40;i++)coachStep()");
    ok('losing shows a closing line on Run over, and the tour ends after it',o.J("!$('over').hidden")&&o.J('CO.shown')==='over',o.J("[CO.shown,$('over').hidden]"));
    o("$('coach').querySelector('.cnext').click()");ok('   (ended)',o.J('coachOn()')===false);}
  // the Mult build (5 December, docs/design/tutorial/mult-update.md): each rule at the moment it happens
  const AIM="g.mode='aim';g.ready=false;PEEK=null;g.toastT=0;g.toast=null;";
  const at=(ev,id)=>ev(`CO.i=COACHO.findIndex(x=>x.id==='${id}');CO.shown=null;CO.fl=null;CO.quiet=0;`);
  const say=ev=>ev.J("$('coach').querySelector('.ccap p').textContent");
  {const a=open('?tutorial=1&new=1');await wait(400);at(a,'advance');a(AIM+"g.frames[0].balls=[9];g.frames[0].marks=['9'];g.frame=1;for(let i=0;i<3;i++)coachStep()");
    ok('ball 2: the board\'s loop in one box (advance, double, the red line), lit on the pins and the line',a.J('CO.shown')==='advance'&&say(a)===a.J('COACHV.advance')&&a.J("(()=>{const h=$('coach').querySelector('.chole').getBoundingClientRect(),c=lineR();return h.bottom>=c.t+c.h-1;})()"),say(a));
    a("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   then the bend (an action, not a second read box)',a.J('CO.shown')==='bend',a.J('CO.shown'));
    a("g.bend+=20;coachStep();coachStep();g.pins.filter(p=>!p.down)[0].k=LK();g.pins.filter(p=>!p.down)[0].v=4;CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('a red number on the lane: what it means, lit on that pin',a.J('CO.shown')==='rednum'&&say(a)===a.J('COACHV.rednum'),[a.J('CO.shown'),say(a)]);
    a("$('coach').querySelector('.cnext').click();CO.shown=null;for(let i=0;i<3;i++)coachStep()");ok('   once',a.J('CO.shown')!=='rednum');}
  {const b=open('?tutorial=1&new=1');await wait(400);at(b,'strike');b(AIM+"g.frames[0].balls=[3];g.frames[0].marks=['3'];g.frames[0].m=1;g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frames[2].balls=[5];g.frames[2].marks=['5'];g.frames[2].m=1;g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('struck on ball 2: "That X is a strike", lit on that box',say(b)===b.J('COACHV.strikeX')&&Math.abs(b.J("parseFloat($('coach').querySelector('.chole').style.left)")-b.J("$('board').children[1].getBoundingClientRect().left+6"))<13,say(b));
    ok('   and the card step waits for a card thrown after it (not ball 3\'s card, still up)',(b("g.toast='x';g.toastT=1;$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()"),b.J('CO.shown')!=='card'));
    b("g.frames[3].balls=[24];g.frames[3].marks=['X'];g.frames[3].m=2;g.frames[3].nt=['Strike +1 Mult'];g.toast='x';g.toastT=1;CO.shown=null;CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('   ball 4\'s card brings it, and a card with notes says what they are',b.J('CO.shown')==='card'&&say(b)===b.J('COACHV.cardN'),[b.J('CO.shown'),say(b)]);
    const c=open('?tutorial=1&new=1');await wait(400);at(c,'strike');c(AIM+"g.frames[0].balls=[40];g.frames[0].marks=['X'];g.frames[0].m=4;g.frames[1].balls=[3];g.frames[1].marks=['3'];g.frames[2].balls=[3];g.frames[2].marks=['3'];g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('   struck on ball 1 (×4): the first-ball line',say(c)===c.J('COACHV.strike1'),say(c));
    const a=open('?tutorial=1&new=1');await wait(400);at(a,'strike');a(AIM+"for(let i=0;i<3;i++){g.frames[i].balls=[4];g.frames[i].marks=['4'];g.frames[i].m=1;}g.frame=3;for(let i=0;i<3;i++)coachStep()");
    ok('never struck by ball 4: no strike line after a ball that was no strike (5 December playtest)',a.J('CO.shown')!=='strike'&&a.J("CO.log.includes('strike:late')"),[a.J('CO.shown'),a.J('CO.log.slice(-2)')]);
    a("g.frames[3].balls=[6];g.frames[3].marks=['6'];g.frames[3].m=1;g.frames[3].nt=[];g.frame=4;g.toast='x';g.toastT=1;for(let i=0;i<3;i++)coachStep()");
    ok('   the card step says it instead, on a card that shows Mult',a.J('CO.shown')==='card'&&say(a)===a.J('COACHV.cardS'),[a.J('CO.shown'),say(a)]);}
  {const w=open('?tutorial=1&new=1');await wait(400);at(w,'strike');w(AIM+"g.frames[1].balls=[20];g.frames[1].marks=['X'];g.frames[1].m=2;g.frame=3;for(let i=0;i<3;i++)coachStep();$('coach').querySelector('.cnext').click();coachStep();run.target=1;g.frames[3].balls=[99];g.frames[3].marks=['9'];endGame();for(let i=0;i<4;i++)coachStep()");
    await wait(2900);w("for(let i=0;i<4;i++)coachStep()");
    ok('game 1 won on the ball after the strike step: the card step is dropped and the win card\'s track step still shows',w.J('CO.shown')==='track'&&w.J("CO.log.includes('card:late')"),w.J('[CO.shown,CO.log.slice(-3)]'));
    w("$('coach').querySelector('.cnext').click();coachStep();$('winNext').click();CO.i=COACHO.findIndex(x=>x.id==='nextball');CO.shown=null;skipAsk=true;$('shopNext').click();"+AIM+"g.frames[0].balls=[5];g.frames[0].marks=['5'];g.frame=1;NHOLD=true;for(let i=0;i<3;i++)coachStep();NHOLD=false;coachStep();g.toast='x';g.toastT=1;g.frames[1].balls=[6];g.frames[1].marks=['6'];for(let i=0;i<3;i++)coachStep()");
    ok('   and the card comes on game 2 instead (card2)',w.J('CO.shown')==='card2'&&say(w)===w.J('COACHV.card'),w.J('[CO.shown,CO.log.slice(-3)]'));}
  {const d=open('?tutorial=1&new=1');await wait(400);d("CO.i=COACHO.findIndex(x=>x.id==='shopnext');CO.log.push('card');CO.shown=null;run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();skipAsk=true;$('shopNext').click();"+AIM+"for(let i=0;i<4;i++)coachStep()");
    ok('game 2, ball 1: the twist first',d.J('CO.shown')==='cond'&&d.J('run.game')===1,d.J('[CO.shown,run.game]'));
    d("$('coach').querySelector('.cnext').click();for(let i=0;i<3;i++)coachStep()");ok('   and nothing more on ball 1 (the first-ball step is gone: game 1 teaches the box, and the box answers a tap)',d.J('CO.shown')===null||d.J("$('coach').hidden"),d.J('CO.shown'));
    d("g.frames[0].balls=[5];g.frames[0].marks=['5'];g.frame=1;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   ball 2: the preview',d.J('CO.shown')==='nextball');
    d("NHOLD=true;coachStep();NHOLD=false;g.frames[1].balls=[5];g.frames[1].marks=['5'];g.frame=2;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   ball 3: the rack (moved from ball 1)',d.J('CO.shown')==='rack',d.J('CO.shown'));
    d("$('coach').querySelector('.cnext').click();coachStep();run.rack[4].pw=['quick'];g.pins.forEach(p=>{if(p.item===run.rack[4]){p.P=Object.assign({},p.P,{quick:1});p.b=1;}});CO.rk=null;for(let i=0;i<3;i++)coachStep()");
    ok('   a Quick growth pin in Warm start\'s first three balls: no Growth line (every pin grows faster then)',d.J('CO.shown')!=='growth',d.J('CO.shown'));
    d("g.frames[2].balls=[5];g.frames[2].marks=['5'];g.frame=3;g.pins.forEach(p=>{if(p.item===run.rack[4])p.b=0;});"+AIM+"for(let i=0;i<3;i++)coachStep()");
    ok('   from ball 4, not on a pin that has just come back (it reads worth 1 until it stands a ball)',d.J('CO.shown')!=='growth',d.J('CO.shown'));
    d("g.pins.forEach(p=>{if(p.item===run.rack[4])p.b=1;});for(let i=0;i<3;i++)coachStep()");
    ok('   once it has stood a ball: "This pin has Growth 3", lit on it; tapping it reads it',d.J('CO.shown')==='growth'&&say(d)===d.J('COACHV.grow3')&&d.J("$('coach').classList.contains('pass')")&&d.J('TIPS.seen.growth')===1,[d.J('CO.shown'),say(d)]);
    ok('   (under the walkthrough the lane tips for Growth and Mult wait: their lines would be hidden)',d.J("tipsAim.toString().includes('!coachOn()&&growPlain()')"));}
  {const q=open('?tutorial=1&new=1');await wait(400);q(AIM+"CO.i=COACHO.findIndex(x=>x.id==='rack');CO.shown=null;run.game=1;startGame();"+AIM+"g.frame=2;for(let i=0;i<3;i++)coachStep()");
    const first=q.J('CO.shown');q("run.rack[4].pw=['quick'];g.pins.forEach(p=>{if(p.item===run.rack[4]){p.P=Object.assign({},p.P,{quick:1});p.b=1;}});run.cond=null;$('coach').querySelector('.cnext').click();for(let i=0;i<5;i++)coachStep()");
    ok('no two read-and-Next boxes back to back: a read box due at the same moment as one just closed waits for the next ball',first==='rack'&&q.J('CO.shown')!=='growth',[first,q.J('CO.shown')]);
    q("g.frame=3;"+AIM+"for(let i=0;i<3;i++)coachStep()");ok('   and shows then',q.J('CO.shown')==='growth',q.J('CO.shown'));}
  {const e2=open('?tutorial=1&new=1');await wait(400);e2("CO.i=COACHO.findIndex(x=>x.id==='end');CO.shown=null;run.game=1;startGame();run.rack[2].pw=['spark'];run.target=1;g.frames[0].balls=[99];endGame();$('winNext').click();if(!$('claw').hidden)$('clawGo').click();run.cash=30;showShop();for(let i=0;i<3;i++)coachStep()");
    e2("const o=run.offers.find(o=>o.kind==='pow'&&o.t==='spark')||(run.offers.push({kind:'pow',t:'spark',name:'Spark',cost:5,text:POWERS.spark.text(1)}),run.offers[run.offers.length-1]);pending=o;showShop();for(let i=0;i<3;i++)coachStep()");
    ok('a later shop: picking a second Spark says only one adds to each ball, and twice on one pin makes it stronger',e2.J('CO.shown')==='dupe'&&say(e2)==='Sparks on two pins: only one adds to each ball. Twice on one pin, it gets stronger: see its card.',[e2.J('CO.shown'),say(e2)]);
    e2("shopTap(5);for(let i=0;i<3;i++)coachStep()");ok('   fitting it moves on',e2.J("CO.log.includes('dupe')")&&e2.J('CO.shown')!=='dupe',e2.J('[CO.shown,CO.log.slice(-2)]'));
    e2("pending={kind:'pin',t:'huddle',name:'Huddle pin',cost:1};for(let i=0;i<3;i++)coachStep()");
    ok('   a +Mult piece while you own another: the Mult 6 stop',e2.J('CO.shown')==='mult6'&&say(e2)===e2.J('COACHV.mult6')&&e2.J('TIPS.seen.cap')===1,[e2.J('CO.shown'),say(e2)]);
    e2("pending=null;coachStep();pending={kind:'pin',t:'crown',name:'Crown pin',cost:1};for(let i=0;i<3;i++)coachStep()");ok('   (Crown adds on a strike, so it goes past 6: no stop line for it)',e2.J('CO.shown')!=='mult6');}
  {const f=open('?tutorial=1&new=1');await wait(400);f("$('coach').querySelector('.cskip').click();");f(AIM+"const r=scoreAdv([],[],{},{});r.notes=['Strike +1 Mult','Spark +1 Mult','Cap: Mult 6'];r.strike=true;tipEnd();TIP=null;tipKey='';tipsResolve([],[],{kept:[],broke:[],swept:[]},r)");
    ok('the lane tip for the stop, once the walkthrough is over',f.J("TIP&&TIP.k")==='cap'&&f.J("$('tipLine').textContent")==='Mult stops at 6. Only a strike, and +Mult that needs a strike, go past it.',f.J("[TIP&&TIP.k,$('tipLine').textContent]"));}
  {const h=open('?tutorial=1&new=1');await wait(400);const L=h.J("[[0,0,null],[0,0,'strike'],[1,0,'strike'],[0,1,null],[0,1,'strike'],[1,1,'strike']].map(([hv,bl,c])=>{run.gear.harvest=!!hv;run.gear.bell=!!bl;run.cond=c;board();return [document.querySelector('#board .cell.fresh').dataset.x,freshLine()];})");
    ok('ball 1\'s box card adds up to what the box shows, with Strike night, Harvest bell or Lane bell on, within 20 words',L.every(([x,l])=>l.includes(x.slice(1))&&l.split(/\s+/).length<=20)&&/\+1.Mult for the twist, so.×5/.test(L[1][1])&&/strike: \+2.Mult for ball.1, \+1.Mult for the twist, so.×4/.test(L[2][1]),L);
    h("run.gear={};run.cond=null;board();$('board').children[0].click()");ok('   tapping the box shows that card, any time (it did nothing)',h.J("g.toast==='rule'&&g.toastT>0")&&/X×4/.test(h.J("$('toast').textContent"))&&/first-ball strike/.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("g.toastT=0;g.frames[0].balls=[14];g.frames[0].marks=['5'];g.frames[0].m=2;g.frames[0].pt=7;g.frames[0].sc=14;g.frames[0].cs=0;g.frames[0].nt=['Spark +1 Mult'];g.frame=1;board();$('board').children[0].click()");
    ok('   a thrown ball\'s box shows its score card, named with its pins (the box counts pins, the card points)',h.J("g.toast==='x'&&cardUp()")&&/\+14/.test(h.J("$('toast').textContent"))&&/Ball 1 · 5 pins/.test(h.J("$('toast').textContent"))&&/Spark \+1 Mult/.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("for(let i=0;i<120;i++)loop(performance.now()+i*30)");ok('   the card waits for a touch (it faded in 1.5 s)',h.J("cardUp()&&g.toastHold"));
    h("document.body.dispatchEvent(new window.PointerEvent('pointerdown',{bubbles:true,clientX:2,clientY:2}))");ok('   a touch elsewhere puts it away',!h.J("g.toastHold"));
    h("g.toastT=0;$('goal').click()");ok('   the score bar says where the game stands',/14 \/ 70/.test(h.J("$('toast').textContent"))&&/Reach 70 to win\. 9 balls left\./.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));
    h("g.toastT=0;$('board').children[5].click()");ok('   a box not thrown yet says what the boxes count',/Each box is one ball: the pins it knocks down, or X for a strike\./.test(h.J("$('toast').textContent")),h.J("$('toast').textContent"));}
  ok('every line built from what happened stays within 20 words, with every piece name in it',e.J("Object.entries(COACHV).every(([k,t])=>(k==='dupePow'?ONEOF.pow.map(x=>plN(POWERS[x].name,'pow')):k==='fitM'?Object.values(POWERS).map(p=>p.name):/^dupePin/.test(k)?ONEOF.pin.map(x=>plN(PINS[x].name,'pin')):['10']).every(n=>t.replace('NAMES',n).replace('NAME',n).replace(/N/g,n).replace(/[TB]/g,'100').split(/\\s+/).length<=20))"));
  ok('every step has a line, a moment and a way on',e.J("COACH.every(s=>s.id&&s.say&&typeof s.at==='function'&&(s.done==='next'||typeof s.done==='function'))"));
  ok('no line runs past two short sentences (about 20 words)',e.J("COACH.every(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length<=20;})"),e.J("COACH.map(s=>{const t=typeof s.say==='function'?s.say():s.say;return t.split(/\\s+/).length;})"));
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
