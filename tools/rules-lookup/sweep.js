// Finds surprising pairs across the whole game. For every two pins, gear, bosses and game conditions it plays the same random balls four ways (neither, one, the other, both) through the
// game's own scoreAdv() and advance(), and asks whether one stops, flips or multiplies what the other does. usage: node tools/rules-lookup/sweep.js [BALLS] > out.txt (ONLY=fuse,rush for pairs with those; SAME=1 for two of the same pin) ; JSON in /tmp/tl-sweep.json
// Not covered: anything decided by the balls and pins hitting each other (Bomb's blast, Shield, Bolted rack, Mop bucket, One side), money, or more than one frame (Holdover, Lock-in, Early bird).
const path=require('path'),fs=require('fs'),pp=require(process.env.PUPPETEER||'/opt/npm-tools/node_modules/puppeteer'),N=+process.argv[2]||160;
(async()=>{const b=await pp.launch({headless:'new',protocolTimeout:9e5,args:['--no-sandbox','--allow-file-access-from-files']}),p=await b.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.respond({status:404,body:''}):r.continue());await p.goto('file://'+path.join(__dirname,'../../labs/first-run-guide/index.html')+'?mute=1&frame=off&progress=off');await new Promise(r=>setTimeout(r,2500));
const out=await p.evaluate((N,W)=>{let s=1;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;},pick=a=>a[Math.floor(R()*a.length)],T=[],keepB=BOSS,cash0=run.cash,cond0=run.cond,game0=run.game;
 for(const k in PINS)if(k!=='plain'&&pinSold(k)&&!PINS[k].gone)T.push(['pin',k]);for(const k of ['overtime','stand','hothouse','rebound','rush','deepnet','headline','night','seedb','brake'])if(GEAR[k]&&!GEAR[k].gone)T.push(['gear',k]);
 for(const k of ['short','sweep','quota','flat','cold','pick','ceil','steep','single','oneway','bare'])T.push(['boss',k]);for(const k in CONDS)if(k!=='warm')T.push(['cond',k]);
 const spots=lk=>{const o=[];for(let k=0;k<=lk;k++)for(let c=-3;c<=3;c++)if(((c+k)%2+2)%2===1)o.push([c,k]);return o;};run.cash=20;run.game=8;
 const board=()=>{const S=spots(3),P=[];while(P.length<10&&S.length){const i=Math.floor(R()*S.length),[c,k]=S.splice(i,1)[0];P.push({c,k,v:pick([1,2,2,4,4,8,8,16,32]),r:R()});}
   const m=pick(['strike','some','some','some','miss','one']);P.forEach((q,i)=>{q.down=m==='strike'||m==='some'&&q.r<.5||m==='one'&&i===(R()<.5?0:1)&&!P.some(x=>x.down);});if(m==='some'&&R()<.6)P.forEach(q=>{if(q.k===3)q.k=4;});return{P,f:pick([2,3,4,5,6,7]),seed:Math.floor(R()*1e9),hit:pick([0,1,2])};};
 let bad=new Set();
 const play=(B,A,C)=>{const on=[A,C].filter(Boolean),bk=on.find(x=>x[0]==='boss'),ck=on.find(x=>x[0]==='cond');BOSS=bk?Object.assign({k:bk[1]},BOSSES[bk[1]]):null;run.cond=ck?ck[1]:null;const gear={};on.filter(x=>x[0]==='gear').forEach(x=>gear[x[1]]=true);run.gear=gear;
   const lk=LK(),items=B.P.map((q,i)=>newItem(i===0&&A&&A[0]==='pin'?A[1]:i===1&&C&&C[0]==='pin'?C[1]:'plain'));const pins=B.P.map((q,i)=>{const x=mkPin(q.c,Math.min(q.k,lk),q.v,items[i]);x.v=q.v;return x;});
   const fell=[],left=[];pins.forEach((x,i)=>{if(B.P[i].down){x.down=true;fell.push(x);}else left.push(x);});fell.forEach((x,i)=>{x.ord=i+1;if(i<=B.hit)x.by='ball';else{x.by='pin';x.byP=fell[(i-1)%(B.hit+1)];}});
   let sd=B.seed;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
   const r=scoreAdv(fell,left,gear,{gutter:false,chain:0,ball:B.f,max:12,cashLeft:4,saveLeft:4,gutLeft:2});
   const st=advance(left,fell,rnd,B.f,Object.assign(ruleCtx(r.strike),{burnt0:new Set(),burn:false,rake1:new Set(),netUsed:false,tollUsed:0,toll:gear.deepnet?3:0,brake:!!gear.brake,rush:!!gear.rush,misses:0,held:0,respotUsed:0,forf:0}));
   const by=new Map(st.pins.map(q=>[q.item,q])),fr=new Set(st.fresh.map(q=>q.item));let grow=0,back=0,rows=0;items.forEach(it=>{const q=by.get(it);if(!q)return;if(fr.has(it))back+=q.v;else{grow+=q.v;rows+=q.k;}});
   return[r.score,-st.cost,grow,back,rows];};
 const CH=['score','crossing','standing pins','returning pins','advance'],res=[];
 const ONLY=W.only;for(let i=0;i<T.length;i++)for(let j=i;j<T.length;j++){const A=T[i],C=T[j];if(i===j?A[0]!=='pin':W.same)continue;if(ONLY&&!ONLY.includes(A[1])&&!ONLY.includes(C[1]))continue;if(['boss','cond'].includes(A[0])&&['boss','cond'].includes(C[0]))continue;
   const S=[0,1].map(()=>CH.map(()=>({n:0,none:0,flip:0,a:0,b:0,x:0,w:0})));let ex=null;
   for(let n=0;n<N;n++){const B=board();let m;try{m=[play(B,null,null),play(B,A,null),play(B,null,C),play(B,A,C)];}catch(e){bad.add(A[1]+'+'+C[1]+' '+e.message);continue;}
     CH.forEach((c,h)=>{for(const d of [0,1]){const al=d?m[2][h]-m[0][h]:m[1][h]-m[0][h],wi=d?m[3][h]-m[1][h]:m[3][h]-m[2][h],q=S[d][h];if(al){q.n++;q.a+=al;q.b+=wi;if(!wi)q.none++;else if(Math.sign(wi)!==Math.sign(al))q.flip++;}else if(wi)q.w++;}});}
   for(const d of [0,1])CH.forEach((c,h)=>{const q=S[d][h];if(q.n<5&&q.w<5)return;res.push({x:(d?C:A)[1],kx:(d?C:A)[0],y:(d?A:C)[1],ky:(d?A:C)[0],c,n:q.n,none:q.n?q.none/q.n:0,flip:q.n?q.flip/q.n:0,ratio:q.a?q.b/q.a:0,wakes:q.w});});}
 BOSS=keepB;run.cash=cash0;run.cond=cond0;run.game=game0;return{T,res,bad:[...bad]};},N,{only:process.env.ONLY?process.env.ONLY.split(','):null,same:!!process.env.SAME});
await b.close();fs.writeFileSync('/tmp/tl-sweep.json',JSON.stringify(out));const n=out.T.length;console.log(n+' things, '+out.res.length+' effects, errors '+errs.length+' '+out.bad.slice(0,5).join(' | '));
const show=(t,f,k)=>{const L=out.res.filter(f).sort(k);console.log('\n## '+t+' ('+L.length+')');for(const r of L)console.log(`${r.x} with ${r.y} | ${r.c} | ${r.n} balls, nothing ${Math.round(r.none*100)}%, flips ${Math.round(r.flip*100)}%, ×${r.ratio.toFixed(2)}, wakes ${r.wakes}`);};
show('stopped',r=>r.n>=8&&r.none>=.75,(a,b)=>b.none-a.none||a.x.localeCompare(b.x));show('turned round',r=>r.n>=8&&r.flip>=.4,(a,b)=>b.flip-a.flip);show('much stronger',r=>r.n>=8&&r.none<.75&&r.ratio>=2.5,(a,b)=>b.ratio-a.ratio);})().catch(e=>{console.error(e);process.exit(1);});
