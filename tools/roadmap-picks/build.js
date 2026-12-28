// Builds labs/roadmap-picks/index.html from the text below, with the look and behaviour of labs/backlog-picks/. Pictures: tools/roadmap-picks/shots.js. usage: node tools/roadmap-picks/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),src=fs.readFileSync(path.join(R,'labs/backlog-picks/index.html'),'utf8');
const G=['Between runs','On the lane','The league','Surprises'];
// img: [file, top %, height as a share of the width] crops a 390x700 screen
const Q=[
 {id:'rematch',g:0,n:'Rematch a boss',img:[['rematch',.43,.62,'Run over gets a Rematch button']],rule:'After a boss ends your run, you can play that game again with the same rack. It pays nothing and the run is still over, but you find out if you could have won.',
  more:'Most losses are at bosses, and one friend lost twice to the same target by five points. A few evenings.'},
 {id:'kept',g:0,n:'They kept your pin',img:[['kept',.385,.72,'Next run, the Sloths still have it']],rule:'When a boss ends your run, that team keeps your best pin. They’re waiting in your next run with it. Beat them and it’s yours again, free.',
  more:'Today a lost run leaves nothing behind for the next one. You get one try at it, so a hard team can’t block you. A few evenings.'},
 {id:'rares',g:0,n:'Start with a rare pin',img:[['rares',.27,.56,'The prize machine opens before game 1']],rule:'Once you’ve beaten a few bosses, a run opens with three rare pins in the prize machine. You keep one and build around it.',
  more:'Every run starts from the same ten plain pins now. The first games would get easier. An evening or two.'},
 {id:'fork',g:0,n:'Pick your next boss',img:[['fork',.31,.68,'Two teams, and you choose']],rule:'After each boss you see two teams with their rules, and pick which one you face next. The last boss of the run comes from the teams you turned down.',
  more:'You can see all six bosses today but can’t do anything about them. Dodging makes the middle of a run easier, so targets would need another look. A few evenings.'},
 {id:'swap',g:1,n:'Gear you use on the lane',img:[['swap',.145,.52,'Trade places swaps two pins']],rule:'Two new pieces where you choose the moment, like Brake. Trade places swaps two pins once a game. Wedges holds a pin still for a frame, three times a game.',
  more:'You said you often don’t think about gear, and Brake is the only piece you control. Wedges is already written for the labs. Two or three evenings.'},
 {id:'current',g:1,n:'A current in Bremner Alley',img:[['current',.145,.52,'Pins drift left as they advance']],rule:'The alley under the tank gets its own habit. Pins drift one column to the left as they advance, for its two ordinary games.',
  more:'Alleys only change the picture today. If this one is fun, others could get habits too. A few evenings.'},
 {id:'shots',g:1,n:'A wall of famous shots',img:[['shots',.30,.74,'Made shots light up in Unlocks']],rule:'Make a real bowling shot, like the 7-10 split, and the lane calls its name the first time. Your collection hangs on a wall in Unlocks.',
  more:'It pays nothing and never asks for one, so it isn’t a stretch goal. I’d check the ball logs first to see which shots really come up. A few evenings.'},
 {id:'bought',g:2,n:'See who bought what',img:[['shop',.085,.66,'Made-up names on a real shop']],rule:'After you bowl, you can look back through the night’s three shops and see which pins each friend bought.',
  more:'Everyone gets the same shops, but the board only shows how each rack ended up. This is the part you’d argue about. A few evenings, with no change to the Google Sheet.'},
 {id:'mech',g:2,n:'The mechanic bowls every night',img:[['league',.37,.46,'Made-up scores']],rule:'The mechanic posts a score in the league every night, from the same shops as everyone else. You can open her build.',
  more:'Two to four people bowl a night, so the first one in has nobody to beat. The bot would play her games ahead of time. It has to learn the league first, which makes this a few evenings or more.'},
 {id:'moon',g:3,n:'Cherry Beach on a full moon',img:[['cherry',.17,.56,'Finished, but the main game never goes there']],rule:'For three nights around a real full moon, a run’s fifth alley is Cherry Beach, with the tide out. Nothing announces it. You keep the wallpaper.',
  more:'The alley, its arrival and its music are done, and only the league can land there now. The next full moon is 22 January. An evening.'},
 {id:'five',g:3,n:'The five-pin lane out back',img:[['five',.37,.46,'A rough sketch, not the final art']],rule:'Once every few runs, a side door is open after a win. Behind it is an old five-pin lane and you get one ball. Each pin pays a dollar, and all five win a rare pin.',
  more:'Five-pin bowling was invented in Toronto and the game never mentions it. This is the biggest one here, about a week, and one ball at five pins has to be fun by itself first.'}];
