// 16 December, 20:54 (Josh): harder difficulties. Checks under jsdom: House keeps today's targets; Open asks ×1.8 of them in a six-boss run's last level and
// nothing more in level 1; a run keeps the difficulty it started with; the picker lists the five, and a won run marks its difficulty.
// usage: node tools/diff-test.js
const {open,wait}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+JSON.stringify(x):''));if(!c)fails++;};
(async()=>{
  const h=open('?guide=off&diff=1');await wait(300);
  const a=h(`(()=>{newRun(6);return [run.diff||1,[0,2,17].map(tgtOf),TARGETS[17]];})()`);
  ok('House: today\'s targets',a[0]===1&&a[1][2]===a[2]&&a[1][0]===60,a);
  const o=open('?guide=off&diff=3');await wait(300);
  const b=o(`(()=>{newRun(6);return [run.diff,[0,1,2,3,17].map(tgtOf),TARGETS.slice(0,4),TARGETS[17]];})()`);
  ok('Open: level 1 as today',b[1].slice(0,3).join()===b[2].slice(0,3).join(),b);
  ok('Open: the last level asks ×1.8',Math.abs(b[1][4]-b[3]*1.8)<=5,b);
  ok('Open: level 2 asks ×1.16',Math.abs(b[1][3]-b[2][3]*1.16)<=5,b);
  ok('a run keeps its difficulty when the pick changes',o(`(()=>{LSX.setItem(DIFF_KEY,'5');return run.diff===3&&tgtOf(17)===Math.round(TARGETS[17]*1.8/5)*5;})()`));
  ok('the picker lists the five difficulties',o(`(diffPick(),[...document.querySelectorAll('#diffOpts button')].map(b=>b.textContent).join())`)==='House,Club,Open,Masters,Legend');
  ok('a won run marks its difficulty',o(`(()=>{const r=Object.assign({},run,{done:false,diff:4,fam:undefined});progCommit(r,true);return PROG.diffWon>=4;})()`));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
