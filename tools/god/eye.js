// ================= the god's eye (24 December), shared by the cutscene and the fight. The red line is its shut lid; the iris is lane boards; the pupil is a bowling ball; the lashes are pins it kept =================
// godEye(c,{x,y,r,open,look,hurt,t,lash,pins}): x,y the middle, r half its width in canvas px, open 0 shut (one red line) to 1, look [-1..1,-1..1], hurt 0..1 (white-hot), t seconds, lash 0..1 how far the pins stand out
const GEYE=(()=>{const hx=s=>[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)],R=s=>s.split(' ').map(hx);
  const WOODA=R('5a2c10 8a4a1c c07830 e8a850'),WOODB=R('4a200c 743a14 a4622a d08c40'),BALL=R('08040c 180c24 2c1a44 4a2f70 8a6cb8'),SCL=R('16080c 240c10 38141a 50202a'),RED=R('4a0c0c 8a1812 d02c1e ff5a3a ffb088'),HOT=R('ffe08a fff6d0');
  let cv=null,k=null,img=null;const buf=(w,h)=>{if(!cv){cv=document.createElement('canvas');k=cv.getContext('2d',{willReadFrequently:true});}if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;img=k.createImageData(w,h);}return img;};
  const lidH=(u,r,open)=>open*r*.58*Math.pow(Math.max(0,1-u*u),.72);
  function draw(c,o){const r=Math.max(4,o.r),open=Math.max(0,Math.min(1,o.open)),lk=o.look||[0,0],t=o.t||0,hurt=o.hurt||0,W=2*Math.ceil(r)+3,H=2*Math.ceil(r*.62)+7,D=buf(W,H).data,cx=(W-1)/2,cy=(H-1)/2;D.fill(0);
    const ir=r*.47,pr=r*.27,ix=cx+lk[0]*r*.26,iy=cy+lk[1]*r*.16,edge=Math.max(1,r/38),spin=t*.12;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x-cx)/r;if(Math.abs(u)>=1)continue;const v=Math.abs(y-cy),l=lidH(u,r,open);let q=null;
      if(v>l+edge*2.2+.5*(1-Math.abs(u)))continue;
      if(v>l){const e=(v-l)/edge;q=e<.9?RED[open<.03?3:4-Math.min(2,Math.floor(Math.abs(u)*3))]:e<1.7?RED[2]:RED[0];if(Math.abs(u)>.94)q=RED[1];}
      else{const dx=x-ix,dy=y-iy,d=Math.hypot(dx,dy),shade=v>l*.8&&y<cy?1:0;
        if(d<pr){const a=d/pr,lx=(dx+pr*.38)/pr,ly=(dy+pr*.42)/pr,hl=Math.hypot(lx,ly);q=BALL[a>.93?0:hl<.2?4:hl<.52?3:a<.72?2:1];
          for(const [hx0,hy0] of [[-.22,-.26],[.2,-.3],[.03,.14]]){const h=Math.hypot(dx/pr-hx0,dy/pr-hy0);if(h<.135)q=hurt>.3?HOT[0]:BALL[0];else if(h<.185&&dy/pr>hy0)q=BALL[3];}}
        else if(d<ir){const a=Math.atan2(dy,dx)+spin,n=26,s=((Math.floor((a+Math.PI*4)/(Math.PI*2)*n)%n)+n)%n,f=(d-pr)/(ir-pr),P=s%2?WOODA:WOODB,seam=Math.abs((((a+Math.PI*4)/(Math.PI*2)*n)%1)-.5)>.5-.6/Math.max(3,d*.24);
          let i=f<.12?0:f<.36?3:f<.72?2:1;if(shade)i=Math.max(0,i-1);q=seam?P[0]:P[i];const w=(s%4===0)&&Math.abs(f-.56)<.13*(1-Math.abs(((((a+Math.PI*4)/(Math.PI*2)*n)%1)-.5)*2));if(w)q=RED[3];if(f>.92)q=RED[2];}
        else if(d<ir+edge*2)q=SCL[0];
        else{const vein=Math.sin(Math.atan2(dy,dx)*9+Math.sin(d*.22)*1.4)>.93&&d>ir*1.15;q=vein?RED[1]:SCL[d<ir*1.35?3:d<ir*1.7?2:1];if(shade)q=SCL[0];}}
      if(hurt>0&&q){const m=hurt*(.55+.45*Math.sin(t*40+x*.3));q=[0,1,2].map(j=>Math.round(q[j]+(HOT[1][j]-q[j])*Math.max(0,Math.min(1,m))));}
      const j=(y*W+x)*4;D[j]=q[0];D[j+1]=q[1];D[j+2]=q[2];D[j+3]=255;}
    if(o.lash)lashes(c,o,r,open);
    k.putImageData(img,0,0);c.drawImage(cv,Math.round(o.x-cx),Math.round(o.y-cy));}
  // the lashes: pins stood along the lids, black with a pale rim; o.pins (0..n) lights that many back to colour (freed)
  function pinAt(c,x,y,a,s,col,rim){const S=Math.sin(a),C=Math.cos(a),n=Math.max(5,Math.round(s));for(let i=0;i<=n;i++){const f=i/n,w=(f<.2?.17:f<.36?.1:f<.72?.1+(f-.36)*.42:.25-(f-.72)*.34)*s;for(let j=-Math.ceil(w)-1;j<=Math.ceil(w)+1;j++){const e=Math.abs(j)>w-.2;if(Math.abs(j)>w+.8)continue;const d=s*(1-f);c.fillStyle=e?rim:Math.abs(f-.3)<.045?'#a01c18':col;c.fillRect(Math.round(x+S*d+C*j),Math.round(y-C*d+S*j),1,1);}}}
  function lashes(c,o,r,open){const n=o.n||11;for(let i=0;i<n;i++){const u=-.82+1.64*i/(n-1),a=u*1.05,l=lidH(u,r,open),s=r*(.24+.08*(1-u*u))*o.lash,sw=Math.sin((o.t||0)*1.3+i*.9)*.05,lit=i<(o.pins||0);
      pinAt(c,o.x+u*r,o.y-l-1,a+sw,s,lit?'#fff2d8':'#1a1020',lit?'#c99a5a':'#4a3458');if(i%2===0)pinAt(c,o.x+u*r,o.y+l+1,Math.PI-a-sw,s*.6,'#140a18','#3a2848');}}
  return{draw,lidH,pinAt};})();
const godEye=(c,o)=>GEYE.draw(c,o);
