// Doubles, Piggy bank, Gutter and Edge, Burner (Josh, 19 December; docs/decisions/shop-and-economy.md).
// Checks labs/archive/grown-pins/ under jsdom:
//   Doubles repeats rare pins' bonuses too, each repeat up to 48 (72, 96 at levels), the best 1 (2, 3); its cards.
//   Piggy bank is rare at $8; while it stands, crossings cost nothing and feed it; Steep toll still charges; it costs when it crosses itself.
//   A standing Gutter or Edge pin makes a gutter ball cost one frame, not two (resolve), and the planner (tools/grown-planner.js) models the gutter's cost.
//   Burner's bigger boost (see BURNER below).
// Touch input is not covered. usage: node tools/pin-rules-dec19-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
const P=(c,k,v,t,lv)=>`mkPin(${c},${k},${v},{t:'${t||'plain'}',lv:${lv||1},pw:[]})`;
// one ball: Doubles (level lv, worth 1) falls with plain pins worth 4 (n of them, next to it); Spare change (rare) stands at the back
const DBL=(lv,n,extra)=>`(()=>{const D=${P(0,3,1,'doubles',lv)};D.down=true;const F=[D];for(let i=0;i<${n};i++){const q=mkPin(-3+(i%4)*2,4-(i>>2),4,{t:'plain',lv:1,pw:[]});q.down=true;F.push(q);}
  ${extra||''}const L=[${P(3,0,1,'spare')}].concat(typeof X!=='undefined'?X:[]);const r=scoreAdv(F,L,{},{ball:3,max:10});return{notes:r.notes,score:r.score};})()`;
