# what she draws: the eye, pins, the ball, the lane
import numpy as np
from ink import *
def lid(u,r,op): return op*r*.58*np.clip(1-u*u,0,1)**.72
PR=[(0,1),(.085,.985),(.135,.92),(.14,.86),(.105,.77),(.085,.7),(.1,.62),(.16,.48),(.215,.34),(.225,.25),(.195,.12),(.13,0)]
def pinpts(x,y,h,a=0,sx=1):
    c,s=np.cos(a),np.sin(a);f=lambda p:(x+(p[0]*sx*c+p[1]*s)*h,y-(p[1]*c-p[0]*sx*s)*h)
    return [f(p) for p in PR],[f((-p[0],p[1])) for p in PR],f
def pin(s,x,y,h,a=0,dark=False,w=1.4,shade=True,l=3):
    R,Lf,f=pinpts(x,y,h,a);poly=spline(Lf[::-1]+R[1:],6);s.fill(poly,0 if not dark else l)
    if dark:
        s.stroke([f((-p[0]*.72,p[1])) for p in PR[2:11]],1,0,(1,1)) if False else None
        hl=[f((-.09,.93)),f((-.1,.86))],[f((-.15,.4)),f((-.165,.3)),f((-.15,.18))]
        q=[s.S(np.array(t)) for t in hl]
        for t in q:
            for a_,b_ in zip(t,t[1:]):
                n=int(max(1,np.abs(b_-a_).max()))+1
                for i in range(n+1):
                    c=a_+(b_-a_)*i/n;xx,yy=int(c[0]),int(c[1])
                    if 0<=xx<W and 0<=yy<H and (s.clip is None or s.clip[yy,xx]): s.I[yy,xx]=0
        return
    if shade:
        m=s.mask(poly);q=s.S(np.array([(x,y),(x+h*.2,y)]));
        for j,v in enumerate(np.arange(.05,.96,max(.05,3/h))):
            wd=np.interp(v,[p[1] for p in PR[::-1]],[p[0] for p in PR[::-1]])
            s.thin(s.S(np.array([f((wd*.35,v-.02)),f((wd,v+.02))])),2)
    s.stroke(Lf,w*.8,l,(.8,.8));s.stroke(R,w*1.5,l,(.6,.9));s.stroke([Lf[-1],f((0,-.015)),R[-1]],w,l,(1,1))
    if h>16:
        for v in(.70,.77):s.stroke([f((-.1,v)),f((0,v-.012)),f((.1,v))],1,l,(1,1))
def lash(s,x,y,h,a,sd=1):
    """a pin against the black: left as bare paper, shaded down one side"""
    R,Lf,f=pinpts(x,y,h,a,1.12);poly=spline(Lf[::-1]+R[1:],6);s.fill(poly,0);n=max(6,int(h*1.1))
    V=[p[1] for p in PR[::-1]];D=[p[0]*1.12 for p in PR[::-1]]
    for i in range(0,n):
        v=i/n
        if v>.96 or i%2:continue
        wd=np.interp(v,V,D);s.thin(s.S(np.array([f((sd*wd*(.3 if v<.6 else .35),v)),f((sd*wd*.98,v))])),2)
    s.stroke([f((sd*p[0]*1.1,p[1])) for p in PR],1,3,(1,1))
    if h>17:s.stroke([f((-.12,.735)),f((.12,.735))],1.,3,(1,1),smooth=False)
def bead(s,x,y,r,dy=0,l=2):
    """a bowling ball in ink: black, its lit side one flat wash, a window of bare paper, three holes"""
    s.fill(circle(x,y,r),3);cx,cy=x-r*.13,y-r*.14+r*dy
    s.fill(circle(cx,cy,r*(.66 if r<20 else .72)),l);q=s.S(np.array((cx,cy)));rr=r*.7
    d=np.hypot(s.xx+.5-q[0]+rr*.5,s.yy+.5-q[1]+rr*.5);m=s.mask(circle(cx,cy,rr))
    if s.clip is not None:m&=s.clip
    s.I[m&(d<rr*.62)]=1;s.I[m&(d<max(1.7,rr*.36))]=0
    k=max(2,int(round(r*.17)))
    for hx,hy in((.08,-.2),(.46,-.08),(.14,.22)):
        c=s.S(np.array((cx+hx*r,cy+hy*r)));X,Y=int(round(c[0]-k/2)),int(round(c[1]-k/2))
        for j in range(k):
            for i in range(k):
                if k>3 and i in(0,k-1) and j in(0,k-1):continue
                s._put(X+i,Y+j,3,s.I)
