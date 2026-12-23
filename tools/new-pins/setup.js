// ---------- the New pins lab's set-up sheet: up to three new pins to start with, and which new boss comes first ----------
const LABHELP='Tap a pin or a boss to read it. Every shop also has three new pins in it, and the other new bosses come later in the run.';
function labRender(line){$('labPins').innerHTML=NPK.map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.pins.includes(k)}" aria-label="${PINS[k].name}"><img src="${bigPin(40,k,[]).cv.toDataURL()}" alt=""></button>`).join('');
  $('labBoss').innerHTML=NPB.map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.boss===k}"><img src="${bossCrest(k)}" alt="">${BOSSES[k].name}</button>`).join('');$('labLine').innerHTML=line||LABHELP;}
function labOpen(){try{const d=JSON.parse(LSX.getItem('advten-lab-pick')||'null');if(d&&NPB.includes(d.boss))LABPICK={pins:(d.pins||[]).filter(k=>NPK.includes(k)).slice(0,3),boss:d.boss,at:0};}catch(e){}labRender();$('labSheet').hidden=false;}
$('labPins').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,i=LABPICK.pins.indexOf(k);let x='';if(i>=0)LABPICK.pins.splice(i,1);else if(LABPICK.pins.length<3)LABPICK.pins.push(k);else x=' <b>Three is the most.</b>';
  labRender(`<b>${PINS[k].name} · $${PINS[k].cost}</b> ${PINS[k].text(1)}${x}`);});
$('labBoss').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;LABPICK.boss=b.dataset.k;labRender(`<b>${BOSSES[LABPICK.boss].name}</b> ${BOSSUI[LABPICK.boss].rule}`);});
function labStart(at){LABPICK.at=at;try{LSX.setItem('advten-lab-pick',JSON.stringify(LABPICK));}catch(e){}$('labSheet').hidden=true;newRun(6);if(BOSS)showIntro();}
$('labGo').addEventListener('click',()=>labStart(0));$('labBossGo').addEventListener('click',()=>labStart(1));
