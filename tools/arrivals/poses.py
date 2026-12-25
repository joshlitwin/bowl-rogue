"""Her pictures for the visits, as a JSON object of data addresses. Her braid was lost in the dark: a warm pixel down its left side."""
import base64,io,json,os
R=os.path.dirname(os.path.abspath(__file__))+'/../..'
def rim(k):
    from PIL import Image
    m=Image.open(R+'/assets/pixellab/host/poses/reduced/pose-'+k+'.png').convert('RGBA');a=m.copy();W,H=m.size
    for y in range(H):
        for x in range(1,W):
            p=m.getpixel((x,y))
            if p[3]>200 and m.getpixel((x-1,y))[3]<60:
                if p[0]+p[1]+p[2]<150 and H*.2<y<H*.62: a.putpixel((x,y),(122,72,44,255))
                break
    b=io.BytesIO();a.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def poses():return json.dumps({k:rim(k) for k in ('02','05','06','08','16','17')})
