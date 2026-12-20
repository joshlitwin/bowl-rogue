// Boss intros in the game (14 December, 20:26; Josh: ship the boss intros with the rest): each boss's picked 64 px PixelLab mascot stands alone on
// the boss card's dark box, at a whole-number scale, with a short step-in and a faint warm glow; the card's own picture is not drawn under it
// (Josh, 14 December: "lose the illustration underneath"). A boss with no picked mascot keeps the card's picture. The picks:
// assets/pixellab/boss-intros/picks.json; the lab it was chosen in: tools/boss-intro/mock.js. Injected by tools/ship/build.js (window.BOSSART).
(function(){
  const A=window.BOSSART||{},box=$('introPicBox');if(!box)return;
  const st=document.createElement('style');st.textContent=`#bossGlow{position:absolute;inset:0;background:radial-gradient(circle at 50% 52%,rgba(255,160,90,.16),rgba(16,9,5,0) 70%);pointer-events:none}
#bossArt{position:absolute;image-rendering:pixelated;pointer-events:none}#bossArt.in{animation:bossArtIn .36s steps(6) both}@keyframes bossArtIn{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}
#bossGlow[hidden],#bossArt[hidden]{display:none}`;document.head.appendChild(st);
  const glow=document.createElement('div'),art=document.createElement('img');glow.id='bossGlow';art.id='bossArt';art.alt='';glow.hidden=art.hidden=true;box.append(glow,art);
  const place=()=>{const bw=box.clientWidth,bh=box.clientHeight,m=Math.max(2,Math.floor((bh-8)/64)),w=64*m;Object.assign(art.style,{width:w+'px',height:w+'px',left:Math.floor((bw-w)/2)+'px',top:Math.floor((bh-w)/2)+'px'});};
  const ORIG=drawBossPic;
  window.drawBossPic=drawBossPic=function(cv,k,t){const src=A[k];glow.hidden=art.hidden=!src;cv.style.visibility=src?'hidden':'';if(!src)return ORIG(cv,k,t);
    if(art.dataset.k!==k){art.src=src;art.dataset.k=k;art.classList.remove('in');void art.offsetWidth;art.classList.add('in');}place();};
  const si=showIntro;window.showIntro=showIntro=function(){art.dataset.k='';return si.apply(this,arguments);};   // each time the card opens, the mascot steps in again
  addEventListener('resize',()=>{if(!art.hidden)place();});
})();