def circle(x,y,r,a0=0,a1=360,ry=None,n=40):
    a=np.radians(np.linspace(a0,a1,n));return np.stack([x+np.cos(a)*r,y+np.sin(a)*(ry or r)],-1)
def tone(s,f):
    """tone field from a page-space function, sampled on the screen through a fine page grid"""
    return f
def eye(s,x,y,r,op=1,look=(0,0),lashes=11,lh=.36,holes=True,planks=26,low=None,pits=True,seed=0,lashw=1.3,flat=1.):
    rg=np.random.default_rng(seed);U=np.linspace(-1,1,61);op2=op if low is None else low
    T=[(x+u*r,y-lid(u,r,op)*flat) for u in U];B=[(x+u*r,y+lid(u,r,op2)*flat) for u in U]
    # pins it kept, stood along the lid
    for i in range(lashes):
        u=np.sin((-1+2*i/(lashes-1))*1.13)*.93;a=u*1.12;h=r*(lh+.06*(1-u*u));lash(s,x+u*r*1.0,y-lid(u,r,op)*flat-r*.06,h,a)
    poly=np.array(T+B[::-1]);s.fill(poly,0);keep=s.clip;m=s.mask(poly);s.clip=m if keep is None else m&keep
    ix,iy=x+look[0]*r*.26,y+look[1]*r*.16;ir,pr=r*.47,r*.3
    # iris of lane boards: seams, then shade drawn along the boards
    for i in range(planks):
        a=2*np.pi*(i+.5)/planks;d=np.array([np.cos(a),np.sin(a)]);c=np.array([ix,iy]);s.stroke([c+d*pr,c+d*ir],1,2,(1,1),smooth=False)
        up=max(0,-d[1]);dk=.25+.6*up+.25*max(0,d[0])
        k=int(max(2,ir*2*np.pi/planks/2.6))
        for j in range(k):
            a2=2*np.pi*(i+.5+(j+.5)/k)/planks;d2=np.array([np.cos(a2),np.sin(a2)]);ln=(ir-pr)*np.clip(dk*rg.uniform(.6,1.25)*(1.25 if i%2 else .55),0,1)
            if ln>2:s.stroke([c+d2*ir,c+d2*(ir-ln)],1,2 if i%2 else 1,(1,1),smooth=False)
    s.stroke(circle(ix,iy,ir,0,360),max(1.2,r*.035),3,(1,1));s.stroke(circle(ix,iy,ir,190,350),max(1.6,r*.055),3,(.6,.6))
    bead(s,ix,iy,pr)
    # white of the eye: shade under the lid and in the corners, two or three veins
    for u in np.linspace(-.96,.96,int(r*.85)):
        px=x+u*r;d0=np.hypot(px-ix,0);l=lid(u,r,op)*flat;ln=l*(.16+.5*abs(u)**2)*rg.uniform(.7,1.2)
        if abs(px-ix)>ir*.98 or l>ir*1.02:
            top=y-l;p1=(px+u*2,top+ln);
            if np.hypot(p1[0]-ix,p1[1]-iy)>ir:s.stroke([(px,top),p1],1,2,(1,.5),smooth=False)
        if abs(u)>.72:
            b=y+lid(u,r,op2)*flat;s.stroke([(px,b),(px+u*1.5,b-(b-y)*.6*rg.uniform(.6,1))],1,2,(1,.4),smooth=False)
    s.clip=keep
    s.stroke(T,max(1.8,r*.075),3,(.35,.35),press=[.6,1,1.15,1,.8]);s.stroke(B,max(1.3,r*.045),3,(.4,.4))
