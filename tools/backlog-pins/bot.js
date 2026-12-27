// The backlog pieces in the bot: whole games of ten frames, the same seeds with and without one pin (tools/tournament/engine.js on the page from page.py).
//   pins      each pin beside pins people already buy, on three racks (level 1, 2 and 3 of the pin)
//   lastcall  games that stop at a target the rack makes about half the time: how many are won
//   overkill  how far past the target the winning ball lands, which is what Overkill pays on
// The bot never aims a miss (PLAN.gut=false, see tools/backlog-tests/bot.js). It doesn't plan for Last call.
// usage: python3 tools/backlog-pins/page.py /tmp/bp/page/index.html; PAGE=/tmp/bp/page/index.html node tools/backlog-pins/bot.js part of seeds pins|lastcall|overkill > rows; node tools/backlog-tests/table.js rows...
const [part,of,N,set]=[+process.argv[2],+process.argv[3],+(process.argv[4]||16),process.argv[5]];if(!process.env.PAGE)throw new Error('PAGE= the page from page.py');
const L2=[[4,'quick',1],[7,'lantern',1]],mixed=[[4,'quick',2],[7,'lantern',1],[0,'target',1],[3,'sleeper',1]],late=[[4,'quick',3],[7,'lantern',2],[0,'target',2],[3,'sleeper',2],[8,'anchor',2]];
const B={level2:[4,L2,1,1],level4:[10,mixed,2,4],level6:[16,late,3,8]},J=[];   // game, rack, the pin's level, quick wins so far (Early bird: about half the games)
if(set==='pins')for(const b in B){const [gi,p,lv,eb]=B[b],A=(n,k,js,more)=>J.push({b,n,gi,p,add:k,lv,more,js:js||'',full:true});A('(none)',null);
  for(const k of ['picket','baker','captain','leadoff'])A(k,k);A('leadoff, twice as much',"leadoff",'NB.lead=[0,24,40,56]');
  A('early bird, up to 16','early','',{eb});A('early bird, up to 8','early','NB.earlyTop=[0,8,8,8]',{eb});A('banner, up to 16','banner');A('banner, up to 8','banner','NB.bannerTop=[0,8,8,8]');
  for(const k of ['head','arrow','red','house','spare'])A('ref '+k,k);}
if(set==='lastcall')for(const [b,tt] of [['level2',240],['level4',345],['level6',435]]){const [gi,p,lv]=B[b];for(const [n,k,js] of [['(none)',null,''],['lastcall once','lastcall','NB.last=[0,1,1,1];NB.lastDown=0;'],['lastcall twice','lastcall','NB.last=[0,2,2,2];NB.lastDown=0;'],['lastcall three times','lastcall','NB.last=[0,3,3,3];NB.lastDown=0;'],['lastcall three times, up or down','lastcall','NB.last=[0,3,3,3];NB.lastDown=1;'],['ref head','head','']])J.push({b,n,gi,p,add:k,lv,full:false,js:js+'TT='+tt});}
if(set==='overkill')for(const [gi,p] of [[0,[]],[2,[[4,'quick',1]]],[4,L2],[7,mixed],[9,late]])J.push({b:'game '+(gi+1),n:'(none)',gi,p,full:false,js:''});
require('../tournament/engine')({fast:true,nl:8}).then(({play,errs,ev})=>{
  ev(`PLAN.gut=false;var TT=0,NB0=JSON.stringify(NB),_sg=startGame;startGame=function(){_sg.apply(this,arguments);if(TT)run.target=TT;};
  var COST=0,GUTS=0,HOLD=[],_og=oneGame;oneGame=function(){const r=_og.apply(this,arguments);COST=r.bl.reduce((a,b)=>a+b.cost,0);GUTS=r.bl.filter(b=>!b.n).length;HOLD=r.bl.flatMap(b=>b.fv);return r;};`);
  const SPOT=[5,6,9,1];
  J.forEach((j,i)=>{if(i%of!==part)return;ev('TT=0;Object.assign(NB,JSON.parse(NB0));'+j.js);const R={i,set,b:j.b,n:j.n,gi:j.gi+1,full:j.full,pts:[],won:0,frames:[],best:0,x:0,cost:[],guts:[],hold:[],over:[]};
    for(let s=0;s<N;s++){const P=j.add?j.p.concat([[SPOT[s%4],j.add,j.lv,null,null,j.more]]):j.p,r=play({pins:P,gear:[]},1000+s*7919,j.gi,{full:j.full});
      R.pts.push(r.t);R.won+=r.won?1:0;R.frames.push(r.balls);R.best=Math.max(R.best,r.best);R.x+=r.x;R.target=r.target;if(r.won)R.over.push(r.t-r.target);
      const q=JSON.parse(ev('JSON.stringify([COST,GUTS,HOLD.length?HOLD.reduce((a,x)=>a+x,0)/HOLD.length:0])'));R.cost.push(q[0]);R.guts.push(q[1]);R.hold.push(q[2]);}
    if(j.full)R.target=JSON.parse(ev(`JSON.stringify(tgtOf(${j.gi}))`));console.log(JSON.stringify(R));});
  if(errs.length)console.error(errs[0]);process.exit(0);});
