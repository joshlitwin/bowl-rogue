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
s=s.replace('<head>','<head><base href="../../">',1)
s=re.sub(r'<title>[^<]*</title>','<title>Start screen lab · Temperance Lanes</title>',s,count=1)
r('<a class="play" id="play" href="labs/first-run-guide/">','<a class="play" id="play" href="labs/arrivals/?play=1">')
s=s.replace("document.getElementById('play').href='labs/first-run-guide/'+sv.q;","")
os.makedirs(R+'/labs/start-screen',exist_ok=True);open(R+'/labs/start-screen/index.html','w',encoding='utf8').write(s);print('labs/start-screen/index.html',len(s)//1024,'KB')
