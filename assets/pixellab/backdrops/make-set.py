# writes set.json for the backdrops picks page and in-place shots (python3 make-set.py, from this folder)
import json
S=json.load(open('subjects.json'))
S={'sunset':{'name':'Sunset Windows','stage':'rec','region':'glass'},'rain':{'name':'Neon Rain','stage':'night','region':'glass'},**S}
ORDER='lounge sunset league lot rain machine crt tank field town eclipse orbit beacon palm sinkhole lake'.split()
LV={'rec':'Level 1','night':'Level 2','computer':'Level 3','arrival':'Level 4','beacon':'Alley look','palm':'Alley look','sinkhole':'Alley look','lake':'Alley look'}
PICK={('sunset','flash'):'Yes',('sunset','pro'):'No',('rain','flash'):'No',('rain','pro'):'Yes'}
items=[]
for k in ORDER:
  s=S[k];B='assets/pixellab/backdrops/'
  def note(t):
    n=('Pro Flash, one style picture (the bell, Hothouse and Tip jar side by side), 6 generations.' if t=='flash' else 'Pro, the bell, Hothouse and Tip jar as three labelled references, 10 generations.')
    if s['region']=='wall': n='The whole wall (no window in this look). '+n
    if (k,t) in PICK: n='From the style test; you said '+PICK[(k,t)]+'. '+n
    return n
  items.append({'k':k,'name':s['name'],'look':k,'stage':s['stage'],'region':s['region'],'text':LV[s['stage']],
    'today':{'file':B+'inplace/'+k+'-today-lane.png'},
    'takes':{t:{'art':B+'reduced/'+k+'-'+t+'.png','file':B+'inplace/'+k+'-'+t+'-lane.png','colours':16,'note':note(t)} for t in ('flash','pro')}})
json.dump({'title':'PixelLab backdrops','key':'pixellab-backdrops','layout':'wide',
 'intro':"PixelLab backdrops (13 Dec): all 16 levels, each drawn two ways, in the game's lane at 390x700",
 'takes':[{'t':'flash','label':'Pro Flash, one style picture'},{'t':'pro','label':'Pro, three labelled references'}],'items':items},open('set.json','w'),indent=1)
print(len(items))
