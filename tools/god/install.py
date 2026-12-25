#!/usr/bin/env python3
"""Puts the god fight into the game (labs/first-run-guide/index.html), between markers, and builds its lab from the game (labs/god-fight-2/: the same fight, straight to it, with its own saves).
Run it again after changing the fight, its pictures, films or sounds. The hooks in the game's own functions are in the game file. usage: python3 tools/god/install.py [--check]"""
import base64,io,json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read();CHECK='--check' in sys.argv;bad=0
G='labs/first-run-guide/index.html';LAB='labs/god-fight-2/index.html'
for f in('eye','fight','scene','cut','end','sound','attacks','lose','lab'):
    if subprocess.run(['node','--check',H+'/'+f+'.js']).returncode:sys.exit('does not parse: '+f)
def put(f,s):
    global bad
    if rd(R+'/'+f)==s:print(f,'up to date');return
    if CHECK:bad=1;print(f,'is behind tools/god (run python3 tools/god/install.py)');return
    open(R+'/'+f,'w',encoding='utf8').write(s);print(f,'written',len(s)//1024,'KB')
def block(s,name,body):
    a,b='/*%s-START*/'%name,'/*%s-END*/'%name;i=s.index(a)+len(a);return s[:i]+'\n'+body.strip('\n')+'\n'+s[s.index(b,i):]
def pose(k):   # her braid was lost in the dark: a warm pixel down its left side
    from PIL import Image
    a=Image.open(R+'/assets/pixellab/host/poses/reduced/pose-'+k+'.png').convert('RGBA');m=a.copy();W,h=m.size
    for y in range(h):
        for x in range(1,W):
            p=m.getpixel((x,y))
            if p[3]>200 and m.getpixel((x-1,y))[3]<60:
                if sum(p[:3])<150 and h*.2<y<h*.62:a.putpixel((x,y),(122,72,44,255))
                break
    b=io.BytesIO();a.save(b,'PNG');return'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
A=R+'/assets/pixellab/god-fight/reduced';ART={f[:-4]:'data:image/png;base64,'+base64.b64encode(open(A+'/'+f,'rb').read()).decode() for f in sorted(os.listdir(A)) if f.endswith('.png')}
s=rd(R+'/'+G)
s=block(s,'GOD',rd(H+'/eye.js')+'\n'+rd(H+'/fight.js').replace('__POSES__',json.dumps({k:pose(k) for k in('05','06','12','16','17')})))
s=block(s,'GODART','window.GODART={};for(const [k,u] of Object.entries('+json.dumps(ART)+')){const i=new Image();i.src=u;GODART[k]=i;}')
s=block(s,'GODFILMS','\n'.join(rd(H+'/'+f+'.js') for f in('scene','attacks','sound','cut','end','lose')))
put(G,s)
# ---- the lab: the game, its own saves, a sheet with three finished racks
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-g3-')!==0?'advten-g3-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>The god fight · Temperance Lanes</title>',s,count=1)
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("function askRun(back){if(!lenPickOn())return newRun();","function askRun(back){if(!lenPickOn())return newRun();if(typeof labOpen!=='function'){addEventListener('load',()=>labOpen());return;}return labOpen();")
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")   # nobody's first run
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').replace('{__RACKS__}',rd(H+'/racks.js').strip()).rstrip('\n')+'\n</script>\n'+s[i:]
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')   # no alley arrivals here
put(LAB,s);sys.exit(bad)
