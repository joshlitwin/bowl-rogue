// The frozen release friends play (17 December; docs/decisions/marketing.md: "Friends play a frozen release", its own link, updated only when Josh says).
// Makes the release in play/: its front page, play/index.html (the cover, from tools/release/cover.html: the sign, the dateline, the pitch, Play or Continue,
// Tutorial, New run; 18 December, Josh: the game's front page is separate from the marketing page and doesn't scroll), and the game in play/game/.
// Copies the game as it is now (labs/first-run-guide/index.html, the page the root cover's Play opens) to play/game/index.html and turns it into the release:
//   - its own save keys: every key the game keeps goes to storage as tl-play-<key>, so a friend's release never touches the live game on the same site
//   - a version mark (menu) and window.TL_VERSION; play/release.json with the version, the source commit and the build date
//   - no lab traces: tab title, Results log and Log buttons, All pins and Pair look; query parameters are dropped on load, so no ?debug switch works,
//     except the two the cover's links use: ?tutorial=1 and ?new=1. The menu's To the cover goes to the release's cover (play/), not the live one
//   - Open Graph tags for the release (cover and game); its own manifest (start_url ./, the cover), so a home-screen icon opens the release, not the live cover
//   - Share (Web Share API, text only, clipboard fallback) at Run over and League champions; Send notes (FEEDBACK_URL) at Run over, League champions, the menu
//   - the cover's picture (assets/pixellab/cover/reduced/roadside.png) copied to play/img/
//   - Fugaz One and Jost self-hosted in play/fonts/ (copied unmodified from @fontsource, with their OFL licences); nothing loads from Google
// The game file is never edited: everything is added between TL-RELEASE markers in the copy, so the build runs again on any newer game file.
//
//   - What's new: the cover shows this version's lines from tools/release/changelog.json once, to a player who has played an earlier version (see cover.html)
//
// usage: node tools/release/build.js <version> [--out DIR] [--feedback URL]   (the version needs its entry in tools/release/changelog.json)
//   node tools/release/build.js v1                      writes play/ (index.html the cover, game/index.html the game)
//   --out DIR       write somewhere else (the checks build a throwaway copy)
//   --counter CODE  overrides COUNTER for this build only
//   --feedback URL  overrides FEEDBACK_URL for this build only (the constant below stays the default)
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const root=path.join(__dirname,'..','..');

// ---- settings Josh may change ----
const FEEDBACK_URL='https://docs.google.com/forms/d/e/1FAIpQLSf-GfDsVGoB20h_7wxB-xa5Wf0JPgGbBYkQaxyR3XR7PdsMZA/viewform?usp=pp_url&entry.110107969=VERSION';   // the notes form; empty hides every Send notes link. The word VERSION in it becomes the version (a Google Form's prefilled answer); without it the version is added as ?v=<version>
const COUNTER='openchannel';   // the GoatCounter code (the CODE in CODE.goatcounter.com); empty: the release counts nothing and asks no other site for anything
const RELEASE_URL='https://joshlitwin.github.io/bowl-rogue/play/';   // the cover: the link in the share text and og:url
const PREFIX='tl-play-';   // every key the release keeps is stored as tl-play-<the game's own key>

const argv=process.argv.slice(2),opt=k=>{const i=argv.indexOf(k);if(i<0)return null;const v=argv[i+1];argv.splice(i,2);return v;};
const FILMSLATER=(()=>{const i=argv.indexOf('--films-whole');if(i<0)return true;argv.splice(i,1);return false;})();   // the films, the god's pictures, the arrivals and her visits in a file of their own (26 December, Josh: "Faster load sure"); --films-whole keeps one page
const outArg=opt('--out'),fbArg=opt('--feedback'),ctArg=opt('--counter'),srcArg=opt('--src');const version=argv[0];
const FILMS='films-'+version+'.js';
if(!version||!/^[\w.-]{1,16}$/.test(version)){console.log('usage: node tools/release/build.js <version, e.g. v1> [--out DIR] [--feedback URL]');process.exit(1);}
const OUT=outArg?path.resolve(outArg):path.join(root,'play');
// What's new (19 December, Josh: "start adding a changelog notification when we push updates to the friends page"): the notes are in tools/release/changelog.json,
// one entry per version ({version, date, lines}: short plain lines for players). A version with no entry is not built.
const CHANGELOG=(()=>{const f=path.join(__dirname,'changelog.json');let L;try{L=JSON.parse(fs.readFileSync(f,'utf8'));}catch(e){console.error('release build: tools/release/changelog.json is missing or not JSON: '+e.message);process.exit(1);}
  const bad=L.filter(e=>!e||typeof e.version!=='string'||!/^\d{4}-\d\d-\d\d$/.test(e.date||'')||!Array.isArray(e.lines)||!e.lines.length||e.lines.length>7||(e.thanks!==undefined&&(typeof e.thanks!=='string'||e.thanks.length>110))||e.lines.some(l=>typeof l!=='string'||!l.trim()||l.length>110||/__\w+__/.test(l)));
  if(bad.length){console.error('release build: changelog entries need a version, a date (YYYY-MM-DD) and one to seven plain lines (each at most 110 characters, no placeholders): '+bad.map(e=>e&&e.version).join(', '));process.exit(1);}
  if(!L.some(e=>e.version===version)){console.error(`release build: no changelog entry for ${version}. Add {"version":"${version}","date":"YYYY-MM-DD","lines":["…"]} to tools/release/changelog.json (what's new for players, in plain words), then build again.`);process.exit(1);}
  return L.slice(0,L.findIndex(e=>e.version===version)+1);})();   // this version and the ones before it, oldest first
