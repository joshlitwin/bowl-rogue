// The shop half of the human-like players. One list of the things a person can do at the counter, each described the same way whether it comes from a saved
// log (shoplog.js, to learn from) or from a live run (player.js, to choose). Runs inside the game's page.
window.SHK=['pin on a plain spot','level up','pair','replace','gear','reroll','leave','merge two of your own','pair two of your own'];
window.shopActs=()=>{const A=[],R=run.rack,P=R.filter(it=>!rulesOf(it).length).length,cash=run.cash,N=window.SHB||0,g=run.game/18,own=new Set(R.flatMap(it=>rulesOf(it).map(r=>r.k)));
 const add=(k,o)=>A.push(Object.assign({k,cost:0,t:'',p:'',lv:0,P,cash,N,g,own:0,tier:''},o));
 (run.pinOffers||[]).forEach((o,oi)=>{if(!o||o.bought||o.prize)return;let plain=false;const b={oi,t:o.t,cost:o.cost,tier:PINS[o.t].tier||'c',own:own.has(o.t)?1:0};
  R.forEach((it,i)=>{const v=pairVerdict(o.t,it);if(v.bad)return;
   if(v.verb==='Buy'){if(!plain&&cash>=o.cost){plain=true;add(0,{...b,i:-1});}return;}
   if(v.verb==='Level up'){if(cash>=o.cost)add(1,{...b,i,lv:lvOf(it,o.t)+1,p:it.t2?(it.t===o.t?it.t2:it.t):''});return;}
   if(v.verb==='Pair'){if(cash>=o.cost)add(2,{...b,i,p:it.t,lv:LVL(it)});if(cash+replBack(it)>=o.cost)add(3,{...b,i,p:it.t,lv:LVL(it),repl:1});return;}
   if(cash+replBack(it)>=o.cost)add(3,{...b,i,p:it.t,lv:LVL(it)+(it.lv2||1)});});});
 for(const o of gearOffers())if(o&&!o.bought&&cash>=o.cost)add(4,{go:o,t:'gear:'+o.t,cost:o.cost});
 const rc=rerollAt(run.rerolls||0);if(cash>=rc&&!run.night)add(5,{cost:rc,lv:run.rerolls||0});add(6,{});
 for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b){const m=rackMerge(a,b);if(!m)continue;if(m.verb==='Level up')add(7,{i:b,a,lv:m.to,t:m.k});else if(a<b)add(8,{i:b,a,t:R[a].t,p:R[b].t,lv:R[a].lv||1});}
 return A;};
// numbers for one action; shopfit.py learns one weight for each, plus a small one for each pin's name and each pin paired onto
window.SHF=['plain spot','plain spot, few left','level up','level up, later game','to level 3','pair','pair, later game','pair while plain spots remain','replace','replace, plain spots remain','gear','gear, later game','reroll','reroll, cash left','reroll, again','leave','leave, cash left','leave, after buying','merge two of your own','pair two of your own','cost','uncommon','rare','a second copy','level of the pin paired onto','pair two of your own, plain spots remain'];
window.shopVec=a=>{const k=a.k,c=(a.cash-a.cost)/10,q=x=>x?1:0,pl=a.P/10;return[q(k===0),k===0?1-pl:0,q(k===1),k===1?a.g:0,k===1&&a.lv>=3?1:0,q(k===2),k===2?a.g:0,k===2?pl:0,q(k===3),k===3?pl:0,q(k===4),k===4?a.g:0,q(k===5),k===5?Math.min(3,c):0,k===5?a.lv:0,q(k===6),k===6?Math.min(3,a.cash/10):0,k===6?Math.min(4,a.N)/4:0,q(k===7),q(k===8),k<5?a.cost/10:0,k<4&&a.tier==='u'?1:0,k<4&&a.tier==='r'?1:0,k===0?a.own:0,k===2?a.lv-1:0,k===8?pl:0];};
window.shopDo=(a,spot)=>{let r;if(a.k===0)r=shopPlacePin(a.oi,spot);else if(a.k<4)r=shopPlacePin(a.oi,a.i,a.k===3&&a.repl);else if(a.k===4)r=shopBuyGear(a.go);else if(a.k===5)r=shopReroll();else if(a.k>6)r=shopRackPair(a.a,a.i);if(a.k!==5)window.SHB=(window.SHB||0)+1;return r;};
