var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Gear at the pins' density: the game's Bold objects (GEARBOLD, 13x13) redrawn as 26x26 art px, so a gear piece at x2 has 2 CSS px per
// art px like the H40 pins. Same objects, silhouettes and colours (the 13x13 grids and PAL5 are read from the game file); what is new:
//   - the silhouette doubled with Scale2x (round corners and diagonals, no stair-steps), thin parts kept;
//   - a 1 px outline in the pins' colour (#3b261c, the pins' PIN_OUT), one art px like the pins', not 2;
//   - the pins' lighting: light from the top left, 4 tones per material, a lit edge and a shadow side, a darker seam where two materials meet;
//   - materials: metal and glass take a specular streak, wood takes grain, rubber and cloth stay matte, pin white is lit like a pin;
//   - a few hand-placed details per piece where the 13 px drawing had no room (see FINE below).
// usage (from the repo root): node tools/shop-look-r4/gear-fine.js [sheet.png]
//   writes tools/shop-look-r4/gear-fine.json ({key: dataURL 26x26}) and a contact sheet (default tools/shop-look-r4/gear-fine-sheet.png):
//   each piece's 13x13 original at x4 (as the shop showed it), the new 26x26 at x2, and an H40 pin at x2 for scale. Sheet drawn at x2 again.
const fs=require('fs'),path=require('path');
const {createCanvas,loadImage}=require(path.join(__dirname,'../../node_modules/@napi-rs/canvas'));
const ROOT=path.join(__dirname,'../..');
// ---- read GEARBOLD's palette and grids from the game (never edited) ----
const SRC=fs.readFileSync(path.join(ROOT,'labs/advancing-ten-pin/index.html'),'utf8');
const a0=SRC.indexOf('const GEARBOLD=(()=>{'),p0=SRC.indexOf('const PAL5=',a0),p1=SRC.indexOf('const OUT=',p0),s0=SRC.indexOf('const ART_A={',a0),s1=SRC.indexOf('\nreturn {has:',s0);
if(a0<0||p0<0||s0<0||s1<0)throw new Error('GEARBOLD not found in the game');
const PAL5=new Function(SRC.slice(p0,p1)+';return PAL5;')(),ART_A=new Function(SRC.slice(s0,s1)+';return ART_A;')();
const OUT='#3b261c',INK='#2a160e';
// ---- materials: how each palette letter is lit ----
// spec: a specular streak (r[0]) on the lit side; grain: wood lines; matte: never the top tone; pin: lit like a pin (light body, white streak)
const MAT={Y:'metal',Z:'metal',S:'metal',Q:'metal',C:'glass',K:'wood',N:'wood',P:'rubber',W:'pin',R:'paint',G:'paint',B:'paint',A:'paint',E:'matte',U:'ball',V:'paint'};
// ---- 1. the 13 grid to a 26 grid of material letters (Scale2x) ----
// a tip (a cell whose only 4-neighbour of its own letter is above or below it: the top of a pin's head, a bell's knob) stays a 2x2 block, so it doesn't turn into a point.
// NN: pieces drawn as bold strokes that Scale2x would thin (Rush's chevrons) are doubled plainly
const NN=new Set(['rush']);
// EDGE: diagonal strokes, lit by their edges only (a run across a diagonal stroke would stripe it)
const EDGE=new Set(['rush']);
function up2(g,nn){const H=g.length,W=g[0].length,at=(x,y)=>x<0||y<0||x>=W||y>=H?'.':g[y][x];
  const o=[...Array(H*2)].map(()=>Array(W*2).fill('.'));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const P=at(x,y),A=at(x,y-1),B=at(x+1,y),C=at(x-1,y),D=at(x,y+1);let e0=P,e1=P,e2=P,e3=P;
    const tip=filled(P)&&[A,B,C,D].filter(v=>v===P).length<=1&&B!==P&&C!==P;   // a top or bottom tip only: side tips still round
    if(!nn&&!tip&&C!==B&&A!==D){e0=C===A?A:P;e1=A===B?B:P;e2=C===D?C:P;e3=D===B?D:P;}
    o[2*y][2*x]=e0;o[2*y][2*x+1]=e1;o[2*y+1][2*x]=e2;o[2*y+1][2*x+1]=e3;}
  return o;}
// a 13 grid's '+' (the designer's highlight) is shape-wise the material around it: resolve it before doubling, remember where it was
function resolvePlus(g){const H=g.length,W=g[0].length,rows=g.map(r=>r.split('')),hl=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(rows[y][x]==='+'){const n={};for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const v=(g[y+dy]||'')[x+dx];if(v&&/[A-Z]/.test(v))n[v]=(n[v]||0)+1;}
    rows[y][x]=Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||'W';hl.push([x,y]);}
  return {g:rows.map(r=>r.join('')),hl};}
