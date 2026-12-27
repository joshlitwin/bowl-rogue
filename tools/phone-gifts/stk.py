import numpy as np,cv2
from PIL import Image
A='/tmp/agency/art/';O='/tmp/agency/out/chat-stickers/'
L=[('boss-pick','raccoon'),('mechanic-11','arms-up'),('boss-oneway','goose'),('pin-messenger','pizza-pin'),
   ('mechanic-10','gasp'),('boss-flat','sloth'),('pin-turkey','turkey-pin'),('mechanic-p01','hand-to-head'),
   ('boss-bolted','grizzly'),('pin-bomb','bomb-pin'),('boss-single','turtle'),('mechanic-p04','holding-a-pin')]
CR=(250,240,216)
def make(src,unit,box):
    im=np.array(Image.open(A+src+'.png').convert('RGBA'));ys,xs=np.where(im[...,3]>40);im=im[ys.min():ys.max()+1,xs.min():xs.max()+1]
    f=2;im=np.repeat(np.repeat(im,f,0),f,1);im=np.pad(im,((6,6),(6,6),(0,0)));al=(im[...,3]>40).astype(np.uint8)   # border drawn on half-size pixels: about 1.75 art pixels wide
    k=np.zeros((9,9),np.uint8);[k.__setitem__((j,i),1) for j in range(9) for i in range(9) if (i-4)**2+(j-4)**2<=18]
    m=cv2.dilate(al,k);cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m=cv2.drawContours(m.copy(),cs,-1,1,-1)
    o=np.zeros_like(im);o[m>0]=(*CR,255);o[al>0]=im[al>0];o[al>0,3]=255;o=np.repeat(np.repeat(o,unit,0),unit,1)
    H,W=o.shape[:2];s=Image.new('RGBA',(box,box));s.paste(Image.fromarray(o),((box-W)//2,(box-H)//2));assert max(H,W)<=box+12*unit,(src,H,W);return s
import sys
for s,n in L:
    im=np.array(Image.open(A+s+'.png').convert('RGBA'));ys,xs=np.where(im[...,3]>40);d=max(np.ptp(ys),np.ptp(xs))+1
    u=int(512//(2*d+8));u=max(3,u) if 3*(2*d+8)<=512 else 3
    make(s,u,512).save(O+n+'.png');print(n,d,u,(2*d+8)*u)
