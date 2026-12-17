# Builds the three gameplay loops from canvas frames recorded in a real Grown pins run (headless Chrome, /tmp/mkt-dir/cap/run2).
# Each loop: a crop of the 180x300 lane canvas, held a moment at both ends, scaled 4x nearest-neighbour, H.264 MP4 (make-loops-6x.sh adds 6x copies);
# poster = one frame at 6x, lossless WebP.
import subprocess, glob, os, shutil, sys
from PIL import Image
SRC='/tmp/mkt-dir/cap/run2'; OUT=os.path.join(os.path.dirname(__file__),'..'); TMP='/tmp/mkt-dir/loopframes'
BOX=(18,16,162,196)   # 144 x 180 lane px
LOOPS={ # name: (throw, first, last, hold_start, hold_end, poster_frame)
 'advance':('throw02',98,152,12,18,140),
 'knock':  ('throw02',14,98,6,14,52),
 'redline':('throw04',84,150,10,18,112),
}
for name,(t,a,b,h0,h1,pf) in LOOPS.items():
  d=os.path.join(TMP,name); shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
  fs=sorted(glob.glob(f'{SRC}/{t}/*.png'))
  seq=[fs[a]]*h0+fs[a:b+1]+[fs[b]]*h1
  for i,f in enumerate(seq): Image.open(f).convert('RGB').crop(BOX).save(f'{d}/{i:04d}.png')
  subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',f'{d}/%04d.png','-vf','scale=iw*4:ih*4:flags=neighbor',
    '-c:v','libx264','-profile:v','high','-crf','20','-preset','veryslow','-pix_fmt','yuv420p','-movflags','+faststart','-an',
    os.path.join(OUT,'loops',name+'.mp4')],check=True)
  im=Image.open(fs[pf]).convert('RGB').crop(BOX); im=im.resize((im.width*6,im.height*6),Image.NEAREST)
  im.save(os.path.join(OUT,'loops',name+'-poster.webp'),lossless=True,method=6)
  print(name,len(seq),'frames')
