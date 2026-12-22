# builds labs/pin-polish/index.html from sketch.py: python3 page.py
import base64,io,json,html,os
from PIL import Image
import sketch as K
RULE=dict(rake='When it falls, every standing pin moves to the back row and doubles.',quick='Grows ×3 each frame it’s left standing, not ×2.',kick='When it falls, it flies off harder.',pull='When it falls, standing pins next to it go back two rows.',head='It always starts at 4 instead of 1.',edge='A gutter ball costs one frame, not two.',arrow='While it stands, pins in its column grow one extra time each frame.',respot='When it falls in a strike, every pin goes back to its starting spot.',forfeit='When it falls, it’s out for the game, and every pin grows faster.')
def uri(im):b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def lane(im):   # a quick 9x18 reduction, to judge the read on the lane
    s=im.convert('RGBA');o=Image.new('RGBA',(9,18));W,H=s.size
    for y in range(18):
        for x in range(9):
            c=[s.getpixel((i,j)) for i in range(int(x*W/9),max(int(x*W/9)+1,int((x+1)*W/9))) for j in range(int(y*H/18),max(int(y*H/18)+1,int((y+1)*H/18)))]
            f=[p for p in c if p[3]]
            if len(f)*2>=len(c):
                g=[p for p in f if p[:3]!=K.OUT] or f;o.putpixel((x,y),tuple(sum(p[i] for p in g)//len(g) for i in range(3))+(255,))
    e=o.copy()
    for y in range(18):
        for x in range(9):
            if o.getpixel((x,y))[3] and any(not(0<=x+a<9) or not o.getpixel((x+a,y))[3] for a in(-1,1)):e.putpixel((x,y),(*K.OUT,255))
    return e
D=[]
for k,n,l in K.SK:
    t=K.today(k);s=K.SHIP[k]['l9'];tl=Image.new('RGBA',(s['w'],s['h']))
    for i,c in enumerate(s['d']):
        c='0123456789abcdefghijklmnopqrstuvwxyz'.index(c)
        if c:tl.putpixel((i%s['w'],i//s['w']),(*K.hx(s['p'][c-1]),255))
    D.append(dict(k=k,n=n,r=RULE[k],o=[dict(n='Today',s=uri(t),l=uri(tl),w=t.width,h=t.height)]+[dict(n=a,s=uri(i),l=uri(lane(i)),w=i.width,h=i.height) for a,f in l for i in [f()]]))
H='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pin polish · Temperance Lanes</title><meta name="robots" content="noindex"><link href="https://fonts.googleapis.com/css2?family=Fugaz+One&family=Jost:wght@400;600&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden}body{background:#1d100a;color:#f6e7cf;font:16px/1.35 Jost,system-ui,sans-serif}#a{height:100dvh;max-width:480px;margin:0 auto;padding:12px 12px calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column}
h1{font:400 26px/1.1 "Fugaz One",sans-serif;color:#f2c14e;margin:0 0 4px}.r{color:#d6bc99;margin:0;min-height:43px}.row{flex:1;display:flex;gap:8px;min-height:0;margin:10px 0}.o{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.n{height:62px;text-align:center;font-weight:600;font-size:15px;line-height:1.25;display:flex;align-items:center}.o.t .n{color:#c9ad8a}.shelf{flex:1;width:100%;min-height:0;background:linear-gradient(#170c07 0 86%,#c98a4e 86% 88%,#8a5528 88%);border-radius:8px 8px 0 0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:7%}
.ln{width:100%;height:74px;background:repeating-linear-gradient(90deg,#c08544 0 17px,#b57a3c 17px 34px);border-radius:0 0 8px 8px;display:flex;align-items:center;justify-content:center;gap:9px}img{image-rendering:pixelated;display:block}.pk{display:flex;flex-direction:column;gap:6px;width:100%;margin-top:8px;height:144px}
button{min-height:44px;border-radius:8px;border:1px solid #5a3a24;background:#2b1a10;color:#f6e7cf;font:600 16px Jost,sans-serif;width:100%}button.on{background:#f2c14e;color:#1d100a;border-color:#f2c14e}.nav{display:flex;gap:8px}.nav .go{background:#ff6a3d;color:#1d100a;border:0}.nav button:disabled{opacity:.35}pre{flex:1;white-space:pre-wrap;font:15px/1.4 Jost,sans-serif;margin:10px 0;overflow:hidden}
</style></head><body><div id="a"></div><script>var D='''+json.dumps(D)+''',K='tl-pin-polish',S={},i=0,A=document.getElementById('a');try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
function txt(){var o=['Pin polish'];D.forEach(function(d){var g=['Yes','Maybe','No'].map(function(v){var l=d.o.filter(function(x){return S[d.k+'|'+x.n]==v}).map(function(x){return x.n});return l.length?v+' to '+l.join(', '):''}).filter(Boolean);if(g.length)o.push(d.n+'. '+g.join('. '))});return o.join('\\n')}
function draw(){var h='';if(i<D.length){var d=D[i],sc=Math.max(2,Math.min(5,Math.floor((innerHeight-470)/46),Math.floor((Math.min(480,innerWidth)-24-8*(d.o.length-1))/d.o.length/21)));
h='<h1>'+d.n+'</h1><p class="r">'+d.r+'</p><div class="row">'+d.o.map(function(x,j){return '<div class="o'+(j?'':' t')+'"><div class="n">'+x.n+'</div><div class="shelf"><img alt="'+x.n+'" src="'+x.s+'" width="'+x.w*sc+'" height="'+x.h*sc+'"></div><div class="ln">'+('<img alt="" src="'+x.l+'" width="20" height="40">').repeat(2)+'</div><div class="pk">'+(j?['Yes','Maybe','No'].map(function(v){return '<button data-k="'+d.k+'|'+x.n+'" class="'+(S[d.k+'|'+x.n]==v?'on':'')+'">'+v+'</button>'}).join(''):'')+'</div></div>'}).join('')+'</div>'}
else h='<h1>Your picks</h1><pre id="p">'+txt()+'</pre><div class="nav" style="margin-bottom:8px"><button class="go" id="c">Copy results</button></div>';
h+='<div class="nav"><button id="b"'+(i?'':' disabled')+'>Back</button>'+(i<D.length?'<button class="go" id="f">'+(i<D.length-1?'Next pin, '+D[i+1].n:'See your picks')+'</button>':'')+'</div>';A.innerHTML=h}
A.onclick=function(e){var b=e.target;if(b.tagName!='BUTTON')return;if(b.dataset.k){if(S[b.dataset.k]==b.textContent)delete S[b.dataset.k];else S[b.dataset.k]=b.textContent;try{localStorage.setItem(K,JSON.stringify(S))}catch(x){}draw()}else if(b.id=='b'){i--;draw()}else if(b.id=='f'){i++;draw()}else if(b.id=='c'){var ok=function(){b.textContent='Copied'},old=function(){var g=getSelection(),q=document.createRange();q.selectNodeContents(document.getElementById('p'));g.removeAllRanges();g.addRange(q);if(document.execCommand('copy'))ok()};if(navigator.clipboard)navigator.clipboard.writeText(txt()).then(ok,old);else old()}};
onresize=draw;draw()</script></body></html>'''
open(K.H+'/../../labs/pin-polish/index.html','w').write(H)
