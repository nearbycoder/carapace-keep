import { watches, lacquerNames } from './story.js'
import { btn, icon } from './icons.js'

const swatches=['#396ce9','#21d39b','#ff4b2e','#ede3ff']
export function watchLink(w){
  let note='Follow three stars to earn new lacquer'
  if(w.vigil)note=watches[w.vigil]+' on next road'
  else if(w.watch)note=watches[w.watch]+' · '+w.stars+'/3 stars'+(w.stars===3&&w.watches[w.watch-1]===1?' · New lacquer!':'')
  return btn('watch',icon('star')+'<span>Star Watch<small>'+note+'</small></span>'+icon('go'),'watch-link'+(w.vigil?' active-watch':''))
}

export function watchMenu(g,preview){
  const w=g.w,rank=g.stat(29),level=w.vigil
  const prize=Math.min(3,rank+1)
  const choices=watches.map((name,i)=>{
    const locked=i>rank+1
    return btn('vigil:'+i,(locked?icon('lock'):'')+name,level===i?'selected':'',
      (locked?'disabled aria-label="'+name+' · Complete '+watches[i-1]+' to unlock"':'aria-pressed="'+(level===i)+'"')+(level===i?' data-first':''))
  }).join('')
  const paint=lacquerNames.map((name,i)=>{
    const info=i>rank?' · Preview, locked':i===w.lacquer?' · Equipped':' · Apply'
    return btn('dye:'+i,'<i style="--stain:'+swatches[i]+'">'+(i>rank?icon('lock'):i===w.lacquer?icon('check'):'')+'</i>',
      i===preview?'selected':'','aria-label="'+name+info+'" aria-pressed="'+(preview===i)+'"')
  }).join('')
  const focus=level||prize
  return `<div class="watch-layout"><div class="watch-steps">
    <small>Choose the next crossing</small>
    <div class="switcher watches">${choices}</div>
    <div class="watch-risk">
      ${level?`<strong>${watches[level]} · Win ${lacquerNames[level]}</strong>
      <p>+${level} enemy pace per step. Strikes hit ${g.stat(33+level)}% harder. A lost star calls down a ${g.stat(42+level)}-point strike.</p>`:
      `<strong>Day · Normal passage</strong><p>Choose a night watch above to guide the mirrors of your three outposts. Clear all three stars to earn a new shell color.</p>`}
    </div>
    <div class="starlight"><b>${icon('star')} ${watches[focus]} · ${g.stat(36+focus)}° per second</b>
      <p>Each wave, follow the moving star with the gold sight. Steer by hand for ${(g.stat(39+focus)/30).toFixed(1)} seconds in total before its eight seconds run out.</p>
      <p>Each catch strips armor, calls down mirror fire and gives 20 barrier and ${g.stat(42+focus)} brass. Finish with three stars to win.</p>
    </div>
  </div>
  <div class="lacquer">
    <canvas width="550" height="550" id="portrait" aria-label="Pip in ${lacquerNames[preview]}"></canvas>
    <h3>${lacquerNames[preview]}</h3>
    <div class="swatches">${paint}</div>
    <span>${preview>rank?'Preview · Win '+watches[preview]+' to wear':preview?'Equipped · '+w.watches[preview-1]+(w.watches[preview-1]===1?' watch won':' watches won'):'Equipped · Original lacquer'}</span>
  </div></div>`
}
