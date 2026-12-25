import numpy as np
from scene import W,H
rng=np.random.default_rng(7)
def spline(p,n=10,shut=False):
    p=np.asarray(p,float)
    if len(p)<3 and not shut: 
        t=np.linspace(0,1,n+1)[:,None];return p[0]*(1-t)+p[1]*t
    q=np.vstack([p[-1:],p,p[:2]]) if shut else np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]])
    o=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1:i+3];t=np.linspace(0,1,n,endpoint=False)[:,None]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(q[-2][None]);return np.vstack(o)
def bez(a,b,c,d=None,n=40):
    t=np.linspace(0,1,n)[:,None];a,b,c=map(lambda v:np.array(v,float),(a,b,c))
    if d is None:return (1-t)**2*a+2*t*(1-t)*b+t*t*c
    d=np.array(d,float);return (1-t)**3*a+3*t*(1-t)**2*b+3*t*t*(1-t)*c+t**3*d
def inside(poly,x,y):
    r=np.zeros(x.shape,bool);n=len(poly)
    for i in range(n):
        (x0,y0),(x1,y1)=poly[i],poly[(i+1)%n]
        if y0==y1:continue
        r^=((y0<=y)!=(y1<=y))&(x<(x1-x0)*(y-y0)/(y1-y0)+x0)
    return r
class Sheet:
    """ink on paper. to(u,v)->screen. ink 0..3, red 0..3, order = when the red pencil got there"""
    def __init__(s,to): s.to=to;s.I=np.zeros((H,W),int);s.R=np.zeros((H,W),int);s.O=np.zeros((H,W));s.yy,s.xx=np.mgrid[0:H,0:W];s.clip=None
    def S(s,p): p=np.asarray(p,float);return s.to(p[...,0],p[...,1])
    def _put(s,x,y,l,A,only=None):
        x=int(x);y=int(y)
        if 0<=x<W and 0<=y<H and (s.clip is None or s.clip[y,x]): A[y,x]=max(A[y,x],l) if l else 0
    def thin(s,q,l,A=None,order=None):
        """one clean pixel wide, no doubled corners"""
        A=s.I if A is None else A;last=[];
        for (a,b) in zip(q,q[1:]):
            n=max(1,int(np.ceil(np.abs(b-a).max()*2)))
            for i in range(n+1):
                c=a+(b-a)*i/n;k=(int(np.floor(c[0])),int(np.floor(c[1])))
                if not last or k!=last[-1]: last.append(k)
        o=[]
        for i,k in enumerate(last):
            if o and i+1<len(last):
                m=last[i+1];p=o[-1]
                if abs(m[0]-p[0])==1 and abs(m[1]-p[1])==1 and (k[0]==p[0] or k[1]==p[1]):continue
            o.append(k)
        for k in o:s._put(*k,l,A)
        return o
    def stroke(s,p,w=1.,l=3,taper=(.5,.5),press=None,smooth=True):
        """p in page units; w widest in pixels; tapers to thin then light at the ends"""
        q=s.S(spline(p) if smooth and len(p)>2 else np.asarray(p,float))
        if len(q)==2:t=np.linspace(0,1,12)[:,None];q=q[0]*(1-t)+q[1]*t
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];L=d[-1]+1e-6;u=d/L
        ww=w*np.minimum(1,np.minimum(taper[0]+(1-taper[0])*u/.3,taper[1]+(1-taper[1])*(1-u)/.3))
        if press is not None:ww=ww*np.interp(u,np.linspace(0,1,len(press)),press)
        run=[]
        for i in range(len(q)-1):
            a,b=q[i],q[i+1];wm=(ww[i]+ww[i+1])/2
            if wm>1.35:
                x0,x1=int(min(a[0],b[0])-w-1),int(max(a[0],b[0])+w+2);y0,y1=int(min(a[1],b[1])-w-1),int(max(a[1],b[1])+w+2)
                if x1<=0 or y1<=0 or x0>=W or y0>=H:continue
                ys,xs=np.mgrid[max(0,y0):min(H,y1),max(0,x0):min(W,x1)]
                if xs.size==0:continue
                P=np.stack([xs+.5,ys+.5],-1);e=b-a;t=np.clip(((P-a)@e)/(e@e+1e-9),0,1);dd=np.hypot(*(np.moveaxis(P-a-t[...,None]*e,-1,0)))
                m=dd<wm/2
                if s.clip is not None:m&=s.clip[ys,xs]
                s.I[ys[m],xs[m]]=np.maximum(s.I[ys[m],xs[m]],l)
            run.append((wm,a,b))
        i=0
        while i<len(run):   # thin core in runs of one weight, so corners stay clean
            f=lambda w_:l if w_>.72 else max(1,l-1) if w_>.45 else 1
            j=i
            while j<len(run) and f(run[j][0])==f(run[i][0]):j+=1
            s.thin([run[i][1]]+[r[2] for r in run[i:j]],f(run[i][0]));i=j
    def mask(s,poly): return inside(s.S(poly),s.xx+.5,s.yy+.5)
    def fill(s,poly,l=3):
        m=s.mask(poly) if not isinstance(poly,np.ndarray) or poly.dtype!=bool else poly
        if s.clip is not None:m=m&s.clip
        s.I[m]=l
    def hatch(s,tone,ang,gap,th,l=2,jit=.06,mn=3,wob=0,seed=0):
        """tone: H x W array of darkness on the screen. straight strokes where tone beats th"""
        r=np.random.default_rng(seed);a=np.radians(ang);d=np.array([np.cos(a),np.sin(a)]);n=np.array([-d[1],d[0]])
        for k in np.arange(-260,260,gap):
            c=np.array([90,150])+n*(k+r.uniform(-wob,wob));off=r.normal(0,jit);seg=[]
            for t in np.arange(-260,260,.5):
                p=c+d*t;x,y=int(np.floor(p[0])),int(np.floor(p[1]));ok=0<=x<W and 0<=y<H and tone[y,x]>max(.03,th+off) and (s.clip is None or s.clip[y,x])
                if ok:seg.append(p)
                if (not ok) and seg:
                    if len(seg)*.5>=mn:s.thin(np.array([seg[0],seg[-1]]),l)
                    seg=[]
    def lines(s,tone,th,per=4,ph=0,l=2,k=1,jit=.05,seed=0,mn=3):
        """ruled hatching that sits on the pixel grid: every per-th diagonal, each ending where it likes"""
        r=np.random.default_rng(seed)
        for c in range(-H*2,W+H*2):
            if c%per!=ph:continue
            o=max(.02,th+r.normal(0,jit));seg=[]
            for y in range(H+1):
                x=c-k*y if k in(1,-1) else c-(y//2 if k==2 else -(y//2));ok=y<H and 0<=x<W and tone[y,x]>o
                if ok:seg.append((y,x))
                elif seg:
                    if len(seg)>=mn:
                        for a,b in seg:s._put(b,a,l,s.I)
                    seg=[]
    def red(s,p,w=2,t0=0,t1=1,l=2,grain=.12,seed=1):
        q=s.S(spline(p,16) if len(p)>2 else np.asarray(p,float));d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];u=d/d[-1];r=np.random.default_rng(seed)
        for i in range(len(q)-1):
            for f in np.linspace(0,1,4):
                c=q[i]+(q[i+1]-q[i])*f;uu=u[i]+(u[i+1]-u[i])*f
                R=int(w/2+2)
                for y in range(int(c[1])-R,int(c[1])+R+1):
                    for x in range(int(c[0])-R,int(c[0])+R+1):
                        if 0<=x<W and 0<=y<H:
                            dd=np.hypot(x+.5-c[0],y+.5-c[1])
                            if dd<w/2 or (x==int(c[0]) and y==int(c[1])):
                                lv=l if dd<w/2-.35 or w<1.6 else max(1,l-1)
                                if s.R[y,x]==0:s.O[y,x]=t0+(t1-t0)*uu
                                s.R[y,x]=max(s.R[y,x],lv)
