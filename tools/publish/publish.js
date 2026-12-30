// Copies what players and testers open into a folder of its own, for a public repo that holds only the site, so the source, notes and plans can sit in a private one (29 December, security work).
// Nothing is live until that folder is pushed; this script never pushes. docs/design/private-source.md has the switch-over.
// usage: node tools/publish/publish.js OUT [--check]   OUT must be empty, or a folder this script made or a git clone of the public repo (its .git is left alone)
// It copies only what is listed in SITE plus the files outside those folders that their pages load. It stops, before writing, if a private file would go out,
// if something looks like a key, or if a page shows a friend's name. --names-ok lets those through (credits, say).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),R=path.join(__dirname,'../..');
const SITE=['index.html','sw.js','assets','game','labs','play','play-preview','wallpapers','privacy'];            // whole folders and files that go out
const NEVER=/^(docs|\.claude|node_modules|\.github)\/|(^|\/)(CLAUDE\.md|\.env[^/]*|package(-lock)?\.json)$|\.(md|gs|py|sh|csv|zip|gz)$/;   // never go out, wherever they are
const KEYS=/-----BEGIN [A-Z ]*PRIVATE KEY|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_\w{20,}|\bsk-[A-Za-z0-9_-]{24,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}\b|\bxox[abp]-[\w-]{10,}|\bsb_secret_\w+/;
const args=process.argv.slice(2),flag=n=>args.includes(n),OUT=args.find(a=>!a.startsWith('--'));if(!OUT){console.log('usage: node tools/publish/publish.js OUT [--check] [--names-ok]');process.exit(1);}
const out=path.resolve(OUT),MARK='.temperance-lanes-site',stop=(t,L=[])=>{console.error('NOT PUBLISHED: '+t);for(const l of L.slice(0,40))console.error('  '+l);if(L.length>40)console.error('  and '+(L.length-40)+' more');process.exit(1);};
if(out===R||out.startsWith(R+path.sep)||R.startsWith(out+path.sep))stop('the folder has to be outside this repo');
const tracked=execFileSync('git',['ls-files','-z'],{cwd:R,maxBuffer:1<<28}).toString().split('\0').filter(f=>f&&fs.existsSync(path.join(R,f))),T=new Set(tracked);
const TEXT=/\.(html|js|json|css|webmanifest|svg|txt)$/,read=f=>fs.readFileSync(path.join(R,f),'utf8'),node=f=>/\.js$/.test(f)&&/\brequire\(\s*['"]|process\.argv/.test(read(f)),go=new Set(tracked.filter(f=>SITE.includes(f.split('/')[0])&&!NEVER.test(f)&&!node(f)));   // node: a script that makes a lab, not part of the page
// files a page asks for by a relative address: src, href, url(), fetch, import and plain quoted paths. A folder means its index.html
const refs=f=>{let s=read(f).replace(/base64,[A-Za-z0-9+/=]+/g,'');if(/\.js$/.test(f))s=s.replace(/(^|\s)\/\/.*$/gm,'');const L=new Set();for(const m of s.matchAll(/["'`(=]((?:\.\.?\/)*[A-Za-z0-9_][A-Za-z0-9_.\-/]*)(?:[?#][^"'`)\s>]*)?["'`)\s>]/g)){let u=m[1];if(!/[./]/.test(u))continue;let p=path.posix.normalize(path.posix.join(path.posix.dirname(f),u));if(p.startsWith('..'))continue;if(p.endsWith('/')||p==='.')p=path.posix.join(p,'index.html');if(T.has(p))L.add(p);else if(T.has(p+'/index.html'))L.add(p+'/index.html');}return[...L];};
const extra=[],lost=[];for(let Q=[...go];Q.length;){const f=Q.pop();if(!TEXT.test(f)||fs.statSync(path.join(R,f)).size>12e6)continue;for(const r of refs(f))if(!go.has(r)){if(NEVER.test(r)){lost.push(f+' -> '+r);continue;}go.add(r);extra.push(r+'   (for '+f+')');Q.push(r);}}
const priv=[...go].filter(f=>NEVER.test(f));if(priv.length)stop('private files on the list',priv);
// friends' names: from the notes' file names, plus docs/playtests/friends/names.txt (one a line). In code comments they become "a friend" in the copy; anywhere a player could see one, it is listed to be looked at
const FR=path.join(R,'docs/playtests/friends'),names=[...new Set((fs.existsSync(FR)?fs.readdirSync(FR):[]).map(f=>(f.match(/^\d{4}-\d\d-\d\d-([a-z]+)/)||[])[1]).concat(fs.existsSync(FR+'/names.txt')?fs.readFileSync(FR+'/names.txt','utf8').split('\n').map(x=>x.trim().toLowerCase()):[]).filter(n=>n&&!['josh','first','second'].includes(n)))];
if(!names.length)stop('no friends\' names found to look for (docs/playtests/friends/)');
const NAMES='\\b('+names.map(n=>n[0].toUpperCase()+n.slice(1)).join('|')+')\\b',NAME=new RegExp(NAMES);let hid=0;
const hide=s=>NAME.test(s)?s.split('\n').map(l=>{if(!NAME.test(l))return l;const c=t=>t.replace(new RegExp(NAMES,'g'),()=>{hid++;return 'a friend';});return l.replace(/\/\*.*?\*\//g,c).replace(/(^|[\s;,{}()])\/\/(?!.*<\/script>).*$/,c);}).join('\n'):s;
const keys=[],who=[];for(const f of go){if(!TEXT.test(f))continue;const s=read(f);if(KEYS.test(s.replace(/base64,[A-Za-z0-9+/=]+/g,'')))keys.push(f);hide(s).split('\n').forEach((l,i)=>{const m=l.match(NAME);if(m)who.push(f+':'+(i+1)+'  …'+l.slice(Math.max(0,m.index-50),m.index+50)+'…');});}
if(keys.length)stop('something that looks like a key',keys);
if(lost.length){console.log(lost.length+' links to private files, which will not open on the public site:');for(const l of lost.slice(0,30))console.log('  '+l);}
if(who.length&&!flag('--names-ok'))stop(who.length+' lines show a friend\'s name outside a comment. Look at them, then --names-ok if they are meant',who);if(who.length)console.log(who.length+' lines show a friend\'s name, let through');console.log(hid+' names in code comments become "a friend"');
const mb=n=>(n/1048576).toFixed(1)+' MB',size=[...go].reduce((a,f)=>a+fs.statSync(path.join(R,f)).size,0);console.log(go.size+' files, '+mb(size)+'; '+extra.length+' from outside the site\'s folders');for(const e of extra)console.log('  + '+e);
if(flag('--check'))process.exit(0);
if(fs.existsSync(out)){const has=fs.readdirSync(out).filter(f=>f!=='.git');if(has.length&&!fs.existsSync(path.join(out,MARK)))stop('that folder has other files in it, and this script did not make it: '+out);for(const f of has)fs.rmSync(path.join(out,f),{recursive:true});}
for(const f of go){const d=path.join(out,f);fs.mkdirSync(path.dirname(d),{recursive:true});if(TEXT.test(f)&&NAME.test(read(f)))fs.writeFileSync(d,hide(read(f)));else fs.copyFileSync(path.join(R,f),d);}
fs.writeFileSync(path.join(out,'.nojekyll'),'');fs.writeFileSync(path.join(out,MARK),'made by tools/publish/publish.js; edits here are overwritten\n');
fs.writeFileSync(path.join(out,'README.md'),'# Temperance Lanes\n\nA bowling roguelike. Play it at https://joshlitwin.github.io/bowl-rogue/play/\n\nThis repo holds the published game only.\n');console.log('written to '+out);
