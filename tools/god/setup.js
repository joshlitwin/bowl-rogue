// ---------- the last game's set-up sheet: which god, and one of three finished racks ----------
const NPB=['godline','godfaces','godtake'];
const GRACKS={__RACKS__};
function labRender(){$('labBoss').innerHTML=NPB.map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.boss===k}"><img src="${bossCrest(k)}" alt="">${BOSSES[k].name}</button>`).join('');$('labLine').innerHTML=BOSSUI[LABPICK.boss].short;
  $('labRack').innerHTML=Object.keys(GRACKS).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.rack===k}"><span>${GRACKS[k].show.map(t=>`<img src="${bigPin(40,t,[]).cv.toDataURL()}" alt="">`).join('')}</span>${GRACKS[k].name}</button>`).join('');}
function labOpen(){try{const d=JSON.parse(LSX.getItem('advten-lab-pick')||'null');if(d&&NPB.includes(d.boss)&&GRACKS[d.rack])LABPICK={boss:d.boss,rack:d.rack};}catch(e){}labRender();$('labSheet').hidden=false;}
$('labBoss').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK.boss=b.dataset.k;labRender();}});
$('labRack').addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK.rack=b.dataset.k;labRender();}});
function labStart(){try{LSX.setItem('advten-lab-pick',JSON.stringify(LABPICK));}catch(e){}$('labSheet').hidden=true;newRun(6);showIntro();}
$('labGo').addEventListener('click',labStart);
