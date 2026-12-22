# Builds labs/pin-animations/index.html, the page where Josh marks which pin animations to redo (22 December).
import json,re,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
D=[ # key, name, what it does now
('new','Changed since your marks',"The eight you marked Change it. They are in your build. The other 29 stay as they were.",[
('encore','Encore','No curtains. Each pin that fell takes one quick bow in a pool of light, and it is over in under a second.'),
('foul','Foul line','No more buzzers. The red line turns gold, bulbs chase along it and sparkles rise.'),
('arrow','Arrow','A slim arrow with a thin shaft and feathers flies down the column.'),
('kick','Kickback','No spring. A kick at its foot and one short streak behind it.'),
('tall','Tall','The pin grows cleanly, holds, then settles, and its number rides up with it.'),
('pull','Pull back','The chains and hooks are gone. A rope loops each pin, pulls tight and slips off, with a little dust where the pin stops.'),
('twin','Twin','You left no note, so this is a new idea. It comes back as two of itself, and they step together into one.'),
('doubles','Doubles','You left no note, so this is a new idea. Two dice tumble out and land on the same face.')]),
('piles','When many go off at once',"The same racks as last time, with the calmer Encore.",[
('pile-bombs','Four Bombs and an Encore','The blasts, then a short bow and the dice.'),
('pile-strike','A strike with Re-spot, Encore, Crown and seven more','Re-spot, then the bow, then the Crown.'),
('pile-late','A late-game mix with Encore, Bomb and Burner','')])]
n={g[0]:len(g[3]) for g in D}
def esc(s):return s.replace('&','&amp;').replace('<','&lt;')
def vid(k,l):return f'<figure><video muted loop playsinline preload="none" poster="clips/{k.replace("-new","")}.jpg" data-src="clips/{k}.mp4" aria-label="{l}"></video>'+(f'<figcaption>{l}</figcaption>' if l else '')+'</figure>'
h=''
for g,t,sub,L in D:
    h+=f'<section><h2>{t}</h2><p class="sub">{esc(sub)}</p>'
    for k,name,now in L:
        f=k if g=='piles' else k+'-new'
        h+=f'<article data-k="r3-{k}" data-n="{name}" class="{g}"><h3>{name}</h3><div class="vs">'+vid(f,name)+'</div>'+(f'<p>{esc(now)}</p>' if now else '')
        h+='<div class="o" role="group" aria-label="'+name+'">'+''.join(f'<button type="button" aria-pressed="false">{o}</button>' for o in ('Good','Change it'))+'</div><input type="text" placeholder="Note" aria-label="Note on '+name+'"></article>'
    h+='</section>'
page='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pin animations · Temperance Lanes</title><meta name="robots" content="noindex"><style>
@font-face{font-family:"Fugaz One";src:url(../../marketing/picks/fonts/fugaz-one-latin-400-normal.woff2) format("woff2")}@font-face{font-family:"Jost";src:url(../../marketing/picks/fonts/jost-latin-400-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0 auto;max-width:640px;background:#1d100a;color:#f6e7cf;font:16px/1.45 Jost,system-ui,sans-serif;padding:16px 14px 110px}h1,h2,h3{font-family:"Fugaz One",sans-serif;font-weight:400;line-height:1.1;margin:0}h1{font-size:28px;color:#f2c14e}h2{font-size:23px;color:#f2c14e;margin-top:36px}h3{font-size:19px}p{margin:6px 0}.sub{color:#d6bc99}
article.piles video{aspect-ratio:540/570}article{border-top:1px solid #4a2d1c;padding:18px 0}.vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}figure{margin:0}video{display:block;width:100%;aspect-ratio:540/492;background:#0d0705;image-rendering:pixelated}figcaption{color:#d6bc99;font-size:14px;margin-top:3px}article b{color:#f2c14e;font-weight:400;margin-right:4px}
.vs figure:only-child{max-width:360px}.vs figure:only-child figcaption{display:none}.o{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}button{font:15px Jost,sans-serif;color:#f6e7cf;background:#321c11;border:1px solid #6b4529;min-height:44px;padding:0 14px;cursor:pointer}button[aria-pressed=true]{background:#f2c14e;border-color:#f2c14e;color:#1d100a}input{width:100%;min-height:44px;font:16px Jost,sans-serif;background:#150b07;color:#f6e7cf;border:1px solid #4a2d1c;padding:0 10px}input::placeholder{color:#a98d6d}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.bar{position:fixed;left:0;right:0;bottom:0;background:#120a06;border-top:1px solid #4a2d1c;padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;gap:12px;align-items:center;justify-content:center}.bar button{background:#c8372b;border-color:#c8372b;min-width:140px}
</style></head><body><h1>Pin animations</h1><p>Mark anything that still needs a change, then copy your picks to me. The boards here are set up to make each pin act.</p>'''+h+'''<div class="bar"><span id="n" aria-live="polite">0 marked</span><button id="copy" type="button">Copy picks</button></div><script>
const KEY='tl-pin-animations';let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const A=[...document.querySelectorAll('article')];function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}document.getElementById('n').textContent=A.filter(a=>S[a.dataset.k]&&(S[a.dataset.k].p||S[a.dataset.k].t)).length+' marked';}
for(const a of A){const k=a.dataset.k,B=[...a.querySelectorAll('.o button')],I=a.querySelector('input'),s=S[k]||{};const draw=()=>B.forEach(b=>b.setAttribute('aria-pressed',String((S[k]||{}).p===b.textContent)));I.value=s.t||'';draw();
 B.forEach(b=>b.onclick=()=>{const o=S[k]=S[k]||{};o.p=o.p===b.textContent?'':b.textContent;draw();save();});I.oninput=()=>{(S[k]=S[k]||{}).t=I.value;save();};}save();
document.getElementById('copy').onclick=async e=>{const L=['Pin animations'];document.querySelectorAll('section').forEach(s=>{const r=[...s.querySelectorAll('article')].map(a=>{const o=S[a.dataset.k]||{};return o.p||o.t?a.dataset.n+' | '+(o.p||'note')+(o.t?' | '+o.t:''):''}).filter(Boolean);if(r.length)L.push('',s.querySelector('h2').textContent,...r);});const t=L.join('\\n');let ok=1;try{await navigator.clipboard.writeText(t)}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove();}e.target.textContent=ok?'Copied':'Copy failed';setTimeout(()=>e.target.textContent='Copy picks',1500);};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,io=new IntersectionObserver(E=>E.forEach(x=>{const v=x.target;if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!still)v.play().catch(()=>{});}else v.pause();}),{rootMargin:'100px'});document.querySelectorAll('video').forEach(v=>{if(still)v.controls=true;io.observe(v);});
</script></body></html>'''
os.makedirs(R+'/labs/pin-animations',exist_ok=True);open(R+'/labs/pin-animations/index.html','w').write(page);print(n,sum(n.values()))
