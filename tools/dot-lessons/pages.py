#!/usr/bin/env python3
"""The screens for labs/dot-lessons/, in the order a new player meets them. Take the pictures first, from the game as it is:
OUT=/tmp/shA node tools/first-run-guide-auto.js 390x700 ; OUT=/tmp/shB LOSE=1 … ; OUT=/tmp/shC GUTFRAME=2 BUYALL=1 … ; node tools/dot-lessons/extra.js /tmp/shX ; node tools/dot-teaches-test.js /tmp/dot-teaches
then: python3 tools/dot-lessons/pages.py"""
import glob,json,os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/../..';O=R+'/labs/dot-lessons/img';os.makedirs(O,exist_ok=True)
for f in glob.glob(O+'/*.webp'):os.remove(f)
A,B,C='/tmp/shA/390x700/','/tmp/shB/390x700/','/tmp/shC/390x700/';X,T='/tmp/shX/','/tmp/dot-teaches/390-'
# file, where, what it teaches, mark (new: a draft from today; fixed: a line put right today), start point to play it from
P=[(A+'*-goal0',"Before Game 1","Hello from Dot",'',''),(A+'*-goal1',"Before Game 1","The target",'',''),
(A+'*-ready',"Game 1, first ball","The ring and READY",'',''),(A+'*-throw',"Game 1, first ball","THROW in the green",'',''),
(A+'*-adv1',"Game 1, after the first ball","One ball a frame",'',''),(A+'*-adv2',"Game 1, after the first ball","Where pins go",'fixed',''),(A+'*-adv2b',"Game 1, after the first ball","Doubling",'',''),(A+'*-adv3',"Game 1, second ball","Hit the bigger ones",'',''),
(A+'*-keep',"Game 1, third ball","Keep going",'',''),(A+'*-bend',"Game 1, third ball","The diamond",'',''),(A+'*-gutline',"Game 1","What a gutter costs",'',''),(A+'*-ownit',"Game 1","Over to you",'',''),(B+'*-ownit',"Game 1, if you're behind","The way back",'',''),
(A+'*-redline',"The first pin about to cross","The red line",'',''),(A+'*-redline2',"The same ball","Why it matters",'',''),(B+'*-redout',"If the pin crossed","What it cost",'',''),(C+'*-redout',"If you hit it","What you saved",'',''),
(C+'*-gutter-card',"Any gutter ball","The gutter card",'',''),(T+'fine',"A gutter against Gutter fine","The gutter card, that boss",'fixed',''),(T+'strike',"The first strike, any game","What a strike does",'fixed',''),(B+'*-run-over',"If you lose the first run","Run over",'',''),
(A+'*-win1',"Game 1 won","Pay",'',''),(A+'*-win2',"Game 1 won","Pay for frames left",'fixed',''),(A+'*-win3',"Game 1 won","The total",'',''),
(A+'*-shopwhy',"First shop","Why there's a shop",'',''),(A+'*-buy',"First shop","Buy Quick growth",'',''),(A+'*-drop-buy',"First shop","Tap Place",'',''),(A+'*-pin1',"First shop","How pins grow",'',''),(A+'*-pin2',"First shop","How pins move",'',''),(A+'*-pin3',"First shop","Another, or go",'',''),
(A+'*-start',"Game 2, first ball","Move the ball",'',''),(A+'*-losing',"Game 2","Losing",'new',''),(A+'*-zoom',"Game 2","The magnifier",'',''),(A+'*-peek',"Game 2","The preview button",'',''),(A+'*-peek2',"Game 2, usually","Waiting",'new',''),(A+'*-edge',"A pin by the gutter","How to reach it",'',''),
(A+'*-boss1',"Game 2 won","What a boss is",'',''),(A+'*-boss2',"Game 2 won","This boss's rule",'',''),(A+'*-boss3',"Game 2 won","How to win the run",'',''),(A+'*-bossPin',"Shop before the boss","A pin that helps",'fixed',''),(A+'*-bossGo',"Shop before the boss","Off you go",'',''),
(A+'*-cheer',"First boss beaten","Well done",'',''),(A+'*-winBoss',"First boss beaten","To the prize machine",'',''),(A+'*-claw1',"Prize machine","What it is",'fixed',''),(A+'*-claw2',"Prize machine","Pick one",'',''),('/tmp/shD/390x700/*-claw3',"Prize machine","Place it",'',''),
(A+'*-rule',"Shop after the boss","A game with its own rule",'new','rule'),(A+'*-rule-card',"Shop after the boss","The badge's card",'new','rule'),(A+'*-level',"Shop after the boss","Level up Quick growth",'fixed','rule'),(C+'*-level',"Shop after the boss","Level up Slow",'fixed','rule'),(A+'*-pair',"Shop after the boss","Pairing",'','rule'),
(T+'above',"Game 4","The view from above",'new','rule'),
(T+'gear1',"Second run, first shop","Gear",'new','second'),(T+'gear2',"Second run, first shop","Choosing gear",'new','second'),(X+'gearcard',"Second run, first shop","A piece of gear's card",'','second'),(T+'gearuse',"First gear you use by hand","The gear button",'new','use')]
out=[]
for i,(f,w,t,m,s) in enumerate(P):
    g=sorted(q for q in glob.glob(f+'.png'))
    # win1 is also the name of a win card's own picture: her line is the later one of the pair in Game 1
    if not g:print('MISSING',f);continue
    q=g[0];n='%02d-%s.webp'%(i+1,os.path.basename(f).split('-',1)[-1]);Image.open(q).convert('RGB').save(O+'/'+n,quality=82,method=6);out.append(dict(i=n,w=w.replace("'", '’'),t=t.replace("'",'’'),m=m,s=s))
json.dump(out,open(R+'/tools/dot-lessons/pages.json','w'),ensure_ascii=False)
h=open(R+'/tools/dot-lessons/page.html',encoding='utf8').read().replace('/*PAGES*/[]',json.dumps(out,ensure_ascii=False));open(R+'/labs/dot-lessons/index.html','w',encoding='utf8').write(h);print(len(out),'screens',sum(os.path.getsize(f) for f in glob.glob(O+'/*'))//1024,'KB')
