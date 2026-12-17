# The link-preview image (1200x630, no text): a 200x105 window of the Roadside at dusk picture (assets/pixellab/cover/reduced/roadside.png)
# at 6x, nearest-neighbour: the sign tower, the lit windows, the car. The picture is 192 wide, so its own edge columns carry 4 px out each side.
import os,sys
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
im=Image.open(os.path.join(HERE,'..','img','roadside.png')).convert('RGB')
TOP=int(sys.argv[1]) if len(sys.argv)>1 else 150
out=sys.argv[2] if len(sys.argv)>2 else os.path.join(HERE,'..','img','share-sign-after-dark.png')
c=im.crop((0,TOP,192,TOP+105));cv=Image.new('RGB',(200,105));cv.paste(c,(4,0))
for y in range(105):
  for x in range(4):cv.putpixel((x,y),c.getpixel((0,y)));cv.putpixel((196+x,y),c.getpixel((191,y)))
cv.resize((1200,630),Image.NEAREST).save(out,optimize=True)
