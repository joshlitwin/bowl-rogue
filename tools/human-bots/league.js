// The bots on past league nights: that night's money and shelves, on the friends release people played it on.
// usage: PAGE=that release's play/game/index.html QS='&tonight=1' node tools/human-bots/league.js LEVEL NIGHT TRIES OUT.jsonl [FIRST]     SHELVES=1 prints the three shelves only
//        HUMAN=human.json … LEVEL NIGHT TRIES OUT.jsonl     the night's last game only, with each person's own final rack
// It shops as people do in the league (shop-weights-league.json); SHOPW=file uses other weights: shop-weights.json for the main game's, or leaguefit.py's with the night left out
// LEVEL: beginner, regular, expert, or planner (the old bot's throwing). SHOPPER=expert gives any of them another level's shopping
const {load}=require('./player.js'),fs=require('fs');const [,,level,night,N,OUT,F]=process.argv;
load({level,shopper:process.env.SHOPPER,shopw:process.env.SHOPW||__dirname+'/shop-weights-league.json'}).then(P=>{const ev=P.ev;ev(`window.NIGHT='${night}';tnNight=()=>NIGHT;if(typeof replBack==='undefined')window.replBack=()=>0;`);
 // every frame is played in the league, so no line is worth more for reaching the target
 ev('{const p0=pickLine;pickLine=function(){const t=run.target;run.target=1e9;try{return p0();}finally{run.target=t;}};}');
 if(process.env.SHELVES){ev('__reseed(1);newRun()');const o=[];for(const [op,gm] of [[1,0],[0,0],[0,1]]){ev(`run.opening=${op};run.game=${gm};run.stock=null;rollOffers()`);o.push(ev('run.pinOffers.map(x=>x.t).join(" ")'));}console.log(JSON.stringify(o));process.exit(0);}
 if(process.env.HUMAN){const o=[];for(const h of JSON.parse(fs.readFileSync(process.env.HUMAN)).filter(h=>h.night===night&&h.r&&h.r.length))for(let i=0;i<+N;i++){
  ev(`try{LSX.removeItem('advten-tonight')}catch(e){localStorage.clear()}__reseed(${i});newRun();R0=${5000+i*7919};run.rack=${JSON.stringify(h.r)}.map(q=>{const it=newItem(q?q[0]:'plain');if(q){it.lv=q[1];if(q[2]){it.t2=q[2];it.lv2=q[3];}}return it});run.opening=0;run.game=2;startGame()`);let n=0;while(ev('g.mode')==='aim'&&n++<20)ev('throwOne("plan")');
  o.push(JSON.stringify({level,night,name:h.name,i,t:JSON.parse(ev('JSON.stringify(tnStore().nights[NIGHT].s)')).at(-1),human:h.s[2]}));}fs.writeFileSync(OUT,o.join('\n')+'\n');console.log(level,night,'racks',o.length);process.exit(0);}
 const t0=Date.now();fs.writeFileSync(OUT,'');for(let i=+(F||0);i<+(F||0)+ +N;i++){
  ev(`try{LSX.removeItem('advten-tonight')}catch(e){localStorage.clear()}__reseed(${i});newRun();R0=${1000+i*7919};`);const did=[],cash=[];let rack='';
  for(let gi=0;gi<3;gi++){if(gi&&!ev('!!run.pinOffers'))ev('rollOffers()');cash.push(ev('run.cash'));did.push(JSON.parse(ev('JSON.stringify(shopTurn())')));cash.push(ev('run.cash'));rack=ev('rackLine()');ev('if(run.opening)run.opening=0;else run.game++;startGame()');
   let n=0;while(ev('g.mode')==='aim'&&n++<20)ev('throwOne("plan")');if(ev('g.mode')==='aim')throw new Error('game stopped at '+n+' '+ev('g.mode'));}
  const o=JSON.parse(ev('JSON.stringify(tnStore().nights[NIGHT]||{})')),s=o.s||[];if(s.length!==3)throw new Error('no scores kept '+JSON.stringify(o).slice(0,200));
  fs.appendFileSync(OUT,JSON.stringify({level:level+(process.env.SHOPPER?'+'+process.env.SHOPPER:''),night,i,s,t:s.reduce((a,b)=>a+b,0),cash,did,rack})+'\n');}
 console.log(level,night,N,'nights',Math.round((Date.now()-t0)/1000)+' s',P.errs[0]||'');process.exit(0);}).catch(e=>{console.log('FAILED',level,night,e.stack.slice(0,400));process.exit(1)});
