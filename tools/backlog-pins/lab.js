// ---------- the backlog pieces' lab: up to three to start with, and where in a run to start. Everything else on the page is the game, with these rules in it ----------
const BPFROM={game1:{name:'Game 1',gi:0,cash:0,pins:[]},game7:{name:'Game 7',gi:6,cash:14,pins:[['quick',1],['lantern',1],['target',1]]},game13:{name:'Game 13',gi:12,cash:20,pins:[['quick',3],['lantern',2],['target',2],['sleeper',2],['anchor',1]]}};
const BPHELP='Tap a piece to read it. Every shop has three of the new pins too.',BPALL=NBK.concat('overkill');let LABPICK={pins:[],from:'game1'};
const bpInfo=k=>k==='overkill'?`<b>Overkill · $${GEAR[k].cost} gear</b> ${GEAR[k].text}`:`<b>${PINS[k].name} · $${PINS[k].cost}</b> ${PINS[k].text(1)}`;
function labRender(line){$('labPins').innerHTML=BPALL.map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.pins.includes(k)}" aria-label="${k==='overkill'?'Overkill gear':PINS[k].name}">${k==='overkill'?`<img class="gr" src="${gicon(k,44)}" alt="">`:`<img src="${bigPin(40,k,[]).cv.toDataURL()}" alt="">`}</button>`).join('');
  $('labFrom').innerHTML=Object.keys(BPFROM).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.from===k}">${BPFROM[k].name}</button>`).join('');$('labLine').innerHTML=line||BPHELP;}
function labOpen(){try{const d=JSON.parse(LSX.getItem('advten-lab-pick')||'null');if(d&&BPFROM[d.from])LABPICK={pins:(d.pins||[]).filter(k=>BPALL.includes(k)).slice(0,3),from:d.from};}catch(e){}labRender();$('labSheet').hidden=false;}
$('labPins').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,i=LABPICK.pins.indexOf(k);let x='';if(i>=0)LABPICK.pins.splice(i,1);else if(LABPICK.pins.length<3)LABPICK.pins.push(k);else x=' <b>Three is the most.</b>';labRender(bpInfo(k)+x);});
$('labFrom').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK.from=b.dataset.k;labRender();}});
function labRun(){try{LSX.setItem('advten-lab-pick',JSON.stringify(LABPICK));}catch(e){}$('labSheet').hidden=true;const K=BPFROM[LABPICK.from];TIPHOLD=true;newRun(6);TIPHOLD=false;run.game=K.gi;run.cash=(run.cash||0)+K.cash;
  K.pins.forEach(([t,l],i)=>{run.rack[[4,7,0,3,8][i]]=Object.assign(newItem(t),{lv:l});});LABPICK.pins.forEach((k,i)=>{if(k==='overkill')takeGear(run,k);else run.rack[[5,1,9][i]]=newItem(k);});
  stage=stageOf(run.game);fx=null;setChrome(stage);startGame();run.seen.push('backlog pieces lab: '+(LABPICK.pins.join(' ')||'none')+', from '+K.name);if(BOSS)showIntro();saveRun('aim');}
$('labGo').addEventListener('click',labRun);