(async()=>{
  const e=open('?guide=off&gutter2=on');await wait(300);e('BOSS=null;run.cond=null');const J=s=>JSON.parse(e('JSON.stringify('+s+')'));
  // ---- Doubles ----
  ok('Doubles L1 card',e("pinText('doubles',1)")==='Knock it down and it repeats the best bonus another pin gave you that ball, up to 48.',e("pinText('doubles',1)"));
  ok('Doubles L2 card',e("pinText('doubles',2)")==='Knock it down and it repeats the best 2 bonuses other pins gave you that ball, up to 72 each.',e("pinText('doubles',2)"));
  ok('Doubles L3 card',e("pinText('doubles',3)")==='Knock it down and it repeats the best 3 bonuses other pins gave you that ball, up to 96 each.',e("pinText('doubles',3)"));
  ok('Spare change is rare (so this checks rares are repeated)',e("PINS.spare.tier")==='r');
  {const a=J(DBL(1,2));ok('a rare\'s bonus is repeated: Spare change +24, Doubles: Spare change +24 (score 1+8+24+24)',a.notes.includes('Spare change +24')&&a.notes.includes('Doubles: Spare change +24')&&a.score===57,a);}
  {const a=J(DBL(1,7)),b=J(DBL(2,7)),c=J(DBL(3,7));
    ok('L1: a repeat stops at 48 (Spare change +84 repeats as +48)',a.notes.includes('Spare change +84')&&a.notes.includes('Doubles: Spare change +48'),a.notes);
    ok('L2: stops at 72',b.notes.includes('Doubles: Spare change +72'),b.notes);
    ok('L3: stops at 96 (+84 repeats whole)',c.notes.includes('Doubles: Spare change +84'),c.notes);}
  {const s=`const F=[${P(0,3,1,'doubles',2)},${P(1,3,8,'echo')},${P(2,3,4)},${P(-1,3,4)}];F.forEach(p=>p.down=true);`;
    const two=J(`(()=>{${s}const r=scoreAdv(F,[${P(3,0,1,'spare')}],{},{ball:3,max:10});return r.notes;})()`),dn=two.filter(n=>/^Doubles: /.test(n));
    ok('L2 repeats the best two bonuses (Spare change and Echo), each once',dn.length===2&&dn.some(n=>/Spare change/.test(n))&&dn.some(n=>/Echo/.test(n)),two);
    const one=J(`(()=>{${s.replace("'doubles',lv:2","'doubles',lv:1")}const r=scoreAdv(F,[${P(3,0,1,'spare')}],{},{ball:3,max:10});return r.notes;})()`).filter(n=>/^Doubles: /.test(n));
    ok('L1 repeats one, the larger',one.length===1,one);}
  ok('Doubles standing (not knocked down) repeats nothing',!J(`(()=>{const F=[${P(1,4,4)},${P(-1,4,4)}];F.forEach(p=>p.down=true);return scoreAdv(F,[${P(0,3,1,'doubles')},${P(3,0,1,'spare')}],{},{ball:3,max:10}).notes;})()`).some(n=>/^Doubles/.test(n)));
  ok('Foul line, Share and Wreath (rares) are on the list it repeats',e("DBLN['Foul line']==='foul'&&DBLN.Share==='messenger'&&DBLN.Wreath==='wreath'"));
  // ---- Piggy bank ----
  ok('Piggy bank is rare, $8',e("PINS.dwood.tier+PINS.dwood.cost")==='r8',e("PINS.dwood.tier+PINS.dwood.cost"));
  ok('Piggy bank card',e("pinText('dwood',1)")==='While it stands, pins that cross the red line cost nothing and add their value to this one, up to 128.',e("pinText('dwood',1)"));
  ok('the counter names it Rare',/Rare/.test(e("tierTag('dwood')")),e("tierTag('dwood')"));
  const CROSS=(withPig,boss)=>`(()=>{BOSS=${boss||'null'};const d=${P(0,0,2,'dwood')},x=mkPin(2,LK(),16,{t:'plain',lv:1,pw:[]}),h=${P(-3,0,1)};h.down=true;
    const st=advance(${withPig?'[d,x]':'[x]'},[h],()=>.5,3,{gear:{},misses:0,strike:false});BOSS=null;const q=st.kept.find(p=>p.item===d.item);return{cost:st.cost,costs:st.costs,fed:st.fed,pig:q&&q.v};})()`;
  {const a=J(CROSS(true)),b=J(CROSS(false)),c=J(CROSS(true,'{steep:2}'));
    ok('while it stands, a 16 crossing costs nothing and feeds it 16 (2 grows to 4, then 20)',a.cost===0&&a.fed===16&&a.pig===20,a);
    ok('without it, the same crossing costs 16',b.cost===16,b);
    ok('Steep toll still charges under Piggy bank',c.cost>0,c);}
  ok('Piggy bank crossing the line itself costs its value',J(`(()=>{const d=mkPin(2,LK(),16,{t:'dwood',lv:1,pw:[]}),h=${P(-3,0,1)};h.down=true;const st=advance([d],[h],()=>.5,3,{gear:{},misses:0,strike:false});return st.cost;})()`)===16);
  ok('Parachute still frees crossings as before',J(`(()=>{const d=${P(0,0,2,'breakaway')},x=mkPin(2,LK(),16,{t:'plain',lv:1,pw:[]}),h=${P(-3,0,1)};h.down=true;return advance([d,x],[h],()=>.5,3,{gear:{},misses:0,strike:false}).cost;})()`)===0);
  // ---- Gutter and Edge: one frame ----
  ok('Gutter pin card',e("pinText('gutter',1)")==='A gutter ball costs one frame, not two. On your first two each game, it falls anyway, and the standing pins next to it score their value.',e("pinText('gutter',1)"));
  ok('Edge pin card',e("pinText('edge',1)")==='A gutter ball costs one frame, not two, and it falls and scores its own value.',e("pinText('edge',1)"));
  const BALL=(t)=>`(()=>{run.target=99999;g.frame=0;g.mode='aim';g.frames.forEach(f=>{f.balls=[];f.marks=[];delete f.burn;delete f.burnAt;});delete run.gear.guard;
    for(const p of g.pins){p.down=false;p.item={t:'plain',lv:1,pw:[]};}${t?`g.pins[0].item={t:'${t}',lv:1,pw:[]};`:''}g.toastT=0;g.toast=null;
    g.sim={ball:{gutter:true},done:true};g.mode='settle';resolve();const nt=(g.frames[0].nt||[]).slice();if(g.step){g.step=null;g.pins=g.pins.filter(p=>!p.broke);}g.mode='aim';
    return {frame:g.frame,burnt:g.frames.map((f,i)=>f.burn?i:-1).filter(i=>i>=0),nt};})()`;
  {const a=J(BALL(null)),b=J(BALL('gutter')),c=J(BALL('edge'));
    ok('no Gutter or Edge pin: a gutter ball costs two frames',a.frame===2&&a.burnt.join()==='1',a);
    ok('a standing Gutter pin: one frame, and the card says so',b.frame===1&&!b.burnt.length&&b.nt.includes('Gutter pin: frame kept'),b);
    ok('a standing Edge pin: one frame, and the card says so',c.frame===1&&!c.burnt.length&&c.nt.includes('Edge: frame kept'),c);}
  // the planner models it: a gutter line is worth one ball fewer, unless a Gutter or Edge pin stands
  e(require('../grown-planner.js')(4));
  const PL=t=>J(`(()=>{run.target=99999;g.frame=0;for(const p of g.pins){p.down=false;p.item={t:'plain',lv:1,pw:[]};}${t?`g.pins[0].item={t:'${t}',lv:1,pw:[]};`:''}const o=outcome(cpPins(g.pins),true);return{burn:!!o.burn,last:!!o.last};})()`);
  ok('planner: a gutter ball burns the next frame',PL(null).burn===true,PL(null));
  ok('planner: not with a Gutter or Edge pin standing',PL('gutter').burn===false&&PL('edge').burn===false);
  ok('planner: with two frames left, a gutter ends the game',J(`(()=>{g.frame=ballsLeftMax()-2;for(const p of g.pins){p.down=false;p.item={t:'plain',lv:1,pw:[]};}const o=outcome(cpPins(g.pins),true);g.frame=0;return o.last;})()`)===true);
  // ---- Burner ----
  BURNER(e,J,ok);
  console.log(fails?fails+' failed':'all ok');process.exit(fails?1:0);
})();
// Burner (Josh, 19 December: "keep burner but better benefit"): still once a game, then gone till the next; the standing pins near it now grow two extra times
// (bot, mid rack, 32 seeds: +31 over plain; one extra time was −31; a wider reach or every pin, +10)
function BURNER(e,J,ok){
  ok('Burner card',e("pinText('burner',1)")==='The first time you knock it down each game, the standing pins near it grow two extra times. Then it’s gone till the next game.',e("pinText('burner',1)"));
  ok('Burner L3 card',/^The first time you knock it down each game, every standing pin grows two extra times\./.test(e("pinText('burner',3)")),e("pinText('burner',3)"));
  const B=(spent)=>J(`(()=>{const b=${P(0,2,1,'burner')},s=${P(1,2,2)},far=${P(-3,0,2)};b.down=true;
    const st=advance([s,far],[b],()=>.5,3,Object.assign(ruleCtx(false),{gear:{},misses:0,burnt0:${spent?'new Set([b.item])':'new Set()'}}));
    return{near:st.kept.find(p=>p.item===s.item).v,far:st.kept.find(p=>p.item===far.item).v};})()`);
  const a=B(false),b=B(true);
  ok('its first fall: a 2 next to it grows three times this frame (16); one far away grows once (4)',a.near===16&&a.far===4,a);
  ok('a Burner already used this game: no boost (4)',b.near===4,b);
  ok('it is still out for the game after its fall',e("OUTK.includes('burner')"));}
