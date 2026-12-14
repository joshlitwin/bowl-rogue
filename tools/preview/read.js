// Preview (14 December, 14:15; Josh: "D plus C but only on when you interact. D on click of the pin and maybe C on the 'next turn' button and
// possibly when zooming"): reading the pins while aiming.
// D, the pin card: tapping a pin opens its card in one fixed place across the middle of the lane (below the deck, above the ball), with the
// pin's picture, name, worth and what it does, instead of beside the pin.
// C, pictures in the worth tags: while the Next button is held, and while zoomed in, each pin's worth tag carries its picture (every pin,
// worth 1 too). Otherwise the tags are as today.
(function(){
const pk0=peek;peek=function(q){pk0(q);const el=$('laneInfo');if(el.hidden)return;el.classList.add('dcard');const r=cv.getBoundingClientRect(),st=el.parentNode.getBoundingClientRect();
  const a=el.querySelector('.arw');if(a)a.remove();el.style.width=(r.width-12)+'px';el.style.left=(r.left-st.left+6)+'px';el.style.top=(r.top-st.top+r.height*.5)+'px';};
const pl0=pinLabel;window.TAGPIC=()=>(typeof nextOn==='function'&&nextOn())||(window.ZOOM&&ZOOM.on);
pinLabel=function(cm,p,X,Y){if(!TAGPIC()||cm.id!=='lane'||p.down||p.broke||g.mode==='roll'||g.mode==='settle')return pl0(cm,p,X,Y);
  const it=p.item||{},ks=[it.t,it.t2].filter(k=>k&&ICONS[k]),pv=p.show!==undefined?p.show:p.v,s=String(pv),tw=s.length*4-1,iw=ks.length*9,w=iw+tw+(iw?1:0),ty=Y-27,x0=X-Math.floor(w/2),tn=fxTint(p);
  px(c,x0-2,ty-1,w+4,11,tn||'rgba(20,10,6,.85)');let x=x0;for(const k of ks){const ic=rdIcon(k);if(ic){c.drawImage(ic,x,ty,9,9);READ.drawn++;}x+=9;}
  txt(c,s,x+(iw?1:0),ty+2,tn?FXE:(p.k===LK()||p.stand)?'#ff6a52':p.v>=4?'#ffd866':'#fff2d8');};
// the tag pictures: each icon shrunk to 9 px (18 on a 2x canvas), snapped to its own colours
const RI={},IM={};for(const k in ICONS){const im=new Image();im.onload=()=>{IM[k]=im;};im.src=ICONS[k];}
function rdIcon(k){if(RI[k])return RI[k];const im=IM[k];if(!im)return null;const N=cv.width>LW?18:9;
  const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const qa=a.getContext('2d');qa.drawImage(im,0,0);const src=qa.getImageData(0,0,a.width,a.height).data,W=a.width,sc=W/N;
  const pal=[];for(let i=0;i<src.length;i+=4)if(src[i+3]>128){const c=[src[i],src[i+1],src[i+2]];if(!pal.some(p=>p[0]===c[0]&&p[1]===c[1]&&p[2]===c[2]))pal.push(c);}
  const o=document.createElement('canvas');o.width=o.height=N;const qo=o.getContext('2d'),img=qo.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let A=0,r=0,gg=0,b=0,n=0;for(let sy=Math.floor(y*sc);sy<Math.ceil((y+1)*sc);sy++)for(let sx=Math.floor(x*sc);sx<Math.ceil((x+1)*sc);sx++){
      const wt=(Math.min((x+1)*sc,sx+1)-Math.max(x*sc,sx))*(Math.min((y+1)*sc,sy+1)-Math.max(y*sc,sy));if(wt<=0)continue;n+=wt;const i=(sy*W+sx)*4;if(src[i+3]<=128)continue;A+=wt;r+=src[i]*wt;gg+=src[i+1]*wt;b+=src[i+2]*wt;}
    if(A<n*.45)continue;r/=A;gg/=A;b/=A;let best=pal[0],bd=1e9;for(const p of pal){const d=(p[0]-r)**2+(p[1]-gg)**2+(p[2]-b)**2;if(d<bd){bd=d;best=p;}}
    const j=(y*N+x)*4;img.data[j]=best[0];img.data[j+1]=best[1];img.data[j+2]=best[2];img.data[j+3]=255;}
  qo.putImageData(img,0,0);return RI[k]=o;}
const st=document.createElement('style');st.textContent=`#laneInfo.dcard{max-width:none;box-sizing:border-box;border:2px solid #ffd866}#laneInfo.dcard .icp img{width:44px;height:44px}#laneInfo.dcard .icp.two img{width:36px;height:36px}`;document.head.appendChild(st);
window.READ={rdIcon,drawn:0};
})();
