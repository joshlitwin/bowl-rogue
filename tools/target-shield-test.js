// Target with a Shield (31 December, from Gary): the ball hitting it first counts though the Shield keeps it standing; hit second it doesn't; the league waits for TN_PICKSFROM. And a real run of Fares to
// the game's limit through resolve(). Headless Chrome over file://. usage: node tools/target-shield-test.js
const path=require('path'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),wait=ms=>new Promise(r=>setTimeout(r,ms));let bad=0;const ok=(c,t,x)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+t+(c||x===undefined?'':' '+JSON.stringify(x)));};
const U='file://'+path.join(__dirname,'../labs/first-run-guide/index.html')+'?mute=1&fr=off&guide=off&tips=off&frame=off';
(async()=>{const b=await pp.launch({headless:'new',args:['--no-sandbox','--allow-file-access-from-files']}),errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:390,height:700});
  await p.goto(U);await wait(1300);await p.evaluate(()=>{if(!$('lenSheet').hidden)$('lenGo').click();});
  // a real roll through the game's own physics: the ball straight up the middle at the Target; with `second` a plain pin stands in front of it. The pin watched stands to one side
  const roll=o=>p.evaluate(o=>{newRun(6);run.night=o.night;BOSS=null;const T=Object.assign(newItem('target'),o.shield?{t2:'shield',lv2:1}:{}),N=newItem('plain');run.rack[0]=T;run.rack[1]=N;run.rack[2]=newItem('plain');
    const pins=[mkPin(0,2,2,T,false),mkPin(1,2,2,N,false)];if(o.second)pins.push(mkPin(0,4,2,run.rack[2],false));
    const s=newSim(pins,makePath(180,180,0),1,0);let k=0;while(!s.done&&k++<4000)tick(s);
    const fell=pins.filter(q=>q.down),left=pins.filter(q=>!q.down),ctx={gear:{},misses:0,held:0,burnt0:new Set(),burn:false,rake1:new Set(),netUsed:false,tollUsed:0,toll:0,strike:false,respotUsed:0,forf:0},st=advance(left,fell,()=>.5,3,ctx);
    const v=st.kept.find(q=>q.item===N);run.night=undefined;return{stood:!pins[0].down,saved:!!pins[0].saved,ord:pins[0].ord,v:v&&v.v,self:(st.kept.find(q=>q.item===T)||{}).v};},o);
  const plain=await roll({}),sh=await roll({shield:1}),sec=await roll({shield:1,second:1}),lg=await roll({shield:1,night:'2026-12-31'}),lp=await roll({night:'2026-12-31'});
  ok(!plain.stood&&plain.v===8,'Target alone, hit first: the pin beside it grows twice (2 to 8)',plain);ok(sh.stood&&sh.v===8,'with a Shield, hit first: it stands and the pin beside it grows twice',sh);ok(sh.self===4,'  and it doesn’t grow itself an extra time',sh);
  ok(sec.stood&&sec.v===4,'with a Shield, hit second: once',sec);ok(lg.stood&&lg.v===4&&lp.v===8,'the league keeps the old rule',[lg,lp]);
  const fares=await p.evaluate(()=>[1,2,3].map(l=>{newRun(6);BOSS=null;run.rack[0]=Object.assign(newItem('toll'),{lv:l});run.target=1e6;const was=run.cash,o=[];for(let i=0;i<4;i++){g.pins=[mkPin(0,LK(),1,run.rack[0],false),mkPin(2,0,1,run.rack[1],false)];g.pins[0].down=true;g.pins[0].by='ball';g.pins[0].ord=1;g.sim={ball:{x:180,gutter:false},pins:g.pins,t:1,ev:[]};g.mode='roll';resolve();o.push(run.cash-was);}return o.join();}));
  ok(fares.join('|')==='2,4,4,4|3,6,6,6|4,8,8,8','four Fares in one game stop at $4, $6, $8',fares);
  ok(!errs.length,'no page errors',errs);await b.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);})();
