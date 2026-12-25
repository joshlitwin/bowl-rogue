// ---- in the game: an arrival plays before the first game at each alley ----
const ARRSEEN='advten-arrived';
const arrId=()=>{const lk=lookOf(THEME[stageOf(run.game)]);return lk?Object.keys(LOOKS.byId).find(k=>LOOKS.byId[k]===lk):null;};
function arrShow(o){const host=document.createElement('div');host.id='arrive';host.style.cssText='position:fixed;inset:0;z-index:300;background:#0a0604;overflow:hidden;touch-action:none';document.body.appendChild(host);
  host.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ARR.skip();});host.addEventListener('click',e=>e.stopPropagation());
  const lane=document.createElement('canvas');lane.width=180;lane.height=300;try{draw();lane.getContext('2d').drawImage(cv,0,0,180,300);}catch(e){}
  let ended=false;const done=()=>{if(ended)return;ended=true;try{if(typeof ARRSND!=='undefined')ARRSND.stop();}catch(e){}host.remove();o.done&&o.done();};
  ARR.start(Object.assign({begin:()=>{if(typeof ARRSND!=='undefined'&&!still)ARRSND.play(o.id,{brief:o.brief,scene:ARR.S[o.id]});},host,lane,still,rect:()=>cv.getBoundingClientRect(),snd:(n,a)=>{try{if(typeof ARRSND!=='undefined')ARRSND.cue(n,a);}catch(e){}}},o,{done}));}
// a run's first two alleys are only themselves; from the third on, something small may be off
function arrive(then){if(typeof VISITS!=='undefined'&&run&&!run.night&&VISITS[run.game]&&!(run.visits||[]).includes(run.game)&&!(BOTPAGE&&!window.ARRTEST)){const T=[g.toast,g.toastT];g.toast=null;g.toastT=0;visit(run.game,()=>{g.toast=T[0];g.toastT=T[1];arrive0(then);});return;}arrive0(then);}
function arrive0(then){const id=run&&arrId();if(!id||!ARR.has(id)||BOTPAGE&&!window.ARRTEST){then&&then();return;}let seen={};try{seen=JSON.parse(LSX.getItem(ARRSEEN)||'{}');}catch(e){}const L=Math.floor(run.game/3),brief=!!seen[id];seen[id]=(seen[id]||0)+1;try{LSX.setItem(ARRSEEN,JSON.stringify(seen));}catch(e){}
  const T=[g.toast,g.toastT];g.toast=null;g.toastT=0;arrShow({id,name:alleyOf(run.game),brief,hint:L===2||L===4||L===5,done:()=>{if(g.toast===null){g.toast=T[0];g.toastT=T[1];}then&&then();}});}
// whether an arrival plays here: not before a boss, not in the league, not in a new player's very first run (the guide is enough), not for the bots, and only where there is one
const arrOn=()=>typeof ARR!=='undefined'&&!!run&&!run.night&&!run.first&&!BOSS&&!(BOTPAGE&&!window.ARRTEST)&&ARR.has(arrId());
