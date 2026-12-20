// Direction C1: the worth tag carries the type. Built from /tmp/cwork (glyphs.js + d1.js).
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
function parts(kind){const p=String(kind).split('+');return p.map(id=>G[id]?id:(id==='plain'?'plain':id));}
function roleOf(id){return ROLE[id]||'plain';}
// glyph colours on the dark plate: one bright hue per role
const GC={grow:'#72e05a',feed:'#ff72c8',ret:'#58b8ff',place:'#b890ff',line:'#ff5040',harv:'#ffcc30',plain:'#fff2d8'};
function glyph(q,x,y,id,m){const g=G[id];if(!g)return;const c=GC[roleOf(id)];for(let yy=0;yy<5;yy++)for(let xx=0;xx<5;xx++)if(g[yy][xx]==='#')r(q,x+xx*m,y+yy*m,m,m,c);}
// the pin: white, no material; a two-row band in the role colour(s)
const BODY=['...ooo...','..owwlo..','..owwlo..','..owwlo..','...owo...','...owo...','..owwlo..','.owwwlmo.','.owwwlmo.','owwwwlmdo','oBBBBBBBo','oBBBBBBBo','owwwwlmdo','owwwwlmdo','.owwwlmo.','.owwwlmo.','..owlmo..','...ooo...'];
const BACK=['..ooo..','.owwlo.','.owwlo.','.owwlo.','..owo..','..owo..','.owwlo.','owwwlmo','owwwlmo','owwwlmo','oBBBBBo','oBBBBBo','owwwlmo','owwwlmo','owwwlmo','.owlmo.','..ooo..'];
const SH={o:OUT,w:'#fbf6ea',l:'#e4dccb',m:'#c2b8a4',d:'#9a907e'};
function body(q,X,Y,ids,split,m,back){const S=back?BACK:BODY,W=S[0].length,H=S.length,x0=X-((W-1)/2)*m,y0=Y-H*m;
  const plain=ids.length===1&&ids[0]==='plain';
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let ch=S[y][x];if(ch==='.')continue;let col;
    if(ch==='B'){if(plain){col=x>=W-3?SH.m:x>=W-4?SH.l:SH.w;}else{const id=ids.length===2?(split==='lr'?(x<W/2?ids[0]:ids[1]):(y===10?ids[0]:ids[1])):ids[0];
      const c=RC[roleOf(id)];col=x>=W-3?c[2]:c[1];if(ids.length===2&&split==='lr'&&x===(W-1)/2)col=OUT;}}
    else col=SH[ch];r(q,x0+x*m,y0+y*m,m,m,col);}
  return y0;}
// the tag: today's dark worth plate, with the pin's picture(s) in front of the number. Plain pins: only the number, as today.
const PLATE='rgba(20,10,6,.86)';
function tag(q,X,top,ids,split,v,m){const pair=ids.length===2,n=v>1?String(v):'',nw=n?n.length*4-1:0,ncol=v>=4?'#ffd866':'#fff2d8';
  const special=!(ids.length===1&&ids[0]==='plain');
  if(!special){if(!n)return;const w=nw+2;r(q,X-Math.floor(w/2)*m-m,top-7*m,w*m,7*m,PLATE);num(q,n,X-Math.floor(w/2)*m,top-6*m,ncol,m);return;}
  const gw=pair&&split==='lr'?11:5,gh=pair&&split!=='lr'?11:5;   // the pictures, without the plate's 1px margin
  const fw=gw+2,fh=gh+2,fx=X-((fw-1)/2)*m,fy=top-fh*m;
  r(q,fx,fy,fw*m,fh*m,PLATE);
  if(n){r(q,fx+fw*m,fy+fh*m-7*m,(nw+1)*m,7*m,PLATE);num(q,n,fx+fw*m,fy+fh*m-6*m,ncol,m);}
  glyph(q,fx+m,fy+m,ids[0],m);
  if(pair){if(split==='lr')glyph(q,fx+7*m,fy+m,ids[1],m);else glyph(q,fx+m,fy+7*m,ids[1],m);}}

// the shop: a shaded pin with its band, the badge above it as a framed tile (the worth to its right)
const PINPTS=[[0,3],[.03,5],[.09,6],[.15,5.5],[.22,3.5],[.3,3.5],[.42,7.5],[.58,11],[.72,11.5],[.86,10],[.95,8],[1,6.5]];
function bigD1(q,X,Y,ids,split,v){const H=56,y0=Y-H,prof=bigProfile(H,PINPTS),plain=ids.length===1&&ids[0]==='plain';
  const band=(y,u)=>{if(plain)return null;const t=y/(H-1);if(t<.43||t>.53)return null;let id=ids[0];if(ids.length===2){if(split==='lr'){if(Math.abs(u)<.1)return OUTL;id=u<0?ids[0]:ids[1];}else id=t<.48?ids[0]:ids[1];}
    if(t>.475&&t<.485&&ids.length===2&&split!=='lr')return OUTL;return roleTone(RC[ROLE[id]],u);};
  bigSolid(q,X,y0,prof,(y,u)=>band(y,u)||ivTone(u));
  const n=v>1?String(v):'',nw=n?(n.length*4-1)*2+4:0;
  if(plain){if(n){q.fillStyle=OUTL;q.fillRect(X-nw/2,y0-16,nw,14);num(q,n,X-nw/2+2,y0-14,v>=4?'#ffd866':'#fff2d8',2);}return;}
  const pair=ids.length===2,m=pair?2:3,tw=5*m+6,bw=pair&&split==='lr'?tw*2-1:tw,bh=pair&&split!=='lr'?tw*2-1:tw;
  let bx=Math.round(X-(bw+nw)/2)+1;const by=y0-2-bh+1;
  bigTile(q,bx,by,ids[0],m);if(pair){if(split==='lr')bigTile(q,bx+tw-1,by,ids[1],m);else bigTile(q,bx,by+tw-1,ids[1],m);}
  if(n){const px=bx+bw-1,py=by+bh-16;q.fillStyle=OUTL;q.fillRect(px,py,nw,15);num(q,n,px+2,py+2,v>=4?'#ffd866':'#fff2d8',2);}}
(window.PINLOOKS=window.PINLOOKS||[]).push({
  id:'c-worth-tag',name:'Type badge beside the worth',by:'C',
  pitch:'Every special pin wears a badge over its head: the colour says what it changes (green growth, pink neighbours, blue returns, violet place, red the line, gold scoring) and the picture says which pin. The worth sits on the same badge, so you read colour, then picture, then number in one glance; plain pins have no badge.',
  draw(q,X,Y,kind,o){o=o||{};const ids=parts(kind),split=o.split==='lr'?'lr':'tb',v=o.v||1;
    if(o.size==='big'){bigD1(q,X,Y,ids,split,v);return;}
    const back=(o.k||.33)<.285,y0=body(q,X,Y,ids,split,1,back);tag(q,X,y0-1,ids,split,v,1);},
  worth(){}   // the worth is drawn on the badge by draw()
});
})();
