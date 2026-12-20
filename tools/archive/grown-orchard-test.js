// 16 December, 19:06 (Josh): a level-1 Bomb's blast counts pins at their value (1½ times from level 2), a level-1 Quick growth stays at 32 (64 from level 2);
// ?bombquick=before keeps the old rules; ?kit=orchard is a run with two of the Orchard pieces (Lantern, Quick growth, Huddle, Bomb) in every shop and nothing given.
// usage: node tools/grown-orchard-test.js
const {open,wait,P}=require('./grown-dec12-test.js');let fails=0;const ok=(n,c,x)=>{console.log((c?'ok   ':'FAIL ')+n+(x!==undefined&&!c?'  '+x:''));if(!c)fails++;};
const BLAST=(lv)=>`(()=>{const F=[${P(0,1,8)},${P(1,1,8)}];F.forEach(p=>{p.down=true;p.blast=1;p.bx=${lv};});const r=scoreAdv(F,[],{},{ball:3,max:10});return r.score;})()`;
(async()=>{
  const e=open('?guide=off&bombquick=now');await wait(300);e('BOSS=null;run.cond=null');
  ok('a level-1 Bomb: its blast counts the pins at their value',e(BLAST(1))===16,e(BLAST(1)));
  ok('a level-2 Bomb: its blast counts them 1½ times',e(BLAST(2))===24,e(BLAST(2)));
  ok('Bomb level 1 text has no 1½, level 2 has it',!/1½ times/.test(e(`PINS.bomb.text(1)`))&&/1½ times/.test(e(`PINS.bomb.text(2)`)));
  ok('Quick growth level 1 stays at 32, level 2 reaches 64',e(`(()=>{const a=${P(0,0,2,'quick')},b=${P(0,0,2,'quick',null,2)};return famCap(a,ptOf(a))===32&&famCap(b,ptOf(b))===64;})()`));
  ok('Quick growth level 1 text has no 64, level 2 has it',!/64/.test(e(`PINS.quick.text(1)`))&&/64/.test(e(`PINS.quick.text(2)`)));
  const o=open('?guide=off&bombquick=before');await wait(300);o('BOSS=null;run.cond=null');
  ok('?bombquick=before: level-1 Bomb still 1½ times, level-1 Quick still 64',o(BLAST(1))===24&&o(`(()=>{const a=${P(0,0,2,'quick')};return famCap(a,ptOf(a))===64;})()`));
  const k=open('?guide=off&kit=orchard&bombquick=now');await wait(300);
  const OF=`['lantern','quick','huddle','bomb']`;
  ok('the Orchard run starts with a plain rack',k(`run.rack.every(it=>it.t==='plain')&&run.kit==='orchard'`));
  ok('the Orchard run: every shop has at least two of the four pieces',k(`(()=>{for(let i=0;i<60;i++){rollPins();if(run.pinOffers.filter(o=>${OF}.includes(o.t)).length<2)return false;}return true;})()`));
  ok('the Orchard run still sells the family pins',k(`!!run.fam`));
  ok('the Orchard run saves on its own and keeps no records',k(`SAVE==='advten-kit-save'`)&&k(`(()=>{const r=Object.assign({},run,{done:false});return progCommit(r,true)===null;})()`));
  console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);})();
