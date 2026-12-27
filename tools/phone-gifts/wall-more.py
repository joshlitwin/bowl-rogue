import numpy as np,random,sys
from PIL import Image
sys.path.insert(0,'/tmp/agency/work/digital')
C='/tmp/agency/work/digital/cap/'
rd=lambda f:np.array(Image.open(f).convert('RGB'))
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.uint8)
OUT='/tmp/agency/work/wall/out/'
def save(a,n):
    assert a.shape==(400,180,3),a.shape
    m=np.pad(a,((0,0),(3,2),(0,0)),mode='edge');m[148:]=np.pad(a[148:],((0,0),(3,2),(0,0)),mode='symmetric')
    b=np.repeat(np.repeat(m,7,0),7,1);h,w=b.shape[:2];y=(h-2796)//2;x=(w-1290)//2;Image.fromarray(b[y:y+2796,x:x+1290]).save(OUT+n+'.png')
B4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16+1/32
def bands(E,cols,stops,W=180):
    o=np.zeros((E,W,3),np.uint8)
    for y in range(E):o[y]=hx(cols[sum(y>=s for s in stops)])
    for i,s in enumerate(stops):
        for d in(-5,-2):o[s+d]=hx(cols[i+1])
        o[s+1]=hx(cols[i])
    return o
def stars(a,n,cols,seed,y1,crosses=0,y0=3):
    r=random.Random(seed);H,W=a.shape[:2]
    for i in range(n):
        x,y=r.randrange(5,W-5),r.randrange(y0,y1);a[y,x]=hx(r.choice(cols))
        if i<crosses and y>3:
            l=r.choice([1,2,2]);
            for d in range(1,l+1):a[y,[x-d,x+d]]=hx(cols[-1]);a[[y-d,y+d],x]=hx(cols[-1])
    return a
def wave(seed,amp,W=180,step=6):
    r=random.Random(seed);n=W//step+3;v=[r.uniform(-amp,amp) for _ in range(n)];return np.round(np.interp(np.arange(W),np.arange(n)*step,v)).astype(int)
def window(id,name,top,E=97,fix=None):
    """a lane seen through a window under a ceiling: the window grows up by E rows"""
    sc=rd(C+f'scene-{id}.png');bg=rd(C+f'bg-{id}.png');p=rd(f'{id}.png')
    b=bg[11:48].copy();win=np.concatenate([top,p[:3],b])
    for y in range(4):win[E+3+y,3:177]=p[3+y,3:177]   # the frame's shadow belongs at the top of the taller window
    d=(bg[11:47]!=p[3:39]).any(2).mean(0)
    for x in np.where(d>.9)[0]:win[:,x]=bg[20,x]
    if fix:fix(win,E)
    print(id,'posts',np.where(d>.9)[0]);save(np.concatenate([sc[:11],win,sc[48:]]),name)
def full(id,name,top):
    """a lane whose picture runs to the top of the screen"""
    sc=rd(C+f'scene-{id}.png');save(np.concatenate([top,sc]),name)
rect=lambda a,x,y,w,h,c:a.__setitem__((slice(max(0,y),max(0,y+h)),slice(max(0,x),max(0,x+w))),hx(c) if isinstance(c,str) else c)

def orbit():
    p=rd('orbit.png');bgc='#%02x%02x%02x'%tuple(p[1,20]);t=bands(97,['#0b0708','#140c0c','#1e110e',bgc],[26,52,76])
    window('orbit','tower-alley',stars(t,75,['#fdf6e3','#d9925a','#7a5a4a','#fdf6e3'],21,96,5))
def field():
    p=rd('field.png');sky='#%02x%02x%02x'%tuple(p[1,60]);t=bands(97,['#b9553a','#d97a45','#eda356','#f7c06a',sky],[16,36,57,78])
    for k,(y,c) in enumerate([(24,'#c9663f'),(46,'#e39150'),(67,'#f2b562'),(88,'#f0c46c')]):
        w=wave(k+3,3.4,step=11);r=random.Random(k)
        for a,b in((r.randrange(0,40),r.randrange(80,120)),(r.randrange(100,130),180)):
            for x in range(a,b):
                h=int(2+1.6*np.sin((x-a)/(b-a)*np.pi)+w[x]*.4)
                if h>0:t[y-h:y+1,x]=hx(c)
    window('field','leslie-spit-alley',t)
