// Builds labs/next-picks/index.html from the text below, with the look and behaviour of labs/backlog-picks/. Pictures: tools/next-picks/shots.js. usage: node tools/next-picks/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),src=fs.readFileSync(path.join(R,'labs/backlog-picks/index.html'),'utf8');
const G=['Keep going after the last game','Gear in the prize machine'];
// img: [file, top %, height as a share of the width] crops a 390x700 screen
const Q=[
 {id:'climb',g:0,n:'The run goes on',two:1,img:[['keep-champ',.40,.76,'The champion card gets Keep going'],['keep-over',.19,.76,'It ends when you miss a target']],rule:'Game 19 follows game 18, with the same shops and bosses. Each target is 10% higher than the last.',
  more:'Your build keeps growing, so this feels most like the game you were already playing. It’s also the longest of the four.'},
 {id:'build',g:0,n:'No more shops',img:[['build-win',.59,.46,'Bowl goes straight to the next game']],rule:'The rack you won with is the rack you have. You play game after game with no shop between them until you miss a target.',
  more:'Quick, and a clean test of what you built. Money stops mattering, so pins that pay cash do nothing here.'},
 {id:'board',g:0,n:'One game that never ends',img:[['one-board',.02,.60,'Each target you reach adds three frames']],rule:'One long game on one board. Reach the target and you get three more frames and a higher target. The pins stay where they are.',
  more:'It’s the most different from the main run, and the board never clears. It would need its own balancing, which I haven’t started.'},
 {id:'allboss',g:0,n:'A boss every game',img:[['boss-intro',.145,.60,'Every game opens on a boss card']],rule:'Every game from 19 on has a boss, starting with the ones you haven’t met this run. You still get a shop between them.',
  more:'The hardest of the four. A build that one boss shuts down ends there, however strong it is.'},
 {id:'one',g:1,n:'One of the three is gear',img:[['gear-one',.27,.56,'Two pins and a piece of gear, every time']],rule:'Every prize machine holds two pins and one piece of gear you don’t own.',
  more:'You see gear after every boss, but you can keep choosing the pins and never think about it.'},
 {id:'all',g:1,n:'Some machines are all gear',img:[['gear-all',.27,.56,'After the second and fourth boss']],rule:'After the second and fourth boss, all three prizes are gear. After the others, they’re pins as they are today.',
  more:'You’re offered free gear twice a run, and give up two free pins for it.'},
 {id:'two',g:1,n:'Two machines, pick one',two:1,img:[['gear-pins',.125,.92,'Pins'],['gear-all',.125,.92,'Gear']],rule:'After each boss there are two machines side by side, one with pins and one with gear. You play one of them.',
  more:'You make a real choice each time, and you see everything before you choose. It adds a screen, and both machines have to fit at phone width.'},
 {id:'case',g:1,n:'The gear case in the shop',t:'opts',img:[['shop',.365,.29,'Today’s case, with Headliner behind the glass']],
  rule:'If the prize machine gives gear, what happens to the case?',more:'You said the glass might make gear easy to miss.',
  o:[['keep','Leave it as it is'],['glass','Keep it, take the glass off'],['gone','Remove it','Gear then only comes from the prize machine']]}];
const INTRO=['<p class="now"><b>Do strong builds ever lose?</b> Yes. On House, the strongest build a short bot search found averaged about 3,000 points a game. With targets up 10% a game, it runs out around game 30. The rack from a won run in your league sheet gets to about game 26. The bot aims better than people and I left bosses out, so expect real runs to end sooner.</p>',
 '<p class="now"><b>Is anyone using gear?</b> Hardly. The league sheet has four finished runs so far, from two phones. Gear came up 75 times in their shops, counting rerolls, and two pieces were bought. That’s a small sample.</p>'];
const esc=s=>s.replace(/&/g,'&amp;');
const pic=(q)=>`<div class="pics${q.two?' two':''}">`+q.img.map(([f,top,h,c])=>`<figure><div class="crop" style="aspect-ratio:1/${h}"><img src="img/${f}.jpg" alt="${c}" style="top:${-(top*700/390/h*100).toFixed(2)}%"></div><figcaption>${c}</figcaption></figure>`).join('')+'</div>';
const lean={climb:'I’d pick this one. It needs the least that’s new, and the numbers on the first page say it ends by itself.',all:'I’d pick this one. It’s the only one where gear isn’t competing with pins.',case:'I’d take the glass off. It’s a small change, and it helps whichever machine you pick.'};
const card=(q,i)=>`<section class="q" aria-label="${q.n}"><div class="c"><span class="tag">${G[q.g]} · ${i+1} of ${Q.length}</span>
<div class="head"><h2>${q.n}</h2></div>
<p class="rule">${q.rule}</p>${pic(q)}<p>${q.more}</p>${lean[q.id]?`<p class="lean">${lean[q.id]}</p>`:''}
${q.t==='opts'?`<div class="opts" role="group" aria-label="${q.n}">${q.o.map(([v,n,s])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}${s?`<span>${s}</span>`:''}</button>`).join('')}</div>`
 :`<div class="ynm" role="group" aria-label="${q.n}">${[['yes','Yes'],['maybe','Maybe'],['no','No']].map(([v,n])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}</button>`).join('')}</div>`}
<textarea data-n="${q.id}" rows="1" placeholder="A note (optional)" aria-label="Note on ${q.n}"></textarea></div></section>`;
const C=Q.map(q=>({id:q.id,n:q.n,g:q.g,t:q.t||'ynm',o:q.o||[],none:''}));
let head=src.slice(0,src.indexOf('<main id="deck">')).replace('Backlog picks ·','Keep going and gear ·').replace('</style>',`.pics{display:flex;flex-direction:column;gap:8px}.pics.two{flex-direction:row}.pics figure{flex:1;margin:0}.pics{max-width:400px;width:100%;margin:0 auto}
.crop{position:relative;overflow:hidden;border-radius:8px;background:var(--deep)}.crop img{position:absolute;left:0;width:100%;display:block}
@media (max-height:640px){.pics{max-width:240px}.pics.two{max-width:260px}figcaption{display:none}.opts button{padding-block:4px}}
</style>`);
const start=`<main id="deck"><section class="q" aria-label="Start"><div class="c"><h1>Keep going, and gear</h1><p>Two ideas from your backlog picks, as sketches. The pictures are the real game with the change put in. None of it is in the game yet.</p>${INTRO.join('')}<div class="secs">${G.map((n,g)=>`<button type="button" data-go="${1+Q.findIndex(q=>q.g===g)}" data-g="${g}"><b>${n}</b><span></span></button>`).join('')}</div></div></section>\n`;
const NOT=/<p class="now"><b>Not on this page<\/b>.*?<\/p>/;const e0=src.lastIndexOf('<section class="q"'),end=src.slice(e0,src.indexOf('<script>',e0)).replace(NOT,'');
let js=src.slice(src.indexOf('<script>',e0));js='<script>const C='+JSON.stringify(C)+',G='+JSON.stringify(G)+';\n'+js.slice(js.indexOf("const KEY="));
js=js.replace("'backlog-picks-1'","'next-picks-1'").replace('Backlog picks, 26 December','Keep going and gear, 27 December');
fs.writeFileSync(path.join(R,'labs/next-picks/index.html'),head+start+Q.map(card).join('\n')+'\n'+end+js);
