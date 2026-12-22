# The trailer: moments of one real run (play.js, seed 7), full phone screen, real speed, straight cuts. Nothing is drawn, dimmed, slowed or written over it.
import subprocess,os,sys
F=os.environ.get('RAW','/tmp/r6/film')
CUT=[('g1f4',36,150),('shop4',10,76),('g5f3',28,132),('g18f5',40,180),('g18f8',0,251),('champ',0,100)]
fr=[f'{F}/{d}/f{i:04d}.jpg' for d,a,b in CUT for i in range(a,b)];fr+=[fr[-1]]*24
open('/tmp/r6/list.txt','w').write(''.join(f"file '{f}'\nduration 0.0333333\n" for f in fr))
subprocess.run('ffmpeg -v error -y -r 30 -f concat -safe 0 -i /tmp/r6/list.txt -vf format=yuv420p -r 30 -c:v libx264 -crf 19 -preset slow -movflags +faststart one-run.mp4',shell=True,check=True);print(len(fr)/30,'s')
