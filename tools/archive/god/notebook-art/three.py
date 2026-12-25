from comps import *
def frame(R,ang=8,wid=26,src=(0,-10),k=430,seed=2):
    P=R['P'];d=np.hypot(P[...,0]-src[0],P[...,1]-src[1]);R['fall']=np.clip(1.18-d/k,.25,1.15)
    a=np.radians(ang);R['bx']=(P[...,0]-90)*np.cos(a)+(P[...,1]-150)*np.sin(a);R['by']=-(P[...,0]-90)*np.sin(a)+(P[...,1]-150)*np.cos(a)
def finish(R,s,name,**k):
    global down
    import comps
    od=scene_down
    comps.down=lambda R_,keys:od(R_,tuple(keys)+('bx','by'))
    out,b,red=paint(R,s,boards(R,8,26,4),**k);im=Image.fromarray(out.astype('uint8'));im.resize((540,900),0).save(name+'.png');return out
import scene;scene_down=scene.down
def toscreen(cam,inv,height):
    def f(u,v):
        x,y=inv(u,v);z=height(x,y)[0];return cam.proj(np.stack([x,y,z],-1))
    return f
def rot(cx,cy,ang,uo,vo):
    a=np.radians(ang);c,s=np.cos(a),np.sin(a)
    return (lambda x,y:((x-cx)*c+(y-cy)*s+uo,-(x-cx)*s+(y-cy)*c+vo)),(lambda u,v:(cx+(u-uo)*c-(v-vo)*s,cy+(u-uo)*s+(v-vo)*c))
# ---- A: her upright pad, wire at the top ----
def A():
    cam=Cam(27);fw,iv=rot(88,152,-3,75,113)
    def h(x,y):
        u,v=fw(x,y);i=(u>0)&(u<150)&(v>0)&(v<228);z=np.where(i,10+np.clip((30-(u+(228-v)))/30,0,1)**2*13+np.clip((8-v)/8,0,1)*2,0);return z,np.where(i,1,0),u,v
    R=cached('A',lambda:render(cam,h,Hand((116,176,10.3),6)));frame(R);s=Sheet(toscreen(cam,iv,h));s.clip=None
    lane(s,75,74,17,70,196,62,n=9,fade=.5)
    t=np.zeros((H,W));q=s.S(np.array((75,50)));t=1.05-np.hypot((s.xx-q[0])/70,(s.yy-q[1]-2)/46);low=s.yy>s.S(np.array((75,74)))[1]
    t[low]=0;s.hatch(t,-45,3,.18,2,jit=.12,seed=1);s.hatch(t,45,4,.45,2,jit=.1,seed=2)
    eye(s,75,52,52,1);ball(s,44,146,25)
    s.red(bez((60,126),(112,118),(76,53)),2.2);s.red(circle(75,52,18,-100,280),2)
    write(s,'Save some pins.',10,196,6.6);write(s,'They go into your ball.',10,214,6.6)
    return finish(R,s,'A')
# ---- B: a stitched book, the fold down the left, page dark to its edges ----
def B():
    cam=Cam(33);fw,iv=rot(24,150,2.5,0,125)
    def h(x,y):
        u,v=fw(x,y);a=np.abs(u);i=(v>0)&(v<236)&(u<146)&(u>-150);z=np.where(i,4+13*(1-np.exp(-a/11))-np.clip(a-30,0,200)*.035+np.clip((22-((146-u)+(236-v)))/22,0,1)**2*10,0);return z,np.where(i,1,0),u,v
    R=cached('B',lambda:render(cam,h,Hand((122,214,14),14)));frame(R);s=Sheet(toscreen(cam,iv,h))
    q=s.S(np.array([(5,6),(141,6),(141,168),(5,172)]));fr=inside(q,s.xx+.5,s.yy+.5);s.clip=fr
    s.I[fr]=0;lane(s,74,78,20,60,182,84,n=9,fade=0,gut=.14)
    m=(s.I==0)&fr;P=lambda sg:[(74+sg*20*1.3,78),(60+sg*84*1.3,182)]
    out=fr&~inside(s.S(np.array([P(-1)[0],P(1)[0],P(1)[1],P(-1)[1]])),s.xx+.5,s.yy+.5);e=s.S(np.array((74,50)))
    t=np.where(out,np.clip(np.hypot((s.xx-e[0])/52,(s.yy-e[1])/40)*.75,0,2),0);s.hatch(t,-45,3,.1,2,seed=1);s.hatch(t,45,3,.62,2,seed=2);s.hatch(t,90,3,1.1,2,seed=2)
    eye(s,74,50,56,1);ball(s,40,140,27);s.clip=None
    for a,b in((0,1),(1,2),(2,3),(3,0)):s.thin(q[[a,b]],3)
    s.red(bez((58,120),(118,112),(75,51)),2.2);s.red(circle(74,50,19,-100,280),2)
    write(s,'Save some pins.',8,196,6.6);write(s,'They go into your ball.',8,215,6.2)
    s.stroke([(0,2),(0,234)],1,3,(1,1),smooth=False)
    return finish(R,s,'B')
# ---- C: opened the long way, the fold across the middle, one drawing over both leaves ----
def C():
    cam=Cam(27);fw,iv=rot(90,140,-2,80,0)
    def h(x,y):
        u,v=fw(x,y);a=np.abs(v);i=(np.abs(v)<122)&(u>0)&(u<160);z=np.where(i,4+11*(1-np.exp(-a/9))-np.clip(a-25,0,200)*.03+np.clip((26-((160-u)+(v+122)))/26,0,1)**2*13,0);return z,np.where(i,1,0),u,v
    R=cached('C',lambda:render(cam,h,Hand((124,206,13),4)));frame(R);s=Sheet(toscreen(cam,iv,h))
    lane(s,80,-22,18,74,100,86,n=9,fade=.42)
    q=s.S(np.array((80,-58)));t=1.05-np.hypot((s.xx-q[0])/82,(s.yy-q[1]-2)/54);low=s.yy>s.S(np.array((80,-24)))[1]
    t[low]=0;s.hatch(t,-45,3,.16,2,jit=.12,seed=1);s.hatch(t,45,4,.42,2,jit=.1,seed=2)
    eye(s,80,-60,60,1);ball(s,42,48,27)
    s.red(bez((60,28),(126,20),(81,-58)),2.2);s.red(circle(80,-60,20,-100,280),2)
    write(s,'Save some pins.',10,96,6.6);write(s,'They go into your ball.',10,113,6.4)
    for x in(18,50,80,110,142):s.stroke([(x-5,.5),(x+5,.5)],1.6,3,(1,1),smooth=False)
    return finish(R,s,'C')
if __name__=='__main__':
    ims=[f() for f in(A,B,C)];Image.fromarray(np.hstack(ims).astype('uint8')).resize((1620,900),0).save('three.png')