def ball(s,x,y,r,pins=True,seed=0):
    """black as the pit, and the pins inside it the only light there is"""
    C=circle(x,y,r);s.fill(C,3);keep=s.clip;m=s.mask(C);s.clip=m if keep is None else m&keep
    c0=s.S(np.array((x,y)));R=np.hypot(s.xx+.5-c0[0],s.yy+.5-c0[1])/r;ang=np.degrees(np.arctan2(s.yy+.5-c0[1],s.xx+.5-c0[0]))
    s.I[m&(R>.80)&(R<.90)&(ang>-168)&(ang<-108)]=0;s.I[m&(R>.80)&(R<.90)&(ang>-100)&(ang<-92)]=0
    s.I[m&(R>.86)&(R<.93)&(ang>10)&(ang<95)]=2
    if pins:
        for dx,dy,k in((-.45,.40,1.02),(.40,.42,1.02),(-.02,.74,1.2)):
            R_,Lf,f=pinpts(x+dx*r,y+dy*r,r*k,0,1.12);s.stroke(Lf[::-1]+R_[1:],3,3,(1,1));lash(s,x+dx*r,y+dy*r,r*k,0)
    s.clip=keep;s.stroke(C,1.3,3,(1,1))
def lane(s,cx,vt,wt,cxb,vb,wb,n=9,fade=.25,seed=0,gut=.16,ends=(1,1)):
    rg=np.random.default_rng(seed)
    P=lambda k,t:(cx+(cxb-cx)*t+k*(wt+(wb-wt)*t),vt+(vb-vt)*t)
    s.fill([P(-1-gut*2.2,0),P(1+gut*2.2,0),P(1+gut*2.2,1),P(-1-gut*2.2,1)],0)
    for sg in(-1,1):
        e=(1-fade*.3*rg.uniform(.6,1))*ends[sg>0]
        s.stroke([P(sg,0),P(sg,e/2),P(sg,e)],1.9,3,(.6,.4));s.stroke([P(sg*(1+gut),0),P(sg*(1+gut),e/2-.02),P(sg*(1+gut),e-.05)],1.2,3,(.8,.3))
        t=0.
        while t<e-.06:
            s.stroke([P(sg*1.0,t),P(sg*(1+gut),t+.012)],1,2,(1,1),smooth=False);t+=.012+.02*t
    for i in range(1,n):
        k=-1+2*i/n;a=rg.uniform(0,.05);b=1-fade*rg.uniform(.2,1)
        s.stroke([P(k,a),P(k,b)],.8,2,(1,.3),smooth=False)
        if rg.random()<.6:
            c=rg.uniform(.35,.8);k2=k+rg.uniform(.3,.7)*2/n;s.stroke([P(k2,c),P(k2,c+.12)],.6,1,(1,1),smooth=False)
    return P

def glow(s,x,y,r,a0=150,a1=400,n=13,seed=0,l=2):
    rg=np.random.default_rng(seed)
    for i,a in enumerate(np.radians(np.linspace(a0,a1,n))):
        d=np.array([np.cos(a),np.sin(a)]);c=np.array([x,y]);s.stroke([c+d*r*1.16,c+d*r*(1.28 if i%2 else 1.4)],1,l,(1,1),smooth=False)
