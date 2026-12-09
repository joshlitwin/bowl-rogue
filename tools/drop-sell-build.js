// Builds labs/drop-sell/index.html (the Drop lab, 8 December) from the game, labs/advancing-ten-pin/index.html, by exact replacements.
// Each patch must match exactly once, or the build stops; run it again after the game's shop changes: node tools/drop-sell-build.js
// The lab opens straight into the Pro shop counter on tools/counter-fixture.js's shop, with four settings read from the URL
// (?drop=today|finger|short&sell=chute|finger|card&gear=shelf|balls&labels=off|on), else the last ones picked in the lab, else today's.
// The game's own storage (advten-*, pinrun-*, piecelab-*) is kept in memory in the lab, so it never touches the real game's run or progress;
// the lab's Results log is localStorage 'dropsell-log', its settings 'dropsell-set'. docs/design/drop-sell/README.md says what each setting does.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
let s=fs.readFileSync(path.join(root,'labs/advancing-ten-pin/index.html'),'utf8');
const FIXTURE=require('./counter-fixture.js');
function rep(a,b,n){const c=s.split(a).length-1;if(c!==(n||1))throw new Error('patch matched '+c+' times: '+a.slice(0,120));s=s.split(a).join(b);}

// ---------- the page: title, storage kept in memory, settings, no tab lock, no progress gate, tips or coach ----------
rep('<title>Temperance Lanes</title>','<title>Drop lab · Temperance Lanes</title>');
rep('</head>',`<script>
// Drop lab: the four settings (URL first, then the last picked here, then today's); the game's own storage lives in memory only
(function(){const OPTS={drop:['today','finger','short'],sell:['chute','finger','card'],gear:['shelf','balls'],labels:['off','on']};
  let saved={};try{saved=JSON.parse(localStorage.getItem('dropsell-set')||'{}')||{};}catch(e){}
  const q=new URLSearchParams(location.search),DS={};
  for(const k in OPTS){const v=q.get(k);DS[k]=OPTS[k].includes(v)?v:OPTS[k].includes(saved[k])?saved[k]:OPTS[k][0];}
  window.DS=DS;window.DSOPTS=OPTS;
  const MEM=new Map(),re=/^(advten-|pinrun-|piecelab-)/,P=Storage.prototype,g=P.getItem,st=P.setItem,rm=P.removeItem;
  P.getItem=function(k){return re.test(k)?(MEM.has(k)?MEM.get(k):null):g.call(this,k);};
  P.setItem=function(k,v){if(re.test(k)){MEM.set(k,String(v));return;}return st.call(this,k,v);};
  P.removeItem=function(k){if(re.test(k)){MEM.delete(k);return;}return rm.call(this,k);};})();
</script>
</head>`);
rep("const PQ=TQ.get('progress'),","const PQ=TQ.get('progress')||'off',");
rep("(function tipsLoad(){const q=TQ.get('tips');","(function tipsLoad(){const q=TQ.get('tips')||'off';");
rep("COACHQ=TQ.get('coach');","COACHQ=TQ.get('coach')||'off';");
rep("window.addEventListener('storage',e=>{if(e.key==='advten-tab'&&e.newValue&&e.newValue!==TAB)lockOut();});","/* the lab never locks against the game in another tab */");
// the shop's left button opens the lab's settings; its right button deals a new shop
rep('<button id="shopNew" type="button">New run</button>','<button id="shopNew" type="button">⚙ Lab</button>');
rep("$('shopNew').addEventListener('click',e=>{const b=e.currentTarget;","$('shopNew').addEventListener('click',e=>{if(window.DSLAB){DSLAB.open();return;}const b=e.currentTarget;");
rep("if(was){skipAsk=false;shopNewAsk=false;$('shopNew').textContent='New run';","if(was){skipAsk=false;shopNewAsk=false;$('shopNew').textContent='⚙ Lab';");
rep("if(!skipAsk){const bo=bossOf(n1());$('shopNext').innerHTML=","if(window.DSLAB){$('shopNext').innerHTML='<span class=\"nx\">New shop</span>';}else if(!skipAsk){const bo=bossOf(n1());$('shopNext').innerHTML=");
rep("$('shopNext').addEventListener('click',e=>{if(!skipAsk&&","$('shopNext').addEventListener('click',e=>{if(window.DSLAB){DSLAB.newShop();return;}if(!skipAsk&&");
rep("$('shopUndo').addEventListener('click',()=>{if(ANIM)ANIM.finish();if(shopUndo())return;","$('shopUndo').addEventListener('click',()=>{if(ANIM)ANIM.finish();if(shopUndo())return;dsAdd('undo','');");
rep("$('shopReroll').addEventListener('click',()=>{if(ANIM)ANIM.finish();const why=shopReroll();","$('shopReroll').addEventListener('click',()=>{if(ANIM)ANIM.finish();const c0=2+run.rerolls,why=shopReroll();dsAdd('reroll',why?'refused ('+why+')':'$'+c0);");

