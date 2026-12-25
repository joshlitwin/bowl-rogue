from three import *
cam=Cam(27);BW,BH=154,123
fw,iv=rot(87,147,-2,BW/2,0)
def h(x,y):
    u,v=fw(x,y);a=np.abs(v);i=(a<BH)&(u>0)&(u<BW)
    z=6+11*(1-np.exp(-a/9))-np.clip(a-25,0,200)*.03+np.clip((36-((BW-u)+(v+BH)))/36,0,1)**2*16
    cv=(a<BH+4)&(u>-4)&(u<BW+4);cr=np.maximum(np.maximum(-u,u-BW),0);cb=np.clip(a-BH,0,9)
    cv&=~((np.maximum(np.abs(u-BW/2)-BW/2,0)+cb)>6.5)
    return np.where(i,z,np.where(cv,3.,0)),np.where(i,1,np.where(cv,2,0)),u,v
CLO=hx('0a0c10 141c1a 22332a 34523e 4d7352 74966a 9cb482')
def cover(d,lv):
    l=np.clip((d['light']*6.2).astype(int),0,6);return CLO[l]
def base(name,obj,k=1.):
    R=cached(name,lambda:render(cam,h,obj));P=R['P'];t=(P[...,0]*.55+P[...,1]*.83)   # the light falls away in straight bands, down and to the right
    R['fall']=np.clip(1.13-t/900,.3,1.12)*k;a=np.radians(8);R['bx']=(P[...,0]-90)*np.cos(a)+(P[...,1]-150)*np.sin(a);R['by']=-(P[...,0]-90)*np.sin(a)+(P[...,1]-150)*np.cos(a)
    b=R['idn']==0;R['fall']=np.where(b,np.clip(1.05-t/380,.2,1),R['fall']);return R,Sheet(toscreen(cam,iv,h))
def thread(s,out,d):pass
def fin(R,s,name):
    import comps
    comps.down=lambda R_,keys:scene_down(R_,tuple(keys)+('bx','by'))
    out,b,red=paint(R,s,boards(R,8,26,4),cover=cover)
    d=scene_down(R,('u','v'));pg=d['id']==1
    for x in(22,56,90,124,150):   # linen thread in the fold
        for o in range(9):
            q=s.S(np.array((x-4+o*1.,.4)));X,Y=int(q[0]),int(q[1])
            if pg[Y,X]:out[Y,X]=(226,176,128) if o<7 else (150,96,76);b[Y,X]=out[Y,X]
            if pg[Y+1,X]:out[Y+1,X]=(44,18,30);b[Y+1,X]=out[Y+1,X]
    Image.fromarray(out.astype('uint8')).resize((720,1200),0).save(name+'.png');return out,b,np.where(red&(out!=b).any(-1),s.O,-1)
def dark(s,cu,cv,rx,ry,cut,seed=1,p=2.,solid=.34):
    """the black under the lanes, laid in behind the eye: solid ink, then close hatching, then open hatching that trails off"""
    q=s.S(np.array((cu,cv)));dd=(np.abs((s.xx+.5-q[0])/rx)**p+np.abs((s.yy+.5-q[1])/ry)**p)**(1/p)
    ln=s.S(np.array([(0,cut),(BW,cut)]));yc=ln[0,1]+(s.xx-ln[0,0])*(ln[1,1]-ln[0,1])/(ln[1,0]-ln[0,0]);t=np.where(s.yy<yc,1-dd,0)
    s.lines(t,.08,4,0,3,1,.05,seed,5);s.lines(t,solid*.45,4,1,3,1,.05,seed+1,5);s.lines(t,solid*.8,4,2,3,1,.03,seed+2,5);s.fill(t>solid,3)
def last_before():
    R,s=base('last0',Hand((131,164,14),4))
    lane(s,77,-15,20,72,86,80,n=9,fade=.45,ends=(.6,.95));dark(s,77,-60,101,76,-15,p=2.2,solid=.36)
    eye(s,77,-52,52,1,lashes=9,lh=.52);s.fill(circle(41,43,30),0);ball(s,41,43,26)
    s.red(bez((61,25),(112,18),(78,-49)),2.2,0,.62);s.red(circle(77,-52,19,-100,275),2,.66,1)
    write(s,'Save some pins.',12,93,6.6);write(s,'They go into your ball.',12,111,6.4)
    return fin(R,s,'last_before')
def glimpse_before():
    R,s=base('glim0',Hand((135,170,14),6))
    lane(s,76,-15,22,74,92,86,n=9,fade=.5,ends=(.97,.9));dark(s,90,-62,112,80,-15,p=2.3)
    eye(s,96,-54,46,1,lashes=9,lh=.52)
    for u,v,k in((36,31,31),(63,31,31),(105,31,31),(50,51,36),(97,51,36),(31,73,42)):
        pin(s,u,v,k)
    ball(s,82,69,12,pins=False);s.red(bez((82,56),(80,18),(96,-10),(97,-49)),2.2,0,.62);s.red(circle(96,-54,17,-100,275),2,.66,1)
    write(s,'When it opens,',12,93,6.6);write(s,'hit the middle.',12,111,6.6)
    return fin(R,s,'glimpse_before')
def last_after():
    R,s=base('after0',LoosePen((112,240,14),(206,276,18)),.94)
    dark(s,77,-30,120,112,64,p=2.4,solid=.36);half(s,77,8,80,.45,(0,.55),lashes=9)
    write(s,'It was tired.',12,93,6.6);write(s,'Go again.',12,111,6.6);s.red([(11,117.5),(30,116),(48,116.6),(67,114.6)],2)
    return fin(R,s,'last_after')
def glimpse_after():
    R,s=base('after0',None,.94)
    dark(s,66,-34,132,114,64,p=2.4,solid=.36);half(s,58,6,96,.5,(.5,.62),lashes=9,tilt=.06,seed=4)
    write(s,'It blinked.',12,93,6.6);write(s,'Go again.',12,111,6.6);s.red([(11,117.5),(30,116),(48,116.6),(67,114.6)],2)
    return fin(R,s,'glimpse_after')
ALL=(last_before,glimpse_before,last_after,glimpse_after)
if __name__=='__main__':
    ims=[f()[0] for f in ALL];Image.fromarray(np.hstack(ims).astype('uint8')).resize((2160,900),0).save('four.png')
