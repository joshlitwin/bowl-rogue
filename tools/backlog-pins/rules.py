"""The rules of the eight backlog pieces (Josh, 26 December, 18:09: yes, "Need a design round"), as edits on top of the game: Picket fence, Last call, Captain,
Leadoff, Early bird and Banner pins, and the Overkill gear. Used by the lab (build.py) and by the bot (bot.js, through page.py), so both play the same rules. Baker, the eighth, is out (Josh, 27 December).
Every edit must match the game's text exactly once. When Josh ships one, its edits go into the game file."""
import json,os
KEYS=['picket','lastcall','captain','leadoff','early','banner']
def apply(s):
    def r(a,b):
        nonlocal s
        assert s.count(a)==1,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
    def before(a,b):r(a,b+a)
    def after(a,b):r(a,a+b)
    before("const PINS={\n","""// the backlog pieces' numbers, by level (the bot changes these; tools/backlog-pins/)
var NB={picket:[0,2,1,1],captain:[0,1,2,3],leadX:3,lead:[0,12,18,24],last:[0,3,3,3],lastDown:1,early:[0,2,3,4],earlyTop:[0,16,16,16],earlyLeft:3,banner:[0,3,4,5],bannerTop:[0,16,16,16],over:10,overMax:3};
const nbBest=(L,k)=>L.reduce((a,p)=>p.item&&isT(p.item,k)?Math.max(a,lvOf(p.item,k)):a,0);
const nbPlain=it=>!!it&&it.t==='plain'&&!it.t2&&!it.rot;
const nbCapt=(p,L)=>nbPlain(p.item)?NB.captain[nbBest(L,'captain')]:0;   // Captain: standing, plain pins grow faster (one Captain counts)
const nbBoss=()=>typeof run!=='undefined'&&run&&!run.night?Math.floor((run.game||0)/3):0;   // bosses beaten this run
// Early bird and Banner: what they start and come back at. It may pass the usual 8
const nbStart=it=>{let v=0;if(isT(it,'early')){const l=lvOf(it,'early');v=Math.max(v,Math.min(NB.earlyTop[l],1+NB.early[l]*(it.eb||0)));}if(isT(it,'banner')){const l=lvOf(it,'banner');v=Math.max(v,Math.min(NB.bannerTop[l],1+NB.banner[l]*nbBoss()));}return v;};
// Last call: out of balls and short: every standing pin scores three times, whether this one is up or down. It then loses a level, or turns plain
function nbLast(fell,left,r,gut){const L=left.concat(NB.lastDown?fell:[]).filter(p=>isT(p.item,'lastcall'));if(!L.length||run.night||godF()||BOSS&&BOSS.climb)return;const max=ballsLeftMax(),burn=gut&&!fell.length&&!run.gear.guard&&!gutKeep(left)&&g.frame<max-1;
  if(g.frame+(burn?1:0)<max-1||total()+r.score>=run.target)return;const p=L.reduce((a,q)=>lvOf(q.item,'lastcall')>lvOf(a.item,'lastcall')?q:a),n=NB.last[lvOf(p.item,'lastcall')]*left.reduce((a,q)=>a+q.v,0);if(!n)return;r.pts+=n;r.score+=n;r.notes.push('Last call +'+n);r.paid.push({k:'crowd',p,n,pins:left.slice(),rk:'lastcall'});
  const it=p.item,q=it.t==='lastcall'?'lv':'lv2';if((it[q]||1)>1)it[q]--;else dropRule(it,'lastcall');run.seen.push('Last call used, +'+n+' in game '+(run.game+1));}
""")
    before("  // the twelve rares (ported from the game","""  picket:{fam:1,tier:'u',name:'Picket fence pin',cost:7,text:(l=1)=>`While ${NB.picket[l]>1?'two or more other pins stand':'another pin stands'} in its row, every pin in that row grows one extra time each frame.${l>2?' So does the row behind it.':''}`},
  captain:{fam:1,tier:'u',name:'Captain pin',cost:6,text:(l=1)=>`While it stands, your plain pins grow ×${2+NB.captain[l]} a frame instead of ×2.`},
  leadoff:{fam:1,tier:'u',name:'Leadoff pin',cost:6,text:(l=1)=>`While it stands, the first pin your ball touches scores three times its value, for up to ${NB.lead[l]} extra.`},
  early:{fam:1,tier:'u',name:'Early bird pin',cost:6,text:(l=1)=>`Each game you win with ${NB.earlyLeft} or more frames left makes it start, and come back, worth ${NB.early[l]} more, up to ${NB.earlyTop[l]}.`},
  banner:{fam:1,tier:'r',name:'Banner pin',cost:8,text:(l=1)=>`It starts, and comes back, worth ${NB.banner[l]} more for each boss you’ve beaten this run, up to ${NB.bannerTop[l]}.`},
  lastcall:{fam:1,tier:'r',name:'Last call pin',cost:8,text:(l=1)=>`If your last ball leaves you short of the target, every standing pin scores ${['','','twice','three times'][NB.last[l]]} its value. ${l>1?'Then it drops to level '+(l-1)+'.':'Then it turns plain for good.'}`},
""")
    before("const GEAR={\n","")
    after("const GEAR={\n","  overkill:{name:'Overkill',cost:6,text:'Win a game and every 10 points past the target pays $1, up to $3.'},\n")
    # growth
    r("lit=new Map(left.map(p=>[p,lantern(p,left)+pennant(p,left)]))","lit=new Map(left.map(p=>[p,lantern(p,left)+pennant(p,left)+nbCapt(p,left)]))")
    r("(t.fixed?0:lantern(p,up)+pennant(p,up))","(t.fixed?0:lantern(p,up)+pennant(p,up)+nbCapt(p,up))")
    before("  const pushed=new Set();for(const f of fell)if(isT(f.item,'push')","  for(const a of left)if(isT(a.item,'picket')){const l=lvOf(a.item,'picket'),R=left.filter(q=>q.k===a.k);if(R.length-1>=NB.picket[l])for(const q of left)if(q.k===a.k||l>2&&q.k===a.k-1)xg.add(q);}   // Picket fence: its whole row grows once more\n")
    # what a pin starts and comes back worth
    r("  if(item&&item.leg)v+=item.leg;return Math.min(TUNE.retMax,v);};","  if(item&&item.leg)v+=item.leg;return Math.max(item?nbStart(item):0,Math.min(TUNE.retMax,v));};")
    r("const retW=(item,w)=>Math.min(TUNE.retMax,Math.max(startV0(item),w)+(item&&item.leg||0));","const retW=(item,w)=>Math.max(item?nbStart(item):0,Math.min(TUNE.retMax,Math.max(startV0(item),w)+(item&&item.leg||0)));")
    # scoring
    after("'House minimum','house');","""
    pay(bestOf(left.filter(p=>isT(p.item,'leadoff')).map(q=>{const L=real.filter(p=>p.by==='ball'&&p.ord===1);return{src:q,pins:L,n:Math.min(NB.lead[lvOf(q.item,'leadoff')],L.reduce((a,p)=>a+p.v,0)*(NB.leadX-1))};})),'Leadoff','leadoff');""")
    r("'House minimum':'house'};   // Doubles","'House minimum':'house',Leadoff:'leadoff'};   // Doubles")
    r("House minimum|Doubles: .+?)","House minimum|Leadoff|Doubles: .+?)")
    r("const NOTEK={Beacon:'red',","const NOTEK={Leadoff:'leadoff','Last call':'lastcall',Beacon:'red',")
    before("  r.nScore=r.notes.length;","  nbLast(fell,left,r,gut0);\n")
    # what a pin remembers
    r("for(const k of fresh?['tk','hld','leg','rg','xp']:['xp','fu','tk','hld','leg','rg'])","for(const k of fresh?['tk','eb','hld','leg','rg','xp']:['xp','fu','tk','eb','hld','leg','rg'])")
    r("tk:['turkey'],hld:['holdover']}","tk:['turkey'],eb:['early'],hld:['holdover']}")
    r("const famCount=it=>it&&isT(it,'rookie')","const famCount=it=>it&&nbStart(it)>1?`<br>Comes back worth ${nbStart(it)} now.`:it&&isT(it,'rookie')")
    # the end of a game: Early bird counts it, Overkill pays
    before("  for(const it of run.rack)if(isT(it,'holdover')){const p=won&&","  if(won&&(g.left||0)>=NB.earlyLeft)for(const it of run.rack)if(isT(it,'early'))it.eb=(it.eb||0)+1;\n")
    r("earn=(run.night?TN_PAY:PAY[run.game%3])+extra+jar+hit;","over=run.gear&&run.gear.overkill?Math.min(NB.overMax,Math.floor((t-run.target)/NB.over)):0,earn=(run.night?TN_PAY:PAY[run.game%3])+extra+jar+hit+over;")
    r("target:run.target,extra,jar,earn,","target:run.target,extra,jar,over,earn,")
    r("+p.toll+(p.jar||0)+(p.hit||0),first=tipsWin();","+p.toll+(p.jar||0)+(p.over||0)+(p.hit||0),first=tipsWin();")
    i=s.index("  if(p.jar>0){h+=");j=s.index("\n",i);row=s[i:j];s=s[:j+1]+row.replace('p.jar','p.over').replace('Tip jar','Overkill')+"\n"+s[j+1:]
    r("${p.jar?`, +$${p.jar} tip jar`:''}","${p.jar?`, +$${p.jar} tip jar`:''}${p.over?`, +$${p.over} Overkill`:''}")
    # stand-in looks (art.py)
    A=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'art.json')));J=lambda o:json.dumps(o,separators=(',',':'))
    r('<script>window.PINART={','<script>window.PINART={'+J(A['pins'])[1:-1]+',')
    before("Object.assign(PAL,{peg:PAL.wall,","Object.assign(PAL,"+J(A['pal'])+");")
    r('(function(){const ART={"gear":{"guard":','(function(){const ART={"gear":{"overkill":'+J(A['gear']['overkill'])+',"guard":')
    # a saved shop is drawn before the pictures above are in, from the game's own drawn icons, and one without an icon stopped the save from loading: the Tip jar stands in for that moment
    r("function gicon(k,N=22){","function gicon(k,N=22){if(k==='overkill')k='jar';")
    return s
