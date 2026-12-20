// pin-from-icon lab (tools/pin-from-icon/): the icons, the icon on the tap card, and the All pins sheet in the menu.
const ICONS=/*ICONS*/;
function iconPic(it){if(!it)return '';const ks=[it.t,it.t2].filter(k=>k&&ICONS[k]);if(!ks.length)return '';
  return `<span class="icp${ks.length>1?' two':''}">${ks.map(k=>`<img src="${ICONS[k]}" alt="">`).join('')}</span>`;}
addEventListener('load',()=>{try{
  const KINDS=Object.keys(ICONS),PER=24,KEY='advten-icon-verdicts';let V={};try{V=JSON.parse(LSX.getItem(KEY)||'{}')||{};}catch(e){V={};}
  const save=()=>{try{LSX.setItem(KEY,JSON.stringify(V));}catch(e){}};
  const th=buildTheme(THEME.rec),name=k=>(PINS[k]&&PINS[k].name)||k;
  // look-alikes: two pins whose body colours sit close (CIE76 distance on the ramp's middle and light tones) and whose texture is the same kind
  const lab=h=>{let [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v>.04045?((v+.055)/1.055)**2.4:v/12.92);
    let x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
    return [116*f(y)-16,500*(f(x)-f(y)),200*(f(y)-f(z))];};
  const dE=(a,b)=>{const A=lab(a),B=lab(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]);};
  const CLOSE=[];for(let i=0;i<KINDS.length;i++)for(let j=i+1;j<KINDS.length;j++){const a=PMAT['ic_'+KINDS[i]],b=PMAT['ic_'+KINDS[j]];
    const d=(dE(a.r.m,b.r.m)+dE(a.r.l,b.r.l))/2;if(d<9)CLOSE.push([KINDS[i],KINDS[j],Math.round(d)]);}
  CLOSE.sort((a,b)=>a[2]-b[2]);
  const sh=document.createElement('div');sh.className='sheet';sh.id='allPins';sh.hidden=true;
  sh.innerHTML=`<div class="box"><div class="shead"><h2>All pins</h2></div><div class="apgrid"></div><p class="apnote"></p>
    <div class="row"><button type="button" id="apPrev">‹</button><button type="button" id="apLog">Log</button><button type="button" id="apNext">›</button><button class="main" type="button" id="apDone">Done</button></div></div>`;
  document.body.appendChild(sh);
  const PAGES=[...Array(Math.ceil(KINDS.length/PER)).keys()].map(i=>KINDS.slice(i*PER,i*PER+PER));PAGES.push('close');let pg=0;
  const sprite=(k,sc)=>{if(!th.pins[k])try{pinKey(th,k,null);}catch(e){}const s=th.pins[k];const c=document.createElement('canvas');if(!s)return c;c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);c.style.width=s.width*sc+'px';c.style.height=s.height*sc+'px';return c;};
  function cell(k,note){const d=document.createElement('button');d.type='button';d.className='apc'+(V[k]?' '+V[k]:'');d.dataset.k=k;
    const ic=new Image();ic.src=ICONS[k];ic.alt='';d.appendChild(ic);d.appendChild(sprite(k,2));
    const sp=bigPin(30,k,[]),c=document.createElement('canvas');c.width=sp.cv.width;c.height=sp.cv.height;c.getContext('2d').drawImage(sp.cv,0,0);c.className='shop';d.appendChild(c);
    if(note){const n=document.createElement('i');n.textContent=note;d.appendChild(n);}return d;}
  function show(){const g=sh.querySelector('.apgrid');g.innerHTML='';const P=PAGES[pg],note=sh.querySelector('.apnote');g.classList.toggle('close',P==='close');
    if(P==='close'){note.textContent=CLOSE.length?`Look-alikes: ${CLOSE.length} pairs whose colours sit close`:'No look-alikes';
      for(const [a,b] of CLOSE.slice(0,10)){const r=document.createElement('div');r.className='appair';r.appendChild(cell(a));r.appendChild(cell(b));g.appendChild(r);}}
    else{for(const k of P)g.appendChild(cell(k));note.textContent=`${pg+1} of ${PAGES.length-1} · tap a pin: Yes, No, clear`;}}
  sh.addEventListener('click',e=>{const c=e.target.closest('.apc');if(!c)return;const k=c.dataset.k;V[k]=V[k]==='yes'?'no':V[k]==='no'?undefined:'yes';if(!V[k])delete V[k];save();
    sh.querySelector('.apnote').textContent=`${name(k)}: ${PMAT['ic_'+k].n}${V[k]?' · '+(V[k]==='yes'?'Yes':'No'):''}`;sh.querySelectorAll(`.apc[data-k="${k}"]`).forEach(x=>{x.classList.remove('yes','no');if(V[k])x.classList.add(V[k]);});});
  $('apPrev').addEventListener('click',()=>{pg=(pg+PAGES.length-1)%PAGES.length;show();});$('apNext').addEventListener('click',()=>{pg=(pg+1)%PAGES.length;show();});
  $('apDone').addEventListener('click',()=>{sh.hidden=true;});
  const lg=document.createElement('div');lg.className='sheet';lg.id='apLogSheet';lg.hidden=true;
  lg.innerHTML='<div class="box"><div class="shead"><h2>Pins from icons log</h2></div><pre id="apLogTx"></pre><div class="row"><button type="button" id="apCopy">Copy</button><button class="main" type="button" id="apLogDone">Done</button></div></div>';document.body.appendChild(lg);
  function logText(){const y=KINDS.filter(k=>V[k]==='yes'),n=KINDS.filter(k=>V[k]==='no'),u=KINDS.filter(k=>!V[k]);
    return ['Pins from their icons ('+new Date().toISOString().slice(0,10)+')',`Yes ${y.length} · No ${n.length} · not marked ${u.length}`,'',
      'No: '+(n.map(name).join(', ')||'none'),'Yes: '+(y.map(name).join(', ')||'none'),'Not marked: '+(u.map(name).join(', ')||'none'),'',
      'Look-alikes (colour distance, lower is closer): '+(CLOSE.map(([a,b,d])=>`${name(a)} / ${name(b)} ${d}`).join('; ')||'none')].join('\n');}
  $('apLog').addEventListener('click',()=>{$('apLogTx').textContent=logText();lg.hidden=false;});$('apLogDone').addEventListener('click',()=>{lg.hidden=true;});
  $('apCopy').addEventListener('click',()=>{const t=logText(),b=$('apCopy'),ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400);};
    const fb=()=>{const r=document.createRange();r.selectNodeContents($('apLogTx'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');ok();}catch(x){}};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();});
  const box=$('menuSheet').querySelector('.box'),row=document.createElement('div');row.className='aprow';row.innerHTML='<button type="button" id="apOpen">All pins</button>';box.insertBefore(row,box.querySelector('.row'));
  $('apOpen').addEventListener('click',()=>{if(typeof peekOff==='function')peekOff();$('menuSheet').hidden=true;pg=0;show();sh.hidden=false;});
  window.PFI={show:(p)=>{if(typeof peekOff==='function')peekOff();pg=p;show();sh.hidden=false;},logText,CLOSE,KINDS,V};
}catch(e){console.error('pin-from-icon lab',e);window.PFIERR=String(e&&e.stack||e);}});
