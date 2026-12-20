var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Temperance Lanes (labs/advancing-ten-pin/): what the lane shows when a pin type or power acts, measured through the page's own resolve() under
// jsdom with first-time tips on (?tips=on, a fresh page per piece). For each piece the same ball is played twice and three things are recorded:
//   effects the lane effects queued in g.fx for that ball (fxRoll during the roll, fxScore and fxAdvance in resolve), "-" for none. Since 29 Nov these fire
//           every time; tools/powersfx-test.js asserts them case by case
//   moment  the first-time moment that fired (fx:<piece> now only records that the piece's effect has been seen), "-" for none
//   toast   the notes in the score toast (text under the lane, not on the pin)
//   pops    pin-anchored pops queued by resolve() other than the falling pins' own values and break-through costs
// It does not look at pixels and cannot judge motion; value pops for falling pins are queued by loop() during the roll and are not counted here.
// usage: node tools/powers-visibility.js [path/to/index.html]      report: docs/design/powers-audit/README.md
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const PAGE=process.argv[2]||path.join(__dirname,'../labs/advancing-ten-pin/index.html');
const html=fs.readFileSync(PAGE,'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,300)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});const ev=s=>dom.window.eval(s);ev.close=()=>dom.window.close();return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const SETUP=`var P=(c,k,v,t,pw,ex)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]},false,ex);
  run.game=0;startGame();if(!$('intro').hidden)$('introGo').click();$('shop').hidden=true;BOSS=null;run.cond=null;run.gear={};run.ball='house';run.target=1e9;
  for(const k of ['advance','broke','redline','strike','throw','onlane','earlyend','shop','pick','line','early'])TIPS.seen[k]=1;for(const k in BOSSES){TIPS.seen['boss:'+k]=1;TIPS.seen['bossgo:'+k]=1;}
  var settleSim=s=>{let i=0;while(!s.done&&i++<4000){tick(s);fxRoll(s);}};   // as loop() runs a roll: tick, then the roll's events become effects
  var drop=pins=>{pins[0].down=true;settleSim({pins,t:0,done:false,ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}});return pins;};
  var bump=pins=>{const a=pins[0],m=P(a.c,a.k-1,1);m.down=true;m.seen=true;m.x=a.x;m.y=a.y-33;m.vy=200;settleSim({pins:[m].concat(pins),t:0,done:false,ball:{out:true,gutter:true,x:0,y:-999,vx:0,vy:0,spin:0}});return pins;};
  var fall=(pins,n)=>{pins.slice(0,n||1).forEach(p=>p.down=true);return pins;};
  var ball=mk=>{tipEnd();g.frame=0;g.rackBalls++;g.pops=[];g.fx=[];g.fxBall=[];run.tips=0;g.pins=mk();g.sim={ball:{gutter:false},pins:g.pins};g.trail=[];g.mode='settle';resolve();
    const out={fx:[...new Set((g.fx||[]).map(f=>f.k))].join(' ')||'-',moment:TIP?TIP.k:'-',toast:[...$('toast').querySelectorAll('p .pt')].map(e=>e.textContent).join(', ')||'-',pops:g.pops.filter(q=>!q.neg).length};
    let i=0;while(g.mode==='step'&&i++<10)stepAnim(1);tipEnd();return out;};`;
// [label, board]: the piece under test first; the board is the smallest one where it acts
const A="P(3,0,1,'anchor')";   // a far pin left standing, so the ball is not a strike
const CASES=[
  ['Slow pin','[P(0,1,1,\'slow\'),'+A+',P(-3,4,1)].reverse().map((p,i)=>(p.down=i===0,p))'],
  ['Slow (power)','[P(0,1,1,\'plain\',[\'slow\']),'+A+',P(-3,4,1)].reverse().map((p,i)=>(p.down=i===0,p))'],
  ['Spark pin','drop([P(0,2,4,\'spark\'),'+A+'])'],
  ['Spark (power)','drop([P(0,2,4,\'plain\',[\'spark\']),'+A+'])'],
  ['Shield pin','bump([P(0,2,1,\'shield\'),'+A+']).concat(fall([P(-3,4,1)]))'],
  ['Shield (power)','bump([P(0,2,1,\'plain\',[\'shield\']),'+A+']).concat(fall([P(-3,4,1)]))'],
  ['Runner pin','[P(0,0,1,\'runner\'),'+A+'].concat(fall([P(-3,4,1)]))'],
  ['Anchor pin','[P(0,2,1,\'anchor\')].concat(fall([P(-3,4,1)]))'],
  ['Glass pin (grows)','[P(0,0,1,\'glass\'),'+A+'].concat(fall([P(-3,4,1)]))'],
  ['Glass pin (falls to a touch)','bump([P(0,2,9,\'glass\'),'+A+'])'],
  ['Bomb pin','drop([P(0,2,1,\'bomb\'),P(1,3,1),P(-1,1,1),'+A+'])'],
  ['Bomb (power)','drop([P(0,2,1,\'plain\',[\'bomb\']),P(1,3,1),P(-1,1,1),'+A+'])'],
  ['Huddle pin','[P(0,0,1,\'huddle\')].concat(fall([P(-3,4,1),P(3,4,1)],2))'],
  ['Crown pin','fall([P(0,4,2,\'crown\'),P(2,2,2)],2)'],
  ['Rent pin','[P(0,0,1,\'rent\')].concat(fall([P(-3,4,1)]))'],
  ['Rent (power)','[P(0,0,1,\'plain\',[\'rent\'])].concat(fall([P(-3,4,1)]))'],
  ['Crowd pin','[P(0,0,1,\'crowd\'),'+A+'].concat(fall([P(-3,4,1)]))'],
  ['Fare pin','drop([P(0,4,1,\'toll\'),'+A+'])'],
  ['Fare (power)','drop([P(0,4,1,\'plain\',[\'toll\']),'+A+'])'],
  ['Pegged pin (a pin bounces off)','bump([P(0,2,1,\'peg\'),'+A+']).concat(fall([P(-3,4,1)]))'],
  ['Kingpin','fall([P(0,2,1,\'king\'),P(3,0,8,\'anchor\')])'],
  ['Quick growth','[P(0,0,1,\'plain\',[\'quick\']),'+A+'].concat(fall([P(-3,4,1)]))'],
  ['Head start','fall([P(0,2,4,\'plain\',[\'head\']),'+A+'])'],
  ['Lantern','[P(0,0,1,\'plain\',[\'lantern\']),P(1,1,1),'+A+'].concat(fall([P(-3,4,1)]))'],
  ['Tap','[P(0,0,8,\'plain\',[\'tap\'])].concat(fall([P(-3,4,4)]))'],
];
(async()=>{const rows=[];
  for(const [name,board] of CASES){const ev=open('?tips=on');await wait(200);ev(SETUP);
    const a=JSON.parse(ev(`JSON.stringify(ball(()=>${board}))`)),b=JSON.parse(ev(`JSON.stringify(ball(()=>${board}))`));rows.push([name,a,b]);ev.close();}
  const pad=(s,w)=>String(s).padEnd(w);
  console.log(pad('piece',32)+pad('1st ball: effects',20)+pad('2nd ball: effects',20)+pad('1st moment',12)+pad('2nd moment',12)+'toast notes (both balls)');
  let bad=0;for(const [name,a,b] of rows){console.log(pad(name,32)+pad(a.fx,20)+pad(b.fx,20)+pad(a.moment,12)+pad(b.moment,12)+(a.toast===b.toast?a.toast:a.toast+' / '+b.toast));if(a.fx!==b.fx||(a.fx==='-')!==/^(Anchor|Glass pin \(grows\))/.test(name))bad++;}
  console.log(bad?bad+' pieces do not show the same effect on both balls (or show one where none is due)':'every piece shows the same effect on both balls; Anchor and a growing Glass pin show none');
  if(errs.length)console.log('page errors:\n'+errs.join('\n'));
  process.exit(bad||errs.length?1:0);
})();