// ---------- the counter's layout: no chute unless Sell is the chute; the gear case on the pin shelf or beside the balls; a line for labels ----------
rep("const TRZ=small?24:26,PILLZ=24,SLAB=15,TAG=18;","const TRZ=small?24:26,PILLZ=24,SLAB=15,TAG=18,LBLH=DS.labels==='on'?12:0;");
rep("const frontH=3+TAG+14+dishH+6;","const frontH=3+TAG+14+LBLH+dishH+6;");
rep("l.dishY=l.tagY+TAG+14;","l.dishY=l.tagY+TAG+14+LBLH;l.lblY=l.tagY+TAG+2;");
rep("const side=small?5:6,gap=small?5:6,CW=small?50:54,GWc=K.gear?(small?68:72):0;\n  const PC=Math.floor((rw0-2*side-(K.gear?2:1)*gap-CW-GWc)/3);l.PC=PC;",
  "const GT=K.gear&&DS.gear==='shelf',CH=DS.sell==='chute';\n  const side=small?5:6,gap=small?5:6,CW=CH?(small?50:54):0,GWc=GT?(small?68:72):0;\n  const PC=Math.floor((rw0-2*side-((GT?1:0)+(CH?1:0))*gap-CW-GWc)/3);l.PC=PC;");
rep("l.caseR=K.gear?{x:x0+3*PC+gap,y:l.slabTop+3-caseH,w:GWc,h:caseH}:null;\n  const chX=K.gear?l.caseR.x+GWc+gap:x0+3*PC+gap,chW=rx0+rw0-side-chX,chH=small?56:62;\n  l.sell={x:chX,y:l.slabTop+3-chH,w:chW,h:chH};",
  "l.caseR=GT?{x:x0+3*PC+gap,y:l.slabTop+3-caseH,w:GWc,h:caseH}:null;\n  const chX=GT?l.caseR.x+GWc+gap:x0+3*PC+gap,chW=rx0+rw0-side-chX,chH=small?56:62;\n"
  +"  // the Sell box by your finger: over the buttons, right under the rack, while a power is held; Sell on the card: none\n"
  +"  l.sell=CH?{x:chX,y:l.slabTop+3-chH,w:chW,h:chH}:DS.sell==='finger'?{x:l.foot.x,y:l.foot.y-4,w:l.foot.w,h:l.footH+4}:{x:0,y:0,w:0,h:0};");
rep("const BC=small?54:56,BW=K.balls?2*BC+(small?6:8):0,dishW=rw0-2*side-(K.balls?gap+BW:0);",
  "const GB=K.gear&&DS.gear==='balls',BC=GB?(small?46:48):(small?54:56),GC=GB?(small?54:56):0,RK=K.balls||GB,BW=RK?(K.balls?2*BC:0)+GC+(small?6:8):0,dishW=rw0-2*side-(RK?gap+BW:0);l.GB=GB;l.BC=BC;");
rep("const bx0=x0+dishW+gap;l.brack=K.balls?{x:bx0,y:l.dishY,w:BW,h:dishH}:null;",
  "const bx0=x0+dishW+gap;l.brack=RK?{x:bx0,y:l.dishY,w:BW,h:dishH}:null;l.gearX=GB?ev(bx0+(small?3:4)+(K.balls?2*BC:0)+GC/2):null;");