const filled=c=>c!=='.'&&c!==' ';
const base=c=>c==='o'||c==='u'?c:c.toUpperCase();
// ---- 2. light it: per region (one material letter, 4-connected), how far to its lit edge (left, up) vs its shadow edge (right, down) ----
function shade(G,hl,key){const N=G.length,px=[...Array(N)].map(()=>Array(N).fill(null)),at=(x,y)=>x<0||y<0||x>=N||y>=N?'.':G[y][x];
  const same=(x,y,c)=>base(at(x,y))===c;
  const run=(x,y,dx,dy,c)=>{let n=0;while(same(x+dx*(n+1),y+dy*(n+1),c))n++;return n;};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const ch=at(x,y);if(!filled(ch))continue;
    if(ch==='o'){px[y][x]=OUT;continue;}if(ch==='u'){px[y][x]=INK;continue;}
    const c=base(ch),r=PAL5[c];if(!r){px[y][x]='#ff00ff';continue;}const m=MAT[c]||'paint';
    // where in its region the pixel sits: 0 at the lit edge, 1 at the shadow edge, horizontally and vertically (a turned, lit-from-the-left look, as the pins)
    const l=run(x,y,-1,0,c),rr=run(x,y,1,0,c),u=run(x,y,0,-1,c),d=run(x,y,0,1,c);
    const th=(l+.5)/(l+rr+1),tv=(u+.5)/(u+d+1),wH=l+rr+1,wV=u+d+1;
    // thin parts are lit by their edges only; wide ones by where they sit across their width
    let t=EDGE.has(key)?.4:(wH>=4?th*.62:0)+(wV>=4?tv*.38:0)+(wH<4?.31:0)+(wV<4?.19:0);
    // the edges themselves: an edge open to the top or left is lit, one open to the bottom or right is in shadow
    const openL=!same(x-1,y,c),openU=!same(x,y-1,c),openR=!same(x+1,y,c),openD=!same(x,y+1,c);
    let tone;
    if(m==='matte'||m==='rubber')tone=t<.5?1:t<.78?2:3;
    else if(m==='pin')tone=t<.62?1:t<.84?2:3;
    else tone=t<.45?1:t<.74?2:3;
    if((openR||openD)&&!(openL||openU))tone=Math.max(tone,openR&&openD?3:2);
    if((openL||openU)&&!(openR||openD)&&tone>1)tone--;
    if(ch!==c)tone=3;   // a lower-case letter: the material in its own shadow (a base, an underside)
    // materials
    if(m==='metal'||m==='glass'||m==='pin'){const sp=m==='pin'?(wH>=4&&th>.16&&th<.36&&!openR):(t>.12&&t<.3&&!openR&&!openD&&wH>=3);if(sp&&ch===c)tone=0;}
    if(m==='wood'&&ch===c&&tone<3&&wH>=5){const gy=(y*5+Math.floor(x/9)*3)%7;if(gy===0)tone=Math.min(3,tone+1);}
    px[y][x]=r[tone];}
  // the designer's highlights from the 13 grid: one bright pixel at the top-left of each, not a 2x2 block
  for(const [x,y] of hl){const X=2*x,Y=2*y;if(filled(at(X,Y)))px[Y][X]='#fffdf6';if(filled(at(X+1,Y))&&MAT[base(at(X+1,Y))]!=='rubber')px[Y][X+1]=PAL5[base(at(X+1,Y))][0];}
  // a seam where two materials meet: the darker side's own shadow tone, one pixel, on the side away from the light
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const ch=at(x,y);if(!filled(ch)||ch==='o'||ch==='u')continue;const c=base(ch);
    for(const [dx,dy] of [[-1,0],[0,-1]]){const v=at(x+dx,y+dy);if(filled(v)&&v!=='o'&&v!=='u'&&base(v)!==c){px[y][x]=PAL5[c][3];break;}}}
  return px;}
// ---- 3. outline: one pixel round every filled part, in the pins' outline colour; a part that runs to the canvas edge gets it on its own edge ----
function outline(G,px){const N=G.length,o=px.map(r=>r.slice()),isF=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&filled(G[y][x]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(isF(x,y)){if(x===0||y===0||x===N-1||y===N-1)o[y][x]=OUT;continue;}
    if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>isF(x+dx,y+dy)))o[y][x]=OUT;}
  return o;}
// ---- 4. hand-placed details at 26 px, where the 13 px drawing had no room. (x, y) in 26 px; c: a palette letter and tone, or a colour ----
const T=(c,i)=>PAL5[c][i];
const FINE={
  // the bell: a clapper under the mouth, a rim line
  bell:p=>{p(12,20,T('S',2));p(13,20,T('S',2));p(12,21,T('S',3));p(13,21,T('S',3));for(let x=4;x<22;x++)if(p.get(x,17)&&p.get(x,17)!==OUT)p(x,17,T('Y',3));},
  // the stopwatch: tick marks at 12, 3, 6, 9
  overtime:p=>{p(12,7,T('E',2));p(13,7,T('E',2));p(19,12,T('E',2));p(19,13,T('E',2));p(12,19,T('E',2));p(13,19,T('E',2));p(6,12,T('E',2));p(6,13,T('E',2));},
  // the stop sign: its eight-sided rim, lighter
  brake:p=>{for(let x=9;x<17;x++)if(p.get(x,3)&&p.get(x,3)!==OUT)p(x,3,T('R',0));},
  // the steady level: the bubble in its vial
  steady:p=>{p(16,10,T('C',1));p(17,10,T('C',0));p(16,11,T('C',2));p(17,11,T('C',1));},
  // the ball on the wrist: finger holes with a rim
  wrist:p=>{},
};
function build(key){const {g,hl}=resolvePlus(ART_A[key]);const G=up2(g,NN.has(key));let px=outline(G,shade(G,hl,key));
  const set=(x,y,c)=>{if(x>=0&&y>=0&&x<26&&y<26)px[y][x]=c;};set.get=(x,y)=>px[y]&&px[y][x];
  if(FINE[key])FINE[key](set);
  const c=createCanvas(26,26),q=c.getContext('2d');for(let y=0;y<26;y++)for(let x=0;x<26;x++)if(px[y][x]){q.fillStyle=px[y][x];q.fillRect(x,y,1,1);}
  return c;}
