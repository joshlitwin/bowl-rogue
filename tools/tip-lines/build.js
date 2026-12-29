// Builds labs/tip-lines/index.html: three rules and every tip line, to answer and copy back. Look and behaviour of labs/backlog-picks/. Run shots.js first. usage: node tools/tip-lines/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),src=fs.readFileSync(path.join(R,'labs/backlog-picks/index.html'),'utf8'),T=require('./data.js'),now=require('./now.json');
const G=['The rules','Extra growth','Owning two, and coming back','The red line'];
const rule=(id,n,p,nums,more,lean,o)=>({id,g:0,n,rule:p,nums,more,lean,o});
const Q=[rule('r-limit','A pin grows at most twice a frame','Rush, Arrow and others make a pin grow a second time in a frame. Two of them together still only make it grow twice. Only Burner gives more.',
  [['Plain pin','2'],['With Rush','4'],['With Rush and Arrow','4']],'These show a pin worth 1 after one frame. Faster growth, like ×5, isn’t limited.','I’d keep it. Without it, a level 3 Quick growth pin with Rush and Arrow goes from 1 to its limit of 64 in one frame.',[['keep','Keep the limit'],['add','Let them add up']]),
 rule('r-burner','Rush makes Burner weaker','The first time you knock Burner down in a game, the pins near it grow two extra times. If you own Rush, pins that advance only grow twice that frame, so Burner does nothing for them.',
  [['Rush alone','4'],['Burner alone','8'],['Rush and Burner','4']],'These show a pin worth 1 after the frame Burner goes off. I found this one while writing the lines.','I’d fix it, so pins get whichever is higher and reach 8. Burner only goes off once a game.',[['higher','Give pins the higher one'],['leave','Leave it as it is']]),
 rule('r-respot','Re-spot can leave you worse off','On the strike where Re-spot goes off, it replaces Rebound and the usual doubling after a strike. In return, every pin goes back to its starting spot.',
  [['Rebound alone','8'],['Re-spot alone','4'],['Both','4']],'These show what pins worth 8 come back worth after a strike.','I’d let the higher value count, so with both they come back worth 8, on their starting spots.',[['higher','Let the higher value count'],['leave','Leave it as it is']]),
 ...T.map(t=>Object.assign({},t,{h:now[t.id+'-h'],o:[['new','New line'],['now','Today’s line'],['none','No tip']]}))];
for(const q of T)if(/:/.test(q.line+(q.back||[]).join('')))throw new Error('colon in '+q.id);
const esc=s=>s.replace(/&/g,'&amp;'),body=q=>q.nums?`<p class="rule">${q.rule}</p><div class="nums">${q.nums.map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')}</div><p>${q.more}</p><p class="lean">${q.lean}</p>`
 :`<div class="pics"><img src="img/${q.id}.png" alt="${esc(q.line)}" style="aspect-ratio:1/${q.h}"></div>${q.back?`<p class="back"><b>${q.back[0]==='In the boss’s game'?q.back[0]:'On '+q.back[0]+'’s own card'}</b> ${q.back[1]}</p>`:''}<p class="back"><b>Today</b> ${now[q.id]}</p><p class="fact">${q.fact}</p>`;
const card=(q,i)=>`<section class="q" aria-label="${q.n}"><div class="c"><span class="tag">${G[q.g]} · ${i+1} of ${Q.length}</span>
<div class="head"><h2>${q.n}</h2></div>
${body(q)}
<div class="opts${q.nums?'':' row'}" role="group" aria-label="${q.n}">${q.o.map(([v,n,s])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}${s?`<span>${s}</span>`:''}</button>`).join('')}</div>
<textarea data-n="${q.id}" rows="1" placeholder="${q.nums?'A note (optional)':'Your own wording, or a note (optional)'}" aria-label="Note on ${q.n}"></textarea></div></section>`;
const C=Q.map(q=>({id:q.id,n:q.n,g:q.g,t:'opts',o:q.o.map(([v,n])=>[v,n]),none:''}));
const head=src.slice(0,src.indexOf('<main id="deck">')).replace('Backlog picks ·','Tip lines ·').replace('</style>',`.pics{max-width:380px;width:100%;margin:0 auto}.pics img{display:block;width:100%;border-radius:8px}
.nums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.nums div{background:var(--deep);border-radius:8px;padding:8px 4px;text-align:center}.nums b{display:block;font:400 30px/1.1 "Fugaz One",sans-serif}.nums span{font-size:14px;line-height:1.2;display:block}
.back b{font-weight:500;color:#ffd866;margin-right:3px}.fact{color:var(--dim,#c9a878)}.opts.row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.opts.row button{text-align:center;padding-inline:4px;white-space:nowrap}
@media (max-height:640px){.opts button{padding-block:4px}.nums b{font-size:22px}.nums div{padding:4px}.nums span{font-size:13px}.c{gap:6px!important;padding-block:8px!important}.c h2{font-size:18px}.c p{font-size:14.5px!important;line-height:1.25!important}.c h1{font-size:22px}.secs button{padding-block:7px!important}}
#list{font-size:14px;line-height:1.25}#list li{margin-block:1px!important;padding-block:0!important}@media (max-height:640px){#list{font-size:12.5px}#list li{white-space:nowrap}}
</style>`);
const start=`<main id="deck"><section class="q" aria-label="Start"><div class="c"><h1>Tip lines</h1><p>Three rules to decide, then a new draft of every tip that shows when two things you own meet.</p><p class="now"><b>The pictures.</b> Each one is the real card with the new line on it. The line in the game today is under it.</p><p class="now"><b>To change one.</b> Write your own wording in the note.</p><div class="secs">${G.map((n,g)=>`<button type="button" data-go="${1+Q.findIndex(q=>q.g===g)}" data-g="${g}"><b>${n}</b><span></span></button>`).join('')}</div></div></section>\n`;
const e0=src.lastIndexOf('<section class="q"'),end=src.slice(e0,src.indexOf('<script>',e0)).replace(/<p class="now"><b>Not on this page<\/b>.*?<\/p>/,'');
let js=src.slice(src.indexOf('<script>',e0));js='<script>const C='+JSON.stringify(C)+',G='+JSON.stringify(G)+';\n'+js.slice(js.indexOf('const KEY='));js=js.replace("'backlog-picks-1'","'tip-lines-1'").replace('Backlog picks, 26 December','Tip lines, 29 December').replace(/<\/script>/,`
// each picture shrinks until its card fits without scrolling
const fitPics=()=>{for(const c of document.querySelectorAll('.c')){const p=c.querySelector('.pics');if(!p)continue;p.style.maxWidth='';for(let w=Math.min(380,p.clientWidth);w>200&&c.scrollHeight>c.clientHeight;w-=8)p.style.maxWidth=w+'px';}};
fitPics();addEventListener('resize',fitPics);document.fonts&&document.fonts.ready.then(fitPics);
</script>`);
fs.writeFileSync(path.join(R,'labs/tip-lines/index.html'),head+start+Q.map(card).join('\n')+'\n'+end+js);console.log(Q.length+' cards');
