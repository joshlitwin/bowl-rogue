// Echo and Charity, paid from where they stood or from where they landed (23 December, Josh: "run bots to decide"): whole games on the same seeds, with pins of like price beside them
// and the builds most likely to break. usage: PAGE=copy.html node tools/tournament/reach.js part of [seeds=24] > rows.jsonl
const [part,of,N]=[+process.argv[2],+process.argv[3],+(process.argv[4]||24)];
const L1=[[4,'quick',1],[7,'lantern',1]],L2=[[4,'quick',2],[7,'lantern',1],[0,'target',1],[3,'sleeper',1]],L3=[[4,'quick',3],[7,'lantern',2],[0,'target',2],[3,'sleeper',2],[8,'anchor',2]],SPOT=[5,6,9,1],J=[];
for(const [b,gi,P,lv] of [['level 1',6,L1,1],['level 2',12,L2,2],['level 3',15,L3,3]]){J.push([b,'(none)',gi,P]);for(const k of ['echo','ringer','arrow','foul','twin','spare','encore'])J.push([b,k,gi,P,k,lv]);}
const B=(n,gi,p,g)=>J.push(['build',n,gi,p,null,0,g]);
B('late rack',15,L3);B('Echo 3 + Tall 3',15,[[4,'echo',3,'tall',3],[7,'glass',3],[8,'quick',3],[3,'lantern',3]]);B('  same, no Echo',15,[[4,'tall',3],[7,'glass',3],[8,'quick',3],[3,'lantern',3]]);
B('Echo 3 + Bomb 3',15,L3.concat([[5,'echo',3,'bomb',3]]));B('  same, no Echo',15,L3.concat([[5,'bomb',3]]));
B('Echo 3 + Doubles 3',15,L3.concat([[5,'echo',3],[6,'doubles',3]]));B('  same, no Echo',15,L3.concat([[6,'doubles',3]]));
B('Echo 3 + Encore 3 + Doubles 3',15,L3.concat([[5,'echo',3,'encore',3],[6,'doubles',3]]));B('  same, no Echo',15,L3.concat([[5,'encore',3],[6,'doubles',3]]));
B('two Echo 3',15,L3.concat([[5,'echo',3],[1,'echo',3]]));
B('Charity 3 + Tall 3',15,[[4,'ringer',3,'tall',3],[7,'glass',3],[8,'quick',3],[3,'lantern',3]]);B('Charity 3 + Anchors',15,L3.concat([[5,'ringer',3],[6,'anchor',3],[9,'anchor',3]]));B('  same, no Charity',15,L3.concat([[6,'anchor',3],[9,'anchor',3]]));
B('Charity 3 + Echo 3',15,L3.concat([[5,'ringer',3],[6,'echo',3]]));B('Charity 3 + Doubles 3',15,L3.concat([[5,'ringer',3],[6,'doubles',3]]));
require('./engine')({fast:true,nl:8}).then(({play,errs})=>{J.forEach(([b,n,gi,P,k,lv,gear],i)=>{if(i%of!==part||i<+(process.env.FROM||0))return;const pts=[],best=[];for(let s=0;s<N;s++){const r=play({pins:k?P.concat([[SPOT[s%4],k,lv]]):P,gear:gear||[]},1000+s*7919,gi);pts.push(r.t);best.push(r.best);}
  console.log(JSON.stringify({i,b,n,pts,best:Math.max(...best)}));});if(errs.length)console.error(errs.slice(0,2));process.exit(0);});
