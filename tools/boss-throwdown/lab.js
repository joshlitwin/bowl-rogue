// ---------- the boss throwdown's lab (28 December): a finished rack against one boss after another. Everything else on the page is the game ----------
// A level is only its boss game: run.game goes 2, 5, … 17, then back to 2 with six new bosses. run.td0 counts the bosses before this row; tgtOf and kindName read it.
const TDR={
  winner:{name:'A Club winner',show:['foul','encore','lantern'],pins:[[0,'lantern',3],[1,'echo',1],[2,'encore',3],[3,'pennant',1,'shield',1],[4,'plate',1,'shield',1],[5,'ringer',3],[6,'mirror',2],[7,'quick',2,'head',1],[8,'openf',3,'lantern',1],[9,'foul',2,'shield',1]],gear:['stand']},
  growers:{name:'Slow growers',show:['tall','glass','lantern'],pins:[[4,'tall',3,'quick',3],[7,'glass',3,'quick',2],[8,'tall',3,'echo',2],[3,'lantern',3,'anchor',1],[0,'burner',2],[5,'arrow',3,'quick',2],[6,'spare',3],[9,'quick',3,'encore',2],[1,'shield',2]],gear:['night','hothouse']},
  crossers:{name:'Line crossers',show:['runaway','fuse','arrow'],pins:[[4,'runaway',3,'quick',3],[7,'runaway',3,'tall',2],[0,'fuse',3,'quick',2],[3,'arrow',3,'quick',2],[8,'runaway',3,'echo',2],[5,'lantern',3],[6,'spare',3],[9,'quick',3]],gear:['night']}};
let TDPICK='winner';
function tdRender(){$('tdRack').innerHTML=Object.keys(TDR).map(k=>`<button type="button" data-k="${k}" aria-pressed="${TDPICK===k}"><span>${TDR[k].show.map(t=>`<img src="${bigPin(40,t,[]).cv.toDataURL()}" alt="">`).join('')}</span>${TDR[k].name}</button>`).join('');
  const b=+(LSX.getItem('advten-best')||0);$('tdBest').textContent=b?'Your best is '+b+(b===1?' boss':' bosses')+'.':'';}
function labOpen(){try{const k=LSX.getItem('advten-pick');if(TDR[k])TDPICK=k;}catch(e){}tdRender();$('tdSheet').hidden=false;}
$('tdRack').addEventListener('click',e=>{const b=e.target.closest('button');if(b){TDPICK=b.dataset.k;tdRender();}});
const tdPool=()=>Object.keys(BOSSES).filter(k=>!BOSSES[k].god&&!heldBack(k,1));
function tdRow(n=6){run.tdq=run.tdq||[];const a=[];while(a.length<n){if(!run.tdq.length)run.tdq=shuffle(tdPool().filter(k=>!a.includes(k)),rng);a.push(run.tdq.shift());}return a;}
// the sixth in a row: the next row's first boss is drawn now, so the win card can name it
function tdPeek(){if(run.game===17&&!run.bosses[6])run.bosses.push(tdRow(1)[0]);}
// after a boss is beaten: on to the game before the next one, so the shop and the win card name it
function tdNext(){if(!run||run.game%3!==2)return;if(run.game===17){run.td0=(run.td0||0)+6;const b=run.bosses[6]||tdRow(1)[0];run.bosses=[b].concat(tdRow(5));run.game=1;}else run.game+=2;}
const tdBeaten=()=>(run.td0||0)+Math.floor(run.game/3);
function tdEnd(){const n=tdBeaten();try{if(n>+(LSX.getItem('advten-best')||0))LSX.setItem('advten-best',n);}catch(e){}return n+(n===1?' boss beaten':' bosses beaten');}
$('tdGo').addEventListener('click',()=>{try{LSX.setItem('advten-pick',TDPICK);}catch(e){}$('tdSheet').hidden=true;TIPHOLD=true;newRun(6);TIPHOLD=false;const K=TDR[TDPICK];run.td0=0;run.tdq=null;run.bosses=tdRow();run.game=2;run.cash=10;
  for(const [i,t,l,t2,l2] of K.pins)run.rack[i]=Object.assign(newItem(t),{lv:l},t2?{t2,lv2:l2}:{});for(const k of K.gear)run.gear[k]=true;run.seen.push('boss throwdown lab, '+K.name);applyKit();stage=stageOf(run.game);fx=null;setChrome(stage);startGame();showIntro();});
