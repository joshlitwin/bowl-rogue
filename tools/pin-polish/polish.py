# The four pins Josh said Yes or Maybe to (Edge, Rake, Quick growth, Kickback), drawn in PixelLab (object 10cd4eae-286c-4fd6-9117-6dba6c20ebbd, 16 frames, 10 generations),
# made into the game's shop and lane sprites the way every other pin was (tools/archive/pin-facelift/), and laid out for picking: python3 polish.py
import sys,os,json,io,base64
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../archive/pin-facelift')
import types,re
_f=H+'/../archive/pin-facelift/sprites.py';S=types.ModuleType('sprites');S.__file__=_f   # the settled script finds the repo from its old folder; point it at the repo
exec(compile(re.sub(r"^ROOT = .*$","ROOT = "+repr(os.path.abspath(H+'/../..')),open(_f).read(),count=1,flags=re.M),_f,'exec'),S.__dict__);sys.modules['sprites']=S
from PIL import Image
S.OUT=S.PF+'/polish/sprites'
import round2 as R
_l=S.load;S.load=lambda n:Image.open(S.PF+'/polish/raw/'+n+'.png').convert('RGBA') if n[:2].isdigit() else _l(n)
SET=[('edge','Edge','A gutter ball costs one frame, not two.',['Four tubes','Two blue tubes','One blue tube','Blue, yellow tubes']),
 ('rake','Rake','When it falls, every standing pin moves to the back row and doubles.',['Stone in the middle','Waves','Stone and ripples','Stone for a head']),
 ('quick','Quick growth','Grows ×3 each frame it’s left standing, not ×2.',['Green with a leaf','Bright lime','Golden with a leaf','Dark green']),
 ('kick','Kickback','When it falls, it flies off harder.',['All spring','Spring belly','Brass spring','Spring neck'])]
import sketch as K
D=[]
def png(u):return u
for i,(k,n,r,names) in enumerate(SET):
    o=[]
    def spr(s):
        im=Image.new('RGBA',(s['w'],s['h']));al='0123456789abcdefghijklmnopqrstuvwxyz'
        for q,c in enumerate(s['d']):
            c=al.index(c)
            if c:im.putpixel((q%s['w'],q//s['w']),(*K.hx(s['p'][c-1]),255))
        return im
    a,b=spr(K.SHIP[k]['shop']),spr(K.SHIP[k]['l9']);o.append(dict(n='Today',s=S.dataurl(a),w=a.width,h=a.height,l=S.dataurl(b)))
    for j,nm in enumerate(names):
        e=R.make(f'{i*4+j:02d}',f'new{i}{j}');im=Image.open(f'{S.OUT}/r2/new{i}{j}-shop.png');o.append(dict(n=nm,s=e['shop'],w=im.width,h=im.height,l=e['l9']))
    D.append(dict(k=k,n=n,r=r,o=o))
page=open(H+'/polish.html').read().replace('__DATA__',json.dumps(D));os.makedirs(S.ROOT+'/labs/pin-polish',exist_ok=True);open(S.ROOT+'/labs/pin-polish/index.html','w').write(page)
