"""The god's stand-in face: the red line is its shut eye, and it opens. Drawn in code; no art round yet."""
import base64,io,math
from PIL import Image
hx=lambda s:tuple(int(s[i:i+2],16) for i in(0,2,4))
def eye(N,opened,mark=None):
    im=Image.new('RGBA',(N,N));c=(N-1)/2;W=c*.96;H=max(1.2,c*.62*opened)
    for y in range(N):
        for x in range(N):
            u=(x-c)/W;v=(y-c)
            if abs(u)>=1:continue
            lid=H*(1-u*u)**.8+.6;t=abs(v)
            if t>lid+max(2,N/16):continue
            if t>lid:im.putpixel((x,y),(*hx('1a0808' if t>lid+max(1,N/32) else 'd83a2a'),255));continue
            r=math.hypot(x-c,v)/(c*.62)
            col='0c0406' if abs(x-c)<max(1,c*.09) and t<H*.86 else 'ffd866' if r<.36 else 'e07028' if r<.62 else '8a1c18' if r<.82 else '2a0c10' if r<.95 else '4a2020'
            im.putpixel((x,y),(*hx(col),255))
    m=max(1,N//32)
    if mark=='faces':
        for i in(-1,0,1):
            for a in range(m*3):
                for b in range(m*3):im.putpixel((int(c+i*N*.22)+a-m,int(N*.88)+b-m),(*hx(('6ee08a','ffd866','ff6a4a')[i+1]),255))
    if mark=='take':
        for k in range(int(N*.16)):
            for a in range(-(k//2),k//2+1):im.putpixel((int(c)+a,int(N*.80)+k),(*hx('f4ead2'),255))
    if mark=='line':
        for k in(0,1):
            for x in range(int(N*.2),int(N*.8)):
                if x//(m*2)%2==0:
                    for b in range(m):im.putpixel((x,int(N*(.86+k*.07))+b),(*hx('d83a2a'),255))
    return im
def url(im):b=io.BytesIO();im.save(b,'PNG');return'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def idx(im):
    p=[];s=[]
    for q in im.getdata():
        if not q[3]:s.append(-1);continue
        h='#%02x%02x%02x'%q[:3]
        if h not in p:p.append(h)
        s.append(p.index(h))
    return dict(w=im.width,h=im.height,p=p,s=s)
