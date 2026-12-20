var __dirname=require('path').dirname(__filename).replace(/[\\/]archive(?=[\\/]|$)/,'');   // moved to tools/archive/ on 20 December: paths still work from tools/
// Builds labs/archive/pin-density/index.html: the preview (labs/archive/preview/, built first by tools/preview/build.js) with the lane at twice the pixels and the
// pins drawn at that density (tools/hidense/hd.js). Own keys advten-hd-…. Menu: the pin look (material, or material and picture).
// usage: node tools/preview/build.js && node tools/hidense/build.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..');
let s=fs.readFileSync(path.join(root,'labs/archive/preview/index.html'),'utf8');
const rep=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error(`expected ${n} of ${a.slice(0,70)}, found ${c}`);s=s.split(a).join(b);};
s=s.split('advten-preview-').join('advten-hd-');s=s.replace(/<title>[^<]*<\/title>/,'<title>Pin density: Temperance Lanes</title>');
rep('<canvas id="lane" width="180" height="300"','<canvas id="lane" width="360" height="600"');
rep('c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;','c.setTransform(HD,0,0,HD,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;');
rep('c.drawImage(o.pins[K],X-4,Y-17)','c.drawImage(hdPin(o,K),X-4,Y-17,9,18)',2);
rep("c.drawImage(o.pins[K+(Math.cos(p.ang)<0?'l':'r')],X-9,Y-(cm.id==='lane'?7:4))","(cm.id==='lane'?c.drawImage(hdDown(o,K,Math.cos(p.ang)<0),X-9,Y-7,18,9):c.drawImage(o.pins[K+(Math.cos(p.ang)<0?'l':'r')],X-9,Y-4))");
rep('q.drawImage(cv,v.x,v.y,v.w,v.h,0,0,pw,ph)','{const S=cv.width/LW;q.drawImage(cv,v.x*S,v.y*S,v.w*S,v.h*S,0,0,pw,ph);}');
const hd=fs.readFileSync(path.join(__dirname,'hd.js'),'utf8');
const k=s.indexOf('const ICONS=');const e=s.indexOf('\n',k);s=s.slice(0,e+1)+hd+'\n'+s.slice(e+1);   // after the icons, before the game runs
// the menu: which pin look
const menu=`<script>
(function(){const box=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='zmodes';
  row.innerHTML='<button type="button" data-hd="mat">Pins: material</button><button type="button" data-hd="pic">Pins: with picture</button>';box.insertBefore(row,box.querySelector('.row'));
  const sync=()=>row.querySelectorAll('[data-hd]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hd===HDMODE)));sync();
  row.addEventListener('click',e=>{const b=e.target.closest('[data-hd]');if(!b)return;HDMODE=b.dataset.hd;try{localStorage.setItem('advten-hd-mode',HDMODE);}catch(x){}sync();});})();
</script>
`;const i=s.lastIndexOf('</body>');s=s.slice(0,i)+menu+s.slice(i);
fs.mkdirSync(path.join(root,'labs/pin-density'),{recursive:true});fs.writeFileSync(path.join(root,'labs/archive/pin-density/index.html'),s);
console.log('wrote labs/archive/pin-density/index.html',(s.length/1024).toFixed(0)+' KB');
