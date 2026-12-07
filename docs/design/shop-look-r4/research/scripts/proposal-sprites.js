// Proposal sprites at their on-screen size on a 2x phone (device px), next to the lab's, on a floor colour
const {createCanvas,loadImage}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
const G=require('/home/claude/bowl-rogue/tools/shop-look-r4/art-game.json');
const DPR=2;
async function pin(H,kind,pw){const P=G.pin[H][kind],base=pw.length?P.slots:P.bare;const c=createCanvas(base[1],base[2]),q=c.getContext('2d');q.drawImage(await loadImage(base[0]),0,0);
 for(let j=0;j<pw.length;j++){const o=G.slot[H][j][pw[j]];q.drawImage(await loadImage(o[0]),o[1],o[2]);}return c;}
(async()=>{const items=[];const L=await loadImage('/tmp/r4/lab/shop-feel-pinsetter-390x700.png');
 const crop=(x,y,w,h)=>{const c=createCanvas(w,h);c.getContext('2d').drawImage(L,x,y,w,h,0,0,w,h);return c;};
 items.push({c:crop(350,686,80,176),s:1,l:'LAB now|Runner|Quick+Head|2 bands max'});
 items.push({c:await pin(24,'runner',['quick','head','spark']),s:3*DPR,l:'FIX|Runner|+Quick|+Head|+Spark|H24 x3'});
 items.push({c:await pin(24,'p5',['shield','bomb','rent']),s:3*DPR,l:'plain|+Shield|+Bomb|+Rent|H24 x3'});
 items.push({c:await pin(24,'glass',[]),s:3*DPR,l:'Glass|bare|H24 x3'});
 items.push({c:await pin(40,'runner',['quick','head','spark']),s:2*DPR,l:'ALT|Runner|3 powers|H40 x2'});
 items.push({c:await pin(40,'glass',[]),s:2*DPR,l:'ALT|Glass|H40 x2'});
 items.push({c:crop(366,1076,156,156),s:1,l:'LAB today|Catch net|26 natural x3|6 CSS per art px'});
 items.push({c:await loadImage(G.gear2.net),s:2*DPR,l:'SHARED FIX|Catch net gear2|26 x2 = 52 px|4 CSS per art px'});
 items.push({c:await loadImage(G.gear2.bell),s:2*DPR,l:'Lane bell|gear2 x2'});
 items.push({c:await loadImage(G.ball.big[16]),s:2*DPR,l:'Big ball|r16 x2 = 66'});
 items.push({c:await loadImage(G.ball.plastic[12]),s:2*DPR,l:'Plastic|r12 x2 = 50'});
 items.push({c:await loadImage(G.ball.small[10]),s:2*DPR,l:'Small|r10 x2 = 42'});
 items.push({c:await loadImage(G.power.shield),s:3*DPR,l:'Shield token|24x20 x3 = 72x60'});
 const pad=14;let W=pad,H=0;for(const it of items){W+=it.c.width*it.s+pad;H=Math.max(H,it.c.height*it.s);}
 const c=createCanvas(W,H+130),q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,W,H+130);q.fillStyle='#111';q.font='bold 17px sans-serif';q.fillText('Device px on a 2x phone at 390x700 (1:1). Floor tone behind each sprite is the game rec floor base #dba552.',pad,22);
 let x=pad;for(const it of items){const w=it.c.width*it.s,h=it.c.height*it.s;q.fillStyle='#dba552';q.fillRect(x,34,w,H);q.imageSmoothingEnabled=false;q.drawImage(it.c,x,34+H-h,w,h);
  q.fillStyle='#111';q.font='13px sans-serif';it.l.split('|').forEach((t,j)=>q.fillText(t,x,34+H+16+j*15));x+=w+pad;}
 require('fs').writeFileSync('/home/claude/bowl-rogue/docs/design/shop-look-r4/research/03-sprites-shared-fixes.png',c.toBuffer('image/png'));console.log(W,H);})();
