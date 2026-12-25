// ================= the mechanic, during a run (Josh, 24 December, 20:57: "maybe the mechanic pops back in throughout your run after certain victories to make her more of a character you remember?") =================
// After the first, third and fifth boss she stops you on your way to the next alley with one line about your own run. Two versions of each, picked by the run. Nothing here hints at the god.
const VISPOSE=__POSES__;
const VISITS={3:[['06',R=>`The ${R.team} don’t lose in this building, and you just beat them. I’m starting a page about you.`],['10',R=>`I set those pins myself, and I still don’t know how you beat the ${R.team}. I’m writing it down.`]],
  9:[['08',R=>`Your ${R.pin} has scored ${R.n} points so far. It was starting to squeak, so I oiled it.`],['02',R=>`I went over your ${R.pin} with a magnifying glass, looking for a trick. All ${R.n} of its points are honest.`]],
  15:[['00',R=>'One more alley and the league is yours. I filled this notebook, so I bought another one.'],['05',R=>'I’m not supposed to have a favourite team. Please go and win the last alley.']]};
function visit(gi,then){const V=VISITS[gi];if(!V||!run||run.night||(run.visits||[]).includes(gi)&&!window.ARRTEST){then();return;}const top=topOf(run.tot)[0];if(gi===9&&!top){then();return;}(run.visits=run.visits||[]).push(gi);
  const v=V[((run.rs>>>0)>>gi)&1],k=run.bosses[gi/3-1],w=v[1]({team:(TEAM[k]||'').replace(/^The /,''),pin:top&&top.nm,n:top&&top.n}),o=document.createElement('div');o.id='visit';o.setAttribute('role','dialog');o.setAttribute('aria-label',w);
  o.innerHTML='<img alt="" src="'+VISPOSE[v[0]]+'"><p>'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</p>';document.body.appendChild(o);try{SND.tick(3);}catch(e){}const t0=performance.now();
  const go=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-t0<450)return;o.remove();then();};o.addEventListener('click',go);o.addEventListener('pointerdown',e=>e.stopPropagation());}
