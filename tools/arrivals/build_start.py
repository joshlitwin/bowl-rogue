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
#lights{position:fixed;left:0;right:0;bottom:max(38px,calc(env(safe-area-inset-bottom) + 30px));margin:auto;width:max-content;max-width:94vw;min-height:48px;padding:0 18px;border:0;background:none;color:#ffd9a0;font:400 min(21px,5.6vw)/48px var(--display);letter-spacing:.03em;text-shadow:0 2px 0 #1d100a;cursor:pointer;animation:lights 2.4s steps(6) infinite}
#lights:focus{outline:none}#lights:focus-visible{outline:2px solid #ffd866}
body.waking #lights{display:none}
@keyframes lights{0%,100%{opacity:1}50%{opacity:.45}}
#warm{position:fixed;inset:0;background:#fee068;opacity:0;pointer-events:none;z-index:9}
body.inside .ui{opacity:0;transition:opacity .15s}
@media (prefers-reduced-motion:reduce){#lights{animation:none}.ui{transition:none}}
</style>
</head>''')
r('<body>\n<canvas id="scene"','<body class="dusk">\n<canvas id="scene"')
r('<nav class="ui" aria-label="Play">','<button id="lights" type="button" hidden>Tap to turn the lights on</button>\n<nav class="ui" aria-label="Play">')
r("render();setTimeout(flicker,5000);});","render();setTimeout(flicker,5000);START.init();});")
i=s.rindex('</script>');s=s[:i]+'\n'+mk+'\nconst SNDSETUP=SND=>{'+setup+'};\n'+rd(H+'/start_sound.js')+'\n'+rd(H+'/start.js')+'\n'+s[i:]
os.makedirs(R+'/labs/start-screen',exist_ok=True);open(R+'/labs/start-screen/index.html','w',encoding='utf8').write(s);print('labs/start-screen/index.html',len(s)//1024,'KB')
