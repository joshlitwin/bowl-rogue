// Builds labs/gear-and-shots-picks/index.html from the text below, with the look and behaviour of labs/backlog-picks/. Pictures: tools/gear-and-shots-picks/shots.js. usage: node tools/gear-and-shots-picks/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),src=fs.readFileSync(path.join(R,'labs/backlog-picks/index.html'),'utf8');
const G=['Gear you use','Famous shots','Deeds for the wall','The league'];
const L=(k,c)=>[[k,.205,.44,c]];
const Q=[
 {id:'swap',g:0,n:'Trade places',img:L('swap','The two pins swap, and each keeps its value'),rule:'Once a game, tap two standing pins and they trade places.',more:'Bring your best pin to where you can hit it, or send one that’s about to cross the red line to the back. About $7. A few evenings.',lean:'I’d build this first.'},
 {id:'rerack',g:0,n:'Rerack',img:L('rerack','Every pin stays in its own row'),rule:'Once a game, press Rerack and the standing pins slide together toward the middle.',more:'Fallen pins come back in random spots, so the board scatters as a game goes on. This tidies it for one big ball. About $6. A few evenings.',lean:'I’d build this second. It’s one tap, and you can see what it does.'},
 {id:'rain',g:0,n:'Rain check',rule:'Once a run, in the shop, send the next boss away and a different one takes its place.',more:'This is your boss reroll. You know who you’re turning down but not who you’ll get, and there’s no Undo. The new boss is never one that’s already in the run. About $5. An evening.',lean:'I’d build this third. It’s the smallest job, and bosses are where runs end.'},
 {id:'twine',g:0,n:'Twine',img:L('twine','Hit one and both fall'),rule:'Once a game, tie two standing pins together. When one falls, the other falls and scores too.',more:'Tie a pin you can’t reach to one you can. It’s close to the String pin, except that you choose both ends. If either crosses the red line, the twine is gone. About $8. A few evenings.'},
 {id:'insure',g:0,n:'Insurance',img:L('insure','It scores and stays standing'),rule:'Once a game, tap a pin and then throw. If that pin is still standing afterward, it scores its value anyway.',more:'Throw at one big pin and insure the other. It pays up to 48 points, and only if the ball knocks something down. About $7. A few evenings.'},
 {id:'timeout',g:0,n:'Timeout',rule:'Once in each boss game, press Timeout and the boss’s rule is off for that frame.',more:'You save it for your biggest ball. Every boss needs its own answer for what “off” means, so it’s about a week. About $7.',lean:'I’d wait and see if Rain check is enough.'},
 {id:'wedge',g:0,n:'Wedges',img:L('wedge','This one grows but stays where it is'),rule:'Twice a game, tap a pin and hold it. It grows but doesn’t advance that frame.',more:'The rule is already written, so it’s an evening. But Brake, Last stand, Slow and Anchor all do something close to it.',lean:'I’d leave this one out, now that Trade places is on the list.'},
 {id:'heater',g:0,n:'Coin heater',rule:'Once a game, pay $3 and every standing pin grows one extra time. Each use costs $3 more than the last.',more:'It’s the only piece that spends your shop money on the lane, so there’s a use for cash late in a run. About $5. An evening or two.'},
 {id:'loaner',g:0,n:'Loaner',rule:'Once a game, tap a special pin and then a plain one. The plain one copies it until the game ends.',more:'You get your best rule twice, wherever you want it. Some pins couldn’t be copied, and that’s hard to show without words. About $8. A week.'},
 {id:'order',g:0,n:'Special order',rule:'Once a run, tap one of your pins in the shop. The next shop will have another one for sale.',more:'It’s a sure way to level up a pin you’ve built around. It takes one of the usual spots, at full price. About $6. An evening or two.'},
 {id:'splits',g:1,n:'Splits and pickups',t:'multi',rule:'Leave these pins standing, then knock them all down with your next ball. Tap the ones you want.',more:'They do happen. One friend’s log has a real 7-10 split, picked up with the next ball.',
  o:[['710','7-10 split','The two outside pins in the back row'],['big4','Big four','Two pins on each side'],['greek','Greek church','Three pins on one side and two on the other'],['baby','Baby split','Two pins on one side, like the 3 and 10']]},
 {id:'balls',g:1,n:'Great balls',t:'multi',rule:'Tap the ones you want. In 158 logged games there was one double, and never three in a row.',
  o:[['dbl','The Double','Two strikes in a row'],['three','Three in a row','Three strikes in a row in one game'],['one','One pin did it','A strike where the ball touches only one pin'],['grown','Strike on a grown lane','A strike with 100 points or more standing'],['mess','The messenger','A falling pin flies across and takes out a far one']]},
 {id:'pins1',g:2,n:'One pin’s big moment',t:'multi',rule:'Tap the ones you want.',
  o:[['pros','Two strikes of gold','Turn two Prospects into rare pins in one run (yours)'],['gut','Won in the gutter','Win on a gutter ball because a Runaway crosses'],['chain','Chain reaction','Set off one Bomb with another'],['glass','Full glass','Knock down a Glass pin worth 81'],['wreath','Last one standing','Leave the Wreath as the only pin up'],['call','Back from the brink','Beat a boss on a Last call']]},
 {id:'pins2',g:2,n:'Pins that take a plan',t:'multi',rule:'Tap the ones you want.',
  o:[['rake','Clean rake','Knock down the Rake and nothing else'],['king','King’s ransom','Get a Kingpin’s full limit from one hit'],['lock','Three under lock','Carry three pins worth 32 into the next game'],['bank','Full bank','Knock down a Piggy bank worth 128'],['turk','Grown turkey','Grow a Turkey pin up to 8'],['five','Five at once','Get five different bonuses on one ball']]},
 {id:'gear',g:2,n:'Gear, bosses and alleys',t:'multi',rule:'Tap the ones you want.',
  o:[['line','Off the line','Hit a 32 that Last stand is holding on the line'],['bolt','Bolted strike','Bowl a strike against Bolted pins'],['bar','Before the bar','Beat Sweep bar before the bar comes down'],['god','First time asking','Beat the god without the second try'],['moon','Full moon strike','Bowl a strike at Cherry Beach on a full moon'],['town','Every house in town','Beat a boss in every alley']]},
 {id:'lgshots',g:3,n:'Do league shots count?',t:'opts',rule:'If you make a famous shot in the league, does it go on your wall?',more:'The league keeps nothing for your main game today, apart from Cherry Beach’s wallpaper. One friend plays mostly there, and the 7-10 split in the logs looks like a league ball.',lean:'I’d count them.',
  o:[['yes','Yes, count them'],['no','No, main game only']]},
 {id:'name',g:3,n:'A name for the mechanic',t:'opts',rule:'She’ll be on the league’s board every night, next to your friends’ names.',more:'A name also gives you something to call her in the first run and when she visits.',lean:'I’d name her, and I like Dot. It’s short enough for the board, and bowlers line up on the dots.',
  o:[['dot','Dot','After the dots on the lane'],['lou','Lou'],['bern','Bernie'],['mech','Keep “The mechanic”']]}];
