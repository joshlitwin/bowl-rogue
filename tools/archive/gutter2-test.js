// 16 December, 20:40 (Josh): a gutter ball costs two frames, whatever the score: its own and the next, which is crossed out; the board advances once.
// ?gutter2=off keeps one frame. Checked against the page's own resolve() under jsdom.
// usage: node tools/gutter2-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
// throw a ball that knocks nothing: every pin standing, the ball in the gutter (or a hit: the first pin down)
const BALL=(gut)=>`(()=>{g.toastT=0;g.toast=null;for(const p of g.pins)p.down=false;${gut?'':'g.pins[0].down=true;'}g.sim={ball:{gutter:${gut}},done:true};g.mode='settle';resolve();if(g.step){g.step=null;g.pins=g.pins.filter(p=>!p.broke);}g.mode='aim';return {frame:g.frame,burnt:g.frames.map((f,i)=>f.burn?i:-1).filter(i=>i>=0),over:g.mode};})()`;
(async()=>{
  const e=open('?guide=off&gutter2=on');await wait(300);e('BOSS=null;run.cond=null;run.target=99999;g.frame=0;g.frames.forEach(f=>{f.balls=[];f.marks=[];delete f.burn;})');
  const a=e(BALL(true));
  ok('a gutter ball on frame 1: the next ball is frame 3, frame 2 crossed out',a.frame===2&&a.burnt.join()==='1',a);
  const b=e(BALL(false));
  ok('a ball that hits a pin costs one frame',b.frame===3&&b.burnt.join()==='1',b);
  ok('the crossed-out frame scores nothing and counts no ball',e(`g.frames[1].balls.length===0&&total()===g.frames.reduce((t,f)=>t+f.balls.reduce((a,v)=>a+v,0),0)`));
  ok('the win card counts the lost frame (round 5 picks)',e(`lostN()===1`));
  ok('the board shows the crossed-out frame',e(`(board(),document.querySelectorAll('#board .cell.burnt').length===1)`));
  // with two frames left, a gutter ends the game; with one left, it ends it as before
  e(`g.frame=ballsLeftMax()-2;g.mode='aim';`);const c=e(`(()=>{for(const p of g.pins)p.down=false;g.sim={ball:{gutter:true},done:true};g.mode='settle';resolve();return {mode:g.mode,left:g.left};})()`);
  ok('with two frames left, a gutter ends the game with no balls left over',c.mode==='over'&&c.left===0,c);
  // Gutter guard (16 December, 22:34): with it, a gutter costs one frame; the lost frame shows on the lane card and the board
  e(`g.frame=0;g.mode='aim';g.frames.forEach(f=>{f.balls=[];f.marks=[];delete f.burn;delete f.burnAt;});`);
  const gc=e(BALL(true));ok('a gutter shows two frame boxes, the second struck',e(`!!document.querySelector('#toast .gut2 i.x')`)&&e(`!!document.querySelector('#board .cell.burnt')`),gc);
  e(`run.gear.guard=true;g.frame=0;g.mode='aim';g.frames.forEach(f=>{f.balls=[];f.marks=[];delete f.burn;delete f.burnAt;});`);
  const gd=e(BALL(true));ok('Gutter guard: a gutter costs one frame',gd.frame===1&&!gd.burnt.length,gd);
  ok('Gutter guard says it kept the frame (round 5 picks)',e(`/Gutter guard: frame kept/.test((document.getElementById('toast')||{}).innerHTML||'')`),e(`(document.getElementById('toast')||{}).innerHTML||''`));
  ok('Gutter guard is in the cabinet\'s pool and has its picture',e(`!!GEAR.guard&&TRACK.some(t=>t[1]==='guard')&&/^data:image/.test(gearFine('guard'))`));
  e(`delete run.gear.guard`);
  const o=open('?guide=off&gutter2=off');await wait(300);o('BOSS=null;run.cond=null;run.target=99999;');
  const d=o(BALL(true));
  ok('?gutter2=off: a gutter costs one frame',d.frame===1&&!d.burnt.length,d);
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
