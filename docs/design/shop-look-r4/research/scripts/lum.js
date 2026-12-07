const {loadImage,createCanvas}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
(async()=>{for(const f of process.argv.slice(2)){const i=await loadImage(f);const c=createCanvas(i.width,i.height),q=c.getContext('2d');q.drawImage(i,0,0);const d=q.getImageData(0,0,i.width,i.height).data;
let s=0,dark=0,n=0,sat=0;const hist={};for(let k=0;k<d.length;k+=16){const r=d[k],g=d[k+1],b=d[k+2];const L=(0.2126*r+0.7152*g+0.0722*b)/255;s+=L;n++;if(L<0.15)dark++;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx>0&&(mx-mn)/mx>0.5&&mx>120)sat++;}
console.log(f.split('/').pop(),'meanL',(s/n).toFixed(2),'dark<0.15',(100*dark/n).toFixed(0)+'%','vivid',(100*sat/n).toFixed(0)+'%');}})();
