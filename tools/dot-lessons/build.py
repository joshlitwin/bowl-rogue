#!/usr/bin/env python3
"""Builds labs/dot-lessons-play/: the game as it is, with its own saves (advten-dl-…, so your run is never touched), nothing sent anywhere, and ?from= start points (start.js).
Run it again after the game changes. usage: python3 tools/dot-lessons/build.py"""
import os,re
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..'
rd=lambda f:open(f,encoding='utf8',newline='').read();s=rd(R+'/labs/first-run-guide/index.html')
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
s=s.replace('advten-grown-','advten-dl-')
r("'advten-dl-'+k.slice(7):k","'advten-dl-'+k.slice(7):/^(advten-|tl-)/.test(k)?k:'advten-dl-x-'+k")   # the camera and other keys with no advten- in front
s=re.sub(r'<title>[^<]*</title>','<title>Dot’s lessons, to play · Temperance Lanes</title>',s,count=1)
# every start is a fresh one: only this page's own keys go
r('<head>','<head>\n<script>try{if(new URLSearchParams(location.search).has("from")){for(const k of Object.keys(localStorage))if(k.indexOf("advten-dl-")===0)localStorage.removeItem(k);}}catch(e){}</script>')
r("const rlOff=()=>PROGOFF||","const rlOff=()=>true||PROGOFF||")
r("if(force){show();return;}ob=new MutationObserver(show);","if(force){show();return;}return;ob=new MutationObserver(show);")
i=s.rindex('</body>');s=s[:i]+'<script>\n'+rd(H+'/start.js').rstrip('\n')+'\n</script>\n'+s[i:]
os.makedirs(R+'/labs/dot-lessons-play',exist_ok=True);open(R+'/labs/dot-lessons-play/index.html','w',encoding='utf8',newline='').write(s);print('labs/dot-lessons-play/index.html',len(s)//1024,'KB')
