# Rebuilds labs/picks/index.html's questions from SPEC: each question's looks are PNG captures in the repo, inlined as data URLs.
# Run: python3 tools/picks/build.py   (from the repo root). Each round gets its own storage key, so old answers don't show.
import base64,json,re,os
ROUND='round 2 (3 December)'
KEY='advten-picks-r2'
SPEC=[
 ('crest','Team crests','the seven bosses as rival teams',[('Varsity felt patch','labs/crests-2/pick-patch.png'),('Enamel league pin','labs/crests-2/pick-pin.png'),('Two-ink stamp','labs/crests-2/pick-stamp.png')]),
]
if os.path.exists('labs/pin-looks-2/pick-list.json'):
    SPEC.append(tuple(json.load(open('labs/pin-looks-2/pick-list.json'))))
u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
q=',\n'.join("{k:%s,name:%s,what:%s,opts:[%s]}"%(json.dumps(k),json.dumps(n),json.dumps(w),','.join("{name:%s,img:'%s'}"%(json.dumps(a),u(f)) for a,f in o)) for k,n,w,o in SPEC)
p='labs/picks/index.html';s=open(p).read()
s=re.sub(r"const Q=\[\n.*?\];\n",lambda m:"const Q=[\n"+q+"];\n",s,count=1,flags=re.S)
s=re.sub(r"const KEY='[^']*'","const KEY='"+KEY+"'",s,count=1)
s=re.sub(r"const t='Picks \([^)]*\)\. '","const t='Picks "+ROUND+". '",s,count=1)
s=re.sub(r"const t='Picks [^']*\. '","const t='Picks "+ROUND+". '",s,count=1)
open(p,'w').write(s);print(len(SPEC),'questions',len(s))