const FONTS=process.env.FONTS||'/tmp/gamefonts/node_modules/@fontsource';
// the game: since v8 the first-run guide (labs/first-run-guide/; Josh, 20 December: "this guide" for the main game and friends v8). --src labs/archive/grown-pins/index.html builds the old way (keys aside)
const SRCREL=srcArg||'labs/first-run-guide/index.html',SRC=path.join(root,SRCREL),GAME=path.join(OUT,'game');
let s=fs.readFileSync(SRC,'utf8');
const need=(cond,msg)=>{if(!cond)throw new Error('release build: '+msg+' (the game file changed; look at tools/release/build.js)');};
const count=(str,sub)=>str.split(sub).length-1;

// ---- 0. anything a previous build added is taken out first (in case the source is ever a built copy)
s=s.replace(/<!--TL-RELEASE-[A-Z]+-START-->[\s\S]*?<!--TL-RELEASE-[A-Z]+-END-->\n?/g,'');

// ---- 1. own save keys. The game reaches storage in one place (LSX, which maps advten-… to advten-grown-…); the copy hands it TL_STORE instead,
// which reads and writes PREFIX + key. If the game ever touches storage anywhere else the build stops rather than ship a release that shares keys.
// The first-run guide (v8 on) keeps its own keys under tl-guide-: the run, records and progress through LSX, and its first-run state (FR) and a few
// switches straight in localStorage. In the release, LSX maps keys as Grown pins does (advten-… to advten-grown-…), so a friend's v7 run, records and
// balls carry over under tl-play-advten-grown-…; the first-run state goes to tl-play-guide-…; and a device that already holds any tl-play- key
// (a friend who played v7) is not a new player, so the first run is for new friends only. Its own cover and Start over are hidden (the release has its cover).
const GUIDE=s.includes("var FR_KEY=FRTUT?'advten-grown-tutfr':'advten-grown-fr'");
if(GUIDE){   // since 20 December the guide keeps Grown pins' keys itself (advten-… as advten-grown-…), so LSX needs no change here
  need(count(s,"var m=function(k){return typeof k==='string'&&k.indexOf('advten-')===0&&k.indexOf('advten-grown-')!==0?'advten-grown-'+k.slice(7):k;};")===1,"the game's LSX key map not found once");
  const FRESH="fresh=!localStorage.getItem('advten-grown-progress');";
  need(count(s,FRESH)===1,'the first-run fresh-device test not found once');
  s=s.replace(FRESH,"fresh=!localStorage.getItem("+JSON.stringify(PREFIX+'advten-grown-progress')+");");   // new: no progress under the release's own keys
  need(count(s,"var FR_KEY=FRTUT?'advten-grown-tutfr':'advten-grown-fr',")===1,'the first-run keys not found');
  s=s.replace("var FR_KEY=FRTUT?'advten-grown-tutfr':'advten-grown-fr',","var FR_KEY=FRTUT?'"+PREFIX+"guide-tutfr':'"+PREFIX+"guide-fr',");   // the same keys as v8 (tl-play-guide-…), so a friend's first run carries on
  need(count(s,'window.TL_STORE||localStorage')===1,'the check on ?new=1 links');s=s.replace('window.TL_STORE||localStorage','window.TL_STORE');   // it looks for the release's own saved run
  const left=(s.match(/localStorage/g)||[]).length;   // every use left: LSX's one, and the guide's own on tl-play-guide- keys and the fresh test
  need(!/'advten-grown-(tut)?fr'/.test(s),'a first-run key is left unmapped');
  need(count(s,'S=window.localStorage;')===1,"expected LSX's S=window.localStorage;");
  need(left<=11,'more localStorage uses than the guide had ('+left+')');
}else{
  need(count(s,'localStorage')===1&&count(s,'S=window.localStorage;')===1,'expected exactly one localStorage use, LSX\'s S=window.localStorage;');
}
// one use is allowed: the cover's yes to dropping a run ('tl-new-ok'), read and cleared as the game opens; it holds nothing of the player's
need(!/sessionStorage|indexedDB|document\.cookie/.test(s.replace(/sessionStorage\.(getItem|removeItem)\('tl-new-ok'\)/g,'')),'the game now uses sessionStorage, indexedDB or cookies');
s=s.replace('S=window.localStorage;','S=window.TL_STORE;');

