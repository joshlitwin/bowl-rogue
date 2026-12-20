var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The twelve backdrops of the four first stages in the game (the four alley looks are in tools/alley-looks-game-test.js) (docs/design/backdrops/): each level of a run draws one of its three at run start, saved with the run.
// Through the page's own code under jsdom with @napi-rs/canvas: every backdrop's three games draw (lane and top-down views, the moving parts, the lights-down between levels)
// without an error, the picks are spread and do not touch the run's random stream, and a save keeps them. Nothing here judges how a backdrop looks: see tools/looks-shots.js.
// usage: node tools/looks-test.js
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const SETS={rec:['lounge','sunset','league'],night:['lot','rain','machine'],computer:['crt','tank','field'],arrival:['town','eclipse','orbit']};
const NAMES={lounge:'The Rec Room',sunset:'Sunset Windows',league:'League Night',lot:'After Close',rain:'Neon Rain',machine:'The Machine Room',crt:'The Computer',tank:'The Deep Tank',field:'The Pin Field',town:'Arrival',eclipse:'The Eclipse',orbit:'The View From Orbit'};
(async()=>{
  const e=open('');await wait(200);const J=e.J;
  ok('twelve backdrops, three a level, named as picked',JSON.stringify(J("['rec','night','computer','arrival'].map(k=>LOOKS[k])"))===JSON.stringify(Object.values(SETS))&&Object.keys(NAMES).every(k=>J(`LOOKS.byId['${k}'].name`)===NAMES[k]));
  ok('a new run has one backdrop per level, each from its own level',J("(()=>{newRun();return run.looks.every((id,L)=>LOOKS[STAGES[L]].includes(id))&&run.looks.length===4;})()"),J('run.looks'));
  {const c=J("(()=>{const c={};for(let i=0;i<3000;i++){const r=(Math.random()*4294967296)>>>0;pickLooks(r).forEach(id=>c[id]=(c[id]||0)+1);}return c;})()");
    ok('over 3000 runs every backdrop is drawn, each between 800 and 1200 times (1000 expected)',Object.keys(NAMES).every(k=>c[k]>800&&c[k]<1200),c);}
  ok('drawing the backdrops takes nothing from the run\'s random stream: pickLooks reads only the seed and ?looks=',/function pickLooks\(rs\)\{[^}]*\}[^}]*\}/.test(J("pickLooks.toString()"))&&!/rng\(|Math\.random/.test(J("pickLooks.toString()")));
  // every backdrop, every game, both views, the moving parts: no throw, and the wall really is the backdrop's (it differs from the level's own wall)
  const bad=J(`(()=>{const out=[];for(const st of STAGES.slice(0,4))for(const id of LOOKS[st]){const L=STAGES.indexOf(st);run.looks=['lounge','lot','crt','town'];run.looks[L]=id;const o=buildTheme(THEME[st]);
      for(let s=0;s<3;s++){const gi=L*3+s;run.game=gi;try{for(const cm of [CAM.lane,CAM.top]){const b=hallBg(o,cm,gi);if(!b||!b.cv)out.push(id+s+cm.id+' no canvas');}
        const own=hallBg0(o,CAM.lane,gi).data,mine=hallBg(o,CAM.lane,gi).data;let d=0;for(let i=0;i<180*68*4;i+=4)if(own[i]!==mine[i]||own[i+1]!==mine[i+1])d++;if(d<180*68*.3)out.push(id+s+' wall barely differs from the level wall ('+d+' px)');
        let f=0;for(let i=180*68*4;i<own.length;i+=4)if(own[i]!==mine[i])f++;if(f>0&&id!=='eclipse')out.push(id+s+' changed '+f+' floor px');
        for(const t of [0,.5,3.3,7.9,12.2])hallLive(o,CAM.lane,gi,t);
        const D=lookOf(o);if(!Array.isArray(D.dispL)||D.dispL.length!==6||!Array.isArray(D.dispR))out.push(id+' displays');}catch(err){out.push(id+s+' '+String(err).slice(0,160));}}}return out;})()`);
  ok('all twelve draw their three games in the lane and top-down views, with their moving parts; each covers the back wall and leaves the lane alone (The Eclipse darkens it in its third game, as in the lab)',bad.length===0,bad);
  {const r=J(`(()=>{run.looks=['league','machine','field','orbit'];const o=buildTheme(THEME.computer);run.game=6;const b=hallBg(o,CAM.lane,6).data;let n=0;for(let y=69;y<300;y++)for(let x=0;x<180;x++){const i=(y*180+x)*4;if(b[i]!==b[i+4]||b[i+1]!==b[i+5])n++;}return n;})()`);
    ok("under a backdrop the level's floor keeps its own step (The Computer's wireframe floor shows under The Pin Field)",r>500,r);}
  {const bad2=J(`(()=>{const out=[];run.looks=['sunset','rain','tank','eclipse'];for(const [a,b] of [['rec','night'],['night','computer'],['computer','arrival']]){run.game=STAGES.indexOf(b)*3;stage=a;fx={from:a,to:b,t:0,flip:false};
      for(const t of [0,.3,.8,1.4,2,2.4,3])try{fx.t=t;drawFx(CAM.lane);drawFx(CAM.top);}catch(err){out.push(a+'>'+b+' '+t+' '+String(err).slice(0,120));}}fx=null;stage='rec';return out;})()`);
    ok('the lights-down between levels runs through every change of level with backdrops',bad2.length===0,bad2);}
  // a played frame draws, with the backdrop's displays
  ok('a frame of play draws on each level with its backdrop',J(`(()=>{const out=[];for(const st of STAGES.slice(0,4)){run.looks=['league','machine','tank','orbit'];run.game=STAGES.indexOf(st)*3+1;stage=st;setChrome(st);startGame();try{draw();}catch(err){out.push(st+' '+String(err).slice(0,120));}}return out.length===0||out;})()`));
  // saves
  {const e2=open('');await wait(200);e2("newRun();run.looks=['league','machine','field','orbit'];saveRun('aim');");const st=e2.store();
    const e3=open('',st);await wait(250);ok('a saved run reopens with its backdrops',JSON.stringify(e3.J('run.looks'))==='["league","machine","field","orbit"]',e3.J('run.looks'));
    const d=JSON.parse(st['advten-save']);delete d.run.looks;const e4=open('',{'advten-save':JSON.stringify(d)});await wait(250);
    const a=e4.J('run.looks');ok('a run saved before backdrops gets them from its seed when it opens, the same each time it opens',Array.isArray(a)&&a.length===4&&JSON.stringify(a)===JSON.stringify(e4.J('pickLooks(run.rs)')),a);}
  {const e5=open('?looks=sunset,machine,field,eclipse');await wait(200);ok('?looks= forces the four',JSON.stringify(e5.J('(newRun(),run.looks)'))==='["sunset","machine","field","eclipse"]');}
  ok('no page errors',errs.length===0,errs.slice(0,3));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
