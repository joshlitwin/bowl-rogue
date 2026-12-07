const {loadImage,createCanvas}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
const L=require('/home/claude/bowl-rogue/tools/shop-feel/art-lab.json'),G=require('/home/claude/bowl-rogue/tools/shop-look-r4/art-game.json');
(async()=>{const a=await loadImage(L.gear.net),b=await loadImage(G.gear.net);const c=createCanvas(26,26),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(b,0,0,26,26);
const d=createCanvas(26,26),r=d.getContext('2d');r.drawImage(a,0,0);const x=q.getImageData(0,0,26,26).data,y=r.getImageData(0,0,26,26).data;let n=0;for(let i=0;i<x.length;i+=4)if(x[i]!==y[i]||x[i+3]!==y[i+3])n++;console.log('lab net vs GEARBOLD net x2 differ px:',n);
for(const k of ['big','small']){const i=await loadImage(L.ball[k]);const c2=createCanvas(21,21),q2=c2.getContext('2d');q2.drawImage(i,0,0);const D=q2.getImageData(0,0,21,21).data;let minx=99,maxx=-1;for(let y=0;y<21;y++)for(let xx=0;xx<21;xx++)if(D[(y*21+xx)*4+3]>0){minx=Math.min(minx,xx);maxx=Math.max(maxx,xx);}console.log('lab ball',k,'drawn width',maxx-minx+1);}
})();
