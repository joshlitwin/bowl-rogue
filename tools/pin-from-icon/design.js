// Pins from their icons (Josh, 13 December, 20:17: "I'd love to have the look and feel of each pin match the icon colouring and texture once
// they're set"). One material per pin type: its icon's standout colour as the ramp (w l m d, light to dark, taken from the icon's own pixels where
// it has them) and a texture that says what the icon is made of. Textures are the game's own (ptex) plus the few new ones in NEWTX below.
// n: what the pin is made of, in words (the game shows it as the material). Read by tools/pin-from-icon/build.js.
module.exports={
 runner:   {n:'red canvas, white laces, a cream sole',r:['#ffd8c8','#e24030','#c02024','#7a1e1e'],tx:'laces'},
 anchor:   {n:'blue ship iron, a rope band',  r:['#9ab4d0','#6a88aa','#3e5878','#1a2638'],tx:'ropeband'},
 glass:    {n:'clear cyan crystal',           r:['#ffffff','#7ad8f4','#3aa8d8','#1a5a8a'],tx:'gloss'},
 huddle:   {n:'candle wax, a flame at the top',r:['#fff6dc','#f4dfac','#e4c490','#a8845a'],tx:'flame'},
 crown:    {n:'gold, a band of red jewels',   r:['#fee494','#f2ba4d','#c98a2e','#6d3a10'],tx:'jewels'},
 king:     {n:'turned walnut, a cream cross on its head',r:['#c88a5e','#a0623a','#67381e','#2b0d04'],tx:'kingcross'},
 mirror:   {n:'silver glass in a gilt rim',   r:['#ffffff','#cedbdf','#9eb0b4','#52514d'],tx:'gilt'},
 twin:     {n:'cherry red, a green stem',     r:['#ff8a8a','#e9362c','#c2141e','#820e22'],tx:'stem'},
 echo:     {n:'tuning-fork steel, blue rings',r:['#dbdfdc','#b2b9c0','#7e8c99','#3a4652'],tx:'ripple2',rc:['#6fb9e2','#399bc2']},
 encore:   {n:'red stage velvet',             r:['#e0505a','#b71629','#88081b','#3a0610'],tx:'vlines'},
 ringer:   {n:'a wooden charity box, a red heart',r:['#d8985c','#a3653a','#7b4422','#3a1a0c'],tx:'heart'},
 sleeper:  {n:'life-ring red and white',      r:['#ff8a6a','#e24f3a','#b72f2d','#6a1414'],tx:'bands'},
 runaway:  {n:'red gingham bundle',           r:['#ff6a5a','#e9362c','#b71629','#690710'],tx:'check'},
 tall:     {n:'ladder pine, rungs',           r:['#f0c88a','#dba35f','#a26a43','#4b2c19'],tx:'slats'},
 veteran:  {n:'a gold medal on a blue ribbon',r:['#fff0a0','#f9cb67','#eaac48','#b26f26'],tx:'medal'},
 pennant:  {n:'blue felt, a gold star',       r:['#5a9ac8','#22638c','#124565','#0a2638'],tx:'star'},
 fuse:     {n:'dynamite paper, wrapped',      r:['#ff9a7a','#ea5436','#c02024','#6a1010'],tx:'wrap'},
 burner:   {n:'charcoal, glowing',            r:['#7a7b80','#555659','#373435','#18171a'],tx:'embers'},
 gutter:   {n:'charcoal drain grate',         r:['#8a9496','#5e686a','#3e4648','#1a1e20'],tx:'slats'},
 target:   {n:'archery rings, blue and cream',r:['#fdf3d4','#50a2c5','#31467f','#1a2448'],tx:'target'},
 landslide:{n:'warm brown tumbled stone',     r:['#d8b890','#b08a62','#7d5a3e','#3a2618'],tx:'spangle'},
 fading:   {n:'a ghost: pale blue-grey, two dark eyes',r:['#eaf4f5','#c4d8e0','#9ab8c8','#5a7a8a'],tx:'ghost'},
 furnace:  {n:'fire brick, glowing',          r:['#e0906a','#c06c4a','#793c2a','#431f11'],tx:'brick'},
 breakaway:{n:'parachute silk, red and cream panels',r:['#f07a6a','#d04a3e','#9f4037','#5a1c14'],tx:'canopy'},
 prize:    {n:'banknote green, a paper band', r:['#c3d394','#7aa86a','#557c49','#26492e'],tx:'plate'},
 forfeit:  {n:'white flag cloth on a wooden pole',r:['#ffffff','#f5f2e3','#bcb4a1','#7a705e'],tx:'flagpole'},
 doubles:  {n:'ivory dice, black pips',         r:['#fffaf0','#f3e5c4','#e1bd88','#a8845a'],tx:'pips'},
 channel:  {n:'horseshoe steel, a green clover',r:['#ffffff','#cbd6d7','#737579','#3a3c40'],tx:'clover',fl:['#5f9a34','#3b7331'],fd:.7},
 dwood:    {n:'piggy-bank pink china',        r:['#ffd0d6','#fe99a5','#da708b','#8a2a44'],tx:'gloss'},
 respot:   {n:'gold wood, coloured balls',    r:['#f3c661','#d8a040','#b17620','#5a3a10'],tx:'flecks',fl:['#1a773f','#501a4d','#d83a2a','#fbebc3'],fd:.74},
 legacy:   {n:'relay baton, red and white',   r:['#ff6a6a','#d8283a','#b71629','#5a0c10'],tx:'candy'},
 messenger:{n:'pizza: golden cheese, big pepperoni',r:['#ffe08a','#f6c050','#e09a30','#9a5a1a'],tx:'pepperoni'},
 foul:     {n:'whistle chrome, a red foul line',r:['#ffffff','#dae4e4','#adbab9','#6b7a7c'],tx:'foul'},
 openf:    {n:'sky in a wooden window frame', r:['#d8f4fc','#9ee1f5','#57afeb','#2a6a9a'],tx:'pane'},
 rake:     {n:'rake handle wood, steel tines',r:['#e0a878','#b17549','#86563a','#3e2414'],tx:'tines'},
 bench:    {n:'park-bench slats on iron legs',r:['#c88a5e','#8b543b','#6a3c28','#2e180e'],tx:'benchiron'},
 rookie:   {n:'pencil yellow, a pink eraser', r:['#ffe07a','#f3b634','#cd6f11','#6a3a08'],tx:'pencil'},
 edge:     {n:'pool blue, a white board edge',r:['#c8ecfc','#94d4f8','#508c95','#264a52'],tx:'edgeline'},
 quick:    {n:'beanstalk green',              r:['#b6ee94','#60a74a','#357e3d','#16301a'],tx:'nodes'},
 head:     {n:'lightning yellow',             r:['#fff6a0','#ffea6a','#fddb09','#99550c'],tx:'chev'},
 lantern:  {n:'deep orange glow behind dark iron bars, a dark cap',r:['#ffb060','#f07a24','#d04a0a','#7a2a06'],tx:'bars'},
 slow:     {n:'snail-shell spiral',           r:['#f1cd8e','#dba35f','#ac6c3b','#5a3018'],tx:'spiral'},
 shield:   {n:'shield steel, a red cross',    r:['#eeeeea','#d2d2ce','#95989b','#534447'],tx:'cross'},
 bomb:     {n:'black iron bomb, shining',     r:['#5a5e6c','#2c303c','#13151c','#060608'],tx:'gloss'},
 toll:     {n:'brass token, stamped',         r:['#fee576','#fcce35','#b87513','#84430b'],tx:'polish'},
 kick:     {n:'boot leather, scuffed',        r:['#c89a70','#986540','#694230','#2e180c'],tx:'scuff'},
 pull:     {n:'slingshot wood, a red rubber band',r:['#e0a878','#c38549','#7f5538','#3e2414'],tx:'sling'}
};
// textures added for these pins (x y lane pixels, y 0 the head; p 0..1 across the row; c the tone the shape gives; R the ramp)
module.exports.NEWTX=`
  case 'laces':return y>=12?(c==='w'||c==='l'?'#ffffff':'#e8dcc0'):y>=8&&y<=12&&(x+y)%3===0&&p>.3&&p<.7?'#fceabd':R[c];
  case 'medal':return y<=9&&y>3?((x>>1)%2?'#3d6b8e':'#2a4c6a'):R[c];
  case 'sling':return y>=7&&y<=9?(c==='w'||c==='l'?'#bf4d3f':'#9f4037'):R[c];
  case 'flame':return y<=2?(y===0?'#ffd866':'#e69c43'):y===3?R.d:R[(y>6&&x===2&&h>.5)?'w':c];
  case 'stem':return y<=3?(c==='w'||c==='l'?'#5f9a34':'#3b7331'):R[c];
  case 'heart':return (y===9&&(x===3||x===5))||(y===10&&x>=3&&x<=5)||(y===11&&x===4)?'#cc1223':R[(x+((y*3)>>2))%3===0&&h>.4?pdarker(c):c];
  case 'star':return (y===10&&x>=3&&x<=5)||((y===9||y===11)&&x===4)||(y===12&&(x===3||x===5))?'#e4b85b':R[c];
  case 'canopy':return y>=3&&(x>>1)%2?(c==='w'||c==='l'?'#fdf3d4':'#d8cfba'):R[c];
  case 'ghost':return (y===2||y===3)&&x!==4?'#1e2a30':R[c];
  case 'pepperoni':return y>4&&((x+(y>>2))%4<2)&&(y%4<2)?(c==='w'||c==='l'?'#c84a2a':'#8a2410'):R[c];
  case 'jewels':return y===7?(x%2?'#bb2831':'#fee494'):y===8?'#8a1a20':R[c];
  case 'flagpole':return p<.2&&y>=2?(c==='w'||c==='l'?'#c08659':'#7a4a2a'):y>=8&&y<=10&&(y-8)===Math.round(1+Math.sin(x*1.6))?'#bcb4a1':R[c];
  case 'pipsred':return (y===7||y===13)&&(x===3||x===5)||y===10&&x===4?'#c8332c':R[c];
  case 'candy':return ((x+y)%4+4)%4<2&&y>3?(c==='w'||c==='l'?'#fdeedd':'#e0c8c0'):R[c];
  case 'pane':return x===4||y===11||y===5?(c==='w'||c==='l'?'#c08659':'#683a25'):R[c];
  case 'pencil':return y<=3?(c==='w'||c==='l'?'#f0909a':'#d86870'):y===4?'#acc3cc':R[x%2&&y>5?pdarker(c):c];
  case 'bars':return y<=3?(c==='w'||c==='l'?'#5a3a28':'#2a160e'):(x===2||x===6)&&y>3||y===4||y===15?'#2a160e':R[c];
  case 'spiral':return R[((Math.round(Math.hypot(x-4,(y-10)*.8)*1.2+Math.atan2(y-10,x-4)*0.6)%2+2)%2)<1&&y>4?pdarker(c):c];
  case 'ripple2':return y%3===0?M.rc[c==='w'||c==='l'?0:1]:R[c];
  case 'ropeband':return y===8||y===9?(c==='w'||c==='l'?'#e4c490':'#a8845a'):R[h>.82?plighter(c):h<.2?pdarker(c):c];
  case 'gilt':return y===4||y===5||y===16?(c==='w'||c==='l'?'#f1cd8e':'#b08a4a'):y<11&&y>5?R[p<.62?'w':'l']:R[p<.2||p>.85?'l':p<.55?'m':'d'];
  case 'clover':return y===9||y===10?(c==='w'||c==='l'?'#6fba3a':'#3b7331'):h>M.fd&&c!=='w'?M.fl[Math.floor(phash(y,x)*M.fl.length)]:R[c];
  case 'kingcross':return y<=3?((y===1||y===3)&&x===4||y===2&&x>=3&&x<=5?'#fdf3d4':R.d):R[y%3===2?pdarker(c):y%3===0?plighter(c):c];
  case 'benchiron':return y>=13?(c==='w'||c==='l'?'#7a7a80':'#3c3e45'):y%3===2?R.d:R[c];
  case 'cross':return y>4&&(x===4||y===10)?(c==='w'||c==='l'?'#cc1223':'#9b1c25'):R[c];
`;