// ---------- the pieces: the gear beside the balls; the labels ----------
rep("if(K.gear){const o=run.gearOffer,r=l.caseR,cx=r.x+r.w/2;","if(K.gear&&l.caseR){const o=run.gearOffer,r=l.caseR,cx=r.x+r.w/2;");
rep("if(K.balls){const r=l.brack;c+=`<i class=\"rail\" style=\"left:${r.x+2}px;top:${l.railY}px;width:${r.w-4}px;height:12px\"></i>`;\n    for(let i=0;i<2;i++){",
  "if(l.brack){const r=l.brack;c+=`<i class=\"rail\" style=\"left:${r.x+2}px;top:${l.railY}px;width:${r.w-4}px;height:12px\"></i>`;\n    for(let i=0;i<(K.balls?2:0);i++){");
rep("c+=`<span class=\"nm${poor?' poor':''}\" style=\"left:${cx-29}px;top:${l.bnameY}px;width:58px\">${ballName(o.t)}</span>`;",
  "c+=`<span class=\"nm${poor?' poor':''}${l.GB?' tight':''}\" style=\"left:${cx-29}px;top:${l.bnameY}px;width:58px\">${ballName(o.t)}</span>`;");
rep("      h+=plateH(cx,l.dish.y-10,o.cost,poor?'poor':'','ball'+i);}}",
  "      h+=plateH(cx,l.dish.y-10,o.cost,poor?'poor':'','ball'+i);}\n"
  +"    // the gear beside the balls (Drop lab): standing on the same rail, its name under it, its price on the dish's line\n"
  +"    if(l.GB){const o=run.gearOffer,cx=l.gearX;L.gearPc=null;c+=`<i class=\"cup${!o||o.bought?' empty':''}\" style=\"left:${cx-17}px;top:${l.railY-4}px;width:34px;height:10px\"></i>`;\n"
  +"      if(o&&!o.bought){const poor=run.cash<o.cost,nm=GEAR[o.t].name,gy=l.railY+6-(gearBottom(o.t)+1)*2;L.gearPc={x:cx-26,y:gy};\n"
  +"        c+=`<span class=\"nm${poor?' poor':''}\" style=\"left:${cx-32}px;top:${l.bnameY}px;width:64px\">${nm.replace(' ','<br>')}</span>`;\n"
  +"        h+=pcH('gear',0,cx-26,gy,52,52,imgH(gearFine(o.t),26,26,2),(anim?' reroll-side':'')+(poor?' poor':''),`${o.name}, $${o.cost}`);\n"
  +"        h+=plateH(cx,l.dish.y-10,o.cost,poor?'poor':'','gear0');}}}");
rep("  $('scChrome').innerHTML=c;$('scPieces').innerHTML=h;fitTags();fitGearTag();}",
  "  // section labels (Drop lab, Josh: \"Labels seem to make sense\"): small, plain, the dim chalk; never over a price or a name\n"
  +"  if(DS.labels==='on'){const lb=(x,y,t,cls)=>`<span class=\"dslab${cls?' '+cls:''}\" style=\"left:${Math.round(x)}px;top:${Math.round(y)}px\">${t}</span>`,ly=l.ledgeY-14;\n"
  +"    const nT=trophies(),tR=nT?(l.rw0>300?12:10)+2*(nT*11+(nT-1)*4)+l.rx0:0;   // past the trophies at the strip's left end\n    c+=lb(Math.max((l.pinX[0]+l.pinX[2])/2,tR+22),ly,'Pins','mid');if(l.caseR)c+=lb(l.caseR.x+l.caseR.w/2,ly,'Gear','mid');\n"
  +"    c+=lb(l.dish.x+6,l.lblY,'Powers');if(K.balls&&l.brack)c+=lb(l.brack.x+6,l.lblY,'Balls');if(l.GB)c+=lb(l.gearX-l.BC/2+3,l.lblY,'Gear');\n"
  +"    if(!run.hook&&K.balls)c+=lb(l.ballSlot.x,l.ballSlot.y-17,'Your ball','mid ondeck');\n"
  +"    if(!gearOwned().length&&K.gear)c+=lb(l.shelfX+l.shelfW/2,l.shelfY-19,'Your gear','mid ondeck');}\n"
  +"  $('scChrome').innerHTML=c;$('scPieces').innerHTML=h;fitTags();fitGearTag();}");
