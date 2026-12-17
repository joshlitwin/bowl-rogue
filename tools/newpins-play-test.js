// 16 December, 21:58 (Josh: "Split also didn't seem to work. Can you re-audit that all of the pins work properly?").
// The batch-1 pins checked through the game's own ball: a real game (startGame), pins placed on the lane, some knocked down, then resolve() and the step
// played out, reading what the lane shows afterwards (values, the score, the notes). Not the rule functions on their own, as tools/grown-batch1-test.js does.
// usage: node tools/newpins-play-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
// lay out a board: [c,k,v,type,lv] per pin, the ones in `down` fall; returns a function body that plays the ball and reports
const PLAY=`window.__play=(layout,down,opt)=>{opt=opt||{};BOSS=null;run.cond=null;run.target=opt.target||99999;g.frame=opt.frame||1;
  run.rack=layout.map(([c,k,v,t,lv])=>({t:t||'plain',lv:lv||1,gain:0,pw:[]})).concat(Array.from({length:Math.max(0,10-layout.length)},()=>newItem('plain'))).slice(0,10);
  g.pins=layout.map(([c,k,v,t,lv],i)=>mkPin(c,k,v,run.rack[i]));
  for(const p of g.pins)p.down=false;for(const i of down)g.pins[i].down=true;const before=g.pins.map(p=>p.v);
  g.toastT=0;g.toast=null;g.sim={ball:{gutter:!!opt.gutter},done:true};g.mode='settle';const t0=total();resolve();const sc=total()-t0;
  if(g.step){stepAnim(3);}
  const after=layout.map((l,i)=>{const p=g.pins.find(q=>q.item===run.rack[i]&&!q.broke);return p?{v:p.v,c:p.c,k:p.k}:null;});
  return {sc,before,after,notes:(g.frames[g.frame-1]||g.frames.find(f=>f.nt)||{}).nt||[],ducks:g.pins.filter(p=>p.item&&p.item.duck).length};};`;
