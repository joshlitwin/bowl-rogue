import time;from scene import *;from PIL import Image
cam=Cam()
def height(x,y):
    # reporter pad, turned a little
    a=np.radians(-4);cx,cy=88,152;u=(x-cx)*np.cos(a)+(y-cy)*np.sin(a)+75;v=-(x-cx)*np.sin(a)+(y-cy)*np.cos(a)+112
    ins=(u>0)&(u<150)&(v>0)&(v<224);z=np.where(ins,11+np.clip((26-(u+224-v))/26,0,1)**2*14,0)
    return z,np.where(ins,1,0),u,v
t=time.time();ob=Hand((112,196,11.3),0);R=render(cam,height,ob);print(time.time()-t)
s=(R['lam']*.8*R['sh']+.2)
C=np.array([[60,40,50],[240,220,180]]+[[0,0,0]]*8+[[190,110,70],[220,50,40],[235,160,130]]);im=C[R['idn']]*s[...,None]*1.3
Image.fromarray(im.clip(0,255).astype('uint8')).resize((720,1200)).save('t1.png')
