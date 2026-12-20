var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Full-rack shop model (3 December). No physics: it plays the Pin families lab's shop over whole runs, using the page's own pin pool,
// tiers, prices, targets and pay, to count how often a late shop holds a pin decision under today's rules and under three pitches.
// usage: node tools/full-rack/shop-model.js [runs=4000] [len=6]
// What it assumes (see docs/design/full-rack/README.md): every game is won; $2 a game for balls left (the cap is $4); one pin bought per shop
// while a plain spot is open (the dearest tier affordable, as Josh's runs fill the rack); after each boss but the last the prize counter
// gives a pin half the time while a spot is open; everything else goes on powers. Rerolls are not modelled.
const {JSDOM,VirtualConsole}=require('jsdom');const fs=require('fs'),path=require('path');
const RUNS=+(process.argv[2]||4000),LEN=+(process.argv[3]||6);
const html=fs.readFileSync(path.join(__dirname,'../../labs/advancing-ten-pin/index.html'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:new VirtualConsole(),url:'https://x.test/?pins=new&len='+LEN});
setTimeout(()=>{const ev=s=>dom.window.eval(s);ev('newRun()');
const D=JSON.parse(ev(`JSON.stringify({pins:Object.keys(PINS).filter(k=>pinSold(k)).map(k=>({k,tier:PINS[k].tier||'c',cost:PINS[k].cost})),tiers:TIERS,targets:TARGETS,pay:PAY,pows:Object.keys(POWERS).map(k=>POWERS[k].cost)})`));
const G=D.targets.length,PIN={};D.pins.forEach(p=>PIN[p.k]=p);const powAvg=D.pows.reduce((a,b)=>a+b,0)/D.pows.length;
// families for the set pitch: the five new families, plus two for today's pins (growers, crowd-pleasers); Kingpin and Pegged pin join the rule-benders
const FAM={mirror:'copy',twin:'copy',echo:'twice',encore:'twice',ringer:'twice',sleeper:'bender',runaway:'bender',tall:'bender',king:'bender',peg:'bender',
  veteran:'scaling',trophy:'scaling',grudge:'scaling',pennant:'scaling',fuse:'sacrifice',burner:'sacrifice',furnace:'sacrifice',runner:'grower',anchor:'grower',glass:'grower',huddle:'crowd',crowd:'crowd',crown:'crowd'};
let seed=12345;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
// the page's tierPick: a tier first (60/30/10), then a pin of that tier not already offered; ownLean: one of the three slots draws from your rack's types
function offers(rack,ownLean){const pool=D.pins.map(p=>p.k),out=[];const owned=[...new Set(rack.filter(t=>t!=='plain'))];
  for(let i=0;i<3;i++){if(ownLean&&i===0&&owned.length){const a=owned.filter(k=>pool.includes(k));if(a.length){const k=a[Math.floor(rnd()*a.length)];pool.splice(pool.indexOf(k),1);out.push(k);continue;}}
    let r=rnd(),t='c';for(const k of ['r','u','c']){if(r<D.tiers[k].p){t=k;break;}r-=D.tiers[k].p;}
    const a=pool.filter(k=>PIN[k].tier===t),k=a.length?a[Math.floor(rnd()*a.length)]:pool[Math.floor(rnd()*pool.length)];pool.splice(pool.indexOf(k),1);out.push(k);}
  return out;}
const TR={c:0,u:1,r:2};
function run(o0){const opt=Object.assign({},o0);const rack=Array(10).fill('plain'),lv={};let cash=0,full=null,pows=0;const S={offersLate:0,dupeOffers:0,wall:0,set4:null,swaps:0,late:0,dupe:0,fork:0,upg:0,newBetter:0,setAdv:0,set3:0,set5:0,pinBuysLate:0,levels:0,maxLv:0,claws:0};
  for(let g=0;g<G-1;g++){cash+=D.pay[g%3]+2;
    if(g%3===2&&rnd()<.5&&rack.includes('plain')){const o=offers(rack)[0];rack[rack.indexOf('plain')]=o;S.claws++;}   // prize counter: a pin half the time
    const off=offers(rack,opt.ownLean&&!rack.includes('plain')),isFull=!rack.includes('plain');if(isFull&&full===null)full=g;
    const owned=rack.filter(t=>t!=='plain'),fams={};owned.forEach(t=>fams[FAM[t]]=(fams[FAM[t]]||0)+1);const topF=Math.max(0,...Object.values(fams));
    if(isFull){S.late++;const d=off.filter(k=>owned.includes(k)),n=off.filter(k=>!owned.includes(k));S.offersLate+=3;S.dupeOffers+=d.length;if(d.length)S.dupe++;if(d.length&&n.length)S.fork++;
      const minT=Math.min(...owned.map(t=>TR[PIN[t].tier]));if(n.some(k=>TR[PIN[k].tier]>minT))S.newBetter++;   // a new type of a higher tier than your weakest: today's obvious swap
      if(off.some(k=>fams[FAM[k]]>=2))S.setAdv++;}
    // buying: one pin a shop while a spot is open (the dearest tier affordable); with levels, a copy of an owned pin is taken first once full
    const buyable=off.filter(k=>PIN[k].cost<=cash).sort((a,b)=>TR[PIN[b].tier]-TR[PIN[a].tier]);
    if(!isFull&&buyable.length&&opt.sets){if(!opt.fam)opt.fam=FAM[buyable[0]];const k=buyable.find(k=>FAM[k]===opt.fam)||buyable[0];rack[rack.indexOf('plain')]=k;cash-=PIN[k].cost;}
    else if(!isFull&&buyable.length){const k=opt.levels&&buyable.find(k=>owned.includes(k)&&(lv[k]||1)<3)&&rnd()<.5?buyable.find(k=>owned.includes(k)&&(lv[k]||1)<3):buyable[0];
      if(opt.levels&&owned.includes(k)){lv[k]=(lv[k]||1)+1;S.levels++;}else rack[rack.indexOf('plain')]=k;cash-=PIN[k].cost;}
    else if(isFull&&opt.wall&&S.wall<3){const n=buyable.filter(k=>!owned.includes(k));if(n.length){const i=rack.reduce((b,t,j)=>TR[PIN[t].tier]<TR[PIN[rack[b]].tier]?j:b,0);rack[i]=n[0];S.wall++;S.pinBuysLate++;cash-=PIN[n[0]].cost;}}
    else if(isFull&&opt.sets){const F=opt.fam;const n=buyable.filter(k=>FAM[k]===F);const i=rack.findIndex(t=>FAM[t]!==F);if(n.length&&i>=0){rack[i]=n[0];S.swaps++;S.pinBuysLate++;cash-=PIN[n[0]].cost;}}
    else if(isFull&&opt.levels){const k=buyable.find(k=>owned.includes(k)&&(lv[k]||1)<3);if(k){lv[k]=(lv[k]||1)+1;S.levels++;S.pinBuysLate++;cash-=PIN[k].cost;}}
    if(opt.sets&&S.set4===null){const c=rack.filter(t=>FAM[t]===opt.fam).length;if(c>=4)S.set4=g+1;}
    while(cash>=powAvg&&pows<30){cash-=powAvg;pows++;}}
  Object.values(lv).forEach(v=>S.maxLv=Math.max(S.maxLv,v));
  const fams={};rack.forEach(t=>{if(t!=='plain')fams[FAM[t]]=(fams[FAM[t]]||0)+1;});const top=Math.max(0,...Object.values(fams));S.set3=top>=3?1:0;S.set5=top>=5?1:0;
  return {full:full===null?G:full+1,pows,S};}
function report(name,opt){seed=777;const rs=[];for(let i=0;i<RUNS;i++)rs.push(run(opt));const m=f=>rs.reduce((a,r)=>a+f(r),0)/rs.length,pct=(a,b)=>(100*a/Math.max(1e-9,b)).toFixed(0)+'%';
  const late=m(r=>r.S.late),fulls=rs.map(r=>r.full).sort((a,b)=>a-b);
  console.log(`\n${name}`);
  console.log(`  rack full after game ${m(r=>r.full).toFixed(1)} (median ${fulls[fulls.length>>1]}, p10 ${fulls[Math.floor(.1*fulls.length)]}, p90 ${fulls[Math.floor(.9*fulls.length)]}); late shops ${late.toFixed(1)} of ${G-1}; powers bought ${m(r=>r.pows).toFixed(1)} of 30 slots`);
  console.log(`  late shops offering a type you own: ${pct(m(r=>r.S.dupe),late)} (${pct(m(r=>r.S.dupeOffers),m(r=>r.S.offersLate))} of late pin offers); an owned type and a new one side by side: ${pct(m(r=>r.S.fork),late)}; a new type a tier above your weakest pin: ${pct(m(r=>r.S.newBetter),late)}`);
  console.log(`  late shops offering a pin of a family you hold 2+ of: ${pct(m(r=>r.S.setAdv),late)}; runs ending with 3+ of one family (not aimed for): ${pct(m(r=>r.S.set3),1)}, 5+: ${pct(m(r=>r.S.set5),1)}`);
  console.log(`  pin buys after the rack filled: ${m(r=>r.S.pinBuysLate).toFixed(1)} a run`+(opt.sets?`; 4 of the chosen family by game ${(rs.filter(r=>r.S.set4).reduce((a,r)=>a+r.S.set4,0)/Math.max(1,rs.filter(r=>r.S.set4).length)).toFixed(1)} in ${pct(rs.filter(r=>r.S.set4).length,rs.length)} of runs`:''));
  if(opt.levels)console.log(`  levels bought a run: ${m(r=>r.S.levels).toFixed(1)} (${m(r=>r.S.pinBuysLate).toFixed(1)} after the rack filled); runs with a level-3 pin: ${pct(m(r=>r.S.maxLv>=3?1:0),1)}`);}
console.log(`Full-rack shop model: ${RUNS} runs of ${G} games (${G/3} bosses), page pool ${D.pins.length} pins (common ${D.pins.filter(p=>p.tier==='c').length}, uncommon ${D.pins.filter(p=>p.tier==='u').length}, rare ${D.pins.filter(p=>p.tier==='r').length})`);
report('Today (a late pin buy is a swap)',{});
report('Copies level up (a copy of a pin you own raises it a level, up to 3; no spot used)',{levels:1});
report('Copies level up, and once the rack is full one of the three pin offers is a type you own',{levels:1,ownLean:1});
report('Retire to the wall (once full, buy a new type and send your weakest pin to a wall of three; no other late buys)',{wall:1});
report('Family sets (aim at the family of your first pin; once full, swap an off-family pin for an on-family offer)',{sets:1});
process.exit(0);},500);
