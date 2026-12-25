# sculpts the book, the boards, her hand and pencil; gives per-pixel id, shade, and a projector
import numpy as np
W,H,SS=180,300,3
def nrm(v): v=np.asarray(v,float); return v/np.linalg.norm(v,axis=-1,keepdims=True)
class Cam:
    def __init__(s,tilt=27,dist=520,tx=90,ty=150):
        t=np.radians(tilt); s.f=nrm([0,-np.sin(t),-np.cos(t)]); s.t=np.array([tx,ty,0.]); s.p=s.t-s.f*dist
        s.r=np.array([1.,0,0]); s.d=np.cross(s.f,s.r); s.d=s.d if s.d[1]>0 else -s.d; s.D=dist
    def rays(s,X,Y):
        v=s.f*s.D+(X[...,None]-90)*s.r+(Y[...,None]-150)*s.d; return nrm(v)
    def proj(s,P):
        q=np.asarray(P,float)-s.p; z=q@s.f; return np.stack([90+q@s.r*s.D/z,150+q@s.d*s.D/z],-1)
L=nrm([-.62,-.52,.52])
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def cone(P,a,b,ra,rb):
    a=np.asarray(a,float);b=np.asarray(b,float);d=b-a;t=np.clip((P-a)@d/(d@d),0,1)
    return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
class Hand:
    """a right hand in a writing grip; tip = where the pencil meets the paper"""
    def __init__(s,tip,rot=0,sc=1.,ax=(.60,.30,.74),base=0):
        s.o=np.array(tip,float);c,q=np.cos(np.radians(rot)),np.sin(np.radians(rot));s.R=np.array([[c,-q,0],[q,c,0],[0,0,1]]);s.sc=sc
        s.ax=nrm(ax)
        s.F=dict(
         index=[((15,3,24),6.0),((29,2,36),6.6),((50,12,44),7.6),((84,42,40),10)],
         mid  =[((20,4,9),5.8),((36,-5,17),6.6),((58,-6,31),7.6),((94,26,33),10)],
         ring =[((36,0,6),5.6),((50,-10,10),6.3),((72,-12,21),7.4),((104,14,25),9.5)],
         pink =[((52,-4,5),5),((66,-13,8),5.6),((86,-14,14),6.6),((112,4,18),8.5)],
         thumb=[((17,17,20),6.4),((35,31,25),7.6),((60,50,25),9),((92,64,22),12)])
    def loc(s,P): return ((P-s.o)@s.R)/s.sc
    def finger(s,P,n):
        J=s.F[n];d=None
        for (a,ra),(b,rb) in zip(J,J[1:]):
            e=cone(P,a,b,ra,rb); d=e if d is None else smin(d,e,2.2)
        return d
    def parts(s,P):
        p=s.loc(P);D={}
        fs=[s.finger(p,n) for n in('index','mid','ring','pink','thumb')]
        w=(140,92,20)
        palm=cone(p,(84,42,38),w,11,17)
        for a,r in(((94,26,32),11),((104,14,25),10),((112,4,18),9),((92,64,22),13)): palm=smin(palm,cone(p,a,w,r,16),7)
        palm=smin(palm,cone(p,w,(210,150,20),17,19),8)
        body=fs[0]
        for f in fs[1:]: body=smin(body,f,1.1)
        body=smin(body,palm,5)
        t=p@s.ax; rad=np.linalg.norm(p-t[...,None]*s.ax,axis=-1)
        R=np.clip(t*.42,.3,4.3); pen=np.maximum((rad-R)*.9,np.maximum(-t,t-118))
        D['skin']=body*s.sc; D['pen']=pen*s.sc
        s.t=t; return D
    def nail(s,p):
        """0..1 where the thumb and index nails sit"""
        def one(c,n,l,w,h):
            n=nrm(n);l=nrm(np.asarray(l)-n*(np.asarray(l)@n));m=np.cross(n,l);q=p-np.asarray(c,float)
            return ((q@l/w)**2+(q@m/h)**2<1)&(q@n>1.0)
        return one((18.5,2.8,27),(-.25,-.25,1),(14,-1,12),6.0,4.2)|one((21,20.5,21),(.1,.35,1),(18,14,5),6.4,4.9)
class LoosePen:
    def __init__(s,a,b): s.a=np.array(a,float);s.b=np.array(b,float)
    def parts(s,P):
        d=s.b-s.a;l=np.linalg.norm(d);d=d/l;t=(P-s.a)@d;rad=np.linalg.norm(P-s.a-t[...,None]*d,axis=-1)
        R=np.clip(t*.42,.3,4.3);s.t=t
        return {'pen':np.maximum((rad-R)*.9,np.maximum(-t,t-l))}
