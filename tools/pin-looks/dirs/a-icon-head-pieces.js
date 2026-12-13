// Designer A, direction 2 (bold): the rule is the head.
// Every special pin trades its round head for a 7x7 picture of its rule, cut out as a silhouette: a crown, a bell, an anchor, a flame.
// Read first: colour and body (a role's own piece shape, like chess: green stems grow, blue blocks move, gold pots pay...).
// Read second: the head's outline, which shows even in a packed rack where only the tops of the back pins can be seen.
// Plain pins keep the classic cream pin, so specials stand out. A pair is a totem: the first rule's head on top of the second's,
// a short body under them; 'tb' colours each head by its rule, 'lr' keeps each head in its own colour and splits the body.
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
// shade, base, light, inlay (the 'w' pixels in a picture)
var PAL={
  base: ['#c9b08a','#f3e2b8','#fffaf0','#c8382e'],
  speed:['#2c6a28','#46a23a','#8ad86a','#f3e2b8'],
  place:['#26418a','#3a66c2','#7aa2f0','#f3e2b8'],
  harv: ['#b47a12','#eab22a','#fde27a','#fff6d0'],
  ret:  ['#58286e','#8a4aae','#c890e6','#f3e2b8'],
  red:  ['#8a1e18','#c8382e','#f47a60','#f3e2b8'],
  lim:  ['#1e1a22','#3a3440','#6c6478','#f3e2b8'],
  which:['#11666a','#1f9a96','#62d8cc','#f3e2b8']};
// each role's body under the head: fill half-widths, top to bottom (a single pin's 8 rows; a pair stands on a two-row foot)
var BODY={
  base: [1,2,3,3,3,3,2,1],
  speed:[1,1,1,2,2,2,2,1],   // a stem: grows
  place:[1,2,2,3,3,3,3,3],   // a block on a flat foot: moves, or won't
  harv: [1,2,3,3,3,3,2,1],   // a pot: pays
  ret:  [2,1,1,2,3,3,2,1],   // a collar, then the belly: comes back
  red:  [1,1,2,3,3,3,3,2],   // a skirt that leans on the line
  lim:  [1,1,1,1,1,1,2,3],   // a column on a plinth: the limit
  which:[1,1,2,3,2,1,1,2]};  // a lamp post: its neighbours
