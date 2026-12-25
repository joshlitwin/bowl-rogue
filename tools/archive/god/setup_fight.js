// ---------- the god fight's set-up sheet: one of three finished racks, and where to come in ----------
const GRACKS={__RACKS__};
// what each rack lost to the line on its way here (a real run keeps its own)
const GLOST={growers:[['tall',2],['glass',2],['lantern',1],['quick',2],['anchor',1],['shield',1],['tall',1],['spare',1]],mixed:[['echo',2],['target',1],['quick',2],['foul',1],['sleeper',1],['ringer',1],['arrow',2]],crossers:[['runaway',2],['fuse',1],['arrow',1],['quick',2],['echo',1],['runaway',1],['lantern',1],['spare',1]]};
function labRender(){$('labLine').innerHTML='You have just won the league with one of these racks. Every pin that crossed the red line on the way is down there.';
  $('labRack').innerHTML=Object.keys(GRACKS).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.rack===k}"><span>${GRACKS[k].show.map(t=>`<img src="${bigPin(40,t,[]).cv.toDataURL()}" alt="">`).join('')}</span>${GRACKS[k].name}</button>`).join('');}
function labOpen(){try{const d=JSON.parse(LSX.getItem('advten-lab-pick')||'null');if(d&&GRACKS[d.rack])LABPICK={rack:d.rack};}catch(e){}labRender();$('labSheet').hidden=false;}
$('labRack').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK.rack=b.dataset.k;labRender();}});
function labStart(at){try{LSX.setItem('advten-lab-pick',JSON.stringify(LABPICK));}catch(e){}$('labSheet').hidden=true;newRun(6);stage=stageOf(run.game);setChrome(stage);if(at==='win'){if(BOSS)showIntro();return;}
  if(at==='cut'){gfOpen();return;}const c0=typeof GODCUT;GFNOCUT=true;gfOpen();GFNOCUT=false;if(at==='eye'){g.frame=GF.EYE;for(let i=0;i<GF.EYE;i++){g.frames[i].balls.push(i?120:60);g.frames[i].marks.push('3');}for(const p of g.pins)if(!(p.item&&p.item.rot))p.v=48;godAct(8);gfGather();}}
let GFNOCUT=false;
// the ending without having to win it
function labEnd(){labStart('eye');g.gath=null;g.pins=[];g.hitEye=true;g.frame=9;g.frames[9].balls.push(run.target);g.frames[9].marks.push('X');for(const w of gfTake(3))gfHome(w);GFS.dead=-1e5;g.toastT=0;g.toastHold=false;g.mode='over';endGame();}
$('labEnd').addEventListener('click',labEnd);
$('labGo').addEventListener('click',()=>labStart('cut'));$('labWin').addEventListener('click',()=>labStart('win'));$('labFight').addEventListener('click',()=>labStart('fight'));$('labEye').addEventListener('click',()=>labStart('eye'));
// in the lab, the champions screen's button is another go at the god
$('champAgain').addEventListener('click',e=>{if(run&&run.god19){e.stopImmediatePropagation();egStop();$('champ').hidden=true;labOpen();}},true);
// the god's face wherever a boss has one: the same eye as the fight's
addEventListener('DOMContentLoaded',()=>{for(const k in GLYC)if(/god$/.test(k))delete GLYC[k];const F=n=>{const k=mk(n,n);godEye(k.getContext('2d'),{x:n/2,y:n/2,r:n/2-2,open:1,look:[0,0],hurt:0,t:0,lash:0});return k.toDataURL();},c0=bossCrest,i0=bossIcon;let a,b;bossCrest=k=>k==='god'?a||(a=F(36)):c0(k);bossIcon=k=>k==='god'?b||(b=F(18)):i0(k);if(window.BOSSART)BOSSART.god=F(64);});
