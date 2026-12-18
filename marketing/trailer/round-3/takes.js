// Trailer round 3 (18 December): the three directions as data, read by index.html (the picks page) and check.js (the rule counts).
// Lengths are in beats of hall (92 bpm, a beat 0.652 s, a bar of 4 beats 2.609 s); the loops are silent and timed in seconds.
// A shot is one locked take: s lists its stills in order (the first is where the shot opens; any more are later moments of the same take, no cut),
// at (optional) the beat in the take each still stands for.
// Text: t exact words; k 'game' = the game's own words, 'new' = a new line that needs Josh's OK; at / b = beat offset in the shot and length.
(function(){
const HOME='Locked. Home framing: the lane x6 under the score readout, as every lane shot.';
const SCREEN='Locked. Full screen at the game’s own size (device scale 3).';
const CREST='Locked. Crest at x6, the game’s size, the team’s name under it.';
const END='Locked. The cover at the game’s size, Play taken off.';
const ADV={t:'Standing pins advance and double.',k:'game'};
const LAST={t:'LAST FRAME need 257',k:'game',card:'the game’s own Last frame card'};

const S={   // the shots both cuts share
  first:{s:['h-first-hit','h-first'],at:[0,5],b:10,frame:HOME,what:'Harbord Lanes, game 4, frame 1. A fresh rack; the ball takes four (+1 pops). The six left standing advance a row and show 2. Readout 4 of 100.',
    sound:'Hall from bar 1, full band. Release, the hit on beat 3; the advance sound on beat 6; the band drops to bass and drums under the card.',text:[Object.assign({at:5,b:5},ADV)],teach:'It’s bowling, and the pins you leave advance and double.'},
  fours:{s:['h-4s'],b:4,frame:HOME,what:'Frame 2, cut in as the pins settle: the board advances again, 4s (the two Anchors at the back stay put and double too). Readout 7.',sound:'The advance on beat 2.',text:[],teach:'They keep doubling.'},
  eights:{s:['h-8s'],b:4,frame:HOME,what:'Frame 3: 8s. Knocked pins come back at the back worth 1, so the rack fills from behind. Readout 9.',sound:'The advance on beat 2.',text:[],teach:'The numbers climb ball by ball.'},
  red:{s:['h-aim','h-red'],at:[0,5],b:8,frame:HOME,what:'Frame 5 whole, a ball later: 16 on the last row. The aim: the dotted line goes right and leaves the 16. The ball, the advance takes the 16 over the red line, it breaks: −16, readout 27 to 11.',
    sound:'The crossing on the bar-8 turnaround: the line’s flash, the break, the readout ticking down.',text:[],teach:'Letting pins grow is a choice; past the red line they cost you.'},
  won:{s:['h-won'],b:6,frame:HOME,what:'Frame 6 from the hit: +32 +32 off the Anchors, a 136-point ball; the readout counts to 147 of 100 and the game is won.',sound:'Full band; the pin ladder to the top; the win sting moved to the moment the readout turns.',text:[],teach:'Reach the target and the game is won.'},
  crestG:{s:['crest-gators'],b:3,frame:CREST,what:'Crest card: The Gators.',sound:'Boss arrangement (hall’s drive layer). The rivals sting, placed so its big hit lands on the cut.',text:[{t:'THE GATORS',k:'game',at:0,b:3,card:'the team’s name as the game shows it'}],teach:'Each alley has champions.'},
  gators:{s:['gators'],b:4,frame:HOME,what:'The Gators at Riverdale Lanes, game 6 (Short line): the red line a row closer; two pins cross it, −4 and −8 (half of 16). Readout 52 of 165.',sound:'Boss arrangement; the two breaks.',text:[],teach:'A champion bends one rule.'},
  claw:{s:['claw'],b:4,frame:SCREEN,what:'The prize machine after a boss: the claw lifts the Piggy bank pin. Cut before the game’s own pull-back.',sound:'Shop arrangement. Claw motor, the grab.',text:[],teach:'Beating them pays.'},
  shop:{s:['shop-place'],b:4,frame:SCREEN,what:'The Pro shop: a Lantern tapped on the counter and dropped on a pin of the rack, where it stands with “Place · $5”.',sound:'Shop arrangement; the pick-up and the place sounds.',text:[],teach:'Between games you buy special pins and place them on your rack.'},
  bremner:{s:['bremner'],b:4,frame:HOME,what:'Bremner Lanes (the tank), game 8: the Lantern’s neighbours at 27 go, +27 +27 +9. Readout 209 of 240 (the ball wins the game).',sound:'Lane arrangement. The hit on beat 2, the pops.',text:[],teach:'The pin you bought pays; a new alley.'},
  allan:{s:['allan'],b:4,frame:HOME,what:'Allan Gardens Lanes (the Palm House), game 14: a Tall pin’s neighbours at 64 go. Readout 484 of 645.',sound:'Lane arrangement.',text:[],teach:'Later alleys, bigger targets.'},
  crestR:{s:['crest-roosters'],b:3,frame:CREST,what:'Crest card: The Roosters, the last alley’s champions.',sound:'The rivals sting (the second and last).',text:[{t:'THE ROOSTERS',k:'game',at:0,b:3,card:'the team’s name as the game shows it'}],teach:'The last champions.'},
  climax:{s:['climax-aim','climax-hit','climax-321','beaten'],at:[0,4.5,7,10],b:14,frame:HOME,what:'Tower Lanes, game 18, frame 8 of 8: 64s beside a Tall pin, a Glass pin at 81, Anchors at 32; readout 733 of 990 under the game’s Last frame card. The ball: +64 +64 +32 … +81, 321 for the ball, readout 1054. The game stamps BEATEN over The Roosters.',
    sound:'The last-frame bell; the hit on a bar line; the full ladder; the boss-beaten sting. The game’s screen shake under BEATEN is left out.',text:[Object.assign({at:0,b:4},LAST),{t:'Early close The Roosters BEATEN',k:'game',at:10,b:4,card:'the game’s own boss-beaten stamp'}],teach:'The stakes, and you beat them.'},
  end:{s:['end-none'],b:6,frame:END,what:'End card: the cover’s neon sign, “Temperance Lanes”, “A BOWLING ROGUELIKE” and the alley at dusk. No Play button. The end-card line below, if any.',sound:'The run-won chord on the downbeat, then the band’s last chord.',text:[{t:'Temperance Lanes · A bowling roguelike',k:'game',at:0,b:6,card:'the cover’s own words'},{t:'(the end-card line you pick)',k:'pick',at:0,b:6}],teach:'What it’s called; the tap is the link it came with.'},
};
const X=(k,o)=>Object.assign({},S[k],o||{},{key:k});

const D=[
{id:'learn',name:'Learn it in one game',rec:true,
 two:'One real game at Harbord Lanes, played ball by ball, teaches the rule, the red line and the win; then the run opens out the way a run goes: a champion, the prize machine, the shop, two later alleys, the last champion beaten.',
 why:'Teaches the most and keeps every lane shot in one frame. Order is a real run’s order, so targets only rise.',
 long:[X('first'),X('fours'),X('eights'),X('red'),X('won'),X('crestG'),X('gators'),X('claw'),X('shop'),X('bremner'),X('allan'),X('crestR'),X('climax'),X('end')],
 short:[X('first'),X('fours',{b:5}),X('red'),X('crestR'),X('climax'),X('end')],
 loop:{name:'One ball at Harbord',shots:[{s:['h-f2-aim','h-4s'],sec:7.0,frame:HOME,what:'One take of frame 2: a board of 2s at aim, the ball, two down, the rest advance and show 4. The loop cuts back to the board of 2s.',teach:'Pins advance and double, without a word.'}]}},
{id:'same',name:'Same moment, every alley',
 two:'After the same first game teaches the rule, every lane shot is the same moment of a ball (a beat before the hit until the pops settle), one game after another in run order: the alley changes, the frame never does, the readout climbs. No shop, no prize machine.',
 why:'The calmest to watch: the matched cut is what worked in v1’s alley run. It shows less of how a run works (no shop, no red-line cost).',
 long:[X('first'),
   {key:'hit4',s:['h-hit4'],b:5,frame:HOME,what:'Harbord Lanes, frame 4: the hit, +8 off the front row. Readout 9 to 21.',sound:'Hit on beat 2.',text:[],teach:'Bigger pins, bigger hits.'},
   {key:'hit6',s:['h-hit6'],b:4,frame:HOME,what:'Frame 6: +32 +32 off the Anchors; the readout runs past 100.',sound:'Hit on beat 2; the ladder.',text:[],teach:'Grown pins pay.'},
   {key:'beacon',s:['beacon'],b:4,frame:HOME,what:'Beacon Lanes, game 5: +16 +8 +8 +4. Readout 93 of 125 (110 when the ball is done).',sound:'Hit on beat 2.',text:[],teach:'A new alley, a higher target.'},
   X('crestG'),X('gators',{b:5}),
   X('bremner'),
   {key:'crestGr',s:['crest-grizzlies'],b:3,frame:CREST,what:'Crest card: The Grizzlies.',sound:'Boss arrangement, no sting (two stings at most).',text:[{t:'THE GRIZZLIES',k:'game',at:0,b:3,card:'the team’s name as the game shows it'}],teach:'More champions.'},
   {key:'grizzlies',s:['grizzlies'],b:4,frame:HOME,what:'The Grizzlies at Sherbourne Alley, game 9 (Bolted rack): every pin on a steel plate; a hard ball still takes +16 +16 +16. Readout 169 of 315.',sound:'Boss arrangement; hit on beat 2.',text:[],teach:'Each champion bends a rule.'},
   {key:'leslie',s:['leslie'],b:5,frame:HOME,what:'Leslie Spit Lanes (the radar), game 11: +32 +16 +16. Readout 302 of 425.',sound:'Lane arrangement; hit on beat 2.',text:[],teach:'Targets keep rising.'},
   X('allan',{b:4}),X('crestR'),X('climax'),X('end')],
 short:[X('first'),
   {key:'hit6',s:['h-hit6'],b:4,frame:HOME,what:'Harbord Lanes, frame 6: +32 +32 off the Anchors; the readout runs past 100.',sound:'Hit on beat 2; the ladder.',text:[],teach:'Grown pins pay.'},
   X('bremner',{b:4}),X('allan',{b:5}),X('crestR'),X('climax'),X('end')],
 loop:{name:'Three alleys, one moment',shots:[
   {s:['beacon'],sec:2.5,frame:HOME,what:'Beacon Lanes: the hit and its pops.',teach:''},
   {s:['bremner'],sec:2.5,frame:HOME,what:'Bremner Lanes: the same moment of a later ball.',teach:''},
   {s:['allan'],sec:2.5,frame:HOME,what:'Allan Gardens Lanes: the same moment, bigger numbers. Cuts back to Beacon Lanes.',teach:'Different alleys, scores climbing.'}]}},
{id:'bowling',name:'Bowling, then not',
 two:'Your round-2 Maybe, rebuilt calm: College Lanes, game 1, looks like plain bowling (a strike, the rack comes back), then a ball leaves pins and they don’t reset. From the red line on it is Learn it in one game.',
 why:'The set-up-and-turn opening; costs one new line, “This is bowling.” The second card is the game’s own line.',
 long:[
   {key:'strike',s:['c-strike','c-back'],at:[0,5],b:8,frame:HOME,what:'College Lanes (League Night), game 1: a fresh rack, a strike, pins everywhere (+1 +1 +1); the rack comes back, as bowling does (worth 2 each after a strike).',sound:'Hall from bar 1, full band; a clean strike on beat 3.',text:[{t:'This is bowling.',k:'new',at:3,b:3}],teach:'It looks like ordinary bowling.'},
   {key:'dont',s:['c-4s'],b:10,frame:HOME,what:'The next ball takes three. The rest don’t reset: they advance a row and show 4.',sound:'The band drops to bass and drums; the advance sound under the card.',text:[Object.assign({at:5,b:5},ADV)],teach:'Then it isn’t: the pins stay and double.'},
   X('red'),X('won'),X('crestG'),X('gators'),X('claw'),X('shop'),X('bremner'),X('allan'),X('crestR'),X('climax'),X('end')],
 short:[
   {key:'strike',s:['c-strike','c-back'],at:[0,5],b:9,frame:HOME,what:'College Lanes, game 1: a strike; the rack comes back.',sound:'Hall, full band.',text:[{t:'This is bowling.',k:'new',at:3,b:3}],teach:'It looks like ordinary bowling.'},
   {key:'dont',s:['c-4s'],b:6,frame:HOME,what:'The next ball, cut in as its pins settle: the rest advance and show 4.',sound:'Bass and drums under the card.',text:[Object.assign({at:1,b:5},ADV)],teach:'Then it isn’t.'},
   X('red'),X('crestR'),X('climax'),X('end')],
 loop:{name:'The pins don’t reset',shots:[{s:['c-4s','c-8s'],sec:7.0,frame:HOME,what:'College Lanes: a ball takes three, the rest advance and show 4; a ball later, 8s. One take; the loop cuts back to the 4s.',teach:'The rack doesn’t reset.'}]}},
];

const STILLS={
 'h-first-hit':'Harbord Lanes, frame 1: the hit','h-first':'The six left advance and show 2, under the card','h-f2-aim':'Frame 2 at aim: a board of 2s','h-4s':'4s','h-8s':'8s',
 'h-aim':'Frame 5 at aim: the line leaves the 16','h-red':'The 16 crosses: −16','h-won':'147 of 100: the game won','h-hit4':'Frame 4: the hit','h-hit6':'Frame 6: +32 +32',
 'beacon':'Beacon Lanes, game 5','bremner':'Bremner Lanes, game 8: the Lantern','leslie':'Leslie Spit Lanes, game 11','allan':'Allan Gardens Lanes, game 14',
 'gators':'The Gators: −4 −8','grizzlies':'The Grizzlies: bolted pins','climax-aim':'Tower Lanes, game 18: Last frame, need 257','climax-hit':'The ball through it','climax-321':'321 for the ball, 1054 of 990','beaten':'BEATEN',
 'shop-place':'A Lantern placed on the rack','claw':'The claw lifts the prize','crest-gators':'The Gators','crest-grizzlies':'The Grizzlies','crest-roosters':'The Roosters',
 'end-none':'End card','end-free':'End card: Free. Plays in your browser.','end-past300':'End card: Bowling, past 300.','c-strike':'College Lanes, game 1: a strike','c-back':'The rack comes back','c-4s':'The rest advance and show 4','c-8s':'8s'};

const ENDLINES=[
 {name:'None',img:'end-none',text:'The cover’s own words only: Temperance Lanes, A BOWLING ROGUELIKE.',trade:'Nothing new. The link it came in is the ask.',k:'game'},
 {name:'Free. Plays in your browser.',img:'end-free',text:'“Free. Plays in your browser.” under the cover.',trade:'The platform reviewer’s line: true everywhere the video goes, answers “do I have to install it?”. New line, needs your OK.',k:'new'},
 {name:'Bowling, past 300.',img:'end-past300',text:'“Bowling, past 300.” under the cover.',trade:'Your line for the top of the marketing page (Yes, 18 December), here after a 1054 game. Already yours; new only in the video.',k:'yours'}];

const R3={B:60/92,D,STILLS,ENDLINES};
if(typeof module!=='undefined')module.exports=R3;else window.R3=R3;
})();
