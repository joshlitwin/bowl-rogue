# Builds labs/pin-animations/index.html, the page where Josh marks which pin animations to redo (22 December).
import json,re,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
D=[ # key, name, what it does now
('new','New ideas for you',"You marked these Change it without a note, so I tried a different idea for each. They are in your build. Tell me if any misses.",[
('veteran','Veteran','A medal is pinned on it each time it comes back worth more. It was a stripe.'),
('rookie','Student','A graduation cap drops onto it when it comes back worth more. It was a gold star.'),
('king','Kingpin','Every standing pin it counts bows to it, the nearest first. It was gold beams.'),
('target','Target','Darts fly from where it fell and stick in the pins it grows. It was a bullseye.'),
('openf','Open frame','A door opens behind each pin it grows and light pours out. It was an empty frame.')]),
('piles','When many go off at once',"Ten special pins on one rack, thrown at once, which is far worse than a normal ball. They now take turns. What scored goes first, then what grew, then what came back. Only one whole-lane show runs at a time, and a pin wears one effect at a time.",[
('pile-strike','A strike with Re-spot, Encore, Crown and seven more','Re-spot, then the Encore, then the Crown.'),
('pile-late','A late-game mix with Encore, Bomb and Burner','The Encore, then the fire and the rocks.'),
('pile-bombs','Four Bombs and an Encore','The blasts, then the Encore, then the gold ring for Doubles.'),
('pile-score','Echo, Collection plate, Doubles and Bombs',''),
('pile-growth','Ten pins that grow others',''),
('pile-gutter','A gutter ball with Gutter and Edge','')]),
('built','Built from your picks',"All of these are in your build.",[
('landslide','Landslide','Rocks tumble down the lane and the pins land in dust.'),('twin','Twin','A copy of the best pin that fell slides over and folds into it.'),('turkey','Turkey','It fans its tail on a strike.'),('legacy','Relay','A baton passes to each pin it raises.'),('channel','Lucky','A clover pops up and the pins wobble and stay put.'),('tall','Tall','A pin next to it that grows past 32 stretches up.'),('prize','Prize fund','A bill floats up from each pin that grows past 32.'),('furnace','Furnace','It glows and puffs smoke when it comes back worth more.'),('fading','Fading','It sheds a little colour at each fall and all of it at the last one.'),('holdover','Holdover','A spotlight finds it at the start of the next game.'),('kick','Kickback','Its spring pops and leaves a streak.'),
('encore','Encore','Curtains sweep in and every pin that fell takes a bow.'),('arrow','Arrow','An arrow shoots down its column.'),('split','Split','It splits down the middle and snaps back together.'),('sleeper','Survivor','It rocks, rights itself and stands firm.'),('messenger','Share','Its own number flies out to each pin it knocked down.'),('foul','Foul line','The red line lights up and two buzzer lights flash.'),('doubles','Doubles','The bonus it repeats plays a second time, in gold.'),('gutter','Gutter','Water runs up the gutter and splashes under each pin that pays.'),('edge','Edge','A spark runs up the gutter edge and tips it over.'),
('echo','Echo','Solid sound waves, and the fallen pins stand up again as ghosts.'),('plate','Collection plate','Coins with their number on them drop into it.'),('mirror','Mirror','A glint slides across it and the other pin shows in it.'),('huddle','Huddle','The returning pins hop in close and bump.'),('pull','Pull back','A hook on a chain catches each pin and yanks it back.'),('duckpin','Duckpin','The little pins tumble out of it and hop to their spots.'),
('burner','Burner','Fire runs along the floor to each pin it grows.'),('crown','Crown','A crown drops onto its spot and shines.'),('rake','Rake','A rake as wide as the lane drags the pins back.'),('respot','Re-spot','Each pin lights up on the spot it left.'),('forfeit','Forfeit','A white flag goes up and a wave passes over every pin.'),('pennant','Pennant','A pennant flies over each pin it speeds up.')])]
n={g[0]:len(g[3]) for g in D}
def esc(s):return s.replace('&','&amp;').replace('<','&lt;')
def vid(k,l):return f'<figure><video muted loop playsinline preload="none" poster="clips/{k.replace("-new","")}.jpg" data-src="clips/{k}.mp4" aria-label="{l}"></video>'+(f'<figcaption>{l}</figcaption>' if l else '')+'</figure>'
h=''
for g,t,sub,L in D:
    h+=f'<section><h2>{t}</h2><p class="sub">{esc(sub)}</p>'
    for k,name,now in L:
        f=k if g=='piles' else k+'-new'
        h+=f'<article data-k="r2-{k}" data-n="{name}" class="{g}"><h3>{name}</h3><div class="vs">'+vid(f,name)+'</div>'+(f'<p>{esc(now)}</p>' if now else '')
        h+='<div class="o" role="group" aria-label="'+name+'">'+''.join(f'<button type="button" aria-pressed="false">{o}</button>' for o in ('Good','Change it'))+'</div><input type="text" placeholder="Note" aria-label="Note on '+name+'"></article>'
    h+='</section>'
