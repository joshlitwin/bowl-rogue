# Builds labs/pin-animations/index.html, the page where Josh marks which pin animations to redo (22 December).
import json,re,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
D=[ # key, name, what shows today, what it would become
('draft','Drafts to watch',"Six I built first so you can see the direction. Each has a clip of today and a clip of the draft.",[
('burner','Burner','A tiny gold arrow on each number.','Fire runs along the floor to each pin it grows, and they burn.'),
('crown','Crown','Only the points.','A crown drops onto its spot and shines.'),
('rake','Rake','Small arrows, mostly hidden at the back.','A rake as wide as the lane drags the pins to the back.'),
('respot','Re-spot','Nothing. The pins fade in like any other rack.','Each pin lights up on the spot it left, front row first.'),
('forfeit','Forfeit','Nothing.','A white flag goes up where it fell and a wave passes over every pin.'),
('pennant','Pennant','Nothing.','A little pennant flies over each pin it speeds up.')]),
('none','No animation today',"Fifteen more pins do their job with nothing to show for it.",[
('landslide','Landslide','Nothing.','Rocks tumble down the lane where it fell, and the pins land with dust.'),
('twin','Twin','Nothing.','A copy of the best pin that fell slides over and folds into it.'),
('veteran','Veteran','Nothing.','A new stripe stamps onto it when it comes back.'),
('rookie','Student','Nothing.','A gold star stamps beside it when it comes back.'),
('turkey','Turkey','Nothing.','It fans its tail on a strike.'),
('legacy','Relay','Nothing.','A baton passes from it to each pin it raises.'),
('channel','Lucky','Nothing. The pins just stay put.','A clover pops up and the pins wobble and stay where they are.'),
('tall','Tall','Nothing.','A pin next to it that grows past 32 stretches up for a moment.'),
('prize','Prize fund','Nothing.','A bill floats up from each pin that grows past 32.'),
('furnace','Furnace','Nothing.','It glows and puffs smoke when it comes back worth more.'),
('fading','Fading','Nothing, even when it turns plain.','It loses a little colour at each fall and crumbles to a plain pin at the last one.'),
('holdover','Holdover','Nothing, because it works between games.','It is already standing at the start of the next game, with a spotlight on it.'),
('kick','Kickback','Nothing, though it does fly harder.','Its spring pops and leaves a streak behind it.'),
('bench','Bench','Nothing. It just stays put.','It sits down when the others advance, and stands up when its rest is over.'),
('anchor','Anchor','Nothing. It just stays put.','A chain pulls tight when the others advance.')]),
('generic','Shares a mark with other pins',"Eleven pins that show only a number or the same tiny gold arrow, so you can't tell which pin did it.",[
('encore','Encore','The points, and dashes on the bare floor.','Curtains sweep in and every pin that fell takes a bow as it scores again.'),
('king','Kingpin','The points, and the numbers blink.','A gold beam runs from it to each standing pin it counts.'),
('target','Target','The same gold arrow.','A bullseye rings out from it to the pins it grows.'),
('arrow','Arrow','The same gold arrow.','An arrow shoots down its column through the pins it grows.'),
('split','Split','The same gold arrow.','It splits down the middle and snaps back together, bigger number up.'),
('sleeper','Survivor','The same gold arrow.','It rocks, rights itself and flexes.'),
('openf','Open frame','The same gold arrow.','An empty frame snaps around each pin it grows.'),
('messenger','Share','The points, and dashes on the bare floor.','Its own number flies out to each pin it knocked down.'),
('foul','Foul line','The points, and a dash on the bare floor.','The red line lights up and a buzzer light flashes over the front row.'),
('doubles','Doubles','The points.','The bonus it repeats plays a second time, in gold.'),
('gutter','Gutter','The points, with small dashes under the pins.','Water runs along the gutter and splashes up under each pin that pays.'),
('edge','Edge','The points.','A spark runs along the gutter edge and tips it over.')]),
('weak','Has its own, but weak',"The right idea, too faint or too small to notice.",[
('echo','Echo','Two faint dotted rings and grey numbers.','Solid sound waves, and the fallen pins flash again as ghosts.'),
('plate','Collection plate','Tiny numbers that are hard to follow.','Coins with their number on them drop into the plate with a bounce.'),
('mirror','Mirror','A pale ring.','A glint slides across it and the other pin shows in it for a moment.'),
('huddle','Huddle','A faint dotted ring.','The returning pins hop in close around it and bump.'),
('pull','Pull back','Small arrows, mostly hidden at the back.','A hook catches each pin and yanks it back two rows.'),
('duckpin','Duckpin','Blue rings around the little pins.','The little pins pop out of it and hop to their spots.')]),
('fine','Already good',"I would leave these alone.",[
('bomb','Bomb','The new fireball.',''),('fuse','Fuse','A spark runs up the lane and every pin flashes.',''),('breakaway','Parachute','A striped parachute carries the pin back.',''),('runaway','Runaway','It streaks off past the line with its points.',''),('glass','Glass','It shatters.',''),('ringer','Charity','Hearts fly to the pins it pays.',''),('spare','Spare change','Coins hop into it.',''),('dwood','Piggy bank','A coin flies into it.',''),('wreath','Wreath','A ring of leaves.',''),('shield','Shield','The shield breaks into bits.',''),('runner','Runner','Speed lines.',''),('toll','Fare','A spinning coin.',''),('lantern','Lantern','A glow.',''),('quick','Quick growth','A green arrow.',''),('slow','Slow','A wedge under it.',''),('head','Head start','A blue ring.','')])]
n={g[0]:len(g[3]) for g in D}
words={15:'Fifteen',12:'Twelve',11:'Eleven'}
D=[(a,b,c.replace('Eleven pins',words[n['generic']]+' pins'),d) for a,b,c,d in D]
def esc(s):return s.replace('&','&amp;').replace('<','&lt;')
def vid(k,l):return f'<figure><video muted loop playsinline preload="none" poster="clips/{k.replace("-new","")}.jpg" data-src="clips/{k}.mp4" aria-label="{l}"></video>'+(f'<figcaption>{l}</figcaption>' if l else '')+'</figure>'
h=''
for g,t,sub,L in D:
    h+=f'<section><h2>{t}</h2><p class="sub">{esc(sub)}</p>'
    for k,name,now,new in L:
        dr=g=='draft'
        opts=['Yes, build this','Change it','Leave as it is'] if g not in('draft','fine') else ['Yes, use it','Change it','No'] if dr else ['Leave as it is','Redo it too']
        h+=f'<article data-k="{k}" data-n="{name}" data-g="{g}"><h3>{name}</h3><div class="vs">'+vid(k,'Today')+(vid(k+'-new','Draft') if dr else '')+'</div>'
        h+=f'<p><b>Today</b> {esc(now)}</p>'+(f'<p><b>{"Draft" if dr else "Idea"}</b> {esc(new)}</p>' if new else '')
        h+='<div class="o" role="group" aria-label="'+name+'">'+''.join(f'<button type="button" aria-pressed="false">{o}</button>' for o in opts)+'</div><input type="text" placeholder="Note" aria-label="Note on '+name+'"></article>'
    h+='</section>'
