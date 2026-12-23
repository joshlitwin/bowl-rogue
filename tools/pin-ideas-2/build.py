# Builds labs/pin-ideas-2/index.html from data.py and the 16 December picks page's shell.
import os,sys,json,html
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here)
from data import P,O,LEFT
C=P+O
for c in C:
    for k in 'nrlpw': 
        assert ':' not in c[k],(c['id'],k)
def pin(x,y,v,f,lab):
    cx=16+x*28; cy=31+y*24
    col='#f3e7d3';st='#8d6f55';band='#c8372b'
    if '*' in f: st='#ffd866';band='#e07a3c'
    if 'g' in f: col='#ffcf4a';st='#8a5a10'
    if 'b' in f: col='#2b2230';st='#a99ab8';band='#a99ab8'
    if 'd' in f: col='#7d7068'
    x_='x' in f or 'o' in f
    d='M-4.5 9C-8 3-6.5-2-3.3-6C-1.8-8-3.8-10-3.8-12.5A3.8 3.8 0 0 1 3.8-12.5C3.8-10 1.8-8 3.3-6C6.5-2 8 3 4.5 9Z'
    g=f'<g transform="translate({cx} {cy}){" rotate(62)" if "x" in f else ""} scale(1.55)" opacity="{.45 if "x" in f else 1}"><path d="{d}" fill="{col}" stroke="{st}" stroke-width="{2.2 if "*" in f else 1.2}"/><path d="M-2.7-7H2.7M-3-5H3" stroke="{band}" stroke-width="1.2"/>'
    if 'r' in f: g+='<circle cy="-12.5" r="3.9" fill="#e0342a"/>'
    if 'p' in f: g+=f'<path d="M0 9V-16A3.8 3.8 0 0 1 3.8-12.5C3.8-10 1.8-8 3.3-6C6.5-2 8 3 4.5 9Z" fill="#6fa8c9"/>'
    g+='</g>'
    if 'm' in f: g+=f'<path d="M{cx-12} {cy+17}h24" stroke="#6fd0e8" stroke-width="2.5"/>'
    if lab: g+=f'<text x="{min(max(cx,24),174)}" y="{cy+7}" class="s{" neg" if lab[0]=="−" or lab=="0" else ""}">{html.escape(lab)}</text>'
    elif v!='0' and not('x' in f): g+=f'<text x="{cx+8}" y="{cy+15}" class="v">{v}</text>'
    return g
def board(cap,s):
    out='';strip='s' in ''.join((t.split()+['','','',''])[3] for t in s.split('|'))
    for t in s.split('|'):
        a=t.split(None,4);f='';lab=''
        if len(a)>3:
            if a[3][0] in '+−0?' : lab=a[3]
            else: f=a[3]
        if len(a)>4: lab=a[4]
        out+=pin(int(a[0]),int(a[1]),a[2],f,lab)
    st='<rect x="86" y="4" width="28" height="136" fill="#5a1f14"/>' if strip else ''
    return f'<figure><svg viewBox="0 0 200 166" role="img" aria-label="{html.escape(cap)}"><rect width="200" height="166" fill="#6b4226"/><path d="M28.5 0V166M57 0V166M85.500 0V166M114 0V166M142.500 0V166M171 0V166" stroke="#5a351e"/>{st}<rect x="-300" y="140" width="800" height="4" fill="#e0342a"/>{out}</svg><figcaption>{html.escape(cap)}</figcaption></figure>'
