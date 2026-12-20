// Direction C2: crest pins. The head is the pin's crest; the worth is painted on its belly.
(function(){
// shared by both C directions: role of each pin and a 5x5 pictogram for each
const ROLE={plain:'plain',
 runner:'grow',glass:'grow',sleeper:'grow',fuse:'grow',burner:'grow',target:'grow',fading:'grow',forfeit:'grow',channel:'grow',openf:'grow',quick:'grow',
 mirror:'feed',pennant:'feed',lantern:'feed',tall:'feed',prize:'feed',dwood:'feed',
 huddle:'ret',twin:'ret',veteran:'ret',landslide:'ret',furnace:'ret',legacy:'ret',rookie:'ret',head:'ret',
 anchor:'place',slow:'place',rake:'place',bench:'place',pull:'place',
 runaway:'line',breakaway:'line',foul:'line',shield:'line',rent:'line',
 crown:'harv',king:'harv',echo:'harv',encore:'harv',ringer:'harv',gutter:'harv',messenger:'harv',doubles:'harv',respot:'harv',edge:'harv',bomb:'harv',toll:'harv',kick:'harv',tap:'harv'};
// [light, mid, dark]
const RC={grow:['#9ff07a','#46b83c','#1c4a18'],feed:['#ffa8dc','#e0489c','#5a1438'],ret:['#9ad8ff','#2f8ee8','#10305a'],
 place:['#d4b8ff','#8a5ae8','#2e1660'],line:['#ffa090','#e2382a','#5a1008'],harv:['#ffe890','#f0b018','#5a3c04'],plain:['#ffffff','#d8d0c0','#4a4038']};
const G={
 runner:   ['#.#.#','#.#.#','#####','.###.','..#..'],
 glass:    ['..#..','.#.#.','#...#','.#.#.','..#..'],
 sleeper:  ['#####','...#.','..#..','.#...','#####'],
 fuse:     ['.#...','..#..','.###.','.###.','.###.'],
 burner:   ['..#..','.##..','.###.','##.##','#####'],
 target:   ['.###.','#...#','#.#.#','#...#','.###.'],
 fading:   ['.###.','##...','#....','##...','.###.'],
 forfeit:  ['#...#','.#.#.','..#..','.#.#.','#...#'],
 channel:  ['.....','.#...','#.#.#','...#.','#####'],
 openf:    ['#####','#...#','#...#','#...#','#...#'],
 quick:    ['..##.','.##..','#####','..##.','.##..'],
 mirror:   ['#####','##..#','##..#','##..#','#####'],
 pennant:  ['#....','###..','#####','###..','#....'],
 lantern:  ['..#..','#.#.#','.###.','#.#.#','..#..'],
 tall:     ['#...#','#####','#...#','#####','#...#'],
 prize:    ['.###.','#.#..','.###.','..#.#','.###.'],
 dwood:    ['#...#','##.##','.###.','..#..','..#..'],
 huddle:   ['#.#.#','.....','#.#.#','.....','#.#.#'],
 twin:     ['.#.#.','##.##','.#.#.','##.##','##.##'],
 veteran:  ['..#..','#####','.###.','.#.#.','#...#'],
 landslide:['#....','##...','###..','####.','#####'],
 furnace:  ['.#...','.#.##','#####','#.#.#','#####'],
 legacy:   ['.###.','#####','#####','..#..','.###.'],
 rookie:   ['##.##','.#.#.','..#..','..#..','.###.'],
 head:     ['..#..','.###.','#####','.....','#####'],
 anchor:   ['..#..','.###.','..#..','#.#.#','.###.'],
 slow:     ['##.##','##.##','##.##','##.##','##.##'],
 rake:     ['..#..','..#..','..#..','#####','#.#.#'],
 bench:    ['#####','.....','#####','#...#','#...#'],
 pull:     ['.###.','#...#','#...#','##.##','##.##'],
 runaway:  ['..#..','..#..','#.#.#','.###.','..#..'],
 breakaway:['###..','###..','.....','..###','..###'],
 foul:     ['..#..','.#.#.','.#.#.','#...#','#####'],
 shield:   ['#####','#####','#####','.###.','..#..'],
 rent:     ['.###.','.#.#.','.###.','..#..','..##.'],
 crown:    ['#.#.#','#.#.#','#####','#...#','#####'],
 king:     ['..#..','.###.','..#..','.###.','#####'],
 echo:     ['.#.#.','..#.#','..#.#','..#.#','.#.#.'],
 encore:   ['#.#..','#.#.#','#.#..','#.#.#','#.#..'],
 ringer:   ['..#..','.###.','.###.','#####','..#..'],
 gutter:   ['#...#','#...#','#...#','#.#.#','.###.'],
 messenger:['#####','##.##','#.#.#','#...#','#####'],
 doubles:  ['###..','#.###','###.#','..#.#','..###'],
 respot:   ['##.##','#...#','..#..','#...#','##.##'],
 edge:     ['#..#.','#.##.','####.','#.##.','#..#.'],
 bomb:     ['....#','.###.','#####','#####','.###.'],
 toll:     ['.....','#####','##.##','#####','.....'],
 kick:     ['#.#..','.#.#.','..#.#','.#.#.','#.#..'],
 tap:      ['.....','..#..','.#.#.','..#..','.....']
};
// ---- shared big-size helpers (the shop): a shaded pin lit from the top left, one #2a160e outline ----
const OUTL='#2a160e',IV={h:'#fffaf0',b:'#f3e2b8',s:'#d2b88a',d:'#a88a5e'};
function bpx(q,x,y,c){q.fillStyle=c;q.fillRect(x,y,1,1);}
// half-widths from the top of the pin down (pts: [t 0..1, half-width])
function bigProfile(H,pts){const out=[];for(let y=0;y<H;y++){const t=y/(H-1);let i=0;while(i<pts.length-2&&pts[i+1][0]<t)i++;const [t0,r0]=pts[i],[t1,r1]=pts[i+1],u=(t-t0)/((t1-t0)||1);out.push(Math.max(0,r0+(r1-r0)*Math.min(1,Math.max(0,u))));}return out;}
// paint a solid of revolution: rows y0..y0+H-1, centre X, half-width per row; colour(y,u) gives the tone (u -1 left edge .. 1 right edge); outline round it
function bigSolid(q,X,y0,prof,colour){const H=prof.length,mask={};
  for(let y=0;y<H;y++){const r=prof[y];if(r<=0)continue;const a=Math.round(X-r),b=Math.round(X+r)-1;for(let x=a;x<=b;x++){mask[x+','+(y0+y)]=1;}}
  for(const k in mask){const [x,y]=k.split(',').map(Number);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(!mask[(x+dx)+','+(y+dy)])bpx(q,x+dx,y+dy,OUTL);}
  for(const k in mask){const [x,y]=k.split(',').map(Number),r=prof[y-y0],u=(x+.5-X)/(r||1);bpx(q,x,y,colour(y-y0,u));}}
const ivTone=u=>u<-.62?IV.b:u<-.3?IV.h:u<.38?IV.b:u<.72?IV.s:IV.d;
const roleTone=(c,u)=>u<-.3?c[0]:u<.45?c[1]:c[2];
// a framed tile for the big size: role colour, light top-left edge, dark bottom-right edge, the pictogram at scale m in the role's dark ink
function bigTile(q,x,y,id,m){const c=RC[ROLE[id]||'plain'],w=5*m+4;
  q.fillStyle=OUTL;q.fillRect(x-1,y-1,w+2,w+2);q.fillStyle=c[1];q.fillRect(x,y,w,w);
  q.fillStyle=c[0];q.fillRect(x,y,w-1,1);q.fillRect(x,y,1,w-1);q.fillStyle=c[2];q.fillRect(x+1,y+w-1,w-1,1);q.fillRect(x+w-1,y+1,1,w-1);
  const g=G[id];if(!g)return w+2;q.fillStyle=c[2];for(let yy=0;yy<5;yy++)for(let xx=0;xx<5;xx++)if(g[yy][xx]==='#')q.fillRect(x+2+xx*m,y+2+yy*m,m,m);return w+2;}

const DIG={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001001001001','8':'111101111101111','9':'111101111001111'};
const OUT='#2a160e';
function r(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(x,y,w,h);}
function num(q,s,x,y,c,m){m=m||1;q.fillStyle=c;for(const ch of s){const f=DIG[ch];if(f)for(let i=0;i<15;i++)if(f[i]==='1')q.fillRect(x+(i%3)*m,y+((i/3)|0)*m,m,m);x+=4*m;}}
const parts=kind=>String(kind).split('+');
const roleOf=id=>ROLE[id]||'plain';
// a 7x7 crest tile at x,y (scale m): role colour, light top edge, the pictogram in the role's dark ink
// lane crest: a 7x7 tile in the role colour, light top and left edge, the pictogram in the role's dark ink (scale m)
function crest(q,x,y,id,m){const c=RC[roleOf(id)];r(q,x,y,7*m,7*m,c[1]);r(q,x,y,7*m,m,c[0]);r(q,x,y,m,7*m,c[0]);
  const g=G[id];if(g)for(let yy=0;yy<5;yy++)for(let xx=0;xx<5;xx++)if(g[yy][xx]==='#')r(q,x+(1+xx)*m,y+(1+yy)*m,m,m,c[2]);}
const SH={o:OUT,w:'#fbf6ea',l:'#e4dccb',m:'#c2b8a4',d:'#9a907e'};
const BODY=['..owwlo..','..owwlo..','.owwwlmo.','owwwwlmdo','owwwwlmdo','owwwwlmdo','owwwwlmdo','owwwwlmdo','owwwwlmdo','owwwwlmdo','owwwwlmdo','.owwwlmo.','.owwwlmo.','..ooooo..'];
const HEAD=['...ooo...','..owwlo..','..owwlo..','..owwlo..','...owo...','...owo...'];   // a plain pin keeps a plain head
const NECK=['...owo...'];
function rows(q,X,y0,R){for(let y=0;y<R.length;y++)for(let x=0;x<9;x++){const ch=R[y][x];if(ch!=='.')r(q,X-4+x,y0+y,1,1,SH[ch]);}}
// the worth on the belly: dark ink for 2 and 3; from 4 a dark plate the width of the pin with gold figures (wider for 100 and up)
function belly(q,X,top,v,m){if(v<=1)return;const s=String(v),w=s.length*4-1;
  if(v<4){num(q,s,X-Math.floor(w/2)*m,top,'#3a2214',m);return;}
  const pw=w+2;r(q,X-Math.floor(pw/2)*m,top-m,pw*m,7*m,OUT);num(q,s,X-Math.floor(w/2)*m,top,v>=16?'#ffd866':'#fff2d8',m);}
function lane(q,X,Y,ids,split,v){const plain=ids.length===1&&ids[0]==='plain',bt=Y-BODY.length;rows(q,X,bt,BODY);belly(q,X,bt+5,v,1);
  if(plain){rows(q,X,bt-HEAD.length,HEAD);return;}
  rows(q,X,bt-1,NECK);const cy=bt-1;   // bottom of the crest block
  if(ids.length===1){r(q,X-4,cy-9,9,9,OUT);crest(q,X-3,cy-8,ids[0],1);}
  else if(split==='lr'){r(q,X-8,cy-9,17,9,OUT);crest(q,X-7,cy-8,ids[0],1);crest(q,X+1,cy-8,ids[1],1);}
  else{r(q,X-4,cy-17,9,17,OUT);crest(q,X-3,cy-16,ids[0],1);crest(q,X-3,cy-8,ids[1],1);}}
// the shop: a shaded body, a short neck, the crest(s) on top; the worth on a belly plate
const BODYPTS=[[0,5],[.12,9],[.3,11.5],[.6,12],[.85,11],[.95,9],[1,7.5]];
function big(q,X,Y,ids,split,v){const plain=ids.length===1&&ids[0]==='plain',H=44,y0=Y-H;
  bigSolid(q,X,y0,bigProfile(H,BODYPTS),(y,u)=>ivTone(u));
  if(v>1){const s=String(v),w=(s.length*4-1)*2;if(v<4)num(q,s,X-w/2,y0+14,'#3a2214',2);else{r(q,X-Math.max(12,w/2+3),y0+11,Math.max(24,w+6),16,OUT);num(q,s,X-w/2,y0+14,v>=16?'#ffd866':'#fff2d8',2);}}
  if(plain){bigSolid(q,X,y0-22,bigProfile(23,[[0,3],[.15,5.5],[.4,6],[.65,4],[1,3]]),(y,u)=>ivTone(u));return;}
  bigSolid(q,X,y0-5,bigProfile(6,[[0,3],[1,4]]),(y,u)=>ivTone(u));
  const top=y0-5;
  if(ids.length===1){bigTile(q,X-12,top-25,ids[0],4);}
  else if(split==='lr'){bigTile(q,X-20,top-20,ids[0],3);bigTile(q,X+1,top-20,ids[1],3);}
  else{bigTile(q,X-8,top-16+1,ids[1],2);bigTile(q,X-8,top-33+1,ids[0],2);}}
(window.PINLOOKS=window.PINLOOKS||[]).push({
  id:'c-crest-pins',name:'Crest pins, worth on the belly',by:'C',
  pitch:'A special pin wears its crest where the head was: colour for what it changes, a picture for which pin, so the top of every pin (the part a crowded rack never hides) says what it is. The worth moves onto the belly, dark from 4 and gold from 16, so nothing floats above the rack; a pair carries two crests, side by side or stacked.',
  draw(q,X,Y,kind,o){o=o||{};const ids=parts(kind),split=o.split==='lr'?'lr':'tb',v=o.v||1;
    if(o.size==='big')big(q,X,Y,ids,split,v);else lane(q,X,Y,ids,split,v);},
  worth(){}   // the worth is on the belly, drawn by draw()
});
})();
