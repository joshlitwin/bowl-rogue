// 16 December, 20:46 (Josh: the Mop bucket "doesn't work as a boss", "a ball that went right through it"; add the wet floor sign).
// Since 16 December 18:23 the Holdover line in startGame sat between the bucket's if and its else, so every game deleted the bucket. Checks under jsdom:
// the boss game has the bucket and the sign; the sign stays put as the bucket advances; a ball rolling free into either stops; ?wetsign=off keeps the bucket alone.
// usage: node tools/mop-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
(async()=>{
  const e=open('?guide=off&wetsign=on');await wait(300);
  const a=e(`(()=>{run.bosses[0]='tentacle';run.game=2;startGame();return {name:BOSS.name,n:(BOSS.posts||[]).length,sign:(BOSS.posts||[]).some(o=>o.sign)};})()`);
  ok('the Mop bucket game has the bucket and the wet floor sign',a.name==='Mop bucket'&&a.n===2&&a.sign,a);
  ok('no pin starts on the bucket or the sign',e(`g.pins.every(p=>BOSS.posts.every(o=>Math.hypot(p.x-o.x,p.y-o.y)>=40))`));
  const b=e(`(()=>{const s0=JSON.stringify(BOSS.sign),k0=BOSS.tent.k;advance(g.pins.filter(p=>!p.down),[],()=>.5,1,ruleCtx(false));return {moved:BOSS.tent.k!==k0,signSame:JSON.stringify(BOSS.posts.find(o=>o.sign))===s0,n:BOSS.posts.length};})()`);
  ok('the bucket advances, the sign stays where it stands',b.moved&&b.signSame&&b.n===2,b);
  const c=e(`(()=>{const out=[];for(const o of BOSS.posts){const s={t:0,ball:{x:o.x,y:o.y+o.r+RB+4,vx:0,vy:-300,speed:300,free:true,spin:0,d:0},pins:[],path:{pts:[],len:[0]}};for(let i=0;i<40&&!s.ball.out;i++)stepSim(s,1/240);out.push(!!s.ball.stuck);}return out;})()`);
  ok('a ball rolling free into the bucket or the sign stops there',c.every(Boolean),c);
  const o=open('?guide=off&wetsign=off');await wait(300);
  ok('?wetsign=off: the bucket alone',o(`(()=>{run.bosses[0]='tentacle';run.game=2;startGame();return BOSS.posts.length===1&&!BOSS.posts[0].sign;})()`));
  ok('the boss card names the sign only when it stands',/wet floor sign/.test(e('BOSSUI.tentacle.rule'))&&!/wet floor sign/.test(o('BOSSUI.tentacle.rule')));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