(async()=>{
  const e=open('?guide=off&newpins=1&tips=off');await wait(300);e(PLAY);
  const P=(l,d,o)=>JSON.parse(e(`JSON.stringify(__play(${JSON.stringify(l)},${JSON.stringify(d)},${JSON.stringify(o||{})}))`));
  // a plain control: an isolated pin worth 2 grows to 4 as it advances one row
  const ctl=P([[3,0,2],[-3,0,2],[0,3,1]],[2]);
  ok('control: a lone plain pin worth 2 doubles to 4',ctl.after[0].v===4,ctl);
  // Split L1: no pin next to it -> grows once more (2 -> 8)
  const sp=P([[3,0,2,'split'],[-3,0,2],[0,3,1]],[2]);
  ok('Split L1, alone: grows one extra time (2 → 8)',sp.after[0].v===8,sp);
  const sp2=P([[3,0,2,'split'],[2,1,2],[-3,0,2],[0,3,1]],[3]);
  ok('Split L1, a pin next to it: grows as usual (2 → 4)',sp2.after[0].v===4,sp2);
  const sp3=P([[3,0,2,'split',2],[2,1,2],[-3,0,2],[0,3,1]],[3]);
  ok('Split L2, one pin next to it: grows one extra time',sp3.after[0].v===8,sp3);
  // Arrow: pins in its column grow once more
  const ar=P([[0,0,2,'arrow'],[0,2,2],[2,2,2],[-3,0,1]],[3]);
  ok('Arrow: the pin in its column grows one extra time, the one beside it doesn\'t',ar.after[1].v===8&&ar.after[2].v===4,ar);
  // Collection plate: a neighbour that falls adds its value
  const pl=P([[0,0,4,'plate'],[2,0,8],[-3,2,1]],[1]);
  ok('Collection plate: a neighbour worth 8 falls, the plate grows and adds 8 (4 → 16)',pl.after[0].v===16,pl);
  // Spare change: fallen 2s and 4s score four times
  const spc=P([[-3,0,1,'spare'],[0,1,2],[1,1,4],[2,0,8]],[1,2,3]);
  ok('Spare change: 2 and 4 score four times, 8 once (24 + 8 = 32)',spc.sc===32,spc);
  // Wreath: the only pin left standing, fallen pins score twice
  const wr=P([[-3,0,1,'wreath'],[0,1,8],[1,1,4]],[1,2]);
  ok('Wreath: the only pin standing, 8 + 4 score twice (24)',wr.sc===24,wr);
  const wr2=P([[-3,0,1,'wreath'],[0,1,8],[1,1,4],[3,3,1]],[1,2]);
  ok('Wreath: with another pin standing, they score once (12)',wr2.sc===12,wr2);
  // Duckpin: little pins pop up when it falls
  const dk=P([[0,1,2,'duckpin'],[-2,1,2],[2,1,2],[-1,2,2],[1,2,2],[0,3,2]],[0]);
  ok('Duckpin L1: two little pins pop up',dk.ducks===2,dk);
  // Turkey: a strike adds its level to its starting worth
  const tk=e(`(()=>{BOSS=null;run.rack=[{t:'turkey',lv:1,gain:0,pw:[]}].concat(Array.from({length:9},()=>newItem('plain')));startGame();const a=startV(run.rack[0]);for(const p of g.pins)p.down=true;g.toastT=0;g.toast=null;g.sim={ball:{gutter:false},done:true};g.mode='settle';resolve();if(g.step)stepAnim(3);return [a,startV(run.rack[0]),run.rack[0].tk];})()`);
  ok('Turkey: a strike raises the worth it starts at (1 → 2)',tk[0]===1&&tk[1]===2,tk);
  // Holdover: stands at 24 when the game is won; the next game starts it at 24
  const ho=e(`(()=>{BOSS=null;run.rack=[{t:'holdover',lv:1,gain:0,pw:[]}].concat(Array.from({length:9},()=>newItem('plain')));startGame();const p=g.pins.find(q=>q.item===run.rack[0]);p.v=24;p.down=false;
    g.frames[0].balls.push(run.target);g.frame=1;g.mode='over';g.left=0;try{endGame();}catch(x){return 'endGame '+x;}const h=run.rack[0].hld;run.game++;startGame();const q=g.pins.find(o=>o.item===run.rack[0]);return [h,q&&q.v];})()`);
  ok('Holdover: standing at 24 when the game is won, the next game starts it at 24',Array.isArray(ho)&&ho[0]===24&&ho[1]===24,ho);
  // older pins whose rule needs a set-up the sweep (tools/pin-sweep.js) didn't make, checked the same way against a plain pin in their place
  const vs=(l,d,o,k)=>{const a=P(l,d,o),pl=P(l.map(x=>x[3]===k?[x[0],x[1],x[2]]:x),d,o);return [a,pl];};
  {const [a,pl]=vs([[0,0,16,'crown'],[2,0,2],[-2,0,2],[0,2,2]],[0,1,2,3],{},'crown');ok('Crown: on a strike, worth 16, it scores 3 times (+32 over a plain pin)',a.sc-pl.sc===32,[a.sc,pl.sc]);}
  {const [a,pl]=vs([[0,0,4,'king'],[2,2,8],[-2,2,8]],[0],{},'king');ok('Kingpin: the only pin down, the standing pins score too',a.sc>=pl.sc+16,[a.sc,pl.sc,a.notes]);}
  {const [a,pl]=vs([[0,0,2,'tall'],[1,1,32],[-3,3,1]],[2],{},'tall');ok('Tall: the pin next to it grows past 32',a.after[1].v>32&&pl.after[1].v===32,[a.after[1],pl.after[1]]);}
  {const c0=e('run.cash=0;run.tips=0');const lk=e('LK()');const a=P([[0,lk,2,'toll'],[-3,0,1]],[0]);ok('Fare: knocked down on the red-line row, +$1',e('run.cash')===1,[e('run.cash'),a.notes,e('run.tips')]);}
  {e('run.cash=10');const [a,pl]=vs([[0,0,2,'prize'],[3,1,32],[-3,3,1]],[2],{},'prize');ok('Prize fund: with $10 a pin can grow 16 past 32',a.after[1].v===48&&pl.after[1].v===32,[a.after[1],pl.after[1]]);e('run.cash=0');}
  {const [a,pl]=vs([[0,0,2,'doubles'],[-3,0,1,'spare'],[2,0,2],[3,1,4]],[0,2,3],{},'doubles');ok('Doubles: the best other rule that paid pays again',a.sc>pl.sc,[a.sc,pl.sc,a.notes]);}
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
