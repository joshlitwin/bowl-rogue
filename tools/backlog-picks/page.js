
const KEY='backlog-picks-1',S=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}})(),$=i=>document.getElementById(i),deck=$('deck'),N=C.length,LAST=N+1;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}},V={yes:'Yes',maybe:'Maybe',no:'No'};
const ans=c=>{const v=(S[c.id]||{}).v;if(!v||c.t==='multi'&&!v.length)return '';if(c.t==='ynm')return V[v]||'';const nm=k=>k==='-'?c.none:(c.o.find(o=>o[0]===k)||['',''])[1];return c.t==='multi'?v.map(nm).join(', '):nm(v);};
const note=id=>((S[id]||{}).n||'').trim().replace(/\s*\n\s*/g,' / ');
const row=c=>{const a=ans(c),t=note(c.id);return c.n+' | '+(a||'no answer')+(t?' | '+t:'');};
const text=()=>{let o='Backlog picks, 26 December',g=-1;for(const c of C){if(c.g!==g){g=c.g;o+='\n\n'+G[g];}o+='\n'+row(c);}return o+(note('all')?'\n\nAnything else | '+note('all'):'');};
const paint=()=>{let n=0;for(const c of C){if(ans(c))n++;const v=(S[c.id]||{}).v;deck.querySelectorAll('[data-q="'+c.id+'"]').forEach(b=>b.setAttribute('aria-pressed',String(Array.isArray(v)?v.includes(b.dataset.v):v===b.dataset.v)));}
  deck.querySelectorAll('textarea').forEach(t=>{if(document.activeElement!==t)t.value=(S[t.dataset.n]||{}).n||'';});
  $('count').textContent=n+' of '+N+' answered';document.querySelector('#bar i').style.width=n/N*100+'%';
  $('list').replaceChildren(...C.map(c=>{const l=document.createElement('li');l.textContent=row(c);if(!ans(c))l.className='un';return l;}));
  document.querySelectorAll('[data-g]').forEach(b=>{const q=C.filter(c=>c.g===+b.dataset.g),d=q.filter(ans).length;b.lastElementChild.textContent=d+' of '+q.length;b.classList.toggle('done',d===q.length);});};
const cur=()=>Math.round(deck.scrollLeft/deck.clientWidth),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let AT=0;
const go=i=>{AT=Math.max(0,Math.min(LAST,i));deck.scrollTo({left:AT*deck.clientWidth,behavior:still?'auto':'smooth'});nav(AT);};
const nav=i=>{$('prev').disabled=!i;$('next').textContent=i===N?'Finish':i===0?'Start':'Next';$('next').disabled=i>=LAST;$('menu').style.visibility=i?'':'hidden';};
deck.addEventListener('click',e=>{const s=e.target.closest('[data-go]');if(s)return go(+s.dataset.go);const b=e.target.closest('[data-q]');if(!b)return;const c=C.find(c=>c.id===b.dataset.q),a=S[c.id]=S[c.id]||{},v=b.dataset.v;
  if(c.t==='multi'){const L=a.v||[];a.v=L.includes(v)?L.filter(x=>x!==v):v==='-'?['-']:[...L.filter(x=>x!=='-'),v];}else a.v=a.v===v?null:v;save();paint();});
deck.addEventListener('input',e=>{const t=e.target;if(!t.dataset.n)return;(S[t.dataset.n]=S[t.dataset.n]||{}).n=t.value;save();paint();});
$('prev').onclick=()=>go(cur()-1);$('next').onclick=()=>go(cur()+1);$('menu').onclick=()=>go(0);
$('copy').onclick=async()=>{const t=text();let ok=true;try{await navigator.clipboard.writeText(t);}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove();}$('copy').textContent=ok?'Copied':'Copy failed';setTimeout(()=>$('copy').textContent='Copy picks',1500);};
let ST;deck.addEventListener('scroll',()=>{clearTimeout(ST);ST=setTimeout(()=>{AT=cur();nav(AT);},80);},{passive:true});
let W=deck.clientWidth;addEventListener('resize',()=>{if(deck.clientWidth===W)return;W=deck.clientWidth;deck.scrollTo({left:AT*W,behavior:'instant'});});paint();nav(0);
