# Exports the PixelLab art Josh picked for the preview (14 December) as palette sprites: tools/preview/art.json.
# Gear: assets/pixellab/gear-set/reduced/<key>.png (all 15 Yes; Overtime the new stopwatch, not the Pro Flash stand-in), Punch card the hole punch
# (gear-set/redo2/reduced/punch-0.png). Bosses: assets/pixellab/mascots/crest/<key>.png (15 Yes, with the felt edge), Mop bucket "Wringer, face"
# (redo/mop/crest/tentacle-0.png). usage: python3 tools/preview/art-export.py
import json,os
from PIL import Image
root=os.path.join(os.path.dirname(__file__),'..','..')
def sp(f):
  im=Image.open(os.path.join(root,f)).convert('RGBA');pal=[];idx={};s=[]
  for p in im.getdata():
    if p[3]<128:s.append(-1);continue
    c='#%02x%02x%02x'%p[:3]
    if c not in idx:idx[c]=len(pal);pal.append(c)
    s.append(idx[c])
  return {'w':im.width,'h':im.height,'p':pal,'s':s}
G={}
for k in 'overtime stand hothouse rebound rush brake deepnet headline night jar seedb wedges livewood deadwood'.split():G[k]=sp(f'assets/pixellab/gear-set/reduced/{k}.png')
G['punch']=sp('assets/pixellab/gear-set/redo2/reduced/punch-0.png')
B={}
for k in 'short sweep bolted quota flat cold fine pick early ceil steep single shuffle side bare'.split():B[k]=sp(f'assets/pixellab/mascots/crest/{k}.png')
B['tentacle']=sp('assets/pixellab/redo/mop/crest/tentacle-0.png')
json.dump({'gear':G,'boss':B},open(os.path.join(os.path.dirname(__file__),'art.json'),'w'),separators=(',',':'))
print(len(G),'gear,',len(B),'bosses')
