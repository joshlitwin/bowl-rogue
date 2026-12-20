var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The four alley looks in the game (Josh's picks of 9 December, docs/design/alley-looks/): The Weather Beacon, The Palm House, The Sinkhole, The Lake Goes Out.
// Through the page's own code under jsdom with @napi-rs/canvas: the stage order of a 4-, 6- and 8-level run, the 6-level run's Palm House or Sinkhole (from the seed,
// saved with the run), old saves keeping their stages, ?looks= and ?stage=, every new look drawing its three games in both views with its motion, floor steps and
// lights-down, and a game won, the shop, a boss intro and Run over in each. Nothing here judges how a look reads: see tools/alley-looks-game-shots.js. Touch input is not covered.
// usage: node tools/alley-looks-game-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined&&!c?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const NEW={beacon:'The Weather Beacon',palm:'The Palm House',sinkhole:'The Sinkhole',lake:'The Lake Goes Out'};
const ORDER={4:'rec,night,computer,arrival',8:'rec,beacon,night,computer,palm,sinkhole,arrival,lake'};
const winNow="run.target=1;g.frames.forEach(f=>{f.balls=[];f.marks=[];});g.frames[0].balls=[99];endGame();";
(async()=>{
  const e=open('');await wait(200);const J=e.J;
  ok('the four new looks are in the game, one a stage, named as in the lab',Object.keys(NEW).every(k=>J(`LOOKS['${k}'].length===1&&LOOKS['${k}'][0]==='${k}'&&LOOKS.byId['${k}'].name`)===NEW[k]&&J(`!!THEME['${k}']&&THEME['${k}'].extra&&LOOKS.byId['${k}'].theme==='${k}'`)));
  // ---- the stage orders ----
  ok('4 levels: today\'s four, unchanged',J("(setRunLen(4),newRun(4),LVS.map(i=>STAGES[i]).join())")===ORDER[4]&&J("run.looks.length")===4);
  ok('8 levels: rec, beacon, night, computer, palm, sinkhole, arrival, lake',J("(newRun(8),LVS.map(i=>STAGES[i]).join())")===ORDER[8]&&J("run.lv.length===8&&run.looks.length===8"),J("LVS.map(i=>STAGES[i])"));
  ok('8 levels: the looks of the new stages are their own; the old four draw from their sets',J("run.looks[1]==='beacon'&&run.looks[4]==='palm'&&run.looks[5]==='sinkhole'&&run.looks[7]==='lake'&&LOOKS.rec.includes(run.looks[0])&&LOOKS.arrival.includes(run.looks[6])"),J('run.looks'));
  {const r=J("(()=>{const c={palm:0,sinkhole:0},bad=[];for(let i=0;i<600;i++){newRun(6);const s=LVS.map(i=>STAGES[i]);c[s[4]]=(c[s[4]]||0)+1;if(s.join().replace(/palm|sinkhole/,'X')!=='rec,beacon,night,computer,X,arrival')bad.push(s.join());}return{c,bad:bad.slice(0,3)};})()");
    ok('6 levels: rec, beacon, night, computer, then the Palm House or the Sinkhole, then arrival; never the Lake',r.bad.length===0,r.bad);
    ok('6 levels: over 600 runs each of the two comes up (between 240 and 360 each), and the choice is the seed\'s',r.c.palm>240&&r.c.palm<360&&r.c.sinkhole>240&&r.c.sinkhole<360,r.c);}
  ok('the choice takes nothing from the run\'s random stream',!/Math\.random|rng\(/.test(J('levelStages.toString()')));
  {const r=J("(()=>{const R=Math.random,out=[];for(const v of [.1,.3,.55,.8,.95]){Math.random=()=>v;newRun(6);Math.random=R;out.push(run.lv.join()===levelStages(6,(v*4294967296)>>>0).join());}return out;})()");
    ok('6 levels: the run\'s stages are those of its starting seed (five seeds)',r.every(Boolean),r);}
  // ---- saves ----
  {const e2=open('?len=6');await wait(200);e2("newRun(6);run.rs=12345;run.lv=levelStages(6,run.rs);LVS=run.lv;run.looks=pickLooks(run.rs);saveRun('aim');");const lv=e2.J('run.lv'),looks=e2.J('run.looks'),st=e2.store();
    ok('a 6-level run saves its stages (run.lv) with it',JSON.parse(st['advten-save']).run.lv.join()===lv.join());
    const e3=open('',st);await wait(250);ok('a 6-level run reopens with the same stages and looks (from a page without ?len)',e3.J('LVS').join()===lv.join()&&e3.J('run.looks').join()===looks.join()&&e3.J('TARGETS.length')===18,{lv:e3.J('LVS'),looks:e3.J('run.looks')});
    // a run saved before 9 December: no run.lv
    for(const L of [4,6,8]){const d=JSON.parse(st['advten-save']);delete d.run.lv;d.run.len=L>4?L:undefined;d.run.looks={4:['sunset','lot','tank','town'],6:['sunset','lot','rain','tank','crt','town'],8:['lounge','sunset','lot','rain','tank','crt','town','orbit']}[L];d.run.bosses=d.run.bosses.slice(0,1);while(d.run.bosses.length<L)d.run.bosses.push(d.run.bosses[0]);
      d.run.game=L===4?4:7;d.stage=L===4?'night':'night';const e4=open('',{'advten-save':JSON.stringify(d)});await wait(250);
      const r=e4.J("({lvs:LVS.map(i=>STAGES[i]).join(),looks:run.looks.join(),stage,body:document.body.dataset.stage,end:stageOf(TARGETS.length-1)})");
      const want={4:'rec,night,computer,arrival',6:'rec,night,night,computer,computer,arrival',8:'rec,rec,night,night,computer,computer,arrival,arrival'}[L];
      ok(`an old ${L}-level save (before 9 December) keeps the stages and backdrops it had`,r.lvs===want&&r.looks===d.run.looks.join()&&r.stage==='night'&&r.body==='night'&&r.end==='arrival',r);
      e4("draw();");}}
  // ---- ?looks= and ?stage= ----
  {const a=open('?len=6&looks=sinkhole');await wait(200);const b=open('?len=6&looks=palm,sunset');await wait(200);
    ok('?looks=sinkhole picks the Sinkhole for a 6-level run, ?looks=palm the Palm House (and still forces the old sets\' backdrops)',a.J('(newRun(6),STAGES[run.lv[4]])')==='sinkhole'&&b.J('(newRun(6),STAGES[run.lv[4]]+run.looks[0])')==='palmsunset');
    const c=open('?looks=sunset,machine,field,eclipse&len=8');await wait(200);ok('?looks= still forces the old four\'s backdrops in an 8-level run, each at its own stage',c.J('(newRun(8),run.looks.join())')==='sunset,beacon,machine,field,palm,sinkhole,eclipse,lake',c.J('run.looks'));
    const d=open('?stage=lake');await wait(250);ok('?stage=lake opens a new run in The Lake Goes Out (level 1), under its own save, kept out of records',d.J("[stage,document.body.dataset.stage,STAGES[LVS[0]],run.looks[0],SAVE,!!run.staged].join()")==='lake,lake,lake,lake,advten-stage-lake-save,true',d.J("[stage,document.body.dataset.stage,STAGES[LVS[0]],run.looks[0],SAVE,!!run.staged]"));
    d("run.target=1;");const P0=d.J('PROG.rec');d("progCommit(run,true)");ok('a ?stage= run never touches records',JSON.stringify(d.J('PROG.rec'))===JSON.stringify(P0));
    const f=open('?stage=rec,palm');await wait(250);ok('?stage=rec,palm forces level 2 to the Palm House',f.J('STAGES[LVS[1]]')==='palm'&&f.J('stage')==='rec');}
  // ---- every new look: three games, both views, motion, floor, displays ----
  const bad=J(`(()=>{const out=[];newRun(8);const L0={beacon:1,palm:4,sinkhole:5,lake:7};for(const id in L0){const L=L0[id],o=buildTheme(THEME[id]),walls=[];
      for(let s=0;s<3;s++){run.game=L*3+s;const gi=hallIdx(o);if(gi!==STAGES.indexOf(id)*3+s)out.push(id+s+' step '+gi);
        try{for(const cm of [CAM.lane,CAM.top]){const b=hallBg(o,cm,gi);if(!b||!b.cv)out.push(id+s+cm.id+' no canvas');}
          const own=hallBg0(o,CAM.lane,gi).data,mine=hallBg(o,CAM.lane,gi).data;let d=0;for(let i=0;i<180*68*4;i+=4)if(own[i]!==mine[i]||own[i+1]!==mine[i+1])d++;const w=getBg(THEME.rec,CAM.lane).data;let dr=0;for(let i=0;i<180*68*4;i+=4)if(w[i]!==mine[i]||w[i+1]!==mine[i+1])dr++;if(dr<180*68*.5)out.push(id+s+' wall close to the Rec Room wall ('+dr+')');
          let f=0;for(let i=180*68*4;i<own.length;i+=4)if(own[i]!==mine[i])f++;if(f)out.push(id+s+' backdrop changed '+f+' floor px');
          const cols=new Set();for(let i=180*11*4;i<180*48*4;i+=4)cols.add(mine[i]<<16|mine[i+1]<<8|mine[i+2]);if(cols.size<10)out.push(id+s+' only '+cols.size+' colours in the window');
          walls.push(Array.from(mine.slice(0,180*68*4)).join());
          const top=hallBg(o,CAM.top,gi).data,tc=new Set();for(let i=0;i<180*5*4;i+=4)tc.add(top[i]<<16|top[i+1]<<8|top[i+2]);if(tc.size<4)out.push(id+s+' top strip '+tc.size+' colours');
          for(const t of [0,.5,3.3,7.9,12.2])hallLive(o,CAM.lane,gi,t);
          const D=lookOf(o);if(!D||D.id!==id||!Array.isArray(D.dispL)||D.dispL.length!==6||!Array.isArray(D.dispR))out.push(id+' displays');}catch(err){out.push(id+s+' '+String(err).slice(0,160));}}
      if(new Set(walls).size!==3)out.push(id+' games not all different');}return out;})()`);
  ok('each new look draws its three games in the lane and top-down views with its motion; each covers the back wall (not the Rec Room\'s), differs game to game, and the backdrop leaves the floor alone',bad.length===0,bad);
  {const r=J(`(()=>{const out={};newRun(8);const L0={beacon:1,palm:4,sinkhole:5,lake:7};for(const id in L0){const o=buildTheme(THEME[id]),b0=getBg(o,CAM.lane).data;const per=[];
      for(let s=1;s<3;s++){run.game=L0[id]*3+s;const b=hallBg0(o,CAM.lane,hallIdx(o)).data;let lane=0,nb=0;for(let sy=68;sy<300;sy++)for(let sx=0;sx<180;sx++){const i=(sy*180+sx)*4;if(b[i]===b0[i]&&b[i+1]===b0[i+1]&&b[i+2]===b0[i+2])continue;const p=CAM.lane.inv(sx,sy);if(Math.abs(p.x-180)<120&&p.y>=30)lane++;else nb++;}per.push([lane,nb]);}
      out[id]=per;}return out;})()`);
    ok('games 2 and 3 of each new look change the floor beside the lane (more in game 3), never the lane you bowl on',Object.values(r).every(p=>p[0][0]===0&&p[1][0]===0&&p[0][1]>100&&p[1][1]>=p[0][1]),r);}
  {const bad2=J(`(()=>{const out=[];newRun(8);const seq=LVS.map(i=>STAGES[i]);for(let L=1;L<seq.length;L++){const a=seq[L-1],b=seq[L];run.game=L*3;stage=a;fx={from:a,to:b,t:0,flip:false};
      for(const t of [0,.3,.8,1.4,2,2.2,2.4,2.6,3])try{fx.t=t;drawFx(CAM.lane);drawFx(CAM.top);}catch(err){out.push(a+'>'+b+' '+t+' '+String(err).slice(0,120));}}fx=null;stage='rec';return out;})()`);
    ok('the lights-down runs through every change of level of an 8-level run, both views',bad2.length===0,bad2);}
  ok('each new look has its own catch in the lights-down',Object.keys(NEW).every(k=>J(`typeof LOOKS.byId['${k}'].fxIn`)==='function'));
  ok('the old four\'s last step shows when the run moves on to a new look (hallIdx counts within the level that stage last had)',J("(()=>{newRun(8);run.game=6;const a=hallIdx(THEME.beacon),b=hallIdx(THEME.rec),c=hallIdx(THEME.night),d=hallIdx(THEME.lake);return[a,b,c,d].join();})()")==='14,2,3,21');
  // ---- the page around a new look ----
  ok('each new stage has its page, deck, loss and counter colours, its rack floor and its window edge',Object.keys(NEW).every(k=>['--ink:','--deck:','--short:','--ctop:'].every(v=>new RegExp('body\\[data-stage="'+k+'"\\]\\{[^}]*'+v).test(html))&&J(`!!FLOORS['${k}']`)&&new RegExp("WINDEF=\\{[^}]*"+k+":").test(html)));
  for(const L of [8,6]){const p=open('?len='+L);await wait(200);p(`newRun(${L});`);const seq=p.J('LVS.map(i=>STAGES[i])');
    for(let lv=0;lv<L;lv++){const st=seq[lv];if(!NEW[st])continue;
      // arrive from the shop before it, as a player does: win the level's boss game, then the shop's Next game
      p(`['intro','win','claw','over','shop'].forEach(i=>$(i).hidden=true);run.game=${lv*3-1};startGame();${winNow}`);const w1=p.J("!$('win').hidden");
      p("['win','claw'].forEach(i=>$(i).hidden=true);run.cash=0;showShop();");const sh=p.J("!$('shop').hidden");p("$('shopNext').click();");
      const r=p.J(`({game:run.game,fx:fx&&fx.to,intro:!$('intro').hidden&&!!BOSS})`);p("if(fx){fx.t=1;draw();fx.t=3;}");p("for(let i=0;i<4;i++)draw();if(fx){stage=fx.to;setChrome(stage);fx=null;}");
      const now=p.J("({stage,body:document.body.dataset.stage,look:lookOf(THEME[stage])&&lookOf(THEME[stage]).id})");
      ok(`${L} levels, level ${lv+1}: the shop's Next game goes into ${NEW[st]} (lights-down, page colours, its backdrop)`,w1&&sh&&r.game===lv*3&&r.fx===st&&now.stage===st&&now.body===st&&now.look===st,{w1,sh,r,now});
      // its three games: a frame in each view, then win; the boss game shows its intro
      let okG=true,note=[];for(let s=0;s<3;s++){p(`['intro','win','claw','over','shop'].forEach(i=>$(i).hidden=true);run.game=${lv*3+s};startGame();if(BOSS)showIntro();`);if(s===2&&!p.J("!$('intro').hidden&&!!BOSS")){okG=false;note.push('no boss intro');}
        p("if(!$('intro').hidden)$('introGo').click();");for(const cam of ['lane','top']){p(`T.cam='${cam}';draw();`);}p("T.cam='lane';");
        p(winNow);const last=lv===L-1&&s===2;if(!p.J(last?"!!run.done||!$('over').hidden||!$('win').hidden":"!$('win').hidden")){okG=false;note.push('no win card game '+(s+1));}
        if(!last){p("$('winNext').click();");if(!p.J("!$('shop').hidden||!$('claw').hidden")){okG=false;note.push('no shop after game '+(s+1));}}}
      if(p.J("document.body.dataset.stage")!==st){okG=false;note.push('page colours left '+st);}
      ok(`${L} levels, ${NEW[st]}: its three games draw in both views, each won to a win card and the shop, the boss game with its intro`,okG,note);
      p(`['intro','win','claw','over','shop'].forEach(i=>$(i).hidden=true);run.done=false;run.game=${lv*3+1};startGame();if(!$('intro').hidden)$('introGo').click();run.target=1e9;g.frames.forEach(f=>{f.balls=[1];f.marks=['1'];});g.frame=9;endGame();`);
      ok(`${L} levels, ${NEW[st]}: a loss shows Run over in its colours`,p.J("!$('over').hidden&&document.body.dataset.stage")===st,p.J("[!$('over').hidden,document.body.dataset.stage]"));}}
  ok('no page errors',errs.length===0,errs.slice(0,3));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
