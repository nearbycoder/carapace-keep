import { icon, relic, portrait, coin, btn, badge, padded } from './icons.js'
import { title, bosses, charters } from './story.js'
import { voices } from './voices.js'

const $=id=>document.getElementById(id)
const move=(d,ic,name,key)=>btn('spin:'+d,icon(ic)+'<span class="sr-only">'+name+'</span>'+badge(key),'spin metal','data-turn="'+d+'"')
const skill=(action,art,label,key)=>btn('use:'+action,
  '<span class="skillname">'+label+'</span><span class="round">'+relic(art)+'<i class="shade"></i><span class="count"></span></span>'+badge(key),'ability','id="skill'+action+'"')
const glyphButton=(action,glyph,label)=>btn(action,icon(glyph),'metal small-round','id="hud-'+action+'" aria-label="'+label+'"')
const shortBalance=n=>{
  const divisor=n>=1e6?1e6:1e3
  return Math.floor(n*10/divisor)/10+(n>=1e6?'M':'K')
}

export class Hud {
  constructor(app) {
    this.app=app
    $('hud').innerHTML=`
      <div class="vignette"></div>
      <div id="vitals" class="hud-plate">
        <button data-do="pip" aria-label="Greet Pip" class="avatar">${relic('pip')}</button>
        <div class="meters">
          <div class="meter-label"><span>Shell</span><strong id="health"></strong><span id="barrier"></span></div>
          <div class="meter"><i id="hp"></i></div>
          <div class="meter-label heat-line">${icon('flame')}<em id="heatlabel">Heat</em><div class="meter heat"><i id="heat"></i></div><strong id="temp"></strong></div>
        </div>
      </div>
      <button id="stage" data-do="chart" aria-labelledby="land wave route-action">
        <span id="land"></span>
        <span class="stage-wave"><span id="wave"></span><span id="beads"></span></span>
        <span id="route-action" hidden>View the route map</span>
      </button>
      <div id="top-tools">
        <button class="hud-plate" id="wallet" data-do="forge">${relic('coin')}<span id="brass">0</span><span class="sr-only">brass · Open the forge</span></button>
        ${glyphButton('mute','sound','Mute audio')}
        ${glyphButton('pause','pause','Pause and settings')}
      </div>
      <div id="threat" class="battle-notice" hidden></div>
      <div id="announce" hidden></div>
      <div id="goals" class="hud-plate"><span class="guide-face">${portrait()}</span><div><small id="guide-name">Nima · Scout</small><span id="goal"></span></div></div>
      <div id="actionbar">
        ${move(-1,'ccw','Turn counterclockwise','A')}
        ${skill(2,'wing','Vent','V')}
        ${skill(3,'burst','Pulse','Space')}
        ${skill(4,'rope','Rescue','R')}
        ${move(1,'cw','Turn clockwise','D')}
      </div>
      <div id="orders">
        <div class="quick">
        ${btn('helm',icon('target')+'<span id="pilot">Helm</span>'+badge('H'),'quick-btn','id="helm-btn" hidden')}
        ${btn('speed','<span id="pace">1×</span><span id="speed-action" hidden>Change game speed</span>','quick-btn','id="rate" aria-labelledby="pace speed-action"')}
        </div>
        ${btn('forge',relic('forge')+'<span>Forge<small id="craftable"></small></span>'+badge('F'),'bronze','id="forge"')}
      </div>
      ${btn('start',icon('play')+'<span>Begin crossing</span>','bronze','id="begin"')}
      <div id="start-tip">Tap a swarm to aim · Cannons fire on their own</div>
      <span id="autosave" aria-live="off" hidden></span>
    `
    this.changed=new Map()
    this.refresh()
    // Measure occlusion on layout changes only, off the render loop.
    const targets=[...document.querySelectorAll('#hud button, #vitals, #threat, #goals, #voice, #hud')]
    this.observer=new ResizeObserver(()=>{
      app.scene.occupied=targets.filter(el=>el.id!=='hud'&&el.getClientRects().length).map(el=>el.getBoundingClientRect())
    })
    targets.forEach(el=>this.observer.observe(el))
  }
  mark(id,text,html=false){
    if(this.changed.get(id)===text)return
    this.changed.set(id,text);$(id)[html?'innerHTML':'textContent']=text
  }
  caption(line){
    const v=$('voice')
    if(!line){v.hidden=true;$('app').classList.remove('speaking');return}
    const name=line.person==='nima'?'Nima':'Oren'
    v.innerHTML=portrait(name)+'<div><small>'+name+' · '+(name==='Nima'?'Scout':'Engineer')+'</small><p>'+line.text+'</p></div>'
    v.hidden=false;$('app').classList.add('speaking')
  }
  refresh(){
    const {g,o,started}=this.app,w=g.w
    this.mark('land','<b>'+padded(w.leg)+'</b> '+title(w),true)
    this.mark('beads',Array.from({length:w.waves},(_,i)=>'<i class="'+(i<w.wave?'on':'')+'"></i>').join(''),true)
    this.mark('wave',w.escort?'Escorted '+w.saved+' / '+(w.saved>=w.need?w.flare:w.need):'Wave '+w.wave+' / '+w.waves)
    this.mark('health',w.hp+' / '+g.stat(0))
    this.mark('barrier',w.shield?'+'+w.shield:'')
    $('hp').style.width=(w.hp/g.stat(0)*100)+'%'
    $('vitals').classList.toggle('low',w.hp<g.stat(0)*.26)
    const percent=Math.round(w.heat/g.stat(1)*100)
    this.mark('heatlabel',w.jam?'Jam':w.wings?'Cool':'Heat')
    this.mark('temp',w.jam?(w.jam/30).toFixed(1)+'s':percent+'%')
    $('heat').style.width=percent+'%'
    $('vitals').classList.toggle('hot',percent>77||!!w.jam)
    if(this.lastBrass!==w.brass){
      this.lastBrass=w.brass
      const exact=w.brass.toLocaleString('en-US')
      this.mark('brass',w.brass<1000?exact:'<span>'+exact+'</span><span class="compact">'+shortBalance(w.brass)+'<i class="sr-only"> ('+exact+')</i></span>',true)
    }
    this.mark('pace',o.speed+'×')
    this.mark('hud-mute',icon(o.mute?'mute':'sound'),true)
    $('hud-mute').ariaLabel=o.mute?'Enable audio':'Mute audio'
    const waiting=w.signals.some(s=>s.kind>1)
    for(const [id,d,max] of [[2,w.vent,5],[3,w.pulse,6],[4,w.recall,7]]){
      const button=$('skill'+id),cant=id===4&&!waiting
      button.classList.toggle('waiting',cant)
      button.classList.toggle('cooling',d>0)
      button.classList.toggle('urgent',!d&&(id===4&&waiting||id===2&&(w.jam || percent>=78)))
      const cd=d>0?Math.ceil(d/30)+'':''
      button.style.setProperty('--cd',(d/g.stat(max)*100)+'%')
      if(button.querySelector('.count').textContent!==cd){
        button.querySelector('.count').textContent=cd
        button.ariaDescription=cd?'Ready in '+cd+(cd==='1'?' second':' seconds'):''
      }
      button.setAttribute('aria-disabled',cant||d>0?'true':'false')
    }
    $('helm-btn').hidden=!w.tech[10]
    $('helm-btn').classList.toggle('selected',!!w.pilot)
    this.mark('pilot',w.pilot?'Auto aim':'Manual')
    const stamp=w.leg+'|'+w.phase+'|'+w.brass+'|'+w.spent
    if(stamp!==this.stamp){
      this.stamp=stamp
      let n=0,price=Infinity
      for(let i=0;i<99;i++){
        let can=g.status(i)
        if(!can)n++
        if(can===4||can===0)price=Math.min(price,g.price(i))
      }
      $('forge').classList.toggle('ready',n>0)
      this.mark('craftable',n>0?n+' ready':price<Infinity?'Next at '+price:'Grafts')
      this.ready=n
    }
    const a=$('threat')
    let text='',type=''
    if(w.warning){
      const blocked=w.wings||Math.abs((w.gust-w.bearing+540)%360-180)<=g.stat(14)
      type=blocked?'safe':'danger'
      text=blocked?'Gust covered · Hold '+Math.ceil(w.warning/30)+'s':'Face the arrows or vent · '+Math.ceil(w.warning/30)+'s'
    }else if(w.chase){
      type=g.stat(46)?'safe':'star'
      text='Track the star · '+Math.floor(w.lit*100/g.stat(30))+'% · '+Math.ceil(w.chase/30)+'s'
    }else if(w.boss&&!w.boss_done){
      const e=w.units[w.boss-1]
      type='boss'
      text=bosses[w.boss_type]+' · '+(w.guard?w.guard+(w.guard===1?' joint':' joints'):Math.ceil(e.hp/e.life*100)+'%')
    }else if(w.escort){
      text=w.saved>=w.need?'Crossing secured · Keep rescuing':'Guide '+w.need+' caravans · '+w.missed+' missed'
      type='safe'
    }else if(w.jam) {text='Guns hot · Vent to clear';type='danger'}
    else if(waiting&&!w.recall)text='Signal spotted · Rescue now'
    a.hidden=!text
    a.className='battle-notice '+type;this.mark('threat',text)
    $('begin').hidden=started
    $('start-tip').hidden=started
    $('app').classList.toggle('ready-state',!started)
    let goal='',tag='Nima · Scout'
    if(!started)goal='Turn the gold sight toward the swarm. I’ll call the shots.'
    else if(w.chase)goal='Keep turning toward the moving star. Use the gold sight.'
    else if(w.escort)goal=w.saved>=w.need?'Six are safe! Bring the others in and clear the bridge.':'Rescue or aim at the green SOS. Bring six caravans across.'
    else if(w.boss&&!w.boss_done)goal=w.guard?'Target the joints first. They’re shielding the giant.':'The guard is down. Aim at the giant!'
    else if(w.warning)goal='Face the red arrows at impact or shield us with a vent.'
    else if(w.leg===1&&!w.tech[0]){
      goal=w.brass>=24?'Open the forge to add a second cannon.':w.tick<315?'Tap a swarm or hold the arrows. Stay inside the gold arc.':'We need '+(24-w.brass)+' more brass for a second cannon.'
    }else if(!w.tech[10]&&w.leg===1)goal='Finish this crossing to unlock automatic aim.'
    else if(!w.tech[10])goal='Find Clockwork Helm in the forge for automatic aim.'
    else if(waiting)goal='Cast a line or hold the gold sight on the green signal.'
    else if(w.leg>=5&&w.parries<2&&w.units.some(u=>u.kind===4))goal='Red ring? Aim at the spitter just before it fires for a parry.'
    else if(w.heat>g.stat(1)*.8)goal='Open the wings to cool the guns.'
    else if(w.tech[11]===0)goal='Turn toward loose brass, or fit a Brass Rake.'
    else if(w.leg<=18){tag='Next molt';goal='Reach crossing '+Math.min(18,6*(w.molts+1))+' and break the giant’s guard.'}
    else if(w.leg<24)goal='The Rill are with us. Get them to the coast.'
    else if(w.contract){
      tag='Charter · '+charters[w.contract][0]
      goal=w.work===g.stat(26)?'Pennant secured · +'+g.stat(27)+' brass at the well':charters[w.contract][1]+' · '+w.work+' / '+g.stat(26)
    }else {tag='Caravan';goal='Bring the convoy to the next well.'}
    $('goals').hidden=!o.hints&&started
    $('app').classList.toggle('star-run',w.chase>0)
    this.mark('guide-name',tag);this.mark('goal',goal)
  }
}
