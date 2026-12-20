var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The rares and their starters (10 December, Josh's picks; docs/design/rares/pitches.md, model in docs/design/rares/model.md):
// each rule checked against the text the player reads, through the page's own scoreAdv, advance, resolve and famAfter; then save and load of the new state.
// usage: node tools/rares-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||'')});return {ev:s=>dom.window.eval(s),win:dom.window};}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let n=0,bad=0;
function ok(name,exp,got){n++;const pass=JSON.stringify(exp)===JSON.stringify(got);if(!pass)bad++;console.log((pass?'ok   ':'FAIL ')+name+(pass?'':`   expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`));}
(async()=>{
  const {ev}=open('');await wait(300);const J=s=>JSON.parse(ev('JSON.stringify('+s+')'));
  ev(`var P=(c,k,v,t,pw,ex,lv)=>mkPin(c,k,v,{t:t||'plain',lv:lv||1,pw:pw||[]},false,ex);
    var clean=()=>{BOSS=null;run.cond=null;run.conds={};run.gear={};g.pocket=0;g.open=0;g.bank=0;g.chan=0;g.respotUsed=0;g.burnt=null;g.pen=null;g.misses=0;};clean();
    var sc=(F,L,ctx)=>{F.forEach(p=>p.down=true);const r=scoreAdv(F,L,{},Object.assign({ball:3,max:10},ctx||{}));return{pts:r.pts,m:r.m,score:r.score,strike:r.strike,pocket:!!r.pocket,notes:r.notes};};
    var adv=(L,F,ctx)=>{F.forEach(p=>p.down=true);return advance(L,F,()=>.5,3,Object.assign({gear:{}},ctx||{}));};`);
  console.log('# definitions');
  ok('13 rares and 4 commons are defined, each with a tier, a price and a rule at every level',true,J(`(()=>{const pins=['breakaway','prize','forfeit','doubles','channel','dwood','respot','legacy','messenger','foul','openf','rake','bench','rookie','edge'];
    return pins.every(k=>PINS[k]&&PINS[k].fam&&PINS[k].cost>0&&['c','r'].includes(PINS[k].tier)&&[1,2,3].every(l=>typeof pinText(k,l)==='string'&&pinText(k,l).length>20))&&POWERS.pocket.tier==='r'&&POWERS.kick.tier==='c'&&POWERS.pocket.cost===8;})()`));
  ok('the rares are rare, the starters common',{r:12,c:3},J(`(()=>{const o={r:0,c:0};for(const k of ['breakaway','prize','forfeit','doubles','channel','dwood','respot','legacy','messenger','foul','openf','rake','bench','rookie','edge'])o[PINS[k].tier]++;return o;})()`));
  ok('every new pin is drawn in its own material',true,J(`['breakaway','prize','forfeit','doubles','channel','dwood','respot','legacy','messenger','foul','openf','rake','bench','rookie','edge'].every(k=>POWN[k]&&PMAT[POWN[k]]&&PAL[k])`));
  ok('no two pins share a material',true,J(`new Set(Object.values(POWN)).size===Object.values(POWN).length`));
  ok('Pocket and Kickback are on the track (progress-test checks the rest)',true,J(`['kick','pocket'].every(k=>TRACK.some(t=>t[0]==='pow'&&t[1]===k))`));
  ok('no pin rule says "step"',true,J(`Object.keys(PINS).every(k=>!/\\bstep/i.test(PINS[k].text(1)))`));

  console.log('\n# Pocket');
  ok('a lone hit on a Pocket pin is a strike: ×2, no first-frame bonus on ball 1',{strike:true,pocket:true,m:2},J(`(()=>{clean();const p=P(0,1,8,'plain',['pocket']);const r=sc([p],[P(3,0,2),P(-3,0,2)],{ball:1});return{strike:r.strike,pocket:r.pocket,m:r.m};})()`));
  ok('two pins down with it: not a strike',false,J(`(()=>{clean();const p=P(0,1,8,'plain',['pocket']);return sc([p,P(1,1,1)],[P(3,0,2)]).strike;})()`));
  ok('three a game: the fourth lone hit is not a strike',false,J(`(()=>{clean();g.pocket=3;const p=P(0,1,8,'plain',['pocket']);return sc([p],[P(3,0,2)]).strike;})()`));
  ok('with a Kingpin: the standing pins pay and the strike doubles it all',(8+12)*2,J(`(()=>{clean();const p=P(0,1,8,'king',['pocket']);return sc([p],[P(3,0,4),P(-3,0,8)]).score;})()`));
  ok('a Pocket strike does not set off Home rack, Rebound or Seed in the advance (the pins left standing stay)',{kept:2,home:false},J(`(()=>{clean();const p=P(0,1,8,'plain',['pocket']),a=P(3,0,2),b=P(-3,0,2);const st=adv([a,b],[p],{gear:{home:1,rebound:1},seed:true,strike:false});return{kept:st.kept.length,home:st.homeUsed};})()`));
  ok('resolve counts its uses and Lane bell adds to it',[1,3],J(`(()=>{clean();run.gear={bell:1};const p=P(0,1,8,'plain',['pocket']);g.pins=[p,P(3,0,2),P(-3,0,2)];p.down=true;g.sim={ball:{gutter:false}};g.frame=2;g.frames[2]=g.frames[2]||{balls:[],marks:[]};const r=scoreAdv([p],g.pins.slice(1),run.gear,{ball:3,max:10});resolve();const u=g.pocket;clean();return[u,r.m];})()`));

  console.log('\n# Breakaway');
  ok('standing, crossings cost nothing and bank +1 Mult each',{cost:0,bank:2},J(`(()=>{clean();const b=P(0,0,1,'breakaway'),x=P(-1,LK(),16),y=P(1,LK(),8);const st=adv([b,x,y],[P(3,1,1)]);return{cost:st.cost,bank:st.bank};})()`));
  ok('up to +4',4,J(`(()=>{clean();const b=P(0,0,1,'breakaway');const L=[-3,-2,-1,1,2,3].map(c=>P(c,LK(),4));return adv([b].concat(L),[]).bank;})()`));
  ok('knocked down this ball: crossings cost as usual',16,J(`(()=>{clean();const b=P(0,0,1,'breakaway'),x=P(-1,LK(),16);return adv([x],[b]).cost;})()`));
  ok('the bank adds to the next ball, whatever it scores',{m:3,note:true},J(`(()=>{clean();g.bank=2;const r=sc([P(0,1,4)],[P(3,0,1)]);g.bank=0;return{m:r.m,note:r.notes.includes('Breakaway +2 Mult')};})()`));
  ok('Steep toll still charges',32,J(`(()=>{clean();BOSS={steep:2};const b=P(0,0,1,'breakaway'),x=P(-1,LK(),16);const c=adv([b,x],[]).cost;BOSS=null;return c;})()`));

  console.log('\n# Prize fund');
  ok('+1 Mult for every $5 held: $17 is +3',4,J(`(()=>{clean();run.cash=17;return sc([P(0,1,1,'prize')],[P(3,0,1)]).m;})()`));
  ok('up to +5 (+6 at level 2)',[6,7],J(`(()=>{clean();run.cash=99;const a=sc([P(0,1,1,'prize')],[P(3,0,1)]).m,b=sc([P(0,1,1,'prize',[],null,2)],[P(3,0,1)]).m;run.cash=0;return[a,b];})()`));

  console.log('\n# Forfeit');
  ok('falls: out for the game (not back), then +1 Mult a pin out',{back:false,m:3},J(`(()=>{clean();g.burnt=new Set();const f=P(0,1,1,'forfeit'),s=P(3,0,1);const r=scoreAdv([f],[s],{},{ball:3,max:10});famAfter([f],r);f.down=true;const st=adv([s],[f]);const burn=P(1,1,1,'burner');g.burnt.add(burn.item);const m=sc([P(-1,1,1)],[s]).m;return{back:st.fresh.some(p=>p.item===f.item),m};})()`));
  ok('up to +4',5,J(`(()=>{clean();g.burnt=new Set([{t:'forfeit',lv:1},{t:'burner'},{t:'burner'},{t:'burner'},{t:'burner'},{t:'rake'}]);return sc([P(0,1,1)],[P(3,0,1)]).m;})()`));

  console.log('\n# Doubles');
  ok('the best other pin rule pays again: Echo +12 counts twice',{pts:1+4+8+12+12},J(`(()=>{clean();const d=P(-3,0,1,'doubles'),e=P(0,2,1,'echo'),a=P(-1,2,4),b=P(1,2,8);const r=sc([d,e,a,b],[P(3,0,1)]);return{pts:r.pts-1};})()`));
  ok('a Mult rule: Huddle +1 twice',3,J(`(()=>{clean();const h=P(0,2,1,'huddle'),F=[h,P(-1,2,1),P(1,2,1),P(0,1,1),P(-2,0,1,'doubles')];return sc(F,[P(3,0,1)]).m;})()`));
  ok('not a rare pin: Pennant does not pay again',2+0,J(`(()=>{clean();run.game=3;g.pen=null;const r=sc([P(0,1,1,'pennant'),P(-2,0,1,'doubles')],[P(3,0,1)]);run.game=0;return r.m;})()`));
  ok('Single count shuts it off',1,J(`(()=>{clean();BOSS={single:1};const h=P(0,2,1,'huddle'),F=[h,P(-1,2,1),P(1,2,1),P(0,1,1),P(-2,0,1,'doubles')];const m=sc(F,[P(3,0,1)]).m;BOSS=null;return m-1;})()`));

  console.log('\n# Channel');
  ok('standing, a gutter ball saves +1 Mult; the next hit spends it',[1,2,0],J(`(()=>{clean();const c=P(0,0,1,'channel'),s=P(3,0,1);g.pins=[c,s];g.sim={ball:{gutter:true}};g.frame=1;g.frames[1]=g.frames[1]||{balls:[],marks:[]};resolve();const a=g.chan;const m=sc([P(1,1,1)],[c]).m;g.pins=[c,P(1,1,1)];g.pins[1].down=true;g.sim={ball:{gutter:false}};g.frame=2;g.frames[2]=g.frames[2]||{balls:[],marks:[]};resolve();return[a,m,g.chan];})()`));
  ok('up to +3 (10 December tune; was +2 a gutter up to +6)',3,J(`(()=>{clean();g.chan=3;const c=P(0,0,1,'channel');g.pins=[c];g.sim={ball:{gutter:true}};g.frame=1;resolve();return g.chan;})()`));

  console.log('\n# Deadwood');
  ok('standing, it takes the value of each pin that crosses',4*2+16+8,J(`(()=>{clean();const d=P(0,0,4,'dwood'),x=P(-1,LK(),16),y=P(1,LK(),8);const st=adv([d,x,y],[P(3,1,1)]);return st.kept.find(p=>p.item===d.item).v;})()`));
  ok('up to 128, and a fed pin keeps its value as it advances',[128,100],J(`(()=>{clean();const d=P(0,0,100,'dwood'),x=P(-1,LK(),64);const a=adv([d,x],[P(3,1,1)]).kept.find(p=>p.item===d.item).v;const d2=P(0,0,100,'dwood');const b=adv([d2],[P(3,1,1)]).kept.find(p=>p.item===d2.item).v;return[a,b];})()`));
  ok('crossings still cost',16,J(`(()=>{clean();const d=P(0,0,4,'dwood'),x=P(-1,LK(),16);return adv([d,x],[P(3,1,1)]).cost;})()`));

  console.log('\n# Re-spot');
  ok('after a strike it falls in, pins come back where they stood, worth what they fell at; once a game',{same:true,used:true},J(`(()=>{clean();const F=[P(0,1,1,'respot'),P(-1,2,16),P(1,3,8),P(2,0,4)];const st=adv([],F,{strike:true});const same=F.every(p=>st.fresh.some(q=>q.item===p.item&&q.c===p.c&&q.k===p.k&&q.v===p.v));return{same,used:st.respot};})()`));
  ok('the second strike that game: the usual return',false,J(`(()=>{clean();const F=[P(0,1,1,'respot'),P(-1,2,16)];return adv([],F,{strike:true,respotUsed:1}).respot;})()`));
  ok('beats Home rack and Rebound',{home:false,v16:true},J(`(()=>{clean();const F=[P(0,1,1,'respot'),P(-1,2,16)];const st=adv([],F,{strike:true,gear:{home:1,rebound:1}});return{home:st.homeUsed,v16:st.fresh.some(p=>p.v===16)};})()`));

  console.log('\n# Legacy');
  ok('when it falls, pins that fall next to it come back worth 1 more for the run, up to 4',[2,4,1],J(`(()=>{clean();const L=P(0,1,1,'legacy'),a=P(1,1,1),far=P(-3,3,1);g.pins=[L,a,far];L.down=true;a.down=true;far.down=true;famAfter([L,a,far],{notes:[]});const one=startV(a.item);for(let i=0;i<5;i++)famAfter([L,a],{notes:[]});return[one,startV(a.item),startV(far.item)];})()`));
  ok('standing, it gives nothing',1,J(`(()=>{clean();const L=P(0,1,1,'legacy'),a=P(1,1,1);g.pins=[L,a];a.down=true;famAfter([a],{notes:[]});return startV(a.item);})()`));
  ok('a Head start pin keeps the higher',8,J(`(()=>{const it={t:'plain',lv:1,pw:['head','head'],base:3};return startV(it);})()`));

  console.log('\n# Messenger');
  ok('pins it knocks down score its value if more; up to 3 a ball',(32-1)*3,J(`(()=>{clean();const m=P(0,1,32,'messenger');const v=[1,1,1,1].map((x,i)=>{const p=P(i-2,2,1);p.byP=m;return p;});const r=sc([m].concat(v),[P(3,0,1)]);return r.pts-32-4;})()`));
  ok('the physics records who knocked whom',true,J(`(()=>{const a=P(0,2,1),c=P(0,1,1);a.down=true;a.vx=0;a.vy=-300;a.x=c.x;a.y=c.y+8;const s={t:0,pins:[a,c],ball:{out:true,gutter:false,spin:0},ev:[]};for(let i=0;i<10;i++)stepSim(s,1/120);return c.down&&c.byP===a;})()`));

  console.log('\n# Foul line');
  ok('standing, red-line pins knocked down score three times',{pts:16*3+2},J(`(()=>{clean();const f=P(3,0,1,'foul'),a=P(0,LK(),16),b=P(1,1,2);return{pts:sc([a,b],[f]).pts};})()`));
  ok('and a crossing costs three times',48,J(`(()=>{clean();const f=P(3,0,1,'foul'),a=P(0,LK(),16);return adv([f,a],[P(1,1,1)]).cost;})()`));

  console.log('\n# Open frame');
  ok('+1 Mult a ball this game that was not a strike, up to +5',[4,6],J(`(()=>{clean();g.open=3;const a=sc([P(0,1,1,'openf')],[P(3,0,1)]).m;g.open=9;const b=sc([P(0,1,1,'openf')],[P(3,0,1)]).m;g.open=0;return[a,b];})()`));
  ok('resolve counts open balls and a strike sets it back to 0',[1,0],J(`(()=>{clean();const s=P(3,0,1);g.pins=[P(0,1,1),s];g.pins[0].down=true;g.sim={ball:{gutter:false}};g.frame=1;g.frames[1]=g.frames[1]||{balls:[],marks:[]};resolve();const a=g.open;g.pins=[P(0,1,1)];g.pins[0].down=true;g.sim={ball:{gutter:false}};g.frame=2;g.frames[2]=g.frames[2]||{balls:[],marks:[]};resolve();return[a,g.open];})()`));

  console.log('\n# Rake');
  ok('falls: every standing pin goes to the back row keeping its value; Rake out for the game',{rows:[0,0],v:[16,8],back:false},J(`(()=>{clean();const r=P(0,1,1,'rake'),a=P(-1,3,16),b=P(2,2,8);const st=adv([a,b],[r]);return{rows:[a,b].map(q=>st.kept.find(p=>p.item===q.item).k),v:[a,b].map(q=>st.kept.find(p=>p.item===q.item).v),back:st.fresh.some(p=>p.item===r.item)};})()`));
  ok('two in one column: the second goes one row further up',[0,1],J(`(()=>{clean();const r=P(0,1,1,'rake'),a=P(-1,3,16),b=P(-1,2,8);const st=adv([a,b],[r]);return[b,a].map(q=>st.kept.find(p=>p.item===q.item).k);})()`));

  console.log('\n# Bench, Rookie, Edge, Kickback');
  ok('Bench: holds its row for the first three balls, then advances',[1,1,1,2],J(`(()=>{clean();const out=[];for(const b of [1,2,3,4]){const p=P(0,1,1,'bench');out.push(advance([p],[],()=>.5,b,{gear:{}}).kept[0].k);}return out;})()`));
  ok('Rookie: comes back worth 1 more each fall this game, up to 6; a new game starts it at 1',[2,6,1],J(`(()=>{clean();const p=P(0,1,1,'rookie');famAfter([p],{notes:[]});const a=startV(p.item);for(let i=0;i<9;i++)famAfter([p],{notes:[]});const b=startV(p.item);run.rack[0]=p.item;startGame();return[a,b,startV(run.rack[0])];})()`));
  ok('Edge: on a gutter ball it scores its own value (no Gutter fine)',{pts:8,fine:0},J(`(()=>{clean();BOSS={fine:20};const r=scoreAdv([],[P(3,0,8,'edge'),P(0,1,2)],{},{ball:3,max:10,gutter:true});BOSS=null;return{pts:r.pts,fine:r.flat};})()`));
  ok('Edge: resolve fells it on a gutter ball; it comes back at the back worth 1',true,J(`(()=>{clean();const e=P(3,2,8,'edge'),s=P(0,1,2);g.pins=[e,s];g.sim={ball:{gutter:true}};g.frame=1;g.frames[1]=g.frames[1]||{balls:[],marks:[]};resolve();while(g.mode==='step')stepAnim(1);const q=g.pins.find(p=>p.item===e.item);return !!q&&q.v===1;})()`));
  ok('Kickback is sold and its rule reads at each count',true,J(`[1,2,3].every(n=>/flies off/.test(POWERS.kick.text(n)))`));

  console.log('\n# save and load');
  ok('the rares\' game state and the Rookie\'s worth survive a reload',{pocket:2,open:3,bank:1,chan:4,respot:1,burnt:1,rk:3},J(`(()=>{newRun();run.rack[2]={t:'forfeit',lv:1,pw:[]};run.rack[3]={t:'rookie',lv:1,pw:[],rk:3};Object.assign(g,{pocket:2,open:3,bank:1,chan:4,respotUsed:1,burnt:new Set([run.rack[2]])});saveRun('aim');g=null;loadRun();return{pocket:g.pocket,open:g.open,bank:g.bank,chan:g.chan,respot:g.respotUsed,burnt:g.burnt?g.burnt.size:0,rk:run.rack[3].rk};})()`));
  ok('a Legacy base rides in the run save',3,J(`(()=>{run.rack[4].base=3;saveRun('aim');run=null;g=null;loadRun();return run.rack[4].base;})()`));
  ok('no page errors',0,errs.length);if(errs.length)console.log(errs[0]);
  console.log(`\n${n} checks, ${bad} failed`);process.exit(bad?1:0);})();