const INTRO=['<p class="now"><b>Where they came from.</b> Four teams looked at builds, bosses, the league and the world of the game. They came back with sixteen ideas. I checked them against your earlier decisions, joined the ones that overlapped and left out the weaker ones.</p>',
 '<p class="now"><b>What to know.</b> None of this is built or tested, and the times are guesses.</p>'];
const esc=s=>s.replace(/&/g,'&amp;');
const R0={cherry:559/258};
const pic=(q)=>`<div class="pics${q.two?' two':''}">`+q.img.map(([f,top,h,c])=>`<figure><div class="crop" style="aspect-ratio:1/${h}"><img src="img/${f}.jpg" alt="${c}" style="top:${-(top*(R0[f]||700/390)/h*100).toFixed(2)}%"></div><figcaption>${c}</figcaption></figure>`).join('')+'</div>';
const lean={rematch:'I’d build this one first.',bought:'My pick for the league.',moon:'I’d say yes. It’s nearly free, and it’s a nice secret.',swap:'I’d try this one too.'};
const card=(q,i)=>`<section class="q" aria-label="${q.n}"><div class="c"><span class="tag">${G[q.g]} · ${i+1} of ${Q.length}</span>
<div class="head"><h2>${q.n}</h2></div>
<p class="rule">${q.rule}</p>${pic(q)}<p>${q.more}</p>${lean[q.id]?`<p class="lean">${lean[q.id]}</p>`:''}
${q.t==='opts'?`<div class="opts" role="group" aria-label="${q.n}">${q.o.map(([v,n,s])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}${s?`<span>${s}</span>`:''}</button>`).join('')}</div>`
 :`<div class="ynm" role="group" aria-label="${q.n}">${[['yes','Yes'],['maybe','Maybe'],['no','No']].map(([v,n])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}</button>`).join('')}</div>`}
<textarea data-n="${q.id}" rows="1" placeholder="A note (optional)" aria-label="Note on ${q.n}"></textarea></div></section>`;
const C=Q.map(q=>({id:q.id,n:q.n,g:q.g,t:q.t||'ynm',o:q.o||[],none:''}));
let head=src.slice(0,src.indexOf('<main id="deck">')).replace('Backlog picks ·','Roadmap ideas ·').replace('</style>',`.pics{display:flex;flex-direction:column;gap:8px}.pics.two{flex-direction:row}.pics figure{flex:1;margin:0}.pics{max-width:400px;width:100%;margin:0 auto}
.crop{position:relative;overflow:hidden;border-radius:8px;background:var(--deep)}.crop img{position:absolute;left:0;width:100%;display:block}
@media (max-height:640px){.pics{max-width:240px}.pics.two{max-width:260px}figcaption{display:none}.opts button{padding-block:4px}}
</style>`);
const start=`<main id="deck"><section class="q" aria-label="Start"><div class="c"><h1>Roadmap ideas</h1><p>Eleven ideas for what comes next. The pictures are sketches, most of them on real screens from the game.</p>${INTRO.join('')}<div class="secs">${G.map((n,g)=>`<button type="button" data-go="${1+Q.findIndex(q=>q.g===g)}" data-g="${g}"><b>${n}</b><span></span></button>`).join('')}</div></div></section>\n`;
const NOT=/<p class="now"><b>Not on this page<\/b>.*?<\/p>/;const e0=src.lastIndexOf('<section class="q"'),end=src.slice(e0,src.indexOf('<script>',e0)).replace(NOT,'');
let js=src.slice(src.indexOf('<script>',e0));js='<script>const C='+JSON.stringify(C)+',G='+JSON.stringify(G)+';\n'+js.slice(js.indexOf("const KEY="));
js=js.replace("'backlog-picks-1'","'roadmap-picks-1'").replace('Backlog picks, 26 December','Roadmap ideas, 28 December');
js=js.replace(/<\/script>/,`
// each picture shrinks until its card fits without scrolling
const fitPics=()=>{for(const c of document.querySelectorAll('.c')){const p=c.querySelector('.pics');if(!p)continue;p.style.maxWidth='';for(let w=Math.min(400,p.clientWidth);w>150&&c.scrollHeight>c.clientHeight;w-=8)p.style.maxWidth=w+'px';}};
fitPics();addEventListener('resize',fitPics);document.fonts&&document.fonts.ready.then(fitPics);
</script>`);
fs.writeFileSync(path.join(R,'labs/roadmap-picks/index.html'),head+start+Q.map(card).join('\n')+'\n'+end+js);
