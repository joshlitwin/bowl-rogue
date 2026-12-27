// ---------- the Counter pin boss's lab: which marking rule, and which boss game with a rack to suit it (the bot test's racks). Everything else on the page is the game ----------
const CPRACKS={game3:{name:'Game 3',gi:2,pins:[[4,'quick',1]]},game12:{name:'Game 12',gi:11,pins:[[4,'quick',2],[7,'lantern',1],[0,'target',1],[3,'sleeper',1]]},game15:{name:'Game 15',gi:14,pins:[[4,'quick',3],[7,'lantern',2],[0,'target',2],[3,'sleeper',2],[8,'anchor',2]]}};
const CPRULES={each:'A new pin every frame',again:'One pin, then another two frames after it falls',once:'One pin, once a game'};
let LABPICK={rule:'each',rack:'game12'};
function labRender(){$('labRule').innerHTML=Object.keys(CPRULES).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.rule===k}">${CPRULES[k]}</button>`).join('');
  $('labRack').innerHTML=Object.keys(CPRACKS).map(k=>`<button type="button" data-k="${k}" aria-pressed="${LABPICK.rack===k}"><span>${CPRACKS[k].pins.slice(0,3).map(p=>`<img src="${bigPin(40,p[1],[]).cv.toDataURL()}" alt="">`).join('')}</span>${CPRACKS[k].name}</button>`).join('');}
function labOpen(){try{const d=JSON.parse(LSX.getItem('advten-lab-pick')||'null');if(d&&CPRULES[d.rule]&&CPRACKS[d.rack])LABPICK=d;}catch(e){}labRender();$('labSheet').hidden=false;}
for(const [id,key] of [['labRule','rule'],['labRack','rack']])$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){LABPICK[key]=b.dataset.k;labRender();}});
function labRun(){try{LSX.setItem('advten-lab-pick',JSON.stringify(LABPICK));}catch(e){}$('labSheet').hidden=true;const K=CPRACKS[LABPICK.rack],L=Math.floor(K.gi/3);TIPHOLD=true;newRun(6);TIPHOLD=false;
  const old=run.bosses.indexOf('counter');if(old>=0)run.bosses[old]=run.bosses[L];run.bosses[L]='counter';run.cmode=LABPICK.rule;run.game=K.gi;for(const [i,t,l] of K.pins)run.rack[i]=Object.assign(newItem(t),{lv:l});
  stage=stageOf(run.game);fx=null;setChrome(stage);startGame();run.seen.push('counter pin lab: '+CPRULES[LABPICK.rule]+', '+K.name);if(BOSS)showIntro();}
$('labGo').addEventListener('click',labRun);