const INTRO=['<p class="now"><b>Gear</b> is ten pieces where you pick the moment. They’d share one button by the lane, and you could use one a frame. Prices are guesses until the bot has played with them.</p>',
 '<p class="now"><b>The wall</b> pays nothing and never shows a goal during a game. A shot gets called out the first time you make it. I left out patterns that almost never come up, like the bucket.</p>'];
const esc=s=>s.replace(/&/g,'&amp;');
const R0={cherry:559/258};
const pic=(q)=>`<div class="pics${q.two?' two':''}">`+q.img.map(([f,top,h,c])=>`<figure><div class="crop" style="aspect-ratio:1/${h}"><img src="img/${f}.jpg" alt="${c}" style="top:${-(top*(R0[f]||700/390)/h*100).toFixed(2)}%"></div><figcaption>${c}</figcaption></figure>`).join('')+'</div>';
const lean=Object.fromEntries(Q.filter(q=>q.lean).map(q=>[q.id,q.lean]));
const card=(q,i)=>`<section class="q" aria-label="${q.n}"><div class="c"><span class="tag">${G[q.g]} · ${i+1} of ${Q.length}</span>
<div class="head"><h2>${q.n}</h2></div>
<p class="rule">${q.rule}</p>${q.img?pic(q):''}${q.more?`<p>${q.more}</p>`:''}${lean[q.id]?`<p class="lean">${lean[q.id]}</p>`:''}
${q.t?`<div class="opts${q.t==='multi'?' multi':''}" role="group" aria-label="${q.n}">${(q.t==='multi'?q.o.concat([['-','None of these']]):q.o).map(([v,n,s])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}${s?`<span>${s}</span>`:''}</button>`).join('')}</div>`
 :`<div class="ynm" role="group" aria-label="${q.n}">${[['yes','Yes'],['maybe','Maybe'],['no','No']].map(([v,n])=>`<button type="button" data-q="${q.id}" data-v="${v}" aria-pressed="false">${n}</button>`).join('')}</div>`}