page='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pin animations · Temperance Lanes</title><meta name="robots" content="noindex"><style>
@font-face{font-family:"Fugaz One";src:url(../../marketing/picks/fonts/fugaz-one-latin-400-normal.woff2) format("woff2")}@font-face{font-family:"Jost";src:url(../../marketing/picks/fonts/jost-latin-400-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0 auto;max-width:640px;background:#1d100a;color:#f6e7cf;font:16px/1.45 Jost,system-ui,sans-serif;padding:16px 14px 110px}h1,h2,h3{font-family:"Fugaz One",sans-serif;font-weight:400;line-height:1.1;margin:0}h1{font-size:28px;color:#f2c14e}h2{font-size:23px;color:#f2c14e;margin-top:36px}h3{font-size:19px}p{margin:6px 0}.sub{color:#d6bc99}
article.piles video{aspect-ratio:540/570}article{border-top:1px solid #4a2d1c;padding:18px 0}.vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}figure{margin:0}video{display:block;width:100%;aspect-ratio:540/492;background:#0d0705;image-rendering:pixelated}figcaption{color:#d6bc99;font-size:14px;margin-top:3px}article b{color:#f2c14e;font-weight:400;margin-right:4px}
.vs figure:only-child{max-width:360px}.vs figure:only-child figcaption{display:none}.o{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}button{font:15px Jost,sans-serif;color:#f6e7cf;background:#321c11;border:1px solid #6b4529;min-height:44px;padding:0 14px;cursor:pointer}button[aria-pressed=true]{background:#f2c14e;border-color:#f2c14e;color:#1d100a}input{width:100%;min-height:44px;font:16px Jost,sans-serif;background:#150b07;color:#f6e7cf;border:1px solid #4a2d1c;padding:0 10px}input::placeholder{color:#a98d6d}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.bar{position:fixed;left:0;right:0;bottom:0;background:#120a06;border-top:1px solid #4a2d1c;padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;gap:12px;align-items:center;justify-content:center}.bar button{background:#c8372b;border-color:#c8372b;min-width:140px}
</style></head><body><h1>Pin animations</h1><p>Thirty-seven pins have a new animation. You only need to mark what you want changed, then copy your picks to me. The boards here are set up to make each pin act.</p>'''+h+'''<div class="bar"><span id="n" aria-live="polite">0 marked</span><button id="copy" type="button">Copy picks</button></div><script>
const KEY='tl-pin-animations';let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const A=[...document.querySelectorAll('article')];function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}document.getElementById('n').textContent=A.filter(a=>S[a.dataset.k]&&(S[a.dataset.k].p||S[a.dataset.k].t)).length+' marked';}
for(const a of A){const k=a.dataset.k,B=[...a.querySelectorAll('.o button')],I=a.querySelector('input'),s=S[k]||{};const draw=()=>B.forEach(b=>b.setAttribute('aria-pressed',String((S[k]||{}).p===b.textContent)));I.value=s.t||'';draw();
 B.forEach(b=>b.onclick=()=>{const o=S[k]=S[k]||{};o.p=o.p===b.textContent?'':b.textContent;draw();save();});I.oninput=()=>{(S[k]=S[k]||{}).t=I.value;save();};}save();
document.getElementById('copy').onclick=async e=>{const L=['Pin animations'];document.querySelectorAll('section').forEach(s=>{const r=[...s.querySelectorAll('article')].map(a=>{const o=S[a.dataset.k]||{};return o.p||o.t?a.dataset.n+' | '+(o.p||'note')+(o.t?' | '+o.t:''):''}).filter(Boolean);if(r.length)L.push('',s.querySelector('h2').textContent,...r);});const t=L.join('\\n');let ok=1;try{await navigator.clipboard.writeText(t)}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove();}e.target.textContent=ok?'Copied':'Copy failed';setTimeout(()=>e.target.textContent='Copy picks',1500);};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,io=new IntersectionObserver(E=>E.forEach(x=>{const v=x.target;if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!still)v.play().catch(()=>{});}else v.pause();}),{rootMargin:'100px'});document.querySelectorAll('video').forEach(v=>{if(still)v.controls=true;io.observe(v);});
</script></body></html>'''
os.makedirs(R+'/labs/pin-animations',exist_ok=True);open(R+'/labs/pin-animations/index.html','w').write(page);print(n,sum(n.values()))