// ---- 2. head: title, link-preview tags, icons, manifest, Google Fonts out
need(/<title>[^<]*<\/title>/.test(s),'no <title>');
s=s.replace(/<title>[^<]*<\/title>/,'<title>Temperance Lanes</title>');
const meta=(attr,key,val)=>{const re=new RegExp(`<meta ${attr}="${key.replace(/[.:]/g,'\\$&')}" content="[^"]*">`);const tag=`<meta ${attr}="${key}" content="${val}">`;
  if(re.test(s))s=s.replace(re,tag);else s=s.replace('</title>','</title>\n'+tag);};
meta('property','og:site_name','Open Channel');meta('property','og:title','Temperance Lanes');meta('property','og:url',RELEASE_URL);
meta('name','twitter:title','Temperance Lanes');meta('name','apple-mobile-web-app-title','Temperance');
// the game sits two folders down (play/game/), as it does in labs/first-run-guide/, so its ../../assets/ links stay as they are
s=s.replace(/<link rel="manifest" href="[^"]*">/,'<link rel="manifest" href="../manifest.webmanifest">');
s=s.replace(/<style id="ownfonts?">[\s\S]*?<\/style>\n?/g,'');   // the main game reads these same files from play/fonts/; the release names its own below
s=s.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?/g,'');
need(!/fonts\.(googleapis|gstatic)\.com/.test(s),'a Google Fonts reference is left');
need(!/(href|src)="\.\.\/\.\.\/(?!assets\/|privacy\/")/.test(s),'a ../../ link other than ../../assets/ and ../../privacy/ is left in the markup');
// the menu's To the cover: the release's own cover (play/), one folder up, not the live cover two up
// (two of them since 31 December: the menu's, and the Tutorial's Exit tutorial)
need(count(s,"location.href=new URL('../../',location.href).href;")===2,"the two links to the cover, new URL('../../'), not found");
s=s.split("location.href=new URL('../../',location.href).href;").join("location.href=new URL('../',location.href).href;");

// the levels' pictures, a file each (26 December): copied beside the game. Files of older versions stay: they are named with their contents, and a page left open may still ask for one
const BACKDROPS=[...s.matchAll(/"file":"([\w-]+\.js)"/g)].map(m=>m[1]);
if(BACKDROPS.length){need(BACKDROPS.length===16&&count(s,"window.BDDIR='../first-run-guide/backdrops/';")===1,'the backdrops are not 16 files in one folder');s=s.replace("window.BDDIR='../first-run-guide/backdrops/';","window.BDDIR='backdrops/';");
  fs.mkdirSync(path.join(GAME,'backdrops'),{recursive:true});for(const f of BACKDROPS)fs.copyFileSync(path.join(root,'labs/first-run-guide/backdrops',f),path.join(GAME,'backdrops',f));}
if(!outArg&&/TN_OUTFROM='';/.test(s))console.warn("release build: TN_OUTFROM is still empty in the game file. Set it to the first league night after this release, then build again, or the league keeps Edge, Gutter, Bench and the old Fare for everyone.");

// ---- 3. fonts: the files the game asks Google for (Fugaz One 400; Jost 400, 500, 700), latin and latin-ext like Google's own CSS
const FAM=[['fugaz-one','Fugaz One',[400]],['jost','Jost',[400,500,700]]];const faces=[];   // each face: [family, weight, the CSS with the path from play/]
fs.mkdirSync(path.join(OUT,'fonts'),{recursive:true});
for(const [pkg,fam,ws] of FAM){const dir=path.join(FONTS,pkg);need(fs.existsSync(dir),`no ${dir}: cd /tmp/gamefonts && npm i @fontsource/fugaz-one@5.3.1 @fontsource/jost@5.3.1`);
  const to=path.join(OUT,'fonts',pkg);fs.mkdirSync(to,{recursive:true});fs.copyFileSync(path.join(dir,'LICENSE'),path.join(to,'LICENSE'));
  const ver=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8')).version;fs.writeFileSync(path.join(to,'SOURCE.txt'),`@fontsource/${pkg} ${ver} (npm), files copied unmodified. Licence: SIL Open Font License 1.1, see LICENSE.\n`);
  for(const w of ws){const css=fs.readFileSync(path.join(dir,w+'.css'),'utf8');
    for(const blk of css.split('@font-face').slice(1)){const file=(blk.match(/url\(\.\/files\/([^)]+\.woff2)\)/)||[])[1],ur=(blk.match(/unicode-range:\s*([^;]+);/)||[])[1];
      if(!file||!/-latin-(ext-)?\d+-normal\.woff2$/.test(file))continue;fs.copyFileSync(path.join(dir,'files',file),path.join(to,file));
      faces.push([fam,w,`@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${pkg}/${file}) format('woff2');${ur?'unicode-range:'+ur+';':''}}`]);}}}