def half(s,x,y,r,shut=.5,look=(0,0),seed=0,lashes=9,lh=.4,up=1.,tilt=0,squint=1.):
    """the eye close to, its lid halfway down and the ball looking straight out from under it"""
    rg=np.random.default_rng(seed);U=np.linspace(-1,1,81);top=lambda u:y-lid(u,r,up);bot=lambda u:y+lid(u,r,.86*squint)
    def edge(u):return top(u)+(bot(u)-top(u))*(shut+tilt*u)*(1-.12*u*u)
    for i in range(lashes):
        u=np.sin((-1+2*i/(lashes-1))*1.13)*.93;lash(s,x+u*r,top(u)-r*.05,r*(lh+.05*(1-u*u)),u*1.12)
    T=[(x+u*r,top(u)) for u in U];B=[(x+u*r,bot(u)) for u in U];E=[(x+u*r,edge(u)) for u in U]
    s.fill(np.array(T+B[::-1]).tolist(),0);keep=s.clip;m=s.mask(E+B[::-1]);s.clip=m if keep is None else m&keep
    ix,iy=x+look[0]*r*.26,y+look[1]*r*.16;ir,pr=r*.47,r*.29;c=np.array([ix,iy]);planks=26
    for i in range(planks):
        a=2*np.pi*(i+.5)/planks;d=np.array([np.cos(a),np.sin(a)]);s.stroke([c+d*pr,c+d*ir],1,3 if d[1]<.2 else 2,(1,1),smooth=False)
        k=int(ir*2*np.pi/planks/2.4)
        for j in range(k):
            a2=2*np.pi*(i+.5+(j+.5)/k)/planks;d2=np.array([np.cos(a2),np.sin(a2)]);ln=(ir-pr)*np.clip((.35 if i%2 else .1)+rg.uniform(0,.3)+.55*max(0,-d2[1]),0,1)
            if ln>2:s.stroke([c+d2*ir,c+d2*(ir-ln)],1,2 if i%2 else 1,(1,1),smooth=False)
    s.stroke(circle(ix,iy,ir),r*.035,3,(1,1));bead(s,ix,iy,pr,dy=.3)
    # the lid's shadow falls across everything under it
    e=s.S(np.array(E));yy=np.interp(s.xx[0]+.5,e[:,0],e[:,1])[None,:]
    dn=(s.yy-yy)/(r*.16);s.lines(np.where(dn>=0,1.3-dn,0),.45,3,0,3,1,.08,3);s.fill((dn>=-1)&(dn<.3)&s.clip,3)
    for u in np.linspace(-.97,.97,int(r*.8)):
        px=x+u*r
        if abs(u)>.5:s.stroke([(px,bot(u)),(px-u*3,bot(u)-(bot(u)-edge(u))*rg.uniform(.2,.5)*(abs(u)-.3)*1.6)],1,2,(1,.5),smooth=False)
    # the lid itself: a heavy fold, creases that follow it, shade gathering toward its edge
    lm=s.mask(T+E[::-1]);s.clip=lm if keep is None else lm&keep
    tp=s.S(np.array(T));yt=np.interp(s.xx[0]+.5,tp[:,0],tp[:,1])[None,:];f=np.clip((s.yy-yt)/(yy-yt+1e-6),0,1)
    au=np.abs((s.xx-s.S(np.array((x,y)))[0])/r)
    for q,w in((.2,1.3),(.34,.9),(.62,.6),(.8,.8)):
        a=rg.uniform(.02,.1);V=np.linspace(-1+a+.1*(q>.5),1-a-.08*(q>.5),40);s.stroke([(x+u*r,top(u)+(edge(u)-top(u))*q) for u in V],w,3 if w>1 else 2,(.4,.4))
    for u in np.linspace(-.95,.95,int(r*1.05)):
        a=1-rg.uniform(.12,.3)-.35*max(0,u)-.15*abs(u);px=x+u*r;Y=lambda q:top(u)+(edge(u)-top(u))*q
        s.stroke([(px,Y(1)),(px-u*2,Y(max(.05,a)))],1,2,(1,.5),smooth=False)
        if rg.random()<.75:s.stroke([(px,Y(0)),(px+u*1.5,Y(.1+.12*rg.random()+.25*max(0,u)))],1,2,(1,.6),smooth=False)
    s.clip=keep
    s.stroke(T,max(2,r*.04),3,(.4,.4));s.stroke(B,max(2,r*.04),3,(.35,.35));s.stroke(E,r*.06,3,(.4,.4))
    for q,a in((.13,.62),(.24,.4)):
        V=np.linspace(-a,a+.12,20);s.stroke([(x+u*r,bot(u)+r*q*(1-.5*u*u)) for u in V],1,2,(.4,.3))