rep("if(kk==='gear'&&L.caseR)return","if(kk==='gear'&&L.GB)return L.gearPc?r(L.gearPc.x,L.gearPc.y,52,52):null;if(kk==='gear'&&L.caseR)return");
// Reroll dims when it costs more than the cash (Josh agreed, 8 December)
rep("rb.innerHTML=`<span><i class=\"ro\">⟳</i> Reroll</span>","rb.classList.toggle('poor',run.cash<rc);rb.innerHTML=`<span><i class=\"ro\">⟳</i> Reroll</span>");
// the chute shown only as the chute; the Sell box by your finger stays hidden until a power is held
rep("SH.classList.toggle('narrow',l.W<375);}","SH.classList.toggle('narrow',l.W<375);SELL.classList.toggle('zone',DS.sell==='finger');SELL.classList.toggle('off',DS.sell==='card');}");

// ---------- the drag: where a drop lands ----------
rep("function follow(x,y){const d=D;return{x:Math.round(x-d.w/2),y:Math.round(y-LIFT-(d.hot==='base'?d.h:d.h/2))};}",
  "// Drop lab: how far above the finger the held piece is drawn. Today 36 px; Short lift 12 (and it lands there);\n"
  +"// Lands under your finger: a pin's base 16 px up, other pieces just clear of the fingertip (the target follows the finger itself)\n"
  +"function liftOf(d){return DS.drop==='short'?12:DS.drop==='finger'?(d.hot==='base'?16:8):LIFT;}\n"
  +"function follow(x,y){const d=D;return{x:Math.round(x-d.w/2),y:Math.round(y-liftOf(d)-(d.hot==='base'?d.h:d.h/2))};}");
rep("  if(d.k==='ring'){const s=l.sell;SP.push({kind:'sell',x:s.x+s.w/2,y:s.y+s.h/2,rect:{l:s.x-8,t:s.y-8,r:s.x+s.w+8,b:s.y+s.h+8}});}}",
  "  if(d.k==='ring'&&DS.sell==='chute'){const s=l.sell;SP.push({kind:'sell',x:s.x+s.w/2,y:s.y+s.h/2,rect:{l:s.x-8,t:s.y-8,r:s.x+s.w+8,b:s.y+s.h+8}});}\n"
  +"  if(d.k==='ring'&&DS.sell==='finger'){const s=l.sell;SP.push({kind:'sell',zone:true,x:s.x+s.w/2,y:s.y+s.h/2,rect:{l:s.x-4,t:s.y-10,r:s.x+s.w+4,b:s.y+s.h+40}});}}");
rep("function pickSpot(){const h={x:D.px,y:D.py-LIFT},cur=D.tgt;let best=null,bd=1e9;\n  for(const s of SP){let dd;\n    if(s.rect){if(h.x>=s.rect.l&&h.x<=s.rect.r&&h.y>=s.rect.t&&h.y<=s.rect.b)dd=s.kind==='sell'?-1:0;else continue;}",
  "// a rack pin's drawn body and its foot, box px (for Lands under your finger, and for the log's \"finger on\")\n"
  +"function bodyR(i,m){const s=L.spots[i];return{l:s.x-PW/2-m,r:s.x+PW/2+m,t:s.y-PHT+4-m,b:s.y+10+m};}\n"
  +"const inR=(r,x,y)=>x>=r.l&&x<=r.r&&y>=r.t&&y<=r.b;\n"
  +"// the pin under the finger: its body or its spot, the front-most where two overlap (exact first, then 6 px of slack, then the nearest within 18 px)\n"
  +"function pinUnder(x,y,ok){const sp=L.spots.map((s,i)=>i).filter(i=>run.rack[i]&&(!ok||ok(i))).sort((a,b)=>L.spots[b].y-L.spots[a].y);\n"
  +"  for(const m of [0,6])for(const i of sp)if(inR(bodyR(i,m),x,y))return i;\n"
  +"  let best=-1,bd=18;for(const i of sp){const r=bodyR(i,0),dd=Math.hypot(Math.max(r.l-x,0,x-r.r),Math.max(r.t-y,0,y-r.b));if(dd<bd){bd=dd;best=i;}}return best<0?null:best;}\n"
  +"function pickFinger(){const x=D.px,y=D.py;\n"
  +"  for(const s of SP)if(s.rect&&inR(s.rect,x,y))return s;\n"
  +"  const ok=new Set(SP.filter(s=>s.kind==='spot').map(s=>s.i)),i=pinUnder(x,y,i=>ok.has(i));return i==null?null:SP.find(s=>s.kind==='spot'&&s.i===i);}\n"
  +"function pickSpot(){if(DS.drop==='finger')return pickFinger();const h={x:D.px,y:D.py-liftOf(D)},cur=D.tgt;let best=null,bd=1e9;\n  for(const s of SP){let dd;\n"
  +"    if(s.zone&&inR(s.rect,D.px,D.py)){dd=-1;}   // the Sell box by your finger: the finger or the piece over it\n"
  +"    else if(s.rect){if(h.x>=s.rect.l&&h.x<=s.rect.r&&h.y>=s.rect.t&&h.y<=s.rect.b)dd=s.kind==='sell'?-1:0;else continue;}");