const faceCss=(pre,keep)=>faces.filter(f=>!keep||keep(f[0],f[1])).map(f=>f[2].replace('url(fonts/','url('+pre+'fonts/')).join('\n');
need(faces.length>=4,'font files not found');

// ---- 4. the manifest: the release's own, so Add to Home Screen opens play/, not the live cover
const man=JSON.parse(fs.readFileSync(path.join(root,'assets/manifest.webmanifest'),'utf8'));
man.start_url='./';man.scope='./';man.id='./';man.icons=man.icons.map(i=>Object.assign({},i,{src:'../assets/'+i.src}));
fs.writeFileSync(path.join(OUT,'manifest.webmanifest'),JSON.stringify(man,null,2)+'\n');

// ---- 5. the head block: version, query parameters dropped, the prefixed store, storage events translated, fonts, hidden lab traces
const HEAD=`<!--TL-RELEASE-HEAD-START-->
<script>
// Temperance Lanes release ${version}: added by tools/release/build.js; the game below is ${SRCREL} unchanged except where the build says
window.TL_VERSION=${JSON.stringify(version)};
// no other query parameter reaches the game (every other ?switch in it is for labs and tests): the address is cleaned before any game script reads it
// the cover's links pass ?tutorial=1, ?new=1 and ?tonight=1 (the game takes ?new=1 off itself once the save is dropped); nothing else reaches the game
(function(){try{if(location.search){var q=new URLSearchParams(location.search),k=new URLSearchParams();['tutorial','new','tonight','unlocks','settings'].forEach(function(n){if(q.get(n)==='1')k.set(n,'1');});
  var t=k.toString();history.replaceState(history.state,'',location.pathname+(t?'?'+t:'')+location.hash);}}catch(e){}})();
// the release's own storage: every key is kept as ${PREFIX}<key>, so the live game on this site (advten-…) is never read or written
window.TL_STORE=(function(){var L=null;try{L=window.localStorage;L.getItem('${PREFIX}probe');}catch(e){L=null;}var P=${JSON.stringify(PREFIX)},M={};
  var mem={getItem:function(k){return k in M?M[k]:null;},setItem:function(k,v){M[k]=String(v);},removeItem:function(k){delete M[k];}};var B=L||mem;
  return{prefix:P,getItem:function(k){return B.getItem(P+k);},setItem:function(k,v){B.setItem(P+k,v);},removeItem:function(k){B.removeItem(P+k);},
    keys:function(){var o=[];if(L){for(var i=0;i<L.length;i++){var k=L.key(i);if(k&&k.indexOf(P)===0)o.push(k.slice(P.length));}}else o=Object.keys(M).map(function(k){return k.slice(P.length);});return o;}};})();
// another tab's write reaches this one as a storage event with the stored key: the game's own listener sees its own key name, and only for release keys
(function(){var mine=typeof WeakSet==='function'?new WeakSet():null;window.addEventListener('storage',function(e){if(mine&&mine.has(e))return;e.stopImmediatePropagation();
  var P=${JSON.stringify(PREFIX)};if(!e.key||e.key.indexOf(P)!==0||!mine)return;try{var n=new StorageEvent('storage',{key:e.key.slice(P.length),oldValue:e.oldValue,newValue:e.newValue,url:e.url});mine.add(n);window.dispatchEvent(n);}catch(x){}},true);})();
</script>
<style>
${faceCss('../')}
/* lab traces: the Results log and Log buttons, the All pins lab and its Log, the Look closer log, the Pair look switch */
#overLog,#rackLog,#apLog,#dlabLog,#menuSheet .aprow,#menuSheet .zmodes,#zoomLogBtn,#rackAll{display:none!important}
/* the release's own bits */
.tlrow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px;min-height:20px}
.tlrow a,.tlrow button.tllink{font:500 14px/1.2 var(--body);color:var(--chalk);text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:4px 0;min-height:0;box-shadow:none}
.tlrow a[hidden]{display:none}
.tlrow button.tllog{font-size:13px;color:var(--dim);text-decoration-color:currentColor}
.tlrow button[hidden]{display:none}
.tlver{font:400 12px/1 var(--num);color:var(--dim);letter-spacing:.04em;margin-left:auto}
#champ .tlrow{justify-content:center;gap:20px}
</style>
<!--TL-RELEASE-HEAD-END-->
`;
need(count(s,'<meta charset="utf-8">')===1,'no <meta charset="utf-8">');
s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n'+HEAD);

