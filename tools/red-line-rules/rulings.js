// The rulings, in the order they are shown (two at most). if: what has to be picked; any: at least one of these; not: none of these.
// holds(r, S) must be true of every crossing the ruling is shown for (r from engine.js), so a rule change in the game fails the test instead of leaving a wrong sentence.
// Wording: plain full sentences, no colons (Josh, December 2026).
const FREE=['dwood','breakaway'],DEAR=['overtime','foul'],RATE=['overtime','foul','steep','short','soft'],N={dwood:'Piggy bank',breakaway:'Parachute',overtime:'Overtime',foul:'The Foul line',steep:'The Steep toll'};
const R=[];const add=(o)=>R.push(Object.assign({any:[],not:[]},o));
const run=r=>r.x==='runaway',paid=r=>r.x==='plain'||r.x==='regular';
// the Steep toll goes through the free crossings
for(const f of FREE){
  add({if:[f,'steep','deepnet'],for:paid,say:`The Steep toll ignores the ${N[f]}, but the mitt still catches the pin.`,holds:r=>r.cost===0&&r.mitt===1});
  add({if:[f,'steep'],not:['deepnet'],for:paid,say:`The Steep toll charges you even while the ${N[f]} is standing.`,holds:r=>r.cost>=60});}
// Runaway
add({if:['runaway'],any:RATE,for:run,say:'A Runaway crossing isn’t a cost, so nothing here changes what you gain.',holds:r=>r.cost===-20});
add({if:['runaway','deepnet'],for:run,say:'A Runaway doesn’t use up the mitt.',holds:r=>r.cost===-20&&r.mitt===0});
add({if:['runaway','dwood'],for:run,say:'A Runaway gains you its value, and the Piggy bank gets it too.',holds:r=>r.cost===-20&&r.fed===20});
add({if:['runaway','breakaway'],not:['oneway','bare'],for:run,say:'A Runaway gains you its value and still comes back at half.',holds:r=>r.cost===-20&&r.back===8});
add({if:['runaway','fuse'],for:run,say:'If the Runaway and the Fuse are paired on one pin, you still gain its value.',holds:(r,S,x)=>x.paired===-20});
// Fuse
add({if:['fuse'],any:RATE,for:r=>r.x==='fuse',say:'A Fuse always crosses for free.',holds:r=>r.cost===0});
add({if:['fuse','deepnet'],for:r=>r.x==='fuse',say:'A Fuse doesn’t use up the mitt.',holds:r=>r.cost===0&&r.mitt===0});
add({if:['fuse','dwood'],for:r=>r.x==='fuse',say:'If you knocked pins down, the Fuse doubles the Piggy bank first. Then its own value goes in.',holds:(r,S,x)=>r.fed===20&&x.fuseBank===4*2*2+20});
// what gets in the way of a free crossing, and what doesn't
for(const f of FREE)for(const d of DEAR)add({if:[f,d],not:['steep'],for:paid,say:`${N[d]} can’t charge you while the ${N[f]} is standing.`,holds:r=>r.cost===0});
for(const f of FREE)add({if:[f,'deepnet'],not:['steep'],for:paid,say:'The mitt isn’t used up, because the crossing was already free.',holds:r=>r.cost===0&&r.mitt===0});
add({if:['breakaway','oneway'],for:()=>true,say:'The Parachute can’t bring it back in a One way game.',holds:r=>r.back===0});
add({if:['breakaway','bare'],for:()=>true,say:'The Parachute can’t raise what it comes back worth in a Bare rack game.',holds:r=>r.back===1});
add({if:['deepnet'],any:RATE,not:FREE,for:paid,say:'The mitt takes the whole cost, however big it is.',holds:r=>r.cost===0&&r.mitt===1});
add({if:['deepnet'],for:paid,not:FREE,say:'If more pins cross than it has catches left, it takes the costliest first.',holds:(r,S,x)=>x.dearest});
// for each crossing, its rulings; the multiplying line is worked out from the game's own number
const times={2:'twice',3:'three times',4:'four times',6:'six times',9:'nine times',18:'eighteen times',1.5:'one and a half times',.5:'half'};
function linesFor(S,rows,x){const out=[],bad=[];
  for(const o of R){if(!o.if.every(k=>S.includes(k))||o.any.length&&!o.any.some(k=>S.includes(k))||o.not.some(k=>S.includes(k)))continue;
    for(const r of rows.filter(o.for)){if(!o.holds(r,S,x))bad.push(S.join('+')+' · '+r.x+' · '+o.say);if(!out.includes(o.say))out.push(o.say);}}
  const r=rows.find(paid);if(r&&r.cost>0&&S.filter(k=>RATE.includes(k)).length>1){const t=r.cost/20;if(t!==1&&!times[t])bad.push(S.join('+')+' · no words for '+t);out.push(t===1?'These two cancel out, so you pay its normal value.':`The costs multiply, so you pay ${times[t]} its value.`);}
  return{lines:out.slice(0,2),bad};}
module.exports={R,linesFor};
