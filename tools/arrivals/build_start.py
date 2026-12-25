#!/usr/bin/env python3
"""Builds labs/start-screen/index.html: the cover with its lights off, and the switch. The cover itself (index.html) is not changed. usage: python3 tools/arrivals/build_start.py"""
import os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';rd=lambda f:open(f,encoding='utf8').read()
s=rd(R+'/index.html');G=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
for f in('start.js','start_sound.js'):
    if subprocess.run(['node','--check',H+'/'+f]).returncode:sys.exit('does not parse: '+f)
mk=G[G.index('function makeSND(){'):G.index('const SND=makeSND();')];i=G.index('SND.use({"release"');setup=G[i:G.index('const SNDSET=')]
s=s.replace('<head>','<head><base href="../../">',1)
s=re.sub(r'<title>[^<]*</title>','<title>Start screen lab · Temperance Lanes</title>',s,count=1)
r('<a class="play" id="play" href="labs/first-run-guide/">','<a class="play" id="play" href="labs/arrivals/?play=1">')
s=s.replace("document.getElementById('play').href='labs/first-run-guide/'+sv.q;","")
r('</style>\n</head>','''/* the start screen */
#dark{position:fixed;top:0;left:0;image-rendering:pixelated;display:block;pointer-events:none}
.ui{transition:transform .28s steps(7),opacity .28s steps(4)}
body.dusk .ui{transform:translateY(calc(var(--px)*10));opacity:0;pointer-events:none}
body.waking #warm{position:fixed;inset:0;background:#fee068;opacity:0;pointer-events:none;z-index:9}
body.inside .ui{opacity:0;transition:opacity .15s}
@media (prefers-reduced-motion:reduce){</style>
</head>''')
r('<body>\n<canvas id="scene"','<body class="dusk">\n<canvas id="scene"')
r("render();setTimeout(flicker,5000);});","render();setTimeout(flicker,5000);START.init();});")
i=s.rindex('</script>');s=s[:i]+'\n'+mk+'\nconst SNDSETUP=SND=>{'+setup+'};\n'+rd(H+'/start_sound.js')+'\n'+rd(H+'/start.js')+'\n'+s[i:]
os.makedirs(R+'/labs/start-screen',exist_ok=True);open(R+'/labs/start-screen/index.html','w',encoding='utf8').write(s);print('labs/start-screen/index.html',len(s)//1024,'KB')
