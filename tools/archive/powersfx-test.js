var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes (labs/advancing-ten-pin/): every pin type and power queues its lane effect at the moment it acts, every time, and none when it does not
// act or a cap swallows it. Through the page's own tick, fxRoll, resolve and stepAnim under jsdom. Each case is played twice in a row on fresh pins and
// both plays must queue the same effects (the old behaviour showed a power once, the first time ever).
// It checks what is queued in g.fx (kind, number, pin), not pixels: tools/powersfx-shots.js makes the pictures. Motion and real touch are not covered.
// usage: node tools/powersfx-test.js [path/to/index.html]
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const PAGE=process.argv[2]||path.join(__dirname,'../labs/advancing-ten-pin/index.html');
const html=fs.readFileSync(PAGE,'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'});const ev=s=>dom.window.eval(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let n=0;const failed=[];
function ok(name,exp,got){n++;const pass=JSON.stringify(exp)===JSON.stringify(got);console.log((pass?'ok   ':'FAIL ')+name+(pass?'':`   expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`));if(!pass)failed.push(name);}
const sec=s=>console.log('\n# '+s);
(async()=>{await wait(300);const J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  ev(`var P=(c,k,v,t,pw,ex)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]},false,ex);
    var clean=()=>{BOSS=null;run.cond=null;run.gear={};run.ball='house';run.target=1e9;run.tips=0;};
    run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;clean();
    var A=()=>P(3,0,1,'anchor');   // a far pin left standing, so a ball is not a strike
    // what is queued, as short strings: kind, then its number or text if it has one
    var kinds=()=>(g.fx||[]).map(f=>f.k+(f.s?' '+f.s:f.n!==undefined?' '+f.n:f.k==='shield'?' left '+f.left:f.k==='bomb'?' '+f.reach+' hit '+f.hit.length:'')).sort();
    // a roll run tick by tick the way loop() runs it (tick, then fxRoll). at: the tick an effect of kind k was first queued; ev: the tick its event happened
    var rollFx=(s,k)=>{g.fx=[];let i=0,at=-1,evAt=-1;while(!s.done&&i++<4000){tick(s);if(evAt<0&&s.ev.some(e=>e.k===k))evAt=i;fxRoll(s);if(at<0&&(g.fx||[]).some(f=>f.k===k))at=i;}return{kinds:kinds(),same:at===evAt,at};};
    var simOf=(pins,ball)=>({pins,t:0,done:false,ev:[],ball:ball||{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}});
    var ballAt=(pins,sx)=>newSim(pins,makePath(sx,sx,0),1,0);                                 // a real ball straight up the lane
    var drop=pins=>{pins[0].down=true;return simOf(pins);};                                    // the first pin is knocked down where it stands
    var bump=(pins,speed)=>{const a=pins[0],m=P(a.c,a.k-1,1);m.down=true;m.seen=true;m.popped=true;m.x=a.x;m.y=a.y-33;m.vy=speed;return simOf([m].concat(pins));};   // a fallen pin slides into the first pin
    // the ball is scored: the first 'down' pins have fallen. Returns what resolve() queued before any time has passed
    var ball=(pins,down)=>{g.frame=1;g.rackBalls++;g.fx=[];g.pops=[];pins.slice(0,down).forEach(p=>p.down=true);g.pins=pins;g.sim={ball:{gutter:false},pins,ev:[]};g.trail=[];g.mode='settle';resolve();
      const out=kinds();let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return out;};
    var twice=f=>{const a=f(),b=f();return JSON.stringify(a)===JSON.stringify(b)?a:['first play',a,'second play',b];};`);
  const T=(name,exp,expr)=>ok(name,exp,J(`twice(()=>${expr})`));

  sec('The roll: queued in the tick it happens');
  T('Shield pin, the ball dead centre: a shield effect, in the tick the shield is spent',{kinds:['shield left 0'],same:true},"(r=>({kinds:r.kinds,same:r.same}))(rollFx(ballAt([P(0,2,1,'shield')],180),'shield'))");
  T('Shield three times, the ball dead centre: one arc breaks (two left), once',['shield left 2'],"rollFx(ballAt([P(0,2,1,'plain',['shield','shield','shield'])],180),'shield').kinds");
  T('Shield pin, a pin slides into it: a shield effect',['shield left 0'],"rollFx(bump([P(0,2,1,'shield')],200),'shield').kinds");
  T('Shield already spent, a pin slides into it: nothing (it just falls)',[],"rollFx(bump([P(0,2,1,'shield',[],{shield:0})],200),'shield').kinds");
  T('Bomb pin falls beside two pins: a blast to 75 that took 2, in the tick it falls',{kinds:['bomb 75 hit 2'],same:true},"(r=>({kinds:r.kinds,same:r.same}))(rollFx(drop([P(0,2,1,'bomb'),P(1,3,1),P(-1,1,1),A()]),'bomb'))");
  T('Bomb twice: the blast is drawn to 112.5 (1½ spaces); three times: 150 (2 spaces); Bomb on a Bomb pin: 112.5 (5 December: the reach every pin uses)',[['bomb 112.5 hit 0'],['bomb 150 hit 0'],['bomb 112.5 hit 0']],"[rollFx(drop([P(0,2,1,'plain',['bomb','bomb'])]),'bomb').kinds,rollFx(drop([P(0,2,1,'plain',['bomb','bomb','bomb'])]),'bomb').kinds,rollFx(drop([P(0,2,1,'bomb',['bomb'])]),'bomb').kinds]");
  T('A Bomb that fells a Bomb: each draws its own blast',['bomb 75 hit 1','bomb 75 hit 1'],"rollFx(drop([P(0,2,1,'bomb'),P(1,3,1,'bomb'),P(2,4,1)]),'bomb').kinds");
  T('Bomb with a Shield on the same pin, hit once: the shield shows, no blast',['shield left 0'],"rollFx(bump([P(0,2,1,'plain',['bomb','shield']),P(1,3,1)],200),'bomb').kinds");
  T('A Bomb beside a Pegged pin: the blast takes nothing',['bomb 75 hit 0'],"rollFx(drop([P(0,2,1,'bomb'),P(1,3,1,'peg')]),'bomb').kinds");
  T('Spark pin falls on its first ball up: a burst; Spark power the same',[['spark'],['spark']],"[rollFx(drop([P(0,2,4,'spark'),A()]),'spark').kinds,rollFx(drop([P(0,2,4,'plain',['spark']),A()]),'spark').kinds]");
  T('A spent Spark falls: nothing',[[],[]],"[rollFx(drop([P(0,2,4,'spark',[],{b:1}),A()]),'spark').kinds,rollFx(drop([P(0,2,4,'plain',['spark'],{b:1}),A()]),'spark').kinds]");
  T('Three live Sparks fall on one ball: one burst (one Spark counts, since 5 December)',['spark'],"(()=>{const p=[P(-2,2,1,'spark'),P(0,2,1,'spark'),P(2,2,1,'spark'),A()];p[1].down=p[2].down=true;return rollFx(drop(p),'spark').kinds;})()");
  T('Fare pin falls on the front row: a coin with 1; Fare power on a Fare pin: 2',[['fare 1'],['fare 2']],"[(run.tips=0,rollFx(drop([P(0,4,1,'toll'),A()]),'fare').kinds),(run.tips=0,rollFx(drop([P(0,4,1,'toll',['toll']),A()]),'fare').kinds)]");
  T('Fare falls on row 3: nothing',[],"rollFx(drop([P(0,3,1,'toll'),A()]),'fare').kinds");
  T('Fare when $2 of the game\'s $3 is used: a Fare worth $2 shows 1; when all $3 is used: nothing',[['fare 1'],[]],"(()=>{run.tips=2;const a=rollFx(drop([P(0,4,1,'toll',['toll']),A()]),'fare').kinds;run.tips=3;const b=rollFx(drop([P(0,4,1,'toll'),A()]),'fare').kinds;run.tips=0;return [a,b];})()");
  T('Glass pin broken by a pin\'s touch: shards; knocked down by the ball: nothing',[['glass'],[]],"[rollFx(bump([P(0,2,9,'glass'),A()],200),'glass').kinds,rollFx(ballAt([P(0,2,9,'glass')],180),'glass').kinds]");
  T('Pegged pin, a pin bounces off it hard (300): a clank; a soft touch (40) or the ball: nothing',[['clank'],[],[]],"[rollFx(bump([P(0,2,1,'peg'),A()],300),'clank').kinds.slice(0,1),rollFx(bump([P(0,2,1,'peg'),A()],40),'clank').kinds,rollFx(ballAt([P(0,2,1,'peg')],180),'clank').kinds]");
  T('One effect for a falling pin: a live Spark pin carrying Fare on the front row shows the coin only',['fare 1'],"(run.tips=0,rollFx(drop([P(0,4,1,'spark',['toll']),A()]),'fare').kinds)");
  T('Plain and Anchor pins knocked down: nothing',[],"rollFx(ballAt([P(0,2,1),P(0,1,1,'anchor')],180),'x').kinds");

  sec('The score: queued by resolve() from what scoreAdv paid');
  T('Rent pin stands, a pin falls: +5 on it (at least +5 a copy); Rent twice on a pin worth 4: +10',[['rent +5'],['rent +10']],"[ball([P(-3,4,1),P(0,0,1,'rent')],1),ball([P(-3,4,1),P(0,0,4,'plain',['rent','rent'])],1)].map(a=>a.filter(k=>/rent/.test(k)))");
  T('Rent pin stands, nothing falls: nothing',[],"ball([P(0,0,1,'rent')],0)");
  T('Rent three times on two pins worth 4: one counts and shows +15 (at least +15)',['rent +15'],"ball([P(-3,4,1),P(0,0,4,'plain',['rent','rent','rent']),P(2,0,4,'plain',['rent','rent','rent'])],1).filter(k=>/rent/.test(k))");
  T('Five Rent pins: one counts (+5, since 5 December) and shows its number',['rent +5'],"ball([P(-3,4,1),P(-3,0,1,'rent'),P(-1,0,1,'rent'),P(1,0,1,'rent'),P(3,0,1,'rent'),P(0,1,1,'rent')],1).filter(k=>/rent/.test(k))");
  T('Crowd pin with three others standing, a pin falls: its +1 Mult (10 December)',['tap x2'],"ball([P(-3,4,1),P(0,0,1,'crowd'),P(2,0,1),P(-2,0,1),A()],1)");
  T('Crowd pin, nothing falls: nothing',[],"ball([P(0,0,1,'crowd'),P(2,0,1)],0)");
  T('Crown on the front row, a strike: the crown and the ball\'s ×3',['crown x3'],"ball([P(0,4,2,'crown'),P(2,2,2)],2)");
  T('Two Crowns on the front two rows, a strike: one counts, ×3 shown once (5 December)',['crown x3'],"ball([P(0,4,2,'crown'),P(1,3,2,'crown'),P(2,2,2)],3)");
  T('Crown on row 2 in a strike, or on the front row with a pin left standing: nothing',[[],[]],"[ball([P(0,2,2,'crown'),P(2,1,2)],2),ball([P(0,4,2,'crown'),A()],1)]");
  T('Crown strike under Flat rate: the number is what scored, ×2',['crown x2'],"(()=>{BOSS=Object.assign({},BOSSES.flat);const a=ball([P(0,3,2,'crown'),P(2,2,2)],2);clean();return a;})()");
  T('Kingpin alone down, 8 and 4 standing: +12 where it stood, both values blink',['blink','blink','king +12'],"ball([P(0,2,1,'king'),P(3,0,8,'anchor'),P(-3,0,4,'anchor')],1)");
  T('Kingpin down with another pin: nothing',[],"ball([P(0,2,1,'king'),P(2,2,1),A()],2)");
  T('Untouched (was Tap) standing while five fall: the ring and ×2',['tap x2'],"ball([P(-3,4,1),P(-1,4,1),P(1,4,1),P(3,4,1),P(0,3,1),P(0,0,8,'anchor',['tap'])],5)");
  T('Tap with two pins left standing: nothing',[],"ball([P(-3,4,4),P(0,0,8,'anchor',['tap']),A()],1)");
  T('Pin quota (fewer than 3 down scores nothing): Rent, Crowd and Tap show nothing',[[],[]],"(()=>{BOSS=Object.assign({},BOSSES.quota);const a=ball([P(-3,4,1),P(0,0,1,'rent'),P(2,0,1,'crowd'),A()],1).filter(k=>!/slow|lit|quick/.test(k)),b=ball([P(-3,4,4),P(0,0,8,'anchor',['tap'])],1);clean();return [a,b];})()");
  T('One effect per pin: a Crowd pin with Rent shows its Mult (Rent still scores)',['tap x2'],"ball([P(-3,4,1),P(0,0,4,'crowd',['rent']),P(2,0,1,'anchor'),P(-2,0,1,'anchor')],1)");

  sec('The advance: queued by resolve() from the old board and the new');
  T('Lantern beside a pin: its halo, and the pin it sped up glows once',['lantern','lit'],"ball([P(-3,4,1),P(0,0,1,'anchor',['lantern']),P(1,1,1,'anchor'),A()],1)");
  T('Two Lanterns reaching one pin: two halos, the pin glows once',['lantern','lantern','lit'],"ball([P(-3,4,1),P(-1,0,32,'anchor',['lantern']),P(1,0,32,'anchor',['lantern']),P(0,1,1,'anchor')],1)");
  T('Lantern with nothing in reach, beside a pin at its cap (32), or beside a Rent pin: nothing',[[],[],[]],"[ball([P(-3,4,1),P(0,0,1,'anchor',['lantern']),A()],1),ball([P(-3,4,1),P(0,0,32,'anchor',['lantern']),P(1,1,32,'anchor')],1),ball([P(-3,4,1),P(0,0,32,'anchor',['lantern']),P(1,1,1,'rent',['slow','slow','slow'])],1).filter(k=>!/rent/.test(k))]");
  T('Cold lane: a Lantern beside a Glass pin (already ×3) shows nothing',[],"(()=>{BOSS=Object.assign({},BOSSES.cold);const a=ball([P(-3,4,1),P(0,0,32,'anchor',['lantern']),P(1,1,1,'glass',['slow','slow','slow'])],1);clean();return a;})()");
  T('Quick growth on a pin that stands: its value turns green',['quick'],"ball([P(-3,4,1),P(0,0,1,'anchor',['quick']),A()],1)");
  T('Quick growth at its cap (64 since 4 December): nothing',[],"ball([P(-3,4,1),P(0,0,64,'anchor',['quick']),A()],1)");
  T('A pin with Quick growth beside a Lantern: one mark on its value, not two',1,"ball([P(-3,4,1),P(0,0,32,'anchor',['lantern']),P(1,1,1,'anchor',['quick'])],1).filter(k=>k==='quick'||k==='lit').length");
  T('Slow pin and Slow power on the ball they hold: a chock; on the ball they advance: nothing',[['slow'],['slow'],[],[]],"[ball([P(-3,4,1),P(0,1,1,'slow'),A()],1),ball([P(-3,4,1),P(0,1,1,'plain',['slow']),A()],1),ball([P(-3,4,1),P(0,1,1,'slow',[],{w:1}),A()],1),ball([P(-3,4,1),P(0,1,1,'plain',['slow'],{w:1}),A()],1)]");
  T('Slow three times (never advances), Anchor and Plain pins: nothing',[[],[]],"[ball([P(-3,4,1),P(0,1,1,'plain',['slow','slow','slow']),A()],1),ball([P(-3,4,1),P(0,1,1),A()],1)]");
  T('Runner advances: its trail; a Runner with pins standing on both rows in front of it (it cannot move): nothing',[['runner'],[]],"[ball([P(-3,4,1),P(0,0,1,'runner'),A()],1),ball([P(-3,4,1),P(0,0,1,'runner'),P(0,1,1,'anchor'),P(0,2,1,'anchor')],1)]");
  T('Head start falls and returns worth 2: its value in blue',['head'],"ball([P(0,2,4,'plain',['head']),A()],1)");
  T('Fresh wood (pins come back worth 2): Head start once (worth 4 since 4 December) and twice (8) both show',[['head'],['head']],"(()=>{run.cond='fresh';const a=ball([P(0,2,4,'plain',['head']),A()],1),b=ball([P(0,2,4,'plain',['head','head']),A()],1);clean();return [a,b];})()");
  T('Huddle stands and two pins come back around it: its ring',['huddle'],"ball([P(-3,4,1),P(3,4,1),P(0,0,1,'huddle')],2)");
  T('Huddle stands and nothing falls: nothing',[],"ball([P(0,0,1,'huddle'),A()],0)");

  sec('Never in the way');
  ok('with effects still queued the board is back to aiming and the next ball can be thrown at once',[true,'aim','roll'],J("(()=>{ball([P(-3,4,1),P(0,0,1,'anchor',['quick','rent']),P(1,1,1,'huddle'),A()],1);const q=(g.fx||[]).length>0,m=g.mode;g.ready=true;g.phase=.25;throwBall();const m2=g.mode;let i=0;while(!g.sim.done&&i++<4000)tick(g.sim);g.mode='settle';resolve();i=0;while(g.mode==='step'&&i++<10)stepAnim(1);return [q,m,m2];})()"));
  ok('the queue is bounded however many balls are played without a frame drawn',true,J("(()=>{for(let i=0;i<60;i++)ball([P(-3,4,1),P(0,0,1,'crowd',['rent']),P(2,0,1,'anchor',['quick']),P(-2,0,1,'anchor')],1);return g.fx.length<=48;})()"));
  ok('every effect has a length between 0.25 and 0.5 s',true,J("(()=>{const L=[];for(const f of [()=>rollFx(ballAt([P(0,2,1,'shield')],180)),()=>rollFx(drop([P(0,4,1,'bomb',['toll']),P(1,3,1,'glass'),A()])),()=>rollFx(drop([P(0,4,1,'toll',['spark']),A()])),()=>rollFx(drop([P(0,2,1,'spark'),A()])),()=>rollFx(bump([P(0,2,1,'peg')],300)),()=>rollFx(bump([P(0,2,9,'glass')],200)),()=>ball([P(-3,4,1),P(0,0,1,'crowd',['rent']),P(2,0,1,'anchor',['quick']),P(-2,0,1,'slow'),P(0,2,1,'runner'),P(-2,2,1,'plain',['lantern'])],1),()=>ball([P(0,4,2,'crown'),P(2,2,2,'plain',['head']),P(0,1,1,'huddle')],3),()=>ball([P(0,2,1,'king'),P(3,0,8,'anchor',['tap'])],1)]){f();L.push(...g.fx.map(x=>[x.k,x.dur]));}return L.length>=15&&L.every(x=>x[1]>=.25&&x[1]<=.5);})()"));

  sec('Cards: a power on a pin of the same-named type counts the type');
  ok('Shield on a Shield pin reads 2 hits; Rent on a Rent pin all its value; Fare on a Fare pin $2; Spark on a Spark pin still its first frame (first line only on a pin card, 5 December tour pass)',[true,true,true,true],J("[/Shield \\+ the pin:<\\/b> Stands through 2 hits/.test(pwText2({t:'shield',lv:1,pw:['shield']})),/Rent \\+ the pin:<\\/b> Left standing while others fall: all its value/.test(pwText2({t:'rent',lv:1,pw:['rent']})),/Fare \\+ the pin:<\\/b> Knocked down on the red-line row: \\+\\$2/.test(pwText2({t:'toll',lv:1,pw:['toll']})),/Spark:<\\/b> Knock this pin down the first frame it’s up for \\+1 Mult\\.$/.test(pwText2({t:'spark',lv:1,pw:['spark']}).replace(/<\\/span>$/,''))]"));

  await wait(200);   // let a few frames draw with effects queued: a drawing error would show here
  ok('no page errors',[],errs);
  console.log(`\n${n} checks, ${failed.length} failed`);for(const f of failed)console.log('  '+f);
  process.exit(failed.length?1:0);
})();
