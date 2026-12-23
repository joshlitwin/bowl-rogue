// The break-the-game tournament's engine (21 December, Josh: "the nightly league and break the game for now"). Loads the game under jsdom with the bots'
// planner (tools/grown-planner.js) and plays single full games: all ten frames (twelve with Overtime), never stopping at the target, so a build's worth is
// its points in a whole game. The planner throws with its usual 60 ms noise. Two changes to the planner, in memory only: a game runs to its real last frame
// (it stopped at ten), and fast mode tries one line through each pin instead of three.
// PAGE=path plays another copy of the game (the New pins lab).
// Not measured: gear the player works by hand (Brake, Wedges) and gear that only makes money (Tip jar, Punch card).
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path');
module.exports=({fast=false,nl=10}={})=>new Promise(ok=>{
  const vc=new VirtualConsole(),errs=[];vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,300)));
  const dom=new JSDOM(fs.readFileSync(process.env.PAGE||path.join(__dirname,'../../labs/first-run-guide/index.html'),'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'});
  setTimeout(()=>{const ev=s=>dom.window.eval(s);let pl=require('../grown-planner.js')(nl);
    const sub=(a,b)=>{if(pl.split(a).length!==2)throw new Error('the planner no longer matches: '+a);pl=pl.replace(a,()=>b);};
    sub('run.gear={};','run.gear=Object.assign({},window.TGEAR||{});applyKit();');sub("mode==='aim'&&b<10)","mode==='aim'&&b<14)");
    sub('if(!bb)BOSS=null;','if(!bb)BOSS=null;if(window.TFULL)run.target=1e7;');if(fast)sub('for(const off of [-9,0,9])','for(const off of [0])');
    ev(pl);ev('newRun()');
    // a build: {pins:[[spot,type,level,type2,level2],...],gear:[...]}; o: {boss, full}
    const play=(b,seed,gi,o={})=>{const set=b.pins.map(([i,t,l,t2,l2,more])=>[i,Object.assign({t,lv:l,gain:0,pw:[]},t2?{t2,lv2:l2}:{},more||{})]);
      ev(`window.TGEAR=${JSON.stringify(Object.fromEntries((b.gear||[]).map(k=>[k,1])))};window.TFULL=${o.full===false?0:1};window.BOTBOSS=${JSON.stringify(o.boss||null)};`);
      return JSON.parse(ev(`(function(){const r=oneGame(${seed},${JSON.stringify(set)},${gi},'plan');return JSON.stringify({t:r.t,target:r.target,balls:r.balls,won:r.won,best:Math.max(...r.bl.map(b=>b.net)),x:r.bl.filter(b=>b.strike).length});})()`));};
    const info=JSON.parse(ev(`JSON.stringify({pins:Object.fromEntries(Object.keys(PINS).filter(k=>k!=='plain').map(k=>[k,{n:PINS[k].name,c:PINS[k].cost,t:PINS[k].tier}])),gear:Object.fromEntries(Object.keys(GEAR).map(k=>[k,{n:GEAR[k].name,c:GEAR[k].cost}])),targets:TARGETS})`));
    ok({play,info,errs,ev});},400);});
