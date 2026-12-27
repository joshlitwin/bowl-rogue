/** @OnlyCurrentDoc  the script may only touch the Sheet it belongs to */
// The board for Tonight's league (Temperance Lanes), kept in the Google Sheet this script belongs to. One row a night for each device; the first score counts.
// Set up: see README.md beside this file. To take a score off the board, delete its row in the Sheet.
// GET  ?night=2026-12-21&id=<device>            the night's board
// POST {night,id,name,s:[a,b,c],build,v}        posts a score, answers with the board
// POST {runs:[…],who,old}                      one line per finished run of the main game, into the tab named runs; answers {kept:[line ids it has]}
var SHEET='scores',HEAD=['posted','night','id','name','total','game 1','game 2','game 3','build','version'],MOST=200;
function doGet(e){var p=(e&&e.parameter)||{};return out(board(String(p.night||''),String(p.id||'')));}
function doPost(e){var d;try{d=JSON.parse(e.postData.contents);}catch(x){return out({error:'not readable'});}
  if(d&&d.runs)return out(runs(d));
  var bad=check(d);if(bad)return out({error:bad});
  var lock=LockService.getScriptLock();lock.waitLock(8000);
  try{var sh=sheet(),rows=read(sh,d.night);
    if(rows.length<MOST&&!rows.some(function(r){return r.id===d.id;})){
      sh.appendRow([new Date(),"'"+d.night,"'"+d.id,"'"+clean(d.name),d.s[0]+d.s[1]+d.s[2],d.s[0],d.s[1],d.s[2],"'"+JSON.stringify(d.build||{}).slice(0,900),"'"+String(d.v||'').slice(0,12)]);SpreadsheetApp.flush();}
  }finally{lock.releaseLock();}
  return out(board(d.night,d.id));}
function clean(n){return String(n||'').replace(/[^\p{L}\p{N} .\-]/gu,'').replace(/\s+/g,' ').trim().slice(0,10);}
// Toronto's date, turning over at five in the morning, as the game counts it; a score may arrive up to one night late
function night(back){return Utilities.formatDate(new Date(Date.now()-5*3600e3-(back||0)*864e5),'America/Toronto','yyyy-MM-dd');}
function check(d){if(!d||typeof d!=='object')return 'nothing sent';
  if(d.night!==night(0)&&d.night!==night(1))return 'not tonight';
  if(!/^[a-z0-9]{8,24}$/.test(String(d.id||'')))return 'no device';if(!clean(d.name))return 'no name';
  if(!Array.isArray(d.s)||d.s.length>3||!d.s.length)return 'no scores';while(d.s.length<3)d.s.push(0);
  for(var i=0;i<3;i++)if(typeof d.s[i]!=='number'||d.s[i]!==Math.round(d.s[i])||d.s[i]<-2000||d.s[i]>5000)return 'odd score';return '';}
function sheet(){var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName(SHEET);if(!sh){sh=ss.insertSheet(SHEET);sh.appendRow(HEAD);sh.setFrozenRows(1);}return sh;}
function read(sh,n){var v=sh.getDataRange().getValues(),o=[];for(var i=1;i<v.length;i++){var r=v[i],k=r[1] instanceof Date?Utilities.formatDate(r[1],'America/Toronto','yyyy-MM-dd'):String(r[1]);if(k!==n)continue;
  var b={};try{b=JSON.parse(r[8]);}catch(x){}o.push({id:String(r[2]),name:clean(r[3]),p:Number(r[4]),s:[Number(r[5]),Number(r[6]),Number(r[7])],build:b,t:+new Date(r[0])});}return o;}
function board(n,id){if(!/^\d{4}-\d\d-\d\d$/.test(n))return{error:'no night'};var rows=read(sheet(),n);rows.sort(function(a,b){return b.p-a.p||a.t-b.t;});
  return{night:n,rows:rows.map(function(r){var o={name:r.name,p:r.p,s:r.s,build:r.build};if(r.id===id)o.me=1;return o;})};}   // device ids never leave the Sheet
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}

// ---- one line per run (26 December): how far each run got and its pins and gear. No names. A line sent twice is kept once.
// "tallies": what a phone had already counted before this began, one row a piece, sent once.
var RUNS='runs',RUNHEAD=['posted','phone','version','difficulty','first run','ended','game','boss','score','target','bosses met','points','pins','strikes','balls','best ball','earned','offered','bought','at the prize machine','won there','pins kept','gear kept','line'];
var OLD='tallies',OLDHEAD=['posted','phone','version','runs','wins','piece','offered','bought','games','games won','at the prize machine','won there','line'],RUNMOST=20000;
function runs(d){var R=d.runs,who=String(d.who||''),id=/^[a-z0-9]{8,24}$/,now=new Date(),kept=[];
  if(!Array.isArray(R)||R.length>10||!id.test(who))return{error:'not a run'};
  var lock=LockService.getScriptLock();lock.waitLock(8000);
  try{var sh=tab(RUNS,RUNHEAD),have=ids(sh,RUNHEAD.length),add=[];
    R.forEach(function(r){if(!r||!id.test(String(r.id||'')))return;if(have[r.id]){kept.push(r.id);return;}if(sh.getLastRow()+add.length>RUNMOST)return;have[r.id]=1;kept.push(r.id);
      add.push([now,txt(who,24),txt(r.v,24),txt(r.diff,20),r.first?'yes':'',txt(r.end,8),num(r.game),txt(r.boss,40),num(r.score),num(r.target),txt(r.met,300),num(r.pts),num(r.pins),num(r.strikes),num(r.balls),num(r.best),num(r.cash),txt(r.offered,4000),txt(r.bought,2000),txt(r.shown,2000),txt(r.taken,1000),txt(r.kept,1000),txt(r.gear,600),txt(r.id,24)]);});
    put(sh,add);var o=d.old;
    if(o&&id.test(String(o.id||''))&&Array.isArray(o.ps)&&o.ps.length<=300){var so=tab(OLD,OLDHEAD);
      if(ids(so,OLDHEAD.length)[o.id])kept.push(o.id);
      else if(so.getLastRow()+o.ps.length<=RUNMOST){put(so,o.ps.filter(Array.isArray).map(function(p){return[now,txt(who,24),txt(o.v,24),num(o.runs),num(o.wins),txt(p[0],40),num(p[1]),num(p[2]),num(p[3]),num(p[4]),num(p[5]),num(p[6]),txt(o.id,24)];}));kept.push(o.id);}}
    SpreadsheetApp.flush();
  }finally{lock.releaseLock();}
  return{kept:kept};}
function tab(n,head){var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName(n);if(!sh){sh=ss.insertSheet(n);sh.appendRow(head);sh.setFrozenRows(1);}return sh;}
function ids(sh,col){var n=sh.getLastRow()-1,o={};if(n>0)sh.getRange(2,col,n,1).getValues().forEach(function(r){o[String(r[0])]=1;});return o;}
function put(sh,rows){if(!rows.length)return;var over=sh.getLastRow()+rows.length-sh.getMaxRows();if(over>0)sh.insertRowsAfter(sh.getMaxRows(),over+200);   // a new tab has a thousand rows, and setValues can't write past the last one
  sh.getRange(sh.getLastRow()+1,1,rows.length,rows[0].length).setValues(rows);}
function txt(v,n){v=String(v==null?'':v).replace(/[\u0000-\u001f]/g,' ').slice(0,n);return v?"'"+v:'';}   // the quote keeps the Sheet from reading it as a formula
function num(v){return typeof v==='number'&&isFinite(v)&&Math.abs(v)<1e9?Math.round(v):'';}
