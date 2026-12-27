import { toolbar } from './lookout.js'
import { watchLink, watchMenu } from './watch.js'
import { icon, relic, portrait, coin, btn, padded, esc, ornament } from './icons.js'
import { acts, aspects, entry, log, title, variants, roads, lore, charters } from './story.js'
import { grown } from './forge.js'

const dates=time=>new Date(time).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})
const modes=['Standard','Gentle','Peril']
const roadNames=['First Light','Silverwake','Open Door']
const stage=w=>w.leg<=24?'Act '+['I','II','III','IV'][w.biome]+' · '+acts[w.biome]:'Caravan '+(w.leg-24)+' · '+variants[w.variant]
const totals=(pairs,style='')=>'<div class="totals '+style+'">'+pairs.map(([label,value])=>'<span><b>'+value.toLocaleString('en-US')+'</b><small>'+label+'</small></span>').join('')+'</div>'
const stamp=w=>totals([['Brass earned',w.income],['Rescues',w.saved],['Defeated',w.run_kills]])
const run=w=>totals([['Rescued',w.rescues],['Shots',w.shots],['Best chain',w.best],['Grafts',grown(w)]])
const tools=(action,ic,text,style='')=>btn(action,icon(ic)+text,'dark-btn '+style)
const crew=(person,words,role='')=>`<div class="storybeat">${portrait(person)}
  <div><small>${person} · ${role||(person==='Nima'?'Scout':'Engineer')}</small><p>“${words}”</p></div></div>`
const sep=label=>'<div class="separator"><i></i><small>'+label+'</small><i></i></div>'
const march=w=>w.phase===1?'Back to the well':w.phase===3?'Back to the rain':w.phase===2?'Recovery':'Resume'
const speeds=[.5,1,1.5,2]
const choices=(action,labels,selected,values=labels.map((_,i)=>i))=>'<div class="switcher">'+labels.map((l,i)=>btn(action+':'+values[i],l,values[i]===selected?'selected':'','aria-pressed="'+(values[i]===selected)+'"')).join('')+'</div>'

export function atlas(w,interactive=false,selected=0){
  const a=[[91,295],[135,332],[195,360],[260,319],[235,229],[281,189],
    [352,185],[368,238],[322,298],[356,355],[427,369],[471,279],
    [535,252],[500,183],[535,126],[628,107],[681,179],[617,248],
    [623,326],[697,350],[761,303],[794,234],[861,198],[921,240]]
  const completed=Math.min(24,w.leg-1+Number(w.phase===1||w.phase===3))
  const here=Math.min(w.leg,24)-1
  const trail=`<svg class="trail" aria-hidden="true" viewBox="0 0 1000 500">
    <polyline points="${a.join(' ')}"/><polyline class="done" points="${a.slice(0,here+1).join(' ')}"/>
    ${a.map(([x,y],i)=>`<circle class="${i<completed?'done':''}" cx="${x}" cy="${y}" r="9"/>`).join('')}
    </svg>`
  return `<div class="map ${interactive?'complete':''}" role="img" aria-label="Across the dunes, green wells, crystal cliffs and salt flats. ${completed} of 24 crossings complete.">
    ${trail}
    ${a.map(([x,y],i)=>{
      const n=(i+1)/6-1
      const town=Number.isInteger(n)&&w.history[n]
      const current=i===here,view=interactive&&selected===i
      if(!town&&!current&&!view)return ''
      const glyph=view&&!current?icon('eye'):current?relic('pip'):icon('camp')
      return `<span class="point ${view?'viewing':''} ${town?'outpost':''} ${current?'you':''}" style="left:${x/10}%;top:${y/5}%">${glyph}</span>`
    }).join('')}
  </div>`
}

function locationCard(w){
  return `<div class="mini-map">${atlas(w)}<div><small>${stage(w)}</small><strong>${padded(w.leg)} · ${title(w)}</strong></div></div>`
}