def town():
    p=rd('town.png');E=97;cols=['#1f1230','#2a183a','#38203f','#48294a','#593652','#6d465e'];cy,cx=E+1,88.5
    t=np.zeros((E,180,3),np.uint8);yy,xx=np.mgrid[:E,:180]
    base=np.zeros((E,180))
    for y in range(E):base[y]=1.0+2.4*y/E
    for k in range(11):   # long clouds, each a shade up on its top edge and down underneath
        r=random.Random(40+k);y=6+k*9;w=wave(60+k,2.6,step=9);a=r.randrange(-60,110);b=a+r.randrange(90,170)
        for x in range(max(0,a),min(180,b)):
            h=4.5*np.sin((x-a)/(b-a)*np.pi)**.6+w[x]*.6
            if h>0:
                y0,y1=max(0,int(y-h)),min(E,int(y+h*.6)+1);base[y0:y1,x]-=.95
                base[max(0,y0-1):y0,x]+=.55
    d=np.hypot((xx-cx)*.85,yy-cy);base+=np.where(d<18,1.6,np.where(d<30,1.0,np.where(d<46,.5,0)))
    q=np.clip(np.floor(base+.25),0,5).astype(int);t[:]=np.array([hx(c) for c in cols])[q]
    def moon(win,E):   # one round moon where the picture's moon was cut off
        yy,xx=np.mgrid[:E+30,:180];d=np.hypot(xx-88.5,yy-(E-1.5));w=win[:E+30];w[(d>=8.4)&(d<12.6)&(yy<E+3)]=p[9,88];w[d<8.4]=p[2,88]
        lum=w.astype(int).sum(2);w[(d>=8.4)&(lum>400)&(abs(xx-88)<16)&(yy>E)]=hx('#8e6468')
        w[(d<8.4)&(np.hypot(xx-86.2,yy-(E-3.8))<5.2)]=hx('#e3c79c')
    window('town','bluffs-alley',t,fix=moon)
def league():
    p=rd('league.png');E=97;t=np.zeros((E,180,3),np.uint8);dk=p[1,5];t[:]=dk
    cord=[x for x in range(180) if (p[0,x].astype(int).sum()-dk.astype(int).sum())>25];print('cords',cord)
    beam=52
    for y in range(beam):   # boards of the ceiling, running away over the lanes
        z=1+(beam-y)/26
        for x in range(180):
            u=(x-89.5)/z/11.5;k=int(np.floor(u));t[y,x]=hx(['#3a2118','#331c15','#412519'][k%3]);
            if abs(u-round(u))*11.5*z<.55:t[y,x]=hx('#1f110d')
        f=y/beam
        if f<.45:
            m=(B4[y%4][np.arange(180)%4]>f/.45);t[y,m]=(t[y,m]*.72).astype(np.uint8)
    for yb in(18,36):rect(t,0,yb,180,4,'#24130e');rect(t,0,yb,180,1,'#5a3320')
    rect(t,0,beam,180,5,'#4a2417');rect(t,0,beam,180,1,'#8a4a28');rect(t,0,beam+5,180,1,'#180c09')
    for x in cord:t[beam+6:,x]=p[0,x]
    window('league','college-alley',t)
