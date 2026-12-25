// ---------- the god fight's lab: one of three finished racks, and where to come in. Everything else on the page is the game ----------
const GRACKS={__RACKS__};
// what each rack lost to the line on its way here (a real run keeps its own)
const GLOST={growers:[['tall',2],['glass',2],['lantern',1],['quick',2],['anchor',1],['shield',1],['tall',1],['spare',1]],mixed:[['echo',2],['target',1],['quick',2],['foul',1],['sleeper',1],['ringer',1],['arrow',2]],crossers:[['runaway',2],['fuse',1],['arrow',1],['quick',2],['echo',1],['runaway',1],['lantern',1],['spare',1]]};
let LABPICK='growers';
function labRender(){$('labRack').innerHTML=Object.keys(GRACKS).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK===k}"><span>${GRACKS[k].show.map(t=>`<img src="${bigPin(40,t,[]).cv.toDataURL()}" alt="">`).join('')}</span>${GRACKS[k].name}</button>`).join('');}
function labOpen(){try{const k=LSX.getItem('advten-lab-pick');if(GRACKS[k])LABPICK=k;}catch(e){}labRender();$('labSheet').hidden=false;}
$('labRack').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK=b.dataset.k;labRender();}});
function labRun(){try{LSX.setItem('advten-lab-pick',LABPICK);}catch(e){}$('labSheet').hidden=true;TIPHOLD=true;newRun(6);TIPHOLD=false;const K=GRACKS[LABPICK];run.game=17;run.cash=0;for(const [i,t,l,t2,l2] of K.pins)run.rack[i]=Object.assign(newItem(t),{lv:l},t2?{t2,lv2:l2}:{});for(const k of K.gear)run.gear[k]=true;run.lost=GLOST[LABPICK].map(a=>({t:a[0],lv:a[1]}));
  run.seen.push('god fight lab, '+K.name);stage=stageOf(run.game);fx=null;setChrome(stage);startGame();}
$('labWin').addEventListener('click',()=>{labRun();if(BOSS)showIntro();});
$('labGo').addEventListener('click',()=>{labRun();labWon();gfOpen();});
$('labFight').addEventListener('click',()=>{labRun();labWon();const f=gfFilm;gfFilm=(F,then)=>then();try{gfOpen();}finally{gfFilm=f;}});
function labWon(){run.end={t:run.target,target:run.target,won:true,boss:lvlBoss(17),balls:[],prog:null};run.done=true;}
// the end card's button is another go
$('champAgain').textContent='Fight again';$('champAgain').addEventListener('click',e=>{e.stopImmediatePropagation();egStop();$('champ').hidden=true;labOpen();},true);
