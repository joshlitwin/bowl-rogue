#!/usr/bin/env python3
"""Builds labs/polar-bear/: the game with the three Polar Bears rules (rules.py), a chooser, its own saves, and nothing sent anywhere. Run it again after the game changes. usage: python3 tools/polar-bear/build.py"""
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../..';sys.path[:0]=[H];import rules
rd=lambda f:open(f,encoding='utf8',newline='').read();s=rules.patch(rd(R+'/labs/first-run-guide/index.html'))
def r(a,b,n=1):
    global s
    assert s.count(a)==n,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
r("k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k","k.indexOf('advten-')===0&&k.indexOf('advten-pb-')!==0?'advten-pb-'+k.slice(7):k")
s=re.sub(r'<title>[^<]*</title>','<title>The Polar Bears · Temperance Lanes</title>',s,count=1)
i=s.index('<div class="sheet" id="champ"');s=s[:i]+rd(H+'/lab.html').rstrip('\n')+'\n'+s[i:]
r("if(q==='off'||(!auto&&q!=='on'))return{on:false","if(true)return{on:false")   # nobody's first run
r('!!run&&!run.night&&!run.first&&!BOSS','false&&!!run&&!run.night&&!run.first&&!BOSS')   # no alley arrivals
r("function visit(gi,then){const V=VISITS[gi];if(!V||","function visit(gi,then){const V=VISITS[gi];if(true||!V||")   # no visits
r("const rlOff=()=>PROGOFF||","const rlOff=()=>true||PROGOFF||")   # nothing goes to the league Sheet
r("if(force){show();return;}ob=new MutationObserver(show);","if(force){show();return;}return;ob=new MutationObserver(show);")   # no home screen note
i=s.rindex('<script id="arrivals">');s=s[:i]+'<script>\n'+rd(H+'/lab.js').rstrip('\n')+'\n</script>\n'+s[i:]
os.makedirs(R+'/labs/polar-bear',exist_ok=True);open(R+'/labs/polar-bear/index.html','w',encoding='utf8',newline='').write(s);print('labs/polar-bear/index.html',len(s)//1024,'KB')
