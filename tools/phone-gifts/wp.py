import numpy as np,random
from PIL import Image
P='/home/claude/bowl-rogue/assets/pixellab/backdrops/reduced/';A='/tmp/agency/art/';OUT='/tmp/agency/out/wallpapers/'
BEACON='/home/claude/bowl-rogue/assets/pixellab/backdrops-redo/reduced/beacon-a.png'
rd=lambda f:np.array(Image.open(f).convert('RGB'))
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.uint8)
def save(a,name):
    a=np.repeat(np.repeat(a,7,0),7,1);h,w=a.shape[:2];y=(h-2796)//2;x=(w-1290)//2;Image.fromarray(a[y:y+2796,x:x+1290]).save(OUT+name+'.png')
def bands(E,cols,stops):
    """sky rows, top to bottom; bands meet in two thin stripes, the way the roadside picture does it"""
    out=np.zeros((E,3),np.uint8);k=0
    for y in range(E):
        k=sum(y>=s for s in stops);out[y]=cols[k]
    for i,s in enumerate(stops):
        for d in(-5,-2):
            if 0<=s+d<E:out[s+d]=cols[i+1]
        for d in(1,):
            if s+d<E:out[s+d]=cols[i]
    return out
def stars(a,n,cols,seed,y1,crosses=0,block=None):
    r=random.Random(seed)
    for i in range(n):
        x,y=r.randrange(4,a.shape[1]-4),r.randrange(3,y1);a[y,x]=hx(r.choice(cols))
        if i<crosses:
            for d in(1,2):a[y,[x-d,x+d]]=hx(cols[-1]);a[[y-d,y+d],x]=hx(cols[-1])
    return a
def window(id,name,cols,stops,pic='flash',st=None,fix=None,E=97,ceil=True):
    sc=rd(f'cap/scene-{id}.png');bg=rd(f'cap/bg-{id}.png');p=rd(P+f'{id}-{pic}.png' if '/' not in pic else pic)[:40]
    top=np.median(p[0],0).astype(np.uint8);sky=np.repeat(bands(E,[hx(c) if c!='top' else top for c in cols],stops)[:,None],180,1)
    if st:stars(sky,*st)
    win=np.concatenate([sky,p[:3],bg[11:48]])
    if id=='lot':win[-2]=win[-3]
    if fix:fix(win,E)
    d=(bg[11:47]!=p[3:39]).any(2).mean(0);post=[] if ceil is False else np.where(d>.9)[0];print(id,'posts',post,'top',top)
    for x in post:win[:,x]=bg[20,x]
    if ceil:a=np.concatenate([sc[:11],win,sc[48:]])
    else:a=np.concatenate([sky[:1].repeat(11+E-97+0,0),sky,sc])[-400:]
    m=np.pad(a,((0,0),(3,2),(0,0)),mode='edge')
    if ceil:m[148:]=np.pad(a[148:],((0,0),(3,2),(0,0)),mode='symmetric')
    a=m
    save(a,name)
if __name__=='__main__':
    # roadside: the cover picture; more of its own night sky above, its own asphalt run on below
    r=rd(A+'roadside.png');s=np.repeat(r[:1],400-281+0-24,0);lot=np.repeat(r[279:280],24,0)
    stars(s,16,['#fbe6c0','#8a6f8a','#c9a49a'],4,90);save(np.concatenate([s,r[:281],lot])[:,2:187],'roadside-at-dusk')
    h=rd(A+'hall.png');up=h[1:57][::-1];save(np.concatenate([up,h])[:,3:188],'the-hall-at-closing')
    window('sunset','riverdale-alley',['#1b1c38','#2c1f4a','#43235c','top'],[26,52,78],st=(14,['#f6d7a8','#a06a8c'],3,40))
    window('lake','cherry-beach-alley',['#050c1c','#081a30','#0a2440','top'],[24,50,76],st=(34,['#fff0b0','#4a7a96','#c98a4a'],8,95))
    window('beacon','beacon-alley',['#141f4e','#22387a','#3a5ca6','top'],[24,50,76],pic=BEACON)
    window('palm','allan-gardens-alley',['#0c0d14','#15161f','#1e1f2a','top'],[24,50,76],st=(26,['#fff4c8','#6a6a7a','#b0a070'],11,95))
    window('lot','sherbourne-alley',['#0a0e26','#0e1434','#121a42','top'],[24,50,76],st=(26,['#fff4c8','#6a78b0'],15,95))
