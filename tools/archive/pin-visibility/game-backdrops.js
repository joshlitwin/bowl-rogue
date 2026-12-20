// Runs inside the game page: each backdrop's floor as the game draws it behind the pins (lane and top camera), without pins, ball or aim marks.
// Returns PNG data URLs of the full 180x300 canvas. gi: the first game of the level that theme belongs to; the look is the run's pick for that level.
module.exports=function gameBackdrops(){const R={},GI={rec:0,night:3,computer:6,arrival:9};
  for(const th of ['rec','night','computer','arrival']){run.game=GI[th];const o=buildTheme(THEME[th]),lk=lookOf(o);
    for(const cm of ['lane','top']){const bg=hallBg(o,CAM[cm],GI[th]).cv,k=mk(bg.width,bg.height),q=k.getContext('2d');q.drawImage(bg,0,0);
      const ly=LINEY();for(let x=G.L;x<=G.R;x+=6){const a=CAM[cm].proj(x,ly),b=CAM[cm].proj(Math.min(G.R,x+3),ly);plotLine(q,Math.round(a.X),Math.round(a.Y),Math.round(b.X),Math.round(b.Y),'#c8321f');}   // the red line, as draw() puts it
      // the floor's mean colour beside where pins stand on the back row and on the last row before the line
      const d=q.getImageData(0,0,k.width,k.height).data,mean=(X,Y)=>{let r=0,g=0,b=0,n=0;for(let y=Y-12;y<=Y;y++)for(const x of [X-9,X-8,X-7,X+7,X+8,X+9]){const i=(y*k.width+x)*4;r+=d[i];g+=d[i+1];b+=d[i+2];n++;}return[r/n,g/n,b/n].map(Math.round);};
      const at=kk=>{const P=CAM[cm].proj(colX(0),rowY(kk));return mean(Math.round(P.X),Math.round(P.Y));};
      R[th+'-'+cm]={url:k.toDataURL(),look:lk&&lk.name||th,floor:{back:at(0),front:at(4)}};}}
  run.game=0;
  // where pins stand: rows 0 (back) to 4 (last before the line), columns by the advancing board's spacing
  const spots=[];for(let k=0;k<5;k++)for(const c of [-3,-2,-1,0,1,2,3]){const x=colX(c),y=rowY(k);spots.push({k,c,lane:CAM.lane.proj(x,y),top:CAM.top.proj(x,y)});}
  return{bgs:R,spots,ADV:{GAP:ADV.GAP,STEP:ADV.STEP,BACKY:ADV.BACKY},colX:[colX(-1),colX(0),colX(1)]};};
