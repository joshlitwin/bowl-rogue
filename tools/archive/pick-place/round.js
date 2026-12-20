var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// The 14 December pick-and-place round: a frozen copy of the lab (labs/archive/pick-place/) that, on `newrun`, opens at the prize counter after level 1's
// boss (game 3 won, $22, a Bomb, a Slow + Tall pair and a Lantern on the rack), so the players spend their time on the prize counter and the shop.
// Writes /tmp/pp-round/game.html and points tools/grown-play.js at it (/tmp/tutplay/page.txt). usage: node tools/pick-place/round.js [off]
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..');
if(process.argv[2]==='off'){try{fs.unlinkSync('/tmp/tutplay/page.txt');}catch(e){}console.log('grown-play back on the game');process.exit(0);}
let s=fs.readFileSync(path.join(root,'labs/archive/pick-place/index.html'),'utf8');
const scene=`<script>
// the round's scene: on ?new=1 the run starts at game 4's prize counter (the first boss beaten)
setTimeout(function go(){if(!/[?&]new=1/.test((performance.getEntriesByType('navigation')[0]||{}).name||location.href))return;if(typeof run==='undefined'||!run){setTimeout(go,200);return;}
  ['intro','lenSheet','coach'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});try{if(typeof GD!=='undefined'&&GD.done&&!GD.done.length)GD.done.push('skip');}catch(e){}
  run.game=3;run.cash=22;run.rack[2]=newItem('bomb');run.rack[5]=Object.assign(newItem('slow'),{t2:'tall',lv2:1});run.rack[7]=newItem('lantern');rollOffers();composeOffers();
  run.claw={prizes:[{kind:'pin',t:'bomb',lv:1},{kind:'pin',t:'glass',lv:1},{kind:'pin',t:'echo',lv:1}],shook:false,took:null,placed:false,done:false};saveRun&&saveRun('claw');showClaw();},1200);
</script>`;
const i=s.lastIndexOf('</body>');s=s.slice(0,i)+scene+'\n'+s.slice(i);
fs.mkdirSync('/tmp/pp-round',{recursive:true});fs.writeFileSync('/tmp/pp-round/game.html',s);fs.mkdirSync('/tmp/tutplay',{recursive:true});fs.writeFileSync('/tmp/tutplay/page.txt','/tmp/pp-round/game.html');
console.log('wrote /tmp/pp-round/game.html; grown-play now opens it (node tools/pick-place/round.js off to undo)');
