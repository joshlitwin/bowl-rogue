// The PixelLab level backdrops in the game (14 December, 20:26; Josh: ship them with the rest). Each look's picked picture replaces the view
// through its window (glass looks: rows 11-47 of the wall) or the whole wall above the pit mouth (wall looks: rows 0-51); everything the wall
// draws from its window frame on (posts, sill, lamps, score boards, pit mouth) is drawn again on top, as in tools/pixellab-backdrop-shots.js.
// Games 2 and 3 of a level use their own picture once drawn (assets/pixellab/backdrop-steps/, PixelLab edits, Josh 14 December: "PixelLab
// edits"); until then the level's picture stays for all three. Today's moving parts are off for a look with a picture (they were drawn for the
// old picture). Data: window.BDART, refreshed by tools/ship/build.js.
(function(){
  const D=window.BDART||{};let left=0;
  const clearBd=()=>{for(const kk in THEME){const o=THEME[kk];if(o&&o.bg)for(const key in o.bg)if(key.startsWith('bd'))delete o.bg[key];}};
  for(const id in D){const lk=LOOKS.byId[id];if(!lk)continue;const d=D[id],wall=d.region==='wall',orig=lk.wall,IMG=[],CACHE={};
    d.steps.forEach((src,i)=>{if(!src)return;left++;const im=new Image();im.onload=()=>{IMG[i]=im;for(const s in CACHE)delete CACHE[s];if(--left<=0)clearBd();else clearBd();};im.src=src;});
    lk.live=null;
    lk.wall=function(k,s){const im=IMG[s]||IMG[0];if(!im)return orig(k,s);
      if(!CACHE[s]){const c=mk(LW,68),q=c.getContext('2d'),rec=[];let on=false;const fr=q.fillRect.bind(q);
        q.fillRect=(x,y,w,h)=>{if(!on&&x===0&&w===180&&(wall?y===52:y===10&&h<=2))on=true;if(on)rec.push([q.fillStyle,q.globalAlpha,x,y,w,h]);fr(x,y,w,h);};
        orig(q,s);q.fillRect=fr;q.imageSmoothingEnabled=false;if(wall)q.drawImage(im,0,0,180,52,0,0,180,52);else q.drawImage(im,0,3,180,37,0,11,180,37);
        for(const [f,a,x,y,w,h] of rec){q.globalAlpha=a;q.fillStyle=f;q.fillRect(x,y,w,h);}q.globalAlpha=1;CACHE[s]=c;}
      const sm=k.imageSmoothingEnabled;k.imageSmoothingEnabled=false;k.drawImage(CACHE[s],0,0);k.imageSmoothingEnabled=sm;};}
})();
