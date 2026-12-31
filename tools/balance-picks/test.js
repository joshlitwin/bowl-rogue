// The rules Josh picked on 30 December (labs/balance-picks/), proved on scoreAdv() and advance(), and that the league keeps the old ones until TN_PICKSFROM.   node tools/balance-picks/test.js
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),vc=new VirtualConsole();let bad=0;vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message)){bad++;console.log('ERR',e.message);}});
const W=new JSDOM(fs.readFileSync(__dirname+'/../../labs/first-run-guide/index.html','utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.fetch=()=>new Promise(()=>{})},url:'https://x.test/labs/first-run-guide/?mute=1&fr=off'}).window,ev=s=>W.eval(s);
setTimeout(()=>{const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'PASS':'FAIL',n,c?'':JSON.stringify(x));};
ev(`saveRun=()=>{};newRun(6);run.gear={};window.P=(spec)=>spec.map(([t,v,l,by,k,c],i)=>{const it=newItem(t||'plain');it.lv=l||1;const p=mkPin(c===undefined?(i%4)*2-3:c,k===undefined?Math.floor(i/4):k,v,it);p.down=true;p.by=by||'ball';p.ord=i+1;return p});
window.SC=(f,l,gear)=>{const r=scoreAdv(P(f),P(l),gear||{},{ball:3});return{pts:r.pts,notes:r.notes}};window.AD=(f,l,gear)=>{let s=7;const F=P(f),L=P(l);L.forEach(p=>p.down=false);const r=scoreAdv(F,L,gear||{},{ball:3});const st=advance(L,F,()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},3,Object.assign(ruleCtx(r.strike),{gear:gear||{},burnt0:new Set(),rake1:new Set(),brake:false,rush:false}));return{fresh:st.fresh.map(p=>p.v),kept:st.kept.map(p=>[p.v,p.k])}};BOSS=null;`);
const S=(f,l,g)=>JSON.parse(ev(`JSON.stringify(SC(${JSON.stringify(f)},${JSON.stringify(l)},${JSON.stringify(g||{})}))`)),A=(f,l,g)=>JSON.parse(ev(`JSON.stringify(AD(${JSON.stringify(f)},${JSON.stringify(l)},${JSON.stringify(g||{})}))`));
const n=(k,v)=>Array.from({length:k},()=>['plain',v]);let x;
const all=old=>{const T=old?'league: ':'';
x=S([['crown',2],['plain',16],...n(4,1)],n(2,1));ok(T+'Crown with 5 others: best pin twice',x.notes.includes('Crown +16')===!old,x);
x=S([['crown',2,2],['plain',16],...n(4,1)],n(2,1));ok(T+'Crown level 2: 3 times',x.notes.includes('Crown +32')===!old,x);
x=S([['crown',2],['plain',16],...n(3,1)],n(2,1));ok(T+'Crown with 4 others: nothing',!x.notes.some(q=>/Crown/.test(q)),x);
x=S([['crown',2],['plain',128],...n(4,1)],n(2,1));ok(T+'Crown stops at 75',x.notes.includes('Crown +75')===!old,x);
x=S(n(4,3),[['wreath',1]]);ok(T+'Wreath alone',x.notes.includes('Wreath +12'),x);
x=S(n(4,3),[['wreath',1],['plain',1]]);ok(T+'Wreath with one other',x.notes.includes('Wreath +12')===!old,x);
x=S(n(4,3),[['wreath',1],['plain',1],['plain',1]]);ok(T+'Wreath with two others: nothing',!x.notes.some(q=>/Wreath/.test(q)),x);
x=S([['messenger',5],...n(9,1)],[['plain',1]]);ok(T+'Share: every pin with it scores its value',x.notes.includes('Share +36')===!old,x);
x=S([['messenger',32],...n(9,1)],[['plain',1]]);ok(T+'Share stops at 48',x.notes.includes('Share +48')===!old,x);x=S([['messenger',32,2],...n(9,1)],[['plain',1]]);ok(T+'Share level 2 stops at 96',x.notes.includes('Share +96')===!old,x);
x=S([['messenger',1],...n(5,4)],[['plain',1]]);ok(T+'Share never lowers',!x.notes.some(q=>/Share/.test(q)),x);
for(const [c,v] of [[3,0],[4,8],[15,24],[40,32]]){const y=ev(`run.cash=${c};(()=>{const L=P([['prize',1]]),ctx={};L[0].down=false;const pl=P([['quick',32]]);pl[0].down=false;const o={};const st=advance(L.concat(pl),[],()=>.5,3,{gear:{},brake:false});return Math.max(...st.kept.map(p=>p.v))})()`);ok(T+'Prize fund holding $'+c+': limit '+(32+v),y===32+(old?Math.min(32,8*Math.floor(c/5)):v),y);}
ok(T+'Re-spot and Turkey '+(old?'still sold':'out'),ev("pinSold('respot')&&pinSold('turkey')")===old&&(old||ev("!pinSold('respot')&&!pinSold('turkey')")));
ev("run.bosses=['single','quota','fine','side','pick','bare'];BOSS=BOSSES.single;run.game=2");x=S([['echo',4,1,'ball',0,0],['plain',4,1,'ball',0,1]],[['plain',1]]);const y=x.pts;ok(T+'Single count '+(old?'cancels':'halves')+' the bonus',old?y===8:y>8&&x.notes.some(q=>/Single count −/.test(q)),x);
ok(T+'Single count card',/half/.test(ev("bossText('single',2)"))===!old,ev("bossText('single',2)"));
ev("BOSS=BOSSES.shuffle");let front=0;for(let i=0;i<12;i++){const k=JSON.parse(ev(`(()=>{let s=${i*99+1};const L=P([['plain',2,1,'',0,-3],['plain',16,1,'',0,1],['plain',3,1,'',2,0],['plain',1,1,'',4,2]]);L.forEach(p=>p.down=false);const st=advance(L,[],()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},3,{gear:{}});return JSON.stringify(st.kept.map(p=>[p.v,p.k]))})()`));const b=k.reduce((a,q)=>q[0]>a[0]?q:a);if(b[1]===Math.max(...k.map(q=>q[1])))front++;}
ok(T+'Shuffle: best pin nearest the red line',old?front<12:front===12,front);ev("BOSS=null");};
all(false);
x=A(n(7,8),n(3,1),{rebound:true});ok('Rebound on 7 pins',x.fresh.every(v=>v===4),x);x=A(n(6,8),n(3,1),{rebound:true});ok('not on 6',x.fresh.every(v=>v===1),x);x=A(n(5,8),[],{rebound:true});ok('Rebound on a small strike, doubled by the strike',x.fresh.every(v=>v===8),x);
x=S([['plain',1,1,'ball'],['plain',1,1,'pin'],['plain',1,1,'pin']],[['plain',1]],{livewood:true});ok('Light pins +4 for two',x.pts===7,x);
x=S([['doubles',4],['crown',16],...n(5,2)],[['plain',1]]);ok('Doubles repeats Crown',x.notes.includes('Doubles: Crown +16'),x);ev("BOSS=BOSSES.single;run.game=2;run.bosses=['single','quota','fine','side','pick','bare']");x=S([['doubles',4],['crown',16],...n(5,2)],[['plain',1]]);ok('and Single count halves both',x.pts===30+16,x);ev("BOSS=null");
x=S([['messenger',33],['messenger',32,3],...n(8,1)],[['plain',1]]);ok('two Shares: the one that pays most',x.notes.includes('Share +144'),x);
x=JSON.parse(ev(`(()=>{const o={rack:['wreath','plain','messenger'].map(k=>newItem(k))};run.rack=o.rack.concat(Array.from({length:7},()=>newItem('plain')));return JSON.stringify(['wreath','messenger'].map(k=>{const m=mixOf({it:newItem(k)});return m&&m.say}))})()`));ok('a second Wreath or Share says it adds nothing',x.every(q=>/don’t add up/.test(q||'')),x);
ok('Gutter guard $3',ev("GEAR.guard.cost")===3);ok('no Turkey deed',ev("!WALL.some(w=>w.id==='turk')"));
ev("run.night='2026-12-31'");all(true);ev("run.night='2027-01-01'");all(false);
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0);},900);
