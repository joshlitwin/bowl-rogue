// usage: node sheet.js out.png title '[["file",x,y,w,h,zoom,"label"],...]'   (x,y,w,h in device px of the screenshot)
const {createCanvas,loadImage,GlobalFonts}=require('/home/claude/bowl-rogue/node_modules/@napi-rs/canvas');
const [out,title,spec]=process.argv.slice(2);const S=JSON.parse(spec);
(async()=>{const items=[];for(const [f,x,y,w,h,z,l] of S){const i=await loadImage(f);items.push({i,x,y,w,h,z,l});}
 const pad=16,lab=34;let W=pad,H=0;for(const it of items){W+=it.w*it.z+pad;H=Math.max(H,it.h*it.z);}H+=lab+pad*2+30;
 const c=createCanvas(W,H),q=c.getContext('2d');q.fillStyle='#ffffff';q.fillRect(0,0,W,H);q.fillStyle='#111';q.font='bold 18px sans-serif';q.fillText(title,pad,24);
 let x=pad;for(const it of items){q.imageSmoothingEnabled=false;q.drawImage(it.i,it.x,it.y,it.w,it.h,x,40,it.w*it.z,it.h*it.z);q.strokeStyle='#888';q.strokeRect(x-.5,39.5,it.w*it.z+1,it.h*it.z+1);
  q.fillStyle='#111';q.font='14px sans-serif';const lines=it.l.split('|');lines.forEach((t,j)=>q.fillText(t,x,40+it.h*it.z+18+j*16));x+=it.w*it.z+pad;}
 require('fs').writeFileSync(out,c.toBuffer('image/png'));console.log(out,W+'x'+H);})();