<textarea data-n="${q.id}" rows="1" placeholder="A note (optional)" aria-label="Note on ${q.n}"></textarea></div></section>`;
const C=Q.map(q=>({id:q.id,n:q.n,g:q.g,t:q.t||'ynm',o:q.o||[],none:'None of these'}));
let head=src.slice(0,src.indexOf('<main id="deck">')).replace('Backlog picks ·','Gear and famous shots ·').replace('</style>',`.pics{display:flex;flex-direction:column;gap:8px}.pics.two{flex-direction:row}.pics figure{flex:1;margin:0}.pics{max-width:400px;width:100%;margin:0 auto}
.crop{position:relative;overflow:hidden;border-radius:8px;background:var(--deep)}.crop img{position:absolute;left:0;width:100%;display:block}
@media (max-height:640px){.pics{max-width:240px}.pics.two{max-width:260px}figcaption{display:none}.opts button{padding-block:4px}}
.multi button{min-height:44px;padding-block:3px}@media (max-height:640px){.sum ol{font-size:13.5px;line-height:1.3}.sum li{margin-bottom:0}.tag{display:none}.multi{gap:4px}.multi button{font-size:15px;line-height:1.15;padding-block:2px}.multi button span{font-size:13px}}
</style>`);
const start=`<main id="deck"><section class="q" aria-label="Start"><div class="c"><h1>Gear and famous shots</h1><p>The ideas you asked for, from two of the teams. None of it is built.</p>${INTRO.join('')}<div class="secs">${G.map((n,g)=>`<button type="button" data-go="${1+Q.findIndex(q=>q.g===g)}" data-g="${g}"><b>${n}</b><span></span></button>`).join('')}</div></div></section>\n`;
const NOT=/<p class="now"><b>Not on this page<\/b>.*?<\/p>/;const e0=src.lastIndexOf('<section class="q"'),end=src.slice(e0,src.indexOf('<script>',e0)).replace(NOT,'');
let js=src.slice(src.indexOf('<script>',e0));js='<script>const C='+JSON.stringify(C)+',G='+JSON.stringify(G)+';\n'+js.slice(js.indexOf("const KEY="));
js=js.replace("'backlog-picks-1'","'gear-and-shots-picks-1'").replace('Backlog picks, 26 December','Gear and famous shots, 28 December');
js=js.replace(/<\/script>/,`
// each picture shrinks until its card fits without scrolling
const fitPics=()=>{for(const c of document.querySelectorAll('.c')){const p=c.querySelector('.pics');if(!p)continue;p.style.maxWidth='';for(let w=Math.min(400,p.clientWidth);w>150&&c.scrollHeight>c.clientHeight;w-=8)p.style.maxWidth=w+'px';}};
fitPics();addEventListener('resize',fitPics);document.fonts&&document.fonts.ready.then(fitPics);
</script>`);
fs.writeFileSync(path.join(R,'labs/gear-and-shots-picks/index.html'),head+start+Q.map(card).join('\n')+'\n'+end+js);
