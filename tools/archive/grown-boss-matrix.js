var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Sol's boss matrix for Grown pins (12 December): every plan's boss game at each level, against each boss (and none), with the page's own rules.
// Runs tools/grown-bot.js once per (level, boss) with GAMES=boss and BOSS=key, collects the rows and prints a table: won/played and median balls.
// env: LEVELS=1,2,3,4  SEEDS=12 (or SEEDS=12,6,6,4 per level)  BOSSES=all|l1|key,key  Q='?miss=grow' (the page's query)  OUT=file.json  JOBS=2
// usage: node tools/grown-boss-matrix.js
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const ALL=['short','sweep','bolted','tentacle','quota','flat','cold','fine','pick','early','ceil','steep','single','shuffle','side'],L1=['tentacle','quota','fine','side'];
const levels=(process.env.LEVELS||'1,2,3,4').split(',').map(Number),sd=(process.env.SEEDS||'12').split(',').map(Number),JOBS=+(process.env.JOBS||2);
const jobs=[];for(const [li,L] of levels.entries()){const bs=process.env.BOSSES&&!['all','l1'].includes(process.env.BOSSES)?process.env.BOSSES.split(','):L===1||process.env.BOSSES==='l1'?L1:ALL;
  for(const b of ['none'].concat(bs))jobs.push({L,b,n:sd[Math.min(li,sd.length-1)]});}
const rows=[];let next=0,live=0;const t0=Date.now();
function run1(j){return new Promise(res=>{const out=`/tmp/bossmx-${j.L}-${j.b}.json`,env=Object.assign({},process.env,{LEVELS:String(j.L),GAMES:'boss',OUT:out});if(j.b!=='none')env.BOSS=j.b;else delete env.BOSS;
  const p=spawn('nice',['-n','10','node',path.join(__dirname,'grown-bot.js'),String(j.n)],{env,stdio:['ignore','ignore','inherit']});
  p.on('close',()=>{try{for(const r of JSON.parse(fs.readFileSync(out,'utf8')))rows.push(Object.assign(r,{boss:j.b}));}catch(e){console.error('no rows',j);}
    process.stderr.write(`done L${j.L} ${j.b} (${Math.round((Date.now()-t0)/1000)} s)\n`);res();});});}
(async function pump(){const go=()=>{while(live<JOBS&&next<jobs.length){const j=jobs[next++];live++;run1(j).then(()=>{live--;if(next>=jobs.length&&live===0)fin();else go();});}};go();})();
function fin(){if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(rows));
  const plans=[...new Set(rows.map(r=>r.pn))];
  for(const L of levels){const bs=[...new Set(rows.filter(r=>r.L===L).map(r=>r.boss))];console.log(`\nLevel ${L} boss game (target ${(rows.find(r=>r.L===L)||{}).target}): won/played · median balls`);
    console.log('boss'.padEnd(10)+plans.map(p=>p.padStart(11)).join(''));
    for(const b of bs){console.log(b.padEnd(10)+plans.map(p=>{const r=rows.find(r=>r.L===L&&r.boss===b&&r.pn===p);return (r?`${r.won}/${r.n}·${r.med}`:'-').padStart(11);}).join(''));}}
  console.log(`\n${Math.round((Date.now()-t0)/1000)} s`);}
