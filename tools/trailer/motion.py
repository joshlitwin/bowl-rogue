import subprocess,numpy as np,cv2,json,sys
V='/home/claude/bowl-rogue/marketing/trailer/v1/video/'
take,fn=sys.argv[1],sys.argv[2]
W,H=135,240
p=subprocess.Popen(['ffmpeg','-v','error','-i',V+fn,'-vf','scale=%d:%d:flags=area,format=rgb24'%(W,H),'-f','rawvideo','-'],stdout=subprocess.PIPE)
fr=[]
while True:
    b=p.stdout.read(W*H*3)
    if len(b)<W*H*3:break
    fr.append(np.frombuffer(b,np.uint8).reshape(H,W,3))
fr=np.array(fr); n=len(fr); print(take,n,'frames')
gray=[cv2.cvtColor(f,cv2.COLOR_RGB2GRAY) for f in fr]
# relative luminance per frame (sRGB->linear), full frame and 4x4 blocks
LUT=np.arange(256)/255.0;LUT=np.where(LUT<=0.04045,LUT/12.92,((LUT+0.055)/1.055)**2.4).astype(np.float32)
Lmaps=np.empty((n,8,6),np.float32);Lfull=np.empty(n,np.float32)
for i in range(n):
    l=LUT[fr[i]];Y=0.2126*l[...,0]+0.7152*l[...,1]+0.0722*l[...,2];Lfull[i]=Y.mean();Lmaps[i]=Y.reshape(8,30,6,22)[:, :, :, :].mean((1,3)) if False else cv2.resize(Y,(6,8),interpolation=cv2.INTER_AREA)
np.save('out/%s-L.npy'%take,Lmaps)
blocks=L.reshape(n,4,H//4,3,W//3).mean((2,4)).reshape(n,12) if False else None
res=[]
ys,xs=np.mgrid[0:H:3,0:W:3]
for i in range(1,n):
    a,b=gray[i-1],gray[i]
    d=np.abs(a.astype(int)-b.astype(int)).mean()
    f=cv2.calcOpticalFlowFarneback(a,b,None,0.5,3,9,3,5,1.1,0)
    mag=np.hypot(f[...,0],f[...,1])
    mv=mag>0.15   # 0.15 px at 135 wide = 1.2 px at 1080 per 1/60 s (72 px/s)
    frac=mv.mean()
    sc=1.0;tx=ty=0.0
    sub=f[::3,::3];m=mv[::3,::3]
    if m.sum()>30:
        src=np.stack([xs[m],ys[m]],1).astype(np.float32);dst=src+sub[m]
        M,inl=cv2.estimateAffinePartial2D(src,dst,method=cv2.RANSAC,ransacReprojThreshold=0.5)
        if M is not None: sc=float(np.hypot(M[0,0],M[1,0]));tx,ty=float(M[0,2]),float(M[1,2])
    # whole-frame fit (camera): all vectors
    src=np.stack([xs.ravel(),ys.ravel()],1).astype(np.float32);dst=src+sub.reshape(-1,2)
    M,inl=cv2.estimateAffinePartial2D(src,dst,method=cv2.RANSAC,ransacReprojThreshold=0.3)
    gs=float(np.hypot(M[0,0],M[1,0])) if M is not None else 1; gt=float(np.hypot(M[0,2],M[1,2])) if M is not None else 0
    gin=float(inl.mean()) if inl is not None else 0
    res.append(dict(i=i,d=float(d),meanmag=float(mag.mean()),frac=float(frac),movsc=sc,gscale=gs,gtrans=gt,ginl=gin,L=float(Lfull[i])))
json.dump(dict(L=Lfull.tolist(),res=res),open('out/%s-motion.json'%take,'w'))