// the top bar says plainly where it can go when the piece is over nothing it can drop on (the name and price stay while it is near where it was lifted)
rep("function heldName(d){","function idleText(d){if(Math.hypot(d.px-d.x0,d.py-d.y0)<40)return heldName(d);\n"
  +"  if(DS.sell==='chute'&&d.k!=='ring'&&L.sell.w&&inR({l:L.sell.x,t:L.sell.y,r:L.sell.x+L.sell.w,b:L.sell.y+L.sell.h},d.px,d.py-liftOf(d)))return 'Sell takes powers only';\n"
  +"  return d.k==='ball'||d.k==='gear'?'Drop it on your rack':d.k==='rack'?'Drop it on another pin':d.k==='ring'&&DS.sell!=='card'?'Drop it on a pin, or Sell':'Drop it on a pin';}\n"
  +"function heldName(d){");
rep("  const s=pickSpot();if((s||null)!==(d.tgt?d.tgt.s:null)){d.tgt=judge(s);d.changes++;preview(d.tgt);}",
  "  const s=pickSpot();if((s||null)!==(d.tgt?d.tgt.s:null)){d.tgt=judge(s);d.changes++;preview(d.tgt);}\n"
  +"  else if(!d.tgt&&d.on){const tx=idleText(d);if(tx!==d.idle){d.idle=tx;readout(null,tx);}}");
rep("  readout(t,heldName(d));drawOv();}","  d.idle=t?null:idleText(d);readout(t,t?heldName(d):d.idle);drawOv();}");
// the Sell box's words
const sellTxt="SELL.textContent=sellTxt()";
rep("SELL.classList.remove('on');SELL.textContent='Sell';PVTOP.style.display='none';","SELL.classList.remove('on');"+sellTxt+";PVTOP.style.display='none';");
rep("if(t.kind==='sell'){SELL.classList.add('on');SELL.textContent=t.price;}}","if(t.kind==='sell'){SELL.classList.add('on');SELL.textContent=DS.sell==='finger'?'Sell '+t.price:t.price;}}");
rep("readout(null);SELL.classList.remove('on');SELL.textContent='Sell';});}","readout(null);SELL.classList.remove('on');SELL.classList.remove('up');SELL.textContent='Sell';});}");
rep("readout(null);SELL.classList.remove('on');SELL.textContent='Sell';T.end=performance.now();","readout(null);SELL.classList.remove('on');SELL.classList.remove('up');SELL.textContent='Sell';T.end=performance.now();");
rep("  cacheSpots();holdOn(d);drawOv();readout(null,heldName(d));",
  "  if(d.k==='ring'&&DS.sell==='finger'){SELL.classList.add('up');SELL.textContent='Sell +$'+sellVal(d.ringK);}\n  cacheSpots();holdOn(d);drawOv();readout(null,heldName(d));");
rep("const rackEl=i=>","const sellTxt=()=>DS.sell==='finger'&&D&&D.k==='ring'?'Sell +$'+sellVal(D.ringK):'Sell';\nconst rackEl=i=>");
rep("function clearHeld(){if(HELD)HELD.remove();","function clearHeld(){SELL.classList.remove('up');if(HELD)HELD.remove();");