// the heads, 7x7: '#' the piece, 'w' an inlay in a light colour, '.' empty (holes get the outline colour)
var I={
  plain:   ['.......','..###..','.#####.','.#####.','.#####.','..###..','...#...'],   // only in a pair: a plain round head
  tap:     ['.......','..###..','.#...#.','.#...#.','.#...#.','..###..','.......'],   // untouched: a ring
  runner:  ['#######','.#####.','..###..','#######','.#####.','..###..','...#...'],   // two arrowheads toward you
  glass:   ['...#...','..#w#..','.#www#.','#wwwww#','.#www#.','..#w#..','...#...'],   // a pane, a diamond
  sleeper: ['#######','#######','....##.','...##..','..##...','#######','#######'],   // Z
  fuse:    ['....##.','...##..','..##...','.######','...##..','..##...','.##....'],   // a bolt
  burner:  ['...#...','..##...','..###..','.####..','.#####.','#######','.#####.'],   // a flame
  target:  ['...#...','..###..','.#...#.','###.###','.#...#.','..###..','...#...'],   // crosshairs
  fading:  ['##.....','##.....','##.##..','##.##..','##.##.#','##.##.#','##.##.#'],   // bars running down
  forfeit: ['##...##','###.###','.#####.','..###..','.#####.','###.###','##...##'],   // X
  channel: ['.......','.##...#','####.##','##.####','#...##.','.......','.......'],   // a wave: misses
  openf:   ['##...##','##...##','##...##','##...##','##...##','#######','#######'],   // an open box
  quick:   ['..###..','..###..','#######','#######','#######','..###..','..###..'],   // plus
  anchor:  ['...#...','..#.#..','...#...','#######','...#...','#..#..#','.#####.'],   // an anchor
  rake:    ['...#...','...#...','...#...','#######','#.#.#.#','#.#.#.#','#.#.#.#'],   // a rake
  bench:   ['.......','#######','#######','##...##','##...##','##...##','.......'],   // a bench
  slow:    ['#######','.#####.','..###..','...#...','..###..','.#####.','#######'],   // an hourglass
  pull:    ['...#...','..###..','.#####.','#######','..###..','..###..','..###..'],   // an arrow away from you
  huddle:  ['.#####.','#.....#','#.###.#','#.###.#','#.###.#','#.....#','.#####.'],   // gathered round
  twin:    ['.#...#.','###.###','.#...#.','###.###','###.###','###.###','.#...#.'],   // two little pins
  veteran: ['...#...','..###..','.##.##.','##...##','...#...','..###..','.##.##.'],   // two stripes
  rookie:  ['.......','...#...','..###..','.##.##.','##...##','#.....#','.......'],   // one stripe
  landslide:['#......','##.....','###....','####...','#####..','######.','#######'],  // a slope
  furnace: ['#.#.#.#','#######','#######','##www##','##www##','#######','##...##'],   // a stove
  legacy:  ['.#####.','#######','#######','.#####.','...#...','...#...','..###..'],   // a tree
  head:    ['...#...','..###..','.#####.','...#...','...#...','.......','#######'],   // up off the line
  crown:   ['#..#..#','##.#.##','#######','#######','#w#w#w#','#######','.......'],   // a crown
  king:    ['...#...','..###..','.#####.','#######','.#####.','..###..','...#...'],   // the head pin: a diamond
  echo:    ['#...#..','.#...#.','.##..##','.##..##','.##..##','.#...#.','#...#..'],   // two arcs
  encore:  ['..####.','.##....','##.....','##.....','##.....','.##....','..####.'],   // a moon: late
  ringer:  ['...#...','..###..','.#####.','.#####.','.#####.','#######','...#...'],   // a bell
  gutter:  ['#.....#','#..#..#','#.###.#','#.###.#','#..#..#','#.....#','#######'],   // a ball in the gutter
  doubles: ['###....','#w#....','###....','.......','....###','....#w#','....###'],   // two of the same
  respot:  ['##...##','##...##','..###..','..###..','..###..','##...##','##...##'],   // spots
  messenger:['#######','#w###w#','##w#w##','###w###','#######','#######','.......'], // an envelope
  edge:    ['##.....','##.....','##.....','##.....','##.....','#######','#######'],   // an edge
  bomb:    ['.....#.','..###..','.#####.','#######','#######','#######','.#####.'],   // a bomb
  toll:    ['.#####.','#######','###w###','###w###','###w###','#######','.#####.'],   // a coin
  kick:    ['..#####','....###','...####','..###.#','.###...','###....','##.....'],   // flies off
  runaway: ['...#...','...#...','#..#..#','.#####.','..###..','...#...','#######'],   // down onto the line
  breakaway:['...#...','..###..','.#####.','...#...','.......','###.###','###.###'],  // the line breaks, back up
  foul:    ['#######','#######','.......','#######','.......','#######','#######'],   // three lines: three times
  shield:  ['#######','###w###','###w###','###w###','.##w##.','..###..','...#...'],   // a shield
  rent:    ['...#...','..###..','.#####.','#######','.##.##.','.##.##.','.##.##.'],   // a house
  tall:    ['#######','#######','..###..','..###..','..###..','#######','#######'],   // a beam
  prize:   ['...#...','.######','##.#...','.#####.','...#.##','######.','...#...'],   // $
  dwood:   ['#.....#','##...##','.##.##.','..###..','...#...','.......','#######'],   // gathered in
  mirror:  ['#.....#','##...##','###.###','###.###','###.###','##...##','#.....#'],   // mirrored halves
  pennant: ['##.....','####...','######.','####...','##.....','#......','#......'],   // a flag
  lantern: ['..###..','..#.#..','.#####.','.#www#.','.#www#.','.#####.','..###..']};  // a lamp
