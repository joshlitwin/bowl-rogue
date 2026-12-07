const {loadImage,createCanvas}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');const G=require('/home/claude/bowl-rogue/tools/shop-look-r4/art-game.json');
(async()=>{for(const H of G.kinds.H){const P=G.pin[H].p5,o=G.slot[H];const s=[0,1,2].map(i=>{const v=o[i].quick;return v.slice(1).join(',')});
 const im=await loadImage(o[0].quick[0]);console.log('H',H,'pin',P.bare.slice(1).join('x'),'slots',P.slots.slice(1).join('x'),'band0 overlay',im.width+'x'+im.height,'at',s.join(' / '));}
for(const k of ['quick','shield']){const a=await loadImage(G.power[k]);const b=await loadImage(G.band[k]);console.log('power',k,a.width+'x'+a.height,'band strip',b.width+'x'+b.height);}
const g=await loadImage(G.gear.net);console.log('gear',g.width+'x'+g.height);for(const r of G.kinds.R){const b=await loadImage(G.ball.big[r]);console.log('ball r',r,b.width+'x'+b.height);}
console.log(JSON.stringify(G.meta['pin:runner']).slice(0,300));console.log(JSON.stringify(G.meta['gear:net']).slice(0,300));})();