// ---------- the Results log: one line per drag ----------
rep("function up(e){const d=D;if(!d||e.pointerId!==d.pid)return;D=null;d.el.classList.remove('press');\n  if(!d.on){if(d.k!=='ring')showCard(d);else ringRead(d);return;}\n  const tEnd=performance.now();\n  if(e.type==='pointercancel'){back(d,tEnd,true);return;}\n  if(d.tgt&&!d.tgt.bad)drop(d,tEnd);else back(d,tEnd,false);}",
  "function up(e){const d=D;if(!d||e.pointerId!==d.pid)return;D=null;d.el.classList.remove('press');\n"
  +"  if(!d.on){if(d.k!=='ring')showCard(d);else if(DS.sell==='card')ringInfo(d.i,d.ringJ);else ringRead(d);return;}\n"
  +"  const tEnd=performance.now(),held=heldDesc(d);\n"
  +"  if(e.type==='pointercancel'){back(d,tEnd,true);dsDrag(d,held,'cancelled');return;}\n"
  +"  if(d.tgt&&!d.tgt.bad)drop(d,tEnd);else back(d,tEnd,false);dsDrag(d,held);}\n"
  +"// what was held, in words, for the log\n"
  +"function heldDesc(d){const o=offerOf(d);if(o)return(d.k==='pow'?'power':d.k)+' '+(d.k==='pin'?pinName(o.t):d.k==='pow'?POWERS[o.t].name:o.name)+' $'+o.cost;\n"
  +"  return d.k==='rack'?'your '+SLOTN[d.i]+' ('+pinName(run.rack[d.i].t)+')':'power '+POWERS[d.ringK].name+' from your '+SLOTN[d.i];}\n"
  +"// what is under the finger at a point: a rack pin's body or spot, or which part of the shop\n"
  +"function underFinger(x,y){const i=pinUnder(x,y);if(i!=null){return SLOTN[i]+(y>L.spots[i].y-12?' (its spot)':' (its body)');}\n"
  +"  const inb=(r)=>r&&r.w&&inR({l:r.x,t:r.y,r:r.x+r.w,b:r.y+r.h},x,y);\n"
  +"  if(DS.sell!=='card'&&inb(L.sell))return 'Sell';if(inb(L.deck))return 'rack floor';if(inb(L.scene))return 'counter';if(inb(L.head))return 'top bar';if(inb(L.foot))return 'buttons';return 'off the shop';}\n"
  +"function dsDrag(d,held,how){const t=d.tgt,u=underFinger(d.px,d.py),ui=pinUnder(d.px,d.py);\n"
  +"  const on=!t?'nothing':(t.kind==='spot'?SLOTN[t.i]:t.kind==='slot'?'your '+t.slot+' place':'Sell')+' ['+t.label+']';\n"
  +"  const res=how||(!t?'back, nothing bought':t.bad?'refused ('+t.bad+')':d.why&&d.why!=='ok'?'refused ('+d.why+')':t.label+' done');\n"
  +"  const off=t&&t.kind==='spot'&&ui!=null&&ui!==t.i?' | NOT the pin under the finger':'';\n"
  +"  dsAdd('drag','held: '+held+' | let go: on '+u+' ('+Math.round(d.px)+','+Math.round(d.py)+') | landed: '+on+' | '+res+off);}");
rep("function drop(d,tEnd){const t=d.tgt,o=offerOf(d),dupe=o&&(d.k==='pin'||d.k==='pow')&&dupeOf(o)?o:null,why=commit(d,t);",
  "function drop(d,tEnd){const t=d.tgt,o=offerOf(d),dupe=o&&(d.k==='pin'||d.k==='pow')&&dupeOf(o)?o:null,why=commit(d,t);d.why=why||'ok';");

