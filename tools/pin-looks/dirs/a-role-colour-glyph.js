// Designer A, direction 1 (ship tomorrow): role colour, rule sign.
// Read first: the pin's colour is its role (a suit). Read second: a 5x5 sign on the head names the rule (a rank).
// The sign sits on the head because in a rack only the tops of the back pins show. Plain pins stay cream with no sign.
// A pair keeps the same shape: the first rule's sign on the head, the second's on the belly; 'tb' colours head and body by rule,
// 'lr' colours left and right halves.
(function(){
var FAM={plain:'base',tap:'base',
  runner:'speed',glass:'speed',sleeper:'speed',fuse:'speed',burner:'speed',target:'speed',fading:'speed',forfeit:'speed',channel:'speed',openf:'speed',quick:'speed',
  anchor:'place',rake:'place',bench:'place',slow:'place',pull:'place',
  huddle:'ret',twin:'ret',veteran:'ret',landslide:'ret',furnace:'ret',legacy:'ret',rookie:'ret',head:'ret',
  crown:'harv',king:'harv',echo:'harv',encore:'harv',ringer:'harv',gutter:'harv',doubles:'harv',respot:'harv',messenger:'harv',edge:'harv',bomb:'harv',toll:'harv',kick:'harv',
  runaway:'red',breakaway:'red',foul:'red',shield:'red',rent:'red',
  tall:'lim',prize:'lim',dwood:'lim',
  mirror:'which',pennant:'which',lantern:'which'};
var OUT='#2a160e';
// each role: shade, base, light, glint, sign. Gold and cream take a dark sign; the rest a cream one.
var PAL={
  base: ['#c9b08a','#f3e2b8','#fbf0d6','#ffffff','#5a3a22'],   // the plain pin: the game's cream
  speed:['#2c6a28','#46a23a','#6cc456','#b4ec90','#f6f0dc'],   // grows: green
  place:['#26418a','#3a66c2','#6a92e4','#b8ccf6','#f6f0dc'],   // moves: blue
  harv: ['#b47a12','#eab22a','#f8d24e','#fff0a8','#3e2208'],   // pays: gold
  ret:  ['#58286e','#8a4aae','#b076d2','#e0bcf2','#f6f0dc'],   // comes back: plum
  red:  ['#8a1e18','#c8382e','#e86450','#ffb8a0','#f6f0dc'],   // the red line: red
  lim:  ['#1e1a22','#3a3440','#5a5262','#9a92a6','#f6f0dc'],   // lifts the limit: warm black
  which:['#11666a','#1f9a96','#4cc4ba','#b4f2e8','#f6f0dc']};  // helps its neighbours: teal
// the signs, 5x5, each a picture of what the rule does
var S={
  tap:     ['.....','.###.','.#.#.','.###.','.....'],   // untouched: a ring left alone
  runner:  ['#####','.###.','..#..','#####','.###.'],   // two arrowheads toward you: advances two rows
  glass:   ['..#..','.#.#.','#...#','.#.#.','..#..'],   // a hollow diamond: fragile
  sleeper: ['#####','...#.','..#..','.#...','#####'],   // Z
  fuse:    ['...#.','..#..','.###.','..#..','.#...'],   // a spark
  burner:  ['..#..','.##..','.###.','#####','.###.'],   // a flame
  target:  ['.###.','#...#','#.#.#','#...#','.###.'],   // a target
  fading:  ['#....','#.#..','#.#.#','#.#.#','#.#.#'],   // bars getting shorter: wears out
  forfeit: ['#...#','.#.#.','..#..','.#.#.','#...#'],   // X: out for the game
  channel: ['.....','.#...','#.#.#','...#.','.....'],   // a wave: misses
  openf:   ['#...#','#...#','#...#','#...#','#####'],   // an open box: a frame that isn't a strike
  quick:   ['..#..','..#..','#####','..#..','..#..'],   // plus: Growth +1
  anchor:  ['..#..','#####','..#..','#.#.#','.###.'],   // an anchor
  rake:    ['..#..','..#..','#####','#.#.#','#.#.#'],   // a rake
  bench:   ['.....','#####','#...#','#...#','.....'],   // a bench
  slow:    ['#####','.###.','..#..','.###.','#####'],   // an hourglass
  pull:    ['..#..','.###.','#.#.#','..#..','..#..'],   // an arrow away from you: back two rows
  huddle:  ['.#.#.','#...#','..#..','#...#','.#.#.'],   // dots round a centre
  twin:    ['.#.#.','.#.#.','.#.#.','.#.#.','.#.#.'],   // two of it
  veteran: ['..#..','.#.#.','#.#.#','.#.#.','#...#'],   // two stripes: the run
  rookie:  ['.....','..#..','.#.#.','#...#','.....'],   // one stripe: the game
  landslide:['#....','##...','#.#..','#..#.','#####'],  // a slope
  furnace: ['#.#.#','#####','#...#','#...#','#####'],   // a stove
  legacy:  ['#.#.#','#.#.#','.###.','..#..','..#..'],   // a tree
  head:    ['..#..','.###.','#####','.....','#####'],   // up off the line: a head start
  crown:   ['.....','#.#.#','#####','#####','.....'],   // a crown
  king:    ['..#..','.###.','#####','.###.','..#..'],   // the head pin, a solid diamond
  echo:    ['#..#.','.#..#','.#..#','.#..#','#..#.'],   // two arcs: counts again
  encore:  ['.###.','##...','#....','##...','.###.'],   // a moon: late in the game
  ringer:  ['..#..','.#.#.','.#.#.','#####','..#..'],   // a bell
  gutter:  ['#...#','#...#','#.#.#','#...#','#...#'],   // a ball between the rails
  doubles: ['##...','##...','.....','...##','...##'],   // two of the same
  respot:  ['#.#.#','.....','#.#.#','.....','#.#.#'],   // spots
  messenger:['#####','##.##','#.#.#','#...#','#####'],  // an envelope
  edge:    ['#....','#....','#....','#....','#####'],   // an edge
  bomb:    ['..#..','#.#.#','.###.','#.#.#','..#..'],   // a burst
  toll:    ['.###.','#.#.#','#.#.#','#.#.#','.###.'],   // a coin
  kick:    ['..###','...##','..#.#','.#...','#....'],   // flies off
  runaway: ['..#..','..#..','#.#.#','.###.','#####'],   // an arrow down onto the line
  breakaway:['..#..','.###.','..#..','.....','##.##'],  // a broken line, and back up
  foul:    ['#####','.....','#####','.....','#####'],   // three lines: three times
  shield:  ['#####','#...#','#...#','.#.#.','..#..'],   // a shield
  rent:    ['..#..','.###.','#####','.#.#.','.#.#.'],   // a house
  tall:    ['#####','..#..','..#..','..#..','#####'],   // a beam: past the limit
  prize:   ['.####','#.#..','.###.','..#.#','####.'],   // $
  dwood:   ['#...#','.#.#.','..#..','.....','#####'],   // gathered in
  mirror:  ['#...#','##.##','#.#.#','##.##','#...#'],   // two halves, mirrored
  pennant: ['###..','####.','###..','#....','#....'],   // a flag
  lantern: ['#...#','.###.','.###.','.###.','#...#']};  // a lit lamp
// Shapes as half-widths (outer, outline included) row by row. 'neck': the first body row; 'head'/'belly': the sign's top row; 'sc': sign scale.
// Lane: 9 wide, 18 tall, foot at Y. Big (the shop): 23 wide, 40 tall, drawn at 2x, so about 80 px; the same pin with its sign at 2x.
var LANE={hw:[2,3,3,3,3,3,2,1,2,3,4,4,4,4,4,3,2,1],neck:8,head:1,belly:10,sc:1,s:1};
var BIG={hw:[3,5,6,7,7,7,7,7,7,7,7,7,7,7,6,5,4,4,4,5,6,7,8,9,10,10,10,11,11,11,11,11,11,11,11,10,10,9,8,6],neck:18,head:3,belly:25,sc:2,s:2};
var cache={};
function build(kind,split,G){
  var ks=kind.split('+'),a=ks[0],b=ks[1],H=G.hw.length,W=2*Math.max.apply(null,G.hw)+1,C=(W-1)/2,g=[];
  var fa=PAL[FAM[a]||'base'],fb=b?PAL[FAM[b]||'base']:fa;
  function famAt(dx,y){if(!b)return fa;if(split==='lr')return dx<0?fa:dx>0?fb:(y<G.neck?fa:fb);return y<G.neck?fa:fb;}
  for(var y=0;y<H;y++){g.push([]);var h=G.hw[y],up=y>0?G.hw[y-1]:-1,dn=y<H-1?G.hw[y+1]:-1;
    for(var x=0;x<W;x++){var dx=x-C,ax=Math.abs(dx),c=null;
      if(ax<=h){var edge=ax===h||y===0||y===H-1||ax>up||ax>dn;
        if(edge)c=OUT;
        else{var P=famAt(dx,y),u=(dx+h)/(2*h);   // u: 0 at the left edge, 1 at the right
          c=u>.72?P[0]:P[1];
          if(G.s===1){if(dx===-(h-1))c=P[2];}
          else if(u<.34&&u>.12)c=P[2];
          if(G.s===1?(dx===-(h-1)&&(y===1||y===9)):(u>.12&&u<.3&&(y===2||y===3||y===21||y===22)))c=P[3];}}   // a glint, upper left
      g[y].push(c);}}
  // a pair: a dark seam where the two colours meet, so the halves read even when the colours are close
  if(b&&G.s===2){if(split==='lr'){for(var y2=1;y2<H-1;y2++)if(g[y2][C]&&g[y2][C]!==OUT)g[y2][C]=OUT;}
    else{for(var x2=0;x2<W;x2++)if(g[G.neck-1][x2]&&g[G.neck-1][x2]!==OUT)g[G.neck-1][x2]=OUT;}}
  function sign(id,top){var s=S[id];if(!s)return;var n=G.sc,x0=C-Math.floor(5*n/2);
    for(var j=0;j<5;j++)for(var i=0;i<5;i++)if(s[j][i]==='#')for(var yy=0;yy<n;yy++)for(var xx=0;xx<n;xx++){var x=x0+i*n+xx,y=top+j*n+yy;g[y][x]=famAt(x-C,y)[4];}}
  sign(a,G.head);if(b)sign(b,G.belly);
  return{g:g,w:W,h:H,C:C,s:G.s};}
function get(kind,split,big){var k=kind+'|'+split+'|'+(big?1:0);return cache[k]||(cache[k]=build(kind,split,big?BIG:LANE));}
function blit(q,X,Y,sp){var s=sp.s;for(var y=0;y<sp.h;y++)for(var x=0;x<sp.w;x++){var c=sp.g[y][x];if(!c)continue;q.fillStyle=c;q.fillRect(X+(x-sp.C)*s,Y-(sp.h-1-y)*s-(s-1),s,s);}}
(window.PINLOOKS=window.PINLOOKS||[]).push({id:'a-role-colour-glyph',name:'Role colour, rule sign',by:'A',
  pitch:'Colour says what kind of thing a pin does: green grows, blue moves, gold pays, plum comes back, red works the red line, black lifts the limit, teal helps its neighbours. A small sign on the head says which pin it is. A pair carries both signs, head and belly.',
  draw:function(q,X,Y,kind,o){var big=o.size==='big',sp=get(kind,o.split==='lr'?'lr':'tb',big);
    if(!big){q.fillStyle='#3b1f12';q.fillRect(X-3,Y,7,2);}
    else{q.fillStyle='rgba(42,22,14,.5)';q.fillRect(X-18,Y+1,37,4);}
    blit(q,X,Y,sp);}
});})();