def rain():
    p=rd('rain.png');E=97;r=random.Random(5);t=bands(E,['#0b0726','#1a0a38','#30063f','#%02x%02x%02x'%tuple(p[1,45])],[24,50,74]);t0=t.copy()
    n1,n2,n3='#0a1440','#0f2d66','#081030'
    def tower(x,w,top,wall,win,lit=.3,edge=None,sx=4,sy=6,ww=2,wh=3):
        rect(t,x,top,w,E-top,wall);rect(t,x,top,w,1,edge or win[0])
        for yy in range(top+4,E-2,sy):
            for xx in range(x+2,x+w-ww,sx):
                rect(t,xx,yy,ww,wh,win[1+int(r.random()*(len(win)-1))] if r.random()<lit else win[0])
    tower(60,20,70,'#1c0a3c',['#2a1050','#e8d44a'],.12);tower(44,14,58,'#160832',['#24104a','#e8d44a'],.1)
    tower(130,16,46,'#160832',['#24104a','#ff3fa8'],.1)
    tower(15,24,30,n2,['#0a1c4c','#f5e04c','#58b8e8'],.3,'#2a5aa0',5,7,2,4);rect(t,24,22,8,8,n2);rect(t,24,22,8,1,'#2a5aa0');rect(t,27,8,1,14,'#2a5aa0');t[8,27]=hx('#ff3fa8')
    tower(0,16,12,n1,['#101f58','#f5e04c'],.2,'#2a5aa0',4,7)
    tower(90,39,62,n1,['#101f58','#f5e04c','#58b8e8'],.25,'#2a5aa0',5,7);rect(t,97,54,12,8,n3);rect(t,97,54,12,1,'#2a5aa0');rect(t,103,40,1,14,'#2a5aa0');t[40,103]=hx('#ff3fa8')
    tower(144,17,38,n3,['#101f58','#f5e04c','#9ad8f0'],.35,'#2a5aa0',5,7,3,4)
    tower(163,17,18,n1,['#101f58','#f5e04c'],.25,'#2a5aa0',5,7,3,4)
    c=p[0];   # the signs that the picture cuts off get their tops
    for x in range(2,17):t[84:,x]=c[x]
    rect(t,2,82,15,2,'#1f6aa0')
    for x in range(160,164):t[66:,x]=c[x]
    rect(t,160,65,4,1,'#c04aa0')
    for x in range(90,129):t[91:,x]=c[x] if 91<=x<=127 else t[91:,x]
    rect(t,92,89,35,2,'#8a1a6a')
    for i in range(70):   # rain, the same short slanting strokes
        x,y=r.randrange(3,178),r.randrange(0,E-6);l=r.randrange(2,5)
        for k in range(l):t[y+k,x-k//2]=hx('#1f7ab8') if i%3 else hx('#58b8e8')
    window('rain','queen-street-alley',t)
def sinkhole():
    p=rd('sinkhole.png');E=97;r=random.Random(9);t=bands(E,['#0c0a12','#130e14','#1a1114','#1f1316'],[22,46,70]);stars(t,34,['#ffd98a','#7a4a34','#b8794a'],6,80)
    W,D,L='#5a2617','#3a1a13','#8a4426'
    def house(x,w,top,wall,wins,cols,lit,wh=9,ww=6,gap=14,first=8):
        rect(t,x,top,w,E-top,wall);rect(t,x-1,top-2,w+2,3,L);rect(t,x-1,top+1,w+2,1,'#1d0f0d')
        for yy in range(top+4,E,4):   # a few bricks
            for _ in range(w//9):
                xx=x+1+r.randrange(w-4);rect(t,xx,yy,3,1,'#6b3020' if wall==W else '#47221a')
        n=0
        for yy in range(top+first,E-wh,gap):
            for i in range(cols):
                xx=x+round((i+.5)*w/cols-ww/2);on=lit[n%len(lit)];n+=1
                rect(t,xx-1,yy-1,ww+2,wh+2,'#1d0f0d');rect(t,xx,yy,ww,wh,'#f7c45e' if on else '#2a1613')
                if on:rect(t,xx,yy+wh-3,ww,3,'#e39a3e')
                rect(t,xx+ww//2,yy,1,wh,'#5a2617' if on else '#1d0f0d');rect(t,xx,yy+wh//2,ww,1,'#5a2617' if on else '#1d0f0d');rect(t,xx-1,yy+wh+1,ww+2,1,L)
    house(116,20,66,D,0,2,[0,1,0],5,3,10,7);house(130,24,78,'#2b1512',0,3,[1,0,0,0,1],4,2,9,7)
    house(91,27,58,W,0,3,[1,0,1,1,1,0],6,4,12,9)
    house(62,26,40,D,0,2,[0,1,1,0,0,1],9,6,17,10)
    house(1,57,52,W,0,4,[1,0,1,1,0,1,0,0],10,7,19,9);rect(t,8,40,8,10,D);rect(t,7,39,10,2,L)
    rect(t,0,E-5,58,5,'#2a1411');rect(t,0,E-5,58,1,L)
    house(168,12,34,W,0,1,[1,0,1,0],10,6,18,9)
    rect(t,159,E-4,3,4,'#1d0f0d');rect(t,160,E-7,1,3,'#8a4426')
    window('sinkhole','lower-bay-alley',t)
def tank():
    p=rd('tank.png');E=97;t=np.zeros((E,180,3),np.uint8);bgc=p[1,130].astype(int)
    pal=[bgc]+[hx(c).astype(int) for c in('#487651','#819b5c','#9fb169','#dcce7b')]
    # the light in the picture narrows as it goes down, so going up it opens out until it meets the surface
    ed=[(1,-2,51,.0,.8),(2,10,45,.3,.5),(3,13,33,.3,.34),(4,19,26,.16,.12)]
    ys=E-1-np.arange(E)
    for y in range(E):
        u=E-y;c=bgc+ (np.array([10,26,16])*min(1,max(0,(u-24)//16)/4.)).astype(int);t[y]=c
        for k,a,b,s1,s2 in ed:
            v=u//3*3;a2=int(round(a-s1*v));b2=int(round(b+s2*v))
            t[y,max(0,a2):max(0,min(180,b2))]=np.clip(pal[k]*(.97 if k>2 else 1),0,255)
    for k,(x0,sl,w) in enumerate([(120,.9,8),(150,.9,5)]):   # two thin shafts farther along
        for y in range(E-22):
            x=int(x0+(E-22-y)*-.0+ (E-22-y)*sl*.5);t[y,x:x+w][:]=np.clip(t[y,x:x+w].astype(int)+[14,24,12],0,255)
    for i,(y,h) in enumerate([(0,3)]):
        w=wave(3,2.2,step=7)
        for x in range(180):t[0:max(1,4+w[x]),x]=hx('#cfd48a');t[max(1,4+w[x]):max(2,7+w[x]+wave(4,1.5,step=5)[x]),x]=hx('#8fb374')
    sat=p.astype(int)
    def weed(x0,x1,n,light):   # carry a weed on upward from its own lower leaves, thinner at the tip
        for k in range(n):
            y=E-1-k;s=sat[1+(18-k)%18,x0:x1];m=(s[:,0]>s[:,2]+14)&(s[:,1]>s[:,2]+20)&(s[:,1]<150)
            mid=(x1-x0)/2;half=max(1,mid*(1-max(0,k-n+14)/14));m&=np.abs(np.arange(x1-x0)-mid)<=half
            if m.sum()==0:m[int(mid)]=True;s=s.copy();s[int(mid)]=light
            t[y,x0:x1][m]=s[m]
    weed(70,81,34,p[5,75]);weed(84,91,22,p[5,87]);weed(134,144,46,p[5,140]);weed(145,155,30,p[5,150]);weed(158,168,24,p[5,163])
    def fish(sx,sy,w,h,x,y,flip=False):
        f=p[sy:sy+h,sx:sx+w];f=f[:,::-1] if flip else f;m=(f[...,0].astype(int)>f[...,1]+45)|(f.astype(int).sum(2)<60);t[y:y+h,x:x+w][m]=f[m]
    fish(51,9,17,11,108,66,True);fish(41,25,16,10,30,72)
    window('tank','bremner-alley',t)
def eclipse():
    p=rd('eclipse.png');N=100;bgc=p[2,20];h='#%02x%02x%02x'%tuple(bgc);t=bands(N,['#0a0812','#120c1f','#1b1230',h],[26,52,78])
    stars(t,120,['#fff3c4','#8a6aa0','#c98a5a','#fff3c4'],14,92,9)
    m=p[26:34,64:110][::-1];t[N-8:,64:110]=m
    rock,e1,e2=p[2,2],hx('#8a4a2c'),hx('#c98a5a');r=random.Random(4)
    for side in(0,1):
        w=14.;v=0
        for k in range(74):
            y=N-1-k;v=.6*v+r.uniform(-1.3,1.15);w=max(0,13-k*.17+v*2.2);W=int(w)
            if W<=0:continue
            cs=np.arange(W) if side==0 else 179-np.arange(W);t[y,cs]=rock
            if W>1:t[y,cs[-1]]=e1 if r.random()<.6 else e2
            if W>3 and r.random()<.5:t[y,cs[-2]]=hx('#5a2e22')
    sc=rd(C+'scene-eclipse.png')
    for x in(0,179):
        q=sc[:34,x].astype(int);sc[:34,x][q[:,0]>q[:,2]+50]=rock
    save(np.concatenate([t,sc]),'downsview-alley')
def lounge():
    N=100;p=rd('lounge.png');w=p[14,48];t=np.zeros((N,180,3),np.uint8);t[:]=w;xx=np.arange(180)
    lamps=[24,88,149]
    for y in range(N):   # the wall darkens toward the ceiling in even dithered steps
        f=np.clip((N-y-14)/62,0,1)*3;k=int(f);fr=f-k;s=np.where(B4[y%4][xx%4]<fr,k+1,k);sh=np.array([1,.84,.69,.55,.55])[s];t[y]=(t[y]*sh[:,None]).astype(np.uint8)
    for x in range(14,180,30):t[24:,x]=(t[24:,x]*.8).astype(np.uint8)
    rect(t,0,0,180,14,'#24110b')
    for y in(4,9):rect(t,0,y,180,1,'#170a07')
    rect(t,0,14,180,2,'#8a4a22');rect(t,0,16,180,4,'#4a2212');rect(t,0,20,180,1,'#170a07')
    for x in lamps:rect(t,x-3,12,7,3,'#d99a4a');rect(t,x-3,15,7,1,'#170a07');rect(t,x,16,1,N-16,'#170a07');rect(t,x-1,N-3,3,3,'#d99a4a')
    full('lounge','harbord-alley',t)
def machine():
    N=100;p=rd('machine.png');P=p.astype(int);t=np.zeros((N,180,3),np.uint8);wall,ol=hx('#3a3431'),hx('#050403');t[:]=wall;r=random.Random(2)
    for y in range(N):   # wall plates, darker as they rise
        if y<70:
            m=B4[y%4][np.arange(180)%4]<(70-y)/70*1.15;t[y,m]=hx('#2a2523')
    for x in range(0,180,36):rect(t,x+4,0,1,N,'#1d1918');[rect(t,x+6,y,1,1,'#57504c') for y in range(5,N,9)]
    # two girders with cross braces
    for y0 in(16,):
        rect(t,0,y0,180,3,'#6a4a12');rect(t,0,y0,180,1,'#b07a18');rect(t,0,y0+3,180,1,ol);rect(t,0,y0+17,180,3,'#6a4a12');rect(t,0,y0+17,180,1,'#b07a18');rect(t,0,y0+20,180,1,ol)
        for x in range(180):
            k=x%26;yy=y0+4+(k if k<13 else 25-k);t[yy:yy+2,x]=hx('#7d5814');t[min(yy+2,y0+16),x]=ol
    def pipe(x,w,y0,y1):rect(t,x-1,y0,w+2,y1-y0,ol);rect(t,x,y0,w,y1-y0,'#b0700f');rect(t,x,y0,max(1,w//4),y1-y0,'#e8a52a');rect(t,x+w-max(1,w//4),y0,max(1,w//4),y1-y0,'#6a4208')
    def flange(x,w,y):rect(t,x-1,y-1,w+2,6,ol);rect(t,x,y,w,4,'#c98a18');rect(t,x,y,w,1,'#f5c55a')
    pipe(50,12,0,N-6);flange(47,18,40);flange(47,18,N-22)
    rect(t,34,N-6,44,6,ol);rect(t,35,N-5,42,5,'#b0700f');rect(t,35,N-5,42,1,'#f5c55a');rect(t,30,N-2,52,2,ol);rect(t,31,N-1,50,1,'#c98a18')
    for x0,s in((9,1),(170,-1)):rect(t,x0,36,2,N-36,ol);rect(t,x0-3,N-4,8,4,'#57504c');rect(t,x0-4,N-5,10,1,ol)
    A=np.concatenate([t,rd(C+'scene-machine.png')]);lo=lambda x:45-7/12*(x-88);up=lambda x:27-7/12*(x-88)
    for y in range(-34,11):
        for x in range(138,180):
            if up(x)<=y<=lo(x)+1:
                n=max(1,int(np.ceil((x-137)/12)));A[N+y,x]=p[min(51,y+7*n),x-12*n]
    save(A,'junction-alley')
def crt():
    N=100;p=rd('crt.png');P=p.astype(int);scr=p[6,24+10];g=(P[...,1]>P[...,0]+40)
    a=p.copy();a[:14,17:163][g[:14,17:163]]=scr;a[4:14,34:146]=scr   # the top of the terminal with the mountains taken off it
    row=a[13].copy();row[17:163]=scr;row[:16]=p[15,:16];row[165:]=p[15,165:]
    row=np.where((np.arange(180)[:,None]<8)|(np.arange(180)[:,None]>171),p[14],p[20]);row[17:163]=scr
    top=np.concatenate([a[:14],np.repeat(row[None],N-14,0)])
    stars(top[:,20:160],60,['#1f7a3c','#2f9a4e','#57e877','#57e877'],8,N-4,6,8)
    sc=rd(C+'scene-crt.png')
    for y in range(14):
        for x in list(range(8,34))+list(range(146,172)):
            if not g[y,x]:sc[y,x]=row[x]
        sc[y,:8]=row[:8] if y<5 else sc[y,:8];sc[y,172:]=row[172:] if y<5 else sc[y,172:]
        for x in range(34,146):
            if y<5 and not g[y,x]:sc[y,x]=scr
    save(np.concatenate([top,sc]),'liberty-alley')
if __name__=='__main__':
    for f in (sys.argv[1:] or 'orbit field town league rain sinkhole tank eclipse lounge machine crt'.split()):globals()[f]()
    import glob;fs=sorted(glob.glob(OUT+'*.png'));o=Image.new('RGB',(6*330,2*700))
    for i,f in enumerate(fs):o.paste(Image.open(f).resize((322,698),Image.LANCZOS),(i%6*330,i//6*700))
    o.save('/tmp/agency/tmp/w.png')