def render(cam,height,obj=None,zmax=30,flat=None):
    """height(x,y)->(z,id,u,v). returns dict of arrays at SS res"""
    ys,xs=np.mgrid[0:H*SS,0:W*SS];X=(xs+.5)/SS;Y=(ys+.5)/SS
    D=cam.rays(X,Y);O=cam.p
    n=130;zs=np.linspace(zmax,0,n)
    hit=np.zeros(X.shape,bool);Z=np.zeros(X.shape);prev=None
    for z in zs:
        t=(z-O[2])/D[...,2];x=O[0]+t*D[...,0];y=O[1]+t*D[...,1];h=height(x,y)[0]
        new=(~hit)&(h>=z-1e-6);Z[new]=z;hit|=new
    Z=np.where(hit,Z,0);t=(Z-O[2])/D[...,2];P=O+t[...,None]*D
    h,ID,U,V=height(P[...,0],P[...,1])
    # a wall: the surface here is well above where the ray met it
    wall=(h-Z)>1.2*zmax/n*1.5
    e=.8;hx=(height(P[...,0]+e,P[...,1])[0]-height(P[...,0]-e,P[...,1])[0])/(2*e);hy=(height(P[...,0],P[...,1]+e)[0]-height(P[...,0],P[...,1]-e)[0])/(2*e)
    hx=np.clip(hx,-1.5,1.5);hy=np.clip(hy,-1.5,1.5)
    N=nrm(np.stack([-hx,-hy,np.ones_like(hx)],-1));T=t
    R=dict(P=P,id=ID.astype(object),u=U,v=V,wall=wall,Z=Z)
    idn=ID.copy()
    if obj is not None:
        tt=np.maximum((130-O[2])/D[...,2],0);alive=np.ones(X.shape,bool);who=np.zeros(X.shape,int);tt=tt.astype(float)
        act=np.ones(X.shape,bool)
        for i in range(70):
            idx=np.where(act);p=O+tt[idx][:,None]*D[idx];d=np.min(np.stack(list(obj.parts(p).values())),0)
            tt[idx]+=d*.85;done=(d<.05);far=tt[idx]>T[idx]+1
            act[idx]=~(done|far)
            if not act.any():break
        obh=(tt<T)&~act
        idx=np.where(obh);p=O+tt[idx][:,None]*D[idx];pr=obj.parts(p);ks=list(pr);A=np.stack([pr[k] for k in ks]);w=A.argmin(0)
        f=lambda q:np.min(np.stack(list(obj.parts(q).values())),0)
        g=np.stack([f(p+np.eye(3)[k]*.4)-f(p-np.eye(3)[k]*.4) for k in range(3)],-1);N[idx]=nrm(g);P[idx]=p
        obj.parts(p);R['pt']=np.zeros(X.shape);R['pt'][idx]=obj.t
        code=np.array([{'skin':10,'pen':11}[k] for k in ks]);idn[idx]=code[w];wall[idx]=False
        if hasattr(obj,'nail'):
            nl=obj.nail(obj.loc(p));q=idn[idx];q[(q==10)&nl]=12;idn[idx]=q
    # shadow: height field and object, marched toward the light
    sh=np.ones(X.shape);S0=P+N*.6
    for k in range(1,60):
        q=S0+L*k*1.6
        sh=np.where((height(q[...,0],q[...,1])[0]>q[...,2]+.25),0,sh)
    if obj is not None:
        k=np.full(X.shape,1.2);pen=np.ones(X.shape)
        for i in range(45):
            q=S0+L*k[...,None];d=np.min(np.stack(list(obj.parts(q).values())),0);pen=np.minimum(pen,np.clip(d/k*14+.0,0,1));k+=np.clip(d,.5,12)
        sh=np.minimum(sh,(pen>.3)*1.)
    lam=np.clip(N@L,0,1)
    R.update(N=N,P=P,idn=idn,sh=sh,lam=lam,wall=wall);return R
def down(R,keys=('shade',)):
    """majority id per pixel, and mean of keys over the samples with that id"""
    idn=R['idn'].reshape(H,SS,W,SS).transpose(0,2,1,3).reshape(H,W,-1)
    best=np.zeros((H,W),int);cnt=np.zeros((H,W))
    for v in np.unique(idn): c=(idn==v).sum(-1);m=c>cnt;best[m]=v;cnt[m]=c[m]
    M=idn==best[...,None];out={'id':best}
    for k in keys:
        a=R[k].reshape(H,SS,W,SS).transpose(0,2,1,3).reshape(H,W,-1);out[k]=(a*M).sum(-1)/M.sum(-1)
    return out
