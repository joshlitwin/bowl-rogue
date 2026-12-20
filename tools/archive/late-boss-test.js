// 17 December (Josh, after the high-difficulty round): Low ceiling, Cold lane and Single count stay in the late boss slots but ease in a run's
// last two levels, so a strong build facing them can still win. Also the round's small fixes: Gutter fine's card and its one line on the ball card,
// Foul line's ×3 on the red line, Brake ignoring taps as a game opens, and Prize fund's higher limits. Through the page's code under jsdom; no touch.
// usage: node tools/late-boss-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
(async()=>{
  const e=open('?guide=off&len=6');await wait(300);
  e(`var P=(c,k,v,t)=>mkPin(c,k,v,{t:t||'plain',lv:1,pw:[]});run.cond=null;run.gear={};var B=k=>{BOSS=k?BOSSES[k]:null;};
     var sc=(F,L)=>{F.forEach(p=>p.down=true);return scoreAdv(F,L,{},{ball:3,max:10});};var at=(n,f)=>{const g0=run.game;run.game=n;try{return f();}finally{run.game=g0;}};`);
  ok('six levels: games 1-12 are not late, 13-15 are the second-to-last level, 16-18 the last',e(`TARGETS.length===18&&at(11,lateB)===0&&at(12,lateB)===1&&at(14,lateB)===1&&at(15,lateB)===2&&at(17,lateB)===2`));
  ok('Low ceiling: 16, 32 from level 4, then 64 and 96 in the last two levels',e(`(B('ceil'),[at(2,ceilOf),at(11,ceilOf),at(14,ceilOf),at(17,ceilOf)].join())`)==='16,32,64,96',e(`[at(2,ceilOf),at(11,ceilOf),at(14,ceilOf),at(17,ceilOf)].join()`));
  ok('Cold lane: ×2, then ×3 and ×4 in the last two levels; its card says so',e(`(B('cold'),[at(11,coldOf),at(14,coldOf),at(17,coldOf)].join())`)==='2,3,4'&&e(`at(17,()=>BOSSUI.cold.rule)`)==='No pin grows faster than ×4.'&&e(`at(5,()=>BOSSUI.cold.rule)`)==='No pin grows faster than ×2.');
  ok('Cold lane at game 18: a pin growing ×5 grows ×4',e(`(B('cold'),at(17,()=>growthOf(P(0,1,2,'glass'),[])<=4&&growthOf(P(0,1,2,'glass'),[])>2))`),e(`at(17,()=>growthOf(P(0,1,2,'glass'),[]))`));
  // Single count: an Echo adds its bonus; early it counts nothing, late half then three quarters
  const S=n=>e(`(B(null),at(${n},()=>{const F=()=>[P(0,1,8,'echo'),P(1,1,8)],L=()=>[P(3,0,2)];const a=sc(F(),L()).score;B('single');const b=sc(F(),L());B(null);return {a,b:b.score,notes:b.notes};}))`);
  const s11=S(11),s14=S(14),s17=S(17);
  ok('Single count before the last two levels: only the pins\' own values',s11.a>16&&s11.b===16&&s11.notes.includes('Single count'),s11);
  ok('Single count, second-to-last level: half the bonus counts, the cut shows on the card',s14.b===16+Math.floor((s14.a-16)/2)&&s14.notes.some(n=>/^Single count −\d+$/.test(n)),s14);
  ok('Single count, last level: three quarters of the bonus counts',s17.b===s17.a-Math.ceil((s17.a-16)/4),s17);
  ok('Single count\'s card says bonuses count half, then three quarters, in the last two levels',/Bonuses count half/.test(e(`at(14,()=>BOSSUI.single.rule)`))&&/Bonuses count three quarters/.test(e(`at(17,()=>BOSSUI.single.rule)`))&&/No bonuses/.test(e(`at(5,()=>BOSSUI.single.rule)`)));
  // the round's small fixes
  ok('Gutter fine\'s card says 20 at least',/20 at least/.test(e(`BOSSUI.fine.rule`)));
  ok('Gutter fine shows once on the ball card',e(`(()=>{const h=ballBreak({notes:['Gutter fine −20','Rake'],nScore:1,cost:0});return (h.match(/Gutter fine/g)||[]).length;})()`)===1&&e(`(()=>{const h=ballBreak({notes:['Gutter fine −20','Rake'],nScore:0,cost:0});return (h.match(/Gutter fine/g)||[]).length;})()`)===1);
  ok('Foul line: the red line says ×3 when Foul line tripled a crossing',/red line ×3/.test(e(`ballBreak({notes:[],cost:144,foulX:true,score:259,nPins:2,pinSum:100})`))&&!/×3/.test(e(`ballBreak({notes:[],cost:48,score:259,nPins:2,pinSum:100})`)));
  ok('Foul line: advance() says when it tripled a crossing',e(`(B(null),(()=>{run.gear={};const f=P(1,1,2,'foul'),x=P(0,4,48);const st=advance([f,x],[],()=>.5,3,{gear:{}});return st.cost===144&&st.foulX===true;})())`)===true);
  ok('Brake ignores taps for 0.7 s as a game opens',e(`(run.gear.brake=1,startGame(),g.mode='aim',document.getElementById('brake').click(),!g.brake)`)===true);
  ok('Legend: the last level is ×2.3, game 18 asks 2,275; Masters is unchanged',e(`(run.diff=5,[tgtOf(14),tgtOf(17)].join())`)==='1665,2275'&&e(`(run.diff=4,tgtOf(17))`)===2180&&e(`diffTop(5,6)`)===2.3);e('run.diff=1');
  ok('Prize fund: up to 32, 64, 96 more',e(`[1,2,3].map(l=>PINS.prize.text(l).match(/up to (\\d+)/)[1]).join()`)==='32,64,96');
  ok('Strike night\'s icon is not an X',e(`CONDS.strike.ic[0]`)!=='yy.....yy');
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