// ---- 6. the body block: Share, Send notes, the version mark
const fb=fbArg!==null?fbArg:FEEDBACK_URL,counter=ctArg!==null?ctArg:COUNTER;need(/^[a-z0-9-]*$/.test(counter),'the GoatCounter code is letters, digits and hyphens');
// Settings says so, since Share my runs doesn't turn the counts off (29 December, security review). The main game counts nothing, so only the release says it
if(counter){const say='The game’s maker gets how each run went, the pins and gear you saw, and your counts so far. No name is sent, only a random number for this phone.';need(count(s,say)===1,'the line under Share my runs');s=s.replace(say,'The game’s maker gets how each run went and what you saw. No name is sent, only a random number. Visits and a few firsts are always counted.');}
// Milestone counts (Josh, 21 December: "Analytics plan seems good"). Seven milestones of a new player, each sent once per device, named with the version;
// no names, no ids, no cookies. Someone who had played before counts once a version as returning, and is left out of the new-player numbers.
const COUNTS=`
<script>
(function(){
const CODE=${JSON.stringify(counter)},V=window.TL_VERSION,KEY='release-counts';
if(navigator.webdriver||location.hostname!==${JSON.stringify(new URL(RELEASE_URL).hostname)}||typeof TUT!=='undefined'&&TUT||typeof KIT!=='undefined'&&KIT)return;
let C=null;try{C=JSON.parse(TL_STORE.getItem(KEY)||'null');}catch(e){}
if(!C){let old=true;try{old=!!TL_STORE.getItem('advten-grown-progress');}catch(e){}C={fresh:!old,v:V,sent:{},ended:null};}
const keep=()=>{try{TL_STORE.setItem(KEY,JSON.stringify(C));}catch(e){}};
const count=(k,title)=>{if(C.sent[k])return;C.sent[k]=1;keep();const i=new Image();i.referrerPolicy='no-referrer';
  i.src='https://'+CODE+'.goatcounter.com/count?p='+encodeURIComponent(k)+'&t='+encodeURIComponent(title)+'&e=true&rnd='+Math.random().toString(36).slice(2);};
const mark=(k,title)=>{if(C.fresh)count('temperance-'+C.v+'-'+k,'Temperance Lanes '+C.v+', '+title);};   // a new player stays under the version they started on, so one version's numbers add up
if(C.fresh)mark('1-opened','new player opened the game');else count('temperance-'+V+'-returning','Temperance Lanes '+V+', returning player');keep();
const save0=saveRun,end0=endGame;
saveRun=function(){const r=save0.apply(this,arguments);try{if(run&&run.tot&&run.tot.balls){mark('2-first-ball','threw a first ball');
  if(!C.ended&&run.game===2)mark('5-first-boss-reached','reached the first boss');
  if(C.ended&&!run.done&&!run.end)mark('7-second-run','started a second run');}}catch(e){}return r;};
endGame=function(){let won=false,gi=-1;try{won=total()>=run.target;gi=run.game;}catch(e){}const r=end0.apply(this,arguments);try{
  if(!C.ended){if(gi===0)mark(won?'3-game-1-won':'4-game-1-lost',won?'won Game 1':'lost Game 1');
    if(gi===2)mark(won?'6-first-boss-beaten':'6-first-boss-lost',won?'beat the first boss':'lost to the first boss');
    if(!won||gi===TARGETS.length-1){C.ended=1;keep();}}}catch(e){}return r;};
})();
</script>`;
const BODY=`<!--TL-RELEASE-BODY-START-->
<script>
(function(){
const FEEDBACK_URL=${JSON.stringify(fb)};   // the notes form; empty: no Send notes link anywhere
const RELEASE_URL=${JSON.stringify(RELEASE_URL)};
const V=window.TL_VERSION,el=id=>document.getElementById(id);
const notesHref=()=>!FEEDBACK_URL?'':FEEDBACK_URL.indexOf('VERSION')>=0?FEEDBACK_URL.split('VERSION').join(encodeURIComponent(V)):FEEDBACK_URL+(FEEDBACK_URL.indexOf('?')<0?'?':'&')+'v='+encodeURIComponent(V);
const notesLink=()=>{const a=document.createElement('a');a.className='tlnotes';a.textContent='Send notes';a.target='_blank';a.rel='noopener';
  const h=notesHref();if(h)a.href=h;else a.hidden=true;return a;};
// the share text: game, difficulty, how far, the run total, one mark per game played, the link. Nothing about the player.
function shareText(){if(window.TN_text){const t=window.TN_text();if(t)return t;}try{
  const E=run.end||{},N=TARGETS.length,won=!!E.won,gi=Math.min(run.game,N-1),gamesWon=won?N:run.game;
  let D='';try{D=diffOf(run).name;}catch(e){}
  let alley='';try{alley=alleyOf(gi);}catch(e){}
  const pts=Math.max(0,(run.tot&&run.tot.pts)||0).toLocaleString('en-CA');
  let strip='';for(let i=0;i<=gi;i++){const w=i<gi||won;strip+=(i&&i%3===0?' ':'')+(w?(i%3===2?'\\u{1F3C6}':'\\u{1F7E9}'):'\\u{1F7E5}');}
  const far=won?'Won all '+N+' games · '+champName(run):'Won '+gamesWon+' of '+N+' games'+(alley?' · reached '+alley:'');
  return ['Temperance Lanes'+(D?' · '+D:''),far,'Run total '+pts,strip,RELEASE_URL].join('\\n');
}catch(e){return 'Temperance Lanes\\n'+RELEASE_URL;}}
window.TL_shareText=shareText;
function said(b,t){const was=b.dataset.label||b.textContent;b.dataset.label=was;b.textContent=t;clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=was;},2000);}
function copyText(t){return new Promise((ok,no)=>{const fall=()=>{try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);const r=document.execCommand('copy');ta.remove();r?ok():no();}catch(e){no(e);}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fall);else fall();});}
function share(b){const t=shareText();
  if(navigator.share){navigator.share({text:t}).catch(e=>{if(e&&e.name==='AbortError')return;copyText(t).then(()=>said(b,'Copied'),()=>said(b,'Could not copy'));});return;}
  copyText(t).then(()=>said(b,'Copied'),()=>said(b,'Could not copy'));}
const shareBtn=id=>{const b=document.createElement('button');b.type='button';b.id=id;b.textContent='Share';b.addEventListener('click',()=>share(b));return b;};
// Share game log (Josh, 21 December: "let the friends link share their game log (but make it subtle)"): the game's own throw by throw log as a text file through the
// phone's share sheet, or copied where files can't be shared. Nothing leaves the phone unless the player sends it. Hidden until a ball has been thrown.
const logLink=()=>{const b=document.createElement('button');b.type='button';b.className='tllink tllog';b.textContent='Share game log';b.hidden=true;
  const any=()=>{try{return LOG.length>0;}catch(e){return false;}};b.tlSee=()=>{b.hidden=!any();};
  b.addEventListener('click',()=>{let t='';try{t='Temperance Lanes '+V+' game log\\n'+logText();}catch(e){}if(!t)return;
    const cp=()=>copyText(t).then(()=>said(b,'Copied'),()=>said(b,'Could not copy'));let f=null;
    try{f=new File([t],'temperance-lanes-log.txt',{type:'text/plain'});if(!(navigator.canShare&&navigator.canShare({files:[f]})))f=null;}catch(e){f=null;}
    if(f)navigator.share({files:[f]}).catch(e=>{if(!e||e.name!=='AbortError')cp();});else cp();});return b;};
const logSee=()=>document.querySelectorAll('.tllog').forEach(b=>b.tlSee());
['over','menuSheet'].forEach(id=>{const e=el(id);if(e)new MutationObserver(logSee).observe(e,{attributes:true,attributeFilter:['hidden']});});
// Run over (lost, or Run complete after a won run): Share takes the Results log's place beside New run; Send notes under the row
{const again=el('again');if(again){again.parentNode.insertBefore(shareBtn('tlShareOver'),again);
  const r=document.createElement('div');r.className='tlrow';r.appendChild(notesLink());r.appendChild(logLink());again.parentNode.after(r);}}
// League champions (a won run): Share and Send notes on their own line under Your rack / New run
{const a=el('champAgain');if(a){const r=document.createElement('div');r.className='tlrow rv';r.dataset.at='2400';const b=shareBtn('tlShareChamp');b.className='tllink';
  r.appendChild(b);r.appendChild(notesLink());a.parentNode.after(r);}}
// the menu: Send notes and the version mark, quiet, under the buttons
{const d=el('menuDone');if(d){const r=document.createElement('div');r.className='tlrow';r.appendChild(notesLink());r.appendChild(logLink());
  const v=document.createElement('span');v.className='tlver';v.textContent=V;v.title='Temperance Lanes '+V;r.appendChild(v);d.parentNode.after(r);logSee();}}
// the changelog, at the foot of Settings (Josh, 25 December, 19:18: "we can add an item in deep settings of changelog history if we are keeping it"): every version, newest first, small fixes too, in pages that fit the screen (nothing scrolls)
{const LOGV=${JSON.stringify(CHANGELOG.map(e=>({v:e.version,d:e.date,l:e.lines,t:e.thanks})).reverse()).replace(/</g,'\\u003c')},deep=el('menuDeep');
  if(deep){const st=document.createElement('style');st.textContent='#tlLogOpen{display:block;margin:0 auto 12px;background:none;border:0;border-bottom:1px solid;border-radius:0;padding:6px 2px;min-height:0;font:500 15px/1.2 var(--num);color:inherit;opacity:.75}#tlLog .box{display:flex;flex-direction:column;height:min(620px,calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom)))}#tlLogPage{flex:1;min-height:0;overflow:auto}#tlLogPage h3{margin:12px 0 5px;font:400 15px/1.1 var(--display)}#tlLogPage h3:first-child{margin-top:0}#tlLogPage h3 small{font:500 13px/1 var(--num);opacity:.7;margin-left:8px}#tlLogPage p{margin:0 0 4px;font:400 15px/1.3 var(--num);padding-left:12px;text-indent:-12px}#tlLogPage p::before{content:"";display:inline-block;width:5px;height:5px;margin:0 7px 2px 0;vertical-align:middle;background:#d8382a}#tlLogPage p.th{padding:0;text-indent:0;color:#ffd866}#tlLogPage p.th::before{display:none}#tlLog .row{margin-top:10px}#tlLog .row button:disabled{opacity:.35}';document.head.appendChild(st);
    const open=document.createElement('button');open.type='button';open.id='tlLogOpen';open.textContent='Changelog';deep.insertBefore(open,deep.firstChild);
    const S=document.createElement('div');S.className='sheet';S.id='tlLog';S.hidden=true;S.innerHTML='<div class="box"><div class="shead"><h2>Changelog</h2><b class="chip" id="tlLogN"></b></div><div id="tlLogPage"></div><div class="row"><button type="button" id="tlLogNew">Newer</button><button type="button" id="tlLogOld">Older</button><button type="button" class="main" id="tlLogDone">Done</button></div></div>';document.body.appendChild(S);
    const P=el('tlLogPage'),day=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'UTC',day:'numeric',month:'long'}).format(new Date(d+'T00:00:00Z'));let pages=[],at=0;
    const item=e=>{const f=document.createDocumentFragment(),h=document.createElement('h3'),w=document.createElement('small');h.textContent=e.v;w.textContent=day(e.d);h.appendChild(w);f.appendChild(h);const add=(t,c)=>{const p=document.createElement('p');if(c)p.className=c;p.textContent=t;f.appendChild(p);};if(e.t)add(e.t,'th');e.l.forEach(t=>add(t));return f;};
    const fill=()=>{pages=[];let cur=[];for(const e of LOGV){cur.push(e);P.replaceChildren(...cur.map(item));if(cur.length>1&&P.scrollHeight>P.clientHeight){cur.pop();pages.push(cur);cur=[e];}}pages.push(cur);};
    const show=()=>{P.replaceChildren(...pages[at].map(item));el('tlLogN').textContent=(at+1)+' of '+pages.length;el('tlLogNew').disabled=!at;el('tlLogOld').disabled=at===pages.length-1;};
    open.addEventListener('click',()=>{S.hidden=false;at=0;fill();show();});
    el('tlLogNew').addEventListener('click',()=>{if(at){at--;show();}});el('tlLogOld').addEventListener('click',()=>{if(at<pages.length-1){at++;show();}});
    el('tlLogDone').addEventListener('click',()=>{S.hidden=true;});
    addEventListener('resize',()=>{if(!S.hidden){fill();at=Math.min(at,pages.length-1);show();}});}}
})();
</script>${counter?COUNTS:''}
<!--TL-RELEASE-BODY-END-->
`;
need(count(s,'</body>')===1,'expected one </body>');
s=s.replace('</body>',BODY+'</body>');

