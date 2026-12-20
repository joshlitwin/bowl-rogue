// Inline this in a shop-look lab after `const ART=/*ART*/;` (art-game.json). All sprites are in ART pixels; draw them at a
// whole-number scale with image-rendering:pixelated (canvas: imageSmoothingEnabled=false).
// pinCanvas(H,kind,pw) -> Promise<canvas> of the game's pin exactly as bigPin(H,kind,pw,{slots:pw.length>0}) draws it, 0–3 powers.
//   kind: a key of ART.kinds.pins ('p5' is the plain pin; map 'plain' -> 'p5'); H: one of ART.kinds.H.
// gearImg(k) -> data URL of the 13x13 Bold object; ballImg(k,r) -> data URL of the shaded sphere (2r+1 square); powerImg(k) -> 24x20 token.
const IMGC={};
function imgOf(src){return IMGC[src]||(IMGC[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src;}));}
const PINC={};
function pinCanvas(H,kind,pw){pw=(pw||[]).slice(0,3);if(kind==='plain')kind='p5';const id=H+kind+pw.join();if(PINC[id])return PINC[id];
  return PINC[id]=(async()=>{const P=ART.pin[H][kind],base=pw.length?P.slots:P.bare,c=document.createElement('canvas');c.width=base[1];c.height=base[2];
    const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(await imgOf(base[0]),0,0);
    for(let i=0;i<pw.length;i++)if(pw[i]){const o=ART.slot[H][i][pw[i]];q.drawImage(await imgOf(o[0]),o[1],o[2]);}
    c.base=base[3];return c;})();}
const gearImg=k=>ART.gear[k],ballImg=(k,r)=>ART.ball[k][r],powerImg=k=>ART.power[k];
