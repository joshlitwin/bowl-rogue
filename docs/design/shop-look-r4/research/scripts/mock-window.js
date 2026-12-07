// mock of the Big Window hood: the look's backdrop at x2 CSS behind three cradle pins (H24 x3), 390 wide, at device 2x
const {createCanvas,loadImage}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');const G=require('/home/claude/bowl-rogue/tools/shop-look-r4/art-game.json');
async function pin(H,kind,pw){const P=G.pin[H][kind],base=pw.length?P.slots:P.bare;const c=createCanvas(base[1],base[2]),q=c.getContext('2d');q.drawImage(await loadImage(base[0]),0,0);for(let j=0;j<pw.length;j++){const o=G.slot[H][j][pw[j]];q.drawImage(await loadImage(o[0]),o[1],o[2]);}return c;}
const D=2;
(async()=>{const looks=['lounge','sunset','lot','rain','tank','orbit'];const pins=[await pin(24,'runner',[]),await pin(24,'huddle',[]),await pin(24,'burner',[])];
 const W=390,H=170,c=createCanvas(W*D*2+D*10,H*D*3+D*20),q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,c.width,c.height);q.imageSmoothingEnabled=false;
 for(let i=0;i<looks.length;i++){const ox=(i%2)*(W*D+D*10),oy=Math.floor(i/2)*(H*D+D*10);const bd=await loadImage('/tmp/r4/bd-'+looks[i]+'.png');
  q.fillStyle='#1d100a';q.fillRect(ox,oy,W*D,H*D);
  // window: backdrop 180x68 art at 2 CSS px per art px -> 360x136 CSS at x=15,y=4
  q.drawImage(bd,ox+15*D,oy+4*D,360*D,136*D);
  // readout on the backdrop's beam (rows 0-9 art = 20 CSS): a lit strip
  q.fillStyle='#0a0604';q.fillRect(ox+15*D,oy+4*D,360*D,22*D);q.fillStyle='#d86a28';q.fillRect(ox+15*D,oy+26*D,360*D,2*D);
  q.fillStyle='#f3e2b8';q.font=`${17*D}px sans-serif`;q.fillText('Replace · $6',ox+140*D,oy+21*D);
  // cradles: steel bracket behind each pin (dark backplate 1 art px wider than the pin), pins at x3
  for(let k=0;k<3;k++){const cx=195+(k-1)*120,px0=cx-21,py0=40;
   q.fillStyle='rgba(16,10,6,.78)';q.fillRect(ox+(px0-9)*D,oy+(py0-6)*D,60*D,99*D);
   q.fillStyle='#c9a878';q.fillRect(ox+(px0-12)*D,oy+(py0+87)*D,66*D,6*D);q.fillStyle='#1d100a';q.fillRect(ox+(px0-12)*D,oy+(py0+93)*D,66*D,3*D);
   q.drawImage(pins[k],ox+px0*D,oy+py0*D,42*D,87*D);}
  q.fillStyle='#111';q.font=`${12*D}px sans-serif`;q.fillText(looks[i],ox+4*D,oy+(H-4)*D);}
 require('fs').writeFileSync('/home/claude/bowl-rogue/docs/design/shop-look-r4/research/04-window-hood-mock.png',c.toBuffer('image/png'));})();
