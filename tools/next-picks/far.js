// How many points a finished rack makes in a whole game with no boss (27 December, for Keep going after the last game). The first two racks are from runs in the league Sheet, at random spots.
// usage: node tools/next-picks/far.js 0,1,2,3,4   (which racks); 16 games each
const E=require('../tournament/engine');E({fast:true,nl:8}).then(({play,info,errs})=>{const K=n=>{const k=Object.keys(info.pins).filter(k=>info.pins[k].n===n+' pin'||info.pins[k].n===n);if(!k.length)throw n;return k[k.length-1];};
const R=(a,up)=>a.map(([n,l,n2,l2])=>[K(n),up?3:l].concat(n2?[K(n2),up?3:l2]:[]));
const won=[['Lantern',3],['Echo',1],['Encore',3],['Pennant',1,'Shield',1],['Collection plate',1,'Shield',1],['Charity',3],['Mirror',2],['Quick growth',2,'Head start',1],['Open frame',3,'Lantern',1],['Foul line',2,'Shield',1]];
const lost13=[['Fuse',1,'Mirror',1],['Quick growth',1],['Quick growth',1,'Doubles',1],['Foul line',1,'Shield',1],['Collection plate',1,'Echo',1],['Glass',1,'Quick growth',1],['Kingpin',1],['Piggy bank',2,'Parachute',2],['Mirror',1],['Quick growth',2]];
const B={'won run, as it finished':[R(won),['stand']],'won run, every pin at level 3':[R(won,1),['stand']],'won run, level 3 and four gear':[R(won,1),['stand','headline','night','hothouse']],'run lost at game 13, as it finished':[R(lost13),[]],'$68 breaker':[[['Lucky',2],['Foul line',2],['Tall',2,'Bomb',2]].map(([n,l,n2,l2])=>[K(n),l].concat(n2?[K(n2),l2]:[])),['stand','rush']]};
let sd=5;const r=()=>(sd=sd*16807%2147483647)/2147483647;const only=process.argv[2].split(',');
for(const [n,[P,g]] of Object.entries(B).filter((_,i)=>only.includes(''+i))){const t=[];for(let s=0;s<16;s++){const o=[...Array(10).keys()].sort(()=>r()-.5);t.push(play({pins:P.map((p,i)=>[o[i],...p]),gear:g},1000+s*7919,17,{full:true}).t);}t.sort((a,b)=>a-b);console.log(n,'| worst',t[0],'quarter',t[4],'middle',t[8],'best',t[15],'mean',Math.round(t.reduce((a,b)=>a+b)/16));}
process.exit();});
