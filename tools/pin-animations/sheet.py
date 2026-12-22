import json,sys,os
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];pins=sys.argv[3].split(',');Z=int(sys.argv[4]) if len(sys.argv)>4 else 1
f=ImageFont.truetype('/tmp/r5/jost.ttf',18);rows=[]
for k in pins:
    m=json.load(open(f'{D}/{k}/m.json'))['modes'];n=len(m);s=next((i for i,x in enumerate(m) if x not in('roll','settle')),n-1)
    idx=[int(x) if x[0]!='s' else s+int(x[1:]) for x in (sys.argv[5].split(',') if len(sys.argv)>5 else '10,s1,s4,s7,s10,s13,s17,s22,s27,s32'.split(','))]
    im=Image.new('RGB',(90+len(idx)*(184*Z),(174*Z)),(20,20,24));d=ImageDraw.Draw(im);d.text((4,80),k,font=f,fill='white')
    for j,i in enumerate(idx):
        i=min(max(i,0),n-1);a=Image.open(f'{D}/{k}/f{i:03d}.png').convert('RGB').crop((36,34,144,136)).resize((180,170),0);im.paste(a,(90+j*184*Z,2))
    rows.append(im)
W=max(r.width for r in rows);o=Image.new('RGB',(W,sum(r.height for r in rows)));y=0
for r in rows:o.paste(r,(0,y));y+=r.height
o.save(sys.argv[2])
