import json,glob,os,statistics as st
for f in sorted(glob.glob('/tmp/brk/*.jsonl')):
    R=[json.loads(l) for l in open(f)]
    if not R: continue
    won=sum(r['won'] for r in R); reach=st.mean(r['reached'] for r in R)
    def sc(gi):
        v=[g[1] for r in R for g in r['games'] if g[0]==gi]; return round(st.mean(v)) if v else '-'
    bought=sum(sum(1 for b in [r['rack']] if False) for r in R)
    print(f"{os.path.basename(f)[:-6]:16} n={len(R):2} won={won:2} reach={reach:5.1f} g6={sc(5)} g9={sc(8)} g12={sc(11)} g18={sc(17)}")
