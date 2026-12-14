// Pin density lab (Josh, 14 December, 08:58: "make the pins more of a high density pixel … we could draw much clearer textures, and pictures"):
// the lane canvas at twice the pixels (360 by 600; everything else drawn as before, scaled 2x without smoothing), and each standing or fallen pin
// drawn at that density: 18 by 36 instead of 9 by 18, from the game's own big-pin art (bigPin at 30, the icon materials of the preview).
// ?hd=pic (default) also puts the pin's PixelLab icon on its belly, shrunk to 12 px (8 px each for the two halves of a pair); ?hd=mat leaves
// the material alone. Built by tools/hidense/build.js on top of the preview.
const HD=2;let HDMODE=(()=>{let v=null;try{v=new URLSearchParams(location.search).get('hd');if(v!=='pic'&&v!=='mat')v=localStorage.getItem('advten-hd-mode');}catch(e){}return v==='mat'?'mat':'pic';})();
const HDC={},HDIMG={},HDICON={};let HDBODY=(()=>{try{return new URLSearchParams(location.search).get('body')==='big'?'big':'lane';}catch(e){return 'lane';}})();
for(const k in ICONS){const im=new Image();im.onload=()=>{HDIMG[k]=im;for(const id in HDC)if(id.includes(k))delete HDC[id];};im.src=ICONS[k];}
// an icon shrunk to N px: area average, then snapped to the icon's own colours, so it stays crisp pixel art
function hdIcon(k,N){const id=k+N;if(HDICON[id])return HDICON[id];const im=HDIMG[k];if(!im)return null;
  const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const qa=a.getContext('2d');qa.drawImage(im,0,0);const src=qa.getImageData(0,0,a.width,a.height).data;
  const pal=[];for(let i=0;i<src.length;i+=4)if(src[i+3]>128){const c=[src[i],src[i+1],src[i+2]];if(!pal.some(p=>p[0]===c[0]&&p[1]===c[1]&&p[2]===c[2]))pal.push(c);}
  const W=a.width,s=W/N,o=document.createElement('canvas');o.width=o.height=N;const qo=o.getContext('2d'),img=qo.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let A=0,r=0,g=0,b=0,n=0;for(let sy=Math.floor(y*s);sy<Math.ceil((y+1)*s);sy++)for(let sx=Math.floor(x*s);sx<Math.ceil((x+1)*s);sx++){
      const w=(Math.min((x+1)*s,sx+1)-Math.max(x*s,sx))*(Math.min((y+1)*s,sy+1)-Math.max(y*s,sy));if(w<=0)continue;n+=w;const i=(sy*W+sx)*4;if(src[i+3]<=128)continue;A+=w;r+=src[i]*w;g+=src[i+1]*w;b+=src[i+2]*w;}
    if(A<n*.45)continue;r/=A;g/=A;b/=A;let best=pal[0],bd=1e9;for(const p of pal){const d=(p[0]-r)**2+(p[1]-g)**2+(p[2]-b)**2;if(d<bd){bd=d;best=p;}}
    const j=(y*N+x)*4;img.data[j]=best[0];img.data[j+1]=best[1];img.data[j+2]=best[2];img.data[j+3]=255;}
  qo.putImageData(img,0,0);return HDICON[id]=o;}
// a lane pin at twice the density: 18 by 36, its foot on row 35 (the 9 by 18 sprite's foot is row 17)
function hdPin(o,K){const id=K+'|'+HDMODE+HDBODY;if(HDC[id])return HDC[id];const [kind,pws]=String(K).split('|'),pw=pws?pws.split(','):[];
  // the body: HDBODY 'big' redraws it from the big-pin art (finer shading, a slimmer shape); 'lane' (default) keeps today's lane sprite, doubled
  const c2=document.createElement('canvas');c2.width=18;c2.height=36;const q=c2.getContext('2d');q.imageSmoothingEnabled=false;
  if(HDBODY==='big'){const sp=bigPin(30,kind,pw,{slots:pw.length>0}),base=sp.base!=null?sp.base:sp.h-1;q.drawImage(sp.cv,Math.round((18-sp.cv.width)/2),35-base);}
  else q.drawImage(o.pins[K],0,0,18,36);
  let ok=true;if(HDMODE==='pic'){const ks=kind.split('+').filter(k=>ICONS[k]);
    if(ks.length===1){const ic=hdIcon(ks[0],12);if(ic)q.drawImage(ic,3,19);else ok=false;}
    else if(ks.length===2){const a=hdIcon(ks[0],8),b=hdIcon(ks[1],8);if(a&&b){q.drawImage(a,1,21);q.drawImage(b,9,21);}else ok=false;}}
  if(ok)HDC[id]=c2;return c2;}
function hdDown(o,K,flip){const id=K+'|'+HDMODE+HDBODY+(flip?'l':'r');if(HDC[id])return HDC[id];const up=hdPin(o,K),t=turned(up,flip);if(HDC[K+'|'+HDMODE+HDBODY])HDC[id]=t;return t;}
