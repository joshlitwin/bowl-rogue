// Where a run starts in the play-through copy (?from=): the shop before the first game with its own rule, a second run's first shop, or a game with gear you use by hand.
(function(){const q=new URLSearchParams(location.search).get('from');if(!q||q==='start')return;const $=id=>document.getElementById(id);
function clean(){for(const s of document.querySelectorAll('.sheet'))s.hidden=true;$('frGoal').hidden=true;$('intro').hidden=true;const a=$('arrive');if(a){try{ARR.stop();}catch(e){}a.remove();}}
function go(){if(typeof run==='undefined'||!run||!g||!GD){setTimeout(go,100);return;}
  const put=(i,t)=>{run.rack[i]=newItem(t);},shop=()=>{run.claw=null;rollOffers();SHOPUNDO=null;g.toast=null;g.toastT=0;g.mode='over';showShop();},taught=keep=>{GD.done=GS.map(s=>s.id).filter(k=>!keep.includes(k));GD.cur=null;GD.txt='';guideSave();};
  FR.started=true;FR.r1=run.n;for(const k of ['goalscreen','cheer','cash','next','bosses'])frReveal(k);
  if(q==='rule'){FR.top=2;frSave();taught(['rule','level','pair','above','strike']);run.game=2;run.cash=13;put(3,'quick');put(5,'kick');delete run.pay;clean();shop();return;}
  taught(['gear1','gear2','gearUse','strike']);GD.over=true;FR.top=6;PROG.beat=Object.assign({},PROG.beat,{[BOSSL1[0]]:1});frSave();guideSave();newRun();clean();
  if(q==='second'){run.game=0;run.cash=11;shop();return;}
  if(q==='use'){run.gear.brake=true;GD.done.push('gear1','gear2');run.game=1;run.cash=4;put(3,'quick');put(6,'slow');applyKit();startGame();clean();}}
addEventListener('load',()=>setTimeout(go,500));})();