// the 13x13 original exactly as the game draws it (spriteCanvas)
function old13(key){const grid=ART_A[key],H=grid.length,W=grid[0].length,c=createCanvas(W,H),q=c.getContext('2d');
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?'.':grid[y][x];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ch=at(x,y);let col=null;
    if(ch==='o')col=OUT;else if(ch==='u')col=INK;else if(ch==='+')col='#fffdf6';else if(ch==='-')col='#c9a878';
    else if(PAL5[ch]){const r=PAL5[ch];const s=(X,Y)=>at(X,Y)===ch||at(X,Y)==='+';const lit=!s(x,y-1)||!s(x-1,y),dk=!s(x,y+1)||!s(x+1,y);col=lit&&!dk?r[1]:dk&&!lit?r[3]:r[2];if(lit&&!s(x,y-1)&&!s(x-1,y))col=r[1];}
    else if(PAL5[ch.toUpperCase()])col=PAL5[ch.toUpperCase()][3];
    if(col){q.fillStyle=col;q.fillRect(x,y,1,1);}
    else if(!filled(ch)){const n=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const v=at(x+dx,y+dy);return filled(v)&&v!=='o'&&v!=='-';});if(n){q.fillStyle=OUT;q.fillRect(x,y,1,1);}}}
  return c;}
(async()=>{const keys=Object.keys(ART_A),out={};const fine={};
  for(const k of keys){fine[k]=build(k);out[k]=fine[k].toDataURL('image/png');}
  const jf=path.join(__dirname,'gear-fine.json');fs.writeFileSync(jf,JSON.stringify(out));
  // contact sheet: per piece a cell on the counter's wood: old 13 at x4, new 26 at x2, an H40 pin at x2; whole sheet x2 (so 1 CSS px = 2 sheet px)
  const A=JSON.parse(fs.readFileSync(path.join(__dirname,'art-game.json'),'utf8')),M=k=>A.meta['gear:'+k];
  const pin=await loadImage(A.pin[40].p5.bare[0]);
  const Z=2,cw=160,ch=122,cols=4,rows=Math.ceil(keys.length/cols),W=cols*cw,Hh=rows*ch+24;
  const cv=createCanvas(W*Z,Hh*Z),q=cv.getContext('2d');q.imageSmoothingEnabled=false;q.scale(Z,Z);
  q.fillStyle='#2a160e';q.fillRect(0,0,W,Hh);
  q.fillStyle='#f3e2b8';q.font='12px sans-serif';q.fillText('Gear, Bold objects: the 13x13 original at x4 (left), the new 26x26 at x2 (middle), an H40 pin at x2 (right). CSS px.',8,15);
  keys.forEach((k,i)=>{const x0=(i%cols)*cw,y0=24+Math.floor(i/cols)*ch;
    q.fillStyle='#c98f52';q.fillRect(x0+4,y0+4,cw-8,ch-8);q.fillStyle='#b47a40';q.fillRect(x0+4,y0+4+86,cw-8,ch-8-86);
    const by=y0+4+86;   // the counter line everything stands on
    q.drawImage(old13(k),x0+10,by-52-4,52,52);q.drawImage(fine[k],x0+68,by-52-4,52,52);
    q.fillStyle='#2a160e';q.font='bold 11px sans-serif';q.fillText(M(k)?M(k).name:k,x0+10,y0+ch-12);});
  // the H40 pin at true x2 (36x92), standing on the same line, its top cropped by the cell
  keys.forEach((k,i)=>{const x0=(i%cols)*cw,y0=24+Math.floor(i/cols)*ch,by=y0+4+86;q.save();q.beginPath();q.rect(x0+122,y0+4,cw-126,ch-8);q.clip();q.fillStyle='#c98f52';q.fillRect(x0+122,y0+4,cw-126,86);q.fillStyle='#b47a40';q.fillRect(x0+122,by,cw-126,ch-8-86);q.drawImage(pin,x0+124,by-92+10,36,92);q.restore();});
  const sf=path.resolve(process.argv[2]||path.join(__dirname,'gear-fine-sheet.png'));fs.writeFileSync(sf,cv.toBuffer('image/png'));
  console.log('wrote',jf,Object.keys(out).length,'pieces;',sf);})().catch(e=>{console.error(e);process.exit(1);});