page='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pin animations · Temperance Lanes</title><meta name="robots" content="noindex"><style>
@font-face{font-family:"Fugaz One";src:url(../../marketing/picks/fonts/fugaz-one-latin-400-normal.woff2) format("woff2")}@font-face{font-family:"Jost";src:url(../../marketing/picks/fonts/jost-latin-400-normal.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0 auto;max-width:640px;background:#1d100a;color:#f6e7cf;font:16px/1.45 Jost,system-ui,sans-serif;padding:16px 14px 110px}h1,h2,h3{font-family:"Fugaz One",sans-serif;font-weight:400;line-height:1.1;margin:0}h1{font-size:28px;color:#f2c14e}h2{font-size:23px;color:#f2c14e;margin-top:36px}h3{font-size:19px}p{margin:6px 0}.sub{color:#d6bc99}
article{border-top:1px solid #4a2d1c;padding:18px 0}.vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}figure{margin:0}video{display:block;width:100%;aspect-ratio:540/492;background:#0d0705;image-rendering:pixelated}figcaption{color:#d6bc99;font-size:14px;margin-top:3px}article b{color:#f2c14e;font-weight:400;margin-right:4px}
.vs figure:only-child{max-width:360px}.vs figure:only-child figcaption{display:none}.o{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 8px}button{font:15px Jost,sans-serif;color:#f6e7cf;background:#321c11;border:1px solid #6b4529;min-height:44px;padding:0 14px;cursor:pointer}button[aria-pressed=true]{background:#f2c14e;border-color:#f2c14e;color:#1d100a}input{width:100%;min-height:44px;font:16px Jost,sans-serif;background:#150b07;color:#f6e7cf;border:1px solid #4a2d1c;padding:0 10px}input::placeholder{color:#a98d6d}button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.bar{position:fixed;left:0;right:0;bottom:0;background:#120a06;border-top:1px solid #4a2d1c;padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;gap:12px;align-items:center;justify-content:center}.bar button{background:#c8372b;border-color:#c8372b;min-width:140px}
</style></head><body><h1>Pin animations</h1><p>Every special pin doing its job on the lane today. Mark the ones you want, then copy your picks to me. The boards here are set up to make each pin act.</p>'''+h+'''<div class="bar"><span id="n" aria-live="polite">0 marked</span><button id="copy" type="button">Copy picks</button></div><script>
const KEY='tl-pin-animations';let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const A=[...document.querySelectorAll('article')];function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}document.getElementById('n').textContent=A.filter(a=>S[a.dataset.k]&&(S[a.dataset.k].p||S[a.dataset.k].t)).length+' marked';}
for(const a of A){const k=a.dataset.k,B=[...a.querySelectorAll('.o button')],I=a.querySelector('input'),s=S[k]||{};const draw=()=>B.forEach(b=>b.setAttribute('aria-pressed',String((S[k]||{}).p===b.textContent)));I.value=s.t||'';draw();
 B.forEach(b=>b.onclick=()=>{const o=S[k]=S[k]||{};o.p=o.p===b.textContent?'':b.textContent;draw();save();});I.oninput=()=>{(S[k]=S[k]||{}).t=I.value;save();};}save();
document.getElementById('copy').onclick=async e=>{const L=['Pin animations'];document.querySelectorAll('section').forEach(s=>{const r=[...s.querySelectorAll('article')].map(a=>{const o=S[a.dataset.k]||{};return o.p||o.t?a.dataset.n+' | '+(o.p||'note')+(o.t?' | '+o.t:''):''}).filter(Boolean);if(r.length)L.push('',s.querySelector('h2').textContent,...r);});const t=L.join('\\n');let ok=1;try{await navigator.clipboard.writeText(t)}catch(_){const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove();}e.target.textContent=ok?'Copied':'Copy failed';setTimeout(()=>e.target.textContent='Copy picks',1500);};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,io=new IntersectionObserver(E=>E.forEach(x=>{const v=x.target;if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!still)v.play().catch(()=>{});}else v.pause();}),{rootMargin:'100px'});document.querySelectorAll('video').forEach(v=>{if(still)v.controls=true;io.observe(v);});
</script></body></html>'''
os.makedirs(R+'/labs/pin-animations',exist_ok=True);open(R+'/labs/pin-animations/index.html','w').write(page);print(n,sum(n.values()))
