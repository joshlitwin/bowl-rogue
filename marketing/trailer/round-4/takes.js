// Trailer round 4 (21 December): Josh, 21:27, "Any other trailer suggestions are welcome"; 22:03, "Storyboard your suggestions pls". One new cut at two lengths beside
// today's. Same data shape as round 3 (lengths in beats of hall, 92 bpm). Every line of text is the game's own or already picked by Josh.
(function(){
const HOME='Locked. Home framing: the lane under the score readout, as every lane shot.',SCREEN='Locked. Full screen at the game’s own size.',CARD='Locked. One held card.',END='Locked. The cover at the game’s size, Play taken off.';
const ADV={t:'Standing pins advance and double.',k:'game'},P='../round-3/stills/',N='stills/';
const S={
 open:{s:['climax-hit','climax-321'],at:[0,2.6],b:5,frame:HOME,what:'The 321 ball, from the hit. The readout turns past 990. Your Yes from round 5.',sound:'The hit on beat 1, the full ladder.',text:[],teach:'Big numbers, right away.'},
 first:{s:['h-first-hit','h-first'],at:[0,3],b:8,frame:HOME,what:'Harbord Alley, frame 1. The ball takes four. The six left standing advance a row and show 2, under the card.',sound:'Hall from bar 1. The band drops to bass and drums under the card.',text:[Object.assign({at:3,b:5},ADV)],teach:'The one rule to know. Today this alley runs about 10 seconds.'},
 red:{s:['h-aim','h-red'],at:[0,4],b:7,frame:HOME,what:'The same game, a 16 on the last row. The ball goes right and leaves it. It crosses the red line and breaks, and the readout drops from 27 to 11.',sound:'The crossing on the bar line, the break, the readout ticking down.',text:[],teach:'Leaving pins to grow can cost you.'},
 shop:{s:['shop-counter','shop-place'],at:[0,2],b:5,frame:SCREEN,what:'The Pro shop as it is today. Five special pins with prices, then a Lantern set on the rack for $5.',sound:'Shop arrangement; the pick-up and the place sounds.',text:[],teach:'You buy pins and build your own rack.'},
 pays:{s:['bremner'],b:4,frame:HOME,what:'The next game, in the same green alley. The pins beside the Lantern have been tripling instead of doubling, and the ball takes them, +27 +27 +9.',sound:'Lane arrangement. The hit on beat 2.',text:[],teach:'The pin you bought pays off.'},
 six:{s:['crests-six'],b:4,frame:CARD,what:'Six champions on one held card, in place of the Roosters alone. Held, not flashed one by one, because quick cuts are what you turned down in v1.',sound:'Boss arrangement. The rivals sting, its big hit on the cut.',text:[{t:'THE CRABS THE RAMS THE LOCUSTS THE POLAR BEARS THE RACCOONS THE VULTURES',k:'game',at:0,b:4,card:'their names as the game shows them, there to glance at, not to read in full',glance:1}],teach:'There is a team to beat at every alley.'},
 beaten:{s:['climax-321','beaten'],at:[0,2],b:6,frame:HOME,what:'The 321 ball again, but only its last moment. The readout is past 990 and the game stamps BEATEN.',sound:'The boss-beaten sting.',text:[{t:'Early close The Roosters BEATEN',k:'game',at:2,b:4,card:'the game’s own stamp'}],teach:'What the opening was for.'},
 end:{s:['end-past300'],b:6,frame:END,what:'The cover, with your line under it.',sound:'The run-won chord, then the band’s last chord.',text:[{t:'Bowling, past 300.',k:'yours',at:0,b:6}],teach:'What it’s called.'},
 hit6:{s:['h-hit6'],b:4,frame:HOME,what:'Harbord Alley, frame 6.',sound:'',text:[],teach:''},allan:{s:['allan'],b:3,frame:HOME,what:'Allan Gardens Alley, game 14.',sound:'',text:[],teach:''},
 roosters:{s:['crest-roosters'],b:3,frame:CARD,what:'The Roosters alone, about two seconds.',sound:'',text:[],teach:''},
 again:{s:['climax-aim','climax-hit','climax-321','beaten'],at:[0,4.5,7,11],b:15,frame:HOME,what:'The 321 ball a second time, in full.',sound:'',text:[],teach:''}};
const X=(k,o)=>Object.assign({},S[k],o||{},{key:k});
const CUTS={thirty:{tab:'New, 30 s',shots:[X('open'),X('first'),X('red'),X('shop'),X('pays'),X('six'),X('beaten'),X('end')]},
 fifteen:{tab:'New, 15 s',shots:[X('open'),X('first',{s:['h-first'],at:[0],b:6,what:'Harbord Alley, cut in as the pins settle. The six left standing advance a row and show 2, under the card.',text:[Object.assign({at:0,b:6},ADV)]}),X('shop',{b:4}),X('pays',{b:3}),X('end',{b:5,text:[{t:'Bowling, past 300.',k:'yours',at:0,b:5}]})]},
 today:{tab:'Today, 34 s',shots:[X('open',{b:6}),X('first',{b:11,at:[0,6]}),X('hit6'),X('pays'),X('allan'),X('roosters'),X('again',{b:14}),X('end')]}};
const IDEAS=[
 {name:'Show the shop, then the pin paying off',img:['shop-place','bremner'],text:'Five seconds or so on buying a Lantern and the next ball it helps. Nothing in today’s trailer shows that you buy pins.'},
 {name:'Show a pin crossing the red line',img:['h-red'],text:'The 16 crosses and the score drops. It is the only moment where something goes wrong.'},
 {name:'Six champions on one card',img:['crests-six'],text:'In place of the Roosters alone.'},
 {name:'Shorter first alley',img:['h-first'],text:'Five seconds for the rule, about half of today’s.'},
 {name:'Only the end of the 321 ball at the end',img:['beaten'],text:'The trailer opens on that ball, so the ending keeps just the stamp.'}];
const STILLS={'climax-hit':'The 321 ball','climax-321':'321 for the ball','h-first-hit':'Harbord Alley, frame 1','h-first':'The rest advance and show 2','h-aim':'A 16 on the last row','h-red':'It crosses, −16','shop-counter':'The Pro shop','shop-place':'A Lantern set on the rack','bremner':'The Lantern pays off','crests-six':'Six champions','beaten':'BEATEN','end-past300':'The cover, with your line','h-hit6':'Harbord Alley, frame 6','allan':'Allan Gardens Alley','crest-roosters':'The Roosters','climax-aim':'The last frame, need 257'};
const NEW=['shop-counter','shop-place','crests-six'];
const R4={B:60/92,CUTS,IDEAS,STILLS,src:id=>(NEW.includes(id)?N:P)+id+'.jpg'};if(typeof module!=='undefined')module.exports=R4;else window.R4=R4;})();
