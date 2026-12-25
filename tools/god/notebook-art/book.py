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
    write(s,'Standing pins',12,93,6.6);write(s,'go into your ball.',12,111,6.6)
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
# ---- the attacks, for a reader who wants them (Josh, 25 December: "she could offer you to read it before and learn the attacks (cryptic)") ----
def pick():
    R,s=base('last0',Hand((131,164,14),4))
    lane(s,77,-15,20,72,92,84,n=9,fade=.45,ends=(.6,.95));dark(s,77,-66,101,70,-15,p=2.2,solid=.36)
    eye(s,77,-62,48,1,look=(.35,.9),lashes=9,lh=.42)
    for u,v,k in((44,30,33),(77,26,31),(60,53,38),(94,53,38),(110,30,33)):
        pin(s,u,v,k)
    s.red(circle(94,36,25,-100,275),2,0,.7);s.red(bez((90,-36),(98,-20),(94,6)),2,.7,1)
    write(s,'It picks',12,95,6.6);write(s,'a favourite.',12,113,6.6)
    return fin(R,s,'pick')
def menhir(s,u,v,w,h,lean=0):
    P=[(u-w*.5,v),(u-w*.47+lean*.4,v-h*.5),(u-w*.34+lean,v-h*.88),(u-w*.2+lean,v-h*.9),(u-w*.08+lean,v-h),(u+w*.12+lean,v-h*.95),(u+w*.3+lean,v-h*.8),(u+w*.44+lean*.4,v-h*.4),(u+w*.5,v)]
    s.fill(P,0);m=s.mask(P);c=s.S(np.array((u+lean*.5,v-h/2)));t=np.where(m,np.clip((s.xx-c[0])/w+.42,0,1),0)
    s.lines(t,.3,4,0,2,1,.05,3,3);s.lines(t,.5,4,2,2,1,.05,4,3);s.fill(m&(t>.74),3)
    for a,b in zip(P,P[1:]):s.stroke([a,b],1.8,3,(1,1))
    s.stroke([(u-w*.2,v-h*.62),(u,v-h*.5),(u-w*.05,v-h*.36)],1.2,3)
    for k in range(6):
        x=u-w*.85+k*w*.32;s.stroke([(x,v+3+(k%2)*3),(x+w*.15,v-5-(k%3)*2),(x+w*.3,v+4)],1.3,3)
def under():
    R,s=base('glim0',Hand((135,170,14),6))
    lane(s,76,-104,34,76,82,96,n=9,fade=.2,ends=(.9,.95))
    menhir(s,50,8,30,64,3);menhir(s,102,44,34,76,-4)
    s.red([(28,16),(40,20),(56,17),(74,19)],2,0,.4);s.red([(76,53),(94,57),(112,54),(130,56)],2,.5,1)
    write(s,'Something sleeps',12,97,6.6);write(s,'under the boards.',12,115,6.6)
    return fin(R,s,'under')
def bowls():
    R,s=base('last0',Hand((131,164,14),4))
    lane(s,77,-15,20,72,92,84,n=9,fade=.45,ends=(.6,.95));dark(s,77,-52,96,72,-15,p=2.2,solid=2.);s.fill(circle(77,-42,41),0);ball(s,77,-42,36)
    for u,v,k in((58,40,34),(98,38,34),(76,62,40)):
        pin(s,u,v,k)
    s.red(bez((52,-6),(44,24),(34,66)),2.2,0,.5);s.red(bez((102,-6),(112,24),(120,66)),2.2,.5,1)
    write(s,'It bowls, too.',12,104,6.6)
    return fin(R,s,'bowls')
def thrice():
    R,s=base('glim0',Hand((135,170,14),6))
    dark(s,77,-30,120,112,64,p=2.4,solid=.36);eye(s,77,-22,66,1,lashes=9,lh=.5)
    for k,x in enumerate((114,125,136)):
        s.red([(x,84),(x-1,92),(x-2,100),(x-3,108)],2.6,k*.36,k*.36+.24)
    write(s,'Hurt it enough',12,93,6.6);write(s,'and it looks up.',12,111,6.6)
    return fin(R,s,'thrice')
ALL=(pick,under,bowls,thrice,glimpse_after)   # the fight's pages in her order, then the one after a loss (last_before, glimpse_before and last_after belong to 24 December's two versions)
if __name__=='__main__':
    ims=[f()[0] for f in ALL];Image.fromarray(np.hstack(ims).astype('uint8')).resize((2160,900),0).save('four.png')