D=[dict(id=c['id'],g=c['g'],n=c['n'],t=c['t'],r=c['r'],l=c['l'],p=c['p'],w=c['w'],v=''.join(board(a,b) for a,b in c['b'])) for c in C]
src=open(os.path.join(here,'../../labs/archive/pin-ideas/index.html')).read()
css=src[src.index('<style>'):src.index('</head>')]
page='''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>New pins and bosses · Temperance Lanes</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fugaz+One&family=Jost:wght@400;500;600;700&display=swap" rel="stylesheet">
'''+css+'''<style>
.c{gap:7px}.head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.head span{color:var(--gold);font-size:14px}
.lv{font-size:13.5px!important;color:var(--dim)}.who{font-size:13.5px!important;color:var(--dim)}
.b{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:400px;width:100%;margin:0 auto;flex:0 1 172px;min-height:104px}figure{margin:0;display:flex;flex-direction:column;min-height:0}.b svg{display:block;width:100%;flex:1 1 0;min-height:0;background:#6b4226;border-radius:5px}
figcaption{font-size:12.5px;line-height:1.25;color:var(--dim);margin-top:3px}
.v{font:700 14px Jost,sans-serif;fill:#fff;stroke:#2a130a;stroke-width:2.6px;paint-order:stroke}.s{font:21px "Fugaz One",sans-serif;fill:#ffd866;stroke:#1b0f0a;stroke-width:5px;paint-order:stroke;text-anchor:middle}.neg{fill:#ff8a70}
.sum{overflow-y:auto}.sum ol{overflow:visible;flex:none}.left{font-size:13.5px!important;color:var(--dim)}
.c p{font-size:14.5px;flex:none}.head,.ynm{flex:none}.c .rule{font-size:16px!important;line-height:1.3!important}@media (max-height:640px){.c .rule{font-size:15px!important}.c p{font-size:13.5px}.b{min-height:84px}.c{gap:4px}.lv,.who{font-size:12.5px!important;line-height:1.3!important}}
</style></head><body>
<header><h1>New pins and bosses</h1><span id="count"></span></header>
<div id="bar"><i></i></div><main id="deck"></main>
<footer><button class="btn" id="prev">Back</button><button class="btn main" id="next">Next</button></footer>
<script>{
const C='''+json.dumps(D,ensure_ascii=False)+''',LEFT='''+json.dumps(LEFT,ensure_ascii=False)+''';
const KEY='pin-ideas-2',S=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}},$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=C.length,deck=$('deck'),V={yes:'Yes',maybe:'Maybe',no:'No'};
deck.innerHTML=C.map((c,i)=>`<section class="q"><div class="c"><span class="tag">${i+1} of ${N} · ${esc(c.g)}</span><div class="head"><h2>${esc(c.n)}</h2><span>${esc(c.t)}</span></div><p class="rule">${esc(c.r)}</p>${c.v?`<div class="b">${c.v}</div>`:''}${c.l?`<p class="lv">${esc(c.l)}</p>`:''}<p>${esc(c.p)}</p>${c.w?`<p class="who">${esc(c.w)}</p>`:''}<span class="spacer"></span>
<div class="ynm" role="group" aria-label="${esc(c.n)}">${Object.keys(V).map(v=>`<button type="button" data-q="${c.id}" data-v="${v}" aria-pressed="false">${V[v]}</button>`).join('')}</div><textarea data-n="${c.id}" rows="1" placeholder="A note (optional)" aria-label="Note on ${esc(c.n)}"></textarea></div></section>`).join('')
+`<section class="q"><div class="c sum"><h2>Your picks</h2><ol id="list"></ol><h2>Left out for now</h2><p class="left">${LEFT.map(l=>'<b>'+esc(l[0])+'</b>, '+esc(l[1])).join('. ')}.</p><textarea data-n="all" rows="2" placeholder="Anything to bring back, or anything else" aria-label="Anything else"></textarea></div></section>`;
const rows=()=>C.map(c=>{const a=S[c.id]||{},t=(a.n||'').trim();return c.n+' | '+(a.v?V[a.v]:'no answer')+(t?' | '+t:'');});
const text=()=>{let o='New pins and bosses, 23 December',g='';C.forEach((c,i)=>{if(c.g!==g){g=c.g;o+='\\n\\n'+g;}o+='\\n'+rows()[i];});const t=((S.all||{}).n||'').trim();return o+(t?'\\n\\nAlso | '+t:'');};
const paint=()=>{let n=0;for(const c of C){const a=S[c.id]||{};if(a.v)n++;deck.querySelectorAll(`[data-q="${c.id}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===a.v)));}
deck.querySelectorAll('textarea').forEach(t=>{if(document.activeElement!==t)t.value=(S[t.dataset.n]||{}).n||'';});$('count').textContent=n+' of '+N;document.querySelector('#bar i').style.width=n/N*100+'%';$('list').innerHTML=rows().map(r=>`<li>${esc(r)}</li>`).join('');};
const cur=()=>Math.round(deck.scrollLeft/deck.clientWidth),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=i=>deck.scrollTo({left:Math.max(0,Math.min(N,i))*deck.clientWidth,behavior:still?'auto':'smooth'});
const nav=()=>{const i=cur();$('prev').disabled=!i;$('next').textContent=i>=N?'Copy picks':i===N-1?'Finish':'Next';};
deck.addEventListener('click',e=>{const b=e.target.closest('button[data-q]');if(!b)return;const a=S[b.dataset.q]=S[b.dataset.q]||{};a.v=a.v===b.dataset.v?null:b.dataset.v;save();paint();});
deck.addEventListener('input',e=>{const t=e.target;if(!t.dataset.n)return;(S[t.dataset.n]=S[t.dataset.n]||{}).n=t.value;save();if(t.dataset.n!=='all')paint();});
$('prev').onclick=()=>go(cur()-1);
$('next').onclick=async()=>{if(cur()<N)return go(cur()+1);const t=text();let ok=1;try{await navigator.clipboard.writeText(t);}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove();}$('next').textContent=ok?'Copied':'Copy failed';setTimeout(nav,1500);};
deck.addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);paint();nav();
const f=C.findIndex(c=>!(S[c.id]||{}).v);if(f>0)deck.scrollTo({left:f*deck.clientWidth,behavior:'instant'});
}</script></body></html>'''
os.makedirs(os.path.join(here,'../../labs/pin-ideas-2'),exist_ok=True)
open(os.path.join(here,'../../labs/pin-ideas-2/index.html'),'w').write(page);print(len(C))