// ---- 7. the cover: play/index.html, from tools/release/cover.html, with the picture beside it and only the faces it uses (Fugaz One, Jost 400 and 500)
let cover=fs.readFileSync(path.join(__dirname,'cover.html'),'utf8');
for(const k of ['__VERSION__','__RELEASE_URL__','__FONTFACES__','__CHANGELOG__'])need(cover.includes(k),'cover.html has no '+k);
cover=cover.split('__CHANGELOG__').join(JSON.stringify(CHANGELOG.map(e=>({v:e.version,lines:e.lines,thanks:e.thanks,quiet:e.quiet}))).replace(/</g,'\\u003c')).split('__VERSION__').join(version).split('__RELEASE_URL__').join(RELEASE_URL).split('__FONTFACES__').join(faceCss('',(f,w)=>f==='Fugaz One'||w<700));
fs.mkdirSync(path.join(OUT,'img'),{recursive:true});fs.copyFileSync(path.join(root,'assets/pixellab/cover/reduced/roadside.png'),path.join(OUT,'img/roadside.png'));

// ---- 8. write
fs.mkdirSync(GAME,{recursive:true});
// The films later (26 December, the audit's last item): a third of the page is films, arrivals and visits, and a brand-new player downloads and reads all of it before the first throw. They go to films.js. Everyone but a
// new player in the first game of a first run asks for it as soon as the page is up, without waiting for it; a new player's comes once the first ball is thrown. Every try that fails or hangs is made again. A film that is
// due waits for the file (TL_NEEDFILMS, up to 12 seconds) and is left out if it never comes, so nothing can stop the game (the 26 December review: a file that never answered froze a returning player's run).
// The file is named with its version, and the version before keeps its own, so a page left open over an update never runs a newer page's films.
if(FILMSLATER){const parts=[];for(const id of['godart','godfilms','arrivals']){const re=new RegExp('<script id="'+id+'">([\\s\\S]*?)</script>','g'),m=[...s.matchAll(re)];need(m.length===1,'the '+id+' block not found once');parts.push(m[0][1]);s=s.slice(0,m[0].index)+(id==='arrivals'?'__FILMS__':'')+s.slice(m[0].index+m[0][0].length);}
  const old=fs.readdirSync(GAME).filter(f=>/^films-.*\.js$/.test(f)&&f!==FILMS);let was='';try{was='films-'+JSON.parse(fs.readFileSync(path.join(OUT,'release.json'))).version+'.js';}catch(e){}for(const f of old)if(f!==was)fs.unlinkSync(path.join(GAME,f));
  fs.writeFileSync(path.join(GAME,FILMS),parts.join('\n;\n')+'\n;window.TL_FILMS=1;\n');
  s=s.split('__FILMS__').join(`<script>
(function(){var u=${JSON.stringify(FILMS)},on=0,n=0,W=[],later=false;try{later=!!(run&&run.first&&run.game===0&&!run.god19);}catch(e){}
var done=function(){var w=W;W=[];w.forEach(function(f){f();});},
get=function(){if(on||window.TL_FILMS)return;on=1;var e=document.createElement('script'),over=0,end=function(ok){if(over)return;over=1;clearTimeout(t);on=0;if(window.TL_FILMS)return done();e.remove();setTimeout(get,Math.min(60000,4000*Math.pow(2,n++)));},t=setTimeout(end,30000);e.async=true;e.onload=end;e.onerror=end;e.src=u;document.body.appendChild(e);};
window.TL_NEEDFILMS=function(then){if(window.TL_FILMS)return then();var d=0,go=function(){if(d)return;d=1;then();};W.push(go);setTimeout(go,12000);get();};
if(!later){if(document.readyState==='complete')get();else addEventListener('load',function(){setTimeout(get,60);});return;}   // after load: asked for before it, a file that never answers holds load back, and with it the offline worker
var t=setInterval(function(){try{if(!run||!g||run.first&&run.game===0&&g.frame===0&&g.mode==='aim')return;}catch(e){return;}clearInterval(t);get();},700);})();
</script>`);}
fs.writeFileSync(path.join(GAME,'index.html'),s);fs.writeFileSync(path.join(OUT,'index.html'),cover);
let commit='unknown',dirty=false;try{commit=execSync('git rev-parse HEAD',{cwd:root}).toString().trim();dirty=!!execSync('git status --porcelain -- '+SRCREL,{cwd:root}).toString().trim();}catch(e){}
// offline play (26 December): a worker for the cover and the game, kept apart from the main game's
const walk=(d,r='')=>fs.readdirSync(path.join(OUT,d)).flatMap(f=>fs.statSync(path.join(OUT,d,f)).isDirectory()?walk(d+'/'+f):[d+'/'+f]);
fs.writeFileSync(path.join(OUT,'sw.js'),require('../offline/site.js').make({pre:'tl-friends-',version,pages:['./','game/'],later:FILMSLATER?['game/'+FILMS]:[],keep:BACKDROPS.map(f=>'game/backdrops/'+f).concat(walk('fonts').filter(f=>/\.woff2$/.test(f)),walk('img').filter(f=>/\.png$/.test(f)),['manifest.webmanifest','../assets/icon.svg','../assets/icon-32.png','../assets/icon-180.png','../assets/icon-192.png'])}));
const rel={version,source:SRCREL,cover:'tools/release/cover.html',game:'game/',commit,sourceChangedSinceCommit:dirty,built:new Date().toISOString(),url:RELEASE_URL,storagePrefix:PREFIX,feedbackUrl:fb||null,counter:counter||null};
fs.writeFileSync(path.join(OUT,'release.json'),JSON.stringify(rel,null,2)+'\n');
console.log(`wrote ${path.relative(root,OUT)||OUT}/index.html (the cover, ${Math.round(cover.length/1024)} KB) and game/index.html (${Math.round(s.length/1024)} KB), ${faces.length} font faces, release.json: ${version} from ${commit.slice(0,7)}${dirty?' (game file has uncommitted changes)':''}`);
// 18 December: the cover's picture was git-ignored (the repo ignores *.png outside listed folders) and never reached Pages. Stop the build if any file it wrote would be left out of a commit.
try{const files=execSync('git ls-files --others --ignored --exclude-standard -- '+JSON.stringify(path.relative(root,OUT)||'.'),{cwd:root}).toString().trim();if(files){console.error('These release files are git-ignored and would never be published:\n'+files);process.exit(1);}}catch(e){if(e.status===1)throw e;}
