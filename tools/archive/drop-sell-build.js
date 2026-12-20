var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/drop-sell/index.html (the Drop lab) from the game, labs/advancing-ten-pin/index.html, by exact replacements.
// Each patch must match exactly once, or the build stops; run it again after the game's shop changes: node tools/drop-sell-build.js
// The lab's four settings are retired (9 December): Josh picked Lands under your finger, Sell on the card, Gear beside the balls and Section labels
// off, and those are now the game's own behaviour. What is left is the game's shop on tools/counter-fixture.js's stock with the Results log
// (one line per drag: what was held, what was under the finger, where it landed) and New shop, for playtests of the shop as it now is.
// The game's own storage (advten-*, pinrun-*, piecelab-*) is kept in memory in the lab, so it never touches the real game's run or progress;
// the lab's Results log is localStorage 'dropsell-log'. docs/design/drop-sell/README.md has the history.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
let s=fs.readFileSync(path.join(root,'labs/advancing-ten-pin/index.html'),'utf8');
const FIXTURE=require('./counter-fixture.js');
function rep(a,b,n){const c=s.split(a).length-1;if(c!==(n||1))throw new Error('patch matched '+c+' times: '+a.slice(0,120));s=s.split(a).join(b);}

// ---------- the page: title, storage kept in memory, no tab lock, no progress gate, tips or coach ----------
rep('<title>Temperance Lanes</title>','<title>Drop lab · Temperance Lanes</title>');
rep('</head>',`<script>
// Drop lab: the game's own storage lives in memory only
(function(){const MEM=new Map(),re=/^(advten-|pinrun-|piecelab-)/,P=Storage.prototype,g=P.getItem,st=P.setItem,rm=P.removeItem;
  P.getItem=function(k){return re.test(k)?(MEM.has(k)?MEM.get(k):null):g.call(this,k);};
  P.setItem=function(k,v){if(re.test(k)){MEM.set(k,String(v));return;}return st.call(this,k,v);};
  P.removeItem=function(k){if(re.test(k)){MEM.delete(k);return;}return rm.call(this,k);};})();
</script>
</head>`);
rep("const PQ=TQ.get('progress'),","const PQ=TQ.get('progress')||'off',");
rep("(function tipsLoad(){const q=TQ.get('tips');","(function tipsLoad(){const q=TQ.get('tips')||'off';");
rep("COACHQ=TQ.get('coach');","COACHQ=TQ.get('coach')||'off';");
rep("window.addEventListener('storage',e=>{if(e.key==='advten-tab'&&e.newValue&&e.newValue!==TAB)lockOut();});","/* the lab never locks against the game in another tab */");
// the shop's left button opens the lab's log; its right button deals a new shop
rep('<button id="shopNew" type="button">New run</button>','<button id="shopNew" type="button">⚙ Lab</button>');
rep("$('shopNew').addEventListener('click',e=>{const b=e.currentTarget;","$('shopNew').addEventListener('click',e=>{if(window.DSLAB){DSLAB.open();return;}const b=e.currentTarget;");
rep("if(was){skipAsk=false;shopNewAsk=false;$('shopNew').textContent='New run';","if(was){skipAsk=false;shopNewAsk=false;$('shopNew').textContent='⚙ Lab';");
rep("if(!skipAsk){const bo=bossOf(n1());$('shopNext').innerHTML=","if(window.DSLAB){$('shopNext').innerHTML='<span class=\"nx\">New shop</span>';}else if(!skipAsk){const bo=bossOf(n1());$('shopNext').innerHTML=");
rep("$('shopNext').addEventListener('click',e=>{if(!skipAsk&&","$('shopNext').addEventListener('click',e=>{if(window.DSLAB){DSLAB.newShop();return;}if(!skipAsk&&");
rep("$('shopUndo').addEventListener('click',()=>{if(ANIM)ANIM.finish();if(shopUndo())return;","$('shopUndo').addEventListener('click',()=>{if(ANIM)ANIM.finish();if(shopUndo())return;dsAdd('undo','');");
rep("$('shopReroll').addEventListener('click',()=>{if(ANIM)ANIM.finish();const why=shopReroll();","$('shopReroll').addEventListener('click',()=>{if(ANIM)ANIM.finish();const c0=2+run.rerolls,why=shopReroll();dsAdd('reroll',why?'refused ('+why+')':'$'+c0);");

