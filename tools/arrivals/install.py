#!/usr/bin/env python3
"""Puts the alley arrivals and the mechanic's visits (visits.js) into the game (labs/first-run-guide/index.html) and the start screen into both covers (index.html, tools/release/cover.html), between markers.
Run it again after changing a scene, the sounds or the start screen; it replaces what it put there. usage: python3 tools/arrivals/install.py [--check]
(Josh, 24 December, 22:50: "Sixteen alley cutscenes are amazing, go on that in the next friends version too (and the start page).")"""
import glob,os,re,subprocess,sys
from poses import poses
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read();CHECK='--check' in sys.argv;bad=0
def put(f,s):
    global bad
    if rd(R+'/'+f)==s:print(f,'up to date');return
    if CHECK:bad=1;print(f,'is behind tools/arrivals (run python3 tools/arrivals/install.py)');return
    open(R+'/'+f,'w',encoding='utf8').write(s);print(f,'written',len(s)//1024,'KB')
def r(s,a,b):
    assert s.count(a)==1,'%d matches for: %s'%(s.count(a),a[:120]);return s.replace(a,b)
def block(s,name,body,before):   # the text between markers, or a new one before `before`
    a,b='/*%s-START*/'%name,'/*%s-END*/'%name;t=a+'\n'+body.strip('\n')+'\n'+b
    if a in s:i=s.index(a);j=s.index(b,i)+len(b);return s[:i]+t+s[j:]
    i=s.rindex(before);return s[:i]+t+'\n'+s[i:]
# ---- the game
P=[H+'/engine.js']+sorted(glob.glob(H+'/scenes/*.js'))+[H+'/sound.js',H+'/visits.js',H+'/hook.js',H+'/game.js']
for f in P+[H+'/start.js',H+'/start_sound.js']:
    if subprocess.run(['node','--check',f]).returncode:sys.exit('does not parse: '+f)
s=rd(R+'/labs/first-run-guide/index.html');OLD="if(run.game%3===0&&run.game>0)startFx(stageOf(run.game));if(BOSS)showIntro();});";NEW="if(run.game%3===0&&run.game>0){if(typeof arrOn==='function'&&arrOn()){stage=stageOf(run.game);fx=null;setChrome(stage);arrive();}else startFx(stageOf(run.game));}if(BOSS)showIntro();});"
if NEW not in s:s=r(s,OLD,NEW)
if '<script id="arrivals">' not in s:i=s.rindex('</body>');s=s[:i]+'<script id="arrivals">/*ARRIVALS-START*/\n/*ARRIVALS-END*/</script>\n'+s[i:]
s=re.sub(r'<style>/\*VISIT-CSS\*/.*?</style>\n','',s,flags=re.S);i=s.index('<script id="arrivals">');s=s[:i]+rd(H+'/visits.html').strip()+'\n'+s[i:]
s=block(s,'ARRIVALS','\n'.join(rd(f) for f in P).replace('__POSES__',poses()),'');put('labs/first-run-guide/index.html',s);G=s
# ---- the covers
mk=G[G.index('function makeSND(){'):G.index('const SND=makeSND();')];i=G.index('SND.use({"release"');setup=G[i:G.index('const SNDSET=')]
CSS='''#dark{position:fixed;top:0;left:0;image-rendering:pixelated;display:block;pointer-events:none}
.ui{transition:transform .28s steps(7),opacity .28s steps(4)}
body.dusk .ui{transform:translateY(calc(var(--px,2px)*10));opacity:0;pointer-events:none}'''
for f in('index.html','tools/release/cover.html'):
    s=rd(R+'/'+f);js=mk+'\nconst SNDSETUP=SND=>{'+setup+'};\n'+rd(H+'/start_sound.js')+'\n'+rd(H+'/start.js')
    if 'release' in f:js=js.replace("'advten-grown-sound'","'tl-play-advten-grown-sound'").replace("'tl-lights'","'tl-play-lights'")
    s=block(s,'START-CSS',CSS,'</style>\n</head>')
    if '<body class="dusk">' not in s:s=r(s,'<body>','<body class="dusk">')
    if 'START.init()' not in s.split('/*START-START*/')[0]:s=r(s,"setTimeout(flicker,5000);});","setTimeout(flicker,5000);START.init();});")
    s=block(s,'START',js,'</script>');put(f,s)
sys.exit(bad)