export class Panels{
  constructor(app){this.app=app;this.logId=0;this.guideTab=0}
  header(top,title,nav='back',right=''){
    return `<header class="dialog-title">
      <div><small>${top}</small><h2 id="dialog-title">${title}</h2></div>
      ${right}
      ${nav?btn(nav,icon(nav==='pause'?'settings':'close'),'close small-round','aria-label="'+(nav==='pause'?'Pause menu':'Close')+'"'):''}
    </header>`
  }
  markup(name){
    const a=this.app,{g,o,forge,book,recap,alternate}=a,w=g.w
    const h=this.header.bind(this)
    const err=book.error?'<p class="warning">'+esc(book.error)+'</p>':''
    let actions,inside,ext=''
    switch(name){
      case 'lookout':return toolbar()
      case 'watch':
        ext='wide'
        inside=h('Outpost trials · Optional','Star Watch')+watchMenu(g,this.paint)
        actions=btn('back','Back to the well','bronze')
        break
      case 'forge':
        ext='wide'
        inside=h('Time paused','The forge','back',coin(w.brass))+forge.html()
        break
      case 'refund':
        inside=h('Workshop','Rebuild the keep')+
          `<div class="prose"><p>Return all ${grown(w)} grafts and ${w.tech.subarray(90).reduce((n,k)=>n+k,0)} training ranks for ${coin(w.spent)}. Your molt, body and journey stay with you. All remaining sockets will hold brass cannons.</p><p>We’ll keep a copy of your current build in the archive.</p></div>`
        actions=btn('back','Cancel','subtle')+btn('rebuild','Refund all','bronze')
        break
      case 'pause':
      case 'resume':{
        const returning=name==='resume'
        inside=h(returning?'Carapace Keep':'Time paused',returning?'Welcome back':'At the helm')+locationCard(w)
        if(returning && recap){
          const mins=Math.floor(recap.elapsed/60)
          inside+=`<div class="recap">
            ${recap.repaired?'<p class="warning">The latest save was damaged. We restored the previous crossing.</p>':''}
            ${mins?`<p>While you were away · ${mins>59?Math.floor(mins/60)+'h ':''}${mins%60}m</p>
            <b>Foragers brought home ${coin(recap.income)}</b><p>${recap.minutes} min counted at ${g.stat(11)} brass/min. Four-hour cap. No waves passed.</p>`:
            '<p>Your crossing is safe. Time will start when you resume.</p>'}
          </div>`
        }
        inside+=err+`<div class="pause-list">
          ${tools('forge','bolt','Forge')}
          ${tools('chart','map','Route log')}
          ${tools('guide','book','Field guide')}
          ${tools('settings','settings','Settings')}
          ${tools('saves','export','Saves')}
          ${tools('credits','heart','Credits')}
          ${tools('lookout','eye','Lookout · Photo mode','lookout-link')}
        </div>`
        actions=btn('restart','New journey','text-btn')+btn('resume',icon('play')+(a.started||returning?march(w):'Begin crossing'),'bronze','data-first')
        break
      }
      case 'chart':{
        ext='atlas-dialog'
        const done=g.stat(10),last=Math.min(24,done)-1
        const i=this.logId=Math.min(last,Math.max(0,this.logId))
        inside=h('Route log · '+g.stat(10)+' clear',w.leg<=24?title(w):'Beyond the salt')+
          atlas(w,true,i)+`<div class="outposts">
          ${roadNames.map((town,k)=>'<span>'+icon(w.history[k]?'camp':'lock')+
            (w.history[k]?town+' · '+aspects[w.history[k]][0]:'Molt '+(k+1)+' · Crossing '+(k+1)*6)+'</span>').join('')}</div>`
        if(last>=0){
          const [place,who,words]=log[i]
          inside+=`<div class="leaf-through">
            ${btn('leaf:-1',icon('prev'),'small-round','aria-label="Previous log entry" '+(!i?' disabled':''))}
            <div><small>Field log · ${padded(i+1)} / ${padded(last+1)}</small><h3>${place}</h3></div>
            ${btn('leaf:1',icon('next'),'small-round','aria-label="Next log entry" '+(i===last?' disabled':''))}
          </div>${crew(who,words)}`
        }else inside+=crew('Nima','I’ll write a page each time we reach a well. Twenty-four crossings stand between us and the coast.')
        if(w.leg>24)inside+='<div class="note">'+title(w)+' · '+variants[w.variant]+' · Seed '+w.seed+'</div>'+
          sep('Caravan pennants')+'<div class="honors">'+charters.slice(1).map(([name,_,art],j)=>relic(art)+'<span>'+name+'</span><b>'+w.medals[j]+'</b>').join('')+'</div>'
        break
      }
      case 'camp':{
        ext='wide well-dialog'
        const [place,who,words,tip]=entry(w)
        const charter=w.contract&&charters[w.contract]
        const earned=w.contract&&w.work===g.stat(26)
        const award=charter?(earned?charter[0]+' pennant · +'+g.stat(27)+' brass':'Charter · '+charter[1]+' · '+w.work+' / '+g.stat(26)):tip
        const molt=w.leg%6===0&&w.leg<=18
        const next=w.leg>=24?'Caravan '+(w.leg-23):padded(w.leg+1)+' · '+log[w.leg][0]
        inside=h('Well '+padded(w.leg)+' · '+(molt?'A new molt':'Crossing clear'),place,'pause',coin(w.brass))+
          `<div class="campgrid">
          <div class="diary">
            ${crew(who,words)}
            ${stamp(w)}
            <div class="pro-tip">${icon('gem')}<span>${award}</span></div>
            ${w.leg>=24&&w.leg<9999?watchLink(w):''}
            <div class="camp-tools">${btn(molt?'body':'forge',relic(molt?'pip':'forge')+(molt?'Choose body':'Visit forge'),'bronze','data-first')}
              ${tools(molt?'forge':'chart',molt?'bolt':'map',molt?'Forge':'Route log')}</div>
          </div>
          <div class="trail-side">
            ${atlas(w)}
            ${sep(w.leg>=9999?'Caravan complete':'Next · '+next)}
            ${w.leg>=9999?btn('restart','Another journey','bronze'):[w.left,w.right].map((road,i)=>{
              const [name,effect,risk,art]=roads[road]
              const extra=w.leg>=24?'<span class="bonus">'+charters[g.stat(24+i)][1]+' · +'+g.stat(28)+' brass</span>':''
              return btn('road:'+(i+1),relic(art)+'<span><strong>'+name+'</strong><span>'+effect+'</span><small>'+risk+'</small>'+extra+'</span>'+icon('go'),'road')
            }).join('')}
          </div></div>`
        break
      }
      case 'failed':{
        const loss=w.escort&&w.missed>w.flare-w.need
        inside=h('Recovery · '+title(w),loss?'The line broke':'Catch your breath','pause')+
          crew('Oren',loss?'We left too many behind. Let’s circle back. Listen for the signal and cast a rescue line.':'Pip’s dug himself in for a rest. The shell mends, and we kept every piece of brass.')+stamp(w)+
          `<div class="pro-tip">${icon('shield')}<p>Retry with full shell and ${Math.min(32,8*(w.retries+1))}% extra protection. Your grafts and brass carry over.</p></div>
          ${sep('Difficulty')+difficulty(w)}`
        actions=tools('forge','bolt','Forge')+btn('retry',icon('reset')+'Try again','bronze','data-first')
        if(w.watch)inside+=btn('day','Retry by daylight · End watch','subtle retry-day')
        break
      }
      case 'rain':
        ext='wide ending'
        inside=`<div class="rain-scene"><span>The fourth act · Journey’s end</span></div>
          <div class="epilogue"><h2 id="dialog-title">A place at the table</h2>
          <p>${log[23][2]}</p></div>${run(w)}`
        actions=tools('credits','heart','Credits')+btn('beyond','Lead a new caravan '+icon('go'),'bronze','data-first')
        break
      case 'beyond':
        inside=h('After the rain','Endless roads')+
          `<div class="prose"><p>Keep Pip and all your grafts. Your seed and route choices shape the next landscape and swarm.</p><p>A giant awaits every fifth crossing, with an escort two wells before it. Complete a road’s optional charter for a pennant and extra brass. Your collection is in the route log.</p><p>Try <strong>Star Watch</strong> at a well. Guide the light from all three outposts to unlock new lacquer for Pip.</p></div>`
        actions=btn('back','Return','subtle')+btn('continue','Choose a road','bronze')
        break
      case 'settings':
        inside=h('Preferences','Settings')+
          `<section class="settings-group">
            ${sep('Challenge')}
            ${difficulty(w)}
            ${sep('March speed')}
            ${choices('speed',speeds.map(v=>v+'×'),o.speed,speeds)}
            ${sep('Audio')}
            ${['music','effects','speech'].map(k=>`<label class="slider"><span>${k}</span><input type="range" min="0" max="100" value="${o[k]}" data-volume="${k}"><output>${o[k]}</output></label>`).join('')}
            <div class="toggles">${toggles(o,{mute:'Mute all',captions:'Voice captions'})}</div>
            ${sep('Tools & access')}
            <div class="toggles">${toggles(o,{hints:'Scout hints',arcs:'Firing arcs',aimAssist:'Aim snap',numbers:'Hit numbers',contrast:'High contrast',reduced:'Less motion',flashes:'Fewer flashes',lite:'Light graphics'})}</div>
            <p class="help">Aim snap brings taps close to a threat or signal onto its bearing. Light graphics reduces resolution and shadows.</p>
          </section>`
        actions=btn('back','Done','bronze')
        break
      case 'saves':{
        const alt=book.alternate()
        inside=h('Local logbook','Your journey')+err+
          `<section class="prose"><h3>${padded(w.leg)} · ${title(w)}</h3>
          ${run(w)}
          <p>Seed ${w.seed} · ${modes[w.mode]} · ${Math.floor(w.total/1800)} min walked</p>
          <p>This browser saves every six seconds and after each decision. Foragers earn ${g.stat(11)} brass per whole minute away, up to four hours. The battle waits for you.</p></section>
          <div class="pause-list">${tools('export','export','Export file')+tools('import','import','Import file')}</div>
          ${sep('Safety copy')}
          <div class="prose"><p>${alt?'Crossing '+alt.g.w.leg+' · '+dates(alt.at):'No backup yet.'} Restore a checkpoint or a copy from before a restart, rebuild or import.</p></div>
          <div class="pause-list">${tools('checkpoint','book','Keep a copy')+btn('restore',icon('reset')+' Restore','dark-btn',alt?'':'disabled')}</div>`
        actions=btn('restart','New journey','text-btn')+btn('back','Done','bronze')
        break
      }
      case 'confirm':
        inside=h('Replace this crossing','Open a save')+
          `<div class="prose"><p>${dates(alternate.at)}</p><h3>${padded(alternate.g.w.leg)} · ${title(alternate.g.w)}</h3>
          ${run(alternate.g.w)}
          <p>We’ll replace the current local journey. Your current game will move to the archive if saving is available.</p>${err}</div>`
        actions=btn('back','Cancel','subtle','data-first')+btn('replace','Open save','bronze')
        break
      case 'restart':
        inside=h('Begin again','New journey')+
          `<div class="prose"><p>Return to Sunspoke Pass with Pip and a single cannon. We’ll move this journey to the archive. Export it now for a permanent copy.</p>${err}
            <label class="seed">Route seed <input id="seed" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="10" placeholder="Random" value=""></label>
            <p class="help">Enter a number from 1 to 2,000,000,000 to replay a route.</p>
            ${tools('export','export','Export this game')}</div>`
        actions=btn('back','Cancel','subtle','data-first')+btn('new','Start over','bronze')
        break
      case 'guide':{
        const pages=['Controls','Tactics','Wildlife']
        inside=h('Captain’s handbook','Field guide')+choices('guideTab',pages,this.guideTab)+[controls,tactics,bestiary][this.guideTab]()
        actions=btn('back','Done','bronze')
        break
      }
      case 'credits':
        inside=h('An original game by nearbycoder','Carapace Keep')+
          `<section class="prose credits">
            <div class="crew-pair">${portrait('Nima')+portrait('Oren')}</div>
            ${sep('The caravan')}
            <p>Nima · Scout & narrator<br>Oren · Engineer<br>Pip · Himself</p>
            <p>Design, code, story, art direction & production<br><strong>nearbycoder with Codex</strong></p>
            <p>Illustrations · OpenAI ImageGen<br>Original music, voices & foley · Sound<br>3D diorama · Three.js<br>Simulation · Blood & WebAssembly</p>
            <p class="help">Six Footfalls · Crown of Thorns · Silt and Starlight</p>
            ${ornament}
            <p>For everyone who saved a seat.</p>
            <div class="links"><a href="../">Home</a><a href="https://github.com/nearbycoder/carapace-keep" target="_blank" rel="noopener">Source & credits</a><a href="https://buymeacoffee.com/nearbycoder" target="_blank" rel="noopener">Support</a></div></section>`
        actions=btn('back','Back','bronze')
        break
    }
    return `<section class="dialog ${ext} ${name}" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1">
      <div class="pane">${inside}${actions?'<footer>'+actions+'</footer>':''}</div>
    </section>`
  }
}
function difficulty(w){
  return choices('mode',modes,w.mode)+'<p class="help">'+[
    'Balanced waves. Every upgrade and route is available.',
    '45% less incoming damage, wider arcs and easier rescues.',
    '45% harder hits. 30% more base health for attackers.'][w.mode]+'</p>'
}
function toggles(o,labels){
  return Object.entries(labels).map(([k,label])=>btn('toggle:'+k,label+' <span><i></i></span>','toggle','role="switch" aria-checked="'+o[k]+'"')).join('')
}
function controls(){
  return `<div class="guide-page"><p>Tap anywhere on the field to aim. Hold either arrow to spin. Weapons fire automatically.</p>
    <table><thead><tr><th>Action</th><th>Keys</th><th>Controller</th></tr></thead><tbody>${[
      ['Aim','A D or ← →','Left stick'],
      ['Rotate','A D or ← →','LB / RB'],
      ['Wing vent','V','X'],
      ['Pulse','Space','A'],
      ['Rescue','R','Y'],
      ['Auto aim','H','R3'],
      ['Forge','F','B'],
      ['Pause','Esc / P','Start'],
      ['Map','G','View'],
      ['Mute','M','Settings'],
      ['Navigate','Tab / arrows','D-pad'],
      ['Confirm','Enter','A'],
      ['Back','Esc','B']
    ].map(([s,k,d])=>'<tr><td>'+s+'</td><td>'+k+'</td><td>'+d+'</td></tr>').join('')}</tbody></table>
    <p>Touch or click the upper corners to open the map, settings or forge. Sound starts with a click, tap or key press. If your browser blocks controller audio, tap once to enable it.</p></div>`
}
function tactics(){return '<div class="guide-page">'+lore.map(([name,text])=>'<h3>'+name+'</h3><p>'+text+'</p>').join('')+'</div>'}
function bestiary(){
  return '<div class="guide-page">'+[
    ['Skitter & outrider','The little red runners follow a direct line. Outriders curve sideways. Aim for the center of a pack to set up a ricochet.'],
    ['Plated ram','Knock off its armor with Gate Cracker or coat it in sap with Perfume Still.'],
    ['Spitter','Hangs back to fire at range. Threat Ledger helps the helm pick it out.'],
    ['Diver','A fin tracks its position under the sand. Hit it with a pulse or wait for it to surface.'],
    ['Nest','Releases two hatchlings when broken. Keep a second firing arc nearby.'],
    ['Sailwing','Weaves through the air. A hive covers the sky from any bearing.'],
    ['Cinder & comet','A burning husk races for the shell. Interrupt it before impact.'],
    ['Giant','The bright limbs are targets. Break the guard before the next blow. Some giants can regrow joints.']
  ].map(([name,text])=>'<h3>'+name+'</h3><p>'+text+'</p>').join('')+'</div>'
}
