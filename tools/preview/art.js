// Preview (14 December): the PixelLab gear icons and boss mascots Josh picked, in place of the game's own drawings. tools/preview/art.json from
// art-export.py; each picture is scaled to the size each spot asks for (area average, then the nearest of the picture's own colours, so it stays
// crisp pixel art), and the game's caches are cleared so nothing old shows. Injected after the game by tools/preview/build.js.
(function(){const ART=/*ART*/;const PLG=ART.gear,PLB=ART.boss;
function plCanvas(sp,N){const c=document.createElement('canvas');c.width=c.height=N;const q=c.getContext('2d'),img=q.createImageData(N,N),s=sp.w/N;
  const rgb=sp.p.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=0,r=0,g=0,b=0,n=0;const x0=x*s,x1=(x+1)*s,y0=y*s,y1=(y+1)*s;
    for(let sy=Math.floor(y0);sy<Math.ceil(y1);sy++)for(let sx=Math.floor(x0);sx<Math.ceil(x1);sx++){const w=(Math.min(x1,sx+1)-Math.max(x0,sx))*(Math.min(y1,sy+1)-Math.max(y0,sy));if(w<=0)continue;n+=w;
      const i=sp.s[sy*sp.w+sx];if(i<0)continue;a+=w;r+=rgb[i][0]*w;g+=rgb[i][1]*w;b+=rgb[i][2]*w;}
    if(a<n*.5)continue;r/=a;g/=a;b/=a;let best=0,bd=1e9;rgb.forEach((c,i)=>{const d=(c[0]-r)**2+(c[1]-g)**2+(c[2]-b)**2;if(d<bd){bd=d;best=i;}});
    const o=(y*N+x)*4;img.data[o]=rgb[best][0];img.data[o+1]=rgb[best][1];img.data[o+2]=rgb[best][2];img.data[o+3]=255;}
  q.putImageData(img,0,0);return c;}
const C={};const url=(sp,N,id)=>C[id]||(C[id]=plCanvas(sp,N).toDataURL());
// gear: the shop counter (26 art px at 2x, standing on its lowest row), every small icon, the prize cabinet
for(const k in PLG){const cv=plCanvas(PLG[k],26),d=cv.getContext('2d').getImageData(0,0,26,26).data;let bot=25;while(bot>0&&![...Array(26).keys()].some(x=>d[(bot*26+x)*4+3]))bot--;
  GEARFINE[k]=cv.toDataURL();GEARFINEB[k]=bot;}
const gi0=gicon;gicon=function(k,N=22){return PLG[k]?url(PLG[k],N,'g'+k+N):gi0(k,N);};
const bh=GEARBOLD.has.bind(GEARBOLD),bd=GEARBOLD.draw.bind(GEARBOLD);GEARBOLD.has=k=>!!PLG[k]||bh(k);GEARBOLD.draw=(k,N)=>PLG[k]?plCanvas(PLG[k],N):bd(k,N);
// bosses: the crest (36 css px), the small icon (18) and the dimmed wall icons
const bc0=bossCrest,bi0=bossIcon,bw0=bossWallIcon;
bossCrest=k=>PLB[k]?url(PLB[k],36,'c'+k):bc0(k);
bossIcon=k=>PLB[k]?url(PLB[k],18,'b'+k):bi0(k);
bossWallIcon=(k,st)=>{if(!PLB[k])return bw0(k,st);if(st==='lit')return bossIcon(k);const id='w'+st+k;if(C[id])return C[id];
  const c=plCanvas(PLB[k],18),q=c.getContext('2d'),im=q.getImageData(0,0,18,18),D=im.data;
  for(let i=0;i<D.length;i+=4){const on=D[i+3]>0,l=.3*D[i]+.59*D[i+1]+.11*D[i+2];
    const col=st==='dark'?(on?[0x33,0x20,0x1a]:[0x1d,0x10,0x0a]):(on&&l>110?[0xc9,0xa8,0x78]:on?[0x4a,0x30,0x22]:[0x2a,0x16,0x0e]);D[i]=col[0];D[i+1]=col[1];D[i+2]=col[2];D[i+3]=255;}
  q.putImageData(im,0,0);return C[id]=c.toDataURL();};
for(const k of Object.keys(GLYC))if(/^[bcw]/.test(k))delete GLYC[k];for(const k of Object.keys(ICON))if(/^g/.test(k))delete ICON[k];
window.PVART={PLG,PLB,plCanvas};})();