// ---------- Sell on the card: tap one of your pin's powers in its card for its name, rule and Sell (Josh: only after a tap, never a standing menu) ----------
rep("function ringReopen(i,j){","function ringReopen(i,j){if(DS.sell==='card'){ringInfo(i,j);return;}");
rep("function hideCard(){","function ringInfo(i,j){const it=run.rack[i],k=it&&pwOf(it)[j];if(!k||CARD.hidden)return;RSEL={i,j};const was=CARD.querySelector('.ringx');\n"
  +"  CARD.querySelectorAll('.rings .pc').forEach(e=>e.classList.remove('sel'));if(was){was.remove();if(+was.dataset.j===j)return;}\n"
  +"  const v=sellVal(k),x=document.createElement('div');x.className='ringx';x.dataset.j=j;\n"
  +"  x.innerHTML=`<p><b>${POWERS[k].name}</b> ${rich(POWERS[k].text(1))}</p><button type=\"button\" class=\"dsSell\">Sell <b>+$${v}</b></button>`;\n"
  +"  const rg=CARD.querySelector('.rings');rg.after(x);const me=rg.querySelector(`.pc[data-j=\"${j}\"]`);if(me)me.classList.add('sel');dsAdd('card','opened '+POWERS[k].name+' on your '+SLOTN[i]);\n"
  +"  x.querySelector('.dsSell').addEventListener('click',()=>{const why=shopSellPow(i,j);dsAdd('sell','on the card: '+POWERS[k].name+' from your '+SLOTN[i]+' | '+(why?'refused ('+why+')':'Sell · +$'+v+' done'));\n"
  +"    if(why)return;DUPE=null;RSEL=null;render();showCard({k:'rack',i},true);});}\n"
  +"function hideCard(){");
// the lab's view into the counter
rep("return{show,render:()=>{if(!SH.hidden&&L)render();},full,tips:tipShow,flush:()=>{},",
  "return{show,render:()=>{if(!SH.hidden&&L)render();},full,tips:tipShow,flush:()=>{},relayout:()=>{LKEY='';if(!SH.hidden)full();},");
rep("function showShop(){COUNTER.show();}","function showShop(){COUNTER.show();}\nfunction dsAdd(kind,text){if(window.DSLOG)DSLOG.add(kind,text);}");

// ---------- CSS ----------
rep("#shopSell.on::before{background:rgba(0,0,0,.35)}",
  "#shopSell.on::before{background:rgba(0,0,0,.35)}\n"
  +"/* Drop lab: the Sell box by your finger (over the buttons while a power is held), no chute with Sell on the card, the section labels, the card's Sell */\n"
  +"#shopSell.off{display:none}\n"
  +"#shopSell.zone{display:none;place-items:center;padding:0;z-index:70;border:2px dashed var(--chalk);border-radius:8px;background:rgba(0,0,0,.82);color:var(--chalk);font:400 18px/1 var(--display)}\n"
  +"#shopSell.zone::before{display:none}\n"
  +"#shopSell.zone.up{display:grid;animation:dsUp .12s steps(3,end) both}\n"
  +"#shopSell.zone.on{border-style:solid;border-color:var(--accent);background:var(--accent);color:var(--ink);font:500 20px/1 var(--num)}\n"
  +"@keyframes dsUp{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}\n"
  +"#shop .dslab{position:absolute;z-index:9;font:500 11px/12px var(--body);color:var(--dim);letter-spacing:.06em;white-space:nowrap;pointer-events:none}\n"
  +"#shop .dslab.mid{transform:translateX(-50%)}\n"
  +"#shop .dslab.ondeck{color:var(--deck-ink);opacity:.8}\n"
  +"#scHead.held~#scChrome .dslab.ondeck{visibility:hidden}\n"
  +"#shop .nm.tight{font-size:12px;letter-spacing:0}\n"
  +"#shopInfo .ringx{display:flex;gap:8px;align-items:center;margin-top:8px}\n"
  +"#shopInfo .ringx p{flex:1;margin:0}\n"
  +"#shopInfo .dsSell{flex:none;height:36px;padding:0 10px;border-radius:8px;border:2px solid var(--accent);background:var(--accent);color:var(--ink);font:400 15px var(--display);white-space:nowrap}\n"
  +"#shopInfo .dsSell b{font:500 15px var(--num)}\n"
  +"#shopInfo .rings .pc.sel{outline:2px solid var(--chalk);outline-offset:-2px;border-radius:8px}");

// ---------- the lab: settings sheet, Results log, New shop ----------
const LAB=fs.readFileSync(path.join(__dirname,'drop-sell-lab.html'),'utf8').replace('/*FIXTURE*/',()=>JSON.stringify(FIXTURE));
rep('</body>',LAB+'\n</body>');
const out=path.join(root,'labs/drop-sell/index.html');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,s);
console.log('wrote',path.relative(root,out),s.length,'bytes');