def look(s):
    """The pieces' looks in motion (Josh's animation picks, 27 December, 17:48): fx.js, where the game calls it, and Overkill's gauge on the pay card. After apply()."""
    def r(a,b):
        nonlocal s
        assert s.count(a)==1,'%d matches for: %s'%(s.count(a),a[:120]);s=s.replace(a,b)
    H=os.path.dirname(os.path.abspath(__file__))
    a="const BOTPAGE=/jsdom/i";r(a,open(H+'/fx.js',encoding='utf8').read().rstrip('\n')+'\n'+a)
    # a ball's effects; the opening rack's; the robin is the pin only once it lands; the end of the game waits for the train
    r("g.frame+1}));fxMoments(fellB,leftB,st,r,burnt0);","g.frame+1}));fxMoments(fellB,leftB,st,r,burnt0);nbMoments(leftB,st,r);")
    r("  climbSet();redPick(g.pins);\n","  if(!TIPHOLD)nbOpen();\n  climbSet();redPick(g.pins);\n")
    r("function pinPose(p){if(still||!g.fx)return null;","function pinPose(p){if(still||!g.fx)return null;for(const f of g.fx)if(f.k==='worm'&&f.p===p&&f.t<f.dur*.76)return{hide:1};")
    r("won?Math.max(WONCARD,","won?Math.max(WONCARD,nbWait(),");r("Math.min(2.4,Math.max(1.5,g.toastT+.3))","Math.max(nbWait(),Math.min(2.4,Math.max(1.5,g.toastT+.3)))")
    # what a game opens with waits for the boss's card, the alley's arrival and the shop to be out of the way
    r("if(g.fx&&g.fx.length){for(const f of g.fx)f.t+=qd;","if(g.fx&&g.fx.length){const cov=g.fx.some(f=>f.open)&&nbCovered();for(const f of g.fx)if(!(cov&&f.open))f.t+=qd;")
    r("fxAdd('lock',{p,t:-.4-++n*.14,dur:1.95});}}   // Lock-in: its three pins start in their usual","fxAdd('lock',{p,open:1,t:-.4-++n*.14,dur:1.95});}}   // Lock-in: its three pins start in their usual")
    # Leadoff takes its turn with the other bonuses
    r("    else if(k==='doubles'&&NPFX.copy){","    else if(k==='leadoff')fxAdd('homer',{p:now(q.p),t:-.05,dur:1.3});   // Leadoff: it swings its own bat and cracks a ball away (Josh, 27 December: \"the lead off should just swing the bat themselves and get the points\")\n    else if(k==='doubles'&&NPFX.copy){")
    r("{const RK={red:'signal',regular:'snowroll',house:'deal',doubles:'copy'}","{const RK={red:'signal',regular:'snowroll',house:'deal',doubles:'copy',leadoff:'homer'}")
    # Overkill on the pay card: its gauge, the needle swinging past the red, then the coins
    i=s.index('<span class="tl"><span>Overkill</span></span>');j=s.index("</div>`",i);v=s[i:j];assert v.count('t+100+i*60')==1
    s=s[:i]+v.replace('<span class="tl"><span>Overkill','<span class="tl"><i class="ogz" aria-hidden="true"><i></i></i><span>Overkill').replace('t+100+i*60','t+850+i*110')+s[j:]
    r("t+=200+p.over*60;","t+=950+p.over*110;")
    D=json.load(open(H+'/art.json'))['dial'];i=s.index('</head>')
    return s[:i]+"""<style>/* Overkill's gauge on the pay card */
.ogz{position:relative;flex:none;width:32px;height:32px;margin:-2px 0;background:url("""+D+""") 0 0/32px 32px;image-rendering:pixelated}.ogz>i{position:absolute;left:14px;top:5px;width:3px;height:13px;background:#0c0201;transform-origin:1.5px 10px;transform:rotate(-125deg)}
.trow.in .ogz>i{transform:rotate(152deg)}.trow.in .ogz>i{animation:ogn .8s cubic-bezier(.45,.05,.3,1) both}.trow.in .ogz{animation:ogs .34s .46s steps(6) both}
@keyframes ogn{0%{transform:rotate(-125deg)}62%{transform:rotate(166deg)}74%{transform:rotate(144deg)}86%{transform:rotate(157deg)}100%{transform:rotate(152deg)}}@keyframes ogs{0%,100%{transform:none}20%{transform:translate(-2px,1px)}40%{transform:translate(2px,-1px)}60%{transform:translate(-1px,-1px)}80%{transform:translate(1px,1px)}}
.still .ogz,.still .ogz>i{animation:none!important}@media(prefers-reduced-motion:reduce){.ogz,.ogz>i{animation:none!important}}</style>
"""+s[i:]