// ---------- the Results log: one line per drag, the card's Sell ----------
rep("function up(e){const d=D;if(!d||e.pointerId!==d.pid)return;D=null;d.el.classList.remove('press');\n  if(!d.on){if(d.k!=='ring')showCard(d);else ringRead(d);return;}\n  const tEnd=performance.now();\n  if(e.type==='pointercancel'){back(d,tEnd,true);return;}\n  if(d.tgt&&!d.tgt.bad)drop(d,tEnd);else back(d,tEnd,false);}",
  "function up(e){const d=D;if(!d||e.pointerId!==d.pid)return;D=null;d.el.classList.remove('press');\n"
  +"  if(!d.on){if(d.k!=='ring')showCard(d);else ringRead(d);return;}\n"
  +"  const tEnd=performance.now(),held=heldDesc(d);\n"
  +"  if(e.type==='pointercancel'){back(d,tEnd,true);dsDrag(d,held,'cancelled');return;}\n"
  +"  if(d.tgt&&!d.tgt.bad)drop(d,tEnd);else back(d,tEnd,false);dsDrag(d,held);}\n"
  +"// what was held, in words, for the log\n"
  +"function heldDesc(d){const o=offerOf(d);if(o)return(d.k==='pow'?'power':d.k)+' '+(d.k==='pin'?pinName(o.t):d.k==='pow'?POWERS[o.t].name:o.name)+' $'+o.cost;\n"
  +"  return d.k==='rack'?'your '+SLOTN[d.i]+' ('+pinName(run.rack[d.i].t)+')':'power '+POWERS[d.ringK].name+' from your '+SLOTN[d.i];}\n"
  +"// what is under the finger at a point: a rack pin's body or spot, or which part of the shop\n"
  +"function underFinger(x,y){const i=pinUnder(x,y);if(i!=null){return SLOTN[i]+(y>L.spots[i].y-12?' (its spot)':' (its body)');}\n"
  +"  const inb=(r)=>r&&r.w&&inR({l:r.x,t:r.y,r:r.x+r.w,b:r.y+r.h},x,y);\n"
  +"  if(inb(L.deck))return 'rack floor';if(inb(L.scene))return 'counter';if(inb(L.head))return 'top bar';if(inb(L.foot))return 'buttons';return 'off the shop';}\n"
  +"function dsDrag(d,held,how){const t=d.tgt,u=underFinger(d.px,d.py),ui=pinUnder(d.px,d.py);\n"
  +"  const on=!t?'nothing':(t.kind==='spot'?SLOTN[t.i]:'your '+t.slot+' place')+' ['+t.label+']';\n"
  +"  const res=how||(!t?'back, nothing bought':t.bad?'refused ('+t.bad+')':d.why&&d.why!=='ok'?'refused ('+d.why+')':t.label+' done');\n"
  +"  const off=t&&t.kind==='spot'&&ui!=null&&ui!==t.i?' | NOT the pin under the finger':'';\n"
  +"  dsAdd('drag','held: '+held+' | let go: on '+u+' ('+Math.round(d.px)+','+Math.round(d.py)+') | landed: '+on+' | '+res+off);}");
rep("function drop(d,tEnd){const t=d.tgt,o=offerOf(d),dupe=o&&(d.k==='pin'||d.k==='pow')&&dupeOf(o)?o:null,why=commit(d,t);",
  "function drop(d,tEnd){const t=d.tgt,o=offerOf(d),dupe=o&&(d.k==='pin'||d.k==='pow')&&dupeOf(o)?o:null,why=commit(d,t);d.why=why||'ok';");
rep("  RSEL={i:d.i,j:d.ringJ};rings(true);","  RSEL={i:d.i,j:d.ringJ};rings(true);dsAdd('card','opened '+POWERS[k].name+' on your '+SLOTN[d.i]);");
rep("  b.onclick=()=>{const i=d.i;if(shopSellPow(i,d.ringJ))return;",
  "  b.onclick=()=>{const i=d.i,why=shopSellPow(i,d.ringJ);dsAdd('sell','on the card: '+POWERS[k].name+' from your '+SLOTN[i]+' | '+(why?'refused ('+why+')':'Sell · +$'+sellVal(k)+' done'));if(why)return;");
rep("function showShop(){COUNTER.show();}","function showShop(){COUNTER.show();}\nfunction dsAdd(kind,text){if(window.DSLOG)DSLOG.add(kind,text);}");

// ---------- the lab: the log sheet, New shop ----------
const LAB=fs.readFileSync(path.join(__dirname,'drop-sell-lab.html'),'utf8').replace('/*FIXTURE*/',()=>JSON.stringify(FIXTURE));
rep('</body>',LAB+'\n</body>');
const out=path.join(root,'labs/archive/drop-sell/index.html');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,s);
console.log('wrote',path.relative(root,out),s.length,'bytes');
