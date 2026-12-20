var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The boss pool (3 December, evening, Josh: "We need a larger roster for when we are doing 8 boss games (ideally pulling from a pool of like 15)"):
// the eight new bosses' rules, their cards, crests and pictures, and how a run draws from fifteen. Through the page's code under jsdom; real touch is not exercised.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');let n=0,fails=0;const errs=[];
const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e).slice(0,300)));
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/bowl-rogue/labs/advancing-ten-pin/'});const ev=s=>dom.window.eval(s);
setTimeout(()=>{
  ev(`var P=(c,k,v,t,pw)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:pw||[]});run.cond=null;run.conds={};run.gear={};
    var sc=(F,L,ctx)=>{F.forEach(p=>p.down=true);return scoreAdv(F,L,{},Object.assign({ball:3,max:10},ctx||{}));};
    var as=(L,F)=>advance(L,F||[],()=>.5,3,{gear:{}});var B=k=>{BOSS=k?BOSSES[k]:null;};`);
  const NEW=['fine','pick','early','ceil','steep','single','shuffle','side'];
  ok('fifteen bosses: the first seven and the eight new ones',ev("Object.keys(BOSSES).length")===15&&NEW.every(k=>ev(`!!BOSSES['${k}']`)));
  ok('every boss has a card rule and the plan it is hard on, a team, both crest drawings, a rim and an intro picture',ev("Object.keys(BOSSES).every(k=>BOSSUI[k]&&BOSSUI[k].rule&&BOSSUI[k].hard&&TEAM[k]&&CR_BIG[k]&&CR_BIG[k].length===16&&CR_BIG[k].every(r=>r.length===16)&&CR_SMALL[k]&&CR_SMALL[k].length===9&&CR_SMALL[k].every(r=>r.length===9)&&CR_RIM[k]&&BOSSPIC[k])"));
  ok('every crest draws (sign 9x9, crest 18x18)',ev("Object.keys(BOSSES).every(k=>/^data:image\\/png/.test(bossIcon(k))&&/^data:image\\/png/.test(bossCrest(k)))"));
  ok('every intro picture draws without throwing',ev("(()=>{const box=document.createElement('div');Object.defineProperty(box,'clientWidth',{value:300});Object.defineProperty(box,'clientHeight',{value:200});const cv=document.createElement('canvas');box.appendChild(cv);for(const k of Object.keys(BOSSES))for(const t of [0,.8,1.6,2.4,3.2])drawBossPic(cv,k,t);return true;})()"));
  // the rules
  ok('Gutter fine: a ball that knocks nothing down costs 20',ev("(B('fine'),(()=>{const r=sc([],[P(0,1,8)],{gutter:true});B();return r.score===-20&&r.notes.includes('Gutter fine −20');})())"));
  ok('Gutter fine: a ball that knocks pins down pays as usual',ev("(B('fine'),(()=>{const r=sc([P(0,1,8)],[P(1,1,2)]);B();return r.score===8;})())"));
  ok('Low ceiling: a strike with a level-2 Crown at the front is ×3, not ×4',ev("(()=>{const F=()=>{const c=P(0,4,4,'crown');c.item.lv=2;return [c,P(1,4,4)];};B();const a=sc(F(),[]).m;B('ceil');const b=sc(F(),[]);B();return a>3&&b.m===3&&b.notes.includes('Low ceiling: Mult 3');})()"));
  ok('Single count: an Echo adds nothing; the pins score their own values',ev("(()=>{const F=()=>[P(0,1,8,'echo'),P(1,1,8)],L=()=>[P(3,0,2)];B();const a=sc(F(),L()).score;B('single');const b=sc(F(),L());B();return a>16&&b.score===16&&b.notes.includes('Single count')&&!b.notes.some(x=>/^Echo/.test(x));})()"));
  ok('Single count: Rent on standing pins adds nothing',ev("(()=>{B('single');const r=sc([P(0,1,4)],[P(1,1,2,'rent')]);B();return r.score===4;})()"));
  ok('Steep toll: a break-through costs three times its value',ev("(()=>{B();const a=as([P(0,4,8)]).cost;B('steep');const b=as([P(0,4,8)]).cost;B();return a===8&&b===24;})()"));
  ok('Pickpocket: after growing, the dearest standing pin drops to 1 (16 grew to 32, then 1); the rest grow as usual',ev("(()=>{B('pick');const r=as([P(0,1,16),P(1,1,2),P(-1,0,4)]);B();const v=r.kept.map(p=>p.v).sort((a,b)=>a-b);return r.picked&&r.picked.v===32&&v.includes(1)&&v.includes(4)&&v.includes(8);})()"),ev("(B('pick'),as([P(0,1,16),P(1,1,2),P(-1,0,4)]).kept.map(p=>p.v))"));
  ok('Shuffle: the standing pins trade spots, each keeps its type and value',ev("(()=>{B('shuffle');const L=[P(-2,1,2,'echo'),P(0,1,4,'ringer'),P(2,1,8,'crown')];const r=as(L,[]);B();const spots=r.kept.map(p=>p.c+','+p.k).sort().join();return spots==='-2,2,0,2,2,2'&&r.kept.map(p=>p.item.t+p.v).sort().join()==='crown16,echo4,ringer8'&&r.shuffled;})()"),ev("(B('shuffle'),as([P(-2,1,2,'echo'),P(0,1,4,'ringer'),P(2,1,8,'crown')]).kept.map(p=>[p.item.t,p.c,p.k,p.v]))"));
  ok('Early close: seven balls a game (nine with Overtime)',ev("(()=>{B('early');const a=ballsLeftMax();run.gear.overtime=true;const b=ballsLeftMax();run.gear={};B();return a===7&&b===9&&ballsLeftMax()===10;})()"));
  ok('One side: the approach closes on one side, the same side on reopening, the other side in its next game',ev("(()=>{run.bosses=['side','quota','flat','cold'];run.game=2;startGame();const a=startRange(),s1=BOSS.side,sx=g.sx;startGame();const s2=BOSS.side;run.bosses=['quota','side','flat','cold'];run.game=5;startGame();const s3=BOSS.side;return (a[1]<=170||a[0]>=190)&&sx>=a[0]&&sx<=a[1]&&s1===s2&&s3===-s1;})()"));
  ok('One side leaves nothing behind for the next boss',ev("(()=>{run.bosses=['side','quota','flat','cold'];run.game=2;startGame();run.game=5;run.bosses=['side','quota','flat','cold'];startGame();const r=startRange();return !BOSS.side&&r[0]<100&&r[1]>260;})()"));
  // the draw
  ok('level 1 comes from the milder seven; a run never meets a boss twice (four, six and eight bosses)',ev("(()=>{for(const L of [4,6,8])for(let i=0;i<60;i++){TARGETS.length=L*3;const b=pickBosses();if(b.length!==L||!BOSSL1.includes(b[0])||new Set(b).size!==L)return false;}TARGETS.length=12;return true;})()"));
  ok('over many runs every one of the fifteen is drawn',ev("(()=>{const seen=new Set();for(let i=0;i<400;i++)pickBosses().forEach(k=>seen.add(k));return seen.size===15;})()"));
  ok('the walkthrough and tutorial still draw from the first seven (their fixed run starts with Pin quota)',ev("(()=>{const s=pickBosses.toString();return /BOSS7/.test(s)&&BOSS7.length===7&&BOSS7.every(k=>BOSSES[k]);})()"));
  ok('the log names the pool of fifteen and the new rules',ev("/drawn each run from fifteen/.test(logText())&&/Pickpocket \\(after each ball/.test(logText())"));
  ok('no page errors',!errs.length,errs.slice(0,3));
  console.log(`${n} checks, ${fails} failed`);process.exit(fails?1:0);},400);
