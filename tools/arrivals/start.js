// ================= the start screen (24 December, docs/design/arrivals.md): the cover asleep at dusk, and its lights coming on by themselves =================
// It lies over the living cover, a pixel for a pixel: what is still dark is painted in its night colour, what has come on is clear and shows the cover underneath.
// Josh, 24 December, 21:33: "Start screen shouldn't need a tap, just animate it from the launch". It plays once a visit (sessionStorage); a touch turns everything on at once.
// A phone gives no sound before a touch, so the first touch anywhere brings the band in. Under reduced motion the lights come on in four steps. ?lights=off plays it again; ?t=1.2 holds a moment (tools).
const START=(()=>{
  const Q=new URLSearchParams(location.search),HOLD=Q.has('t')?+Q.get('t'):null,ui=document.querySelector('.ui'),calm=matchMedia('(prefers-reduced-motion: reduce)');
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),h=(a,b=0)=>{let q=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;q=Math.imul(q^(q>>>13),1274126177);return((q^(q>>>16))>>>0)/4294967296;};
  const END=2.95,UIAT=2.4,BEAT=.45;   // BEAT: how long the place is dark before the switch
  let k=null,c=null,M=null,t0=null,on=false,raf=0,last=-1;
  // when each thing comes on, in seconds after the switch
  const LETT=10,AT={title:.22,lanes:.86,sign:1.02,line:1.3,roof:1.46,win:1.62,door:2.06,lot:2.1}, // the door comes on last, then Play (review panel, 24 December)
    BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],od=(x,y)=>BAY[(y&3)*4+(x&3)]/16;
  function map(){const cv=document.getElementById('scene'),W=cv.width,H=cv.height;if(!W||!frames)return false;const p=window.COVERALIVE&&COVERALIVE.at()||{x0:0,y0:0},D=frames[0].data,B=frames[1].data;
    // the title's rows, found from the picture: everything over the art that is not sky
    const sky=i=>{const r=D[i],g=D[i+1],b=D[i+2];return Math.abs(r-23)<5&&Math.abs(g-27)<5&&Math.abs(b-54)<6;};
    const rows=[];for(let y=0;y<p.y0+72&&y<H;y++){let n=0;for(let x=10;x<W-10;x++)if(!sky((y*W+x)*4))n++;rows.push(n);}
    const bands=[];let s=-1;rows.forEach((n,y)=>{if(n>5&&s<0)s=y;if(n<=5&&s>=0){if(y-s>4)bands.push([s,y]);s=-1;}});
    let la=1e9,lb=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(D[i]!==B[i]||D[i+1]!==B[i+1]){if(y<la)la=y;if(y>lb)lb=y;}}   // LANES, from its lit and dark frames
    const tTop=bands.length?bands[0][0]:0,tBot=Math.max(tTop,la-1);let x0=W,x1=0;for(let y=tTop;y<tBot;y++)for(let x=0;x<W;x++)if(!sky((y*W+x)*4)){x0=Math.min(x0,x);x1=Math.max(x1,x);}
    let l0=W,l1=0;for(let x=0;x<W;x++)for(let y=la;y<=lb;y++){const i=(y*W+x)*4;if(D[i]!==B[i]){l0=Math.min(l0,x);l1=Math.max(l1,x);}}
    const gaps=[];{let ink=[];for(let x=l0;x<=l1;x++){let n=0;for(let y=la;y<=lb;y++){const i=(y*W+x)*4;if(D[i]!==B[i])n++;}ink.push(n);}window.LANESINK=ink;for(let q=1;q<5;q++){const c0=Math.round(q*(l1-l0+1)/5);let b=c0,bv=1e9;for(let x=c0-6;x<=c0+6;x++){const v=(ink[x]||0)*4+Math.abs(x-c0)*.3;if(v<bv){bv=v;b=x;}}gaps.push(l0+b);}}
    const tag=bands.filter(b=>b[0]>lb-3)[0];
    const T=new Float32Array(W*H).fill(-1),G=new Uint16Array(W*H),N=new Uint8ClampedArray(W*H*4);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x,i=j*4,r=D[i],g=D[i+1],b=D[i+2],L=(r*.35+g*.5+b*.15)/255;let t=-1,q=0,col=null;const X=x-p.x0,Y=y-p.y0;
      const night=(m,a)=>[r*m*.92+a*.55,g*m+a*.5,b*m*1.15+a],glass=()=>{const v=.1+L*.2;return[v*150+8,v*120+6,v*150+14];};
      if(y<tBot+1&&y>=tTop-1&&!sky(i)){const e=Math.floor((x-x0)/Math.max(1,x1-x0+1)*LETT);t=AT.title+e*.062;q=1+e;const core=L>.55;col=core?[86,60,58]:L>.3?[58,38,42]:null;}
      else if(y>=la-1&&y<=lb+1&&!sky(i)&&Y<78){const e=gaps.filter(g=>x>=g).length;t=e===2?AT.sign+.52:AT.lanes+e*.075;q=20+e;const i2=i;col=L>.4?[92,70,46]:L>.24?[58,42,38]:null;}
      else if(tag&&y>=tag[0]-1&&y<=tag[1]+1&&!sky(i)&&Y<78){t=AT.line;col=L>.5?[92,86,92]:null;}
      else if(Y>=76&&X<63&&Y<191.5&&X>11){const pin=X>=34&&X<=50&&Y<123,warm=r>120&&r-b>55,skyish=(r===244&&g===147&&Y>=135)||(r===249&&g===182&&Y>=139)||(r===196||r===195)&&!(X>35&&X<46&&Y>156)&&!(X>50&&Y>138&&Y<153);
        if(pin&&(r>180&&g>170&&b>140||X>=38&&X<=46&&Y>=85&&Y<=97&&r>150)){t=AT.sign+.34;q=40;col=night(.3,26);}
        else if(warm&&!skyish||r===135&&g===58||r===172&&g===57||r===115&&g===33){let u;if(X>=30&&Y>=154&&X>28+ (Y>180?9:0)&&!(X<36&&Y>178))u=Y>155&&Y<168&&X>35&&X<58&&Y<169&&!(Y>166)?.93:.6+cl((X-30)/32)*.3;else if(X<34&&!(Y>=113&&Y<148&&X>21))u=(191-Y)/86*.42;else if(X>46||Y>138&&X>26)u=.5+cl((Y-112)/42)*.36;else u=.88;
          t=AT.sign+u*.85;q=41+Math.floor(u*5);col=glass();}}
      if(t<0&&Y>=186.5&&X>=55&&!(X<60&&Y>192)){
        if(Y<192.5&&X<192){t=AT.roof+cl((X-55)/137)*.32;q=0;col=r>150?glass():night(.4,10);}
        else if(X>=65&&X<120&&Y>=201&&Y<227&&!(X<66&&Y>224)){const e=X<82?0:X<99?1:2;t=AT.win+e*.15;q=60+e;const bar=L<.3||X===81||X===82||X===98||X===99;col=Y<202||Y>=224||X<66||L<.13?glass():(X+Y*1.3+e*9)%46<7?[52,46,66]:[34,29,46];}
        else if(X>=131&&X<150&&Y>=213&&Y<236||X>=126&&X<158&&Y>=212&&Y<224&&(r>250&&g>200||b<120&&r>240)){t=AT.door;q=64;col=glass();}
        else if(X>=184&&Y>=203&&Y<210&&r>200){t=AT.win+.4;q=65;col=glass();}
        else if(Y<242){t=X<122?AT.win+.05+Math.abs(X-92)*.003+od(x,y)*.06:AT.door+Math.abs(X-141)*.004+od(x,y)*.06;col=Y>=226&&r-b>70&&r>140&&!(X>=126&&Y<237&&r<200)&&!(X>=60&&X<120&&Y<231)?[50,43,54]:night(.3,13);}}
      if(t<0&&Y>=176&&X>=150&&Y<187&&L>.12){t=AT.roof+.2;col=night(.4,12);}
      if(t<0&&Y>=211&&L>.09){const lit=r>200&&r-b>60||r===151&&g===87;const near=X<104?AT.win+.12:AT.door+.06;t=lit?near+od(x,y)*.1:AT.lot+Math.hypot(X-125,(Y-238)*1.6)*.0028+od(x,y)*.16;col=lit?[54,46,56]:night(.62,7);}
      if(t<0&&X>=33&&X<50&&Y>=191&&Y<232&&L>.12){t=AT.sign+.6;col=night(.45,10);}
      if(t<0)continue;T[j]=t;G[j]=q;const o=col||[D[0],D[1],D[2]];N[i]=o[0];N[i+1]=o[1];N[i+2]=o[2];N[i+3]=255;}
    M={W,H,T,G,N,D};k.width=W;k.height=H;k.style.cssText=cv.style.cssText;k.style.display='block';last=-1;return true;}
  // a tube takes a try or two to catch
  const lit=(j,t)=>{const a=t-M.T[j];if(a<0)return 0;const q=M.G[j];if(!q||a>.42)return 1;const n=Math.floor(a/.045);if(n===0)return 2;return n<9&&h(q*7,n)<[0,.1,.75,.6,.2,.5,.12,.05,.3][n]?0:1;};
  function paint(t){const{W,H,T,N,D}=M,im=c.createImageData(W,H),O=im.data;for(let j=0;j<W*H;j++){if(T[j]<0)continue;const s=t<0?0:lit(j,t);if(s===1)continue;const i=j*4;if(s===2){const v=cl(((D[i]*.4+D[i+1]*.5+D[i+2]*.1)/255-.2)*.9);O[i]=D[i]+(255-D[i])*v;O[i+1]=D[i+1]+(250-D[i+1])*v;O[i+2]=D[i+2]+(235-D[i+2])*v;O[i+3]=255;}else{O[i]=N[i];O[i+1]=N[i+1];O[i+2]=N[i+2];O[i+3]=255;}}c.putImageData(im,0,0);}
  function finish(){on=true;cancelAnimationFrame(raf);k.remove();document.body.classList.remove('dusk','waking');ui.inert=false;try{sessionStorage.setItem('tl-lights','1');}catch(e){}}
  function tick(now){if(on)return;const t=(now-t0)/1000,s=calm.matches?[-1,1.1,1.9,2.4,9][Math.min(4,Math.floor(t/.4))]:Math.floor(t*30)/30;if(s!==last){last=s;paint(s);}if(t>UIAT)document.body.classList.remove('dusk');if(t>=END||s===9){finish();return;}raf=requestAnimationFrame(tick);}
  function go(e){if(on)return;if(e&&e.type==='keydown'&&!/^(Enter| )$/.test(e.key))return;if(e){e.preventDefault();e.stopPropagation();}TAPAT=performance.now();finish();STARTSND.all();}
  let TAPAT=-1e9;function begin(){if(on||t0!==null)return;t0=performance.now()+BEAT*1000;document.body.classList.add('waking');STARTSND.go(AT);raf=requestAnimationFrame(tick);}
  function init(){let been=false;try{been=sessionStorage.getItem('tl-lights')==='1';}catch(e){}if(been&&!Q.has('lights')&&HOLD===null||typeof CARD!=='undefined'&&CARD){on=true;document.body.classList.remove('dusk');STARTSND.wait();return;}
    k=document.createElement('canvas');k.id='dark';k.setAttribute('aria-hidden','true');c=k.getContext('2d');document.getElementById('scene').after(k);if(!map()){on=true;k.remove();document.body.classList.remove('dusk');STARTSND.wait();return;}
    if(HOLD!==null){paint(HOLD);if(HOLD>UIAT)document.body.classList.remove('dusk');if(HOLD>=0)document.body.classList.add('waking');return;}
    ui.inert=true;paint(-1);STARTSND.wait();if(document.hidden)document.addEventListener('visibilitychange',function v(){if(!document.hidden){document.removeEventListener('visibilitychange',v);begin();}});else begin();document.addEventListener('pointerdown',go,true);document.addEventListener('keydown',go,true);document.addEventListener('click',e=>{if(!on||performance.now()-TAPAT<450){e.preventDefault();e.stopPropagation();}},true);
    let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{if(!on&&map())paint(last);},140);});}
  // Play goes in at the door
  document.getElementById('play').addEventListener('click',e=>{if(!on||e.metaKey||e.ctrlKey||e.shiftKey||calm.matches||!window.COVERALIVE||!COVERALIVE.at())return;e.preventDefault();const to=e.currentTarget.href,cv=document.getElementById('scene'),a=COVERALIVE.at(),s=cv.offsetWidth/cv.width,x=(a.x0+141)*s,y=(a.y0+224)*s;
    cv.style.transformOrigin=x+'px '+y+'px';document.body.classList.add('inside');const w=document.createElement('div');w.id='warm';document.body.appendChild(w);STARTSND.door();const n0=performance.now();(function f(n){const u=cl((n-n0)/820),v=u*u*u;cv.style.transform='translate('+(innerWidth/2-x)*v*.9+'px,'+(innerHeight/2-y)*v*.9+'px) scale('+(1+v*26)+')';w.style.opacity=u<.55?0:Math.floor((u-.55)/.45*6)/5;if(u<1)requestAnimationFrame(f);else location.href=to;})(n0);});
  addEventListener('pageshow',e=>{if(e.persisted){const w=document.getElementById('warm');if(w)w.remove();document.body.classList.remove('inside');document.getElementById('scene').style.transform='';}});
  return{init};})();