// the classic pin, for Plain: fill half-widths
var CLASSIC=[1,1,1,1,0,0,1,2,2,3,3,3,3,2,2,1];
var cache={};
// compose the fill: a grid of {f:family, t:'#'|'w'} (null empty), then outline and light
function compose(kind,split){
  var ks=kind.split('+'),a=ks[0],b=ks[1],rows=[],W=9,C=4;
  function blank(){var r=[];for(var i=0;i<W;i++)r.push(null);return r;}
  rows.push(blank());   // room for the outline
  function icon(id,f){var m=I[id];for(var j=0;j<7;j++){var r=blank();for(var i=0;i<7;i++){var ch=m[j][i];if(ch!=='.')r[i+1]={f:f,t:ch};}rows.push(r);}}
  function band(hws,f,fr){for(var j=0;j<hws.length;j++){var r=blank(),h=hws[j];for(var dx=-h;dx<=h;dx++)r[C+dx]={f:fr?fr(dx):f,t:'#'};rows.push(r);}}
  var fa=FAM[a]||'base';
  if(a==='plain'&&!b){band(CLASSIC,'base');}
  else if(!b){icon(a,fa);band([1],fa);band(BODY[fa],fa);}
  else{var fb=FAM[b]||'base';
    if(split==='lr'){icon(a,fa);band([1],fa);icon(b,fb);band([1],fb);band([2,3],null,function(dx){return dx<0?fa:dx>0?fb:fb;});}
    else{icon(a,fa);band([1],fa);icon(b,fb);band([1],fb);band([2,3],fb);}}
  rows.push(blank());
  return rows;}
function colour(rows,sc){   // scale the fill, ring it with the outline, light it from the upper left
  var H=rows.length*sc,W=9*sc,f=[],g=[];
  for(var y=0;y<H;y++){f.push([]);for(var x=0;x<W;x++)f[y].push(rows[Math.floor(y/sc)][Math.floor(x/sc)]);}
  function at(x,y){return y>=0&&y<H&&x>=0&&x<W?f[y][x]:null;}
  var top=H,bot=0;
  for(var y=0;y<H;y++){g.push([]);for(var x=0;x<W;x++){var p=f[y][x],c=null;
    if(p){var P=PAL[p.f];
      if(p.t==='w')c=P[3];
      else{var ul=!at(x-1,y)||!at(x,y-1),dr=!at(x+1,y)||!at(x,y+1)||(sc>1&&(!at(x+2,y)));
        c=ul?P[2]:dr?P[0]:P[1];}}
    else{for(var j=-1;j<=1&&!c;j++)for(var i=-1;i<=1;i++)if(at(x+i,y+j)){c=OUT;break;}}
    if(c){top=Math.min(top,y);bot=Math.max(bot,y);}
    g[y].push(c);}}
  return{g:g,w:W,h:H,top:top,bot:bot,C:(W-1)/2};}
function get(kind,split,big){var k=kind+'|'+split+'|'+(big?1:0);if(cache[k])return cache[k];
  return cache[k]=colour(compose(kind,split),big?2:1);}
(window.PINLOOKS=window.PINLOOKS||[]).push({id:'a-icon-head-pieces',name:'Rule picture as the head',by:'A',
  pitch:'Each special pin’s head is a cut-out picture of its rule (crown, bell, anchor, flame), on a body coloured and shaped by its role, like chess pieces: green stems grow, blue blocks move, gold pots pay, plum collars come back, red skirts work the red line, black columns lift the limit, teal lamp posts help neighbours. A pair is a totem of two heads.',
  draw:function(q,X,Y,kind,o){var big=o.size==='big',sp=get(kind,o.split==='lr'?'lr':'tb',big),s=big?2:1;
    if(!big){q.fillStyle='#3b1f12';q.fillRect(X-3,Y,7,2);}else{q.fillStyle='rgba(42,22,14,.5)';q.fillRect(X-18,Y+1,37,4);}
    var x0=big?X-9*s:X-4,y0=Y-sp.bot*s-(s-1);   // the outline's bottom row sits on Y
    for(var y=sp.top;y<=sp.bot;y++)for(var x=0;x<sp.w;x++){var c=sp.g[y][x];if(!c)continue;q.fillStyle=c;q.fillRect(x0+x*s,y0+y*s,s,s);}}
});})();
