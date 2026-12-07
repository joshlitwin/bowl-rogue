const {createCanvas,loadImage}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
const L=require('/home/claude/bowl-rogue/tools/shop-feel/art-lab.json'),G=require('/home/claude/bowl-rogue/tools/shop-look-r4/art-game.json');
const px=async src=>{const i=await loadImage(src);const c=createCanvas(i.width,i.height),q=c.getContext('2d');q.drawImage(i,0,0);return {w:i.width,h:i.height,d:q.getImageData(0,0,i.width,i.height).data};};
const pinG=async(H,kind,pw)=>{const P=G.pin[H][kind],base=pw.length?P.slots:P.bare;const i=await loadImage(base[0]);const c=createCanvas(base[1],base[2]),q=c.getContext('2d');q.drawImage(i,0,0);
 for(let j=0;j<pw.length;j++){const o=G.slot[H][j][pw[j]];q.drawImage(await loadImage(o[0]),o[1],o[2]);}return {w:c.width,h:c.height,d:q.getImageData(0,0,c.width,c.height).data};};
const diff=(a,b)=>{if(a.w!==b.w||a.h!==b.h)return 'size '+a.w+'x'+a.h+' vs '+b.w+'x'+b.h;let n=0;for(let i=0;i<a.d.length;i+=4)if(a.d[i]!==b.d[i]||a.d[i+1]!==b.d[i+1]||a.d[i+2]!==b.d[i+2]||a.d[i+3]!==b.d[i+3])n++;return n+' px differ';};
(async()=>{
for(const k of ['plain','runner','huddle','burner','twin','target','crown','anchor','glass','echo']){const gk=k==='plain'?'p5':k;
 console.log(k,'bare:',diff(await px(L.pin[k+'|'][0]),await pinG(24,gk,[])),' |spark,quick:',diff(await px(L.pin[k+'|spark,quick'][0]),await pinG(24,gk,['spark','quick'])),' |big vs H40:',diff(await px(L.pin[k+'|big'][0]),await pinG(40,gk,[])));}
for(const k of Object.keys(L.band))console.log('band',k,diff(await px(L.band[k]),await px(G.power[k])));
for(const k of Object.keys(L.ball)){const a=await px(L.ball[k]);console.log('ball',k,a.w+'x'+a.h, 'game r:',Object.keys(G.ball[k]).join(','));}
const gn=await px(L.gear.net),gg=await px(G.gear.net);console.log('gear net lab',gn.w+'x'+gn.h,'game',gg.w+'x'+gg.h);
})();
