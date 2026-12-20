// Scores the readability quiz (tools/pin-looks/quiz.js). Each player's report is a text file of LOOK blocks:
//   LOOK <folder>
//   rack: 1=<name> | 2=<name> | ... | 10=<name or name + name>   ("(guess)" after a guess)
//   pairs: 1=<name + name> | ...
//   ease: 1 to 5
// A single pin is one point; a pair is two (one per half; a pair's halves count in either order). Names match loosely (case, "pin", punctuation).
// usage: node tools/pin-looks/score.js <answers.json> <report.txt>...   → a table per look, and per player
const fs=require('fs'),path=require('path');
const [ans,...reports]=process.argv.slice(2);const A=JSON.parse(fs.readFileSync(ans,'utf8'));
const norm=s=>String(s||'').toLowerCase().replace(/\(guess\)|\bpin\b|[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
const halves=s=>String(s||'').split('+').map(norm).filter(Boolean);
function cmp(truth,said){const t=halves(truth),s=halves(said);if(t.length===1)return{got:t[0]===s[0]&&s.length===1?1:0,of:1};
  let got=0;const left=s.slice();for(const h of t){const i=left.indexOf(h);if(i>=0){got++;left.splice(i,1);}}return{got,of:t.length};}
const T={};const players=[];
for(const f of reports){const who=path.basename(f).replace(/\.[a-z]+$/,'');players.push(who);const txt=fs.readFileSync(f,'utf8');
  for(const blk of txt.split(/^\s*LOOK\s+/m).slice(1)){const id=blk.split(/\s/)[0].trim(),a=A[id];if(!a)continue;
    const line=k=>{const m=blk.match(new RegExp('^\\s*'+k+'\\s*:\\s*(.*)$','m'));return m?m[1]:'';};
    const items=s=>{const o={};for(const part of s.split('|')){const m=part.match(/^\s*(\d+)\s*=\s*(.*)$/);if(m)o[+m[1]]=m[2].trim();}return o;};
    const r=items(line('rack')),p=items(line('pairs')),ease=parseFloat(line('ease'))||null;
    const t=T[id]=T[id]||{name:a.name,rows:[]};let sg=0,so=0,pg=0,po=0,rg=0,ro=0;
    a.rack.forEach((truth,i)=>{const c=cmp(truth,r[i+1]);if(truth.includes('+')){pg+=c.got;po+=c.of;}else{sg+=c.got;so+=c.of;}rg+=c.got;ro+=c.of;});
    a.pairs.forEach((truth,i)=>{const c=cmp(truth,p[i+1]);pg+=c.got;po+=c.of;});
    t.rows.push({who,single:[sg,so],pair:[pg,po],ease,all:[sg+pg,so+po]});}}
const pct=([g,o])=>o?Math.round(100*g/o)+'%':'–';
const out=['look | singles right | pair halves right | all | ease (1–5) | players','--|--|--|--|--|--'];
const sum=(rows,k)=>rows.reduce((a,r)=>[a[0]+r[k][0],a[1]+r[k][1]],[0,0]);
for(const [id,t] of Object.entries(T).sort((x,y)=>{const a=sum(y[1].rows,'all'),b=sum(x[1].rows,'all');return a[0]/a[1]-b[0]/b[1];})){
  const e=t.rows.map(r=>r.ease).filter(x=>x!=null);out.push(`${t.name} | ${pct(sum(t.rows,'single'))} | ${pct(sum(t.rows,'pair'))} | ${pct(sum(t.rows,'all'))} | ${e.length?(e.reduce((a,b)=>a+b)/e.length).toFixed(1):'–'} | ${t.rows.length}`);}
out.push('','look | '+players.join(' | '),'--|'+players.map(()=>'--').join('|'));
for(const [id,t] of Object.entries(T))out.push(t.name+' | '+players.map(p=>{const r=t.rows.find(x=>x.who===p);return r?pct(r.all)+(r.ease!=null?' ('+r.ease+')':''):'–';}).join(' | '));
console.log(out.join('\n'));
