var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Fixes from playtest round 3 (29 November, evening): the win card's cash chip shows the new total at once; no "+$" fly over the shop's bosses;
// reopening the page mid-game shows no game-start card; multiplier triggers read as multipliers (Spark +1×); "Tap a pin" can come in game 1.
// Under jsdom with @napi-rs/canvas. Touch input is not covered.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'../labs/advancing-ten-pin/index.html'),'utf8');const errs=[];
function open(qs,store){const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.stack||e).slice(0,500)));
  const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+(qs||''),beforeParse(w){for(const [k,v] of Object.entries(store||{}))w.localStorage.setItem(k,v);}});
  const ev=s=>dom.window.eval(s);ev.store=()=>{const o={},S=dom.window.localStorage;for(let i=0;i<S.length;i++)o[S.key(i)]=S.getItem(S.key(i));return o;};ev.J=s=>JSON.parse(ev('JSON.stringify('+s+')'));return ev;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let fails=0,n=0;const ok=(name,c,x)=>{n++;console.log((c?'ok   ':'FAIL ')+name+(x!==undefined?'  '+(typeof x==='string'?x:JSON.stringify(x)):''));if(!c)fails++;};
const THROW="g.sx=180;g.ex=180;g.bx=180;g.bend=0;g.ready=true;g.phase=.25;throwBall();{let j=0;while(!g.sim.done&&j++<3000)tick(g.sim);}g.mode='settle';resolve();{let k=0;while(g.mode==='step'&&k++<10)stepAnim(1);}";
(async()=>{const e=open('');await wait(250);const J=e.J;
  e("run.cash=5;run.target=1;g.frames[0].balls=[99];endGame();");
  ok('the win card’s cash chip starts at the new total, which the top bar already shows',J("(()=>{const c=$('winCash');return +c.dataset.from===run.cash&&c.textContent==='$'+run.cash&&$('cash').textContent==='$'+run.cash;})()"),J("[$('winCash').dataset.from,run.cash]"));
  e("$('winNext').click();");
  ok('the shop shows no “+$” fly beside the cash chip, and the Won chip still says what was paid',J("!$('shopCash').querySelector('.fly')&&/Won/.test($('shopResult').textContent)"));
  // reopen mid-game
  const s=open('');await wait(250);s("newRun();if(!$('intro').hidden)$('introGo').click();"+THROW+"saveRun('aim');");const st=s.store();
  const r=open('',st);await wait(300);
  ok('reopening the page after ball 1 shows no game-start card',r.J("g.frame>=1&&!(g.toastT>0)"),r.J("[g.frame,g.toastT,g.toast]"));
  const f=open('');await wait(250);f("newRun();saveRun('aim');");const r2=open('',f.store());await wait(300);
  ok('opening a game before its first ball still shows it',r2.J("g.toastT>0"));
  // multiplier notes
  ok('Spark, Crown, Strike chain and Close strike add to Mult and say so (+1 Mult, 5 December); Rent still adds points (+N)',J("(()=>{const src=scoreAdv.toString();return [\"'Spark +1 Mult'\",\"'Crown +'+b.n+' Mult'\",\"'Strike chain +'+a+' Mult'\",\"'Close strike +'+a+' Mult'\",\"'Rent +'+b.n\"].every(x=>src.includes(x));})()"));
  ok('the Game recap still reads the pieces from those notes',J("(()=>{const w=workOf([{n:60,x:1,m:3,nt:['Crown +2×','Spark +1×','Rent +2']}]);return w.length>=1;})()"),J("workOf([{n:60,x:1,m:3,nt:['Crown +2×','Spark +1×']}]).map(o=>o.id+' '+o.v)"));
  // Tap a pin in game 1
  const t=open('?tips=reset');await wait(300);t("newRun();if(!$('intro').hidden)$('introGo').click();TIPS.seen.advance=1;TIPS.seen.redline=1;TIPS.seen.strike=1;g.frame=1;g.pins.forEach(p=>p.k=Math.min(p.k,2));TIP=null;tipKey='';tipsAim();");
  ok('“Tap a pin to see what it does” comes in game 1, with no powers on the rack',t.J("TIP&&TIP.k==='onlane'&&run.game===0&&!run.rack.some(it=>pwOf(it).length)&&/Tap a pin/.test($('tipLine').textContent)"),t.J("TIP&&TIP.k"));
  t("for(let i=0;i<40;i++)TIP.t=i*.05,drawTipOnLane(buildTheme(THEME[stage]),CAM.lane,i*.05),drawTipOnLane(buildTheme(THEME[stage]),CAM.top,i*.05);");
  ok('its drawing works with no powers on the rack (every standing pin ringed)',errs.length===0,errs.slice(0,1));
  ok('no page errors',errs.length===0,errs.slice(0,2));
  console.log(`\n${n} checks, ${fails} failed`);process.exit(fails?1:0);})();
