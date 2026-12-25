// ---- the lab's own sheet: any alley's arrival, or a run with them in place ----
const ARRNAMES=Object.fromEntries(Object.keys(LOOKS.byId).map(k=>[k,LOOKS.byId[k].alley||LOOKS.byId[k].name]));let ARRHINT=false;
function arrSheetOpen(){$('arrGrid').innerHTML=Object.keys(ARRNAMES).map(k=>`<button type="button" data-k="${k}" style="background-image:url(${BDART[k]?BDART[k].steps[0]:''})"${ARR.has(k)?'':' disabled'}><span>${ARRNAMES[k]}</span></button>`).join('');$('arrSheet').hidden=false;}
// puts the game at an alley, so the lane an arrival ends on is that alley's own
let ARRQUIET=false;
function arrAt(id,L){ARRQUIET=true;try{arrAt0(id,L);}finally{ARRQUIET=false;}}
function arrAt0(id,L){const st=STAGES.find(s=>(LOOKS[s]||[]).includes(id));L=L===undefined?1:L;newRun(6);LVS[L]=STAGES.indexOf(st);run.lv=LVS.slice();lookOf(THEME[st]);run.looks[L]=id;run.game=L*3;startGame();$('intro').hidden=true;stage=st;fx=null;setChrome(st);g.toast=null;g.toastT=0;board();topBar();}
$('arrGrid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.k;arrAt(id);$('arrSheet').hidden=true;requestAnimationFrame(()=>arrShow({id,name:ARRNAMES[id],hint:ARRHINT,done:()=>setTimeout(arrSheetOpen,900)}));});
$('arrHint').addEventListener('click',e=>{ARRHINT=!ARRHINT;e.currentTarget.setAttribute('aria-pressed',ARRHINT);});
$('arrPlay').addEventListener('click',()=>{$('arrSheet').hidden=true;clearSave();newRun(6);});
// for the tools: any moment of any arrival, with the alley's real lane under it
window.ARRLAB={ids:()=>Object.keys(ARR.S),lanes:{},lane(id){if(!this.lanes[id]){arrAt(id);draw();const k=document.createElement('canvas');k.width=180;k.height=300;k.getContext('2d').drawImage(cv,0,0,180,300);this.lanes[id]=k;}return this.lanes[id];},frame(id,t,H,o){const k=document.createElement('canvas');k.width=180;k.height=H||360;ARR.draw(id,k.getContext('2d'),t,Object.assign({name:ARRNAMES[id],lane:this.lane(id)},o));return k;}};
// a new run starts by getting there. The league goes straight to its lane
{const nr0=newRun;newRun=function(){const r=nr0.apply(this,arguments);if(!ARRQUIET&&!BOTPAGE&&run&&run.game===0&&!run.night&&!tnOn())arrive();return r;};}
// from the start screen (?play=1): the saved run, or a new one
addEventListener('load',()=>{const q=new URLSearchParams(location.search);if(!q.has('play')){arrSheetOpen();return;}if(run&&run.game===0&&g.frame===0&&!g.frames[0].balls.length&&!run.night&&$('shop').hidden){$('lenSheet').hidden=true;arrive();}});
let VISAT=0;$('arrVis').addEventListener('click',()=>{const G=[3,9,15][Math.floor(VISAT/2)%3];ARRQUIET=true;newRun(6);ARRQUIET=false;run.game=G;run.rs=(VISAT%2)<<G;VISAT++;if(!visTop()){const it=run.rack[0]=Object.assign(newItem('tall'),{lv:1,t2:'echo',lv2:1});run.top={};topAdd(it,441);}visit(G,()=>{});});   // the six, one after another
