// Per-pin scores for one look across several quizzes (13 December: which pins are hardest to read in Pins from their icons).
// usage: node tools/pin-looks/score-pins.js <look id> <quiz root> <report files...>
//   quiz root holds s0/, s1/, … each with answers.json (tools/pin-looks/quiz.js with OUT=<root>/sN); a report holds "QUIZ sN" blocks with rack: and pairs: lines.
// Prints, worst first: each pin's right/seen, how often it was a guess, and what it was taken for.
const fs=require('fs'),path=require('path');const [look,root,...reps]=process.argv.slice(2);
const norm=s=>s.toLowerCase().replace(/\(guess[^)]*\)/g,'').replace(/\bpin\b/g,'').replace(/[^a-z+\- ]/g,'').replace(/\s+/g,' ').trim();
const S={},conf={};const bump=(k,f)=>{S[k]=S[k]||{seen:0,right:0,guess:0};f(S[k]);};
for(const rf of reps){const who=path.basename(rf).replace(/\.txt$/,''),txt=fs.readFileSync(rf,'utf8');
  for(const blk of txt.split(/^QUIZ\s+/m).slice(1)){const sid=blk.match(/^(s\d+)/)[1],A=JSON.parse(fs.readFileSync(path.join(root,sid,'answers.json'),'utf8'))[look];
    const line=n=>{const m=blk.match(new RegExp('^'+n+':\\s*(.*)$','m'));return m?m[1].split('|').map(x=>x.replace(/^\s*\d+\s*=\s*/,'').trim()):[];};
    const cmp=(truth,said)=>{const t=truth.split(' + '),s=said.split(' + ');t.forEach((tk,i)=>{const sv=s[i]||'',g=/guess/i.test(sv);
      bump(tk,o=>{o.seen++;if(norm(sv)===norm(tk))o.right++;else{(conf[tk]=conf[tk]||[]).push(sv.replace(/\(guess[^)]*\)/,'').trim()||'nothing');}if(g)o.guess++;});});};
    line('rack').forEach((s,i)=>A.rack[i]&&cmp(A.rack[i],s));line('pairs').forEach((s,i)=>A.pairs[i]&&cmp(A.pairs[i],s));}}
const rows=Object.entries(S).map(([k,o])=>[k,o.right/o.seen,o]).sort((a,b)=>a[1]-b[1]||b[2].seen-a[2].seen);
for(const [k,r,o] of rows)console.log(`${k.padEnd(14)} ${o.right}/${o.seen}  guesses ${o.guess}${conf[k]?'  taken for: '+conf[k].join(', '):''}`);
const tot=rows.reduce((a,[,,o])=>[a[0]+o.right,a[1]+o.seen],[0,0]);console.log(`all: ${tot[0]}/${tot[1]} = ${Math.round(100*tot[0]/tot[1])}%`);