# ---- her handwriting: single strokes, x height 1, baseline 0 ----
G={
'a':(.92,[[(.74,.86),(.42,1),(.08,.62),(.14,.1),(.42,.04),(.76,.6)],[(.78,1),(.72,.3),(.8,.02),(.98,.12)]]),
'b':(.86,[[(.1,1.75),(.1,.9),(.1,.05)],[(.1,.55),(.4,1),(.74,.7),(.66,.12),(.36,0),(.1,.12)]]),
'c':(.72,[[(.68,.82),(.42,1),(.08,.6),(.16,.1),(.44,0),(.72,.2)]]),
'd':(.92,[[(.74,.8),(.42,1),(.08,.6),(.14,.1),(.42,.02),(.76,.5)],[(.8,1.75),(.76,.8),(.76,.1),(.96,.08)]]),
'e':(.8,[[(.1,.5),(.5,.58),(.66,.8),(.42,1),(.1,.68),(.12,.18),(.42,0),(.76,.22)]]),
'f':(.6,[[(.72,1.6),(.46,1.72),(.3,1.3),(.28,.5),(.24,-.05)],[(.02,.95),(.6,1)]]),
'g':(.88,[[(.74,.84),(.42,1),(.08,.62),(.16,.14),(.42,.08),(.74,.55)],[(.78,1),(.74,.1),(.62,-.5),(.3,-.62),(.06,-.42)]]),
'h':(.9,[[(.1,1.75),(.1,.9),(.1,0)],[(.1,.55),(.44,1),(.68,.78),(.68,.3),(.74,.0),(.92,.1)]]),
'i':(.36,[[(.14,1),(.12,.4),(.16,.02),(.36,.1)],[(.2,1.5),(.22,1.46)]]),
'k':(.84,[[(.1,1.75),(.1,.9),(.1,0)],[(.68,.98),(.14,.48)],[(.24,.56),(.5,.24),(.8,0)]]),
'l':(.36,[[(.16,1.75),(.12,.9),(.14,.12),(.36,.06)]]),
'm':(1.34,[[(.1,1),(.1,.5),(.1,0)],[(.1,.55),(.36,1),(.56,.78),(.56,0)],[(.56,.55),(.84,1),(1.06,.78),(1.06,.3),(1.12,0),(1.32,.1)]]),
'n':(.9,[[(.1,1),(.1,.5),(.1,0)],[(.1,.55),(.42,1),(.66,.78),(.66,.3),(.72,.0),(.9,.1)]]),
'o':(.82,[[(.42,1),(.08,.66),(.12,.14),(.42,0),(.74,.4),(.68,.86),(.42,1)]]),
'p':(.88,[[(.12,1),(.1,.2),(.08,-.62)],[(.1,.55),(.4,1),(.76,.7),(.68,.14),(.38,0),(.12,.14)]]),
'r':(.64,[[(.1,1),(.1,.5),(.1,0)],[(.1,.5),(.32,.94),(.6,.94)]]),
's':(.7,[[(.62,.86),(.36,1),(.12,.76),(.36,.5),(.6,.26),(.36,0),(.06,.14)]]),
't':(.62,[[(.3,1.5),(.26,.7),(.32,.06),(.6,.12)],[(.02,1),(.58,1.02)]]),
'u':(.92,[[(.1,1),(.08,.36),(.3,0),(.56,.12),(.72,.5)],[(.74,1),(.7,.3),(.76,.02),(.94,.1)]]),
'v':(.8,[[(.06,1),(.34,.02)],[(.34,.02),(.72,1)]]),
'w':(1.16,[[(.06,1),(.28,.02)],[(.28,.02),(.56,.86)],[(.56,.86),(.78,.02)],[(.78,.02),(1.08,1)]]),
'y':(.84,[[(.08,1),(.1,.4),(.32,.1),(.58,.3),(.7,.6)],[(.74,1),(.68,.1),(.52,-.5),(.22,-.62),(.04,-.42)]]),
'S':(.98,[[(.84,1.44),(.5,1.7),(.14,1.36),(.44,.9),(.8,.5),(.48,0),(.06,.24)]]),
'T':(.98,[[(.02,1.6),(.5,1.62),(1,1.68)],[(.5,1.62),(.46,.8),(.42,0)]]),
'W':(1.6,[[(.06,1.65),(.36,.02)],[(.36,.02),(.78,1.3)],[(.78,1.3),(1.08,.02)],[(1.08,.02),(1.52,1.7)]]),
'I':(.5,[[(.24,1.65),(.22,.8),(.2,0)]]),
'G':(1.12,[[(.94,1.4),(.6,1.68),(.14,1.2),(.12,.4),(.5,0),(.9,.24),(.92,.74)],[(.56,.74),(1.02,.76)]]),
'H':(1.1,[[(.12,1.65),(.1,0)],[(.94,1.68),(.9,0)],[(.1,.84),(.92,.88)]]),
'.':(.4,[[(.14,.06),(.18,.02)]]),',':(.4,[[(.2,.1),(.08,-.28)]]),"'":(.3,[[(.16,1.7),(.12,1.36)]]),' ':(.62,[])}
def width(t,xh,sp=.2): return sum((G[c][0]+sp)*xh for c in t)
def write(s,t,u,v,xh=7,slant=.16,l=3,sp=.2,w=1.3,seed=3,A=None):
    """t written on the page from u,v (baseline)"""
    r=np.random.default_rng(seed);x=u;mask=np.zeros((H*4,W*4),bool);dots=[]
    for ch in t:
        w0,ss=G[ch];by=r.uniform(-.05,.05)*xh;k=r.uniform(.97,1.04)
        for p in ss:
            p=np.array(p,float);q=np.stack([x+(p[:,0]+slant*p[:,1])*xh,v-by-p[:,1]*xh*k],-1);q=s.S(spline(q,8) if len(q)>2 else q)
            if ch in '.i' and len(p)==2:dots.append(q[0]);continue
            for a,b in zip(q,q[1:]):
                d=b-a;vert=abs(d[1])/(np.hypot(*d)+1e-9);ww=w*(.72+.42*vert)
                x0,x1=int(4*(min(a[0],b[0])-2)),int(4*(max(a[0],b[0])+2));y0,y1=int(4*(min(a[1],b[1])-2)),int(4*(max(a[1],b[1])+2))
                ys,xs=np.mgrid[max(0,y0):min(H*4,y1),max(0,x0):min(W*4,x1)];P=np.stack([(xs+.5)/4,(ys+.5)/4],-1)
                tt=np.clip(((P-a)@d)/(d@d+1e-9),0,1);m=np.hypot(*np.moveaxis(P-a-tt[...,None]*d,-1,0))<ww/2;mask[ys[m],xs[m]]=True
        x+=(w0+sp)*xh
    c=mask.reshape(H,4,W,4).mean((1,3));s.I=np.maximum(s.I,np.where(c>.52,l,np.where(c>.3,max(1,l-2),0)))
    for q in dots:
        a,b=int(q[0]),int(q[1]);s.I[b:b+2,a:a+2]=l
